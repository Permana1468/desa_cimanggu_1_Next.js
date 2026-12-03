import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { resolveEffectiveRole } from "@/lib/roleResolver";
import { PERENCANAAN_SYNC_KEYS } from "@/lib/perencanaanCloudSync";

const ALLOWED_KEYS = new Set<string>(PERENCANAAN_SYNC_KEYS);

const WRITE_ROLES = new Set([
  "MASTER_ADMIN",
  "ADMIN_MASTER",
  "ADMIN_DESA",
  "OPERATOR_DESA",
  "KADES",
  "SEKDES",
  "KAUR",
  "KAUR_PERENCANAAN",
  "KAUR_KEUANGAN",
  "KAUR_TU",
  "KASI",
  "OPERATOR",
]);

function canWritePerencanaan(role: string) {
  const upper = role.trim().toUpperCase();
  if (!upper) return false;
  return (
    WRITE_ROLES.has(upper) ||
    upper.startsWith("KAUR") ||
    upper.startsWith("KASI") ||
    upper.startsWith("ADMIN") ||
    upper.startsWith("OPERATOR")
  );
}

function getWorkspaceRecordId(tenantId?: string | null) {
  const safeTenant = (tenantId || "default").replace(/[^a-zA-Z0-9_-]/g, "_");
  return `perencanaan_workspace_${safeTenant}`;
}

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const tenantId = (session.user as any).tenantId || "default";
    const recordId = getWorkspaceRecordId(tenantId);

    const row = await prisma.systemSetting.findUnique({
      where: { id: recordId },
    });

    const settingsObj =
      row?.settings && typeof row.settings === "object" ? (row.settings as Record<string, any>) : null;
    const rawData =
      settingsObj?.data && typeof settingsObj.data === "object"
        ? (settingsObj.data as Record<string, string | null>)
        : {};

    const filteredData: Record<string, string> = {};
    for (const [k, v] of Object.entries(rawData)) {
      if (ALLOWED_KEYS.has(k) && typeof v === "string") {
        filteredData[k] = v;
      }
    }

    return NextResponse.json({
      exists: Boolean(row && Object.keys(filteredData).length > 0),
      updatedAt: row?.updatedAt?.toISOString() || null,
      data: filteredData,
    });
  } catch (error: any) {
    console.error("[PERENCANAAN_SYNC_GET]", error);
    return NextResponse.json(
      { error: error?.message || "Gagal membaca data perencanaan dari database" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userRole = resolveEffectiveRole(session.user as any);
  if (!canWritePerencanaan(userRole)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const incoming =
      body?.data && typeof body.data === "object" ? (body.data as Record<string, unknown>) : null;
    if (!incoming) {
      return NextResponse.json({ error: "Payload data tidak valid" }, { status: 400 });
    }

    const mode = body?.mode === "replace" ? "replace" : "merge";
    const tenantId = (session.user as any).tenantId || "default";
    const recordId = getWorkspaceRecordId(tenantId);

    const sanitizedIncoming: Record<string, string> = {};
    const deletedKeys = new Set<string>();
    for (const [k, v] of Object.entries(incoming)) {
      if (!ALLOWED_KEYS.has(k)) continue;
      if (typeof v === "string") {
        sanitizedIncoming[k] = v;
      } else if (v === null) {
        deletedKeys.add(k);
      }
    }

    const saved = await prisma.$transaction(async (tx) => {
      let nextData: Record<string, string> = sanitizedIncoming;
      if (mode === "merge") {
        const existing = await tx.systemSetting.findUnique({ where: { id: recordId } });
        const existingObj =
          existing?.settings && typeof existing.settings === "object"
            ? (existing.settings as Record<string, any>)
            : null;
        const existingData =
          existingObj?.data && typeof existingObj.data === "object"
            ? (existingObj.data as Record<string, string>)
            : {};
        nextData = { ...existingData, ...sanitizedIncoming };
        for (const delKey of deletedKeys) {
          delete nextData[delKey];
        }
      }

      const payload = {
        tenantId,
        updatedBy: (session.user as any).email || (session.user as any).name || "unknown",
        data: nextData,
      };

      const upserted = await tx.systemSetting.upsert({
        where: { id: recordId },
        create: {
          id: recordId,
          settings: payload as any,
        },
        update: {
          settings: payload as any,
        },
      });
      return { upserted, count: Object.keys(nextData).length };
    });

    return NextResponse.json({
      success: true,
      updatedAt: saved.upserted.updatedAt.toISOString(),
      count: saved.count,
    });
  } catch (error: any) {
    console.error("[PERENCANAAN_SYNC_POST]", error);
    return NextResponse.json(
      { error: error?.message || "Gagal menyimpan data perencanaan ke database" },
      { status: 500 }
    );
  }
}

