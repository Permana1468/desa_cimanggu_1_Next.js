"use client";

import React, { useMemo, useState, useEffect } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  Coins,
  Banknote,
  PieChart as PieChartIcon,
  BarChart3,
  Layers,
  Table,
  Maximize2,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
} from "lucide-react";
import { getRkkdPagus, getRkkdBelanjaStore, type RkkdSourceKey } from "@/lib/rkkdStore";
import type {
  PendapatanApbdes,
  BelanjaApbdesItem,
  PembiayaanApbdesItem,
} from "./ApbdesTotalTab";

interface ApbdesInfografisViewProps {
  pendapatanList: PendapatanApbdes[];
  belanjaList: BelanjaApbdesItem[];
  pembiayaanList: PembiayaanApbdesItem[];
  totalPendapatan: number;
  totalBelanja: number;
  surplusDefisit: number;
  silpaBerjalan: number;
  kopHeaderData: {
    nomorPerdes: string;
    tahunPerdes: string;
    tahunAnggaran: string;
    namaDesa: string;
  };
  onOpenTable: () => void;
  onOpenFullscreenPreview: () => void;
}

const PENDAPATAN_COLORS = [
  "#10b981", // emerald
  "#3b82f6", // blue
  "#8b5cf6", // violet
  "#f59e0b", // amber
  "#06b6d4", // cyan
  "#ec4899", // pink
  "#64748b", // slate
];

const BIDANG_META: Array<{
  code: "1" | "2" | "3" | "4" | "5";
  shortName: string;
  fullName: string;
  color: string;
  badgeCls: string;
}> = [
  {
    code: "1",
    shortName: "Pemerintahan Desa",
    fullName: "Bidang Penyelenggaraan Pemerintahan Desa",
    color: "#2563eb",
    badgeCls: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    code: "2",
    shortName: "Pembangunan Desa",
    fullName: "Bidang Pelaksanaan Pembangunan Desa",
    color: "#10b981",
    badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    code: "3",
    shortName: "Pembinaan Kemasyarakatan",
    fullName: "Bidang Pembinaan Kemasyarakatan",
    color: "#8b5cf6",
    badgeCls: "bg-purple-50 text-purple-700 border-purple-200",
  },
  {
    code: "4",
    shortName: "Pemberdayaan Masyarakat",
    fullName: "Bidang Pemberdayaan Masyarakat",
    color: "#f59e0b",
    badgeCls: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    code: "5",
    shortName: "Bencana, Darurat & Mendesak",
    fullName: "Bidang Penanggulangan Bencana, Darurat & Mendesak Desa",
    color: "#ef4444",
    badgeCls: "bg-rose-50 text-rose-700 border-rose-200",
  },
];

const JENIS_BELANJA_META: Array<{
  kode: "5.1." | "5.2." | "5.3." | "5.4.";
  label: string;
  desc: string;
  gradient: string;
  barColor: string;
}> = [
  {
    kode: "5.1.",
    label: "Belanja Pegawai",
    desc: "Siltap, Tunjangan & Jaminan Sosial",
    gradient: "from-blue-600 to-indigo-700",
    barColor: "bg-blue-500",
  },
  {
    kode: "5.2.",
    label: "Belanja Barang & Jasa",
    desc: "Operasional, Honorarium, ATK & Kegiatan",
    gradient: "from-emerald-600 to-teal-700",
    barColor: "bg-emerald-500",
  },
  {
    kode: "5.3.",
    label: "Belanja Modal",
    desc: "Pembangunan Jalan, Gedung & Aset Tetap",
    gradient: "from-amber-500 to-orange-600",
    barColor: "bg-amber-500",
  },
  {
    kode: "5.4.",
    label: "Belanja Tidak Terduga",
    desc: "Penanggulangan Bencana, Darurat & BLT",
    gradient: "from-rose-500 to-pink-600",
    barColor: "bg-rose-500",
  },
];

const formatRp = (val: number) => `Rp ${Math.round(val || 0).toLocaleString("id-ID")}`;

export function ApbdesInfografisView({
  pendapatanList,
  belanjaList,
  pembiayaanList,
  totalPendapatan,
  totalBelanja,
  surplusDefisit,
  silpaBerjalan,
  kopHeaderData,
  onOpenTable,
  onOpenFullscreenPreview,
}: ApbdesInfografisViewProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const pctAlokasi =
    totalPendapatan > 0
      ? Math.min(100, Number(((totalBelanja / totalPendapatan) * 100).toFixed(1)))
      : 0;

  // 1. Pendapatan Chart Data
  const pendapatanChartData = useMemo(() => {
    const grouped = new Map<string, { name: string; label: string; value: number }>();
    pendapatanList.forEach((p) => {
      const key = (p.sumberDana || p.nama || "LAIN").toUpperCase();
      const existing = grouped.get(key);
      if (existing) {
        existing.value += p.paguAnggaran || 0;
      } else {
        grouped.set(key, {
          name: key,
          label: p.nama,
          value: p.paguAnggaran || 0,
        });
      }
    });
    return Array.from(grouped.values())
      .filter((d) => d.value > 0)
      .sort((a, b) => b.value - a.value)
      .map((d, idx) => ({
        ...d,
        percent:
          totalPendapatan > 0
            ? Number(((d.value / totalPendapatan) * 100).toFixed(1))
            : 0,
        color: PENDAPATAN_COLORS[idx % PENDAPATAN_COLORS.length],
      }));
  }, [pendapatanList, totalPendapatan]);

  // 2. Belanja per Bidang Data
  const bidangChartData = useMemo(() => {
    return BIDANG_META.map((meta) => {
      const matching = belanjaList.filter((b) => b.bidangCode === meta.code);
      const total = matching.reduce((acc, cur) => acc + (cur.anggaran || 0), 0);
      const percent =
        totalBelanja > 0 ? Number(((total / totalBelanja) * 100).toFixed(1)) : 0;
      return {
        ...meta,
        total,
        percent,
        count: matching.length,
        juta: Number((total / 1_000_000).toFixed(2)),
      };
    });
  }, [belanjaList, totalBelanja]);

  // 3. Belanja per Jenis (5.1 - 5.4)
  const jenisBelanjaData = useMemo(() => {
    return JENIS_BELANJA_META.map((meta) => {
      const matching = belanjaList.filter((b) => b.jenisBelanjaKode === meta.kode);
      const total = matching.reduce((acc, cur) => acc + (cur.anggaran || 0), 0);
      const percent =
        totalBelanja > 0 ? Number(((total / totalBelanja) * 100).toFixed(1)) : 0;
      return {
        ...meta,
        total,
        percent,
        count: matching.length,
      };
    });
  }, [belanjaList, totalBelanja]);

  // 4. RKKD Pagu vs Alokasi per Sumber Dana
  const rkkdComparison = useMemo(() => {
    const pagus = getRkkdPagus();
    const belanjaStore = getRkkdBelanjaStore();
    const sources: Array<{ key: RkkdSourceKey; label: string; color: string }> = [
      { key: "ADD", label: "ADD (Alokasi Dana Desa)", color: "bg-blue-600" },
      { key: "DDS", label: "DD (Dana Desa APBN)", color: "bg-emerald-600" },
      { key: "PBH", label: "BHPRD (Bagi Hasil Pajak)", color: "bg-purple-600" },
      { key: "PBK", label: "BANKEU Kabupaten", color: "bg-cyan-600" },
      { key: "PBP", label: "BANPROV Jawa Barat", color: "bg-indigo-600" },
    ];
    return sources.map((s) => {
      const pagu = pagus[s.key] || 0;
      const terpakai = (belanjaStore[s.key] || []).reduce(
        (acc, it) => acc + (it.anggaran || 0),
        0
      );
      const percent = pagu > 0 ? Math.min(100, Number(((terpakai / pagu) * 100).toFixed(1))) : 0;
      return {
        ...s,
        pagu,
        terpakai,
        sisa: pagu - terpakai,
        percent,
      };
    });
  }, [pendapatanList, belanjaList, pembiayaanList]);

  // 5. Pembiayaan Summary
  const pembiayaanSummary = useMemo(() => {
    const penerimaan = pembiayaanList
      .filter((p) => p.type === "PENERIMAAN")
      .reduce((a, b) => a + b.anggaran, 0);
    const pengeluaran = pembiayaanList
      .filter((p) => p.type === "PENGELUARAN")
      .reduce((a, b) => a + b.anggaran, 0);
    return {
      penerimaan,
      pengeluaran,
      netto: penerimaan - pengeluaran,
    };
  }, [pembiayaanList]);

  return (
    <div className="space-y-6 no-print animate-in fade-in duration-300">
      {/* PRESENTATION HERO BANNER */}
      <div className="bg-gradient-to-br from-sky-50 via-white to-emerald-50 rounded-3xl p-6 sm:p-8 text-slate-900 shadow-sm border border-emerald-200/80 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-emerald-300/20 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-[10px] font-black uppercase tracking-widest">
              <Sparkles size={12} /> Infografis Presentasi APBDes TA {kopHeaderData.tahunAnggaran}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
              Postur Anggaran Desa {kopHeaderData.namaDesa}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              Peraturan Desa Nomor <span className="font-bold text-slate-900">{kopHeaderData.nomorPerdes}</span> Tahun{" "}
              <span className="font-bold text-slate-900">{kopHeaderData.tahunPerdes}</span> • Rasio Alokasi Belanja{" "}
              <span className="font-black text-emerald-700">{pctAlokasi}%</span> dari Total Pendapatan
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="px-4 py-2.5 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Status Postur APBDes
              </p>
              <p className={`text-xs sm:text-sm font-black flex items-center gap-1.5 mt-0.5 ${surplusDefisit >= 0 ? "text-emerald-700" : "text-amber-700"}`}>
                {surplusDefisit >= 0 ? (
                  <>
                    <CheckCircle2 size={15} /> Surplus {formatRp(surplusDefisit)}
                  </>
                ) : (
                  <>
                    <AlertTriangle size={15} className="text-amber-600" /> Defisit {formatRp(Math.abs(surplusDefisit))}
                  </>
                )}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenTable}
              className="px-4 py-2.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-extrabold flex items-center gap-2 transition-all shadow-xs cursor-pointer"
            >
              <Table size={15} /> Kelola Tabel Data
            </button>

            <button
              type="button"
              onClick={onOpenFullscreenPreview}
              className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black flex items-center gap-2 transition-all shadow-md shadow-emerald-600/20 cursor-pointer"
            >
              <Maximize2 size={15} /> Preview Full Screen
            </button>
          </div>
        </div>
      </div>

      {/* GRID 1: PENDAPATAN DONUT + BELANJA PER BIDANG BAR CHART */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* PENDAPATAN PER SUMBER DANA (5 cols) */}
        <div className="xl:col-span-5 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center">
                  <PieChartIcon size={20} />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">Komposisi Pendapatan</h3>
                  <p className="text-[11px] font-semibold text-slate-400">
                    Proporsi sumber pendapatan desa ({pendapatanChartData.length} sumber)
                  </p>
                </div>
              </div>
              <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                100%
              </span>
            </div>

            <div className="h-[220px] w-full min-w-0">
              {mounted ? (
                <ResponsiveContainer width="100%" height={220} minWidth={0}>
                  <PieChart>
                    <Pie
                      data={pendapatanChartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={56}
                      outerRadius={88}
                      paddingAngle={3}
                    >
                      {pendapatanChartData.map((entry, idx) => (
                        <Cell key={idx} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: any, _name: any, props: any) => [
                        `${formatRp(Number(value))} (${props?.payload?.percent ?? 0}%)`,
                        props?.payload?.label || props?.payload?.name,
                      ]}
                      contentStyle={{
                        borderRadius: "14px",
                        border: "1px solid #e2e8f0",
                        fontSize: "12px",
                        fontWeight: 700,
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full w-full rounded-2xl bg-slate-50 animate-pulse" />
              )}
            </div>
          </div>

          <div className="space-y-2.5 mt-2">
            {pendapatanChartData.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3 px-3 py-2 rounded-2xl bg-slate-50/80 border border-slate-100"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-black text-slate-800 truncate">
                      {item.name} — <span className="font-semibold text-slate-500">{item.label}</span>
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-black text-slate-900 font-mono">{formatRp(item.value)}</p>
                  <p className="text-[10px] font-bold text-emerald-700">{item.percent}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* BELANJA PER BIDANG PERMENDAGRI 20/2018 (7 cols) */}
        <div className="xl:col-span-7 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center">
                  <BarChart3 size={20} />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">Alokasi Belanja per Bidang</h3>
                  <p className="text-[11px] font-semibold text-slate-400">
                    Distribusi anggaran Bidang 1 s/d Bidang 5 (dalam Juta Rupiah &amp; %)
                  </p>
                </div>
              </div>
              <span className="text-xs font-black text-slate-800 font-mono bg-slate-100 px-3 py-1 rounded-full">
                {formatRp(totalBelanja)}
              </span>
            </div>

            <div className="h-[220px] w-full min-w-0">
              {mounted ? (
                <ResponsiveContainer width="100%" height={220} minWidth={0}>
                  <BarChart
                    data={bidangChartData}
                    margin={{ top: 10, right: 16, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis
                      dataKey="shortName"
                      tick={{ fill: "#475569", fontSize: 10, fontWeight: 700 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: "#64748b", fontSize: 10, fontWeight: 700 }}
                      axisLine={false}
                      tickLine={false}
                      unit=" Jt"
                    />
                    <Tooltip
                      formatter={(_val: any, _name: any, props: any) => [
                        `${formatRp(props?.payload?.total ?? 0)} (${props?.payload?.percent ?? 0}%)`,
                        props?.payload?.fullName,
                      ]}
                      contentStyle={{
                        borderRadius: "14px",
                        border: "1px solid #e2e8f0",
                        fontSize: "12px",
                        fontWeight: 700,
                      }}
                    />
                    <Bar dataKey="juta" radius={[10, 10, 0, 0]}>
                      {bidangChartData.map((entry) => (
                        <Cell key={entry.code} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full w-full rounded-2xl bg-slate-50 animate-pulse" />
              )}
            </div>
          </div>

          {/* 5 BIDANG BREAKDOWN LIST */}
          <div className="space-y-2.5 mt-4">
            {bidangChartData.map((b) => (
              <div key={b.code} className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`px-2 py-0.5 rounded-lg border text-[10px] font-black ${b.badgeCls}`}>
                      Bidang {b.code}
                    </span>
                    <span className="font-bold text-slate-800 truncate">{b.fullName}</span>
                    <span className="text-[10px] font-semibold text-slate-400 shrink-0">
                      ({b.count} pos)
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 font-mono">
                    <span className="text-xs font-black text-slate-900">{formatRp(b.total)}</span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-black min-w-[46px] text-center">
                      {b.percent}%
                    </span>
                  </div>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${Math.min(100, Math.max(b.total > 0 ? 3 : 0, b.percent))}%`,
                      backgroundColor: b.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ROW 2: STRUKTUR JENIS BELANJA (5.1 - 5.4) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {jenisBelanjaData.map((jb) => (
          <div
            key={jb.kode}
            className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-xl bg-blue-600 text-white font-mono text-[11px] font-black">
                {jb.kode}
              </span>
              <span className="text-sm font-black text-slate-800">{jb.percent}%</span>
            </div>
            <div>
              <h4 className="text-sm font-black text-slate-900">{jb.label}</h4>
              <p className="text-[11px] font-medium text-slate-400">{jb.desc}</p>
            </div>
            <div className="text-lg font-black text-slate-900 font-mono">{formatRp(jb.total)}</div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${jb.barColor} rounded-full transition-all duration-700`}
                style={{ width: `${Math.min(100, Math.max(jb.total > 0 ? 4 : 0, jb.percent))}%` }}
              />
            </div>
            <p className="text-[10px] font-bold text-slate-500">{jb.count} Rincian Rekening</p>
          </div>
        ))}
      </div>

      {/* ROW 3: KONSOLIDASI SERAPAN RKKD & RINGKASAN PEMBIAYAAN */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* SERAPAN PAGU RKKD PER SUMBER */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Layers size={18} />
              </div>
              <div>
                <h3 className="text-base font-black text-slate-900">
                  Realisasi Konsolidasi RKKD per Sumber Dana
                </h3>
                <p className="text-[11px] font-semibold text-slate-400">
                  Perbandingan Pagu Indikatif vs Total Alokasi RKKD terkini
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3.5">
            {rkkdComparison.map((src) => (
              <div key={src.key} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-black text-slate-800">{src.label}</span>
                  <div className="font-mono text-xs flex items-center gap-2">
                    <span className="font-black text-slate-900">{formatRp(src.terpakai)}</span>
                    <span className="text-slate-400">/ {formatRp(src.pagu)}</span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-black ${
                        src.sisa === 0
                          ? "bg-emerald-50 text-emerald-700"
                          : src.sisa < 0
                          ? "bg-rose-50 text-rose-700"
                          : "bg-amber-50 text-amber-800"
                      }`}
                    >
                      {src.percent}%
                    </span>
                  </div>
                </div>
                <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${src.color} rounded-full transition-all duration-700`}
                    style={{ width: `${Math.min(100, Math.max(src.terpakai > 0 ? 3 : 0, src.percent))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RINGKASAN PEMBIAYAAN & SALDO AKHIR */}
        <div className="bg-gradient-to-br from-indigo-50/70 via-white to-sky-50 rounded-3xl p-6 text-slate-900 shadow-sm border border-indigo-200 flex flex-col justify-between space-y-4">
          <div className="space-y-1 border-b border-indigo-100 pb-3">
            <div className="flex items-center gap-2 text-indigo-700 text-xs font-black uppercase tracking-wider">
              <TrendingUp size={15} /> Ringkasan Pembiayaan (Akun 6)
            </div>
            <h3 className="text-lg font-black text-slate-900">SiLPA &amp; Keseimbangan Akhir</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center p-3 rounded-2xl bg-white border border-slate-200">
              <span className="font-semibold text-slate-700">6.1 Penerimaan Pembiayaan</span>
              <span className="font-mono font-black text-emerald-700">
                {formatRp(pembiayaanSummary.penerimaan)}
              </span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-2xl bg-white border border-slate-200">
              <span className="font-semibold text-slate-700">6.2 Pengeluaran Pembiayaan</span>
              <span className="font-mono font-black text-rose-700">
                {formatRp(pembiayaanSummary.pengeluaran)}
              </span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-2xl bg-white border border-slate-200">
              <span className="font-semibold text-slate-700">Pembiayaan Netto</span>
              <span className="font-mono font-black text-indigo-700">
                {formatRp(pembiayaanSummary.netto)}
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-100 to-emerald-100 border border-indigo-200">
            <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-900">
              SiLPA Tahun Berjalan
            </p>
            <p className="text-2xl font-black font-mono text-slate-900 mt-0.5">
              {formatRp(silpaBerjalan)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

