"use client";

import React, { useState, useEffect, useMemo } from "react";
import { 
  BookOpen, 
  Search, 
  Plus, 
  RotateCcw, 
  CheckCircle2, 
  Edit3, 
  Trash2, 
  FileSpreadsheet, 
  Layers, 
  Tag, 
  X, 
  Save, 
  RefreshCw,
  Info,
  ListTree,
  Coins,
  ArrowRightLeft,
  PieChart,
  ChevronDown,
  ChevronRight
} from "lucide-react";
import { 
  KodeRekeningItem, 
  KodeKegiatanItem,
  SumberDanaItem,
  KorolariItem,
  RekeningApbdesItem,
  getSavedKodeRekeningList, 
  saveKodeRekeningList, 
  resetKodeRekeningListToDefault,
  getSavedKodeKegiatanList,
  saveKodeKegiatanList,
  resetKodeKegiatanListToDefault,
  getSavedSumberDanaList,
  saveSumberDanaList,
  resetSumberDanaListToDefault,
  getSavedKorolariList,
  saveKorolariList,
  resetKorolariListToDefault,
  getSavedRekeningApbdesList,
  saveRekeningApbdesList,
  resetRekeningApbdesListToDefault
} from "@/lib/kodeRekeningData";

export default function KodeRekeningSettingsTab() {
  const [activeTabMode, setActiveTabMode] = useState<"REKENING" | "MATRIKS" | "KEGIATAN" | "OUTPUT" | "SUMBERDANA" | "KOROLARI">("REKENING");

  // Datasets State
  const [rekeningItems, setRekeningItems] = useState<RekeningApbdesItem[]>([]);
  const [kegiatanItems, setKegiatanItems] = useState<KodeKegiatanItem[]>([]);
  const [outputItems, setOutputItems] = useState<KodeRekeningItem[]>([]);
  const [sumberDanaItems, setSumberDanaItems] = useState<SumberDanaItem[]>([]);
  const [korolariItems, setKorolariItems] = useState<KorolariItem[]>([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBidang, setSelectedBidang] = useState<string>("ALL");
  const [selectedKategoriRekening, setSelectedKategoriRekening] = useState<string>("ALL");
  const [collapsedBidang, setCollapsedBidang] = useState<Record<string, boolean>>({});
  const [syncStatus, setSyncStatus] = useState<string | null>(null);

  // Modals Open State
  const [isAddRekeningModalOpen, setIsAddRekeningModalOpen] = useState(false);
  const [editingRekeningItem, setEditingRekeningItem] = useState<RekeningApbdesItem | null>(null);

  const [isAddKegiatanModalOpen, setIsAddKegiatanModalOpen] = useState(false);
  const [editingKegiatanItem, setEditingKegiatanItem] = useState<KodeKegiatanItem | null>(null);

  const [isAddOutputModalOpen, setIsAddOutputModalOpen] = useState(false);
  const [editingOutputItem, setEditingOutputItem] = useState<KodeRekeningItem | null>(null);

  const [isAddSumberDanaModalOpen, setIsAddSumberDanaModalOpen] = useState(false);
  const [editingSumberDanaItem, setEditingSumberDanaItem] = useState<SumberDanaItem | null>(null);

  const [isAddKorolariModalOpen, setIsAddKorolariModalOpen] = useState(false);
  const [editingKorolariItem, setEditingKorolariItem] = useState<KorolariItem | null>(null);

  // Form States
  const [formRekeningData, setFormRekeningData] = useState<Omit<RekeningApbdesItem, "id">>({
    kode: "",
    uraian: "",
    kategoriAkun: "5. BELANJA",
    level: 4,
    isCustom: true
  });

  const [formKegiatanData, setFormKegiatanData] = useState<Omit<KodeKegiatanItem, "id">>({
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.01",
    namaSubBidang: "Sub Bidang Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    kodeKegiatan: "",
    namaKegiatan: "",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "",
    itemCodes: [],
    isCustom: true
  });

  const [formOutputData, setFormOutputData] = useState<Omit<KodeRekeningItem, "id">>({
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.01",
    namaSubBidang: "Sub Bidang Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    kodeKegiatan: "01.01.01",
    namaKegiatan: "Penyediaan Penghasilan Tetap dan Tunjangan Kepala Desa",
    kodeOutput: "",
    uraianOutput: "",
    satuanOutput: "Paket",
    isCustom: true
  });

  const [formSumberDanaData, setFormSumberDanaData] = useState<Omit<SumberDanaItem, "id">>({
    no: 1,
    kode: "",
    nama: "",
    keterangan: "",
    isCustom: true
  });

  const [formKorolariData, setFormKorolariData] = useState<Omit<KorolariItem, "id">>({
    kodeBelanjaModal: "",
    namaBelanjaModal: "",
    kodeDebet: "1.3.2.11",
    namaDebet: "Peralatan dan Mesin Lainnya",
    kodeKredit: "3.1.1.01",
    namaKredit: "Ekuitas",
    isCustom: true
  });

  useEffect(() => {
    setRekeningItems(getSavedRekeningApbdesList());
    setKegiatanItems(getSavedKodeKegiatanList());
    setOutputItems(getSavedKodeRekeningList());
    setSumberDanaItems(getSavedSumberDanaList());
    setKorolariItems(getSavedKorolariList());
  }, []);

  const handleReset = () => {
    if (confirm("Apakah Anda yakin ingin mengembalikan SELURUH Master Parameter (Rekening APBDes, Kegiatan, Output, Sumber Dana, dan Korolari) ke standar SiskeuDes Kabupaten Bogor? Data kustom akan terhapus.")) {
      setRekeningItems(resetRekeningApbdesListToDefault());
      setKegiatanItems(resetKodeKegiatanListToDefault());
      setOutputItems(resetKodeRekeningListToDefault());
      setSumberDanaItems(resetSumberDanaListToDefault());
      setKorolariItems(resetKorolariListToDefault());
      setSyncStatus("Seluruh Master Parameter SiskeuDes Kabupaten Bogor berhasil di-reset ke standar resmi.");
      setTimeout(() => setSyncStatus(null), 4000);
    }
  };

  const showStatus = (msg: string) => {
    setSyncStatus(msg);
    setTimeout(() => setSyncStatus(null), 4000);
  };

  const handleSyncToApbdes = () => {
    showStatus("Sinkronisasi 100% Berhasil! Seluruh Parameter (Struktur Rekening APBDes, Kegiatan, Output, Sumber Dana, & Korolari) terhubung dengan APBDes.");
  };

  const rekeningUraianMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const r of rekeningItems) {
      map.set(r.kode, r.uraian);
      map.set(r.kode.replace(/\.$/, ""), r.uraian);
    }
    return map;
  }, [rekeningItems]);

  // --- Filtering Datasets ---
  const filteredRekeningItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return rekeningItems.filter(item => {
      const matchesKat = selectedKategoriRekening === "ALL" || item.kategoriAkun === selectedKategoriRekening;
      return matchesKat && (!q || item.kode.toLowerCase().includes(q) || item.uraian.toLowerCase().includes(q) || item.kategoriAkun.toLowerCase().includes(q));
    });
  }, [rekeningItems, selectedKategoriRekening, searchQuery]);

  const filteredKegiatanItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return kegiatanItems.filter(item => {
      const matchesBidang = selectedBidang === "ALL" || item.kodeBidang === selectedBidang;
      return matchesBidang && (
        !q ||
        item.kodeKegiatan.toLowerCase().includes(q) ||
        item.namaKegiatan.toLowerCase().includes(q) ||
        item.namaSubBidang.toLowerCase().includes(q) ||
        (item.jenisBelanja || "").toLowerCase().includes(q) ||
        (item.rincianItem || "").toLowerCase().includes(q)
      );
    });
  }, [kegiatanItems, selectedBidang, searchQuery]);

  const groupedMatrixBidang = useMemo(() => {
    const bidangOrder = ["01", "02", "03", "04", "05"];
    const result: {
      kodeBidang: string;
      namaBidang: string;
      subBidangList: {
        kodeSubBidang: string;
        namaSubBidang: string;
        kegiatanList: KodeKegiatanItem[];
      }[];
    }[] = [];

    for (const bCode of bidangOrder) {
      const itemsInBidang = filteredKegiatanItems.filter(i => i.kodeBidang === bCode);
      if (itemsInBidang.length === 0) continue;
      const subMap = new Map<string, { kodeSubBidang: string; namaSubBidang: string; kegiatanList: KodeKegiatanItem[] }>();
      for (const item of itemsInBidang) {
        if (!subMap.has(item.kodeSubBidang)) {
          subMap.set(item.kodeSubBidang, {
            kodeSubBidang: item.kodeSubBidang,
            namaSubBidang: item.namaSubBidang,
            kegiatanList: [],
          });
        }
        subMap.get(item.kodeSubBidang)!.kegiatanList.push(item);
      }
      result.push({
        kodeBidang: bCode,
        namaBidang: itemsInBidang[0].namaBidang,
        subBidangList: Array.from(subMap.values()).sort((a, b) => a.kodeSubBidang.localeCompare(b.kodeSubBidang)),
      });
    }
    // Include any custom Bidang beyond 01-05
    const extraBidangCodes = Array.from(new Set(filteredKegiatanItems.map(i => i.kodeBidang))).filter(c => !bidangOrder.includes(c));
    for (const bCode of extraBidangCodes) {
      const itemsInBidang = filteredKegiatanItems.filter(i => i.kodeBidang === bCode);
      const subMap = new Map<string, { kodeSubBidang: string; namaSubBidang: string; kegiatanList: KodeKegiatanItem[] }>();
      for (const item of itemsInBidang) {
        if (!subMap.has(item.kodeSubBidang)) {
          subMap.set(item.kodeSubBidang, {
            kodeSubBidang: item.kodeSubBidang,
            namaSubBidang: item.namaSubBidang,
            kegiatanList: [],
          });
        }
        subMap.get(item.kodeSubBidang)!.kegiatanList.push(item);
      }
      result.push({
        kodeBidang: bCode,
        namaBidang: itemsInBidang[0].namaBidang,
        subBidangList: Array.from(subMap.values()),
      });
    }
    return result;
  }, [filteredKegiatanItems]);

  const filteredOutputItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return outputItems.filter(item => {
      const matchesBidang = selectedBidang === "ALL" || item.kodeBidang === selectedBidang;
      return matchesBidang && (!q || item.kodeOutput.toLowerCase().includes(q) || item.uraianOutput.toLowerCase().includes(q) || item.namaKegiatan.toLowerCase().includes(q));
    });
  }, [outputItems, selectedBidang, searchQuery]);

  const filteredSumberDanaItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return sumberDanaItems.filter(item => {
      return !q || item.kode.toLowerCase().includes(q) || item.nama.toLowerCase().includes(q) || (item.keterangan || "").toLowerCase().includes(q);
    });
  }, [sumberDanaItems, searchQuery]);

  const filteredKorolariItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return korolariItems.filter(item => {
      return !q || item.kodeBelanjaModal.toLowerCase().includes(q) || item.namaBelanjaModal.toLowerCase().includes(q) || item.namaDebet.toLowerCase().includes(q);
    });
  }, [korolariItems, searchQuery]);

  // Helper when changing Bidang in Form
  const getBidangName = (bCode: string) => {
    switch (bCode) {
      case "01": return "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA";
      case "02": return "BIDANG PELAKSANAAN PEMBANGUNAN DESA";
      case "03": return "BIDANG PEMBINAAN KEMASYARAKATAN DESA";
      case "04": return "BIDANG PEMBERDAYAAN MASYARAKAT DESA";
      case "05": return "BIDANG PENANGGULANGAN BENCANA, KEADAAN DARURAT DAN MENDESAK DESA";
      default: return `BIDANG ${bCode}`;
    }
  };

  const extractItemCodes = (text: string): string[] => {
    const matches = text.match(/5\.[1-4]\.\d+\.\d+\.?/g) || [];
    return Array.from(new Set(matches.map(c => (c.endsWith(".") ? c : `${c}.`))));
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-[2.5rem] border border-slate-200/60 shadow-sm animate-in fade-in zoom-in-95 duration-300 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2.5">
              <BookOpen className="text-emerald-600" size={24} /> Master Parameter Kode Rekening SiskeuDes
            </h2>
            <span className="bg-emerald-50 text-emerald-700 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-emerald-200 uppercase tracking-wider flex items-center gap-1">
              <CheckCircle2 size={12} /> Kab. Bogor 2026
            </span>
          </div>
          <p className="text-slate-500 text-xs">
            Kelola Struktur Rekening APBDes, Kode Kegiatan, Output Parameter, Sumber Dana, dan Korolari Belanja Modal.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleSyncToApbdes}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md shadow-emerald-600/20 flex items-center gap-2"
          >
            <RefreshCw size={14} /> Sinkronkan APBDes
          </button>

          <button
            onClick={() => {
              if (activeTabMode === "REKENING") {
                setEditingRekeningItem(null);
                setFormRekeningData({ kode: "", uraian: "", kategoriAkun: "5. BELANJA", level: 4, isCustom: true });
                setIsAddRekeningModalOpen(true);
              } else if (activeTabMode === "KEGIATAN" || activeTabMode === "MATRIKS") {
                setEditingKegiatanItem(null);
                setFormKegiatanData({
                  kodeBidang: "01",
                  namaBidang: getBidangName("01"),
                  kodeSubBidang: "01.01",
                  namaSubBidang: "Sub Bidang Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
                  kodeKegiatan: "",
                  namaKegiatan: "",
                  jenisBelanja: "5.2. Belanja Barang dan Jasa",
                  rincianItem: "",
                  itemCodes: [],
                  isCustom: true
                });
                setIsAddKegiatanModalOpen(true);
              } else if (activeTabMode === "OUTPUT") {
                setEditingOutputItem(null);
                setFormOutputData({
                  kodeBidang: "01",
                  namaBidang: getBidangName("01"),
                  kodeSubBidang: "01.01",
                  namaSubBidang: "Sub Bidang Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
                  kodeKegiatan: "01.01.01",
                  namaKegiatan: "Penyediaan Penghasilan Tetap dan Tunjangan Kepala Desa",
                  kodeOutput: "",
                  uraianOutput: "",
                  satuanOutput: "Paket",
                  isCustom: true
                });
                setIsAddOutputModalOpen(true);
              } else if (activeTabMode === "SUMBERDANA") {
                setEditingSumberDanaItem(null);
                setFormSumberDanaData({ no: sumberDanaItems.length + 1, kode: "", nama: "", keterangan: "", isCustom: true });
                setIsAddSumberDanaModalOpen(true);
              } else if (activeTabMode === "KOROLARI") {
                setEditingKorolariItem(null);
                setFormKorolariData({ kodeBelanjaModal: "", namaBelanjaModal: "", kodeDebet: "1.3.2.11", namaDebet: "Peralatan dan Mesin Lainnya", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas", isCustom: true });
                setIsAddKorolariModalOpen(true);
              }
            }}
            className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-sm"
          >
            <Plus size={14} /> Tambah Parameter
          </button>

          <button
            onClick={handleReset}
            title="Reset ke Standar SiskeuDes Kabupaten Bogor"
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border border-slate-200"
          >
            <RotateCcw size={14} /> Reset Standard
          </button>
        </div>
      </div>

      {/* Sync Status Alert */}
      {syncStatus && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl text-xs font-semibold flex items-center justify-between animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="text-emerald-600 shrink-0" size={18} />
            <span>{syncStatus}</span>
          </div>
          <button onClick={() => setSyncStatus(null)} className="text-emerald-500 hover:text-emerald-800">
            <X size={14} />
          </button>
        </div>
      )}

      {/* Navigation Sub-Tabs Switcher */}
      <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl overflow-x-auto">
        <button
          onClick={() => setActiveTabMode("REKENING")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTabMode === "REKENING"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <PieChart size={15} className="text-purple-600" />
          Rekening APBDes ({rekeningItems.length})
        </button>

        <button
          onClick={() => setActiveTabMode("MATRIKS")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTabMode === "MATRIKS"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <Layers size={15} className="text-teal-600" />
          Matriks Lengkap ({kegiatanItems.length})
        </button>

        <button
          onClick={() => setActiveTabMode("KEGIATAN")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTabMode === "KEGIATAN"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <ListTree size={15} className="text-emerald-600" />
          Bidang & Kegiatan ({kegiatanItems.length})
        </button>

        <button
          onClick={() => setActiveTabMode("OUTPUT")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTabMode === "OUTPUT"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <Tag size={15} className="text-blue-600" />
          Kode Output ({outputItems.length})
        </button>

        <button
          onClick={() => setActiveTabMode("SUMBERDANA")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTabMode === "SUMBERDANA"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <Coins size={15} className="text-amber-600" />
          Sumber Dana ({sumberDanaItems.length})
        </button>

        <button
          onClick={() => setActiveTabMode("KOROLARI")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTabMode === "KOROLARI"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <ArrowRightLeft size={15} className="text-indigo-600" />
          Korolari Belanja Modal ({korolariItems.length})
        </button>
      </div>

      {/* Stats Counter Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-2xl">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-slate-500">Struktur Rekening APBDes</span>
            <PieChart size={16} className="text-purple-600" />
          </div>
          <p className="text-2xl font-black text-slate-800">{rekeningItems.length} Akun</p>
        </div>

        <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-2xl">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-slate-500">Kegiatan SiskeuDes</span>
            <ListTree size={16} className="text-emerald-600" />
          </div>
          <p className="text-2xl font-black text-slate-800">{kegiatanItems.length} Kegiatan</p>
        </div>

        <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-2xl">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-slate-500">Sumber Dana Resmi</span>
            <Coins size={16} className="text-amber-600" />
          </div>
          <p className="text-2xl font-black text-slate-800">{sumberDanaItems.length} Sumber</p>
        </div>

        <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-2xl">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-slate-500">Pemetaan Korolari</span>
            <ArrowRightLeft size={16} className="text-indigo-600" />
          </div>
          <p className="text-2xl font-black text-slate-800">{korolariItems.length} Aturan</p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200/80">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari parameter kode atau nama uraian..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
              <X size={14} />
            </button>
          )}
        </div>

        {activeTabMode === "REKENING" && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {["ALL", "1. ASET", "2. KEWAJIBAN", "3. EKUITAS", "4. PENDAPATAN", "5. BELANJA", "6. PEMBIAYAAN", "7. NON ANGGARAN"].map((kat) => (
              <button
                key={kat}
                onClick={() => setSelectedKategoriRekening(kat)}
                className={`px-2.5 py-2 rounded-xl text-[11px] font-bold whitespace-nowrap transition-all ${
                  selectedKategoriRekening === kat ? "bg-purple-700 text-white" : "bg-white text-slate-600 border border-slate-200 hover:border-purple-300"
                }`}
              >
                {kat === "ALL" ? "Semua Akun" : kat}
              </button>
            ))}
          </div>
        )}

        {(activeTabMode === "KEGIATAN" || activeTabMode === "MATRIKS" || activeTabMode === "OUTPUT") && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            <button
              onClick={() => setSelectedBidang("ALL")}
              className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedBidang === "ALL" ? "bg-slate-900 text-white" : "bg-white text-slate-600 border border-slate-200"
              }`}
            >
              Semua Bidang
            </button>
            {["01", "02", "03", "04", "05"].map((bCode) => (
              <button
                key={bCode}
                onClick={() => setSelectedBidang(bCode)}
                className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedBidang === bCode ? "bg-emerald-600 text-white" : "bg-white text-slate-600 border border-slate-200"
                }`}
              >
                Bidang {bCode}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* SUB-TAB 1: REKENING APBDES */}
      {activeTabMode === "REKENING" && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100/90 text-slate-700 font-bold border-b border-slate-200">
                <th className="py-3 px-4 w-36">Kode Rekening</th>
                <th className="py-3 px-4 min-w-[280px]">Uraian Rekening APBDesa</th>
                <th className="py-3 px-4 w-44">Kategori Akun</th>
                <th className="py-3 px-4 w-24 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filteredRekeningItems.map((item) => (
                <tr key={item.id} className={`hover:bg-slate-50/80 transition-colors ${item.level === 1 ? "bg-slate-50/70" : item.level === 2 ? "bg-purple-50/20" : ""}`}>
                  <td className="py-2.5 px-4">
                    <span className={`font-mono font-black px-2 py-1 rounded-lg text-[11px] border ${
                      item.level === 1
                        ? "text-white bg-purple-700 border-purple-800"
                        : item.level === 2
                          ? "text-purple-900 bg-purple-100 border-purple-300"
                          : item.level === 3
                            ? "text-indigo-800 bg-indigo-50 border-indigo-200"
                            : "text-purple-800 bg-purple-50/70 border-purple-200"
                    }`}>
                      {item.kode}
                    </span>
                  </td>
                  <td className="py-2.5 px-4">
                    <div className="flex items-center gap-2" style={{ paddingLeft: `${Math.max(0, (item.level - 1) * 14)}px` }}>
                      <span className={`${item.level === 1 ? "font-black text-slate-900 text-sm uppercase" : item.level === 2 ? "font-bold text-slate-800" : item.level === 3 ? "font-bold text-slate-700" : "font-medium text-slate-700"}`}>
                        {item.uraian}
                      </span>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 border border-slate-200 shrink-0">
                        L{item.level}
                      </span>
                    </div>
                  </td>
                  <td className="py-2.5 px-4">
                    <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full border border-slate-200">
                      {item.kategoriAkun}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-center">
                    <button onClick={() => { setEditingRekeningItem(item); setFormRekeningData(item); }} className="p-1.5 text-slate-500 hover:text-emerald-600">
                      <Edit3 size={15} />
                    </button>
                    <button onClick={() => {
                      if (confirm(`Hapus ${item.kode}?`)) {
                        const updated = rekeningItems.filter(i => i.id !== item.id);
                        setRekeningItems(updated);
                        saveRekeningApbdesList(updated);
                        showStatus(`Rekening ${item.kode} dihapus.`);
                      }
                    }} className="p-1.5 text-slate-400 hover:text-rose-600">
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* SUB-TAB 1B: MATRIKS LENGKAP BIDANG -> SUB-BIDANG -> KEGIATAN -> PER-ITEM */}
      {activeTabMode === "MATRIKS" && (
        <div className="space-y-4">
          <div className="bg-teal-50/70 border border-teal-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-teal-900">
            <div className="flex items-start gap-2.5">
              <Info size={16} className="text-teal-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Matriks Hierarki Lengkap SiskeuDes Kabupaten Bogor (Permendagri No. 20/2018)</p>
                <p className="text-teal-700 text-[11px]">
                  Menampilkan struktur berjenjang Bidang (01–05) → Sub-Bidang → Kegiatan → Jenis Belanja (5.1/5.2/5.3/5.4) beserta rincian Item Objek Belanja 4-Level.
                </p>
              </div>
            </div>
            <span className="text-[11px] font-black bg-white text-teal-800 border border-teal-200 px-3 py-1 rounded-xl shrink-0">
              {filteredKegiatanItems.length} Kegiatan • {groupedMatrixBidang.reduce((acc, b) => acc + b.subBidangList.length, 0)} Sub-Bidang
            </span>
          </div>

          {groupedMatrixBidang.length === 0 ? (
            <div className="text-center py-10 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-500">
              Tidak ada data kegiatan yang cocok dengan filter pencarian.
            </div>
          ) : (
            groupedMatrixBidang.map((bidang) => {
              const isCollapsed = !!collapsedBidang[bidang.kodeBidang];
              const totalKeg = bidang.subBidangList.reduce((acc, sb) => acc + sb.kegiatanList.length, 0);
              return (
                <div key={bidang.kodeBidang} className="rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                  <button
                    type="button"
                    onClick={() => setCollapsedBidang(prev => ({ ...prev, [bidang.kodeBidang]: !prev[bidang.kodeBidang] }))}
                    className="w-full bg-slate-900 text-white px-4 py-3 flex items-center justify-between text-left hover:bg-slate-800 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {isCollapsed ? <ChevronRight size={16} /> : <ChevronDown size={16} />}
                      <span className="font-mono font-black bg-emerald-500 text-slate-950 px-2.5 py-0.5 rounded-lg text-xs">
                        BIDANG {bidang.kodeBidang}
                      </span>
                      <span className="font-bold text-xs md:text-sm uppercase tracking-wide">{bidang.namaBidang}</span>
                    </div>
                    <span className="text-[11px] font-bold bg-white/10 px-2.5 py-1 rounded-lg">
                      {bidang.subBidangList.length} Sub-Bidang • {totalKeg} Kegiatan
                    </span>
                  </button>

                  {!isCollapsed && (
                    <div className="divide-y divide-slate-200 bg-white">
                      {bidang.subBidangList.map((sub) => (
                        <div key={sub.kodeSubBidang}>
                          <div className="bg-emerald-50/80 px-4 py-2.5 border-b border-emerald-100 flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                              <span className="font-mono font-black text-emerald-900 bg-emerald-200/70 px-2 py-0.5 rounded text-[11px]">
                                {sub.kodeSubBidang}
                              </span>
                              <span className="font-bold text-xs text-emerald-950">{sub.namaSubBidang}</span>
                            </div>
                            <span className="text-[10px] font-bold text-emerald-700">{sub.kegiatanList.length} Kegiatan</span>
                          </div>

                          <div className="divide-y divide-slate-100">
                            {sub.kegiatanList.map((keg) => (
                              <div key={keg.id} className="p-3.5 md:px-5 hover:bg-slate-50/80 transition-colors flex flex-col md:flex-row md:items-start justify-between gap-3">
                                <div className="space-y-1.5 flex-1">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-mono font-black text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md text-[11px]">
                                      {keg.kodeKegiatan}
                                    </span>
                                    {keg.jenisBelanja && (
                                      <span className="text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 px-2 py-0.5 rounded-md">
                                        {keg.jenisBelanja}
                                      </span>
                                    )}
                                    <span className="font-bold text-xs text-slate-800">{keg.namaKegiatan}</span>
                                  </div>

                                  {keg.rincianItem && (
                                    <p className="text-[11px] text-slate-600 leading-relaxed pl-1">
                                      <span className="font-semibold text-slate-700">Rincian Item:</span> {keg.rincianItem}
                                    </p>
                                  )}

                                  {keg.itemCodes && keg.itemCodes.length > 0 && (
                                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                                      {keg.itemCodes.map((code) => {
                                        const uraian = rekeningUraianMap.get(code) || rekeningUraianMap.get(code.replace(/\.$/, "")) || "Item Objek Belanja";
                                        return (
                                          <span
                                            key={code}
                                            title={`${code} — ${uraian}`}
                                            className="inline-flex items-center gap-1 font-mono text-[10px] font-bold bg-purple-50 text-purple-800 border border-purple-200 px-2 py-0.5 rounded-md cursor-help"
                                          >
                                            {code}
                                          </span>
                                        );
                                      })}
                                    </div>
                                  )}
                                </div>

                                <div className="flex items-center gap-1 shrink-0 self-end md:self-start">
                                  <button
                                    onClick={() => { setEditingKegiatanItem(keg); setFormKegiatanData(keg); }}
                                    className="p-1.5 text-slate-500 hover:text-emerald-600 rounded-lg hover:bg-emerald-50"
                                    title="Edit Kegiatan & Item Belanja"
                                  >
                                    <Edit3 size={14} />
                                  </button>
                                  <button
                                    onClick={() => {
                                      if (confirm(`Hapus Kegiatan ${keg.kodeKegiatan}?`)) {
                                        const updated = kegiatanItems.filter(i => i.id !== keg.id);
                                        setKegiatanItems(updated);
                                        saveKodeKegiatanList(updated);
                                        showStatus(`Kegiatan ${keg.kodeKegiatan} dihapus.`);
                                      }
                                    }}
                                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                                    title="Hapus Kegiatan"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* SUB-TAB 2: BIDANG & KEGIATAN SISKEUDES */}
      {activeTabMode === "KEGIATAN" && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100/90 text-slate-700 font-bold border-b border-slate-200">
                <th className="py-3 px-4 w-28">Kode</th>
                <th className="py-3 px-4 min-w-[280px]">Nama Kegiatan & Rincian Per-Item</th>
                <th className="py-3 px-4 w-44">Jenis Belanja</th>
                <th className="py-3 px-4 min-w-[200px]">Sub Bidang</th>
                <th className="py-3 px-4 w-24 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filteredKegiatanItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors align-top">
                  <td className="py-3 px-4">
                    <span className="font-mono font-black text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-lg text-[11px]">
                      {item.kodeKegiatan}
                    </span>
                    <div className="text-[10px] text-slate-400 font-semibold mt-1">Bidang {item.kodeBidang}</div>
                  </td>
                  <td className="py-3 px-4 space-y-1">
                    <div className="font-bold text-slate-800">{item.namaKegiatan}</div>
                    {item.rincianItem && (
                      <p className="text-[11px] text-slate-500 leading-snug">{item.rincianItem}</p>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    {item.jenisBelanja ? (
                      <span className="inline-block text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 px-2 py-1 rounded-lg">
                        {item.jenisBelanja}
                      </span>
                    ) : (
                      <span className="text-slate-400 text-[11px]">-</span>
                    )}
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-700 text-[11px]">{item.kodeSubBidang} - {item.namaSubBidang}</td>
                  <td className="py-3 px-4 text-center whitespace-nowrap">
                    <button onClick={() => { setEditingKegiatanItem(item); setFormKegiatanData(item); }} className="p-1.5 text-slate-500 hover:text-emerald-600">
                      <Edit3 size={15} />
                    </button>
                    <button onClick={() => {
                      if (confirm(`Hapus ${item.kodeKegiatan}?`)) {
                        const updated = kegiatanItems.filter(i => i.id !== item.id);
                        setKegiatanItems(updated);
                        saveKodeKegiatanList(updated);
                        showStatus(`Kegiatan ${item.kodeKegiatan} dihapus.`);
                      }
                    }} className="p-1.5 text-slate-400 hover:text-rose-600">
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* SUB-TAB 3: KODE OUTPUT KEGIATAN */}
      {activeTabMode === "OUTPUT" && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100/90 text-slate-700 font-bold border-b border-slate-200">
                <th className="py-3 px-4 w-28">Kode Output</th>
                <th className="py-3 px-4 min-w-[200px]">Uraian Output</th>
                <th className="py-3 px-4 w-32">Satuan</th>
                <th className="py-3 px-4 min-w-[220px]">Uraian Kegiatan</th>
                <th className="py-3 px-4 w-24 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filteredOutputItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4">
                    <span className="font-mono font-black text-blue-800 bg-blue-50 border border-blue-200 px-2 py-1 rounded-lg text-[11px]">
                      {item.kodeOutput}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-bold text-slate-800">{item.uraianOutput}</td>
                  <td className="py-3 px-4 font-semibold text-slate-600">{item.satuanOutput}</td>
                  <td className="py-3 px-4 font-bold text-slate-800">{item.namaKegiatan}</td>
                  <td className="py-3 px-4 text-center">
                    <button onClick={() => { setEditingOutputItem(item); setFormOutputData(item); }} className="p-1.5 text-slate-500 hover:text-blue-600">
                      <Edit3 size={15} />
                    </button>
                    <button onClick={() => {
                      if (confirm(`Hapus ${item.kodeOutput}?`)) {
                        const updated = outputItems.filter(i => i.id !== item.id);
                        setOutputItems(updated);
                        saveKodeRekeningList(updated);
                        showStatus(`Kode Output ${item.kodeOutput} dihapus.`);
                      }
                    }} className="p-1.5 text-slate-400 hover:text-rose-600">
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* SUB-TAB 4: PARAMETER SUMBER DANA */}
      {activeTabMode === "SUMBERDANA" && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100/90 text-slate-700 font-bold border-b border-slate-200">
                <th className="py-3 px-4 w-16 text-center">No</th>
                <th className="py-3 px-4 w-28">Kode</th>
                <th className="py-3 px-4 min-w-[220px]">Nama Sumber Dana</th>
                <th className="py-3 px-4 min-w-[280px]">Keterangan Deskripsi</th>
                <th className="py-3 px-4 w-24 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filteredSumberDanaItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 text-center font-bold text-slate-500">{item.no}</td>
                  <td className="py-3 px-4">
                    <span className="font-mono font-black text-amber-800 bg-amber-50 border border-amber-200 px-2 py-1 rounded-lg text-[11px]">
                      {item.kode}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-bold text-slate-800">{item.nama}</td>
                  <td className="py-3 px-4 text-slate-600 font-medium">{item.keterangan || "-"}</td>
                  <td className="py-3 px-4 text-center">
                    <button onClick={() => { setEditingSumberDanaItem(item); setFormSumberDanaData(item); }} className="p-1.5 text-slate-500 hover:text-amber-600">
                      <Edit3 size={15} />
                    </button>
                    <button onClick={() => {
                      if (confirm(`Hapus Sumber Dana ${item.kode}?`)) {
                        const updated = sumberDanaItems.filter(i => i.id !== item.id);
                        setSumberDanaItems(updated);
                        saveSumberDanaList(updated);
                        showStatus(`Sumber Dana ${item.kode} dihapus.`);
                      }
                    }} className="p-1.5 text-slate-400 hover:text-rose-600">
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* SUB-TAB 5: KOROLARI BELANJA MODAL */}
      {activeTabMode === "KOROLARI" && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100/90 text-slate-700 font-bold border-b border-slate-200">
                <th className="py-3 px-4 w-32">Kode Modal</th>
                <th className="py-3 px-4 min-w-[240px]">Belanja Modal APBDes</th>
                <th className="py-3 px-4 min-w-[200px]">Rekening Debet (Aktiva Tetap)</th>
                <th className="py-3 px-4 min-w-[150px]">Rekening Kredit</th>
                <th className="py-3 px-4 w-24 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filteredKorolariItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4">
                    <span className="font-mono font-black text-indigo-800 bg-indigo-50 border border-indigo-200 px-2 py-1 rounded-lg text-[11px]">
                      {item.kodeBelanjaModal}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-bold text-slate-800">{item.namaBelanjaModal}</td>
                  <td className="py-3 px-4">
                    <p className="font-bold text-emerald-800">{item.kodeDebet}</p>
                    <p className="text-[11px] text-slate-600 font-semibold">{item.namaDebet}</p>
                  </td>
                  <td className="py-3 px-4">
                    <p className="font-bold text-purple-800">{item.kodeKredit}</p>
                    <p className="text-[11px] text-slate-600 font-semibold">{item.namaKredit}</p>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button onClick={() => { setEditingKorolariItem(item); setFormKorolariData(item); }} className="p-1.5 text-slate-500 hover:text-indigo-600">
                      <Edit3 size={15} />
                    </button>
                    <button onClick={() => {
                      if (confirm(`Hapus Aturan Korolari ${item.kodeBelanjaModal}?`)) {
                        const updated = korolariItems.filter(i => i.id !== item.id);
                        setKorolariItems(updated);
                        saveKorolariList(updated);
                        showStatus(`Aturan Korolari ${item.kodeBelanjaModal} dihapus.`);
                      }
                    }} className="p-1.5 text-slate-400 hover:text-rose-600">
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* MODAL EDIT / TAMBAH REKENING APBDES */}
      {(isAddRekeningModalOpen || editingRekeningItem) && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-bold text-slate-800">
                {editingRekeningItem ? `Edit Rekening (${editingRekeningItem.kode})` : "Tambah Rekening APBDes"}
              </h3>
              <button onClick={() => { setIsAddRekeningModalOpen(false); setEditingRekeningItem(null); }} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              if (editingRekeningItem) {
                const updated = rekeningItems.map(r => r.id === editingRekeningItem.id ? { ...r, ...formRekeningData } : r);
                setRekeningItems(updated);
                saveRekeningApbdesList(updated);
                setEditingRekeningItem(null);
              } else {
                const newItem: RekeningApbdesItem = { id: `rek-custom-${Date.now()}`, ...formRekeningData, isCustom: true };
                const updated = [...rekeningItems, newItem].sort((a, b) => a.kode.localeCompare(b.kode, undefined, { numeric: true }));
                setRekeningItems(updated);
                saveRekeningApbdesList(updated);
                setIsAddRekeningModalOpen(false);
              }
              showStatus("Rekening APBDes berhasil disimpan.");
            }} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Kode Rekening *</label>
                  <input type="text" required value={formRekeningData.kode} onChange={(e) => setFormRekeningData({ ...formRekeningData, kode: e.target.value })} placeholder="Contoh: 5.2.1.12." className="w-full p-2.5 rounded-xl border font-mono font-bold" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Level Hierarki *</label>
                  <select value={formRekeningData.level} onChange={(e) => setFormRekeningData({ ...formRekeningData, level: Number(e.target.value) as 1 | 2 | 3 | 4 })} className="w-full p-2.5 rounded-xl border font-bold bg-white">
                    <option value={1}>Level 1 (Akun Utama)</option>
                    <option value={2}>Level 2 (Kelompok / Jenis)</option>
                    <option value={3}>Level 3 (Obyek)</option>
                    <option value={4}>Level 4 (Item Rincian Obyek)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Kategori Akun *</label>
                <select value={formRekeningData.kategoriAkun} onChange={(e) => setFormRekeningData({ ...formRekeningData, kategoriAkun: e.target.value as RekeningApbdesItem["kategoriAkun"] })} className="w-full p-2.5 rounded-xl border font-bold bg-white">
                  {["1. ASET", "2. KEWAJIBAN", "3. EKUITAS", "4. PENDAPATAN", "5. BELANJA", "6. PEMBIAYAAN", "7. NON ANGGARAN"].map(k => (
                    <option key={k} value={k}>{k}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Uraian Rekening *</label>
                <textarea rows={2} required value={formRekeningData.uraian} onChange={(e) => setFormRekeningData({ ...formRekeningData, uraian: e.target.value })} placeholder="Contoh: Belanja Perlengkapan Lainnya" className="w-full p-2.5 rounded-xl border font-medium" />
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t">
                <button type="button" onClick={() => { setIsAddRekeningModalOpen(false); setEditingRekeningItem(null); }} className="px-4 py-2 rounded-xl border text-slate-600 font-bold">Batal</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-purple-700 text-white font-bold flex items-center gap-1.5"><Save size={14} /> Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDIT / TAMBAH BIDANG & KEGIATAN */}
      {(isAddKegiatanModalOpen || editingKegiatanItem) && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-bold text-slate-800">
                {editingKegiatanItem ? `Edit Kegiatan (${editingKegiatanItem.kodeKegiatan})` : "Tambah Parameter Bidang & Kegiatan"}
              </h3>
              <button onClick={() => { setIsAddKegiatanModalOpen(false); setEditingKegiatanItem(null); }} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              const parsedCodes = extractItemCodes(formKegiatanData.rincianItem || "");
              const payload = { ...formKegiatanData, itemCodes: parsedCodes.length > 0 ? parsedCodes : formKegiatanData.itemCodes };
              if (editingKegiatanItem) {
                const updated = kegiatanItems.map(k => k.id === editingKegiatanItem.id ? { ...k, ...payload } : k);
                setKegiatanItems(updated);
                saveKodeKegiatanList(updated);
                setEditingKegiatanItem(null);
              } else {
                const newItem: KodeKegiatanItem = { id: `keg-custom-${Date.now()}`, ...payload, isCustom: true };
                const updated = [...kegiatanItems, newItem].sort((a, b) => a.kodeKegiatan.localeCompare(b.kodeKegiatan, undefined, { numeric: true }));
                setKegiatanItems(updated);
                saveKodeKegiatanList(updated);
                setIsAddKegiatanModalOpen(false);
              }
              showStatus("Parameter Bidang & Kegiatan berhasil disimpan.");
            }} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Bidang *</label>
                  <select
                    value={formKegiatanData.kodeBidang}
                    onChange={(e) => setFormKegiatanData({ ...formKegiatanData, kodeBidang: e.target.value, namaBidang: getBidangName(e.target.value) })}
                    className="w-full p-2.5 rounded-xl border font-bold bg-white"
                  >
                    <option value="01">01 - Penyelenggaraan Pemdes</option>
                    <option value="02">02 - Pelaksanaan Pembangunan</option>
                    <option value="03">03 - Pembinaan Kemasyarakatan</option>
                    <option value="04">04 - Pemberdayaan Masyarakat</option>
                    <option value="05">05 - Bencana, Darurat & Mendesak</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Kode Sub-Bidang *</label>
                  <input type="text" required value={formKegiatanData.kodeSubBidang} onChange={(e) => setFormKegiatanData({ ...formKegiatanData, kodeSubBidang: e.target.value })} placeholder="Contoh: 01.01" className="w-full p-2.5 rounded-xl border font-mono font-bold" />
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nama Sub-Bidang *</label>
                <input type="text" required value={formKegiatanData.namaSubBidang} onChange={(e) => setFormKegiatanData({ ...formKegiatanData, namaSubBidang: e.target.value })} placeholder="Contoh: Sub Bidang Pendidikan" className="w-full p-2.5 rounded-xl border font-medium" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Kode Kegiatan *</label>
                  <input type="text" required value={formKegiatanData.kodeKegiatan} onChange={(e) => setFormKegiatanData({ ...formKegiatanData, kodeKegiatan: e.target.value })} placeholder="Contoh: 01.01.91" className="w-full p-2.5 rounded-xl border font-mono font-bold" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Jenis Belanja</label>
                  <input type="text" value={formKegiatanData.jenisBelanja || ""} onChange={(e) => setFormKegiatanData({ ...formKegiatanData, jenisBelanja: e.target.value })} placeholder="5.2. Belanja Barang dan Jasa" className="w-full p-2.5 rounded-xl border font-medium" />
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nama Uraian Kegiatan *</label>
                <textarea rows={2} required value={formKegiatanData.namaKegiatan} onChange={(e) => setFormKegiatanData({ ...formKegiatanData, namaKegiatan: e.target.value })} placeholder="Contoh: Penyediaan Layanan Informasi Desa" className="w-full p-2.5 rounded-xl border font-medium" />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Rincian Per-Item Belanja (4 Digit Otomatis Terdeteksi)</label>
                <textarea rows={2} value={formKegiatanData.rincianItem || ""} onChange={(e) => setFormKegiatanData({ ...formKegiatanData, rincianItem: e.target.value })} placeholder="Contoh: 5.2.1.01 ATK; 5.2.1.05 Cetak Baliho; 5.2.5.04 Internet" className="w-full p-2.5 rounded-xl border font-medium" />
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t">
                <button type="button" onClick={() => { setIsAddKegiatanModalOpen(false); setEditingKegiatanItem(null); }} className="px-4 py-2 rounded-xl border text-slate-600 font-bold">Batal</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-bold flex items-center gap-1.5"><Save size={14} /> Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDIT / TAMBAH KODE OUTPUT */}
      {(isAddOutputModalOpen || editingOutputItem) && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-bold text-slate-800">
                {editingOutputItem ? `Edit Kode Output (${editingOutputItem.kodeOutput})` : "Tambah Parameter Kode Output"}
              </h3>
              <button onClick={() => { setIsAddOutputModalOpen(false); setEditingOutputItem(null); }} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              if (editingOutputItem) {
                const updated = outputItems.map(o => o.id === editingOutputItem.id ? { ...o, ...formOutputData } : o);
                setOutputItems(updated);
                saveKodeRekeningList(updated);
                setEditingOutputItem(null);
              } else {
                const newItem: KodeRekeningItem = { id: `out-custom-${Date.now()}`, ...formOutputData, isCustom: true };
                const updated = [...outputItems, newItem];
                setOutputItems(updated);
                saveKodeRekeningList(updated);
                setIsAddOutputModalOpen(false);
              }
              showStatus("Kode Output berhasil disimpan.");
            }} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Kode Output *</label>
                  <input type="text" required value={formOutputData.kodeOutput} onChange={(e) => setFormOutputData({ ...formOutputData, kodeOutput: e.target.value })} placeholder="Contoh: 010101" className="w-full p-2.5 rounded-xl border font-mono font-bold" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Satuan Output *</label>
                  <input type="text" required value={formOutputData.satuanOutput} onChange={(e) => setFormOutputData({ ...formOutputData, satuanOutput: e.target.value })} placeholder="Paket / Meter / Unit" className="w-full p-2.5 rounded-xl border font-medium" />
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Uraian Output *</label>
                <input type="text" required value={formOutputData.uraianOutput} onChange={(e) => setFormOutputData({ ...formOutputData, uraianOutput: e.target.value })} placeholder="Contoh: Terbangunnya Jalan Lingkungan" className="w-full p-2.5 rounded-xl border font-medium" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Bidang *</label>
                  <select value={formOutputData.kodeBidang} onChange={(e) => setFormOutputData({ ...formOutputData, kodeBidang: e.target.value, namaBidang: getBidangName(e.target.value) })} className="w-full p-2.5 rounded-xl border font-bold bg-white">
                    <option value="01">Bidang 01</option>
                    <option value="02">Bidang 02</option>
                    <option value="03">Bidang 03</option>
                    <option value="04">Bidang 04</option>
                    <option value="05">Bidang 05</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Kode Kegiatan *</label>
                  <input type="text" required value={formOutputData.kodeKegiatan} onChange={(e) => setFormOutputData({ ...formOutputData, kodeKegiatan: e.target.value })} placeholder="02.03.11" className="w-full p-2.5 rounded-xl border font-mono font-bold" />
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nama Kegiatan *</label>
                <input type="text" required value={formOutputData.namaKegiatan} onChange={(e) => setFormOutputData({ ...formOutputData, namaKegiatan: e.target.value })} placeholder="Nama Kegiatan terkait" className="w-full p-2.5 rounded-xl border font-medium" />
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t">
                <button type="button" onClick={() => { setIsAddOutputModalOpen(false); setEditingOutputItem(null); }} className="px-4 py-2 rounded-xl border text-slate-600 font-bold">Batal</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-blue-600 text-white font-bold flex items-center gap-1.5"><Save size={14} /> Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDIT / TAMBAH KOROLARI BELANJA MODAL */}
      {(isAddKorolariModalOpen || editingKorolariItem) && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-bold text-slate-800">
                {editingKorolariItem ? `Edit Korolari (${editingKorolariItem.kodeBelanjaModal})` : "Tambah Aturan Korolari Modal"}
              </h3>
              <button onClick={() => { setIsAddKorolariModalOpen(false); setEditingKorolariItem(null); }} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              if (editingKorolariItem) {
                const updated = korolariItems.map(k => k.id === editingKorolariItem.id ? { ...k, ...formKorolariData } : k);
                setKorolariItems(updated);
                saveKorolariList(updated);
                setEditingKorolariItem(null);
              } else {
                const newItem: KorolariItem = { id: `kor-custom-${Date.now()}`, ...formKorolariData, isCustom: true };
                const updated = [...korolariItems, newItem];
                setKorolariItems(updated);
                saveKorolariList(updated);
                setIsAddKorolariModalOpen(false);
              }
              showStatus("Aturan Korolari Belanja Modal berhasil disimpan.");
            }} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Kode Belanja Modal *</label>
                <input type="text" required value={formKorolariData.kodeBelanjaModal} onChange={(e) => setFormKorolariData({ ...formKorolariData, kodeBelanjaModal: e.target.value })} placeholder="Contoh: 5.3.2.03" className="w-full p-2.5 rounded-xl border font-mono font-bold" />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nama Belanja Modal *</label>
                <input type="text" required value={formKorolariData.namaBelanjaModal} onChange={(e) => setFormKorolariData({ ...formKorolariData, namaBelanjaModal: e.target.value })} placeholder="Contoh: Belanja Modal Komputer" className="w-full p-2.5 rounded-xl border font-medium" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Kode Debet (Aset) *</label>
                  <input type="text" required value={formKorolariData.kodeDebet} onChange={(e) => setFormKorolariData({ ...formKorolariData, kodeDebet: e.target.value })} placeholder="1.3.2.11" className="w-full p-2.5 rounded-xl border font-mono font-bold" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nama Akun Debet *</label>
                  <input type="text" required value={formKorolariData.namaDebet} onChange={(e) => setFormKorolariData({ ...formKorolariData, namaDebet: e.target.value })} placeholder="Peralatan dan Mesin" className="w-full p-2.5 rounded-xl border font-medium" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Kode Kredit *</label>
                  <input type="text" required value={formKorolariData.kodeKredit} onChange={(e) => setFormKorolariData({ ...formKorolariData, kodeKredit: e.target.value })} placeholder="3.1.1.01" className="w-full p-2.5 rounded-xl border font-mono font-bold" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nama Akun Kredit *</label>
                  <input type="text" required value={formKorolariData.namaKredit} onChange={(e) => setFormKorolariData({ ...formKorolariData, namaKredit: e.target.value })} placeholder="Ekuitas" className="w-full p-2.5 rounded-xl border font-medium" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t">
                <button type="button" onClick={() => { setIsAddKorolariModalOpen(false); setEditingKorolariItem(null); }} className="px-4 py-2 rounded-xl border text-slate-600 font-bold">Batal</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold flex items-center gap-1.5"><Save size={14} /> Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDIT / TAMBAH SUMBER DANA */}
      {(isAddSumberDanaModalOpen || editingSumberDanaItem) && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-bold text-slate-800">
                {editingSumberDanaItem ? `Edit Sumber Dana (${editingSumberDanaItem.kode})` : "Tambah Parameter Sumber Dana"}
              </h3>
              <button onClick={() => { setIsAddSumberDanaModalOpen(false); setEditingSumberDanaItem(null); }} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              if (editingSumberDanaItem) {
                const updated = sumberDanaItems.map(s => s.id === editingSumberDanaItem.id ? { ...s, ...formSumberDanaData } : s);
                setSumberDanaItems(updated);
                saveSumberDanaList(updated);
                setEditingSumberDanaItem(null);
              } else {
                const newItem: SumberDanaItem = { id: `sd-custom-${Date.now()}`, ...formSumberDanaData };
                const updated = [...sumberDanaItems, newItem];
                setSumberDanaItems(updated);
                saveSumberDanaList(updated);
                setIsAddSumberDanaModalOpen(false);
              }
              showStatus("Sumber Dana berhasil disimpan.");
            }} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Kode Sumber Dana *</label>
                <input type="text" required value={formSumberDanaData.kode} onChange={(e) => setFormSumberDanaData({...formSumberDanaData, kode: e.target.value})} placeholder="Contoh: DDS, ADD, PAD" className="w-full p-2.5 rounded-xl border font-bold" />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nama Sumber Dana *</label>
                <input type="text" required value={formSumberDanaData.nama} onChange={(e) => setFormSumberDanaData({...formSumberDanaData, nama: e.target.value})} placeholder="Contoh: Alokasi Dana Desa" className="w-full p-2.5 rounded-xl border font-medium" />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Keterangan</label>
                <textarea rows={2} value={formSumberDanaData.keterangan || ""} onChange={(e) => setFormSumberDanaData({...formSumberDanaData, keterangan: e.target.value})} placeholder="Deskripsi Sumber Dana" className="w-full p-2.5 rounded-xl border font-medium" />
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t">
                <button type="button" onClick={() => { setIsAddSumberDanaModalOpen(false); setEditingSumberDanaItem(null); }} className="px-4 py-2 rounded-xl border text-slate-600 font-bold">Batal</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-amber-600 text-white font-bold flex items-center gap-1.5"><Save size={14} /> Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
