"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { fastNavigateUrl } from "@/lib/fastTabNav";
import {
  FileText,
  CheckCircle2,
  Clock,
  Banknote,
  RefreshCw,
  ArrowRight,
  QrCode,
  UserCheck,
  FileCheck2,
  Loader2,
  Sparkles,
  Eye,
  Printer,
} from "lucide-react";
import { getSekdesCommandCenterData, verifySuratBySekdes } from "@/actions/sekdes";
import { triggerNotificationRefresh } from "@/hooks/useNotifications";
import {
  getRkkdPagus,
  getRkkdBelanjaStore,
  type RkkdSourceKey,
} from "@/lib/rkkdStore";
import {
  installPerencanaanStorageHook,
  syncPerencanaanFromCloud,
} from "@/lib/perencanaanCloudSync";
import { CloudSyncIndicator } from "../perencanaan/CloudSyncIndicator";

const SekdesRkkdPreviewTab = dynamic(
  () => import("../sekdes/SekdesRkkdPreviewTab").then((m) => m.SekdesRkkdPreviewTab),
  {
    loading: () => (
      <div className="p-10 flex flex-col items-center justify-center min-h-[300px] gap-2">
        <Loader2 className="w-7 h-7 text-blue-600 animate-spin" />
        <span className="text-xs font-bold text-slate-400">Memuat Preview RKKD...</span>
      </div>
    ),
  }
);

const ApbdesTotalTab = dynamic(
  () => import("../perencanaan/ApbdesTotalTab").then((m) => m.ApbdesTotalTab),
  {
    loading: () => (
      <div className="p-10 flex flex-col items-center justify-center min-h-[300px] gap-2">
        <Loader2 className="w-7 h-7 text-emerald-600 animate-spin" />
        <span className="text-xs font-bold text-slate-400">Memuat Preview APBDes...</span>
      </div>
    ),
  }
);

const TAB_TO_SOURCE: Record<string, RkkdSourceKey> = {
  "sekdes-rkkd": "ADD",
  "rkkd-add": "ADD",
  "rkkd-dd": "DDS",
  "rkkd-bhprd": "PBH",
  "rkkd-bankeu": "PBK",
  "rkkd-banprov": "PBP",
};

const RKKD_CARDS: {
  key: RkkdSourceKey;
  slug: string;
  title: string;
  desc: string;
}[] = [
  { key: "ADD", slug: "rkkd-add", title: "1. RKKD ADD", desc: "Alokasi Dana Desa" },
  { key: "DDS", slug: "rkkd-dd", title: "2. RKKD DD", desc: "Dana Desa APBN" },
  { key: "PBH", slug: "rkkd-bhprd", title: "3. RKKD BHPRD", desc: "Bagi Hasil Pajak" },
  { key: "PBK", slug: "rkkd-bankeu", title: "4. RKKD BANKEU", desc: "Bantuan Kabupaten" },
  { key: "PBP", slug: "rkkd-banprov", title: "5. RKKD BANPROV", desc: "Bantuan Provinsi" },
];

const formatRp = (val: number) =>
  `Rp ${Math.round(val || 0).toLocaleString("id-ID")}`;

interface LiveRkkdSummary {
  totalPagu: number;
  totalBelanja: number;
  sisaPagu: number;
  alokasiPersen: number;
  bySource: Record<RkkdSourceKey, { pagu: number; belanja: number; count: number }>;
}

function readLiveRkkdSummary(): LiveRkkdSummary {
  const pagus = getRkkdPagus();
  const store = getRkkdBelanjaStore();
  const keys: RkkdSourceKey[] = ["ADD", "DDS", "PBH", "PBK", "PBP"];
  let totalPagu = 0;
  let totalBelanja = 0;
  const bySource = {} as Record<RkkdSourceKey, { pagu: number; belanja: number; count: number }>;

  for (const k of keys) {
    const pagu = Math.round(pagus[k] || 0);
    const items = store[k] || [];
    const belanja = items.reduce((sum, it) => sum + Math.round(it.anggaran || 0), 0);
    totalPagu += pagu;
    totalBelanja += belanja;
    bySource[k] = { pagu, belanja, count: items.length };
  }

  const alokasiPersen =
    totalPagu > 0 ? Math.min(100, Number(((totalBelanja / totalPagu) * 100).toFixed(1))) : 0;

  return {
    totalPagu,
    totalBelanja,
    sisaPagu: totalPagu - totalBelanja,
    alokasiPersen,
    bySource,
  };
}

export function SekdesDashboard({ session }: { session: any }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const tabParam = searchParams.get("tab") || "";
  const activeRkkdSource = TAB_TO_SOURCE[tabParam];
  const isApbdesPreview = tabParam === "sekdes-apbdes" || tabParam === "apbdes";

  const [data, setData] = useState<any | null>(null);
  const [liveRkkd, setLiveRkkd] = useState<LiveRkkdSummary>(() => readLiveRkkdSummary());
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<string>("-");
  const [verifyingId, setVerifyingId] = useState<string | null>(null);

  const refreshLiveRkkd = useCallback(() => {
    setLiveRkkd(readLiveRkkdSummary());
  }, []);

  const loadData = useCallback(
    async (showSpinner = false) => {
      if (showSpinner) setLoading(true);
      setSyncing(true);
      try {
        const [res] = await Promise.all([
          getSekdesCommandCenterData(),
          syncPerencanaanFromCloud().catch(() => null),
        ]);
        setData(res);
        refreshLiveRkkd();
        setLastSync(
          new Date().toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          })
        );
      } catch (err) {
        console.error("Failed to load SEKDES data:", err);
      } finally {
        setLoading(false);
        setSyncing(false);
      }
    },
    [refreshLiveRkkd]
  );

  useEffect(() => {
    installPerencanaanStorageHook();
    refreshLiveRkkd();
    void loadData(true);

    const handleRefresh = () => {
      if (typeof document !== "undefined" && document.visibilityState !== "visible") return;
      void loadData(false);
    };

    const handleStorage = (e: StorageEvent) => {
      if (!e.key || e.key.startsWith("rkkd_")) {
        refreshLiveRkkd();
      }
    };

    window.addEventListener("refresh-notifications", handleRefresh);
    window.addEventListener("focus", handleRefresh);
    window.addEventListener("rkkd_pagu_updated", refreshLiveRkkd);
    window.addEventListener("perencanaan-cloud-synced", refreshLiveRkkd);
    window.addEventListener("storage", handleStorage);

    let bc: BroadcastChannel | null = null;
    if (typeof window !== "undefined" && "BroadcastChannel" in window) {
      try {
        bc = new BroadcastChannel("desa_cimanggu_realtime_sync");
        bc.onmessage = () => {
          void loadData(false);
        };
      } catch {}
    }

    const interval = setInterval(handleRefresh, 25000);

    return () => {
      window.removeEventListener("refresh-notifications", handleRefresh);
      window.removeEventListener("focus", handleRefresh);
      window.removeEventListener("rkkd_pagu_updated", refreshLiveRkkd);
      window.removeEventListener("perencanaan-cloud-synced", refreshLiveRkkd);
      window.removeEventListener("storage", handleStorage);
      if (bc) bc.close();
      clearInterval(interval);
    };
  }, [loadData, refreshLiveRkkd]);

  const handleParafSurat = async (id: string) => {
    setVerifyingId(id);
    try {
      await verifySuratBySekdes(id);
      triggerNotificationRefresh();
      if (typeof window !== "undefined" && "BroadcastChannel" in window) {
        try {
          const bc = new BroadcastChannel("desa_cimanggu_realtime_sync");
          bc.postMessage({ type: "SURAT_PARAF_SEKDES", id });
          bc.close();
        } catch {}
      }
      await loadData(false);
    } catch (err) {
      console.error("Gagal memverifikasi surat:", err);
    } finally {
      setVerifyingId(null);
    }
  };

  // Mode Preview & Cetak RKKD (+ Full Screen)
  if (activeRkkdSource) {
    return (
      <SekdesRkkdPreviewTab
        initialSource={activeRkkdSource}
        sekdesName={session?.user?.name || "Fajar Tri Apriana"}
        onBack={() => fastNavigateUrl("/dashboard", router)}
      />
    );
  }

  // Mode Preview & Cetak APBDes (+ Full Screen)
  if (isApbdesPreview) {
    return (
      <ApbdesTotalTab
        previewOnly
        onBack={() => fastNavigateUrl("/dashboard", router)}
      />
    );
  }

  if (loading && !data) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[450px]">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        <p className="text-slate-400 text-xs font-semibold mt-3 animate-pulse">
          Memuat Pusat Koordinasi Sekretaris Desa...
        </p>
      </div>
    );
  }

  const persuratan = data?.persuratan || {
    pendingCount: 0,
    verifiedCount: 0,
    approvedToday: 0,
    queueList: [],
  };
  const kepegawaian = data?.kepegawaian || {
    totalAparatur: 0,
    hadirHariIni: 0,
    kehadiranPersen: 0,
  };
  const kependudukan = data?.kependudukan || {
    totalWargaAktif: 0,
    unverifiedWargaCount: 0,
    totalArsipDokumen: 0,
    mutasiBulanIni: { lahir: 0, mati: 0, pindah: 0, datang: 0 },
  };
  const tahunAktif = data?.ppkd?.tahun || 2026;

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-300">
      {/* HERO BANNER TERANG & BERSIH */}
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-sky-50 via-white to-blue-50 p-6 md:p-8 text-slate-900 border border-sky-200 shadow-xs">
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-200/30 rounded-full blur-[70px] -mr-24 -mt-24 pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-blue-800 text-[10px] font-black tracking-wider uppercase">
                <Sparkles size={12} className="text-blue-600" />
                Koordinator PPKD &amp; Administrasi Pemerintahan
              </span>
              <CloudSyncIndicator />
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-600 text-[10px] font-bold">
                <Clock size={11} className="text-emerald-600" />
                Update: {lastSync}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900">
              Dashboard Sekretaris Desa
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Selamat datang,{" "}
              <strong className="text-slate-900">{session?.user?.name || "Sekretaris Desa"}</strong>.
              Kendalikan paraf naskah dinas, pantau preview &amp; cetak RKKD serta APBDes secara real-time, dan monitor kehadiran aparatur.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadData(false)}
            disabled={syncing}
            className="self-start lg:self-center flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-all cursor-pointer shrink-0 disabled:opacity-60"
          >
            <RefreshCw size={14} className={syncing ? "animate-spin" : ""} />
            <span>Sinkronkan</span>
          </button>
        </div>
      </div>

      {/* 4 KPI UTAMA TUPOKSI SEKDES (LIVE REAL-TIME) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          href="/dashboard/surat"
          className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs hover:border-blue-300 hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full">
              Paraf / Verifikasi Surat
            </span>
            <FileText size={18} className="text-rose-500 group-hover:scale-110 transition-transform" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">{persuratan.pendingCount}</span>
            <span className="text-xs font-bold text-slate-400">Menunggu Paraf</span>
          </div>
          <div className="mt-2 text-[11px] font-bold text-slate-500 flex items-center justify-between">
            <span>Terverifikasi: {persuratan.verifiedCount}</span>
            <span className="text-emerald-600">Selesai Hari Ini: {persuratan.approvedToday}</span>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => fastNavigateUrl("/dashboard?tab=sekdes-apbdes", router)}
          className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs hover:border-blue-300 hover:shadow-md transition-all group text-left cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full">
              Koordinator PPKD ({tahunAktif})
            </span>
            <Banknote size={18} className="text-blue-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-xl font-black text-slate-900 truncate">
            {formatRp(liveRkkd.totalBelanja)}
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] font-bold text-slate-500">
            <span>Alokasi dari Pagu</span>
            <span className="text-blue-600">{liveRkkd.alokasiPersen}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mt-1.5">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-500"
              style={{ width: `${liveRkkd.alokasiPersen}%` }}
            />
          </div>
        </button>

        <Link
          href="/dashboard/e-absensi"
          className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs hover:border-blue-300 hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
              Absensi Aparatur
            </span>
            <QrCode size={18} className="text-emerald-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">{kepegawaian.hadirHariIni}</span>
            <span className="text-xs font-bold text-slate-400">
              / {kepegawaian.totalAparatur} Aparatur
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] font-bold text-slate-500">
            <span>Kehadiran Hari Ini</span>
            <span className="text-emerald-600">{kepegawaian.kehadiranPersen}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mt-1.5">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-500"
              style={{ width: `${kepegawaian.kehadiranPersen}%` }}
            />
          </div>
        </Link>

        <Link
          href="/dashboard/verifikasi-warga"
          className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs hover:border-blue-300 hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full">
              Administrasi Warga
            </span>
            <UserCheck size={18} className="text-amber-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">
              {kependudukan.unverifiedWargaCount}
            </span>
            <span className="text-xs font-bold text-slate-400">Akun Pending</span>
          </div>
          <div className="mt-2 text-[11px] font-bold text-slate-500 flex items-center justify-between">
            <span>Warga Aktif: {kependudukan.totalWargaAktif.toLocaleString("id-ID")}</span>
            <span className="text-indigo-600">{kependudukan.totalArsipDokumen} Arsip</span>
          </div>
        </Link>
      </div>

      {/* PANEL UTAMA: ANTREAN PARAF SURAT & RINGKASAN APBDES LIVE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* KIRI (2 KOLOM): MEJA VERIFIKASI & PARAF SURAT */}
        <div className="lg:col-span-2 bg-white rounded-[2rem] border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                <FileCheck2 size={18} className="text-blue-600" /> Meja Verifikasi &amp; Paraf Surat Sekdes
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Surat dengan status <em>Tertunda</em> dapat langsung diparaf sebelum pengesahan Kepala Desa.
              </p>
            </div>
            <Link
              href="/dashboard/surat"
              className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 shrink-0"
            >
              Lihat Semua <ArrowRight size={14} />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {persuratan.queueList.length === 0 ? (
              <div className="p-12 text-center text-slate-400 text-xs font-semibold">
                Tidak ada antrean surat yang menunggu paraf saat ini.
              </div>
            ) : (
              persuratan.queueList.map((s: any) => (
                <div
                  key={s.id}
                  className="p-4 px-6 hover:bg-slate-50/70 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-sm text-slate-900">{s.jenisSurat}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                          s.status === "TERTUNDA"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {s.status === "TERTUNDA"
                          ? "MENUNGGU PARAF"
                          : "TERVERIFIKASI (SIAP KADES)"}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      Pemohon:{" "}
                      <strong className="text-slate-700">{s.warga?.namaLengkap || "-"}</strong> • RT{" "}
                      {s.warga?.rt || "-"}/RW {s.warga?.rw || "-"} • {s.keperluan || "-"}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {s.status === "TERTUNDA" ? (
                      <button
                        type="button"
                        onClick={() => void handleParafSurat(s.id)}
                        disabled={verifyingId === s.id}
                        className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
                      >
                        {verifyingId === s.id ? (
                          <Loader2 size={13} className="animate-spin" />
                        ) : (
                          <CheckCircle2 size={13} />
                        )}
                        <span>Paraf Sekdes</span>
                      </button>
                    ) : (
                      <Link
                        href="/dashboard/surat"
                        className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                      >
                        Detail
                      </Link>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* KANAN: RINGKASAN APBDES LIVE + MUTASI KEPENDUDUKAN */}
        <div className="space-y-6">
          <div className="bg-white rounded-[2rem] p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Banknote size={17} className="text-emerald-600" /> Ringkasan APBDes ({tahunAktif})
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-black">
                LIVE
              </span>
            </div>
            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex justify-between items-center">
                <span className="text-slate-500 font-semibold">Total Pagu Sumber Dana</span>
                <span className="font-black text-slate-900 font-mono">
                  {formatRp(liveRkkd.totalPagu)}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-blue-50/70 border border-blue-100 flex justify-between items-center">
                <span className="text-blue-700 font-bold">Total Belanja RKKD</span>
                <span className="font-black text-blue-800 font-mono">
                  {formatRp(liveRkkd.totalBelanja)}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100 flex justify-between items-center">
                <span className="text-emerald-700 font-bold">Sisa / Surplus Pagu</span>
                <span className="font-black text-emerald-800 font-mono">
                  {formatRp(liveRkkd.sisaPagu)}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => fastNavigateUrl("/dashboard?tab=sekdes-apbdes", router)}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
            >
              <Printer size={14} />
              <span>Preview &amp; Cetak APBDes</span>
            </button>
          </div>

          <div className="bg-white rounded-[2rem] p-6 border border-slate-200/80 shadow-xs space-y-3">
            <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <Clock size={17} className="text-indigo-600" /> Mutasi Kependudukan Bulan Ini
            </h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                <span className="text-[10px] font-bold text-emerald-700 uppercase block">Lahir</span>
                <span className="text-xl font-black text-emerald-800">
                  {kependudukan.mutasiBulanIni.lahir}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-rose-50/70 border border-rose-100">
                <span className="text-[10px] font-bold text-rose-700 uppercase block">Meninggal</span>
                <span className="text-xl font-black text-rose-800">
                  {kependudukan.mutasiBulanIni.mati}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-100">
                <span className="text-[10px] font-bold text-amber-700 uppercase block">
                  Pindah Keluar
                </span>
                <span className="text-xl font-black text-amber-800">
                  {kependudukan.mutasiBulanIni.pindah}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-blue-50/70 border border-blue-100">
                <span className="text-[10px] font-bold text-blue-700 uppercase block">Pendatang</span>
                <span className="text-xl font-black text-blue-800">
                  {kependudukan.mutasiBulanIni.datang}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PANEL PREVIEW & CETAK RKKD (REAL-TIME DARI KAUR PERENCANAAN) */}
      <div className="bg-white rounded-[2rem] p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
              <Eye size={18} className="text-blue-600" /> Preview &amp; Cetak Dokumen RKKD (Real-Time)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Pilih sumber anggaran untuk membuka preview dokumen resmi, tampilan layar penuh (Full Screen), dan cetak.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[11px] font-black shrink-0 self-start sm:self-auto">
            Sinkron Real-Time
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {RKKD_CARDS.map((card) => {
            const stat = liveRkkd.bySource[card.key];
            return (
              <button
                key={card.slug}
                type="button"
                onClick={() => fastNavigateUrl(`/dashboard?tab=${card.slug}`, router)}
                className="p-4 rounded-2xl border border-slate-200 hover:border-blue-400 bg-slate-50/70 hover:bg-blue-50/60 text-left transition-all cursor-pointer group"
              >
                <div className="text-xs font-black text-slate-900 group-hover:text-blue-700 flex items-center justify-between">
                  <span>{card.title}</span>
                  <ArrowRight size={13} className="text-slate-400 group-hover:text-blue-600" />
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">{card.desc}</div>
                <div className="mt-2.5 pt-2 border-t border-slate-200/70 flex items-center justify-between text-[10px] font-bold">
                  <span className="text-blue-700 font-mono">{formatRp(stat?.belanja || 0)}</span>
                  <span className="text-slate-500">{stat?.count || 0} item</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
