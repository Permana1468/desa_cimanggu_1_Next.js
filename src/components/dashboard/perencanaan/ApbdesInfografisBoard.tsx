"use client";

import React, { useState, useEffect } from "react";
import { 
  Coins, 
  Banknote, 
  Calculator, 
  TrendingUp, 
  RefreshCw, 
  ExternalLink,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  PieChart,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Building2,
  Hammer,
  Users2,
  HeartHandshake,
  AlertTriangle,
  Wallet,
  Scale,
  Zap,
  Activity
} from "lucide-react";
import { getRkkdPagus, getRkkdBelanjaStore, mapRkkdToApbdesRekening, type RkkdSourceKey } from "@/lib/rkkdStore";

interface ApbdesInfografisBoardProps {
  onNavigateToApbdes?: () => void;
  isHackerTheme?: boolean;
}

function formatRupiah(val: number): string {
  if (val === undefined || val === null || isNaN(val)) return "0";
  const isNegative = val < 0;
  const absVal = Math.abs(val);
  const formatted = absVal.toLocaleString("id-ID");
  return isNegative ? `(${formatted})` : formatted;
}

export function ApbdesInfografisBoard({ onNavigateToApbdes, isHackerTheme }: ApbdesInfografisBoardProps) {
  const [mounted, setMounted] = useState(false);
  const [showSyncNotice, setShowSyncNotice] = useState(false);

  // Realtime Financial Data State
  const [pendapatanData, setPendapatanData] = useState({
    pad: 1000000,
    dds: 1530723000,
    bhprd: 445623299,
    add: 916400000,
    banprov: 130000000,
    bankab: 1500000000,
    lain: 280822250,
  });

  const [belanjaData, setBelanjaData] = useState({
    bidang1: 1522247183, // Penyelenggaraan Pemerintahan
    bidang2: 1922158000, // Pembangunan
    bidang3: 273755000,  // Pembinaan Kemasyarakatan
    bidang4: 46375000,   // Pemberdayaan Masyarakat
    bidang5: 226800000   // Penanggulangan Bencana & Mendesak
  });

  const [pembiayaanData, setPembiayaanData] = useState({
    silpaSebelumnya: 2491315,
    penyertaanModal: 10000000,
    pengeluaranLainnya: 0
  });

  // Calculate live totals
  const totalPendapatan = pendapatanData.pad + 
                          pendapatanData.dds + 
                          pendapatanData.bhprd + 
                          pendapatanData.add + 
                          pendapatanData.banprov + 
                          pendapatanData.bankab +
                          pendapatanData.lain;

  const totalBelanja = belanjaData.bidang1 + 
                        belanjaData.bidang2 + 
                        belanjaData.bidang3 + 
                        belanjaData.bidang4 + 
                        belanjaData.bidang5;

  const surplusDefisit = totalPendapatan - totalBelanja;

  const totalPenerimaanPembiayaan = pembiayaanData.silpaSebelumnya;
  const totalPengeluaranPembiayaan = pembiayaanData.penyertaanModal + pembiayaanData.pengeluaranLainnya;
  const pembiayaanNetto = totalPenerimaanPembiayaan - totalPengeluaranPembiayaan;

  const silpaTahunBerjalan = surplusDefisit + pembiayaanNetto;

  // Realtime synchronization function (tanpa bergantung pada stale closure state)
  const syncLiveData = React.useCallback(() => {
    try {
      const rkkdPagus = getRkkdPagus();

      let padSum = 1000000;
      let lainSum = 280822250;
      let ddsSum = rkkdPagus.DDS;
      let pbhSum = rkkdPagus.PBH;
      let addSum = rkkdPagus.ADD;
      let pbpSum = rkkdPagus.PBP;
      let pbkSum = rkkdPagus.PBK;

      const savedPenStr = localStorage.getItem("apbdes_pendapatan_list_v1");
      if (savedPenStr) {
        const penItems: any[] = JSON.parse(savedPenStr);
        if (Array.isArray(penItems) && penItems.length > 0) {
          padSum = 0;
          lainSum = 0;
          let penDds = 0, penPbh = 0, penAdd = 0, penPbp = 0, penPbk = 0;
          penItems.forEach(p => {
            const tokens = (p.sumberDana || "")
              .toUpperCase()
              .split(/[,/+\s]+/)
              .filter(Boolean);
            const kode = String(p.kode || "");
            const pagu = Number(p.paguAnggaran) || 0;
            if (kode.startsWith("4.3.") || tokens.includes("DLL")) lainSum += pagu;
            else if (tokens.includes("PAD") || kode.startsWith("4.1.")) padSum += pagu;
            else if (tokens.includes("ADD") || kode.startsWith("4.2.3.")) penAdd += pagu;
            else if (tokens.includes("DDS") || tokens.includes("DD") || kode.startsWith("4.2.1.")) penDds += pagu;
            else if (tokens.includes("PBH") || tokens.includes("BHPRD") || kode.startsWith("4.2.2.")) penPbh += pagu;
            else if (tokens.includes("PBP") || tokens.includes("BANPROV") || kode.startsWith("4.2.4.")) penPbp += pagu;
            else if (tokens.includes("PBK") || tokens.includes("BANKEU") || tokens.includes("BANKAB") || kode.startsWith("4.2.5.")) penPbk += pagu;
            else lainSum += pagu;
          });
          if (!Number.isFinite(rkkdPagus.DDS)) ddsSum = penDds;
          if (!Number.isFinite(rkkdPagus.PBH)) pbhSum = penPbh;
          if (!Number.isFinite(rkkdPagus.ADD)) addSum = penAdd;
          if (!Number.isFinite(rkkdPagus.PBP)) pbpSum = penPbp;
          if (!Number.isFinite(rkkdPagus.PBK)) pbkSum = penPbk;
        }
      }

      const updatedPendapatan = {
        pad: padSum,
        dds: ddsSum,
        bhprd: pbhSum,
        add: addSum,
        banprov: pbpSum,
        bankab: pbkSum,
        lain: lainSum,
      };

      const rkkdStore = getRkkdBelanjaStore();
      let b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0;
      let rkkdPenyertaanModal = 0;
      (Object.keys(rkkdStore) as RkkdSourceKey[]).forEach((src) => {
        (rkkdStore[src] || []).forEach((it) => {
          const normBidang = String(parseInt(it.bidangNo || "2", 10) || 2);
          const val = Math.round(it.anggaran || 0);
          if (normBidang === "6") {
            rkkdPenyertaanModal += val;
            return;
          }
          const mapped = mapRkkdToApbdesRekening(it);
          if (mapped.bidangCode === "1") b1 += val;
          else if (mapped.bidangCode === "2") b2 += val;
          else if (mapped.bidangCode === "3") b3 += val;
          else if (mapped.bidangCode === "4") b4 += val;
          else if (mapped.bidangCode === "5") b5 += val;
        });
      });

      const savedBelStr = localStorage.getItem("apbdes_belanja_list_v1");
      if (savedBelStr) {
        const belItems: any[] = JSON.parse(savedBelStr);
        belItems
          .filter((b) => String(b.id || "").startsWith("bel-custom-"))
          .forEach((b) => {
            const code = String(b.bidangCode || "1");
            const val = Number(b.anggaran) || 0;
            if (code === "1") b1 += val;
            else if (code === "2") b2 += val;
            else if (code === "3") b3 += val;
            else if (code === "4") b4 += val;
            else if (code === "5") b5 += val;
          });
      }

      const updatedBelanja = {
        bidang1: b1,
        bidang2: b2,
        bidang3: b3,
        bidang4: b4,
        bidang5: b5,
      };

      let silpaSebelumnya = 2491315;
      let manualPenyertaan = 0;
      let pengeluaranLainnya = 0;
      const savedPemStr = localStorage.getItem("apbdes_pembiayaan_list_v1");
      if (savedPemStr) {
        const pemItems: any[] = JSON.parse(savedPemStr);
        if (Array.isArray(pemItems) && pemItems.length > 0) {
          silpaSebelumnya = pemItems
            .filter(p => p.type === "PENERIMAAN")
            .reduce((s, p) => s + (Number(p.anggaran) || 0), 0);
          const nonRkkdPem = pemItems.filter(p => !String(p.id || "").startsWith("pem-rkkd-"));
          manualPenyertaan = nonRkkdPem
            .filter(p => p.type === "PENGELUARAN" && String(p.kode || "").startsWith("6.2.2"))
            .reduce((s, p) => s + (Number(p.anggaran) || 0), 0);
          pengeluaranLainnya = nonRkkdPem
            .filter(p => p.type === "PENGELUARAN" && !String(p.kode || "").startsWith("6.2.2"))
            .reduce((s, p) => s + (Number(p.anggaran) || 0), 0);
        }
      }

      const nextPembiayaan = {
        silpaSebelumnya,
        penyertaanModal: rkkdPenyertaanModal + manualPenyertaan,
        pengeluaranLainnya,
      };

      setPendapatanData(updatedPendapatan);
      setBelanjaData(updatedBelanja);
      setPembiayaanData(nextPembiayaan);
    } catch (err) {
      console.error("Error syncing Executive Board:", err);
    }
  }, []);

  useEffect(() => {
    setMounted(true);
    syncLiveData();

    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key.startsWith("rkkd_") || e.key.startsWith("apbdes_")) {
        syncLiveData();
      }
    };

    window.addEventListener("rkkd_pagu_updated", syncLiveData);
    window.addEventListener("perencanaan-cloud-synced", syncLiveData);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("rkkd_pagu_updated", syncLiveData);
      window.removeEventListener("perencanaan-cloud-synced", syncLiveData);
      window.removeEventListener("storage", onStorage);
    };
  }, [syncLiveData]);

  const handleManualRefresh = () => {
    syncLiveData();
    setShowSyncNotice(true);
    setTimeout(() => setShowSyncNotice(false), 4000);
  };

  return (
    <div className="space-y-6">
      {/* ------------------------------------------------------------- */}
      {/* 1. TOP TITLE CONTROL BAR & REALTIME STATUS                      */}
      {/* ------------------------------------------------------------- */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 relative overflow-hidden group">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-sky-500/5 rounded-full blur-2xl group-hover:scale-150 transition-all pointer-events-none" />

        <div className="flex items-center gap-3.5 relative z-10">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-700 text-white flex items-center justify-center shadow-lg shadow-sky-600/20 shrink-0 animate-pulse-slow">
            <PieChart size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                Pusat Analisis Keuangan APBDes 2026
                <Sparkles size={16} className="text-amber-500 animate-spin" />
              </h2>
            </div>
            <p className="text-slate-500 text-xs font-medium mt-0.5 flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-200 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-sky-500 animate-ping" /> Realtime RKKD Active
              </span>
              <span>• Konsolidasi Otomatis Pendapatan, Belanja 5 Bidang & SiLPA</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 w-full md:w-auto justify-end relative z-10">
          <button
            onClick={handleManualRefresh}
            className="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-sm active:scale-95"
            title="Sinkronkan Ulang Data dengan RKKD"
          >
            <RefreshCw size={15} className={showSyncNotice ? "animate-spin text-sky-600" : ""} />
            <span>Sinkronkan RKKD</span>
          </button>

          {onNavigateToApbdes && (
            <button
              onClick={onNavigateToApbdes}
              className="px-5 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs flex items-center gap-2 transition-all shadow-md active:scale-95 cursor-pointer"
            >
              <ExternalLink size={15} /> <span>Detail APBDes (Lampiran 1)</span>
            </button>
          )}
        </div>
      </div>

      {showSyncNotice && (
        <div className="p-3.5 bg-sky-600 text-white font-extrabold text-xs rounded-2xl flex items-center justify-between shadow-lg animate-in fade-in">
          <span className="flex items-center gap-2">
            <CheckCircle2 size={18} /> Data Statistik APBDes berhasil disinkronkan realtime dari RKKD & local state!
          </span>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 2. 4 KEY PERFORMANCE METRIC CARDS (EPIC EXECUTIVE STATS)       */}
      {/* ------------------------------------------------------------- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* TOTAL PENDAPATAN */}
        <div className="bg-gradient-to-br from-sky-600 via-sky-700 to-blue-800 rounded-3xl p-5 text-white shadow-xl relative overflow-hidden group hover:-translate-y-1.5 transition-all duration-300 border border-sky-500/30">
          <div className="absolute right-[-10px] top-[-10px] w-24 h-24 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-all pointer-events-none" />
          <div className="flex items-center justify-between mb-3 relative z-10">
            <span className="text-xs font-black uppercase tracking-wider text-sky-100 flex items-center gap-1.5">
              <Coins size={16} /> Total Pendapatan
            </span>
            <span className="p-1.5 rounded-xl bg-white/20 text-white shadow-xs">
              <ArrowDownRight size={16} />
            </span>
          </div>
          <p className="text-2xl sm:text-3xl font-black font-mono tracking-tight relative z-10">
            Rp {totalPendapatan.toLocaleString("id-ID")}
          </p>
          <div className="mt-3 pt-2.5 border-t border-white/20 flex items-center justify-between text-[11px] font-bold text-sky-100 relative z-10">
            <span>6 Sumber Pendapatan</span>
            <span className="bg-white/20 px-2 py-0.5 rounded-full text-[10px] font-black uppercase">100% Target</span>
          </div>
        </div>

        {/* TOTAL BELANJA */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 rounded-3xl p-5 text-white shadow-xl relative overflow-hidden group hover:-translate-y-1.5 transition-all duration-300 border border-slate-800">
          <div className="absolute right-[-10px] top-[-10px] w-24 h-24 bg-rose-500/10 rounded-full blur-xl group-hover:scale-150 transition-all pointer-events-none" />
          <div className="flex items-center justify-between mb-3 relative z-10">
            <span className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Banknote size={16} className="text-rose-400" /> Total Belanja Desa
            </span>
            <span className="p-1.5 rounded-xl bg-rose-500/20 text-rose-300 shadow-xs">
              <ArrowUpRight size={16} />
            </span>
          </div>
          <p className="text-2xl sm:text-3xl font-black font-mono tracking-tight relative z-10 text-white">
            Rp {totalBelanja.toLocaleString("id-ID")}
          </p>
          <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between text-[11px] font-bold text-slate-400 relative z-10">
            <span>5 Bidang Utama</span>
            <span className="text-rose-400 font-mono text-[10px] font-black">
              {totalPendapatan > 0 ? ((totalBelanja / totalPendapatan) * 100).toFixed(1) : "0.0"}% Alokasi
            </span>
          </div>
        </div>

        {/* SURPLUS / DEFISIT */}
        <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-3xl p-5 text-white shadow-xl relative overflow-hidden group hover:-translate-y-1.5 transition-all duration-300 border border-blue-500/30">
          <div className="absolute right-[-10px] top-[-10px] w-24 h-24 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-all pointer-events-none" />
          <div className="flex items-center justify-between mb-3 relative z-10">
            <span className="text-xs font-black uppercase tracking-wider text-blue-100 flex items-center gap-1.5">
              <TrendingUp size={16} /> Surplus / (Defisit)
            </span>
            <span className="p-1.5 rounded-xl bg-white/20 text-white shadow-xs">
              <Scale size={16} />
            </span>
          </div>
          <p className="text-2xl sm:text-3xl font-black font-mono tracking-tight relative z-10">
            Rp {formatRupiah(surplusDefisit)}
          </p>
          <div className="mt-3 pt-2.5 border-t border-white/20 flex items-center justify-between text-[11px] font-bold text-blue-100 relative z-10">
            <span>Status Kas APBDes</span>
            <span className={`${surplusDefisit < 0 ? "bg-rose-400 text-slate-950" : "bg-sky-400 text-slate-950"} px-2 py-0.5 rounded-full text-[10px] font-black uppercase`}>
              {surplusDefisit < 0 ? "Defisit Ditutup Pembiayaan" : surplusDefisit === 0 ? "Berimbang" : "Surplus Terjaga"}
            </span>
          </div>
        </div>

        {/* SILPA TAHUN BERJALAN */}
        <div className="bg-gradient-to-br from-violet-600 via-purple-700 to-indigo-900 rounded-3xl p-5 text-white shadow-xl relative overflow-hidden group hover:-translate-y-1.5 transition-all duration-300 border border-violet-500/30">
          <div className="absolute right-[-10px] top-[-10px] w-24 h-24 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-all pointer-events-none" />
          <div className="flex items-center justify-between mb-3 relative z-10">
            <span className="text-xs font-black uppercase tracking-wider text-violet-100 flex items-center gap-1.5">
              <Calculator size={16} /> SiLPA Tahun Berjalan
            </span>
            <span className="p-1.5 rounded-xl bg-white/20 text-white shadow-xs">
              <Wallet size={16} />
            </span>
          </div>
          <p className="text-2xl sm:text-3xl font-black font-mono tracking-tight relative z-10">
            Rp {formatRupiah(silpaTahunBerjalan)}
          </p>
          <div className="mt-3 pt-2.5 border-t border-white/20 flex items-center justify-between text-[11px] font-bold text-violet-100 relative z-10">
            <span>Net Pembiayaan</span>
            <span className="font-mono text-[10px]">Rp {formatRupiah(pembiayaanNetto)}</span>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 3. DUAL PANEL: PENDAPATAN VS BELANJA 5 BIDANG (DENSE GRID)    */}
      {/* ------------------------------------------------------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* LEFT PANEL: BREAKDOWN PENDAPATAN DESA (COL SPAN 5) */}
        <div className="lg:col-span-5 bg-white rounded-[2.5rem] p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-2">
                <Coins className="text-sky-600 animate-pulse" size={18} /> Breakdown Pendapatan Desa
              </h3>
              <span className="text-[10px] font-black text-sky-800 bg-sky-50 px-2.5 py-1 rounded-full border border-sky-200">
                6 Sumber Dana
              </span>
            </div>

            <div className="space-y-3">
              {[
                { key: "DDS", name: "Dana Desa (DDS)", val: pendapatanData.dds, color: "bg-sky-500", textCol: "text-sky-700" },
                { key: "PBK", name: "Bantuan Keuangan Kabupaten (PBK)", val: pendapatanData.bankab, color: "bg-blue-600", textCol: "text-blue-700" },
                { key: "ADD", name: "Alokasi Dana Desa (ADD)", val: pendapatanData.add, color: "bg-cyan-500", textCol: "text-cyan-700" },
                { key: "PBH", name: "Bagi Hasil Pajak & Retribusi (PBH)", val: pendapatanData.bhprd, color: "bg-amber-500", textCol: "text-amber-700" },
                { key: "PBP", name: "Bantuan Keuangan Provinsi (PBP)", val: pendapatanData.banprov, color: "bg-indigo-600", textCol: "text-indigo-700" },
                { key: "PAD", name: "Pendapatan Asli Desa (PAD)", val: pendapatanData.pad, color: "bg-slate-700", textCol: "text-slate-800" },
                ...(pendapatanData.lain > 0 ? [{ key: "DLL", name: "Pendapatan Lain-lain (4.3.)", val: pendapatanData.lain, color: "bg-teal-600", textCol: "text-teal-700" }] : []),
              ].map(item => {
                const pct = totalPendapatan > 0 ? ((item.val / totalPendapatan) * 100).toFixed(1) : "0.0";
                return (
                  <div key={item.key} className="space-y-1 bg-slate-50/80 p-3 rounded-2xl border border-slate-100 hover:border-slate-300 transition-all hover:bg-white group">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-extrabold text-slate-800 flex items-center gap-1.5">
                        <span className={`w-2.5 h-2.5 rounded-full ${item.color} group-hover:scale-125 transition-transform`} /> {item.name}
                      </span>
                      <span className={`font-black font-mono ${item.textCol}`}>Rp {item.val.toLocaleString("id-ID")}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                        <div className={`h-2 rounded-full ${item.color} transition-all duration-700`} style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-[10px] font-black text-slate-500 font-mono w-10 text-right">{pct}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex justify-between items-center bg-sky-50 p-3.5 rounded-2xl border border-sky-100">
            <span className="font-black text-slate-800 text-xs uppercase font-sans">TOTAL PENDAPATAN KONSOLIDASI</span>
            <span className="font-black text-sky-700 font-mono text-base">Rp {totalPendapatan.toLocaleString("id-ID")}</span>
          </div>
        </div>

        {/* RIGHT PANEL: ALOKASI BELANJA PER-BIDANG (COL SPAN 7) */}
        <div className="lg:col-span-7 bg-white rounded-[2.5rem] p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-2">
                <BarChart3 className="text-rose-600 animate-pulse" size={18} /> Alokasi Belanja Desa Per-Bidang
              </h3>
              <span className="text-[10px] font-black text-rose-800 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
                5 Bidang Utama
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Bidang 1 */}
              <div className="bg-gradient-to-br from-orange-500 to-amber-600 text-white p-4 rounded-3xl shadow-md hover:scale-[1.02] transition-all flex flex-col justify-between group">
                <div className="flex items-center justify-between">
                  <span className="p-2 rounded-xl bg-white/20 group-hover:rotate-12 transition-transform">
                    <Building2 size={18} />
                  </span>
                  <span className="text-[10px] font-black bg-white/20 px-2 py-0.5 rounded-full font-mono">
                    {totalBelanja > 0 ? ((belanjaData.bidang1 / totalBelanja) * 100).toFixed(1) : "0.0"}% Share
                  </span>
                </div>
                <div className="mt-3">
                  <h4 className="text-[10px] font-black uppercase tracking-wider text-orange-100 leading-tight">
                    1. Penyelenggaraan Pemerintahan Desa
                  </h4>
                  <p className="text-lg font-black font-mono mt-1 text-white">
                    Rp {belanjaData.bidang1.toLocaleString("id-ID")}
                  </p>
                </div>
              </div>

              {/* Bidang 2 */}
              <div className="bg-gradient-to-br from-sky-600 to-blue-700 text-white p-4 rounded-3xl shadow-md hover:scale-[1.02] transition-all flex flex-col justify-between group">
                <div className="flex items-center justify-between">
                  <span className="p-2 rounded-xl bg-white/20 group-hover:rotate-12 transition-transform">
                    <Hammer size={18} />
                  </span>
                  <span className="text-[10px] font-black bg-white/20 px-2 py-0.5 rounded-full font-mono">
                    {totalBelanja > 0 ? ((belanjaData.bidang2 / totalBelanja) * 100).toFixed(1) : "0.0"}% Share
                  </span>
                </div>
                <div className="mt-3">
                  <h4 className="text-[10px] font-black uppercase tracking-wider text-sky-100 leading-tight">
                    2. Pelaksanaan Pembangunan Desa
                  </h4>
                  <p className="text-lg font-black font-mono mt-1 text-white">
                    Rp {belanjaData.bidang2.toLocaleString("id-ID")}
                  </p>
                </div>
              </div>

              {/* Bidang 3 */}
              <div className="bg-gradient-to-br from-cyan-600 to-teal-800 text-white p-4 rounded-3xl shadow-md hover:scale-[1.02] transition-all flex flex-col justify-between group">
                <div className="flex items-center justify-between">
                  <span className="p-2 rounded-xl bg-white/20 group-hover:rotate-12 transition-transform">
                    <Users2 size={18} />
                  </span>
                  <span className="text-[10px] font-black bg-white/20 px-2 py-0.5 rounded-full font-mono">
                    {totalBelanja > 0 ? ((belanjaData.bidang3 / totalBelanja) * 100).toFixed(1) : "0.0"}% Share
                  </span>
                </div>
                <div className="mt-3">
                  <h4 className="text-[10px] font-black uppercase tracking-wider text-cyan-100 leading-tight">
                    3. Pembinaan Kemasyarakatan
                  </h4>
                  <p className="text-lg font-black font-mono mt-1 text-white">
                    Rp {belanjaData.bidang3.toLocaleString("id-ID")}
                  </p>
                </div>
              </div>

              {/* Bidang 5 */}
              <div className="bg-gradient-to-br from-amber-500 to-yellow-600 text-slate-950 p-4 rounded-3xl shadow-md hover:scale-[1.02] transition-all flex flex-col justify-between group">
                <div className="flex items-center justify-between">
                  <span className="p-2 rounded-xl bg-slate-900/15 group-hover:rotate-12 transition-transform">
                    <AlertTriangle size={18} />
                  </span>
                  <span className="text-[10px] font-black bg-slate-900/15 px-2 py-0.5 rounded-full font-mono">
                    {totalBelanja > 0 ? ((belanjaData.bidang5 / totalBelanja) * 100).toFixed(1) : "0.0"}% Share
                  </span>
                </div>
                <div className="mt-3">
                  <h4 className="text-[10px] font-black uppercase tracking-wider text-slate-900 leading-tight">
                    5. Penanggulangan Bencana & Mendesak
                  </h4>
                  <p className="text-lg font-black font-mono mt-1 text-slate-950">
                    Rp {belanjaData.bidang5.toLocaleString("id-ID")}
                  </p>
                </div>
              </div>

              {/* Bidang 4 Full Width */}
              <div className="sm:col-span-2 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-800 text-white p-4 rounded-3xl shadow-md hover:scale-[1.01] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2 group">
                <div className="flex items-center gap-3">
                  <span className="p-2.5 rounded-xl bg-white/20 shrink-0 group-hover:rotate-12 transition-transform">
                    <HeartHandshake size={20} />
                  </span>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-purple-100">
                      4. Pemberdayaan Masyarakat
                    </h4>
                    <p className="text-xs text-purple-200 font-medium">Ketahanan Pangan, Peningkatan Kapasitas & UMKM</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-black font-mono text-white">
                    Rp {belanjaData.bidang4.toLocaleString("id-ID")}
                  </p>
                  <span className="text-[10px] font-black bg-white/20 px-2 py-0.5 rounded-full font-mono">
                    {totalBelanja > 0 ? ((belanjaData.bidang4 / totalBelanja) * 100).toFixed(1) : "0.0"}% Share
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex justify-between items-center bg-slate-900 text-white p-3.5 rounded-2xl shadow-sm">
            <span className="font-black uppercase text-xs font-sans">TOTAL ALOKASI BELANJA DESA</span>
            <span className="font-black font-mono text-base text-rose-400">Rp {totalBelanja.toLocaleString("id-ID")}</span>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 4. PEMBIAYAAN & SILPA SECTION                                 */}
      {/* ------------------------------------------------------------- */}
      <div className="bg-white rounded-[2.5rem] p-6 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-2">
            <Calculator className="text-violet-600 animate-pulse" size={18} /> Struktur Pembiayaan Desa & Netto
          </h3>
          <span className="text-[10px] font-black text-violet-800 bg-violet-50 px-2.5 py-1 rounded-full border border-violet-200">
            SILPA Tahun Berjalan
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-3xl bg-slate-50 border border-slate-200 space-y-2 hover:border-slate-300 transition-all">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">Penerimaan Pembiayaan</span>
            <p className="text-lg font-black font-mono text-slate-900">Rp {pembiayaanData.silpaSebelumnya.toLocaleString("id-ID")}</p>
            <p className="text-[11px] text-slate-500 font-medium">SiLPA Tahun Sebelumnya</p>
          </div>

          <div className="p-4 rounded-3xl bg-slate-50 border border-slate-200 space-y-2 hover:border-slate-300 transition-all">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">Pengeluaran Pembiayaan</span>
            <p className="text-lg font-black font-mono text-rose-700">Rp {totalPengeluaranPembiayaan.toLocaleString("id-ID")}</p>
            <p className="text-[11px] text-slate-500 font-medium">Penyertaan Modal + Lainnya</p>
          </div>

          <div className="p-4 rounded-3xl bg-violet-50 border border-violet-200 space-y-2 hover:border-violet-300 transition-all">
            <span className="text-[10px] font-black text-violet-800 uppercase tracking-widest block">Pembiayaan Netto</span>
            <p className="text-lg font-black font-mono text-violet-900">Rp {formatRupiah(pembiayaanNetto)}</p>
            <p className="text-[11px] text-violet-700 font-medium">Netto Penerimaan - Pengeluaran</p>
          </div>
        </div>
      </div>
    </div>
  );
}
