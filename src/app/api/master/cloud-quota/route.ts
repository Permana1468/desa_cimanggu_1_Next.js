import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

const SUPABASE_FREE_DB_LIMIT_MB = 500;
const VERCEL_HOBBY_RAM_MB = 1024;
const VERCEL_HOBBY_BUNDLE_MB = 250;
const VERCEL_API_UPLOAD_MB = 4.5;

interface DbSizeRow {
  db_bytes: bigint;
}

interface TableStatRow {
  table_name: string;
  total_bytes: bigint;
  data_bytes: bigint;
  index_bytes: bigint;
  row_count: bigint;
}

interface ConnRow {
  active_connections: number;
  idle_connections: number;
  total_connections: number;
  max_connections: number;
}

interface DailyAuditRow {
  day: string;
  log_count: bigint;
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const role = String((session.user as { role?: string } | undefined)?.role || "").toUpperCase();
    if (role !== "ADMIN_MASTER" && role !== "MASTER_ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const [dbSizeRows, tableRows, connRows, settingCount, audit7dRows, auditTotalCount] =
      await Promise.all([
        prisma.$queryRaw<DbSizeRow[]>`
          SELECT pg_database_size(current_database())::bigint AS db_bytes
        `.catch(() => [] as DbSizeRow[]),
        prisma.$queryRaw<TableStatRow[]>`
          SELECT
            relname AS table_name,
            pg_total_relation_size(relid)::bigint AS total_bytes,
            pg_relation_size(relid)::bigint AS data_bytes,
            pg_indexes_size(relid)::bigint AS index_bytes,
            n_live_tup::bigint AS row_count
          FROM pg_stat_user_tables
          ORDER BY pg_total_relation_size(relid) DESC
          LIMIT 10
        `.catch(() => [] as TableStatRow[]),
        prisma.$queryRaw<ConnRow[]>`
          SELECT
            COUNT(*) FILTER (WHERE state = 'active')::int AS active_connections,
            COUNT(*) FILTER (WHERE state = 'idle')::int AS idle_connections,
            COUNT(*)::int AS total_connections,
            (SELECT setting::int FROM pg_settings WHERE name = 'max_connections') AS max_connections
          FROM pg_stat_activity
          WHERE datname = current_database()
        `.catch(() => [] as ConnRow[]),
        prisma.systemSetting.count().catch(() => 0),
        prisma.$queryRaw<DailyAuditRow[]>`
          SELECT
            TO_CHAR(DATE_TRUNC('day', "createdAt"), 'DD Mon') AS day,
            COUNT(*)::bigint AS log_count
          FROM "AuditLog"
          WHERE "createdAt" >= NOW() - INTERVAL '7 days'
          GROUP BY DATE_TRUNC('day', "createdAt")
          ORDER BY DATE_TRUNC('day', "createdAt") ASC
        `.catch(() => [] as DailyAuditRow[]),
        prisma.auditLog.count().catch(() => 0),
      ]);

    const dbBytes = Number(dbSizeRows?.[0]?.db_bytes ?? 0);
    const dbUsedMb = Number((dbBytes / (1024 * 1024)).toFixed(2));
    const dbUsagePercent = Number(
      Math.min(100, (dbUsedMb / SUPABASE_FREE_DB_LIMIT_MB) * 100).toFixed(1)
    );
    const dbRemainingMb = Number(
      Math.max(0, SUPABASE_FREE_DB_LIMIT_MB - dbUsedMb).toFixed(2)
    );

    const topTables = (tableRows || []).map((t: TableStatRow) => {
      const totalMb = Number((Number(t.total_bytes || 0) / (1024 * 1024)).toFixed(3));
      const dataMb = Number((Number(t.data_bytes || 0) / (1024 * 1024)).toFixed(3));
      const indexMb = Number((Number(t.index_bytes || 0) / (1024 * 1024)).toFixed(3));
      return {
        tableName: t.table_name,
        totalMb,
        dataMb,
        indexMb,
        rowCount: Number(t.row_count || 0),
      };
    });

    const systemSettingRow = topTables.find(
      (t: { tableName: string; totalMb: number }) => t.tableName.toLowerCase() === "systemsetting"
    );

    const conn = connRows?.[0] ?? {
      active_connections: 1,
      idle_connections: 0,
      total_connections: 1,
      max_connections: 60,
    };

    const connPercent = Number(
      Math.min(
        100,
        (conn.total_connections / Math.max(1, conn.max_connections)) * 100
      ).toFixed(1)
    );

    const mem = process.memoryUsage();
    const nodeHeapUsedMb = Math.round(mem.heapUsed / (1024 * 1024));
    const nodeRssMb = Math.round(mem.rss / (1024 * 1024));
    const vercelRamPercent = Number(
      Math.min(100, (nodeRssMb / VERCEL_HOBBY_RAM_MB) * 100).toFixed(1)
    );

    let overallStatus: "AMAN" | "WASPADA" | "KRITIS" = "AMAN";
    const alerts: string[] = [];

    if (dbUsagePercent >= 85) {
      overallStatus = "KRITIS";
      alerts.push(
        `Kapasitas database Supabase sudah ${dbUsagePercent}% (${dbUsedMb} MB dari 500 MB). Segera bersihkan log/arsip atau pertimbangkan upgrade / pindah ke VPS.`
      );
    } else if (dbUsagePercent >= 70) {
      overallStatus = "WASPADA";
      alerts.push(
        `Kapasitas database Supabase mulai penuh (${dbUsagePercent}% / ${dbUsedMb} MB dari 500 MB).`
      );
    }

    if (connPercent >= 80) {
      overallStatus = "KRITIS";
      alerts.push(
        `Koneksi database aktif tinggi (${conn.total_connections}/${conn.max_connections}). Pastikan Vercel memakai Transaction Pooler port 6543.`
      );
    } else if (connPercent >= 60 && overallStatus === "AMAN") {
      overallStatus = "WASPADA";
      alerts.push(
        `Pemakaian koneksi database mencapai ${connPercent}% (${conn.total_connections}/${conn.max_connections}).`
      );
    }

    if (nodeRssMb >= 850) {
      if (overallStatus === "AMAN") overallStatus = "WASPADA";
      alerts.push(
        `Memori Node.js (${nodeRssMb} MB) mendekati batas 1024 MB Serverless Lambda Vercel Hobby.`
      );
    }

    if (alerts.length === 0) {
      alerts.push(
        `Kapasitas Free/Trial masih aman. Sisa ruang database Supabase sekitar ${dbRemainingMb} MB (${(100 - dbUsagePercent).toFixed(1)}%).`
      );
    }

    const dailyActivity = (audit7dRows || []).map((r: DailyAuditRow) => ({
      day: r.day,
      aktivitas: Number(r.log_count || 0),
    }));

    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      overallStatus,
      alerts,
      supabase: {
        dbUsedMb,
        dbLimitMb: SUPABASE_FREE_DB_LIMIT_MB,
        dbRemainingMb,
        dbUsagePercent,
        activeConnections: conn.active_connections,
        idleConnections: conn.idle_connections,
        totalConnections: conn.total_connections,
        maxConnections: conn.max_connections,
        connPercent,
        systemSettingCount: settingCount,
        systemSettingMb: systemSettingRow?.totalMb ?? 0,
        notificationCount: auditTotalCount,
      },
      vercel: {
        isVercelRuntime: process.env.VERCEL === "1",
        region: process.env.VERCEL_REGION || "Local / Node Server",
        nodeRssMb,
        nodeHeapUsedMb,
        ramLimitMb: VERCEL_HOBBY_RAM_MB,
        ramPercent: vercelRamPercent,
        bundleLimitMb: VERCEL_HOBBY_BUNDLE_MB,
        uploadPayloadLimitMb: VERCEL_API_UPLOAD_MB,
      },
      topTables,
      dailyActivity,
    });
  } catch (error) {
    console.error("Cloud Quota Monitor Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memuat metrik kuota Supabase & Vercel." },
      { status: 500 }
    );
  }
}

