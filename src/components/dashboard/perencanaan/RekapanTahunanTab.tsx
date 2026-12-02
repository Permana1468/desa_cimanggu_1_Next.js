"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Archive,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Layers,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  computeLiveWorkspaceSummary,
  getAnnualArchives,
  saveAnnualArchive,
  deleteAnnualArchive,
  restoreAnnualArchiveToWorkspace,
  type PerencanaanAnnualArchive,
} from "@/lib/perencanaanArchiveStore";
import type { RkkdSourceKey } from "@/lib/rkkdStore";
import { CloudSyncIndicator } from "./CloudSyncIndicator";

const SOURCE_LABELS: Record<RkkdSourceKey, string> = {
  ADD: "ADD (Alokasi Dana Desa)",
  DDS: "DD (Dana Desa APBN)",
  PBH: "BHPRD (Bagi Hasil Pajak & Retribusi)",
  PBK: "BANKEU (Bantuan Keuangan Kab.)",
  PBP: "BANPROV (Bantuan Keuangan Prov.)",
};

const formatRp = (val: number) => `Rp ${Math.round(val || 0).toLocaleString("id-ID")}`;

export function RekapanTahunanTab({ onBack }: { onBack?: () => void }) {
  const [archives, setArchives] = useState<PerencanaanAnnualArchive[]>([]);
  const [liveSummary, setLiveSummary] = useState(() => computeLiveWorkspaceSummary().summary);
  const [tahun, setTahun] = useState<string>("2026");
  const [status, setStatus] = useState<"FINAL" | "DRAFT">("FINAL");
  const [catatan, setCatatan] = useState<string>("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [previewArchive, setPreviewArchive] = useState<PerencanaanAnnualArchive | null>(null);

  const refreshState = useCallback(() => {
    setArchives(getAnnualArchives());
    setLiveSummary(computeLiveWorkspaceSummary().summary);
  }, []);

  useEffect(() => {
    refreshState();
    window.addEventListener("rkkd_pagu_updated", refreshState);
    window.addEventListener("perencanaan-cloud-synced", refreshState);
    window.addEventListener("storage", refreshState);
    return () => {
      window.removeEventListener("rkkd_pagu_updated", refreshState);
      window.removeEventListener("perencanaan-cloud-synced", refreshState);
      window.removeEventListener("storage", refreshState);
    };
  }, [refreshState]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleSaveArchive = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = saveAnnualArchive({ tahun, status, catatan });
    setArchives(updated);
    setCatatan("");
    showToast(`Arsip Rancangan Tahun ${tahun} (${status}) berhasil disimpan!`);
  };

  const handleRestore = (arch: PerencanaanAnnualArchive) => {
    if (
      !confirm(
        `Pulihkan rancangan Tahun ${arch.tahun} (${arch.status}) ke workspace aktif?\n\nData RKKD & APBDes yang sedang aktif saat ini akan diganti dengan isi arsip ini. Pastikan Anda sudah mengarsipkan rancangan aktif jika masih diperlukan.`
      )
    ) {
      return;
    }
    restoreAnnualArchiveToWorkspace(arch);
    refreshState();
    showToast(`Arsip Tahun ${arch.tahun} berhasil dimuat ke workspace aktif!`);
  };

  const handleDelete = (arch: PerencanaanAnnualArchive) => {
    if (!confirm(`Hapus permanen arsip Tahun ${arch.tahun} (${new Date(arch.archivedAt).toLocaleDateString("id-ID")})?`)) {
      return;
    }
    setArchives(deleteAnnualArchive(arch.id));
    if (previewArchive?.id === arch.id) setPreviewArchive(null);
    showToast(`Arsip Tahun ${arch.tahun} dihapus.`);
  };

  const handleDownloadJson = (arch: PerencanaanAnnualArchive) => {
    const blob = new Blob([JSON.stringify(arch, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Arsip-Perencanaan-${arch.tahun}-${arch.status}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 pb-20 font-sans">
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-4 py-3 rounded-2xl shadow-xl font-bold text-xs flex items-center gap-2">
          <CheckCircle2 size={16} />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* HEADER */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {onBack && (
              <button
                onClick={onBack}
                className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-all cursor-pointer shrink-0"
                aria-label="Kembali"
              >
                <ArrowLeft size={18} />
              </button>
            )}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200 mb-1">
                <Archive size={12} />
                <span>ARSIP &amp; REKAPAN LINTAS TAHUN</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-tight">
                Rekapan &amp; Arsip Tahunan (RKP • RKKD • APBDes)
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Simpan snapshot rancangan final per tahun anggaran agar tersimpan rapi, mudah ditinjau ulang, dan bisa disalin untuk tahun berikutnya.
              </p>
            </div>
          </div>
          <CloudSyncIndicator className="self-start sm:self-center shrink-0" />
        </div>
      </div>

      {/* LIVE WORKSPACE SNAPSHOT + FORM SIMPAN ARSIP */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Sparkles size={16} className="text-emerald-600" />
              Ringkasan Workspace Aktif Saat Ini
            </h2>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              {liveSummary.totalKegiatan} Kegiatan Tersinkron
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold text-slate-500 uppercase">Total Pendapatan</div>
              <div className="text-sm sm:text-base font-black text-slate-900 mt-0.5">{formatRp(liveSummary.totalPendapatan)}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold text-slate-500 uppercase">Total Belanja</div>
              <div className="text-sm sm:text-base font-black text-blue-700 mt-0.5">{formatRp(liveSummary.totalBelanja)}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold text-slate-500 uppercase">Surplus / (Defisit)</div>
              <div className={`text-sm sm:text-base font-black mt-0.5 ${liveSummary.surplusDefisit >= 0 ? "text-emerald-700" : "text-rose-600"}`}>
                {formatRp(liveSummary.surplusDefisit)}
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <div className="text-[11px] font-bold text-slate-500 uppercase">Rincian Belanja per Sumber Dana (RKKD)</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(Object.keys(SOURCE_LABELS) as RkkdSourceKey[]).map((key) => (
                <div key={key} className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50/80 border border-slate-200/80 text-xs">
                  <span className="font-bold text-slate-700">{key}</span>
                  <span className="font-mono font-black text-slate-900">{formatRp(liveSummary.perSumber[key])}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FORM SIMPAN ARSIP */}
        <form onSubmit={handleSaveArchive} className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Save size={16} className="text-indigo-600" />
              Arsipkan Rancangan Sekarang
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Tahun Anggaran</label>
                <select
                  value={tahun}
                  onChange={(e) => setTahun(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                >
                  {["2024", "2025", "2026", "2027", "2028"].map((y) => (
                    <option key={y} value={y}>TA {y}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Status Dokumen</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as "FINAL" | "DRAFT")}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                >
                  <option value="FINAL">FINAL (DISAHKAN)</option>
                  <option value="DRAFT">DRAFT / PERUBAHAN</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Catatan / Keterangan Arsip</label>
              <textarea
                rows={3}
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                placeholder="Contoh: Penetapan Perdes APBDes & RKP Desa TA 2026 final setelah Musdes"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium resize-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20 cursor-pointer transition-all"
          >
            <Archive size={15} />
            <span>Simpan Arsip Tahun {tahun}</span>
          </button>
        </form>
      </div>

      {/* DAFTAR ARSIP LINTAS TAHUN */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <Layers size={16} className="text-indigo-600" />
            Daftar Arsip Tersimpan ({archives.length})
          </h2>
        </div>

        {archives.length === 0 ? (
          <div className="py-12 text-center border-2 border-dashed border-slate-200 rounded-2xl text-slate-500 text-xs font-medium space-y-1">
            <Archive size={28} className="mx-auto text-slate-300 mb-2" />
            <p className="font-bold text-slate-700">Belum ada arsip tahunan yang disimpan.</p>
            <p>Gunakan form di atas untuk menyimpan snapshot RKP, RKKD, dan APBDes tahun berjalan.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {archives.map((arch) => (
              <div key={arch.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white text-xs font-black">
                        TA {arch.tahun}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          arch.status === "FINAL"
                            ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                            : "bg-amber-100 text-amber-800 border border-amber-200"
                        }`}
                      >
                        {arch.status}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-800 mt-1.5">{arch.catatan}</p>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                      <Calendar size={11} />
                      Disimpan: {new Date(arch.archivedAt).toLocaleString("id-ID")} • {arch.summary.totalKegiatan} kegiatan
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="p-2 rounded-xl bg-white border border-slate-200">
                    <span className="text-slate-500 block">Pendapatan</span>
                    <span className="font-mono font-black text-slate-900">{formatRp(arch.summary.totalPendapatan)}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white border border-slate-200">
                    <span className="text-slate-500 block">Belanja</span>
                    <span className="font-mono font-black text-blue-700">{formatRp(arch.summary.totalBelanja)}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200">
                  <button
                    onClick={() => setPreviewArchive(arch)}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Eye size={13} /> Rincian
                  </button>
                  <button
                    onClick={() => handleRestore(arch)}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw size={13} /> Muat ke Workspace
                  </button>
                  <button
                    onClick={() => handleDownloadJson(arch)}
                    className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Download size={13} /> JSON
                  </button>
                  <button
                    onClick={() => handleDelete(arch)}
                    className="ml-auto p-1.5 rounded-xl text-rose-600 hover:bg-rose-50 cursor-pointer"
                    title="Hapus Arsip"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL PREVIEW RINCIAN ARSIP */}
      {previewArchive && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-hidden flex flex-col shadow-2xl border border-slate-200">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                  <FileText size={18} className="text-indigo-600" />
                  Rincian Arsip TA {previewArchive.tahun} ({previewArchive.status})
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{previewArchive.catatan}</p>
              </div>
              <button
                onClick={() => setPreviewArchive(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(Object.keys(SOURCE_LABELS) as RkkdSourceKey[]).map((key) => (
                  <div key={key} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="font-bold text-slate-700">{SOURCE_LABELS[key]}</span>
                    <span className="font-mono font-black text-slate-900">{formatRp(previewArchive.summary.perSumber[key])}</span>
                  </div>
                ))}
              </div>

              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-900 text-white text-[11px]">
                      <th className="p-2.5">Sumber</th>
                      <th className="p-2.5">Bidang / Sub Bidang</th>
                      <th className="p-2.5">Kegiatan</th>
                      <th className="p-2.5 text-right">Anggaran</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(Object.keys(SOURCE_LABELS) as RkkdSourceKey[]).flatMap((sKey) =>
                      (previewArchive.belanjaBySource?.[sKey] || []).map((item) => (
                        <tr key={`${sKey}-${item.id}`} className="border-t border-slate-200 hover:bg-slate-50">
                          <td className="p-2.5 font-black text-indigo-700">{sKey}</td>
                          <td className="p-2.5 text-slate-600">
                            <span className="font-bold">[{item.bidangNo}]</span> {item.subBidangName}
                          </td>
                          <td className="p-2.5 font-semibold text-slate-900">{item.kegiatan}</td>
                          <td className="p-2.5 text-right font-mono font-bold">{formatRp(item.anggaran)}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

