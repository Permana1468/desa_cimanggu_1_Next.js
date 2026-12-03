"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Eye,
  Printer,
  Search,
  RotateCcw,
  ShieldCheck,
  X,
  MessageSquareWarning,
  Banknote,
  Check,
  Lock,
} from "lucide-react";
import {
  getRkkdBelanjaStore,
  getRkkdPagus,
  formatKegiatanTitleCase,
  type RkkdSourceKey,
  type RkkdSyncedBelanjaItem,
} from "@/lib/rkkdStore";
import {
  installPerencanaanStorageHook,
  syncPerencanaanFromCloud,
} from "@/lib/perencanaanCloudSync";
import {
  fetchRkkdReviews,
  makeReviewKey,
  submitSekdesReview,
} from "@/lib/perencanaanReviewStore";
import { usePerencanaanReviews } from "../perencanaan/RkkdSekdesReviewBadge";
import { CloudSyncIndicator } from "../perencanaan/CloudSyncIndicator";
import { SafePrintPortal } from "../perencanaan/SafePrintPortal";

const SOURCE_TABS: {
  key: RkkdSourceKey;
  slug: string;
  label: string;
  fullTitle: string;
  badgeClass: string;
}[] = [
  {
    key: "ADD",
    slug: "rkkd-add",
    label: "1. RKKD ADD",
    fullTitle: "Alokasi Dana Desa (ADD)",
    badgeClass: "bg-blue-600 text-white",
  },
  {
    key: "DDS",
    slug: "rkkd-dd",
    label: "2. RKKD DD",
    fullTitle: "Dana Desa (DD Transfer APBN)",
    badgeClass: "bg-emerald-600 text-white",
  },
  {
    key: "PBH",
    slug: "rkkd-bhprd",
    label: "3. RKKD BHPRD",
    fullTitle: "Bagi Hasil Pajak & Retribusi Daerah (BHPRD)",
    badgeClass: "bg-purple-600 text-white",
  },
  {
    key: "PBK",
    slug: "rkkd-bankeu",
    label: "4. RKKD BANKEU",
    fullTitle: "Bantuan Keuangan Kabupaten (BANKEU)",
    badgeClass: "bg-cyan-600 text-white",
  },
  {
    key: "PBP",
    slug: "rkkd-banprov",
    label: "5. RKKD BANPROV",
    fullTitle: "Bantuan Keuangan Provinsi (BANPROV)",
    badgeClass: "bg-indigo-600 text-white",
  },
];

const formatRp = (val: number) =>
  `Rp ${Math.round(val || 0).toLocaleString("id-ID")}`;

export function SekdesRkkdPreviewTab({
  initialSource = "ADD",
  sekdesName = "Fajar Tri Apriana",
  onBack,
}: {
  initialSource?: RkkdSourceKey;
  sekdesName?: string;
  onBack?: () => void;
}) {
  const [activeSource, setActiveSource] = useState<RkkdSourceKey>(initialSource);
  const [pagus, setPagus] = useState(() => getRkkdPagus());
  const [belanjaStore, setBelanjaStore] = useState(() => getRkkdBelanjaStore());
  const reviews = usePerencanaanReviews();

  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<
    "ALL" | "PENDING" | "TERVERIFIKASI" | "PERLU_KOREKSI"
  >("ALL");

  // Modal Catatan Koreksi Sekdes
  const [correctionTarget, setCorrectionTarget] = useState<RkkdSyncedBelanjaItem | null>(null);
  const [correctionNote, setCorrectionNote] = useState("");
  const [submittingKey, setSubmittingKey] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    setActiveSource(initialSource);
  }, [initialSource]);

  const reloadLocalData = useCallback(() => {
    setPagus(getRkkdPagus());
    setBelanjaStore(getRkkdBelanjaStore());
  }, []);

  useEffect(() => {
    installPerencanaanStorageHook();
    reloadLocalData();
    void syncPerencanaanFromCloud();
    void fetchRkkdReviews(true);

    let scheduledReload = false;
    let lastRemoteFetchAt = Date.now();

    const onCloudOrStoreUpdate = () => {
      if (scheduledReload) return;
      scheduledReload = true;
      queueMicrotask(() => {
        scheduledReload = false;
        reloadLocalData();
      });
    };
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key.startsWith("rkkd_")) {
        onCloudOrStoreUpdate();
      }
    };
    const onFocusOrVisible = () => {
      if (document.visibilityState === "visible") {
        const now = Date.now();
        if (now - lastRemoteFetchAt < 5000) return;
        lastRemoteFetchAt = now;
        void syncPerencanaanFromCloud();
        void fetchRkkdReviews(true);
      }
    };

    window.addEventListener("rkkd_pagu_updated", onCloudOrStoreUpdate);
    window.addEventListener("perencanaan-cloud-synced", onCloudOrStoreUpdate);
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", onFocusOrVisible);
    document.addEventListener("visibilitychange", onFocusOrVisible);

    const interval = setInterval(() => {
      if (document.visibilityState === "visible") {
        lastRemoteFetchAt = Date.now();
        void syncPerencanaanFromCloud();
      }
    }, 20000);

    return () => {
      clearInterval(interval);
      window.removeEventListener("rkkd_pagu_updated", onCloudOrStoreUpdate);
      window.removeEventListener("perencanaan-cloud-synced", onCloudOrStoreUpdate);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", onFocusOrVisible);
      document.removeEventListener("visibilitychange", onFocusOrVisible);
    };
  }, [reloadLocalData]);

  const activeMeta = SOURCE_TABS.find((t) => t.key === activeSource) || SOURCE_TABS[0];
  const sourceItems: RkkdSyncedBelanjaItem[] = useMemo(
    () => belanjaStore[activeSource] || [],
    [belanjaStore, activeSource]
  );

  const sourcePagu = Number(pagus[activeSource] || 0);
  const sourceTotalBelanja = useMemo(
    () => sourceItems.reduce((sum, it) => sum + Math.round(it.anggaran || 0), 0),
    [sourceItems]
  );
  const sourceSisa = sourcePagu - sourceTotalBelanja;

  const reviewStats = useMemo(() => {
    let verified = 0;
    let correction = 0;
    let pending = 0;
    for (const it of sourceItems) {
      const rev = reviews[makeReviewKey(activeSource, it.id)];
      if (!rev) pending += 1;
      else if (rev.status === "TERVERIFIKASI") verified += 1;
      else correction += 1;
    }
    return { verified, correction, pending };
  }, [sourceItems, reviews, activeSource]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sourceItems.filter((it) => {
      const rev = reviews[makeReviewKey(activeSource, it.id)];
      const st = !rev ? "PENDING" : rev.status;
      if (filterStatus !== "ALL" && st !== filterStatus) return false;
      if (!q) return true;
      return (
        (it.kegiatan || "").toLowerCase().includes(q) ||
        (it.subBidangName || "").toLowerCase().includes(q) ||
        (it.lokasi || "").toLowerCase().includes(q) ||
        (rev?.note || "").toLowerCase().includes(q)
      );
    });
  }, [sourceItems, reviews, activeSource, filterStatus, searchQuery]);

  const showToast = (type: "ok" | "err", text: string) => {
    setFeedbackMsg({ type, text });
    setTimeout(() => setFeedbackMsg(null), 3500);
  };

  const handleQuickAction = async (
    item: RkkdSyncedBelanjaItem,
    action: "verify" | "clear"
  ) => {
    const key = makeReviewKey(activeSource, item.id);
    setSubmittingKey(key);
    const res = await submitSekdesReview({
      sourceKey: activeSource,
      itemId: item.id,
      itemTitle: formatKegiatanTitleCase(item.kegiatan),
      action,
    });
    setSubmittingKey(null);
    if (res.success) {
      showToast(
        "ok",
        action === "verify"
          ? `Item "${formatKegiatanTitleCase(item.kegiatan)}" ditandai Terverifikasi.`
          : `Status verifikasi item "${formatKegiatanTitleCase(item.kegiatan)}" direset.`
      );
    } else {
      showToast("err", res.error || "Gagal menyimpan verifikasi");
    }
  };

  const handleOpenCorrection = (item: RkkdSyncedBelanjaItem) => {
    const existing = reviews[makeReviewKey(activeSource, item.id)];
    setCorrectionTarget(item);
    setCorrectionNote(existing?.status === "PERLU_KOREKSI" ? existing.note : "");
  };

  const handleSubmitCorrection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!correctionTarget) return;
    const cleanNote = correctionNote.trim();
    if (!cleanNote) {
      showToast("err", "Catatan koreksi wajib diisi!");
      return;
    }

    const key = makeReviewKey(activeSource, correctionTarget.id);
    setSubmittingKey(key);
    const res = await submitSekdesReview({
      sourceKey: activeSource,
      itemId: correctionTarget.id,
      itemTitle: formatKegiatanTitleCase(correctionTarget.kegiatan),
      action: "correct",
      note: cleanNote,
    });
    setSubmittingKey(null);

    if (res.success) {
      showToast(
        "ok",
        `Catatan koreksi terkirim otomatis sebagai notifikasi & penanda ke Kaur Perencanaan.`
      );
      setCorrectionTarget(null);
      setCorrectionNote("");
    } else {
      showToast("err", res.error || "Gagal menyimpan catatan koreksi");
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-5 pb-20">
      <style jsx global>{`
        @page {
          size: 330.2mm 215.9mm landscape;
          margin: 0;
        }
        #sekdes-rkkd-print-mount-root {
          display: none !important;
        }
        @media print {
          body > *:not(#sekdes-rkkd-print-mount-root) {
            display: none !important;
          }
          #sekdes-rkkd-print-mount-root {
            display: block !important;
            width: 100% !important;
          }
          #sekdes-rkkd-print-portal {
            width: 100% !important;
            max-width: 100% !important;
            padding: 0 !important;
            margin: 0 !important;
            background: white !important;
            color: black !important;
            font-family: Arial, Helvetica, sans-serif !important;
          }
        }
      `}</style>

      {feedbackMsg && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-2xl shadow-xl font-bold text-xs flex items-center gap-2 no-print ${
            feedbackMsg.type === "ok"
              ? "bg-emerald-600 text-white"
              : "bg-rose-600 text-white"
          }`}
        >
          {feedbackMsg.type === "ok" ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
          <span>{feedbackMsg.text}</span>
        </div>
      )}

      {/* HEADER CARD */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xs no-print">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-all cursor-pointer shrink-0"
                aria-label="Kembali"
              >
                <ArrowLeft size={18} />
              </button>
            )}
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200 mb-1">
                <Eye size={12} />
                <span>Preview &amp; Verifikasi Sekretaris Desa (Read-Only)</span>
              </div>
              <h1 className="text-lg sm:text-2xl font-black text-slate-900 uppercase tracking-tight">
                {activeMeta.label} — {activeMeta.fullTitle}
              </h1>
              <p className="text-xs text-slate-500 font-medium mt-0.5 flex items-center gap-1.5">
                <Lock size={12} className="text-slate-400 shrink-0" />
                <span>
                  Data tersinkron langsung dari inputan Kaur Perencanaan. Anda dapat memverifikasi, memberi catatan koreksi, dan mencetak hasil.
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <CloudSyncIndicator />
            <button
              type="button"
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs flex items-center gap-1.5 shadow-sm cursor-pointer transition-all"
            >
              <Printer size={15} />
              <span>Cetak</span>
            </button>
          </div>
        </div>

        {/* 5 SOURCE SWITCHER TABS */}
        <div className="flex flex-wrap gap-2 pt-4 mt-4 border-t border-slate-100">
          {SOURCE_TABS.map((tab) => {
            const tabItems = belanjaStore[tab.key] || [];
            const tabCorrections = tabItems.filter((it) => {
              const r = reviews[makeReviewKey(tab.key, it.id)];
              return r?.status === "PERLU_KOREKSI" && !r.resolvedByPerencanaan;
            }).length;

            const isActive = tab.key === activeSource;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveSource(tab.key)}
                className={`px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-2 transition-all cursor-pointer border ${
                  isActive
                    ? `${tab.badgeClass} border-transparent shadow-sm`
                    : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                    isActive ? "bg-white/20 text-white" : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {tabItems.length}
                </span>
                {tabCorrections > 0 && (
                  <span className="px-1.5 py-0.5 rounded-md bg-rose-500 text-white text-[10px] font-black">
                    {tabCorrections} Koreksi
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* KPI SUMMARY */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 no-print">
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="text-[10px] font-black uppercase text-slate-400 tracking-wider">
            Pagu {activeMeta.label}
          </div>
          <div className="text-base sm:text-lg font-black text-slate-900 mt-1">
            {formatRp(sourcePagu)}
          </div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="text-[10px] font-black uppercase text-slate-400 tracking-wider">
            Total Input Perencanaan
          </div>
          <div className="text-base sm:text-lg font-black text-blue-700 mt-1">
            {formatRp(sourceTotalBelanja)}
          </div>
          <div className="text-[11px] font-bold text-slate-500 mt-0.5">
            {sourceItems.length} Kegiatan • Sisa {formatRp(sourceSisa)}
          </div>
        </div>
        <div className="bg-emerald-50/70 rounded-2xl p-4 border border-emerald-200 shadow-xs">
          <div className="text-[10px] font-black uppercase text-emerald-700 tracking-wider">
            Terverifikasi Sekdes
          </div>
          <div className="text-xl font-black text-emerald-700 mt-1">
            {reviewStats.verified} Item
          </div>
          <div className="text-[11px] font-bold text-emerald-600 mt-0.5">
            {reviewStats.pending} Menunggu Cek
          </div>
        </div>
        <div className="bg-rose-50/70 rounded-2xl p-4 border border-rose-200 shadow-xs">
          <div className="text-[10px] font-black uppercase text-rose-700 tracking-wider">
            Catatan Koreksi
          </div>
          <div className="text-xl font-black text-rose-700 mt-1">
            {reviewStats.correction} Item
          </div>
          <div className="text-[11px] font-bold text-rose-600 mt-0.5">
            Otomatis jadi notifikasi Perencanaan
          </div>
        </div>
      </div>

      {/* FILTER BAR & READ-ONLY TABLE */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-xs overflow-hidden no-print">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Cari kegiatan, sub bidang, atau catatan koreksi di ${activeMeta.label}...`}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800 outline-none focus:border-blue-500 focus:bg-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "ALL", label: "Semua" },
              { id: "PENDING", label: "Menunggu" },
              { id: "TERVERIFIKASI", label: "Terverifikasi" },
              { id: "PERLU_KOREKSI", label: "Perlu Koreksi" },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilterStatus(f.id as any)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-black transition-all cursor-pointer ${
                  filterStatus === f.id
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-black uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4 w-12 text-center">No</th>
                <th className="py-3 px-4">Uraian Kegiatan &amp; Bidang SiskeuDes</th>
                <th className="py-3 px-4">Volume &amp; Lokasi</th>
                <th className="py-3 px-4 text-right">Anggaran</th>
                <th className="py-3 px-4">Status &amp; Catatan Sekdes</th>
                <th className="py-3 px-4 text-right">Verifikasi / Koreksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-slate-400 font-semibold">
                    Tidak ada rincian kegiatan pada filter ini.
                  </td>
                </tr>
              ) : (
                filteredItems.map((it, idx) => {
                  const key = makeReviewKey(activeSource, it.id);
                  const rev = reviews[key];
                  const isBusy = submittingKey === key;
                  const isCorrection = rev?.status === "PERLU_KOREKSI";
                  const isVerified = rev?.status === "TERVERIFIKASI";

                  return (
                    <tr
                      key={it.id}
                      className={`transition-colors ${
                        isCorrection
                          ? "bg-rose-50/60"
                          : isVerified
                          ? "bg-emerald-50/30"
                          : "hover:bg-slate-50/80"
                      }`}
                    >
                      <td className="py-3.5 px-4 text-center font-bold text-slate-500">
                        {idx + 1}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-black text-slate-900">
                          {formatKegiatanTitleCase(it.kegiatan)}
                        </div>
                        <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                          [{it.bidangNo}] {it.bidangName} • {it.subBidangName}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-700">{it.volume || "1 Paket"}</div>
                        <div className="text-[11px] text-slate-500">{it.lokasi || "Desa Cimanggu I"}</div>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-black text-slate-900 whitespace-nowrap">
                        {formatRp(it.anggaran)}
                      </td>
                      <td className="py-3.5 px-4 max-w-xs">
                        {!rev ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-black">
                            Menunggu Verifikasi
                          </span>
                        ) : rev.status === "TERVERIFIKASI" ? (
                          <div>
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black">
                              <CheckCircle2 size={12} /> Terverifikasi Sekdes
                            </span>
                            <div className="text-[10px] text-slate-400 mt-1">
                              Oleh {rev.reviewerName}
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black ${
                                rev.resolvedByPerencanaan
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-rose-100 text-rose-800"
                              }`}
                            >
                              <AlertTriangle size={12} />
                              {rev.resolvedByPerencanaan
                                ? "Sudah Diperbaiki Perencanaan"
                                : "Perlu Koreksi"}
                            </span>
                            <p className="text-[11px] font-bold text-rose-700 bg-white border border-rose-200 rounded-lg px-2.5 py-1.5">
                              &ldquo;{rev.note}&rdquo;
                            </p>
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleQuickAction(it, "verify")}
                            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-black flex items-center gap-1 transition-all cursor-pointer disabled:opacity-50 ${
                              isVerified
                                ? "bg-emerald-600 text-white"
                                : "bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200"
                            }`}
                          >
                            <Check size={13} />
                            <span>Verifikasi</span>
                          </button>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleOpenCorrection(it)}
                            className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-200 text-[11px] font-black flex items-center gap-1 transition-all cursor-pointer disabled:opacity-50"
                          >
                            <MessageSquareWarning size={13} />
                            <span>Koreksi</span>
                          </button>
                          {rev && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleQuickAction(it, "clear")}
                              title="Reset status review"
                              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer disabled:opacity-50"
                            >
                              <RotateCcw size={13} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL CATATAN KOREKSI SEKDES */}
      {correctionTarget && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4 no-print"
          onClick={() => setCorrectionTarget(null)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-black uppercase">
                  <MessageSquareWarning size={12} /> Catatan Koreksi Sekdes
                </span>
                <h3 className="text-base font-black text-slate-900 mt-1.5">
                  {formatKegiatanTitleCase(correctionTarget.kegiatan)}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {activeMeta.label} • Anggaran {formatRp(correctionTarget.anggaran)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCorrectionTarget(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmitCorrection} className="space-y-4">
              <div>
                <label className="block text-xs font-black text-slate-700 mb-1.5">
                  Catatan / Arahan Perbaikan untuk Kaur Perencanaan *
                </label>
                <textarea
                  rows={4}
                  required
                  value={correctionNote}
                  onChange={(e) => setCorrectionNote(e.target.value)}
                  placeholder="Contoh: Volume belum sesuai RAB lapangan, mohon sesuaikan satuan harga dan lokasi RT/RW..."
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-rose-500 text-xs font-semibold text-slate-900 outline-none"
                />
                <p className="text-[11px] text-slate-500 mt-1.5">
                  Catatan ini otomatis dikirim sebagai <strong>Notifikasi Prioritas Tinggi</strong> dan menandai baris kegiatan terkait di dashboard Kaur Perencanaan.
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCorrectionTarget(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={Boolean(submittingKey)}
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs cursor-pointer disabled:opacity-50"
                >
                  Kirim Catatan Koreksi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* OFFICIAL F4 LANDSCAPE PRINT PORTAL (HASIL PREVIEW & VERIFIKASI/KOREKSI SEKDES) */}
      <SafePrintPortal
        portalId="sekdes-rkkd-print-mount-root"
        enablePageFrame
      >
        <div
          id="sekdes-rkkd-print-portal"
          style={{ fontFamily: "Arial, Helvetica, sans-serif", color: "#000", fontSize: "9pt" }}
        >
          <div style={{ textAlign: "center", marginBottom: "10px" }}>
            <div style={{ fontWeight: 900, fontSize: "12pt", textTransform: "uppercase" }}>
              LEMBAR VERIFIKASI &amp; PREVIEW RENCANA KEGIATAN KERJA DESA (RKKD)
            </div>
            <div style={{ fontWeight: 700, fontSize: "10pt", textTransform: "uppercase" }}>
              SUMBER ANGGARAN: {activeMeta.fullTitle} • TAHUN ANGGARAN 2026
            </div>
            <div style={{ fontWeight: 700, fontSize: "9.5pt" }}>
              PEMERINTAH DESA CIMANGGU I KECAMATAN CIBUNGBULANG KABUPATEN BOGOR
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              border: "1px solid #000",
              padding: "6px 10px",
              marginBottom: "8px",
              fontSize: "8.5pt",
              fontWeight: 700,
            }}
          >
            <span>Pagu: {formatRp(sourcePagu)}</span>
            <span>Total Rincian: {formatRp(sourceTotalBelanja)}</span>
            <span>Terverifikasi: {reviewStats.verified}</span>
            <span>Perlu Koreksi: {reviewStats.correction}</span>
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "8.5pt" }}>
            <thead>
              <tr style={{ backgroundColor: "#e2e8f0" }}>
                <th style={{ border: "1px solid #000", padding: "5px", width: "32px", textAlign: "center" }}>
                  NO
                </th>
                <th style={{ border: "1px solid #000", padding: "5px", textAlign: "left" }}>
                  BIDANG / SUB BIDANG / URAIAN KEGIATAN
                </th>
                <th style={{ border: "1px solid #000", padding: "5px", textAlign: "left", width: "125px" }}>
                  VOLUME &amp; LOKASI
                </th>
                <th style={{ border: "1px solid #000", padding: "5px", textAlign: "right", width: "110px" }}>
                  ANGGARAN (RP)
                </th>
                <th style={{ border: "1px solid #000", padding: "5px", textAlign: "center", width: "105px" }}>
                  STATUS SEKDES
                </th>
                <th style={{ border: "1px solid #000", padding: "5px", textAlign: "left", width: "190px" }}>
                  CATATAN KOREKSI SEKDES
                </th>
              </tr>
            </thead>
            <tbody>
              {sourceItems.map((it, idx) => {
                const rev = reviews[makeReviewKey(activeSource, it.id)];
                const statusText = !rev
                  ? "Menunggu"
                  : rev.status === "TERVERIFIKASI"
                  ? "Terverifikasi"
                  : rev.resolvedByPerencanaan
                  ? "Diperbaiki"
                  : "Perlu Koreksi";
                return (
                  <tr key={it.id}>
                    <td style={{ border: "1px solid #000", padding: "4px 5px", textAlign: "center" }}>
                      {idx + 1}
                    </td>
                    <td style={{ border: "1px solid #000", padding: "4px 5px" }}>
                      <div style={{ fontWeight: 700 }}>{formatKegiatanTitleCase(it.kegiatan)}</div>
                      <div style={{ fontSize: "7.5pt", color: "#334155" }}>
                        [{it.bidangNo}] {it.subBidangName}
                      </div>
                    </td>
                    <td style={{ border: "1px solid #000", padding: "4px 5px" }}>
                      <div>{it.volume || "1 Paket"}</div>
                      <div style={{ fontSize: "7.5pt" }}>{it.lokasi || "Desa Cimanggu I"}</div>
                    </td>
                    <td style={{ border: "1px solid #000", padding: "4px 5px", textAlign: "right", fontWeight: 700 }}>
                      {Math.round(it.anggaran || 0).toLocaleString("id-ID")}
                    </td>
                    <td style={{ border: "1px solid #000", padding: "4px 5px", textAlign: "center", fontWeight: 700 }}>
                      {statusText}
                    </td>
                    <td style={{ border: "1px solid #000", padding: "4px 5px" }}>
                      {rev?.status === "PERLU_KOREKSI" ? rev.note : rev?.status === "TERVERIFIKASI" ? "Sesuai" : "-"}
                    </td>
                  </tr>
                );
              })}
              <tr style={{ backgroundColor: "#f1f5f9", fontWeight: 900 }}>
                <td colSpan={3} style={{ border: "1px solid #000", padding: "5px", textAlign: "center" }}>
                  TOTAL ANGGARAN {activeMeta.label}
                </td>
                <td style={{ border: "1px solid #000", padding: "5px", textAlign: "right" }}>
                  {Math.round(sourceTotalBelanja).toLocaleString("id-ID")}
                </td>
                <td colSpan={2} style={{ border: "1px solid #000", padding: "5px" }}>
                  Terverifikasi: {reviewStats.verified} • Koreksi: {reviewStats.correction}
                </td>
              </tr>
            </tbody>
          </table>

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginTop: "24px",
              pageBreakInside: "avoid",
            }}
          >
            <div style={{ textAlign: "center", width: "260px", fontSize: "9pt" }}>
              <div>Cimanggu I, {new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</div>
              <div style={{ fontWeight: 700, marginTop: "2px" }}>Sekretaris Desa Cimanggu I</div>
              <div style={{ height: "54px" }} />
              <div style={{ fontWeight: 900, textDecoration: "underline", textTransform: "uppercase" }}>
                {sekdesName}
              </div>
            </div>
          </div>
        </div>
      </SafePrintPortal>
    </div>
  );
}
