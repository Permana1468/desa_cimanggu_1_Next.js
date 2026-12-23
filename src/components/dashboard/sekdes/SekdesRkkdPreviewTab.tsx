"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  ArrowLeft,
  Eye,
  Printer,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  FileText,
  RefreshCw,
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
  const [previewZoom, setPreviewZoom] = useState(100);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    setActiveSource(initialSource);
  }, [initialSource]);

  // Tutup Full Screen dengan tombol ESC
  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFullscreen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isFullscreen]);

  const reloadLocalData = useCallback(() => {
    setPagus(getRkkdPagus());
    setBelanjaStore(getRkkdBelanjaStore());
  }, []);

  const handleManualSync = useCallback(async () => {
    setSyncing(true);
    try {
      await syncPerencanaanFromCloud();
      reloadLocalData();
    } finally {
      setSyncing(false);
    }
  }, [reloadLocalData]);

  useEffect(() => {
    installPerencanaanStorageHook();
    reloadLocalData();
    void syncPerencanaanFromCloud();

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
  const persenSerap =
    sourcePagu > 0
      ? Math.min(100, Number(((sourceTotalBelanja / sourcePagu) * 100).toFixed(1)))
      : 0;

  // Pengelompokan rapi berdasarkan Bidang untuk tampilan dokumen resmi
  const groupedByBidang = useMemo(() => {
    const map = new Map<
      string,
      { bidangNo: string; bidangName: string; items: RkkdSyncedBelanjaItem[]; subtotal: number }
    >();
    for (const it of sourceItems) {
      const bNo = String(it.bidangNo || "01").padStart(2, "0");
      const bName = it.bidangName || `BIDANG ${bNo}`;
      const existing = map.get(bNo);
      if (existing) {
        existing.items.push(it);
        existing.subtotal += Math.round(it.anggaran || 0);
      } else {
        map.set(bNo, {
          bidangNo: bNo,
          bidangName: bName,
          items: [it],
          subtotal: Math.round(it.anggaran || 0),
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => a.bidangNo.localeCompare(b.bidangNo));
  }, [sourceItems]);

  const handlePrint = () => {
    window.print();
  };

  const renderOfficialDocument = () => {
    let rowNumber = 0;
    return (
      <div
        style={{
          fontFamily: "Cambria, 'Times New Roman', serif",
          color: "#000",
          fontSize: "9pt",
          lineHeight: 1.35,
        }}
      >
        {/* KOP DOKUMEN RESMI */}
        <div style={{ textAlign: "center", marginBottom: "12px" }}>
          <div style={{ fontWeight: 900, fontSize: "12pt", textTransform: "uppercase" }}>
            RENCANA KEGIATAN KERJA DESA (RKKD)
          </div>
          <div style={{ fontWeight: 700, fontSize: "10.5pt", textTransform: "uppercase" }}>
            SUMBER ANGGARAN: {activeMeta.fullTitle} • TAHUN ANGGARAN 2026
          </div>
          <div style={{ fontWeight: 700, fontSize: "9.5pt", textTransform: "uppercase" }}>
            DESA CIMANGGU I KECAMATAN CIBUNGBULANG KABUPATEN BOGOR
          </div>
        </div>

        {/* BAR RINGKASAN PAGU */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "8px",
            border: "1px solid #000",
            backgroundColor: "#f8fafc",
            padding: "6px 10px",
            marginBottom: "10px",
            fontSize: "8.5pt",
            fontWeight: 700,
          }}
        >
          <span>Pagu Indikatif: {formatRp(sourcePagu)}</span>
          <span>Total Rincian ({sourceItems.length} Kegiatan): {formatRp(sourceTotalBelanja)}</span>
          <span>Sisa Pagu: {formatRp(sourceSisa)}</span>
          <span>Alokasi: {persenSerap}%</span>
        </div>

        {/* TABEL RESMI RKKD */}
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "8.5pt" }}>
          <thead>
            <tr style={{ backgroundColor: "#e2e8f0" }}>
              <th style={{ border: "1px solid #000", padding: "6px 5px", width: "34px", textAlign: "center" }}>
                NO
              </th>
              <th style={{ border: "1px solid #000", padding: "6px 5px", width: "84px", textAlign: "center" }}>
                KODE KEG.
              </th>
              <th style={{ border: "1px solid #000", padding: "6px 5px", width: "86px", textAlign: "center" }}>
                REKENING
              </th>
              <th style={{ border: "1px solid #000", padding: "6px 6px", textAlign: "left" }}>
                BIDANG / SUB BIDANG / URAIAN KEGIATAN
              </th>
              <th style={{ border: "1px solid #000", padding: "6px 6px", width: "145px", textAlign: "left" }}>
                VOLUME &amp; LOKASI
              </th>
              <th style={{ border: "1px solid #000", padding: "6px 6px", width: "120px", textAlign: "right" }}>
                ANGGARAN (RP)
              </th>
            </tr>
          </thead>
          <tbody>
            {groupedByBidang.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  style={{
                    border: "1px solid #000",
                    padding: "16px",
                    textAlign: "center",
                    fontStyle: "italic",
                    color: "#64748b",
                  }}
                >
                  Belum ada rincian kegiatan pada {activeMeta.label}.
                </td>
              </tr>
            ) : (
              groupedByBidang.map((grp) => (
                <React.Fragment key={grp.bidangNo}>
                  <tr style={{ backgroundColor: "#fef3c7", fontWeight: 900 }}>
                    <td style={{ border: "1px solid #000", padding: "5px", textAlign: "center" }}>
                      {grp.bidangNo}
                    </td>
                    <td colSpan={4} style={{ border: "1px solid #000", padding: "5px 6px", textTransform: "uppercase" }}>
                      {grp.bidangName}
                    </td>
                    <td style={{ border: "1px solid #000", padding: "5px 6px", textAlign: "right" }}>
                      {grp.subtotal.toLocaleString("id-ID")}
                    </td>
                  </tr>
                  {grp.items.map((it) => {
                    rowNumber += 1;
                    return (
                      <tr key={it.id}>
                        <td style={{ border: "1px solid #000", padding: "4px 5px", textAlign: "center" }}>
                          {rowNumber}
                        </td>
                        <td
                          style={{
                            border: "1px solid #000",
                            padding: "4px 5px",
                            textAlign: "center",
                            fontFamily: "monospace",
                            fontSize: "8pt",
                          }}
                        >
                          {it.kodeKegiatan || "-"}
                        </td>
                        <td
                          style={{
                            border: "1px solid #000",
                            padding: "4px 5px",
                            textAlign: "center",
                            fontFamily: "monospace",
                            fontSize: "8pt",
                          }}
                        >
                          {it.kodeRekeningBelanja || "-"}
                        </td>
                        <td style={{ border: "1px solid #000", padding: "4px 6px" }}>
                          <div style={{ fontWeight: 700 }}>
                            {formatKegiatanTitleCase(it.kegiatan)}
                          </div>
                          <div style={{ fontSize: "7.5pt", color: "#334155" }}>
                            {it.subBidangName}
                            {it.uraianRekeningBelanja ? ` — ${it.uraianRekeningBelanja}` : ""}
                          </div>
                        </td>
                        <td style={{ border: "1px solid #000", padding: "4px 6px" }}>
                          <div style={{ fontWeight: 600 }}>{it.volume || "1 Paket"}</div>
                          <div style={{ fontSize: "7.5pt", color: "#334155" }}>
                            {it.lokasi || "Desa Cimanggu I"}
                          </div>
                        </td>
                        <td
                          style={{
                            border: "1px solid #000",
                            padding: "4px 6px",
                            textAlign: "right",
                            fontWeight: 700,
                            fontFamily: "monospace",
                          }}
                        >
                          {Math.round(it.anggaran || 0).toLocaleString("id-ID")}
                        </td>
                      </tr>
                    );
                  })}
                </React.Fragment>
              ))
            )}
            <tr style={{ backgroundColor: "#dcfce7", fontWeight: 900 }}>
              <td colSpan={5} style={{ border: "1px solid #000", padding: "6px", textAlign: "center" }}>
                JUMLAH TOTAL {activeMeta.label} ({activeMeta.fullTitle.toUpperCase()})
              </td>
              <td
                style={{
                  border: "1px solid #000",
                  padding: "6px",
                  textAlign: "right",
                  fontFamily: "monospace",
                }}
              >
                {Math.round(sourceTotalBelanja).toLocaleString("id-ID")}
              </td>
            </tr>
          </tbody>
        </table>

        {/* TANDA TANGAN SEKRETARIS DESA & KEPALA DESA */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "26px",
            pageBreakInside: "avoid",
            padding: "0 18px",
          }}
        >
          <div style={{ textAlign: "center", width: "240px", fontSize: "9pt" }}>
            <div>Mengetahui,</div>
            <div style={{ fontWeight: 700, marginTop: "2px" }}>Kepala Desa Cimanggu I</div>
            <div style={{ height: "54px" }} />
            <div style={{ fontWeight: 900, textDecoration: "underline", textTransform: "uppercase" }}>
              HERNAWAN M. SODIK
            </div>
          </div>

          <div style={{ textAlign: "center", width: "240px", fontSize: "9pt" }}>
            <div>
              Cimanggu I,{" "}
              {new Date().toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </div>
            <div style={{ fontWeight: 700, marginTop: "2px" }}>Sekretaris Desa Cimanggu I</div>
            <div style={{ height: "54px" }} />
            <div style={{ fontWeight: 900, textDecoration: "underline", textTransform: "uppercase" }}>
              {sekdesName}
            </div>
          </div>
        </div>
      </div>
    );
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
          }
        }
      `}</style>

      {/* HEADER & SOURCE SWITCHER */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xs no-print space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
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
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200 mb-1">
                <Eye size={12} />
                <span>Preview &amp; Cetak Dokumen RKKD (Real-Time)</span>
              </div>
              <h1 className="text-lg sm:text-xl font-black text-slate-900 uppercase tracking-tight">
                {activeMeta.label} — {activeMeta.fullTitle}
              </h1>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Tersinkron otomatis secara real-time dengan inputan Kaur Perencanaan.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <CloudSyncIndicator />
            <button
              type="button"
              onClick={() => void handleManualSync()}
              disabled={syncing}
              className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all disabled:opacity-50"
              title="Sinkronkan ulang dari server"
            >
              <RefreshCw size={14} className={syncing ? "animate-spin" : ""} />
              <span>Sync</span>
            </button>
            <button
              type="button"
              onClick={() => setIsFullscreen(true)}
              className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs flex items-center gap-1.5 shadow-sm cursor-pointer transition-all"
            >
              <Maximize2 size={14} />
              <span>Full Screen</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center gap-1.5 shadow-sm cursor-pointer transition-all"
            >
              <Printer size={15} />
              <span>Cetak</span>
            </button>
          </div>
        </div>

        {/* 5 SOURCE SWITCHER TABS */}
        <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-100">
          {SOURCE_TABS.map((tab) => {
            const tabItems = belanjaStore[tab.key] || [];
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
              </button>
            );
          })}
        </div>
      </div>

      {/* 3 KARTU RINGKASAN RINGAN & TERANG */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 no-print">
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-4 border border-blue-200 shadow-2xs">
          <div className="text-[10px] font-black uppercase text-blue-700 tracking-wider">
            Pagu {activeMeta.label}
          </div>
          <div className="text-lg font-black text-slate-900 mt-1">{formatRp(sourcePagu)}</div>
        </div>
        <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-4 border border-emerald-200 shadow-2xs">
          <div className="text-[10px] font-black uppercase text-emerald-700 tracking-wider">
            Total Alokasi RKKD ({persenSerap}%)
          </div>
          <div className="text-lg font-black text-emerald-800 mt-1">
            {formatRp(sourceTotalBelanja)}
          </div>
        </div>
        <div className="bg-gradient-to-br from-amber-50 to-white rounded-2xl p-4 border border-amber-200 shadow-2xs">
          <div className="text-[10px] font-black uppercase text-amber-700 tracking-wider">
            Sisa Pagu Belum Terpakai
          </div>
          <div className="text-lg font-black text-amber-800 mt-1">{formatRp(sourceSisa)}</div>
        </div>
      </div>

      {/* PANEL PREVIEW DOKUMEN RESMI (F4 LANDSCAPE) */}
      <div className="bg-slate-100/90 rounded-3xl p-4 sm:p-5 border border-slate-200 no-print space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-4 py-2.5 rounded-2xl border border-slate-200">
          <div className="flex items-center gap-2 text-xs font-extrabold text-slate-700">
            <FileText size={15} className="text-blue-600" />
            <span>Preview Output Cetak Resmi — Kertas F4 Landscape</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPreviewZoom((z) => Math.max(60, z - 10))}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              title="Perkecil"
            >
              <ZoomOut size={14} />
            </button>
            <span className="text-xs font-mono font-bold text-slate-700 min-w-[44px] text-center">
              {previewZoom}%
            </span>
            <button
              type="button"
              onClick={() => setPreviewZoom((z) => Math.min(140, z + 10))}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              title="Perbesar"
            >
              <ZoomIn size={14} />
            </button>
            <button
              type="button"
              onClick={() => setIsFullscreen(true)}
              className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
            >
              <Maximize2 size={13} /> Full Screen
            </button>
          </div>
        </div>

        <div className="flex justify-center overflow-x-auto py-2">
          <div
            className="bg-white text-black p-[10mm] rounded-sm shadow-xl border border-slate-300 w-[297mm] min-h-[210mm] shrink-0 box-border origin-top transition-transform"
            style={{ transform: `scale(${previewZoom / 100})` }}
          >
            {renderOfficialDocument()}
          </div>
        </div>
      </div>

      {/* FULLSCREEN PREVIEW MODAL OVERLAY */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-slate-200/95 backdrop-blur-md flex flex-col no-print">
          <div className="shrink-0 px-4 sm:px-6 py-3 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-slate-900 shadow-xs">
            <div className="flex items-center gap-3">
              <Eye size={18} className="text-blue-600" />
              <div>
                <h4 className="text-sm font-black tracking-tight">
                  Preview Layar Penuh — {activeMeta.label} ({activeMeta.fullTitle})
                </h4>
                <p className="text-[10px] text-slate-500">
                  Tekan ESC atau klik Tutup Full Screen untuk kembali
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPreviewZoom((z) => Math.max(60, z - 10))}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 cursor-pointer"
                title="Perkecil"
              >
                <ZoomOut size={15} />
              </button>
              <span className="text-xs font-mono font-bold text-slate-800 min-w-[46px] text-center">
                {previewZoom}%
              </span>
              <button
                type="button"
                onClick={() => setPreviewZoom((z) => Math.min(150, z + 10))}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 cursor-pointer"
                title="Perbesar"
              >
                <ZoomIn size={15} />
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Printer size={15} /> Cetak
              </button>
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Minimize2 size={15} /> Tutup Full Screen
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-6 flex justify-center items-start">
            <div
              className="bg-white text-black p-[10mm] rounded-sm shadow-2xl border border-slate-300 w-[297mm] min-h-[210mm] shrink-0 box-border origin-top transition-transform"
              style={{ transform: `scale(${previewZoom / 100})` }}
            >
              {renderOfficialDocument()}
            </div>
          </div>
        </div>
      )}

      {/* OFFICIAL F4 LANDSCAPE PRINT PORTAL */}
      <SafePrintPortal portalId="sekdes-rkkd-print-mount-root" enablePageFrame>
        <div id="sekdes-rkkd-print-portal">{renderOfficialDocument()}</div>
      </SafePrintPortal>
    </div>
  );
}
