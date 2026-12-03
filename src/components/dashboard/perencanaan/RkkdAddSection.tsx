"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { SafePrintPortal } from "./SafePrintPortal";
import {
  usePerencanaanReviews,
  RkkdSekdesReviewBanner,
  RkkdRowReviewBadge,
} from "./RkkdSekdesReviewBadge";
import { makeReviewKey } from "@/lib/perencanaanReviewStore";
import { 
  Printer, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Sparkles, 
  CheckCircle2, 
  RefreshCw,
  Search,
  Filter,
  Eye,
  FileText,
  Table,
  Pencil,
  X,
  AlertTriangle,
  AlertCircle
} from "lucide-react";
import {
  getRkkdPagus,
  updateRkkdPagu,
  updateRkkdBelanja,
  loadRkkdSectionItems,
  saveRkkdSectionItems,
  classifyRkkdToSiskeudes,
} from "@/lib/rkkdStore";
import {
  RkkdSiskeudesClassifierFields,
  RkkdSiskeudesMetaBadge,
  createInitialClassification,
  type SiskeudesClassificationState,
} from "./RkkdSiskeudesClassifierFields";

export interface RkkdAddItem {
  id: string;
  bidangNo: string;
  bidangName: string;
  subBidangCode?: string;
  subBidangName: string;
  kodeKegiatan?: string;
  namaKegiatanSiskeudes?: string;
  kodeRekeningBelanja?: string;
  uraianRekeningBelanja?: string;
  kategoriGroup: string; // e.g. "A. Penghasilan Tetap Kepala Desa dan Perangkat Desa"
  namaKegiatan: string;
  volCount: number;
  volMultiplier: number;
  satuanBiaya: number;
  sumberDana: "ADD";
}

const defaultAddList: RkkdAddItem[] = [
  // A. Penghasilan Tetap Kepala Desa dan Perangkat Desa
  { id: "add-1", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.01", kodeRekeningBelanja: "5.1.1.01.", kategoriGroup: "A. PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA - PENGHASILAN TETAP KEPALA DESA DAN PERANGKAT DESA", namaKegiatan: "KEPALA DESA", volCount: 1, volMultiplier: 12, satuanBiaya: 4750000, sumberDana: "ADD" },
  { id: "add-2", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.02", kodeRekeningBelanja: "5.1.2.01.", kategoriGroup: "A. PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA - PENGHASILAN TETAP KEPALA DESA DAN PERANGKAT DESA", namaKegiatan: "SEKRETARIS DESA", volCount: 1, volMultiplier: 12, satuanBiaya: 3750000, sumberDana: "ADD" },
  { id: "add-3", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.02", kodeRekeningBelanja: "5.1.2.01.", kategoriGroup: "A. PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA - PENGHASILAN TETAP KEPALA DESA DAN PERANGKAT DESA", namaKegiatan: "KASI PELAYANAN", volCount: 1, volMultiplier: 12, satuanBiaya: 3000000, sumberDana: "ADD" },
  { id: "add-4", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.02", kodeRekeningBelanja: "5.1.2.01.", kategoriGroup: "A. PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA - PENGHASILAN TETAP KEPALA DESA DAN PERANGKAT DESA", namaKegiatan: "KASI PEMERINTAHAN", volCount: 1, volMultiplier: 12, satuanBiaya: 3000000, sumberDana: "ADD" },
  { id: "add-5", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.02", kodeRekeningBelanja: "5.1.2.01.", kategoriGroup: "A. PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA - PENGHASILAN TETAP KEPALA DESA DAN PERANGKAT DESA", namaKegiatan: "KASI KESEJAHTERAAN", volCount: 1, volMultiplier: 12, satuanBiaya: 3000000, sumberDana: "ADD" },
  { id: "add-6", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.02", kodeRekeningBelanja: "5.1.2.01.", kategoriGroup: "A. PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA - PENGHASILAN TETAP KEPALA DESA DAN PERANGKAT DESA", namaKegiatan: "KAUR PERENCANAAN", volCount: 1, volMultiplier: 12, satuanBiaya: 2850000, sumberDana: "ADD" },
  { id: "add-7", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.02", kodeRekeningBelanja: "5.1.2.01.", kategoriGroup: "A. PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA - PENGHASILAN TETAP KEPALA DESA DAN PERANGKAT DESA", namaKegiatan: "KAUR KEUANGAN", volCount: 1, volMultiplier: 12, satuanBiaya: 2850000, sumberDana: "ADD" },
  { id: "add-8", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.02", kodeRekeningBelanja: "5.1.2.01.", kategoriGroup: "A. PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA - PENGHASILAN TETAP KEPALA DESA DAN PERANGKAT DESA", namaKegiatan: "KAUR TU & UMUM", volCount: 1, volMultiplier: 12, satuanBiaya: 2850000, sumberDana: "ADD" },
  { id: "add-9", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.02", kodeRekeningBelanja: "5.1.2.01.", kategoriGroup: "A. PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA - PENGHASILAN TETAP KEPALA DESA DAN PERANGKAT DESA", namaKegiatan: "KEPALA DUSUN I", volCount: 1, volMultiplier: 12, satuanBiaya: 2025000, sumberDana: "ADD" },
  { id: "add-10", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.02", kodeRekeningBelanja: "5.1.2.01.", kategoriGroup: "A. PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA - PENGHASILAN TETAP KEPALA DESA DAN PERANGKAT DESA", namaKegiatan: "KEPALA DUSUN II", volCount: 1, volMultiplier: 12, satuanBiaya: 2025000, sumberDana: "ADD" },
  { id: "add-11", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.02", kodeRekeningBelanja: "5.1.2.01.", kategoriGroup: "A. PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA - PENGHASILAN TETAP KEPALA DESA DAN PERANGKAT DESA", namaKegiatan: "KEPALA DUSUN III", volCount: 1, volMultiplier: 12, satuanBiaya: 2025000, sumberDana: "ADD" },
  { id: "add-12", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.02", kodeRekeningBelanja: "5.1.2.01.", kategoriGroup: "A. PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA - PENGHASILAN TETAP KEPALA DESA DAN PERANGKAT DESA", namaKegiatan: "KEPALA DUSUN IV", volCount: 1, volMultiplier: 12, satuanBiaya: 2025000, sumberDana: "ADD" },

  // B. Penyediaan Operasional Pemerintah Desa
  { id: "add-13", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.04", kodeRekeningBelanja: "5.2.5.99.", kategoriGroup: "B. PENYEDIAAN OPERASIONAL PEMERINTAH DESA", namaKegiatan: "OPERASIONAL PEMDES", volCount: 1, volMultiplier: 1, satuanBiaya: 500000, sumberDana: "ADD" },

  // B. Penyediaan Jaminan Sosial Bagi Kepala Desa dan Perangkat Desa (2026)
  { id: "add-24", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.03", kodeRekeningBelanja: "5.1.3.01.", kategoriGroup: "B. PENYEDIAAN JAMINAN SOSIAL BAGI KEPALA DESA DAN PERANGKAT DESA", namaKegiatan: "JAMINAN KES. KEPALA DESA", volCount: 1, volMultiplier: 12, satuanBiaya: 206472, sumberDana: "ADD" },
  { id: "add-25", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.03", kodeRekeningBelanja: "5.1.3.02.", kategoriGroup: "B. PENYEDIAAN JAMINAN SOSIAL BAGI KEPALA DESA DAN PERANGKAT DESA", namaKegiatan: "JAMINAN KES. PERANGKAT", volCount: 1, volMultiplier: 12, satuanBiaya: 2271192, sumberDana: "ADD" },

  // C. Penyediaan Tunjangan BPD
  { id: "add-14", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.05", kodeRekeningBelanja: "5.1.4.01.", kategoriGroup: "C. PENYEDIAAN TUNJANGAN BPD", namaKegiatan: "KETUA BPD", volCount: 1, volMultiplier: 12, satuanBiaya: 1050000, sumberDana: "ADD" },
  { id: "add-15", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.05", kodeRekeningBelanja: "5.1.4.01.", kategoriGroup: "C. PENYEDIAAN TUNJANGAN BPD", namaKegiatan: "WAKIL KETUA BPD", volCount: 1, volMultiplier: 12, satuanBiaya: 950000, sumberDana: "ADD" },
  { id: "add-16", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.05", kodeRekeningBelanja: "5.1.4.01.", kategoriGroup: "C. PENYEDIAAN TUNJANGAN BPD", namaKegiatan: "SEKRETARIS BPD", volCount: 1, volMultiplier: 12, satuanBiaya: 900000, sumberDana: "ADD" },
  { id: "add-17", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.05", kodeRekeningBelanja: "5.1.4.01.", kategoriGroup: "C. PENYEDIAAN TUNJANGAN BPD", namaKegiatan: "ANGGOTA BPD", volCount: 6, volMultiplier: 12, satuanBiaya: 800000, sumberDana: "ADD" },

  // D. Penyediaan Operasional BPD
  { id: "add-18", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.06", kodeRekeningBelanja: "5.2.2.07.", kategoriGroup: "D. PENYEDIAAN OPERASIONAL BPD", namaKegiatan: "OPERASIONAL BPD", volCount: 1, volMultiplier: 1, satuanBiaya: 1500000, sumberDana: "ADD" },

  // E. Penyediaan Insentif RT RW
  { id: "add-19", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.07", kodeRekeningBelanja: "5.2.5.08.", kategoriGroup: "E. PENYEDIAAN INSENTIF RT RW", namaKegiatan: "RT", volCount: 32, volMultiplier: 12, satuanBiaya: 600000, sumberDana: "ADD" },
  { id: "add-20", bidangNo: "1", bidangName: "PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA", kodeKegiatan: "01.01.07", kodeRekeningBelanja: "5.2.5.08.", kategoriGroup: "E. PENYEDIAAN INSENTIF RT RW", namaKegiatan: "RW", volCount: 9, volMultiplier: 12, satuanBiaya: 600000, sumberDana: "ADD" },

  // F. Insentif Posyandu (ADD Khusus)
  { id: "add-21", bidangNo: "2", bidangName: "PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "02.02", subBidangName: "KESEHATAN", kodeKegiatan: "02.02.02", kodeRekeningBelanja: "5.2.2.05.", kategoriGroup: "F. INSENTIF POSYANDU (ADD KHUSUS)", namaKegiatan: "OPERASIONAL POSYANDU", volCount: 7, volMultiplier: 1, satuanBiaya: 3000000, sumberDana: "ADD" },

  // H. Insentif Guru Ngaji
  { id: "add-22", bidangNo: "3", bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN", subBidangCode: "03.02", subBidangName: "KEBUDAYAAN DAN KEAGAMAAN", kodeKegiatan: "03.02.90", kodeRekeningBelanja: "5.2.2.05.", kategoriGroup: "H. INSENTIF GURU NGAJI", namaKegiatan: "INSENTIF GURU NGAJI", volCount: 25, volMultiplier: 12, satuanBiaya: 200000, sumberDana: "ADD" },

  // G. Insentif Linmas Desa
  { id: "add-23", bidangNo: "3", bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN", subBidangCode: "03.01", subBidangName: "KETENTRAMAN, KETERTIBAN UMUM DAN PERLINDUNGAN MASYARAKAT", kodeKegiatan: "03.01.90", kodeRekeningBelanja: "5.2.2.05.", kategoriGroup: "G. INTENSIF LINMAS DESA", namaKegiatan: "INTENSIF LINMAS DESA", volCount: 10, volMultiplier: 12, satuanBiaya: 300000, sumberDana: "ADD" }
];

export function RkkdAddSection() {
  const [items, setItems] = useState<RkkdAddItem[]>(defaultAddList);
  const [paguAdd, setPaguAdd] = useState<number>(946131968);
  const [isEditingPagu, setIsEditingPagu] = useState(false);
  const [paguInputVal, setPaguInputVal] = useState<number>(946131968);
  
  const [mounted, setMounted] = useState(false);
  const [viewMode, setViewMode] = useState<"table" | "print-preview">("table");
  const reviews = usePerencanaanReviews();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedBidangFilter, setSelectedBidangFilter] = useState("ALL");

  // Modal State for Add/Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<RkkdAddItem | null>(null);

  // Form State
  const [newKategori, setNewKategori] = useState("A. Penghasilan Tetap Kepala Desa dan Perangkat Desa");
  const [classification, setClassification] = useState<SiskeudesClassificationState>(() =>
    createInitialClassification("Kepala Desa", "ADD")
  );
  const [autoBidangLock, setAutoBidangLock] = useState(true);
  const [newNamaKegiatan, setNewNamaKegiatan] = useState("");
  const [newVolCount, setNewVolCount] = useState<number>(1);
  const [newVolMultiplier, setNewVolMultiplier] = useState<number>(12);
  const [newSatuanBiaya, setNewSatuanBiaya] = useState<number>(0);

  const hydratedSnapRef = useRef<{ items?: string; pagu?: number }>({});

  useEffect(() => {
    setMounted(true);
    let loaded = loadRkkdSectionItems("rkkd_items_add_v1", defaultAddList);
    try {
      const hasSeeded2026 = localStorage.getItem("rkkd_add_2026_excel_seed_v1") === "1";
      const isLegacyOrEmpty =
        loaded.length === 0 ||
        (loaded[0]?.id === "add-1" &&
          loaded[0]?.namaKegiatan === "1. Kepala Desa" &&
          !loaded.some((it) => it.id === "add-24"));
      if (!hasSeeded2026 && isLegacyOrEmpty) {
        loaded = defaultAddList;
        saveRkkdSectionItems("rkkd_items_add_v1", defaultAddList);
        updateRkkdPagu("ADD", 946131968);
        localStorage.setItem("rkkd_add_2026_excel_seed_v1", "1");
      } else if (!hasSeeded2026) {
        localStorage.setItem("rkkd_add_2026_excel_seed_v1", "1");
      }
    } catch {}
    hydratedSnapRef.current.items = JSON.stringify(loaded);
    setItems(loaded);
    const initial = getRkkdPagus().ADD;
    hydratedSnapRef.current.pagu = initial;
    setPaguAdd(initial);
    setPaguInputVal(initial);

    const handlePaguSync = () => {
      const current = getRkkdPagus().ADD;
      hydratedSnapRef.current.pagu = current;
      setPaguAdd((prev) => (prev === current ? prev : current));
    };
    const handleCloudSync = () => {
      let syncedItems = loadRkkdSectionItems("rkkd_items_add_v1", defaultAddList);
      try {
        if (syncedItems.length === 0 && localStorage.getItem("rkkd_add_2026_excel_seed_v1") !== "1") {
          syncedItems = defaultAddList;
          saveRkkdSectionItems("rkkd_items_add_v1", defaultAddList);
          updateRkkdPagu("ADD", 946131968);
          localStorage.setItem("rkkd_add_2026_excel_seed_v1", "1");
        }
      } catch {}
      const syncedPagu = getRkkdPagus().ADD;
      const syncedItemsJson = JSON.stringify(syncedItems);
      hydratedSnapRef.current.items = syncedItemsJson;
      hydratedSnapRef.current.pagu = syncedPagu;
      setItems((prev) => (JSON.stringify(prev) === syncedItemsJson ? prev : syncedItems));
      setPaguAdd((prev) => (prev === syncedPagu ? prev : syncedPagu));
      setPaguInputVal(syncedPagu);
    };
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key === "rkkd_items_add_v1" || e.key === "rkkd_pagu_store_v1") {
        handleCloudSync();
      }
    };
    window.addEventListener("rkkd_pagu_updated", handlePaguSync);
    window.addEventListener("perencanaan-cloud-synced", handleCloudSync);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("rkkd_pagu_updated", handlePaguSync);
      window.removeEventListener("perencanaan-cloud-synced", handleCloudSync);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (hydratedSnapRef.current.pagu === paguAdd) return;
    hydratedSnapRef.current.pagu = paguAdd;
    if (getRkkdPagus().ADD !== paguAdd) {
      updateRkkdPagu("ADD", paguAdd);
    }
  }, [paguAdd, mounted]);

  useEffect(() => {
    if (!mounted) return;
    const nextJson = JSON.stringify(items);
    if (hydratedSnapRef.current.items === nextJson) return;
    hydratedSnapRef.current.items = nextJson;
    saveRkkdSectionItems("rkkd_items_add_v1", items);
    updateRkkdBelanja(
      "ADD",
      items.map((it) => {
        const auto =
          it.kodeKegiatan && it.kodeRekeningBelanja && it.bidangNo && it.subBidangName
            ? null
            : classifyRkkdToSiskeudes(`${it.namaKegiatan} ${it.kategoriGroup}`, "ADD");
        return {
          id: it.id,
          bidangNo: String(it.bidangNo || auto?.bidangNo || "01").padStart(2, "0"),
          bidangName: it.bidangName || auto?.bidangName || "",
          subBidangCode: it.subBidangCode || auto?.subBidangCode,
          subBidangName: it.subBidangName || auto?.subBidangName || "",
          kodeKegiatan: it.kodeKegiatan || auto?.kodeKegiatan,
          namaKegiatanSiskeudes: it.namaKegiatanSiskeudes || auto?.namaKegiatanSiskeudes,
          kodeRekeningBelanja: it.kodeRekeningBelanja || auto?.kodeRekeningBelanja,
          uraianRekeningBelanja: it.uraianRekeningBelanja || auto?.uraianRekeningBelanja,
          kegiatan: it.namaKegiatan,
          lokasi: "Desa Cimanggu I",
          volume: `${it.volCount || 1} ${(it.volMultiplier || 1) === 12 ? "OB" : "Paket"}`,
          waktuPelaksanaan: `${it.volMultiplier || 12} Bulan`,
          anggaran: Math.round((it.volCount || 0) * (it.volMultiplier || 0) * (it.satuanBiaya || 0)),
          sumberDana: "ADD",
        };
      })
    );
  }, [paguAdd, items, mounted]);

  const handleSavePagu = () => {
    if (paguInputVal > 0) {
      setPaguAdd(paguInputVal);
      updateRkkdPagu("ADD", paguInputVal);
    }
    setIsEditingPagu(false);
  };

  const resolveAddSiskeudesBidang = (kat: string) => {
    if (kat.includes("Posyandu")) {
      return {
        bidangNo: "02",
        bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
        subBidangName: "Sub Bidang Kesehatan",
      };
    }
    if (kat.includes("Guru Ngaji")) {
      return {
        bidangNo: "03",
        bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN",
        subBidangName: "Sub Bidang Kebudayaan dan Keagamaan",
      };
    }
    if (kat.includes("Linmas")) {
      return {
        bidangNo: "03",
        bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN",
        subBidangName: "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
      };
    }
    return {
      bidangNo: "01",
      bidangName: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      subBidangName: "Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    };
  };

  const openAddModal = () => {
    setEditingItem(null);
    const initKat = "A. Penghasilan Tetap Kepala Desa dan Perangkat Desa";
    setNewKategori(initKat);
    setClassification(createInitialClassification(initKat, "ADD"));
    setAutoBidangLock(true);
    setNewNamaKegiatan("");
    setNewVolCount(1);
    setNewVolMultiplier(12);
    setNewSatuanBiaya(0);
    setIsModalOpen(true);
  };

  const openEditModal = (item: RkkdAddItem) => {
    setEditingItem(item);
    setNewKategori(item.kategoriGroup);
    const fallback = classifyRkkdToSiskeudes(`${item.namaKegiatan} ${item.kategoriGroup}`, "ADD");
    setClassification({
      bidangNo: String(item.bidangNo || fallback.bidangNo).padStart(2, "0"),
      bidangName: item.bidangName || fallback.bidangName,
      subBidangCode: item.subBidangCode || fallback.subBidangCode,
      subBidangName: item.subBidangName || fallback.subBidangName,
      kodeKegiatan: item.kodeKegiatan || fallback.kodeKegiatan,
      namaKegiatanSiskeudes: item.namaKegiatanSiskeudes || fallback.namaKegiatanSiskeudes,
      kodeRekeningBelanja: item.kodeRekeningBelanja || fallback.kodeRekeningBelanja,
      uraianRekeningBelanja: item.uraianRekeningBelanja || fallback.uraianRekeningBelanja,
    });
    setAutoBidangLock(false);
    setNewNamaKegiatan(item.namaKegiatan);
    setNewVolCount(item.volCount);
    setNewVolMultiplier(item.volMultiplier);
    setNewSatuanBiaya(item.satuanBiaya);
    setIsModalOpen(true);
  };

  const handleKategoriChange = (kat: string) => {
    setNewKategori(kat);
    if (autoBidangLock) {
      setClassification(createInitialClassification(`${newNamaKegiatan} ${kat}`, "ADD"));
    }
  };

  const handleNamaKegiatanChange = (nama: string) => {
    setNewNamaKegiatan(nama);
    if (autoBidangLock && nama.trim().length > 2) {
      setClassification(createInitialClassification(`${nama} ${newKategori}`, "ADD"));
    }
  };

  const handleDeleteItem = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus item RKKD ADD ini?")) {
      setItems(prev => prev.filter(i => i.id !== id));
    }
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNamaKegiatan || !newSatuanBiaya) return;

    const {
      bidangNo,
      bidangName,
      subBidangCode,
      subBidangName,
      kodeKegiatan,
      namaKegiatanSiskeudes,
      kodeRekeningBelanja,
      uraianRekeningBelanja,
    } = classification;

    if (editingItem) {
      setItems(prev => prev.map(item => item.id === editingItem.id ? {
        ...item,
        bidangNo,
        bidangName,
        subBidangCode,
        subBidangName,
        kodeKegiatan,
        namaKegiatanSiskeudes,
        kodeRekeningBelanja,
        uraianRekeningBelanja,
        kategoriGroup: newKategori,
        namaKegiatan: newNamaKegiatan,
        volCount: Number(newVolCount) || 1,
        volMultiplier: Number(newVolMultiplier) || 12,
        satuanBiaya: Number(newSatuanBiaya) || 0
      } : item));
    } else {
      const newItem: RkkdAddItem = {
        id: `add-${Date.now()}`,
        bidangNo,
        bidangName,
        subBidangCode,
        subBidangName,
        kodeKegiatan,
        namaKegiatanSiskeudes,
        kodeRekeningBelanja,
        uraianRekeningBelanja,
        kategoriGroup: newKategori,
        namaKegiatan: newNamaKegiatan,
        volCount: Number(newVolCount) || 1,
        volMultiplier: Number(newVolMultiplier) || 12,
        satuanBiaya: Number(newSatuanBiaya) || 0,
        sumberDana: "ADD"
      };
      setItems(prev => [...prev, newItem]);
    }

    setIsModalOpen(false);
  };

  const { totalAnggaran, sisaPagu, categories } = useMemo(() => {
    const total = items.reduce((acc, curr) => acc + (curr.volCount * curr.volMultiplier * curr.satuanBiaya), 0);
    return {
      totalAnggaran: total,
      sisaPagu: paguAdd - total,
      categories: Array.from(new Set(items.map(i => i.kategoriGroup))),
    };
  }, [items, paguAdd]);

  const formatRupiah = (val: number) => val.toLocaleString("id-ID");

  const filteredItems = useMemo(() => items
    .filter(i => {
      const bNo = String(i.bidangNo || "01").padStart(2, "0");
      if (selectedBidangFilter !== "ALL" && bNo !== selectedBidangFilter) return false;
      if (selectedCategory !== "ALL" && i.kategoriGroup !== selectedCategory) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchName = i.namaKegiatan.toLowerCase().includes(q);
        const matchKat = i.kategoriGroup.toLowerCase().includes(q);
        const matchSub = i.subBidangName.toLowerCase().includes(q);
        if (!matchName && !matchKat && !matchSub) return false;
      }
      return true;
    })
    .sort((a, b) => {
      const bCmp = String(a.bidangNo || "01").padStart(2, "0").localeCompare(String(b.bidangNo || "01").padStart(2, "0"));
      if (bCmp !== 0) return bCmp;
      const subCmp = (a.subBidangCode || a.subBidangName).localeCompare(b.subBidangCode || b.subBidangName);
      if (subCmp !== 0) return subCmp;
      return a.kategoriGroup.localeCompare(b.kategoriGroup);
    }), [items, selectedBidangFilter, selectedCategory, searchQuery]);

  const printBidangGroups = useMemo(() => {
    const bidangMap = new Map<
      string,
      {
        bidangNo: string;
        bidangName: string;
        subBidangList: {
          subBidangName: string;
          categories: {
            kategoriGroup: string;
            items: RkkdAddItem[];
            total: number;
          }[];
          totalRows: number;
        }[];
        totalRows: number;
      }
    >();

    for (const item of items) {
      const bNoClean = String(item.bidangNo || "1").replace(/^0+/, "") || "1";
      const bNameClean = (item.bidangName || "PENYELENGGARAAN PEMERINTAHAN DESA").trim().toUpperCase();
      const bKey = `${bNoClean}::${bNameClean}`;
      if (!bidangMap.has(bKey)) {
        bidangMap.set(bKey, {
          bidangNo: bNoClean,
          bidangName: bNameClean,
          subBidangList: [],
          totalRows: 0,
        });
      }
      const bGroup = bidangMap.get(bKey)!;
      const subNameClean = (item.subBidangName || "-").trim().toUpperCase();
      let subGroup = bGroup.subBidangList.find((s) => s.subBidangName === subNameClean);
      if (!subGroup) {
        subGroup = { subBidangName: subNameClean, categories: [], totalRows: 0 };
        bGroup.subBidangList.push(subGroup);
      }
      const catName = item.kategoriGroup || "KEGIATAN";
      let catGroup = subGroup.categories.find((c) => c.kategoriGroup === catName);
      if (!catGroup) {
        catGroup = { kategoriGroup: catName, items: [], total: 0 };
        subGroup.categories.push(catGroup);
      }
      const rowTotal = (item.volCount || 0) * (item.volMultiplier || 0) * (item.satuanBiaya || 0);
      catGroup.items.push(item);
      catGroup.total += rowTotal;
    }

    const result = Array.from(bidangMap.values()).sort((a, b) =>
      a.bidangNo.localeCompare(b.bidangNo, undefined, { numeric: true })
    );
    for (const bGroup of result) {
      let bRows = 0;
      for (const sGroup of bGroup.subBidangList) {
        let sRows = 0;
        for (const cGroup of sGroup.categories) {
          // 1 header kategori + N baris item + 1 baris "Jumlah Per Jenis Kegiatan"
          sRows += 1 + cGroup.items.length + 1;
        }
        sGroup.totalRows = sRows;
        bRows += sRows;
      }
      bGroup.totalRows = bRows;
    }
    return result;
  }, [items]);

  const renderAddDocument = (isPortal = false) => (
    <div
      id={isPortal ? "rkkd-add-print-portal" : "rkkd-add-print"}
      className="bg-white mx-auto shadow-2xl text-black font-serif relative"
      style={{
        width: "330.2mm",
        minHeight: "215.9mm",
        padding: "12mm 12mm",
        fontFamily: "Cambria, 'Times New Roman', Georgia, serif",
        color: "#000",
        boxSizing: "border-box",
        fontSize: "9.5pt",
        lineHeight: "1.25",
        WebkitPrintColorAdjust: "exact",
        printColorAdjust: "exact",
      }}
    >
      <div className="text-center font-extrabold text-[11pt] mb-2.5 uppercase tracking-wide leading-snug">
        <div>RENCANA KEGIATAN KERJA DESA (RKKD)</div>
        <div>PENGGUNAAN DANA ALOKASI DANA DESA TAHUN ANGGARAN 2026-INDIKATIF</div>
        <div>DESA CIMANGGU I  KECAMATAN CIBUNGBULANG KABUPATEN BOGOR</div>
      </div>

      <table className="w-full border-collapse border-[1.5px] border-black text-[8.5pt] mb-4">
        <thead>
          <tr className="bg-white font-extrabold text-center border-b border-black uppercase">
            <th className="border border-black px-1 py-1.5 w-[28px] align-middle" rowSpan={3}>NO</th>
            <th className="border border-black px-1.5 py-1.5 text-center align-middle" colSpan={7}>
              BIDANG, SUB BIDANG, JENIS KEGIATAN DAN BIAYA
            </th>
            <th className="border border-black px-1.5 py-1.5 text-center align-middle" colSpan={2}>
              SUMBER DANA ADD
            </th>
            <th className="border border-black px-1.5 py-1.5 w-[98px] align-middle" rowSpan={3}>JUMLAH</th>
          </tr>
          <tr className="bg-white font-extrabold text-center border-b border-black uppercase">
            <th className="border border-black px-1.5 py-1 w-[140px] align-middle" rowSpan={2}>BIDANG</th>
            <th className="border border-black px-1.5 py-1 w-[165px] align-middle" rowSpan={2}>SUB BIDANG</th>
            <th className="border border-black px-1.5 py-1 align-middle" rowSpan={2}>JENIS KEGIATAN</th>
            <th className="border border-black px-1 py-1 align-middle" colSpan={4}>BIAYA</th>
            <th className="border border-black px-1.5 py-1 w-[94px] align-middle" rowSpan={2}>TAHAP I (50%)</th>
            <th className="border border-black px-1.5 py-1 w-[94px] align-middle" rowSpan={2}>TAHAP II (50%)</th>
          </tr>
          <tr className="bg-white font-extrabold text-center border-b-2 border-black uppercase text-[8pt]">
            <th className="border border-black px-1 py-0.5 w-[82px]" colSpan={3}>VOLUME</th>
            <th className="border border-black px-1 py-0.5 w-[82px]">SATUAN</th>
          </tr>
        </thead>
        <tbody>
          {printBidangGroups.length === 0 ? (
            <tr>
              <td colSpan={11} className="border border-black px-3 py-6 text-center text-slate-600 italic">
                Belum ada rincian kegiatan RKKD ADD.
              </td>
            </tr>
          ) : (
            printBidangGroups.map((bGroup) =>
              bGroup.subBidangList.map((sGroup, sIdx) =>
                sGroup.categories.map((cGroup, cIdx) => (
                  <React.Fragment key={`${bGroup.bidangNo}-${sGroup.subBidangName}-${cGroup.kategoriGroup}`}>
                    {/* Header Kategori (Kuning seperti Excel) */}
                    <tr className="border-b border-black">
                      {sIdx === 0 && cIdx === 0 && (
                        <>
                          <td
                            className="border border-black px-1 py-1 text-center font-bold align-middle bg-white"
                            rowSpan={bGroup.totalRows}
                          >
                            {bGroup.bidangNo}
                          </td>
                          <td
                            className="border border-black px-1.5 py-1 text-center font-bold uppercase align-middle bg-white"
                            rowSpan={bGroup.totalRows}
                          >
                            {bGroup.bidangName}
                          </td>
                        </>
                      )}
                      {cIdx === 0 && (
                        <td
                          className="border border-black px-1.5 py-1 text-center font-bold uppercase align-middle bg-white"
                          rowSpan={sGroup.totalRows}
                        >
                          {sGroup.subBidangName}
                        </td>
                      )}
                      <td
                        className="border border-black px-2 py-1 font-bold text-black bg-[#ffff00] text-left"
                        colSpan={8}
                      >
                        {cGroup.kategoriGroup}
                      </td>
                    </tr>

                    {/* Baris Item Kegiatan */}
                    {cGroup.items.map((item) => {
                      const itemTotal = (item.volCount || 0) * (item.volMultiplier || 0) * (item.satuanBiaya || 0);
                      const tahap = itemTotal / 2;

                      return (
                        <tr key={item.id} className="border-b border-black">
                          <td className="border border-black px-2 py-0.5 font-normal text-left">
                            {item.namaKegiatan}
                          </td>
                          <td className="border border-black px-1 py-0.5 text-center w-[28px]">
                            {item.volCount}
                          </td>
                          <td className="border border-black px-0.5 py-0.5 text-center w-[16px]">
                            x
                          </td>
                          <td className="border border-black px-1 py-0.5 text-center w-[38px]">
                            {item.volMultiplier}
                          </td>
                          <td className="border border-black px-1.5 py-0.5 text-right tabular-nums">
                            {formatRupiah(item.satuanBiaya)}
                          </td>
                          <td className="border border-black px-1.5 py-0.5 text-right tabular-nums">
                            {formatRupiah(tahap)}
                          </td>
                          <td className="border border-black px-1.5 py-0.5 text-right tabular-nums">
                            {formatRupiah(tahap)}
                          </td>
                          <td className="border border-black px-1.5 py-0.5 text-right font-bold tabular-nums">
                            {formatRupiah(itemTotal)}
                          </td>
                        </tr>
                      );
                    })}

                    {/* Subtotal Per Jenis Kegiatan (Hijau seperti Excel) */}
                    <tr className="border-b border-black font-bold bg-[#92d050]">
                      <td className="border border-black px-2 py-0.5 text-center font-bold" colSpan={5}>
                        Jumlah Per Jenis Kegiatan
                      </td>
                      <td className="border border-black px-1.5 py-0.5 text-right tabular-nums">
                        {formatRupiah(cGroup.total / 2)}
                      </td>
                      <td className="border border-black px-1.5 py-0.5 text-right tabular-nums">
                        {formatRupiah(cGroup.total / 2)}
                      </td>
                      <td className="border border-black px-1.5 py-0.5 text-right font-extrabold tabular-nums">
                        {formatRupiah(cGroup.total)}
                      </td>
                    </tr>
                  </React.Fragment>
                ))
              )
            )
          )}

          <tr className="bg-[#92d050] text-black font-extrabold text-[9.5pt] border-t-2 border-black">
            <td className="border border-black px-2 py-1 text-center uppercase" colSpan={8}>
              TOTAL
            </td>
            <td className="border border-black px-1.5 py-1 text-right tabular-nums">
              {formatRupiah(totalAnggaran / 2)}
            </td>
            <td className="border border-black px-1.5 py-1 text-right tabular-nums">
              {formatRupiah(totalAnggaran / 2)}
            </td>
            <td className="border border-black px-1.5 py-1 text-right tabular-nums">
              {formatRupiah(totalAnggaran)}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* CSS PRINT RULES */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @page {
          size: 330.2mm 215.9mm landscape;
          margin: 6mm 8mm;
        }
        @media screen {
          #rkkd-add-print-mount-root {
            display: none !important;
          }
        }
        @media print {
          body > *:not(.siskeudes-print-portal-mount):not([id*="print-mount-root"]):not(#siskeudes-official-print-document) {
            display: none !important;
          }

          #rkkd-add-print-mount-root {
            display: block !important;
            visibility: visible !important;
          }

          #rkkd-add-print-portal {
            display: block !important;
            visibility: visible !important;
            position: relative !important;
            width: 100% !important;
            max-width: 100% !important;
            min-height: auto !important;
            box-sizing: border-box !important;
            margin: 0 auto !important;
            padding: 0 !important;
            background: #ffffff !important;
            color: #000000 !important;
            box-shadow: none !important;
            font-family: Cambria, "Times New Roman", Times, serif !important;
            font-size: 7.5pt !important;
            line-height: 1.15 !important;
          }

          #rkkd-add-print-portal * {
            visibility: visible !important;
            color: #000000 !important;
            box-sizing: border-box !important;
          }

          #rkkd-add-print-portal table {
            display: table !important;
            width: 100% !important;
            max-width: 100% !important;
            margin-bottom: 0 !important;
            border-collapse: collapse !important;
            table-layout: auto !important;
            page-break-inside: auto !important;
            break-inside: auto !important;
          }

          #rkkd-add-print-portal tr {
            display: table-row !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }

          #rkkd-add-print-portal thead {
            display: table-header-group !important;
          }

          #rkkd-add-print-portal tbody {
            display: table-row-group !important;
          }

          #rkkd-add-print-portal td, #rkkd-add-print-portal th {
            display: table-cell !important;
            border-color: #000000 !important;
            font-size: 7pt !important;
            line-height: 1.12 !important;
            padding: 1.5px 3.5px !important;
            word-break: break-word !important;
          }
        }
      `}} />

      {/* TOP SUMMARY CARDS FOR RKKD ADD */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 no-print">
        {/* PAGU CARD WITH MANUAL EDIT */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-3xl p-5 shadow-xl border border-blue-500/30 relative">
          <div className="flex justify-between items-start mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-100 block">Pagu RKKD ADD 2026</span>
            <button
              onClick={() => {
                setPaguInputVal(paguAdd);
                setIsEditingPagu(true);
              }}
              className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
              title="Edit Pagu Manually"
            >
              <Pencil size={13} />
              <span>Input Pagu</span>
            </button>
          </div>
          
          {isEditingPagu ? (
            <div className="flex items-center gap-2 mt-1">
              <span className="font-bold text-sm">Rp</span>
              <input
                type="number"
                value={paguInputVal || ""}
                onChange={(e) => setPaguInputVal(Number(e.target.value))}
                className="w-full px-3 py-1.5 rounded-xl bg-white text-slate-900 font-mono font-bold text-lg focus:outline-none"
                placeholder="Masukkan nilai pagu"
              />
              <button
                onClick={handleSavePagu}
                className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl text-xs cursor-pointer shadow"
              >
                <Save size={14} />
              </button>
            </div>
          ) : (
            <div className="text-2xl sm:text-3xl font-black font-mono">Rp {formatRupiah(paguAdd)}</div>
          )}
          
          <span className="text-[11px] text-blue-100 mt-2 block">Alokasi Dana Desa Kabupaten (Dapat Diubah)</span>
        </div>

        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-3xl p-5 shadow-xl border border-emerald-500/30">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-100 block mb-1">Total Penggunaan RKKD ADD</span>
          <div className="text-2xl sm:text-3xl font-black font-mono">Rp {formatRupiah(totalAnggaran)}</div>
          <span className="text-[11px] text-emerald-100 mt-2 block">Otomatis Terakumulasi dari Rincian Item</span>
        </div>

        <div className={`rounded-3xl p-5 text-white shadow-xl border ${
          sisaPagu === 0 
            ? "bg-slate-900 border-slate-700" 
            : sisaPagu < 0 
              ? "bg-gradient-to-br from-rose-600 to-red-700 border-rose-500/30" 
              : "bg-gradient-to-br from-amber-600 to-orange-700 border-amber-500/30"
        }`}>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-200 block mb-1">Sisa / Balance Pagu ADD</span>
          <div className="text-2xl sm:text-3xl font-black font-mono">Rp {formatRupiah(sisaPagu)}</div>
          <span className="text-[11px] text-slate-200 mt-2 block font-semibold">
            {sisaPagu === 0 ? "✅ Klop Balance 100%!" : sisaPagu < 0 ? "🚨 Over Budget / Defisit!" : "⚠️ Masih Ada Sisa Anggaran"}
          </span>
        </div>
      </div>

      {/* DYNAMIC BALANCE STATUS ALERT BANNERS */}
      <div className="no-print">
        {sisaPagu < 0 ? (
          <div className="bg-rose-50 border-2 border-rose-300 rounded-2xl p-4 flex items-center justify-between shadow-sm animate-pulse">
            <div className="flex items-center gap-3">
              <AlertTriangle size={24} className="text-rose-600 shrink-0" />
              <div>
                <h4 className="font-extrabold text-rose-900 text-sm">🚨 PERINGATAN KRITIS: Penggunaan Anggaran Melebihi Pagu (Defisit)!</h4>
                <p className="text-xs text-rose-700 font-medium mt-0.5">
                  Total rincian penggunaan (Rp {formatRupiah(totalAnggaran)}) melebihi batas pagu (Rp {formatRupiah(paguAdd)}). Terjadi defisit sebesar <span className="font-mono font-bold text-rose-900">Rp {formatRupiah(Math.abs(sisaPagu))}</span>. Mohon sesuaikan item kegiatan atau perbarui Pagu.
                </p>
              </div>
            </div>
          </div>
        ) : sisaPagu > 0 ? (
          <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <AlertCircle size={24} className="text-amber-600 shrink-0" />
              <div>
                <h4 className="font-extrabold text-amber-900 text-sm">⚠️ PERINGATAN: Penggunaan Anggaran Belum Balance!</h4>
                <p className="text-xs text-amber-800 font-medium mt-0.5">
                  Masih terdapat sisa alokasi pagu anggaran sebesar <span className="font-mono font-bold text-amber-950">Rp {formatRupiah(sisaPagu)}</span> yang belum dimasukkan ke rincian kegiatan RKKD ADD.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <CheckCircle2 size={24} className="text-emerald-600 shrink-0" />
              <div>
                <h4 className="font-extrabold text-emerald-900 text-sm">✅ ANGGARAN RKKD ADD BALANCE 100%!</h4>
                <p className="text-xs text-emerald-800 font-medium mt-0.5">
                  Seluruh alokasi pagu anggaran (Rp {formatRupiah(paguAdd)}) telah terserap secara presisi dan sempurna.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ACTION & CONTROL BAR */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 no-print">
        <div className="flex flex-wrap items-center gap-2">
          <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 border border-slate-200">
            <button
              onClick={() => setViewMode("table")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === "table"
                  ? "bg-white text-slate-900 shadow-sm font-extrabold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Table size={14} className={viewMode === "table" ? "text-blue-600" : ""} />
              <span>Tabel Data Interaktif</span>
            </button>
            <button
              onClick={() => setViewMode("print-preview")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === "print-preview"
                  ? "bg-white text-slate-900 shadow-sm font-extrabold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <FileText size={14} className={viewMode === "print-preview" ? "text-amber-600" : ""} />
              <span>Preview Format Cetak (F4)</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={openAddModal}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition-all cursor-pointer min-h-[40px]"
          >
            <Plus size={16} />
            <span>Tambah Item ADD</span>
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-600/20 transition-all cursor-pointer min-h-[40px]"
          >
            <Printer size={16} />
            <span>Cetak</span>
          </button>
        </div>
      </div>

      <RkkdSekdesReviewBanner sourceKey="ADD" />

      {/* FRONT VIEW: INTERACTIVE DATA TABLE VS PRINT PREVIEW */}
      {viewMode === "table" ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden no-print">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari uraian kegiatan RKKD ADD..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:border-blue-500 bg-white"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Filter size={14} className="text-slate-400" />
              <select
                value={selectedBidangFilter}
                onChange={(e) => setSelectedBidangFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white focus:outline-none focus:border-blue-500"
              >
                <option value="ALL">Semua Bidang</option>
                <option value="01">01. Penyelenggaraan Pemdes</option>
                <option value="02">02. Pelaksanaan Pembangunan</option>
                <option value="03">03. Pembinaan Kemasyarakatan</option>
                <option value="04">04. Pemberdayaan Masyarakat</option>
                <option value="05">05. Bencana / Mendesak</option>
              </select>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white focus:outline-none focus:border-blue-500 max-w-xs"
              >
                <option value="ALL">Semua Kategori ({items.length} Item)</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100/80 text-slate-700 font-extrabold text-xs uppercase tracking-wider border-b border-slate-200">
                  <th className="p-3.5 text-center w-12">No</th>
                  <th className="p-3.5 min-w-[200px]">Sub Bidang / Kategori Group</th>
                  <th className="p-3.5 min-w-[220px]">Jenis Kegiatan / Uraian</th>
                  <th className="p-3.5 text-center min-w-[120px]">Volume & Satuan</th>
                  <th className="p-3.5 text-right min-w-[130px]">Biaya Satuan (Rp)</th>
                  <th className="p-3.5 text-right min-w-[130px]">Tahap I (50%)</th>
                  <th className="p-3.5 text-right min-w-[130px]">Tahap II (50%)</th>
                  <th className="p-3.5 text-right min-w-[150px]">Total Jumlah (Rp)</th>
                  <th className="p-3.5 text-center w-28">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-800">
                {filteredItems.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="p-8 text-center text-slate-400 font-medium">
                      Tidak ada data kegiatan RKKD ADD yang sesuai kriteria pencarian.
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((item, idx) => {
                    const total = item.volCount * item.volMultiplier * item.satuanBiaya;
                    const t50 = total / 2;
                    const rev = reviews[makeReviewKey("ADD", item.id)];
                    const isCorr = rev?.status === "PERLU_KOREKSI" && !rev?.resolvedByPerencanaan;
                    return (
                      <tr key={item.id} className={`transition-colors ${isCorr ? "bg-rose-50/70" : "hover:bg-blue-50/40"}`}>
                        <td className="p-3.5 text-center font-bold text-slate-500">{idx + 1}</td>
                        <td className="p-3.5">
                          <span className="inline-block px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-bold text-[11px] border border-slate-200">
                            {item.kategoriGroup}
                          </span>
                        </td>
                        <td className="p-3.5 font-bold text-slate-900">
                          <div>{item.namaKegiatan}</div>
                          <RkkdSiskeudesMetaBadge
                            bidangNo={item.bidangNo}
                            subBidangName={item.subBidangName}
                            kodeKegiatan={item.kodeKegiatan}
                            kodeRekeningBelanja={item.kodeRekeningBelanja}
                          />
                          <RkkdRowReviewBadge sourceKey="ADD" itemId={item.id} itemTitle={item.namaKegiatan} reviews={reviews} />
                        </td>
                        <td className="p-3.5 text-center font-mono font-semibold">
                          {item.volCount > 1 ? `${item.volCount} x ` : ""}{item.volMultiplier}
                        </td>
                        <td className="p-3.5 text-right font-mono font-medium">{formatRupiah(item.satuanBiaya)}</td>
                        <td className="p-3.5 text-right font-mono text-slate-600">{formatRupiah(t50)}</td>
                        <td className="p-3.5 text-right font-mono text-slate-600">{formatRupiah(t50)}</td>
                        <td className="p-3.5 text-right font-mono font-black text-emerald-600 text-sm">
                          Rp {formatRupiah(total)}
                        </td>
                        <td className="p-3.5 text-center">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={() => openEditModal(item)}
                              className="p-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-600 hover:text-amber-700 border border-amber-200 transition-all cursor-pointer"
                              title="Edit Item RKKD"
                            >
                              <Pencil size={14} />
                            </button>
                            <button
                              onClick={() => handleDeleteItem(item.id)}
                              className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 hover:text-rose-700 border border-rose-200 transition-all cursor-pointer"
                              title="Hapus Item"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
              <tfoot>
                <tr className="bg-slate-900 text-white font-extrabold text-xs">
                  <td colSpan={7} className="p-3.5 text-right uppercase tracking-wider">
                    Total Keseluruhan Penggunaan RKKD ADD:
                  </td>
                  <td className="p-3.5 text-right font-mono text-emerald-400 text-sm font-black">
                    Rp {formatRupiah(totalAnggaran)}
                  </td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-slate-200 p-4 rounded-2xl no-print overflow-x-auto">
          <span className="block text-center text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">
            --- Preview Dokumen Resmi RKKD ADD (Kertas F4 Cambria) ---
          </span>
          {renderAddDocument(false)}
        </div>
      )}

      {/* CREATE & EDIT MODAL FORM */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-lg shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                {editingItem ? (
                  <>
                    <Pencil size={18} className="text-amber-600" />
                    <span>Edit Rincian Kegiatan RKKD ADD</span>
                  </>
                ) : (
                  <>
                    <Plus size={18} className="text-emerald-600" />
                    <span>Tambah Rincian Kegiatan RKKD ADD</span>
                  </>
                )}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveItem} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Pilih Kategori Group RKKD ADD</label>
                <select
                  value={newKategori}
                  onChange={(e) => handleKategoriChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold bg-white focus:outline-none focus:border-blue-500"
                >
                  <option value="A. Penghasilan Tetap Kepala Desa dan Perangkat Desa">A. Penghasilan Tetap Kades & Perangkat</option>
                  <option value="B. Penyediaan Operasional Pemerintah Desa">B. Penyediaan Operasional Pemdes</option>
                  <option value="C. Penyediaan Tunjangan BPD">C. Tunjangan BPD</option>
                  <option value="D. Penyediaan Operasional BPD">D. Operasional BPD</option>
                  <option value="E. Penyediaan Insentif RT RW">E. Insentif RT & RW</option>
                  <option value="F. Insentif Posyandu (ADD Khusus)">F. Insentif Posyandu (ADD Khusus)</option>
                  <option value="H. Insentif Guru Ngaji">H. Insentif Guru Ngaji</option>
                  <option value="G. Insentif Linmas Desa">G. Insentif Linmas Desa</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Nama Kegiatan / Uraian</label>
                <input
                  type="text"
                  required
                  value={newNamaKegiatan}
                  onChange={(e) => handleNamaKegiatanChange(e.target.value)}
                  placeholder="Contoh: Insentif Kader Kesehatan / Staf Tambahan"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-blue-500"
                />
              </div>

              <RkkdSiskeudesClassifierFields
                value={classification}
                onChange={setClassification}
                kegiatanText={newNamaKegiatan || newKategori}
                sumberDana="ADD"
                autoLocked={autoBidangLock}
                onToggleAutoLock={setAutoBidangLock}
                onApplyCorrectedText={setNewNamaKegiatan}
                accentColor="blue"
              />

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Jumlah (Orang/Unit)</label>
                  <input
                    type="number"
                    value={newVolCount}
                    onChange={(e) => setNewVolCount(Number(e.target.value))}
                    placeholder="1"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-center"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Pengali (Bulan/Pkt)</label>
                  <input
                    type="number"
                    value={newVolMultiplier}
                    onChange={(e) => setNewVolMultiplier(Number(e.target.value))}
                    placeholder="12"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-center"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Tarif Satuan (Rp)</label>
                  <input
                    type="number"
                    required
                    value={newSatuanBiaya || ""}
                    onChange={(e) => setNewSatuanBiaya(Number(e.target.value))}
                    placeholder="500000"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>Total Est. Anggaran:</span>
                  <span className="font-mono text-emerald-600 font-black">
                    Rp {formatRupiah(newVolCount * newVolMultiplier * newSatuanBiaya)}
                  </span>
                </div>
                <div className="flex justify-between text-[11px] text-slate-500 font-medium">
                  <span>Tahap I (50%) & Tahap II (50%):</span>
                  <span className="font-mono">
                    Rp {formatRupiah((newVolCount * newVolMultiplier * newSatuanBiaya) / 2)} / Tahap
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-100 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md shadow-blue-600/20"
                >
                  {editingItem ? <Save size={14} /> : <Plus size={14} />}
                  <span>{editingItem ? "Simpan Perubahan" : "Simpan Ke Tabel ADD"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PRINT CONTAINER */}
      <SafePrintPortal portalId="rkkd-add-print-mount-root" enablePageFrame lazyOnPrintOnly>
        {renderAddDocument(true)}
      </SafePrintPortal>
    </div>
  );
}
