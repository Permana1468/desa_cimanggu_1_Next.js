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
  Save,
  Sparkles,
  Search,
  Table,
  FileText,
  Pencil,
  X,
  AlertTriangle,
  CheckCircle2,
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

export interface RkkdBhprdItem {
  id: string;
  no: string | number;
  bidangGroup:
    | "I. PENYELENGGARAAN PEMERINTAHAN DESA"
    | "II. PEMBANGUNAN DESA"
    | "III. PEMBINAAN KEMASYARAKATAN DESA"
    | "IV. PEMBERDAYAAN MASYARAKAT";
  bidangNo?: string;
  bidangName?: string;
  subBidangCode?: string;
  subBidangName?: string;
  kodeKegiatan?: string;
  namaKegiatanSiskeudes?: string;
  kodeRekeningBelanja?: string;
  uraianRekeningBelanja?: string;
  kodeRekening: string;
  uraianKegiatan: string;
  besarnyaBiaya: number;
  tahap1: number;
  tahap2: number;
  tahap3: number;
  keterangan: string;
  sumberDana: "BHPRD";
}

const BIDANG_GROUPS: {
  key: RkkdBhprdItem["bidangGroup"];
  shortLabel: string;
  subtotalLabel: string;
  bidangNo: string;
}[] = [
  {
    key: "I. PENYELENGGARAAN PEMERINTAHAN DESA",
    shortLabel: "PENYELENGGARAAN PEMERINTAHAN DESA",
    subtotalLabel: "I. JUMLAH PENYELENGGARAAN PEMERINTAHAN DESA",
    bidangNo: "01",
  },
  {
    key: "II. PEMBANGUNAN DESA",
    shortLabel: "PEMBANGUNAN DESA",
    subtotalLabel: "II. JUMLAH BIDANG PEMBANGUNAN DESA",
    bidangNo: "02",
  },
  {
    key: "III. PEMBINAAN KEMASYARAKATAN DESA",
    shortLabel: "PEMBINAAN KEMASYARAKATAN DESA",
    subtotalLabel: "III. JUMLAH BIDANG PEMBINAAN KEMASYARAKATAN",
    bidangNo: "03",
  },
  {
    key: "IV. PEMBERDAYAAN MASYARAKAT",
    shortLabel: "PEMBERDAYAAN MASYARAKAT",
    subtotalLabel: "IV. JUMLAH BIDANG PEMBERDAYAAN MASYARAKAT",
    bidangNo: "04",
  },
];

const defaultBhprdList: RkkdBhprdItem[] = [
  // I. PENYELENGGARAAN PEMERINTAHAN DESA (Total = 368.033.289 | T1 = 120.262.073 | T2 = 138.704.143 | T3 = 109.067.073)
  { id: "bh-1", no: 1, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "TUNJANGAN KINERJA KEPALA DESA", besarnyaBiaya: 18000000, tahap1: 6000000, tahap2: 7500000, tahap3: 4500000, keterangan: "per bulan", sumberDana: "BHPRD" },
  { id: "bh-2", no: 2, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "TUNJANGAN HARI RAYA KEPALA DESA", besarnyaBiaya: 7500000, tahap1: 7500000, tahap2: 0, tahap3: 0, keterangan: "PER KEGIATAN", sumberDana: "BHPRD" },
  { id: "bh-3", no: 3, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "TUNJANGAN KINERJA PERANGKAT DESA", besarnyaBiaya: 55200000, tahap1: 18400000, tahap2: 23000000, tahap3: 13800000, keterangan: "per bulan", sumberDana: "BHPRD" },
  { id: "bh-4", no: 4, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "TUNJANGAN HARI RAYA PERANGKAT DESA", besarnyaBiaya: 26000000, tahap1: 26000000, tahap2: 0, tahap3: 0, keterangan: "PER KEGIATAN", sumberDana: "BHPRD" },
  { id: "bh-5", no: "", bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "IURAN BPJS KETENAGA KERJAAN PERANGKAT DESA", besarnyaBiaya: 19169280, tahap1: 6389760, tahap2: 7987200, tahap3: 4792320, keterangan: "per bulan", sumberDana: "BHPRD" },
  { id: "bh-5b", no: "", bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "IURAN BPJS KETENAGA KERJAAN BPD", besarnyaBiaya: 13478400, tahap1: 4492800, tahap2: 5616000, tahap3: 3369600, keterangan: "per bulan", sumberDana: "BHPRD" },
  { id: "bh-6", no: 5, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "ATK", besarnyaBiaya: 19126609, tahap1: 2478513, tahap2: 4956943, tahap3: 11691153, keterangan: "PER KEGIATAN", sumberDana: "BHPRD" },
  { id: "bh-7", no: 6, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "LANGGANAN LISTRIK KANTOR DESA", besarnyaBiaya: 2436000, tahap1: 812000, tahap2: 1015000, tahap3: 609000, keterangan: "per bulan", sumberDana: "BHPRD" },
  { id: "bh-8", no: 7, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "LANGGANAN JARINGAN INTERNET (INDIHOME)", besarnyaBiaya: 5220000, tahap1: 1740000, tahap2: 2175000, tahap3: 1305000, keterangan: "per bulan", sumberDana: "BHPRD" },
  { id: "bh-9", no: 8, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "HONOR KEBERSIHAN KANTOR DESA (2 ORG X 12 BLN)", besarnyaBiaya: 24000000, tahap1: 8000000, tahap2: 10000000, tahap3: 6000000, keterangan: "per bulan", sumberDana: "BHPRD" },
  { id: "bh-10", no: 9, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "HONOR SOPIR SIAGA DESA", besarnyaBiaya: 12000000, tahap1: 4000000, tahap2: 5000000, tahap3: 3000000, keterangan: "per bulan", sumberDana: "BHPRD" },
  { id: "bh-10b", no: 10, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "PAKAIAN DINAS PEMDES", besarnyaBiaya: 7500000, tahap1: 0, tahap2: 0, tahap3: 7500000, keterangan: "PER KEGIATAN", sumberDana: "BHPRD" },
  { id: "bh-10c", no: 11, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "PENGADAAN ALMANAK/KALENDER 2025", besarnyaBiaya: 9000000, tahap1: 0, tahap2: 0, tahap3: 9000000, keterangan: "PER KEGIATAN", sumberDana: "BHPRD" },
  { id: "bh-10d", no: 12, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "HONOR PETUGAS PUSKESOS (2 ORG X 12 X 300.000)", besarnyaBiaya: 7200000, tahap1: 2400000, tahap2: 3000000, tahap3: 1800000, keterangan: "PER BULAN", sumberDana: "BHPRD" },
  { id: "bh-10e", no: "", bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "HONOR PETUGAS FASILITATOR", besarnyaBiaya: 4800000, tahap1: 1600000, tahap2: 2000000, tahap3: 1200000, keterangan: "PER BULAN", sumberDana: "BHPRD" },
  { id: "bh-10f", no: "", bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "HONORARIUM STAFF", besarnyaBiaya: 21000000, tahap1: 7000000, tahap2: 8750000, tahap3: 5250000, keterangan: "PER BULAN", sumberDana: "BHPRD" },
  { id: "bh-11", no: 13, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "PERAWATAN KENDARAAN RODA DUA (3 UNIT)", besarnyaBiaya: 6000000, tahap1: 2000000, tahap2: 2500000, tahap3: 1500000, keterangan: "PER UNIT", sumberDana: "BHPRD" },
  { id: "bh-12", no: 14, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "PERAWATAN KENDARAAN RODA EMPAT (2 UNIT)", besarnyaBiaya: 9000000, tahap1: 3000000, tahap2: 3750000, tahap3: 2250000, keterangan: "PER UNIT", sumberDana: "BHPRD" },
  { id: "bh-13", no: 16, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "RAPAT EVALUASI PERKEMBANGAN DESA (3 KEG.)", besarnyaBiaya: 9000000, tahap1: 3000000, tahap2: 3000000, tahap3: 3000000, keterangan: "PER KEGIATAN", sumberDana: "BHPRD" },
  { id: "bh-13b", no: 17, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "MUSRENBANGDES (1 KEG.)", besarnyaBiaya: 6000000, tahap1: 0, tahap2: 6000000, tahap3: 0, keterangan: "PER KEGIATAN", sumberDana: "BHPRD" },
  { id: "bh-13c", no: "", bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "PENGADAAN SARANA OLAHRAGA (TENIS MEJA)", besarnyaBiaya: 6000000, tahap1: 0, tahap2: 0, tahap3: 6000000, keterangan: "-", sumberDana: "BHPRD" },
  { id: "bh-13m", no: "", bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "PERBAIKAN MEJA RAPAT DAN VATAKA", besarnyaBiaya: 4500000, tahap1: 0, tahap2: 4500000, tahap3: 0, keterangan: "-", sumberDana: "BHPRD" },
  { id: "bh-13n", no: "", bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "PERBAIKAN SOUND SYSTEM", besarnyaBiaya: 3500000, tahap1: 0, tahap2: 3500000, tahap3: 0, keterangan: "-", sumberDana: "BHPRD" },
  { id: "bh-13o", no: 18, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "SERTIFIKASI TANAH KAS DESA (7 POSYANDU)", besarnyaBiaya: 7000000, tahap1: 0, tahap2: 0, tahap3: 7000000, keterangan: "-", sumberDana: "BHPRD" },
  { id: "bh-13d", no: "", bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "THR BPD", besarnyaBiaya: 4500000, tahap1: 4500000, tahap2: 0, tahap3: 0, keterangan: "-", sumberDana: "BHPRD" },
  { id: "bh-13p", no: "", bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "THR PETUGAS (JALENG, BM, ACENG DAN EPUL)", besarnyaBiaya: 4750000, tahap1: 4750000, tahap2: 0, tahap3: 0, keterangan: "-", sumberDana: "BHPRD" },
  { id: "bh-13e", no: 19, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "PENYUSUNAN RKP DESA", besarnyaBiaya: 3500000, tahap1: 0, tahap2: 3500000, tahap3: 0, keterangan: "PER KEGIATAN", sumberDana: "BHPRD" },
  { id: "bh-13f", no: 20, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "PENYUSUNAN APBDESA", besarnyaBiaya: 3500000, tahap1: 0, tahap2: 0, tahap3: 3500000, keterangan: "PER KEGIATAN", sumberDana: "BHPRD" },
  { id: "bh-13g", no: 21, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "RAPAT LAPORAN AKHIR TAHUN DESA (1 KEG.)", besarnyaBiaya: 6000000, tahap1: 6000000, tahap2: 0, tahap3: 0, keterangan: "PER KEGIATAN", sumberDana: "BHPRD" },
  { id: "bh-13h", no: "", bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "PENGADAAN TABLET, KAMERA, DRON DAN ALAT SCAN DESA", besarnyaBiaya: 25800000, tahap1: 0, tahap2: 25800000, tahap3: 0, keterangan: "-", sumberDana: "BHPRD" },
  { id: "bh-13i", no: 22, bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "PENGADAAN PRINTER", besarnyaBiaya: 12000000, tahap1: 0, tahap2: 0, tahap3: 12000000, keterangan: "-", sumberDana: "BHPRD" },
  { id: "bh-13j", no: "", bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "PENDATAAN POTENSI PAJAK", besarnyaBiaya: 3000000, tahap1: 0, tahap2: 3000000, tahap3: 0, keterangan: "-", sumberDana: "BHPRD" },
  { id: "bh-13k", no: "", bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "PAJAK KENDARAAN BERMOTOR", besarnyaBiaya: 2154000, tahap1: 0, tahap2: 2154000, tahap3: 0, keterangan: "-", sumberDana: "BHPRD" },
  { id: "bh-13l", no: "", bidangGroup: "I. PENYELENGGARAAN PEMERINTAHAN DESA", kodeRekening: "", uraianKegiatan: "PAJAK BUMI DAN BANGUNAN", besarnyaBiaya: 199000, tahap1: 199000, tahap2: 0, tahap3: 0, keterangan: "-", sumberDana: "BHPRD" },

  // II. PEMBANGUNAN DESA (Total = 34.400.000 | T1 = 0 | T2 = 34.400.000 | T3 = 0)
  { id: "bh-21", no: 3, bidangGroup: "II. PEMBANGUNAN DESA", kodeRekening: "", uraianKegiatan: "PENGADAAN ALAT TENSI DARAH (7 POSYANDU)", besarnyaBiaya: 7000000, tahap1: 0, tahap2: 7000000, tahap3: 0, keterangan: "per bulan/lembaga", sumberDana: "BHPRD" },
  { id: "bh-21b", no: "", bidangGroup: "II. PEMBANGUNAN DESA", kodeRekening: "", uraianKegiatan: "PENGADAAN ALAT CEK GULA DARAH (7 POSYANDU)", besarnyaBiaya: 7000000, tahap1: 0, tahap2: 7000000, tahap3: 0, keterangan: "-", sumberDana: "BHPRD" },
  { id: "bh-21c", no: "", bidangGroup: "II. PEMBANGUNAN DESA", kodeRekening: "", uraianKegiatan: "TIMBANGAN BAYI DIGITAL (7 POSYANDU)", besarnyaBiaya: 8400000, tahap1: 0, tahap2: 8400000, tahap3: 0, keterangan: "-", sumberDana: "BHPRD" },
  { id: "bh-21d", no: "", bidangGroup: "II. PEMBANGUNAN DESA", kodeRekening: "", uraianKegiatan: "TIMBANGAN BB DEWASA (7 POSYANDU)", besarnyaBiaya: 10500000, tahap1: 0, tahap2: 10500000, tahap3: 0, keterangan: "-", sumberDana: "BHPRD" },
  { id: "bh-21e", no: "", bidangGroup: "II. PEMBANGUNAN DESA", kodeRekening: "", uraianKegiatan: "ALAT UNTUK BIDES (TERMOGUN, TENSI MANUAL, DEKTSI JANTUNG)", besarnyaBiaya: 1500000, tahap1: 0, tahap2: 1500000, tahap3: 0, keterangan: "-", sumberDana: "BHPRD" },

  // III. PEMBINAAN KEMASYARAKATAN DESA (Total = 168.035.000 | T1 = 24.855.000 | T2 = 117.130.000 | T3 = 26.050.000)
  { id: "bh-14", no: 1, bidangGroup: "III. PEMBINAAN KEMASYARAKATAN DESA", kodeRekening: "", uraianKegiatan: "PENGAJIAN RUTIN KAUM IBU (11 BULAN)", besarnyaBiaya: 19250000, tahap1: 3500000, tahap2: 12250000, tahap3: 3500000, keterangan: "per kegiatan", sumberDana: "BHPRD" },
  { id: "bh-15", no: 2, bidangGroup: "III. PEMBINAAN KEMASYARAKATAN DESA", kodeRekening: "", uraianKegiatan: "PENGAJIAN RUTIN KAUM BAPAK (11 BULAN)", besarnyaBiaya: 13145000, tahap1: 1195000, tahap2: 9560000, tahap3: 2390000, keterangan: "per kegiatan", sumberDana: "BHPRD" },
  { id: "bh-16", no: 3, bidangGroup: "III. PEMBINAAN KEMASYARAKATAN DESA", kodeRekening: "", uraianKegiatan: "PHBI/MAULID NABI", besarnyaBiaya: 25000000, tahap1: 0, tahap2: 25000000, tahap3: 0, keterangan: "per kegiatan", sumberDana: "BHPRD" },
  { id: "bh-17", no: 5, bidangGroup: "III. PEMBINAAN KEMASYARAKATAN DESA", kodeRekening: "", uraianKegiatan: "PHBN/HUT RI", besarnyaBiaya: 25000000, tahap1: 0, tahap2: 25000000, tahap3: 0, keterangan: "per kegiatan", sumberDana: "BHPRD" },
  { id: "bh-17b", no: "", bidangGroup: "III. PEMBINAAN KEMASYARAKATAN DESA", kodeRekening: "", uraianKegiatan: "PHJB/HUT BOGOR", besarnyaBiaya: 5000000, tahap1: 0, tahap2: 5000000, tahap3: 0, keterangan: "per kegiatan", sumberDana: "BHPRD" },
  { id: "bh-18", no: 7, bidangGroup: "III. PEMBINAAN KEMASYARAKATAN DESA", kodeRekening: "", uraianKegiatan: "KARANG TARUNA", besarnyaBiaya: 3000000, tahap1: 750000, tahap2: 1500000, tahap3: 750000, keterangan: "per bulan/lembaga", sumberDana: "BHPRD" },
  { id: "bh-19", no: 8, bidangGroup: "III. PEMBINAAN KEMASYARAKATAN DESA", kodeRekening: "", uraianKegiatan: "LPM", besarnyaBiaya: 30600000, tahap1: 7650000, tahap2: 15300000, tahap3: 7650000, keterangan: "per bulan/lembaga", sumberDana: "BHPRD" },
  { id: "bh-20", no: 9, bidangGroup: "III. PEMBINAAN KEMASYARAKATAN DESA", kodeRekening: "", uraianKegiatan: "INSENTIF PKK", besarnyaBiaya: 47040000, tahap1: 11760000, tahap2: 23520000, tahap3: 11760000, keterangan: "per bulan/lembaga", sumberDana: "BHPRD" },

  // IV. PEMBERDAYAAN MASYARAKAT (Total = 10.000.000 | T1 = 0 | T2 = 0 | T3 = 10.000.000)
  { id: "bh-22", no: "", bidangGroup: "IV. PEMBERDAYAAN MASYARAKAT", kodeRekening: "", uraianKegiatan: "PELATIHAN KEPALA DESA", besarnyaBiaya: 10000000, tahap1: 0, tahap2: 0, tahap3: 10000000, keterangan: "per kegiatan", sumberDana: "BHPRD" },
];

const formatNum = (val: number) => {
  const n = Math.round(val || 0);
  if (n === 0) return "-";
  return n < 0 ? `(${Math.abs(n).toLocaleString("en-US")})` : n.toLocaleString("en-US");
};

export function RkkdBhprdSection() {
  const [items, setItems] = useState<RkkdBhprdItem[]>(defaultBhprdList);
  const [paguBhprd, setPaguBhprd] = useState<number>(580468289);
  const [isEditingPagu, setIsEditingPagu] = useState(false);
  const [paguInputVal, setPaguInputVal] = useState<number>(580468289);

  const [mounted, setMounted] = useState(false);
  const [viewMode, setViewMode] = useState<"table" | "print-preview">("table");
  const reviews = usePerencanaanReviews();
  const [searchQuery, setSearchQuery] = useState("");

  // Modal & Form State (Tahap I, II, III manual sepenuhnya!)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<RkkdBhprdItem | null>(null);
  const [newBidangGroup, setNewBidangGroup] = useState<RkkdBhprdItem["bidangGroup"]>(
    "I. PENYELENGGARAAN PEMERINTAHAN DESA"
  );
  const [classification, setClassification] = useState<SiskeudesClassificationState>(() =>
    createInitialClassification("Operasional Pemdes", "PBH")
  );
  const [autoBidangLock, setAutoBidangLock] = useState(true);
  const [newKodeRekening, setNewKodeRekening] = useState("");
  const [newUraianKegiatan, setNewUraianKegiatan] = useState("");
  const [newBesarnyaBiaya, setNewBesarnyaBiaya] = useState<number>(0);
  const [newTahap1, setNewTahap1] = useState<number>(0);
  const [newTahap2, setNewTahap2] = useState<number>(0);
  const [newTahap3, setNewTahap3] = useState<number>(0);
  const [newKeterangan, setNewKeterangan] = useState("per kegiatan");

  const skipPersistRef = useRef(true);

  const normalizeBhprdLegacyItems = (rawItems: RkkdBhprdItem[]) => {
    try {
      if (!localStorage.getItem("rkkd_bhprd_clear_legacy_rek_v1")) {
        const legacyPlaceholders = new Set([
          "1", "2", "3", "4", "5", "7", "8", "9", "10", "12", "13", "14", "15", "16", "BARU", "4BPD",
        ]);
        const cleaned = rawItems.map((it) =>
          it.id.startsWith("bh-") && legacyPlaceholders.has((it.kodeRekening || "").trim())
            ? { ...it, kodeRekening: "" }
            : it
        );
        localStorage.setItem("rkkd_bhprd_clear_legacy_rek_v1", "1");
        return cleaned;
      }
    } catch {}
    return rawItems;
  };

  const hydratedSnapRef = useRef<{ items?: string; pagu?: number }>({});

  useEffect(() => {
    setMounted(true);
    let loaded = normalizeBhprdLegacyItems(
      loadRkkdSectionItems("rkkd_items_bhprd_v2", defaultBhprdList)
    );
    try {
      const hasSeeded2026 = localStorage.getItem("rkkd_bhprd_2026_excel_seed_v2") === "1";
      const has2026Items = loaded.some((it) => it.id === "bh-13m" || it.id === "bh-21b");
      if (!hasSeeded2026 && !has2026Items) {
        loaded = defaultBhprdList;
        saveRkkdSectionItems("rkkd_items_bhprd_v2", defaultBhprdList);
        updateRkkdPagu("PBH", 580468289);
        localStorage.setItem("rkkd_bhprd_2026_excel_seed_v2", "1");
      } else if (!hasSeeded2026) {
        localStorage.setItem("rkkd_bhprd_2026_excel_seed_v2", "1");
      }
    } catch {}
    hydratedSnapRef.current.items = JSON.stringify(loaded);
    setItems(loaded);
    const initial = getRkkdPagus().PBH;
    hydratedSnapRef.current.pagu = initial;
    setPaguBhprd(initial);
    setPaguInputVal(initial);

    const handlePaguSync = () => {
      const current = getRkkdPagus().PBH;
      hydratedSnapRef.current.pagu = current;
      setPaguBhprd((prev) => (prev === current ? prev : current));
    };
    const handleCloudSync = () => {
      let syncedItems = normalizeBhprdLegacyItems(
        loadRkkdSectionItems("rkkd_items_bhprd_v2", defaultBhprdList)
      );
      try {
        const hasSeeded2026 = localStorage.getItem("rkkd_bhprd_2026_excel_seed_v2") === "1";
        const has2026Items = syncedItems.some((it) => it.id === "bh-13m" || it.id === "bh-21b");
        if (!hasSeeded2026 && !has2026Items) {
          syncedItems = defaultBhprdList;
          saveRkkdSectionItems("rkkd_items_bhprd_v2", defaultBhprdList);
          updateRkkdPagu("PBH", 580468289);
          localStorage.setItem("rkkd_bhprd_2026_excel_seed_v2", "1");
        }
      } catch {}
      const syncedPagu = getRkkdPagus().PBH;
      const nextJson = JSON.stringify(syncedItems);
      hydratedSnapRef.current.items = nextJson;
      hydratedSnapRef.current.pagu = syncedPagu;
      setItems((prev) => (JSON.stringify(prev) === nextJson ? prev : syncedItems));
      setPaguBhprd((prev) => (prev === syncedPagu ? prev : syncedPagu));
      setPaguInputVal(syncedPagu);
    };
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key === "rkkd_items_bhprd_v2" || e.key === "rkkd_pagu_store_v1") {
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
    if (hydratedSnapRef.current.pagu === paguBhprd) return;
    hydratedSnapRef.current.pagu = paguBhprd;
    if (getRkkdPagus().PBH !== paguBhprd) {
      updateRkkdPagu("PBH", paguBhprd);
    }
  }, [paguBhprd, mounted]);

  useEffect(() => {
    if (!mounted) return;
    const nextJson = JSON.stringify(items);
    if (hydratedSnapRef.current.items === nextJson) return;
    hydratedSnapRef.current.items = nextJson;
    saveRkkdSectionItems("rkkd_items_bhprd_v2", items);
    updateRkkdBelanja(
      "PBH",
      items.map((it) => {
        const autoCls =
          it.kodeKegiatan && it.kodeRekeningBelanja && it.bidangNo && it.subBidangName
            ? null
            : classifyRkkdToSiskeudes(it.uraianKegiatan, "PBH");
        return {
          id: it.id,
          bidangNo: String(it.bidangNo || autoCls?.bidangNo || "01").padStart(2, "0"),
          bidangName: it.bidangName || autoCls?.bidangName || "",
          subBidangCode: it.subBidangCode || autoCls?.subBidangCode,
          subBidangName: it.subBidangName || autoCls?.subBidangName || "",
          kodeKegiatan: it.kodeKegiatan || autoCls?.kodeKegiatan,
          namaKegiatanSiskeudes: it.namaKegiatanSiskeudes || autoCls?.namaKegiatanSiskeudes,
          kodeRekeningBelanja: it.kodeRekeningBelanja || autoCls?.kodeRekeningBelanja,
          uraianRekeningBelanja: it.uraianRekeningBelanja || autoCls?.uraianRekeningBelanja,
          kegiatan: it.uraianKegiatan,
          lokasi: "Desa Cimanggu I",
          volume: it.keterangan?.toLowerCase().includes("bulan") ? "1 OB" : "1 Paket",
          anggaran: Math.round(it.besarnyaBiaya || 0),
          sumberDana: "PBH",
        };
      })
    );
  }, [items, mounted]);

  const handleSavePagu = () => {
    if (paguInputVal > 0) {
      setPaguBhprd(paguInputVal);
      updateRkkdPagu("PBH", paguInputVal);
    }
    setIsEditingPagu(false);
  };

  const bidangNoToBhprdGroup = (bNo: string): RkkdBhprdItem["bidangGroup"] => {
    if (bNo === "02") return "II. PEMBANGUNAN DESA";
    if (bNo === "03") return "III. PEMBINAAN KEMASYARAKATAN DESA";
    if (bNo === "04") return "IV. PEMBERDAYAAN MASYARAKAT";
    return "I. PENYELENGGARAAN PEMERINTAHAN DESA";
  };

  const openAddModal = () => {
    setEditingItem(null);
    setNewBidangGroup("I. PENYELENGGARAAN PEMERINTAHAN DESA");
    setClassification(createInitialClassification("Operasional Pemdes", "PBH"));
    setAutoBidangLock(true);
    setNewKodeRekening("");
    setNewUraianKegiatan("");
    setNewBesarnyaBiaya(0);
    setNewTahap1(0);
    setNewTahap2(0);
    setNewTahap3(0);
    setNewKeterangan("per kegiatan");
    setIsModalOpen(true);
  };

  const openEditModal = (item: RkkdBhprdItem) => {
    const auto = classifyRkkdToSiskeudes(item.uraianKegiatan, "PBH");
    setEditingItem(item);
    setNewBidangGroup(item.bidangGroup);
    setClassification({
      bidangNo: String(item.bidangNo || auto.bidangNo).padStart(2, "0"),
      bidangName: item.bidangName || auto.bidangName,
      subBidangCode: item.subBidangCode || auto.subBidangCode,
      subBidangName: item.subBidangName || auto.subBidangName,
      kodeKegiatan: item.kodeKegiatan || auto.kodeKegiatan,
      namaKegiatanSiskeudes: item.namaKegiatanSiskeudes || auto.namaKegiatanSiskeudes,
      kodeRekeningBelanja: item.kodeRekeningBelanja || auto.kodeRekeningBelanja,
      uraianRekeningBelanja: item.uraianRekeningBelanja || auto.uraianRekeningBelanja,
    });
    setAutoBidangLock(false);
    setNewKodeRekening(item.kodeRekening || "");
    setNewUraianKegiatan(item.uraianKegiatan);
    setNewBesarnyaBiaya(item.besarnyaBiaya);
    setNewTahap1(item.tahap1 || 0);
    setNewTahap2(item.tahap2 || 0);
    setNewTahap3(item.tahap3 || 0);
    setNewKeterangan(item.keterangan || "");
    setIsModalOpen(true);
  };

  const handleUraianChange = (val: string) => {
    setNewUraianKegiatan(val);
    if (autoBidangLock && val.trim().length > 2) {
      const nextCls = createInitialClassification(val, "PBH");
      setClassification(nextCls);
      setNewBidangGroup(bidangNoToBhprdGroup(nextCls.bidangNo));
    }
  };

  const handleClassificationChange = (nextCls: SiskeudesClassificationState) => {
    setClassification(nextCls);
    setNewBidangGroup(bidangNoToBhprdGroup(nextCls.bidangNo));
  };

  const handleDeleteItem = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus item RKKD BHPRD ini?")) {
      setItems((prev) => prev.filter((i) => i.id !== id));
    }
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUraianKegiatan.trim()) return;

    const cleanBiaya = Math.max(0, Math.round(Number(newBesarnyaBiaya) || 0));
    const t1 = Math.max(0, Math.round(Number(newTahap1) || 0));
    const t2 = Math.max(0, Math.round(Number(newTahap2) || 0));
    const t3 = Math.max(0, Math.round(Number(newTahap3) || 0));

    const resolvedGroup = newBidangGroup || bidangNoToBhprdGroup(classification.bidangNo);

    if (editingItem) {
      setItems((prev) =>
        prev.map((i) =>
          i.id === editingItem.id
            ? {
                ...i,
                bidangGroup: resolvedGroup,
                bidangNo: classification.bidangNo,
                bidangName: classification.bidangName,
                subBidangCode: classification.subBidangCode,
                subBidangName: classification.subBidangName,
                kodeKegiatan: classification.kodeKegiatan,
                namaKegiatanSiskeudes: classification.namaKegiatanSiskeudes,
                kodeRekeningBelanja: classification.kodeRekeningBelanja,
                uraianRekeningBelanja: classification.uraianRekeningBelanja,
                kodeRekening: newKodeRekening.trim(),
                uraianKegiatan: newUraianKegiatan.trim(),
                besarnyaBiaya: cleanBiaya,
                tahap1: t1,
                tahap2: t2,
                tahap3: t3,
                keterangan: newKeterangan.trim(),
              }
            : i
        )
      );
    } else {
      const newItem: RkkdBhprdItem = {
        id: `bh-${Date.now()}`,
        no: items.length + 1,
        bidangGroup: resolvedGroup,
        bidangNo: classification.bidangNo,
        bidangName: classification.bidangName,
        subBidangCode: classification.subBidangCode,
        subBidangName: classification.subBidangName,
        kodeKegiatan: classification.kodeKegiatan,
        namaKegiatanSiskeudes: classification.namaKegiatanSiskeudes,
        kodeRekeningBelanja: classification.kodeRekeningBelanja,
        uraianRekeningBelanja: classification.uraianRekeningBelanja,
        kodeRekening: newKodeRekening.trim(),
        uraianKegiatan: newUraianKegiatan.trim(),
        besarnyaBiaya: cleanBiaya,
        tahap1: t1,
        tahap2: t2,
        tahap3: t3,
        keterangan: newKeterangan.trim(),
        sumberDana: "BHPRD",
      };
      setItems((prev) => [...prev, newItem]);
    }
    setIsModalOpen(false);
  };

  const totals = useMemo(() => {
    const totalAnggaran = items.reduce((a, c) => a + (c.besarnyaBiaya || 0), 0);
    const totalT1 = items.reduce((a, c) => a + (c.tahap1 || 0), 0);
    const totalT2 = items.reduce((a, c) => a + (c.tahap2 || 0), 0);
    const totalT3 = items.reduce((a, c) => a + (c.tahap3 || 0), 0);
    const paguT1 = Math.ceil(paguBhprd * 0.25);
    const paguT3 = Math.ceil(paguBhprd * 0.25);
    const paguT2 = paguBhprd - paguT1 - paguT3;
    return {
      totalAnggaran,
      totalT1,
      totalT2,
      totalT3,
      paguT1,
      paguT2,
      paguT3,
      sisaPagu: paguBhprd - totalAnggaran,
      diffT1: paguT1 - totalT1,
      diffT2: paguT2 - totalT2,
      diffT3: paguT3 - totalT3,
    };
  }, [items, paguBhprd]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items
      .map((it) => {
        if (it.bidangNo && it.subBidangName && it.kodeKegiatan) return it;
        const auto = classifyRkkdToSiskeudes(it.uraianKegiatan, "PBH");
        return {
          ...it,
          bidangNo: it.bidangNo || auto.bidangNo,
          bidangName: it.bidangName || auto.bidangName,
          subBidangCode: it.subBidangCode || auto.subBidangCode,
          subBidangName: it.subBidangName || auto.subBidangName,
          kodeKegiatan: it.kodeKegiatan || auto.kodeKegiatan,
          kodeRekeningBelanja: it.kodeRekeningBelanja || auto.kodeRekeningBelanja,
        };
      })
      .filter(
        (i) =>
          !q ||
          i.uraianKegiatan.toLowerCase().includes(q) ||
          i.bidangGroup.toLowerCase().includes(q) ||
          (i.subBidangName || "").toLowerCase().includes(q) ||
          (i.kodeRekening || "").toLowerCase().includes(q)
      )
      .sort((a, b) => {
        const bCmp = String(a.bidangNo || "01").padStart(2, "0").localeCompare(String(b.bidangNo || "01").padStart(2, "0"));
        if (bCmp !== 0) return bCmp;
        return (a.subBidangCode || a.subBidangName || "").localeCompare(b.subBidangCode || b.subBidangName || "");
      });
  }, [items, searchQuery]);

  // Render Dokumen Resmi RENCANA PENGGUNAAN BHPRD (9 Kolom Persis Lampiran PDF)
  const renderBhprdDocument = (isPortal = false) => (
    <div
      id={isPortal ? "rkkd-bhprd-print-portal" : "rkkd-bhprd-print"}
      className="bg-white mx-auto text-black font-sans p-4 sm:p-6"
    >
      {/* Judul Tengah */}
      <div className="text-center font-extrabold text-[11pt] leading-snug mb-2">
        <div>RENCANA PENGGUNAAN BHPRD</div>
        <div>TAHUN 2026</div>
      </div>

      {/* Baris PAGU ANGGARAN */}
      <div className="flex items-center gap-4 text-[8.5pt] font-extrabold mb-1.5">
        <span>PAGU ANGGARAN :</span>
        <span>Rp</span>
        <span>{paguBhprd.toLocaleString("en-US")}</span>
      </div>

      {/* Tabel 9 Kolom Persis PDF Lampiran */}
      <table className="w-full border-collapse border border-black text-[7.5pt] leading-tight">
        <thead className="table-header-group">
          <tr className="bg-white font-bold text-center">
            <th rowSpan={2} className="border border-black p-1 w-7">NO</th>
            <th rowSpan={2} className="border border-black p-1 w-32">BIDANG</th>
            <th rowSpan={2} className="border border-black p-1 w-14">KODE<br />REKENING</th>
            <th rowSpan={2} className="border border-black p-1">URAIAN KEGIATAN</th>
            <th rowSpan={2} className="border border-black p-1 w-24">BESARNYA<br />( Rp )</th>
            <th colSpan={3} className="border border-black p-1">TAHAP</th>
            <th rowSpan={2} className="border border-black p-1 w-24">KETERANGAN</th>
          </tr>
          <tr className="bg-white font-bold text-center">
            <th className="border border-black p-1 w-20">I</th>
            <th className="border border-black p-1 w-20">II</th>
            <th className="border border-black p-1 w-20">III</th>
          </tr>
        </thead>

        <tbody>
          {BIDANG_GROUPS.map((grp) => {
            const grpItems = items.filter((i) => i.bidangGroup === grp.key);
            if (grpItems.length === 0) return null;
            const subBiaya = grpItems.reduce((a, b) => a + (b.besarnyaBiaya || 0), 0);
            const subT1 = grpItems.reduce((a, b) => a + (b.tahap1 || 0), 0);
            const subT2 = grpItems.reduce((a, b) => a + (b.tahap2 || 0), 0);
            const subT3 = grpItems.reduce((a, b) => a + (b.tahap3 || 0), 0);

            return (
              <React.Fragment key={grp.key}>
                {grpItems.map((it, idx) => (
                  <tr key={it.id} className="align-middle">
                    {idx === 0 && (
                      <td
                        rowSpan={grpItems.length}
                        className="border border-black px-1 py-1 text-center font-bold align-top"
                      >
                        {parseInt(grp.bidangNo, 10)}
                      </td>
                    )}
                    {idx === 0 && (
                      <td
                        rowSpan={grpItems.length}
                        className="border border-black px-1.5 py-1 text-center font-bold align-top"
                      >
                        {grp.shortLabel}
                      </td>
                    )}
                    <td className="border border-black px-1 py-0.5 text-center">{it.kodeRekening || ""}</td>
                    <td className="border border-black px-1.5 py-0.5">{it.uraianKegiatan}</td>
                    <td className="border border-black px-1.5 py-0.5 text-right font-mono">
                      {formatNum(it.besarnyaBiaya)}
                    </td>
                    <td className="border border-black px-1.5 py-0.5 text-right font-mono text-rose-700">
                      {formatNum(it.tahap1)}
                    </td>
                    <td className="border border-black px-1.5 py-0.5 text-right font-mono text-rose-700">
                      {formatNum(it.tahap2)}
                    </td>
                    <td className="border border-black px-1.5 py-0.5 text-right font-mono text-rose-700">
                      {formatNum(it.tahap3)}
                    </td>
                    <td className="border border-black px-1.5 py-0.5">{it.keterangan}</td>
                  </tr>
                ))}

                {/* Baris Jumlah Per Bidang */}
                <tr className="bg-slate-200 font-bold">
                  <td colSpan={4} className="border border-black px-2 py-1 text-center">
                    {grp.subtotalLabel}
                  </td>
                  <td className="border border-black px-1.5 py-1 text-right font-mono">
                    {formatNum(subBiaya)}
                  </td>
                  <td className="border border-black px-1.5 py-1 text-right font-mono">
                    {formatNum(subT1)}
                  </td>
                  <td className="border border-black px-1.5 py-1 text-right font-mono">
                    {formatNum(subT2)}
                  </td>
                  <td className="border border-black px-1.5 py-1 text-right font-mono">
                    {formatNum(subT3)}
                  </td>
                  <td className="border border-black px-1 py-1" />
                </tr>
              </React.Fragment>
            );
          })}

          {/* JUMLAH TOTAL */}
          <tr className="bg-slate-300 font-extrabold">
            <td colSpan={4} className="border border-black px-2 py-1 text-center">
              JUMLAH TOTAL ( I + II + III + IV )
            </td>
            <td className="border border-black px-1.5 py-1 text-right font-mono">
              {formatNum(totals.totalAnggaran)}
            </td>
            <td className="border border-black px-1.5 py-1 text-right font-mono">
              {formatNum(totals.totalT1)}
            </td>
            <td className="border border-black px-1.5 py-1 text-right font-mono">
              {formatNum(totals.totalT2)}
            </td>
            <td className="border border-black px-1.5 py-1 text-right font-mono">
              {formatNum(totals.totalT3)}
            </td>
            <td className="border border-black px-1 py-1" />
          </tr>

          {/* PAGU DEFINITIF */}
          <tr className="font-bold">
            <td colSpan={3} />
            <td className="border border-black px-2 py-1 text-right">PAGU definitif</td>
            <td className="border border-black px-1.5 py-1 text-right font-mono text-rose-600">
              {paguBhprd.toLocaleString("en-US")}
            </td>
            <td className="border border-black px-1.5 py-1 text-center font-mono">-</td>
            <td className="border border-black px-1.5 py-1 text-center font-mono">-</td>
            <td className="border border-black px-1.5 py-1 text-center font-mono">-</td>
            <td />
          </tr>

          {/* SISA PAGU */}
          <tr className="font-bold">
            <td colSpan={3} />
            <td className="border border-black px-2 py-1 text-right">SISA PAGU</td>
            <td className="border border-black px-1.5 py-1 text-right font-mono bg-yellow-200">
              {formatNum(totals.sisaPagu)}
            </td>
            <td colSpan={4} />
          </tr>
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* CSS PRINT RULES F4 LANDSCAPE */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @page {
          size: 330.2mm 215.9mm landscape;
          margin: 0;
        }
        #rkkd-bhprd-print-mount-root {
          display: none !important;
        }
        @media print {
          body > *:not(#rkkd-bhprd-print-mount-root) {
            display: none !important;
          }
          @page {
          size: 330.2mm 215.9mm landscape;
          margin: 0;
        }
        #rkkd-bhprd-print-mount-root {
            display: block !important;
            width: 100% !important;
          }
          #rkkd-bhprd-print-portal {
            padding: 0 !important;
            width: 100% !important;
            box-sizing: border-box !important;
          }
          #rkkd-bhprd-print-portal tr {
            page-break-inside: avoid !important;
          }
        }
      `,
        }}
      />

      {/* TOP SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 no-print">
        <div className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white rounded-3xl p-5 shadow-md relative">
          <span className="text-xs font-bold uppercase tracking-wider text-purple-100 block mb-1">
            Pagu RKKD BHPRD 2026
          </span>
          {isEditingPagu ? (
            <div className="flex items-center gap-2 mt-1">
              <input
                type="number"
                value={paguInputVal}
                onChange={(e) => setPaguInputVal(Number(e.target.value))}
                className="w-full px-3 py-1.5 rounded-xl bg-white text-slate-900 font-black text-base outline-none"
              />
              <button
                onClick={handleSavePagu}
                className="p-2 bg-emerald-500 hover:bg-emerald-600 rounded-xl text-white cursor-pointer"
              >
                <Save size={16} />
              </button>
              <button
                onClick={() => setIsEditingPagu(false)}
                className="p-2 bg-white/20 hover:bg-white/30 rounded-xl text-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-black tracking-tight">
                Rp {paguBhprd.toLocaleString("id-ID")}
              </span>
              <button
                onClick={() => {
                  setPaguInputVal(paguBhprd);
                  setIsEditingPagu(true);
                }}
                className="text-xs bg-white/20 hover:bg-white/30 px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 cursor-pointer"
              >
                <Pencil size={12} /> Edit Pagu
              </button>
            </div>
          )}
          <div className="text-[11px] text-purple-100 mt-2">
            Tersinkronisasi otomatis ke Pendapatan APBDes (`PBH`)
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-3xl p-5 shadow-md">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-100 block mb-1">
            Total Penggunaan BHPRD
          </span>
          <span className="text-2xl font-black tracking-tight block">
            Rp {totals.totalAnggaran.toLocaleString("id-ID")}
          </span>
          <div className="text-[11px] text-emerald-100 mt-2">
            T1: Rp {totals.totalT1.toLocaleString("id-ID")} • T2: Rp {totals.totalT2.toLocaleString("id-ID")} • T3: Rp {totals.totalT3.toLocaleString("id-ID")}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Sisa / Selisih Pagu BHPRD
            </span>
            <span
              className={`text-2xl font-black block ${
                totals.sisaPagu === 0 ? "text-emerald-600" : "text-amber-600"
              }`}
            >
              Rp {totals.sisaPagu.toLocaleString("id-ID")}
            </span>
          </div>
          <div className="text-[11px] font-bold mt-2 flex items-center gap-1.5 text-slate-500">
            {totals.sisaPagu === 0 ? (
              <>
                <CheckCircle2 size={14} className="text-emerald-600" /> Balance 100% dengan Pagu Definitif
              </>
            ) : (
              <>
                <AlertTriangle size={14} className="text-amber-600" /> Sesuaikan item agar balance dengan Pagu
              </>
            )}
          </div>
        </div>
      </div>

      {/* ACTION BAR */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs no-print">
        <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setViewMode("table")}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
              viewMode === "table" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
            }`}
          >
            <Table size={15} /> Tabel Input &amp; Tahap Manual
          </button>
          <button
            onClick={() => setViewMode("print-preview")}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
              viewMode === "print-preview" ? "bg-purple-600 text-white shadow-xs" : "text-slate-600"
            }`}
          >
            <FileText size={15} /> Preview Dokumen Resmi (9 Kolom)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari kegiatan BHPRD..."
              className="pl-8 pr-3 py-2 border border-slate-200 rounded-xl text-xs w-48"
            />
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          </div>
          <button
            onClick={openAddModal}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer"
          >
            <Plus size={15} /> Tambah Item BHPRD
          </button>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer"
          >
            <Printer size={15} /> Cetak
          </button>
        </div>
      </div>

      <RkkdSekdesReviewBanner sourceKey="PBH" />

      {/* VIEW CONTENT */}
      {viewMode === "table" ? (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-x-auto no-print">
          <table className="w-full text-left min-w-[920px] text-xs">
            <thead className="bg-slate-50 text-slate-500 font-black uppercase border-b border-slate-200">
              <tr>
                <th className="p-3.5">No</th>
                <th className="p-3.5">Bidang</th>
                <th className="p-3.5">Rek</th>
                <th className="p-3.5">Uraian Kegiatan</th>
                <th className="p-3.5 text-right">Besarnya (Rp)</th>
                <th className="p-3.5 text-right">Tahap I</th>
                <th className="p-3.5 text-right">Tahap II</th>
                <th className="p-3.5 text-right">Tahap III</th>
                <th className="p-3.5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredItems.map((it) => {
                const rev = reviews[makeReviewKey("PBH", it.id)];
                const isCorr = rev?.status === "PERLU_KOREKSI" && !rev?.resolvedByPerencanaan;
                const bidangDisplayNo = parseInt(String(it.bidangNo || "1"), 10) || 1;
                return (
                <tr key={it.id} className={`transition-colors ${isCorr ? "bg-rose-50/70" : "hover:bg-slate-50"}`}>
                  <td className="p-3.5 text-center font-bold text-slate-500">{bidangDisplayNo}</td>
                  <td className="p-3.5 font-semibold text-slate-600 max-w-[160px] truncate">{it.bidangGroup}</td>
                  <td className="p-3.5 text-center font-mono font-bold text-purple-700">{it.kodeRekening || ""}</td>
                  <td className="p-3.5 font-bold text-slate-900">
                    <div>{it.uraianKegiatan}</div>
                    <RkkdSiskeudesMetaBadge
                      bidangNo={it.bidangNo}
                      subBidangName={it.subBidangName}
                      kodeKegiatan={it.kodeKegiatan}
                      kodeRekeningBelanja={it.kodeRekeningBelanja}
                    />
                    <RkkdRowReviewBadge sourceKey="PBH" itemId={it.id} itemTitle={it.uraianKegiatan} reviews={reviews} />
                  </td>
                  <td className="p-3.5 text-right font-mono font-black text-slate-900">
                    {it.besarnyaBiaya.toLocaleString("id-ID")}
                  </td>
                  <td className="p-3.5 text-right font-mono text-slate-700">{it.tahap1.toLocaleString("id-ID")}</td>
                  <td className="p-3.5 text-right font-mono text-slate-700">{it.tahap2.toLocaleString("id-ID")}</td>
                  <td className="p-3.5 text-right font-mono text-slate-700">{it.tahap3.toLocaleString("id-ID")}</td>
                  <td className="p-3.5 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => openEditModal(it)}
                        className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600 cursor-pointer"
                        title="Edit & Atur Tahap Manual"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => handleDeleteItem(it.id)}
                        className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600 cursor-pointer"
                        title="Hapus"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-slate-200 p-4 rounded-2xl no-print overflow-x-auto">
          <div className="min-w-[1000px] bg-white shadow-lg">{renderBhprdDocument(false)}</div>
        </div>
      )}

      {/* MODAL TAMBAH / EDIT (TAHAP MANUAL) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-3xl p-6 w-full max-w-lg shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                <Sparkles size={17} className="text-purple-600" />
                <span>{editingItem ? "Edit Kegiatan BHPRD" : "Tambah Kegiatan BHPRD"}</span>
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveItem} className="space-y-3 text-xs">
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block font-bold text-slate-700 mb-1">Bidang *</label>
                  <select
                    value={newBidangGroup}
                    onChange={(e) => setNewBidangGroup(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 font-bold bg-white"
                  >
                    {BIDANG_GROUPS.map((g) => (
                      <option key={g.key} value={g.key}>{g.key}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Kode Rekening (Manual)</label>
                  <input
                    type="text"
                    value={newKodeRekening}
                    onChange={(e) => setNewKodeRekening(e.target.value)}
                    placeholder="Isi manual..."
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Uraian Kegiatan *</label>
                <input
                  type="text"
                  required
                  value={newUraianKegiatan}
                  onChange={(e) => handleUraianChange(e.target.value)}
                  placeholder="Contoh: TUNJANGAN KINERJA KEPALA DESA"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-bold"
                />
              </div>

              <RkkdSiskeudesClassifierFields
                value={classification}
                onChange={handleClassificationChange}
                kegiatanText={newUraianKegiatan}
                sumberDana="PBH"
                autoLocked={autoBidangLock}
                onToggleAutoLock={setAutoBidangLock}
                onApplyCorrectedText={setNewUraianKegiatan}
                accentColor="purple"
              />

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Besarnya Biaya (Rp) *</label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={newBesarnyaBiaya || ""}
                    onChange={(e) => setNewBesarnyaBiaya(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Keterangan</label>
                  <input
                    type="text"
                    value={newKeterangan}
                    onChange={(e) => setNewKeterangan(e.target.value)}
                    placeholder="per bulan / per kegiatan"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              {/* INPUT MANUAL PEMBAGIAN TAHAP */}
              <div className="p-3.5 bg-purple-50/70 rounded-2xl border border-purple-200 space-y-2.5">
                <span className="font-black text-purple-900 block">
                  Pembagian Tahap Manual (Opsional — Tidak Otomatis Terbagi)
                </span>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 mb-1">Tahap I (Rp)</label>
                    <input
                      type="number"
                      min={0}
                      value={newTahap1}
                      onChange={(e) => setNewTahap1(Number(e.target.value))}
                      className="w-full px-2.5 py-2 rounded-lg border border-purple-200 bg-white font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 mb-1">Tahap II (Rp)</label>
                    <input
                      type="number"
                      min={0}
                      value={newTahap2}
                      onChange={(e) => setNewTahap2(Number(e.target.value))}
                      className="w-full px-2.5 py-2 rounded-lg border border-purple-200 bg-white font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 mb-1">Tahap III (Rp)</label>
                    <input
                      type="number"
                      min={0}
                      value={newTahap3}
                      onChange={(e) => setNewTahap3(Number(e.target.value))}
                      className="w-full px-2.5 py-2 rounded-lg border border-purple-200 bg-white font-mono font-bold"
                    />
                  </div>
                </div>
                <div className="text-[11px] font-bold text-purple-800 flex justify-between">
                  <span>Total Tahap (I+II+III):</span>
                  <span className="font-mono">
                    Rp {(newTahap1 + newTahap2 + newTahap3).toLocaleString("id-ID")} / Rp {(newBesarnyaBiaya || 0).toLocaleString("id-ID")}
                  </span>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-black cursor-pointer"
                >
                  Simpan Kegiatan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PORTAL CETAK */}
      <SafePrintPortal portalId="rkkd-bhprd-print-mount-root" enablePageFrame lazyOnPrintOnly>
        {renderBhprdDocument(true)}
      </SafePrintPortal>
    </div>
  );
}
