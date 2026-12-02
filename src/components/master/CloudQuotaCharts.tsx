"use client";

import React from "react";
import useSWR from "swr";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import {
  Database,
  Cloud,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  RefreshCw,
  HardDrive,
  Activity,
  Server,
  Layers,
} from "lucide-react";

interface TableStat {
  tableName: string;
  totalMb: number;
  dataMb: number;
  indexMb: number;
  rowCount: number;
}

interface DailyActivityStat {
  day: string;
  aktivitas: number;
}

interface CloudQuotaResponse {
  success: boolean;
  timestamp: string;
  overallStatus: "AMAN" | "WASPADA" | "KRITIS";
  alerts: string[];
  supabase: {
    dbUsedMb: number;
    dbLimitMb: number;
    dbRemainingMb: number;
    dbUsagePercent: number;
    activeConnections: number;
    idleConnections: number;
    totalConnections: number;
    maxConnections: number;
    connPercent: number;
    systemSettingCount: number;
    systemSettingMb: number;
    notificationCount: number;
  };
  vercel: {
    isVercelRuntime: boolean;
    region: string;
    nodeRssMb: number;
    nodeHeapUsedMb: number;
    ramLimitMb: number;
    ramPercent: number;
    bundleLimitMb: number;
    uploadPayloadLimitMb: number;
  };
  topTables: TableStat[];
  dailyActivity: DailyActivityStat[];
}

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function CloudQuotaCharts() {
  const { data, isLoading, isValidating, mutate } = useSWR<CloudQuotaResponse>(
    "/api/master/cloud-quota",
    fetcher,
    {
      refreshInterval: 30000,
      revalidateOnFocus: true,
    }
  );

  const status = data?.overallStatus || "AMAN";
  const statusStyles =
    status === "KRITIS"
      ? {
          badge: "bg-rose-500/15 text-rose-700 border-rose-200",
          banner: "bg-rose-50 border-rose-200 text-rose-900",
          dot: "bg-rose-500",
          icon: ShieldAlert,
        }
      : status === "WASPADA"
      ? {
          badge: "bg-amber-500/15 text-amber-700 border-amber-200",
          banner: "bg-amber-50 border-amber-200 text-amber-900",
          dot: "bg-amber-500",
          icon: AlertTriangle,
        }
      : {
          badge: "bg-emerald-500/15 text-emerald-700 border-emerald-200",
          banner: "bg-emerald-50 border-emerald-200 text-emerald-900",
          dot: "bg-emerald-500",
          icon: CheckCircle2,
        };

  const StatusIcon = statusStyles.icon;

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-sm space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center shrink-0">
            <Cloud size={22} />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
              Monitor Kuota Free/Trial Supabase &amp; Vercel
            </h3>
            <p className="text-xs font-semibold text-slate-400">
              Pantauan kapasitas database 500 MB, koneksi pool, memori runtime, dan tabel terbesar secara real-time
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <span
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-black ${statusStyles.badge}`}
          >
            <span className={`w-2 h-2 rounded-full ${statusStyles.dot} animate-pulse`} />
            STATUS: {status}
          </span>
          <button
            type="button"
            onClick={() => mutate()}
            disabled={isValidating}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors disabled:opacity-50"
          >
            <RefreshCw size={13} className={isValidating ? "animate-spin" : ""} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* ALERT BANNER */}
      {data?.alerts && data.alerts.length > 0 && (
        <div className={`rounded-2xl border p-4 flex items-start gap-3 ${statusStyles.banner}`}>
          <StatusIcon size={18} className="shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs font-semibold">
            {data.alerts.map((msg, i) => (
              <p key={i}>{msg}</p>
            ))}
          </div>
        </div>
      )}

      {/* 4 QUOTA KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <QuotaCard
          icon={Database}
          title="Database PostgreSQL (Supabase)"
          value={
            isLoading
              ? "Memuat..."
              : `${data?.supabase.dbUsedMb ?? 0} / ${data?.supabase.dbLimitMb ?? 500} MB`
          }
          sub={
            isLoading
              ? "..."
              : `Sisa ${data?.supabase.dbRemainingMb ?? 500} MB • ${data?.supabase.dbUsagePercent ?? 0}% terpakai`
          }
          percent={data?.supabase.dbUsagePercent ?? 0}
          barColor={
            (data?.supabase.dbUsagePercent ?? 0) >= 85
              ? "bg-rose-500"
              : (data?.supabase.dbUsagePercent ?? 0) >= 70
              ? "bg-amber-500"
              : "bg-emerald-500"
          }
        />

        <QuotaCard
          icon={Activity}
          title="Koneksi Aktif PostgreSQL"
          value={
            isLoading
              ? "Memuat..."
              : `${data?.supabase.totalConnections ?? 0} / ${data?.supabase.maxConnections ?? 60}`
          }
          sub={
            isLoading
              ? "..."
              : `Aktif: ${data?.supabase.activeConnections ?? 0} • Idle: ${data?.supabase.idleConnections ?? 0} (${data?.supabase.connPercent ?? 0}%)`
          }
          percent={data?.supabase.connPercent ?? 0}
          barColor={
            (data?.supabase.connPercent ?? 0) >= 80
              ? "bg-rose-500"
              : (data?.supabase.connPercent ?? 0) >= 60
              ? "bg-amber-500"
              : "bg-blue-500"
          }
        />

        <QuotaCard
          icon={Layers}
          title="Data JSON & Snapshot (SystemSetting)"
          value={
            isLoading
              ? "Memuat..."
              : `${data?.supabase.systemSettingMb ?? 0} MB`
          }
          sub={
            isLoading
              ? "..."
              : `${data?.supabase.systemSettingCount ?? 0} key konfigurasi • ${data?.supabase.notificationCount ?? 0} log audit`
          }
          percent={Math.min(100, Math.round(((data?.supabase.systemSettingMb ?? 0) / 100) * 100))}
          barColor="bg-indigo-500"
        />

        <QuotaCard
          icon={Server}
          title="Memori Runtime vs Limit Vercel"
          value={
            isLoading
              ? "Memuat..."
              : `${data?.vercel.nodeRssMb ?? 0} / ${data?.vercel.ramLimitMb ?? 1024} MB`
          }
          sub={
            isLoading
              ? "..."
              : `Heap ${data?.vercel.nodeHeapUsedMb ?? 0} MB • Upload API max ${data?.vercel.uploadPayloadLimitMb ?? 4.5} MB`
          }
          percent={data?.vercel.ramPercent ?? 0}
          barColor={
            (data?.vercel.ramPercent ?? 0) >= 85
              ? "bg-rose-500"
              : (data?.vercel.ramPercent ?? 0) >= 70
              ? "bg-amber-500"
              : "bg-teal-500"
          }
        />
      </div>

      {/* CHARTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CHART 1: TOP 10 LARGEST TABLES */}
        <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <HardDrive size={16} className="text-indigo-600" />
                Top 10 Tabel Pemakan Kuota Terbesar (MB)
              </h4>
              <p className="text-[11px] font-semibold text-slate-400">
                Ukuran tabel + index riil di PostgreSQL
              </p>
            </div>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data?.topTables || []}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 10, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fill: "#64748b", fontSize: 10, fontWeight: 700 }}
                  axisLine={false}
                  tickLine={false}
                  unit=" MB"
                />
                <YAxis
                  type="category"
                  dataKey="tableName"
                  width={125}
                  tick={{ fill: "#334155", fontSize: 10, fontWeight: 700 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value: any, _name: any, props: any) => [
                    `${value} MB (${(props?.payload?.rowCount ?? 0).toLocaleString("id-ID")} baris)`,
                    "Total Ukuran",
                  ]}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                    fontSize: "12px",
                    fontWeight: 700,
                  }}
                />
                <Bar dataKey="totalMb" radius={[0, 6, 6, 0]}>
                  {(data?.topTables || []).map((_, idx) => (
                    <Cell
                      key={idx}
                      fill={idx === 0 ? "#4f46e5" : idx < 3 ? "#3b82f6" : "#64748b"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CHART 2: 7-DAY DATABASE LOG & ACTIVITY GROWTH */}
        <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4 sm:p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Activity size={16} className="text-emerald-600" />
                Tren Pertumbuhan Log &amp; Aktivitas (7 Hari)
              </h4>
              <p className="text-[11px] font-semibold text-slate-400">
                Indikator laju penambahan record harian ke database
              </p>
            </div>
            <span className="text-[10px] font-black px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-600">
              {data?.vercel.isVercelRuntime ? `Vercel (${data.vercel.region})` : "Local / Node"}
            </span>
          </div>

          <div className="h-[195px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={
                  data?.dailyActivity && data.dailyActivity.length > 0
                    ? data.dailyActivity
                    : [{ day: "Hari Ini", aktivitas: 0 }]
                }
                margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="quotaActivityGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                  dataKey="day"
                  tick={{ fill: "#64748b", fontSize: 10, fontWeight: 700 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#64748b", fontSize: 10, fontWeight: 700 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                    fontSize: "12px",
                    fontWeight: 700,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="aktivitas"
                  name="Aktivitas / Log"
                  stroke="#10b981"
                  strokeWidth={3}
                  fill="url(#quotaActivityGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* AMBANG BATAS MIGRASI */}
          <div className="mt-3 pt-3 border-t border-slate-200/70 grid grid-cols-3 gap-2 text-[10px] font-bold">
            <div className="bg-emerald-50 border border-emerald-200/70 rounded-xl px-2.5 py-1.5 text-emerald-800">
              Aman: &lt; 70% (&lt;350 MB)
            </div>
            <div className="bg-amber-50 border border-amber-200/70 rounded-xl px-2.5 py-1.5 text-amber-800">
              Waspada: 70–84%
            </div>
            <div className="bg-rose-50 border border-rose-200/70 rounded-xl px-2.5 py-1.5 text-rose-800">
              Kritis / Migrasi: &ge; 85%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuotaCard({
  icon: Icon,
  title,
  value,
  sub,
  percent,
  barColor,
}: {
  icon: any;
  title: string;
  value: string;
  sub: string;
  percent: number;
  barColor: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold text-slate-500 leading-tight">{title}</span>
        <Icon size={16} className="text-slate-400 shrink-0" />
      </div>
      <div className="text-lg font-black text-slate-900 tabular-nums">{value}</div>
      <div className="h-2 w-full bg-slate-200/70 rounded-full overflow-hidden">
        <div
          className={`h-full ${barColor} rounded-full transition-all duration-700`}
          style={{ width: `${Math.min(100, Math.max(4, percent))}%` }}
        />
      </div>
      <p className="text-[10px] font-semibold text-slate-500">{sub}</p>
    </div>
  );
}

