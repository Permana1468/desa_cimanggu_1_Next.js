"use client";

import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import {
  Printer,
  Edit3,
  Save,
  CheckCircle2,
  AlertCircle,
  Banknote,
  Coins,
  TrendingUp,
  Calculator,
  Plus,
  Trash2,
  X,
  Search,
  FileSpreadsheet,
  Eye,
  Table,
  RefreshCw,
  BarChart3,
  Maximize2,
  Minimize2,
  ChevronDown,
  ZoomIn,
  ZoomOut,
  ArrowLeft
} from "lucide-react";
import {
  getSavedKodeRekeningList,
  KodeRekeningItem,
  getSavedKodeKegiatanList,
  KodeKegiatanItem,
  getSavedSumberDanaList,
  SumberDanaItem,
  getSavedRekeningApbdesList,
  RekeningApbdesItem
} from "@/lib/kodeRekeningData";
import { getRkkdPagus, getRkkdBelanjaStore, formatKodeKegiatanForApbdes, mapRkkdToApbdesRekening, type RkkdSourceKey } from "@/lib/rkkdStore";
import { buildPermendagriApbdesTree } from "@/lib/apbdesPermendagriTemplate";
import {
  installPerencanaanStorageHook,
  syncPerencanaanFromCloud,
  getLastPerencanaanSyncStatus,
} from "@/lib/perencanaanCloudSync";
import { CloudSyncIndicator } from "./CloudSyncIndicator";
import { SafePrintPortal } from "./SafePrintPortal";
import { ApbdesInfografisView } from "./ApbdesInfografisView";

export interface PendapatanApbdes {
  id: string;
  kode: string;
  nama: string;
  sumberDana: string;
  paguAnggaran: number;
}

export interface BelanjaApbdesItem {
  id: string;
  bidangCode: "1" | "2" | "3" | "4" | "5";
  bidangName: string;
  subBidangCode: string; // e.g. "1.1"
  subBidangName: string;
  kodeRekeningKegiatan: string; // e.g. "1.1.1"
  jenisBelanjaKode: "5.1." | "5.2." | "5.3." | "5.4.";
  jenisBelanjaName: string;
  kodeRekeningRincian: string; // e.g. "5.1.1.01."
  uraianSubKegiatan: string;
  uraian: string;
  anggaran: number;
  sumberDana: string;
}

export interface PembiayaanApbdesItem {
  id: string;
  type: "PENERIMAAN" | "PENGELUARAN";
  kode: string;
  nama: string;
  anggaran: number;
  sumberDana?: string;
}

function formatAnggaranVal(val: number): string {
  const rounded = Math.round(val || 0);
  if (rounded === 0) return "-";
  if (rounded < 0) return `(${Math.abs(rounded).toLocaleString("id-ID")})`;
  return rounded.toLocaleString("id-ID");
}

// Initial Default Data (Anggaran disesuaikan dengan nilai riil dari inputan sebelumnya)
const defaultPendapatanList: PendapatanApbdes[] = [
  { id: "pen-1", kode: "4.1.1.01.", nama: "Hasil Usaha Desa", sumberDana: "PAD", paguAnggaran: 1000000 },
  { id: "pen-2", kode: "4.2.1.01.", nama: "Dana Desa", sumberDana: "DDS", paguAnggaran: 1530900000 },
  { id: "pen-3", kode: "4.2.2.01.", nama: "Bagi Hasil Pajak dan Retribusi", sumberDana: "PBH", paguAnggaran: 435351216 },
  { id: "pen-4", kode: "4.2.3.01.", nama: "Alokasi Dana Desa", sumberDana: "ADD", paguAnggaran: 916400000 },
  { id: "pen-5", kode: "4.2.4.01.", nama: "Bantuan Keuangan Provinsi", sumberDana: "PBP", paguAnggaran: 130000000 },
  { id: "pen-6", kode: "4.2.5.01.", nama: "Bantuan Keuangan Kabupaten", sumberDana: "PBK", paguAnggaran: 1500000000 },
  { id: "pen-7", kode: "4.3.5.01.", nama: "Koreksi Kesalahan Belanja Tahun-tahun Sebelumnya", sumberDana: "DLL", paguAnggaran: 280533811 },
  { id: "pen-8", kode: "4.3.6.01.", nama: "Bunga Bank", sumberDana: "DLL", paguAnggaran: 288439 }
];

const defaultBelanjaList: BelanjaApbdesItem[] = [
  // --- 1.1.1 ---
  { id: "bel-1", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.1", subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeRekeningKegiatan: "1.1.1", jenisBelanjaKode: "5.1.", jenisBelanjaName: "Belanja Pegawai", kodeRekeningRincian: "5.1.1.01.", uraianSubKegiatan: "Penyediaan Penghasilan Tetap dan Tunjangan Kepala Desa", uraian: "Penghasilan Tetap Kepala Desa", anggaran: 28190292, sumberDana: "ADD, PBH" },
  { id: "bel-2", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.1", subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeRekeningKegiatan: "1.1.1", jenisBelanjaKode: "5.1.", jenisBelanjaName: "Belanja Pegawai", kodeRekeningRincian: "5.1.1.02.", uraianSubKegiatan: "Penyediaan Penghasilan Tetap dan Tunjangan Kepala Desa", uraian: "Tunjangan Kepala Desa", anggaran: 6000000, sumberDana: "ADD, PBH" },
  { id: "bel-3", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.1", subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeRekeningKegiatan: "1.1.1", jenisBelanjaKode: "5.1.", jenisBelanjaName: "Belanja Pegawai", kodeRekeningRincian: "5.1.1.99.", uraianSubKegiatan: "Penyediaan Penghasilan Tetap dan Tunjangan Kepala Desa", uraian: "Penerimaan Lain-lain Kepala Desa yang Sah", anggaran: 7500000, sumberDana: "ADD, PBH" },

  // --- 1.1.2 ---
  { id: "bel-4", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.1", subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeRekeningKegiatan: "1.1.2", jenisBelanjaKode: "5.1.", jenisBelanjaName: "Belanja Pegawai", kodeRekeningRincian: "5.1.2.01.", uraianSubKegiatan: "Penyediaan Penghasilan Tetap dan Tunjangan Perangkat Desa", uraian: "Penghasilan Tetap Perangkat Desa", anggaran: 172993212, sumberDana: "ADD, PBH" },
  { id: "bel-5", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.1", subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeRekeningKegiatan: "1.1.2", jenisBelanjaKode: "5.1.", jenisBelanjaName: "Belanja Pegawai", kodeRekeningRincian: "5.1.2.02.", uraianSubKegiatan: "Penyediaan Penghasilan Tetap dan Tunjangan Perangkat Desa", uraian: "Tunjangan Perangkat Desa", anggaran: 18400000, sumberDana: "ADD, PBH" },
  { id: "bel-6", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.1", subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeRekeningKegiatan: "1.1.2", jenisBelanjaKode: "5.1.", jenisBelanjaName: "Belanja Pegawai", kodeRekeningRincian: "5.1.2.99.", uraianSubKegiatan: "Penyediaan Penghasilan Tetap dan Tunjangan Perangkat Desa", uraian: "Penerimaan Lain-lain Perangkat Desa yang Sah", anggaran: 26000000, sumberDana: "ADD, PBH" },

  // --- 1.1.3 ---
  { id: "bel-7", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.1", subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeRekeningKegiatan: "1.1.3", jenisBelanjaKode: "5.1.", jenisBelanjaName: "Belanja Pegawai", kodeRekeningRincian: "5.1.3.04.", uraianSubKegiatan: "Penyediaan Jaminan Sosial bagi Kepala Desa dan Perangkat Desa", uraian: "Jaminan Ketenagakerjaan Perangkat Desa", anggaran: 6389760, sumberDana: "ADD, PBH" },

  // --- 1.1.4 ---
  { id: "bel-8", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.1", subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeRekeningKegiatan: "1.1.4", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.1.01.", uraianSubKegiatan: "Penyediaan Operasional Pemerintah Desa (ATK, Honor PKPKD dan PPKD dll)", uraian: "Belanja Alat Tulis Kantor dan Benda Pos", anggaran: 7966000, sumberDana: "ADD, DLL, PAD, PBH, PBK" },
  { id: "bel-9", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.1", subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeRekeningKegiatan: "1.1.4", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.2.02.", uraianSubKegiatan: "Penyediaan Operasional Pemerintah Desa (ATK, Honor PKPKD dan PPKD dll)", uraian: "Belanja Jasa Honorarium Pembantu Tugas Umum Desa/Operator", anggaran: 12250000, sumberDana: "ADD, DLL, PAD, PBH, PBK" },
  { id: "bel-10", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.1", subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeRekeningKegiatan: "1.1.4", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.2.05.", uraianSubKegiatan: "Penyediaan Operasional Pemerintah Desa (ATK, Honor PKPKD dan PPKD dll)", uraian: "Belanja Jasa Honorarium Petugas", anggaran: 21000000, sumberDana: "ADD, DLL, PAD, PBH, PBK" },
  { id: "bel-11", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.1", subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeRekeningKegiatan: "1.1.4", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.5.01.", uraianSubKegiatan: "Penyediaan Operasional Pemerintah Desa (ATK, Honor PKPKD dan PPKD dll)", uraian: "Belanja Jasa Langganan Listrik", anggaran: 812000, sumberDana: "ADD, DLL, PAD, PBH, PBK" },
  { id: "bel-12", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.1", subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeRekeningKegiatan: "1.1.4", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.5.05.", uraianSubKegiatan: "Penyediaan Operasional Pemerintah Desa (ATK, Honor PKPKD dan PPKD dll)", uraian: "Belanja Jasa Langganan Internet", anggaran: 1740000, sumberDana: "ADD, DLL, PAD, PBH, PBK" },
  { id: "bel-13", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.1", subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeRekeningKegiatan: "1.1.4", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.5.07.", uraianSubKegiatan: "Penyediaan Operasional Pemerintah Desa (ATK, Honor PKPKD dan PPKD dll)", uraian: "Belanja Jasa Perpanjangan Ijin/Pajak", anggaran: 57688, sumberDana: "ADD, DLL, PAD, PBH, PBK" },

  // --- 1.1.5 ---
  { id: "bel-14", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.1", subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeRekeningKegiatan: "1.1.5", jenisBelanjaKode: "5.1.", jenisBelanjaName: "Belanja Pegawai", kodeRekeningRincian: "5.1.4.01.", uraianSubKegiatan: "Penyediaan Tunjangan BPD", uraian: "Tunjangan Kedudukan BPD", anggaran: 46200000, sumberDana: "ADD" },

  // --- 1.1.6 ---
  { id: "bel-15", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.1", subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeRekeningKegiatan: "1.1.6", jenisBelanjaKode: "5.1.", jenisBelanjaName: "Belanja Pegawai", kodeRekeningRincian: "5.1.3.04.", uraianSubKegiatan: "Penyediaan Operasional BPD (rapat, ATK, Makan Minum, Pakaian Seragam, Listrik dll)", uraian: "Jaminan Ketenagakerjaan Perangkat Desa", anggaran: 4492800, sumberDana: "ADD, PBH, PBP" },
  { id: "bel-16", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.1", subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeRekeningKegiatan: "1.1.6", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.1.01.", uraianSubKegiatan: "Penyediaan Operasional BPD (rapat, ATK, Makan Minum, Pakaian Seragam, Listrik dll)", uraian: "Belanja Alat Tulis Kantor dan Benda Pos", anggaran: 750000, sumberDana: "ADD, PBH, PBP" },
  { id: "bel-17", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.1", subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeRekeningKegiatan: "1.1.6", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.2.07.", uraianSubKegiatan: "Penyediaan Operasional BPD (rapat, ATK, Makan Minum, Pakaian Seragam, Listrik dll)", uraian: "Belanja Jasa Honorarium Staf Administrasi BPD", anggaran: 4500000, sumberDana: "ADD, PBH, PBP" },

  // --- 1.1.7 ---
  { id: "bel-18", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.1", subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeRekeningKegiatan: "1.1.7", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.5.08.", uraianSubKegiatan: "Penyediaan Insentif/Operasional RT/RW", uraian: "Belanja Insentif/Operasional RT/RW", anggaran: 147600000, sumberDana: "ADD" },

  // --- 1.1.8 ---
  { id: "bel-19", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.1", subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeRekeningKegiatan: "1.1.8", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.7.01.", uraianSubKegiatan: "Penyediaan Operasional Pemerintah Desa yang bersumber dari Dana Desa", uraian: "Belanja Bahan Perlengkapan untuk Diserahkan kepada Masyarakat", anggaran: 6300000, sumberDana: "DDS" },

  // --- 1.2.2 ---
  { id: "bel-20", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.2", subBidangName: "Penyediaan Sarana Prasarana Pemerintahan Desa", kodeRekeningKegiatan: "1.2.2", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.6.02.", uraianSubKegiatan: "Pemeliharaan Gedung/Prasarana Kantor Desa", uraian: "Belanja Pemeliharaan Kendaraan Bermotor", anggaran: 5000000, sumberDana: "PBH" },

  // --- 1.3.5 ---
  { id: "bel-21", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.3", subBidangName: "Pengelolaan Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan", kodeRekeningKegiatan: "1.3.5", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.2.05.", uraianSubKegiatan: "Pemetaan dan Analisis Kemiskinan Desa secara Partisipatif", uraian: "Belanja Jasa Honorarium Petugas", anggaran: 6000000, sumberDana: "PBH" },

  // --- 1.4.1 ---
  { id: "bel-22", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.4", subBidangName: "Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan", kodeRekeningKegiatan: "1.4.1", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.1.06.", uraianSubKegiatan: "Penyelenggaraan Musyawarah Perencanaan Desa/Pembahasan APBDes (Reguler)", uraian: "Belanja Barang Konsumsi (Makan/Minum)", anggaran: 2950000, sumberDana: "PBH" },
  { id: "bel-23", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.4", subBidangName: "Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan", kodeRekeningKegiatan: "1.4.1", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.1.08.", uraianSubKegiatan: "Penyelenggaraan Musyawarah Perencanaan Desa/Pembahasan APBDes (Reguler)", uraian: "Belanja Bendera/Umbul-umbul/Spanduk", anggaran: 50000, sumberDana: "PBH" },

  // --- 1.4.7 ---
  { id: "bel-24", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.4", subBidangName: "Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan", kodeRekeningKegiatan: "1.4.7", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.1.01.", uraianSubKegiatan: "Penyusunan Laporan Kepala Desa, LPPDesa dan Informasi Kepada Masyarakat", uraian: "Belanja Alat Tulis Kantor dan Benda Pos", anggaran: 125000, sumberDana: "PBH" },
  { id: "bel-25", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.4", subBidangName: "Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan", kodeRekeningKegiatan: "1.4.7", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.1.06.", uraianSubKegiatan: "Penyusunan Laporan Kepala Desa, LPPDesa dan Informasi Kepada Masyarakat", uraian: "Belanja Barang Konsumsi (Makan/Minum)", anggaran: 5725000, sumberDana: "PBH" },
  { id: "bel-26", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.4", subBidangName: "Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan", kodeRekeningKegiatan: "1.4.7", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.1.08.", uraianSubKegiatan: "Penyusunan Laporan Kepala Desa, LPPDesa dan Informasi Kepada Masyarakat", uraian: "Belanja Bendera/Umbul-umbul/Spanduk", anggaran: 150000, sumberDana: "PBH" },

  // --- 1.5.6 ---
  { id: "bel-27", bidangCode: "1", bidangName: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", subBidangCode: "1.5", subBidangName: "Sub Bidang Pertanahan", kodeRekeningKegiatan: "1.5.6", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.5.07.", uraianSubKegiatan: "Adminstrasi Pajak Bumi dan Bangunan (PBB)", uraian: "Belanja Jasa Perpanjangan Ijin/Pajak", anggaran: 199000, sumberDana: "PBH" },

  // --- BIDANG 2 PEMBANGUNAN ---
  { id: "bel-28", bidangCode: "2", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "2.2", subBidangName: "Sub Bidang Kesehatan", kodeRekeningKegiatan: "2.2.2", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.1.01.", uraianSubKegiatan: "Penyelenggaraan Posyandu (Mkn Tambahan, Kls Bumil, Lansia, Insentif)", uraian: "Belanja Alat Tulis Kantor dan Benda Pos", anggaran: 600000, sumberDana: "ADD, DDS, PBH" },
  { id: "bel-29", bidangCode: "2", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "2.2", subBidangName: "Sub Bidang Kesehatan", kodeRekeningKegiatan: "2.2.2", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.1.05.", uraianSubKegiatan: "Penyelenggaraan Posyandu (Mkn Tambahan, Kls Bumil, Lansia, Insentif)", uraian: "Belanja Barang Cetak dan Penggandaan", anggaran: 150000, sumberDana: "ADD, DDS, PBH" },
  { id: "bel-30", bidangCode: "2", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "2.2", subBidangName: "Sub Bidang Kesehatan", kodeRekeningKegiatan: "2.2.2", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.2.03.", uraianSubKegiatan: "Penyelenggaraan Posyandu (Mkn Tambahan, Kls Bumil, Lansia, Insentif)", uraian: "Belanja Jasa Honorarium/Insentif Pelayanan Desa", anggaran: 46800000, sumberDana: "ADD, DDS, PBH" },
  { id: "bel-31", bidangCode: "2", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "2.2", subBidangName: "Sub Bidang Kesehatan", kodeRekeningKegiatan: "2.2.2", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.5.99.", uraianSubKegiatan: "Penyelenggaraan Posyandu (Mkn Tambahan, Kls Bumil, Lansia, Insentif)", uraian: "Belanja Operasional Perkantoran lainnya", anggaran: 10500000, sumberDana: "ADD, DDS, PBH" },

  { id: "bel-32", bidangCode: "2", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "2.2", subBidangName: "Sub Bidang Kesehatan", kodeRekeningKegiatan: "2.2.9", jenisBelanjaKode: "5.3.", jenisBelanjaName: "Belanja Modal", kodeRekeningRincian: "5.3.4.01.", uraianSubKegiatan: "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/Prasarana Posyandu/Polindes", uraian: "Belanja Modal Gedung, Bangunan, Taman - Honor Pelaksana Kegiatan", anggaran: 4550000, sumberDana: "DDS, PBH" },
  { id: "bel-33", bidangCode: "2", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "2.2", subBidangName: "Sub Bidang Kesehatan", kodeRekeningKegiatan: "2.2.9", jenisBelanjaKode: "5.3.", jenisBelanjaName: "Belanja Modal", kodeRekeningRincian: "5.3.4.02.", uraianSubKegiatan: "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/Prasarana Posyandu/Polindes", uraian: "Belanja Modal Gedung, Bangunan, Taman - Upah Tenaga Kerja", anggaran: 16080000, sumberDana: "DDS, PBH" },
  { id: "bel-34", bidangCode: "2", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "2.2", subBidangName: "Sub Bidang Kesehatan", kodeRekeningKegiatan: "2.2.9", jenisBelanjaKode: "5.3.", jenisBelanjaName: "Belanja Modal", kodeRekeningRincian: "5.3.4.03.", uraianSubKegiatan: "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/Prasarana Posyandu/Polindes", uraian: "Belanja Modal Gedung, Bangunan, Taman - Bahan Baku/Material", anggaran: 43123000, sumberDana: "DDS, PBH" },
  { id: "bel-35", bidangCode: "2", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "2.2", subBidangName: "Sub Bidang Kesehatan", kodeRekeningKegiatan: "2.2.9", jenisBelanjaKode: "5.3.", jenisBelanjaName: "Belanja Modal", kodeRekeningRincian: "5.3.4.05.", uraianSubKegiatan: "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/Prasarana Posyandu/Polindes", uraian: "Belanja Modal Gedung, Bangunan, Taman - Administrasi Kegiatan", anggaran: 300000, sumberDana: "DDS, PBH" },

  { id: "bel-36", bidangCode: "2", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "2.3", subBidangName: "Sub Bidang Pekerjaan Umum dan Penataan Ruang", kodeRekeningKegiatan: "2.3.5", jenisBelanjaKode: "5.3.", jenisBelanjaName: "Belanja Modal", kodeRekeningRincian: "5.3.5.02.", uraianSubKegiatan: "Pemeliharaan Prasarana Jalan Desa (Gorong-gorong/Selokan/Parit/Drainase dll)", uraian: "Belanja Modal Jalan - Upah Tenaga Kerja", anggaran: 5000000, sumberDana: "DDS, DLL" },

  { id: "bel-37", bidangCode: "2", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "2.4", subBidangName: "Sub Bidang Kawasan Pemukiman", kodeRekeningKegiatan: "2.4.14", jenisBelanjaKode: "5.3.", jenisBelanjaName: "Belanja Modal", kodeRekeningRincian: "5.3.4.01.", uraianSubKegiatan: "Pembangunan/Rehabilitas/Peningkatan Fasilitas Jamban Umum/MCK umum, dll", uraian: "Belanja Modal Gedung, Bangunan, Taman - Honor Pelaksana Kegiatan", anggaran: 5200000, sumberDana: "DDS" },
  { id: "bel-38", bidangCode: "2", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "2.4", subBidangName: "Sub Bidang Kawasan Pemukiman", kodeRekeningKegiatan: "2.4.14", jenisBelanjaKode: "5.3.", jenisBelanjaName: "Belanja Modal", kodeRekeningRincian: "5.3.4.02.", uraianSubKegiatan: "Pembangunan/Rehabilitas/Peningkatan Fasilitas Jamban Umum/MCK umum, dll", uraian: "Belanja Modal Gedung, Bangunan, Taman - Upah Tenaga Kerja", anggaran: 12900000, sumberDana: "DDS" },
  { id: "bel-39", bidangCode: "2", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "2.4", subBidangName: "Sub Bidang Kawasan Pemukiman", kodeRekeningKegiatan: "2.4.14", jenisBelanjaKode: "5.3.", jenisBelanjaName: "Belanja Modal", kodeRekeningRincian: "5.3.4.03.", uraianSubKegiatan: "Pembangunan/Rehabilitas/Peningkatan Fasilitas Jamban Umum/MCK umum, dll", uraian: "Belanja Modal Gedung, Bangunan, Taman - Bahan Baku/Material", anggaran: 34619000, sumberDana: "DDS" },
  { id: "bel-40", bidangCode: "2", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "2.4", subBidangName: "Sub Bidang Kawasan Pemukiman", kodeRekeningKegiatan: "2.4.14", jenisBelanjaKode: "5.3.", jenisBelanjaName: "Belanja Modal", kodeRekeningRincian: "5.3.4.05.", uraianSubKegiatan: "Pembangunan/Rehabilitas/Peningkatan Fasilitas Jamban Umum/MCK umum, dll", uraian: "Belanja Modal Gedung, Bangunan, Taman - Administrasi Kegiatan", anggaran: 500000, sumberDana: "DDS" },

  // --- BIDANG 3 PEMBINAAN ---
  { id: "bel-41", bidangCode: "3", bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN", subBidangCode: "3.1", subBidangName: "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat", kodeRekeningKegiatan: "3.1.90", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.2.05.", uraianSubKegiatan: "Penyediaan Insentif/Operasional Linmas", uraian: "Belanja Jasa Honorarium Petugas", anggaran: 18000000, sumberDana: "ADD" },
  { id: "bel-42", bidangCode: "3", bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN", subBidangCode: "3.2", subBidangName: "Sub Bidang Kebudayaan dan Keagamaan", kodeRekeningKegiatan: "3.2.3", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.1.06.", uraianSubKegiatan: "Penyelenggaran Festival Kesenian, Adat/Kebudayaan, dan Kegamaan", uraian: "Belanja Barang Konsumsi (Makan/Minum)", anggaran: 19575000, sumberDana: "PBH" },
  { id: "bel-43", bidangCode: "3", bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN", subBidangCode: "3.2", subBidangName: "Sub Bidang Kebudayaan dan Keagamaan", kodeRekeningKegiatan: "3.2.3", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.1.08.", uraianSubKegiatan: "Penyelenggaran Festival Kesenian, Adat/Kebudayaan, dan Kegamaan", uraian: "Belanja Bendera/Umbul-umbul/Spanduk", anggaran: 150000, sumberDana: "PBH" },
  { id: "bel-44", bidangCode: "3", bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN", subBidangCode: "3.2", subBidangName: "Sub Bidang Kebudayaan dan Keagamaan", kodeRekeningKegiatan: "3.2.90", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.2.04.", uraianSubKegiatan: "Penyuluhan dan Pendampingan Keagamaan", uraian: "Belanja Jasa Honorarium Tenaga Ahli/Profesi/Konsultan/Narasumber", anggaran: 30000000, sumberDana: "ADD" },
  { id: "bel-45", bidangCode: "3", bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN", subBidangCode: "3.3", subBidangName: "Sub Bidang Kepemudaan dan Olahraga", kodeRekeningKegiatan: "3.3.6", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.2.05.", uraianSubKegiatan: "Pembinaan Karangtaruna/Klub Kepemudaan/Olahraga Tingkat Desa", uraian: "Belanja Jasa Honorarium Petugas", anggaran: 750000, sumberDana: "PBH" },
  { id: "bel-46", bidangCode: "3", bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN", subBidangCode: "3.4", subBidangName: "Sub Bidang Kelembagaan Masyarakat", kodeRekeningKegiatan: "3.4.2", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.2.05.", uraianSubKegiatan: "Pembinaan LKMD/LPM/LPMD", uraian: "Belanja Jasa Honorarium Petugas", anggaran: 7050000, sumberDana: "PBH" },
  { id: "bel-47", bidangCode: "3", bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN", subBidangCode: "3.4", subBidangName: "Sub Bidang Kelembagaan Masyarakat", kodeRekeningKegiatan: "3.4.2", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.5.99.", uraianSubKegiatan: "Pembinaan LKMD/LPM/LPMD", uraian: "Belanja Operasional Perkantoran lainnya", anggaran: 600000, sumberDana: "PBH" },
  { id: "bel-48", bidangCode: "3", bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN", subBidangCode: "3.4", subBidangName: "Sub Bidang Kelembagaan Masyarakat", kodeRekeningKegiatan: "3.4.3", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.2.05.", uraianSubKegiatan: "Pembinaan PKK", uraian: "Belanja Jasa Honorarium Petugas", anggaran: 8160000, sumberDana: "PBH" },
  { id: "bel-49", bidangCode: "3", bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN", subBidangCode: "3.4", subBidangName: "Sub Bidang Kelembagaan Masyarakat", kodeRekeningKegiatan: "3.4.3", jenisBelanjaKode: "5.2.", jenisBelanjaName: "Belanja Barang dan Jasa", kodeRekeningRincian: "5.2.5.99.", uraianSubKegiatan: "Pembinaan PKK", uraian: "Belanja Operasional Perkantoran lainnya", anggaran: 3600000, sumberDana: "PBH" },

  // --- BIDANG 5 BENCANA ---
  { id: "bel-50", bidangCode: "5", bidangName: "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK DESA", subBidangCode: "5.3", subBidangName: "Sub Bidang Keadaan Mendesak", kodeRekeningKegiatan: "5.3.0", jenisBelanjaKode: "5.4.", jenisBelanjaName: "Belanja Tidak Terduga", kodeRekeningRincian: "5.4.1.01.", uraianSubKegiatan: "Penanganan Keadaan Mendesak", uraian: "Belanja Tidak Terduga", anggaran: 7800000, sumberDana: "DDS" }
];

const defaultPembiayaanList: PembiayaanApbdesItem[] = [
  { id: "pem-1", type: "PENERIMAAN", kode: "6.1.1.01.", nama: "SILPA Tahun Sebelumnya", anggaran: 2491315, sumberDana: "SILPA" }
];

export function ApbdesTotalTab({
  previewOnly = false,
  onBack,
}: {
  previewOnly?: boolean;
  onBack?: () => void;
} = {}) {
  const [mounted, setMounted] = useState(false);
  const initialCloudSettledRef = useRef(false);
  const skipSyncPersistRef = useRef<{ pen?: string; bel?: string; pem?: string }>({});
  const [pendapatanList, setPendapatanList] = useState<PendapatanApbdes[]>(defaultPendapatanList);
  const [belanjaList, setBelanjaList] = useState<BelanjaApbdesItem[]>(defaultBelanjaList);
  const [pembiayaanList, setPembiayaanList] = useState<PembiayaanApbdesItem[]>(defaultPembiayaanList);

  // Form Input khusus Metadata Header Kop Peraturan Desa (Persis Gambar 1)
  const [kopHeaderData, setKopHeaderData] = useState({
    nomorPerdes: "6",
    tahunPerdes: "2025",
    tahunAnggaran: "2026",
    namaDesa: "CIMANGGU I",
    kecamatan: "CIBUNGBULANG",
    kabupaten: "BOGOR",
    namaKepalaDesa: "HERNAWAN M. SODIK"
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilterCategory, setActiveFilterCategory] = useState<string>("ALL");

  // View Mode Switcher (Default: Infografis untuk acuan presentasi, atau Preview untuk Sekdes)
  const [viewMode, setViewMode] = useState<"infografis" | "table" | "preview">(
    previewOnly ? "preview" : "infografis"
  );
  const [showAllTemplateBelanja, setShowAllTemplateBelanja] = useState<boolean>(false);
  const [isPreviewFullscreen, setIsPreviewFullscreen] = useState(false);
  const [previewZoom, setPreviewZoom] = useState(100);
  const [showKopForm, setShowKopForm] = useState(false);

  // Pastikan saat prop previewOnly berubah (mis. setelah useSession selesai resolve untuk SEKDES),
  // viewMode selalu terkunci di "preview"
  useEffect(() => {
    if (previewOnly) {
      setViewMode("preview");
      setShowKopForm(false);
    }
  }, [previewOnly]);

  // Modal State for Add Belanja
  const [isAddBelanjaModalOpen, setIsAddBelanjaModalOpen] = useState(false);

  const [newBidangCode, setNewBidangCode] = useState<"1" | "2" | "3" | "4" | "5">("1");
  const [newSubBidangCode, setNewSubBidangCode] = useState("1.1");
  const [newSubBidangName, setNewSubBidangName] = useState("Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa");
  const [newKodeRekeningKegiatan, setNewKodeRekeningKegiatan] = useState("1.1.1");
  const [newJenisBelanjaKode, setNewJenisBelanjaKode] = useState<"5.1." | "5.2." | "5.3." | "5.4.">("5.2.");
  const [newKodeRekeningRincian, setNewKodeRekeningRincian] = useState("5.2.1.01.");
  const [newUraianSubKegiatan, setNewUraianSubKegiatan] = useState("");
  const [newUraian, setNewUraian] = useState("Belanja Barang dan Jasa");
  const [newAnggaran, setNewAnggaran] = useState<number>(0);
  const [newSumberDana, setNewSumberDana] = useState("ADD");

  // Modal State & Form for Pendapatan (Manual Budget Input & RKKD Sync)
  const [isAddPendapatanModalOpen, setIsAddPendapatanModalOpen] = useState(false);
  const [editingPendapatanId, setEditingPendapatanId] = useState<string | null>(null);
  const [pendapatanKodeInput, setPendapatanKodeInput] = useState("4.1.1.01.");
  const [pendapatanNamaInput, setPendapatanNamaInput] = useState("");
  const [pendapatanSumberDanaInput, setPendapatanSumberDanaInput] = useState("PAD");
  const [pendapatanPaguInput, setPendapatanPaguInput] = useState<number>(0);
  const [showSyncSuccessNotice, setShowSyncSuccessNotice] = useState(false);

  // Synchronized Master Lists
  const [savedKodeRekening, setSavedKodeRekening] = useState<KodeRekeningItem[]>([]);
  const [savedKodeKegiatan, setSavedKodeKegiatan] = useState<KodeKegiatanItem[]>([]);
  const [savedRekeningApbdes, setSavedRekeningApbdes] = useState<RekeningApbdesItem[]>([]);
  const [savedSumberDana, setSavedSumberDana] = useState<SumberDanaItem[]>([]);

  const [cppAuditResult, setCppAuditResult] = useState<{
    balanceStatus: string;
    silpa: number;
    integrityHash: string;
    executionMode: string;
    overBudgetSources: { sumber: string; pagu: number; belanja: number }[];
  } | null>(null);
  const [verifyingCpp, setVerifyingCpp] = useState(false);

  const syncFromRkkdStore = useCallback(() => {
    const pagus = getRkkdPagus();
    const rkkdMap: Record<string, { kode: string; nama: string; pagu: number }> = {
      ADD: { kode: "4.2.3.01.", nama: "Alokasi Dana Desa", pagu: pagus.ADD },
      DDS: { kode: "4.2.1.01.", nama: "Dana Desa", pagu: pagus.DDS },
      PBH: { kode: "4.2.2.01.", nama: "Bagi Hasil Pajak dan Retribusi", pagu: pagus.PBH },
      PBP: { kode: "4.2.4.01.", nama: "Bantuan Keuangan Provinsi", pagu: pagus.PBP },
      PBK: { kode: "4.2.5.01.", nama: "Bantuan Keuangan Kabupaten", pagu: pagus.PBK },
    };

    setPendapatanList(prev => {
      const updated = [...prev];
      Object.entries(rkkdMap).forEach(([sumber, itemData]) => {
        const existingIdx = updated.findIndex(p => p.sumberDana === sumber || p.kode === itemData.kode);
        if (existingIdx >= 0) {
          updated[existingIdx] = {
            ...updated[existingIdx],
            paguAnggaran: itemData.pagu
          };
        } else {
          updated.push({
            id: `pen-rkkd-${sumber.toLowerCase()}`,
            kode: itemData.kode,
            nama: itemData.nama,
            sumberDana: sumber,
            paguAnggaran: itemData.pagu
          });
        }
      });
      return JSON.stringify(prev) === JSON.stringify(updated) ? prev : updated;
    });

    // Sinkronkan juga Belanja RKKD (ADD, DDS, PBH, PBK, PBP) ke belanjaList & Bidang 06 ke pembiayaanList APBDes
    // Mode Konsolidasi: gabungkan semua sumber dana pada Bidang, Sub Bidang, Kegiatan, & Kode Rekening yang sama
    const rkkdBelanja = getRkkdBelanjaStore();
    const managedSources: RkkdSourceKey[] = ["ADD", "DDS", "PBH", "PBK", "PBP"];
    const activeSources = managedSources.filter(
      (k) => rkkdBelanja[k] && rkkdBelanja[k].length > 0
    );
    const pembiayaanRkkdItems: PembiayaanApbdesItem[] = [];

    const mergedMap = new Map<string, { item: BelanjaApbdesItem; sources: Set<string> }>();
    let seq = 1;
    activeSources.forEach((src) => {
      rkkdBelanja[src].forEach((it) => {
        const normBidang = String(parseInt(it.bidangNo || "2", 10) || 2);
        if (normBidang === "6") {
          const pemKode = it.kodeRekeningBelanja && it.kodeRekeningBelanja.startsWith("6.") ? it.kodeRekeningBelanja : "6.2.2.01.";
          pembiayaanRkkdItems.push({
            id: `pem-rkkd-${it.id}`,
            type: "PENGELUARAN",
            kode: pemKode,
            nama: it.kegiatan || "Penyertaan Modal Desa",
            anggaran: Math.round(it.anggaran || 0),
            sumberDana: src,
          });
          return;
        }

        const mapped = mapRkkdToApbdesRekening(it);
        // Gabungkan pos sejenis lintas semua sumber anggaran dalam Bidang, Sub Bidang, Kegiatan & Kode Rekening yang sama
        const mergeKey = `${mapped.bidangCode}::${mapped.subBidangCode}::${mapped.kodeRekeningKegiatan}::${mapped.jenisBelanjaKode}::${mapped.kodeRekeningRincian}`;
        const existing = mergedMap.get(mergeKey);
        if (existing) {
          existing.item.anggaran += Math.round(it.anggaran || 0);
          existing.sources.add(src);
          existing.item.sumberDana = Array.from(existing.sources).join(", ");
        } else {
          const sources = new Set<string>([src]);
          mergedMap.set(mergeKey, {
            sources,
            item: {
              id: `bel-rkkd-${mapped.bidangCode}-${mapped.kodeRekeningKegiatan}-${seq++}`,
              bidangCode: mapped.bidangCode,
              bidangName:
                mapped.bidangCode === "1"
                  ? "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA"
                  : mapped.bidangCode === "2"
                    ? "BIDANG PELAKSANAAN PEMBANGUNAN DESA"
                    : mapped.bidangCode === "3"
                      ? "BIDANG PEMBINAAN KEMASYARAKATAN DESA"
                      : mapped.bidangCode === "4"
                        ? "BIDANG PEMBERDAYAAN MASYARAKAT DESA"
                        : "BIDANG PENANGGULANGAN BENCANA, KEADAAN DARURAT DAN MENDESAK DESA",
              subBidangCode: mapped.subBidangCode,
              subBidangName: mapped.subBidangName,
              kodeRekeningKegiatan: mapped.kodeRekeningKegiatan,
              jenisBelanjaKode: mapped.jenisBelanjaKode,
              jenisBelanjaName: mapped.jenisBelanjaName,
              kodeRekeningRincian: mapped.kodeRekeningRincian,
              uraianSubKegiatan: mapped.uraianSubKegiatan,
              uraian: mapped.uraian,
              anggaran: Math.round(it.anggaran || 0),
              sumberDana: src,
            },
          });
        }
      });
    });

    const syncedItems = Array.from(mergedMap.values())
      .map((entry) => entry.item)
      .sort((a, b) => {
        const kCmp = a.kodeRekeningKegiatan.localeCompare(b.kodeRekeningKegiatan, undefined, { numeric: true });
        if (kCmp !== 0) return kCmp;
        return a.kodeRekeningRincian.localeCompare(b.kodeRekeningRincian, undefined, { numeric: true });
      });

    setBelanjaList((prev) => {
      // Pertahankan item manual (`bel-custom-*`) dan item non-RKKD yang tidak tumpang tindih dengan sumber RKKD terkelola
      const kept = prev.filter((item) => {
        if (item.id.startsWith("bel-custom-")) return true;
        if (item.id.startsWith("bel-rkkd-")) return false;
        const itemSources = (item.sumberDana || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
        return !itemSources.some((s) => managedSources.includes(s as RkkdSourceKey));
      });
      const next = [...kept, ...syncedItems];
      return JSON.stringify(prev) === JSON.stringify(next) ? prev : next;
    });

    setPembiayaanList((prev) => {
      const manualPem = prev.filter((p) => !p.id.startsWith("pem-rkkd-"));
      const nextPem = [...manualPem, ...pembiayaanRkkdItems];
      return JSON.stringify(prev) === JSON.stringify(nextPem) ? prev : nextPem;
    });
  }, []);

  useEffect(() => {
    setMounted(true);
    installPerencanaanStorageHook();
    const status = getLastPerencanaanSyncStatus().state;
    if (status === "idle") {
      void syncPerencanaanFromCloud().finally(() => {
        initialCloudSettledRef.current = true;
      });
    } else {
      initialCloudSettledRef.current = true;
    }

    const readFromLocal = () => {
      try {
        const savedPen = localStorage.getItem("apbdes_pendapatan_list_v1");
        if (savedPen) {
          skipSyncPersistRef.current.pen = savedPen;
          setPendapatanList(JSON.parse(savedPen));
        }

        const savedBel = localStorage.getItem("apbdes_belanja_list_v1");
        if (savedBel) {
          skipSyncPersistRef.current.bel = savedBel;
          setBelanjaList(JSON.parse(savedBel));
        }

        const savedPem = localStorage.getItem("apbdes_pembiayaan_list_v1");
        if (savedPem) {
          skipSyncPersistRef.current.pem = savedPem;
          setPembiayaanList(JSON.parse(savedPem));
        }

        const savedKop = localStorage.getItem("apbdes_kop_header_v1");
        if (savedKop) setKopHeaderData(JSON.parse(savedKop));
      } catch (err) {
        console.error("Error reading localStorage:", err);
      }
      syncFromRkkdStore();
    };

    readFromLocal();

    let coalescePending = false;
    const scheduleSync = (fullRead: boolean) => {
      if (coalescePending) return;
      coalescePending = true;
      queueMicrotask(() => {
        coalescePending = false;
        if (fullRead) readFromLocal();
        else syncFromRkkdStore();
      });
    };

    const onRkkdUpdated = () => scheduleSync(false);
    const onCloudSynced = () => scheduleSync(true);
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key.startsWith("rkkd_") || e.key.startsWith("apbdes_") || e.key.startsWith("desa_cimanggu_")) {
        scheduleSync(true);
      }
    };

    let lastRemoteFetchAt = Date.now();
    const onFocusOrVisible = () => {
      if (!previewOnly) return;
      if (document.visibilityState === "visible") {
        const now = Date.now();
        if (now - lastRemoteFetchAt < 5000) return;
        lastRemoteFetchAt = now;
        void syncPerencanaanFromCloud();
      }
    };

    window.addEventListener("rkkd_pagu_updated", onRkkdUpdated);
    window.addEventListener("perencanaan-cloud-synced", onCloudSynced);
    window.addEventListener("storage", onStorage);
    if (previewOnly) {
      window.addEventListener("focus", onFocusOrVisible);
      document.addEventListener("visibilitychange", onFocusOrVisible);
    }

    const pollInterval = previewOnly
      ? setInterval(() => {
          if (document.visibilityState === "visible") {
            lastRemoteFetchAt = Date.now();
            void syncPerencanaanFromCloud();
          }
        }, 20000)
      : null;

    return () => {
      if (pollInterval) clearInterval(pollInterval);
      window.removeEventListener("rkkd_pagu_updated", onRkkdUpdated);
      window.removeEventListener("perencanaan-cloud-synced", onCloudSynced);
      window.removeEventListener("storage", onStorage);
      if (previewOnly) {
        window.removeEventListener("focus", onFocusOrVisible);
        document.removeEventListener("visibilitychange", onFocusOrVisible);
      }
    };
  }, [syncFromRkkdStore, previewOnly]);

  // Muat master list hanya ketika modal tambah/edit dibuka (menghindari kerja berat saat mount Infografis)
  useEffect(() => {
    if (!isAddBelanjaModalOpen && !isAddPendapatanModalOpen) return;
    setSavedKodeRekening(getSavedKodeRekeningList());
    setSavedKodeKegiatan(getSavedKodeKegiatanList());
    setSavedRekeningApbdes(getSavedRekeningApbdesList().filter(r => r.kategoriAkun === "5. BELANJA" && r.level >= 4));
    setSavedSumberDana(getSavedSumberDanaList());
  }, [isAddBelanjaModalOpen, isAddPendapatanModalOpen]);

  // Persist state updates to localStorage ONLY setelah initial cloud settle & bukan mode read-only preview
  useEffect(() => {
    if (!mounted || !initialCloudSettledRef.current || previewOnly) return;
    try {
      const nextJson = JSON.stringify(pendapatanList);
      if (skipSyncPersistRef.current.pen === nextJson) return;
      if (localStorage.getItem("apbdes_pendapatan_list_v1") !== nextJson) {
        localStorage.setItem("apbdes_pendapatan_list_v1", nextJson);
      }
    } catch { }
  }, [pendapatanList, mounted, previewOnly]);

  useEffect(() => {
    if (!mounted || !initialCloudSettledRef.current || previewOnly) return;
    try {
      const nextJson = JSON.stringify(belanjaList);
      if (skipSyncPersistRef.current.bel === nextJson) return;
      if (localStorage.getItem("apbdes_belanja_list_v1") !== nextJson) {
        localStorage.setItem("apbdes_belanja_list_v1", nextJson);
      }
    } catch { }
  }, [belanjaList, mounted, previewOnly]);

  useEffect(() => {
    if (!mounted || !initialCloudSettledRef.current || previewOnly) return;
    try {
      const nextJson = JSON.stringify(pembiayaanList);
      if (skipSyncPersistRef.current.pem === nextJson) return;
      if (localStorage.getItem("apbdes_pembiayaan_list_v1") !== nextJson) {
        localStorage.setItem("apbdes_pembiayaan_list_v1", nextJson);
      }
    } catch { }
  }, [pembiayaanList, mounted, previewOnly]);

  useEffect(() => {
    if (!mounted || !initialCloudSettledRef.current || previewOnly) return;
    const flush = () => {
      try {
        const nextJson = JSON.stringify(kopHeaderData);
        if (localStorage.getItem("apbdes_kop_header_v1") !== nextJson) {
          localStorage.setItem("apbdes_kop_header_v1", nextJson);
        }
      } catch { }
    };
    const timer = setTimeout(flush, 350);
    return () => {
      clearTimeout(timer);
      flush();
    };
  }, [kopHeaderData, mounted, previewOnly]);

  const handleVerifyCppEngine = async () => {
    setVerifyingCpp(true);
    try {
      const rkkdStore = getRkkdBelanjaStore();
      const rawRkkdLines = (Object.keys(rkkdStore) as RkkdSourceKey[]).flatMap((src) =>
        (rkkdStore[src] || [])
          .filter((it) => String(parseInt(it.bidangNo || "2", 10) || 2) !== "6")
          .map((it) => ({ sumber: src, amount: Math.round(it.anggaran || 0) }))
      );
      const nonRkkdBelanjaLines = belanjaList
        .filter((b) => !b.id.startsWith("bel-rkkd-"))
        .map((b) => ({ sumber: b.sumberDana, amount: b.anggaran }));
      const res = await fetch("/api/perencanaan/apbdes-calc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pendapatan: pendapatanList.map((p) => ({ sumber: p.sumberDana, amount: p.paguAnggaran })),
          belanja: [...rawRkkdLines, ...nonRkkdBelanjaLines],
          penerimaanPembiayaan: totalPenerimaanPembiayaan,
          pengeluaranPembiayaan: totalPengeluaranPembiayaan,
        }),
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const json = await res.json();
      if (json.success && json.result) {
        setCppAuditResult(json.result);
      }
    } catch (err) {
      console.error("Failed to verify APBDes with C++ engine:", err);
      alert("Gagal menjalankan verifikasi Engine APBDes. Silakan coba lagi.");
    } finally {
      setVerifyingCpp(false);
    }
  };

  // Handlers for Pendapatan (Manual Input & RKKD Pagu Sync)
  const handleOpenAddPendapatanModal = () => {
    setEditingPendapatanId(null);
    setPendapatanKodeInput("4.1.1.01.");
    setPendapatanNamaInput("");
    setPendapatanSumberDanaInput("PAD");
    setPendapatanPaguInput(0);
    setIsAddPendapatanModalOpen(true);
  };

  const handleOpenEditPendapatanModal = (item: PendapatanApbdes) => {
    setEditingPendapatanId(item.id);
    setPendapatanKodeInput(item.kode);
    setPendapatanNamaInput(item.nama);
    setPendapatanSumberDanaInput(item.sumberDana);
    setPendapatanPaguInput(item.paguAnggaran);
    setIsAddPendapatanModalOpen(true);
  };

  const handleSavePendapatanItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendapatanNamaInput || !pendapatanKodeInput) {
      alert("Kode Rekening dan Nama Pendapatan wajib diisi!");
      return;
    }

    if (editingPendapatanId) {
      setPendapatanList(prev => prev.map(item => item.id === editingPendapatanId ? {
        ...item,
        kode: pendapatanKodeInput,
        nama: pendapatanNamaInput,
        sumberDana: pendapatanSumberDanaInput,
        paguAnggaran: Number(pendapatanPaguInput) || 0
      } : item));
    } else {
      const newItem: PendapatanApbdes = {
        id: `pen-${Date.now()}`,
        kode: pendapatanKodeInput,
        nama: pendapatanNamaInput,
        sumberDana: pendapatanSumberDanaInput,
        paguAnggaran: Number(pendapatanPaguInput) || 0
      };
      setPendapatanList(prev => [...prev, newItem]);
    }

    setIsAddPendapatanModalOpen(false);
  };

  const handleSyncPendapatanFromRkkd = () => {
    syncFromRkkdStore();
    setShowSyncSuccessNotice(true);
    setTimeout(() => setShowSyncSuccessNotice(false), 5000);
  };

  // Dynamic Totals Calculations (Anggaran Murni - memoized)
  const totalAnggaranPendapatan = useMemo(
    () => pendapatanList.reduce((acc, curr) => acc + curr.paguAnggaran, 0),
    [pendapatanList]
  );
  const totalAnggaranBelanja = useMemo(
    () => belanjaList.reduce((acc, curr) => acc + curr.anggaran, 0),
    [belanjaList]
  );
  const surplusDefisitAnggaran = totalAnggaranPendapatan - totalAnggaranBelanja;

  const { totalPenerimaanPembiayaan, totalPengeluaranPembiayaan, netPembiayaan } = useMemo(() => {
    const penerimaan = pembiayaanList
      .filter((p) => p.type === "PENERIMAAN")
      .reduce((a, b) => a + b.anggaran, 0);
    const pengeluaran = pembiayaanList
      .filter((p) => p.type === "PENGELUARAN")
      .reduce((a, b) => a + b.anggaran, 0);
    return {
      totalPenerimaanPembiayaan: penerimaan,
      totalPengeluaranPembiayaan: pengeluaran,
      netPembiayaan: penerimaan - pengeluaran,
    };
  }, [pembiayaanList]);

  const silpaTahunBerjalan = surplusDefisitAnggaran + netPembiayaan;

  // Handlers
  const handleCreateBelanjaItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUraianSubKegiatan || !newUraian) {
      alert("Nama Uraian Kegiatan dan Rincian Belanja wajib diisi!");
      return;
    }

    let bName = "";
    switch (newBidangCode) {
      case "1": bName = "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA"; break;
      case "2": bName = "BIDANG PELAKSANAAN PEMBANGUNAN DESA"; break;
      case "3": bName = "BIDANG PEMBINAAN KEMASYARAKATAN DESA"; break;
      case "4": bName = "BIDANG PEMBERDAYAAN MASYARAKAT DESA"; break;
      case "5": bName = "BIDANG PENANGGULANGAN BENCANA, KEADAAN DARURAT DAN MENDESAK DESA"; break;
    }

    let jName = "";
    switch (newJenisBelanjaKode) {
      case "5.1.": jName = "Belanja Pegawai"; break;
      case "5.2.": jName = "Belanja Barang dan Jasa"; break;
      case "5.3.": jName = "Belanja Modal"; break;
      case "5.4.": jName = "Belanja Tidak Terduga"; break;
    }

    const normSub = formatKodeKegiatanForApbdes(newSubBidangCode) || `${newBidangCode}.1`;
    const normKeg = formatKodeKegiatanForApbdes(newKodeRekeningKegiatan) || `${normSub}.1`;

    const newItem: BelanjaApbdesItem = {
      id: `bel-custom-${Date.now()}`,
      bidangCode: newBidangCode,
      bidangName: bName,
      subBidangCode: normSub,
      subBidangName: newSubBidangName,
      kodeRekeningKegiatan: normKeg,
      jenisBelanjaKode: newJenisBelanjaKode,
      jenisBelanjaName: jName,
      kodeRekeningRincian: newKodeRekeningRincian.endsWith(".") ? newKodeRekeningRincian : `${newKodeRekeningRincian}.`,
      uraianSubKegiatan: newUraianSubKegiatan,
      uraian: newUraian,
      anggaran: newAnggaran,
      sumberDana: newSumberDana
    };

    setBelanjaList([newItem, ...belanjaList]);
    setIsAddBelanjaModalOpen(false);
  };

  const handleDeleteBelanjaItem = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus item Belanja APBDes ini?")) {
      setBelanjaList(belanjaList.filter(b => b.id !== id));
    }
  };

  useEffect(() => {
    if (!isPreviewFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsPreviewFullscreen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isPreviewFullscreen]);

  const handleDirectPrint = () => {
    window.print();
  };

  // Helper renderer for Source of Fund badge
  const renderSumberDanaBadge = (sumber: string) => {
    const tokens = (sumber || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (tokens.length === 0) return <span className="text-slate-400 text-[10px]">-</span>;
    return (
      <div className="flex flex-wrap gap-1">
        {tokens.map((tok) => {
          let bgClass = "bg-slate-100 text-slate-800 font-bold border border-slate-200";
          if (tok === "ADD") bgClass = "bg-emerald-100 text-emerald-900 font-bold border border-emerald-300";
          else if (tok === "DDS" || tok === "DD") bgClass = "bg-green-100 text-green-900 font-bold border border-green-300";
          else if (tok === "PBH" || tok === "BHPRD") bgClass = "bg-amber-100 text-amber-900 font-bold border border-amber-300";
          else if (tok === "PBK" || tok === "BANKEU") bgClass = "bg-blue-100 text-blue-900 font-bold border border-blue-300";
          else if (tok === "PBP" || tok === "BANPROV") bgClass = "bg-indigo-100 text-indigo-900 font-bold border border-indigo-300";
          else if (tok === "PAD") bgClass = "bg-teal-100 text-teal-900 font-bold border border-teal-300";
          return (
            <span key={tok} className={`px-2 py-0.5 rounded text-[10px] ${bgClass}`}>
              {tok}
            </span>
          );
        })}
      </div>
    );
  };

  // Renderer Header Resmi (Persis Gambar 1)
  const renderOfficialSiskeudesHeader = () => (
    <>
      {/* TOP RIGHT LAMPIRAN HEADER */}
      <div className="flex justify-end mb-6 text-[8pt] font-serif leading-tight">
        <div className="w-full max-w-[95mm] text-left space-y-0.5 font-bold uppercase">
          <div>LAMPIRAN</div>
          <div>PERATURAN DESA {kopHeaderData.namaDesa}</div>
          <div>NOMOR : {kopHeaderData.nomorPerdes} TAHUN {kopHeaderData.tahunPerdes}</div>
          <div>TENTANG</div>
          <div>ANGGARAN PENDAPATAN DAN BELANJA DESA</div>
          <div>TAHUN ANGGARAN {kopHeaderData.tahunAnggaran}</div>
        </div>
      </div>

      {/* MAIN CENTERED TITLE */}
      <div className="text-center font-bold mb-6 uppercase space-y-0.5 text-[10pt] font-serif">
        <div>RANCANGAN ANGGARAN PENDAPATAN DAN BELANJA DESA</div>
        <div>PEMERINTAH DESA {kopHeaderData.namaDesa}</div>
        <div>TAHUN ANGGARAN {kopHeaderData.tahunAnggaran}</div>
      </div>
    </>
  );

  // Build pohon Permendagri hanya ketika tab Preview/Table aktif agar Infografis tidak terbebani
  const permendagriPreviewTree = useMemo(() => {
    if (viewMode !== "preview" && !isPreviewFullscreen) return [];
    return buildPermendagriApbdesTree(belanjaList, { usePdfSourceNames: true });
  }, [belanjaList, viewMode, isPreviewFullscreen]);

  const permendagriBaseTableTree = useMemo(() => {
    if (viewMode !== "table") return [];
    return buildPermendagriApbdesTree(belanjaList, { usePdfSourceNames: false });
  }, [belanjaList, viewMode]);

  const permendagriTableTree = useMemo(() => {
    if (viewMode !== "table") return [];
    const q = searchQuery.trim().toLowerCase();
    return permendagriBaseTableTree
      .map((bid) => {
        const subBidangs = bid.subBidangs
          .map((sb) => {
            const kegiatanList = sb.kegiatanList.filter((keg) => {
              const hasFund = keg.anggaran > 0;
              if (!showAllTemplateBelanja && !q && !hasFund) return false;
              if (!q) return true;
              const kegMatch =
                keg.kodeKegiatan.toLowerCase().includes(q) ||
                keg.namaKegiatan.toLowerCase().includes(q) ||
                sb.namaSubBidang.toLowerCase().includes(q) ||
                bid.namaBidang.toLowerCase().includes(q) ||
                keg.sumberDanaText.toLowerCase().includes(q) ||
                keg.jenisList.some((j) => j.jenisName.toLowerCase().includes(q) || j.sumberDanaText.toLowerCase().includes(q));
              return kegMatch;
            });
            return { ...sb, kegiatanList };
          })
          .filter((sb) => sb.kegiatanList.length > 0);
        return { ...bid, subBidangs };
      })
      .filter((bid) => bid.subBidangs.length > 0);
  }, [permendagriBaseTableTree, searchQuery, showAllTemplateBelanja, viewMode]);

  const getPdfSumberCellClass = (jenisCode: string, sumberText: string) => {
    if (!sumberText) return "";
    if (jenisCode === "5.1") return "bg-[#38bdf8] text-black";
    if (jenisCode === "5.4") return "bg-[#fef08a] text-black";
    const tokens = sumberText.split(",").map((s) => s.trim()).filter(Boolean);
    if (tokens.length >= 3) return "bg-[#f8d7da] text-black";
    if (tokens.includes("PBK") && tokens.includes("DD")) return "bg-[#a7f3d0] text-black";
    if (tokens.includes("PBH") && !tokens.includes("ADD")) return "bg-[#fbcfe8] text-black";
    if (tokens.includes("DD") && !tokens.includes("ADD") && !tokens.includes("PBH")) return "bg-[#bbf7d0] text-black";
    return "bg-[#ffc000] text-black";
  };

  const renderOfficialSiskeudesDocumentTable = () => {
    // Dynamic Pendapatan Subtotals
    const padItems = pendapatanList.filter(p => p.kode.startsWith("4.1."));
    const padAnggaran = padItems.reduce((a, b) => a + b.paguAnggaran, 0);

    const transferItems = pendapatanList.filter(p => p.kode.startsWith("4.2."));
    const transferAnggaran = transferItems.reduce((a, b) => a + b.paguAnggaran, 0);

    const lainItems = pendapatanList.filter(p => p.kode.startsWith("4.3."));
    const lainAnggaran = lainItems.reduce((a, b) => a + b.paguAnggaran, 0);

    // Dynamic Pembiayaan Subtotals
    const pembiayaanPenerimaan = pembiayaanList.filter(p => p.type === "PENERIMAAN");
    const pembiayaanPenerimaanAnggaran = pembiayaanPenerimaan.reduce((a, b) => a + b.anggaran, 0);
    const pembiayaanPengeluaran = pembiayaanList.filter(p => p.type === "PENGELUARAN");
    const pembiayaanPengeluaranAnggaran = pembiayaanPengeluaran.reduce((a, b) => a + b.anggaran, 0);
    const pembiayaanNettoPrint = pembiayaanPenerimaanAnggaran - pembiayaanPengeluaranAnggaran;

    return (
      <table className="w-full border-collapse border border-black text-[7.5pt] leading-snug table-fixed font-serif">
        <colgroup>
          <col style={{ width: "3%" }} />
          <col style={{ width: "3%" }} />
          <col style={{ width: "4.5%" }} />
          <col style={{ width: "2.75%" }} />
          <col style={{ width: "2.75%" }} />
          <col style={{ width: "56%" }} />
          <col style={{ width: "16%" }} />
          <col style={{ width: "12%" }} />
        </colgroup>
        <thead className="table-header-group">
          <tr className="bg-[#95d35a] text-center font-bold border-b border-black text-black">
            <th className="border border-black p-1 text-center align-middle font-bold" colSpan={5}>
              KODE REKENING
            </th>
            <th className="border border-black p-1 text-center align-middle font-bold" rowSpan={3}>URAIAN</th>
            <th className="border border-black p-1 text-center align-middle font-bold" rowSpan={3}>ANGGARAN<br />( Rp )</th>
            <th className="border border-black p-1 text-center align-middle font-bold" rowSpan={3}>SUMBER DANA</th>
          </tr>
          <tr className="bg-[#95d35a] text-center font-bold text-[7pt] border-b border-black text-black">
            <th className="border border-black p-0.5 text-center font-bold" colSpan={3}>1</th>
            <th className="border border-black p-0.5 text-center font-bold" colSpan={2}>2</th>
          </tr>
          <tr className="bg-[#95d35a] text-center font-bold text-[7pt] border-b border-black text-black">
            <th className="border border-black p-0.5 text-center font-bold">a</th>
            <th className="border border-black p-0.5 text-center font-bold">b</th>
            <th className="border border-black p-0.5 text-center font-bold">c</th>
            <th className="border border-black p-0.5 text-center font-bold">a</th>
            <th className="border border-black p-0.5 text-center font-bold">b</th>
          </tr>
          <tr className="bg-white text-center font-bold text-[7pt] border-b border-black text-black">
            <td className="border border-black p-0.5 text-center font-bold" colSpan={3}>1</td>
            <td className="border border-black p-0.5 text-center font-bold" colSpan={2}>2</td>
            <td className="border border-black p-0.5 text-center font-bold">3</td>
            <td className="border border-black p-0.5 text-center font-bold">4</td>
            <td className="border border-black p-0.5 text-center font-bold">5</td>
          </tr>
        </thead>
        <tbody>
          {/* --- 4. PENDAPATAN --- */}
          <tr className="font-bold border-b border-black bg-[#95d35a] text-black">
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1 text-center font-mono font-bold">4</td>
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1 uppercase font-bold">PENDAPATAN</td>
            <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(totalAnggaranPendapatan)}</td>
            <td className="border border-black p-1"></td>
          </tr>

          {/* Group 4.1. PAD */}
          <tr className="font-bold border-b border-slate-400 bg-[#eeb32a] text-black">
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1 text-center font-mono">4</td>
            <td className="border border-black p-1 text-center font-mono">1</td>
            <td className="border border-black p-1">Pendapatan Asli Desa</td>
            <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(padAnggaran)}</td>
            <td className="border border-black p-1"></td>
          </tr>
          {padItems.map((p, idx) => (
            <tr key={p.id} className="border-b border-slate-300">
              <td className="border border-black p-1"></td>
              <td className="border border-black p-1"></td>
              <td className="border border-black p-1"></td>
              <td className="border border-black p-1"></td>
              <td className="border border-black p-1"></td>
              <td className="border border-black p-1 pl-3">{idx + 1}. {p.nama}</td>
              <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(p.paguAnggaran)}</td>
              <td className="border border-black p-1 text-center font-bold text-[7pt]">{p.sumberDana}</td>
            </tr>
          ))}

          {/* Group 4.2. Transfer */}
          <tr className="font-bold border-b border-slate-400 bg-[#eeb32a] text-black">
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1 text-center font-mono">4</td>
            <td className="border border-black p-1 text-center font-mono">2</td>
            <td className="border border-black p-1">Transfer</td>
            <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(transferAnggaran)}</td>
            <td className="border border-black p-1"></td>
          </tr>
          {transferItems.map((p, idx) => (
            <tr key={p.id} className="border-b border-slate-300">
              <td className="border border-black p-1"></td>
              <td className="border border-black p-1"></td>
              <td className="border border-black p-1"></td>
              <td className="border border-black p-1"></td>
              <td className="border border-black p-1"></td>
              <td className="border border-black p-1 pl-3">{idx + 1}. {p.nama}</td>
              <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(p.paguAnggaran)}</td>
              <td className="border border-black p-1 text-center font-bold text-[7pt]">{p.sumberDana}</td>
            </tr>
          ))}

          {/* Group 4.3. Lain-lain */}
          <tr className="font-bold border-b border-slate-400 bg-[#eeb32a] text-black">
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1 text-center font-mono">4</td>
            <td className="border border-black p-1 text-center font-mono">3</td>
            <td className="border border-black p-1">Pendapatan Lain-lain</td>
            <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(lainAnggaran)}</td>
            <td className="border border-black p-1"></td>
          </tr>
          {lainItems.map((p, idx) => (
            <tr key={p.id} className="border-b border-slate-300">
              <td className="border border-black p-1"></td>
              <td className="border border-black p-1"></td>
              <td className="border border-black p-1"></td>
              <td className="border border-black p-1"></td>
              <td className="border border-black p-1"></td>
              <td className="border border-black p-1 pl-3">{idx + 1}. {p.nama}</td>
              <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(p.paguAnggaran)}</td>
              <td className="border border-black p-1 text-center font-bold text-[7pt]">{p.sumberDana}</td>
            </tr>
          ))}

          <tr className="font-extrabold border-t-2 border-b-2 border-black bg-[#95d35a] text-black">
            <td className="border border-black p-1 text-center" colSpan={6}>JUMLAH PENDAPATAN</td>
            <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(totalAnggaranPendapatan)}</td>
            <td className="border border-black p-1"></td>
          </tr>

          {/* --- 5. BELANJA (FORMAT PERDES KONSOLIDASI PERMENDAGRI 20/2018: STOP LEVEL JENIS BELANJA) --- */}
          <tr className="font-bold border-b border-black bg-[#95d35a] text-black">
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1 text-center font-mono font-bold">5</td>
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1 uppercase font-bold">BELANJA</td>
            <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(totalAnggaranBelanja)}</td>
            <td className="border border-black p-1"></td>
          </tr>

          {permendagriPreviewTree.map(bid => (
            <React.Fragment key={`bid-${bid.bidangCode}`}>
              {/* Level 1: BIDANG */}
              <tr className="font-bold border-b border-black bg-[#eeb32a] text-black">
                <td className="border border-black p-1 font-mono font-black text-center">{bid.bidangCode}</td>
                <td className="border border-black p-1"></td>
                <td className="border border-black p-1"></td>
                <td className="border border-black p-1"></td>
                <td className="border border-black p-1"></td>
                <td className="border border-black p-1 font-bold">{bid.namaBidang}</td>
                <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(bid.anggaran)}</td>
                <td className="border border-black p-1"></td>
              </tr>

              {bid.subBidangs.map(sb => (
                <React.Fragment key={`sb-${sb.subBidangCode}`}>
                  {/* Level 2: SUB-BIDANG */}
                  <tr className="font-bold border-b border-slate-500 bg-[#f2a996] text-black">
                    <td className="border border-black p-1 font-mono text-center">{sb.partA}</td>
                    <td className="border border-black p-1 font-mono text-center">{sb.partB}</td>
                    <td className="border border-black p-1"></td>
                    <td className="border border-black p-1"></td>
                    <td className="border border-black p-1"></td>
                    <td className="border border-black p-1 font-bold">{sb.namaSubBidang}</td>
                    <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(sb.anggaran)}</td>
                    <td className="border border-black p-1"></td>
                  </tr>

                  {sb.kegiatanList.map(keg => (
                    <React.Fragment key={`keg-${keg.kodeKegiatan}`}>
                      {/* Level 3: KEGIATAN */}
                      <tr className="font-semibold italic border-b border-slate-400 bg-white text-black">
                        <td className="border border-black p-1 font-mono text-center not-italic">{keg.partA}</td>
                        <td className="border border-black p-1 font-mono text-center not-italic">{keg.partB}</td>
                        <td className="border border-black p-1 font-mono text-center not-italic">{keg.partC}</td>
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1 italic">{keg.namaKegiatan}</td>
                        <td className="border border-black p-1 text-right font-mono">{formatAnggaranVal(keg.anggaran)}</td>
                        <td className="border border-black p-1"></td>
                      </tr>

                      {/* Level 4: JENIS BELANJA (Merah - gabungan seluruh sumber dana RKKD, tanpa penjabaran rincian) */}
                      {keg.jenisList.map(jb => (
                        <tr key={`jb-${keg.kodeKegiatan}-${jb.jenisCode}`} className="border-b border-slate-400 text-[#b91c1c]">
                          <td className="border border-black p-1 font-mono text-center text-black">{keg.partA}</td>
                          <td className="border border-black p-1 font-mono text-center text-black">{keg.partB}</td>
                          <td className="border border-black p-1 font-mono text-center text-black">{keg.partC}</td>
                          <td className="border border-black p-1 font-mono text-center">{jb.ak1}</td>
                          <td className="border border-black p-1 font-mono text-center">{jb.ak2}</td>
                          <td className="border border-black p-1 font-medium">{jb.jenisName}</td>
                          <td className="border border-black p-1 text-right font-mono">{formatAnggaranVal(jb.anggaran)}</td>
                          <td className={`border border-black p-1 text-center font-bold text-[7pt] ${getPdfSumberCellClass(jb.jenisCode, jb.sumberDanaText)}`}>
                            {jb.sumberDanaText || ""}
                          </td>
                        </tr>
                      ))}
                    </React.Fragment>
                  ))}
                </React.Fragment>
              ))}
            </React.Fragment>
          ))}

          <tr className="font-extrabold border-t-2 border-b-2 border-black bg-[#95d35a] text-black">
            <td className="border border-black p-1 text-center" colSpan={6}>JUMLAH BELANJA</td>
            <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(totalAnggaranBelanja)}</td>
            <td className="border border-black p-1"></td>
          </tr>

          <tr className="font-extrabold border-b-2 border-black bg-[#eeb32a] text-black">
            <td className="border border-black p-1 text-center" colSpan={6}>SURPLUS / (DEFISIT)</td>
            <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(surplusDefisitAnggaran)}</td>
            <td className="border border-black p-1"></td>
          </tr>

          {/* --- 6. PEMBIAYAAN --- */}
          <tr className="font-bold border-b border-black bg-[#95d35a] text-black">
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1 text-center font-mono font-bold">6</td>
            <td className="border border-black p-1"></td>
            <td className="border border-black p-1 uppercase font-bold">PEMBIAYAAN</td>
            <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(pembiayaanNettoPrint)}</td>
            <td className="border border-black p-1"></td>
          </tr>

          {pembiayaanPenerimaan.length > 0 && (
            <>
              <tr className="font-bold border-b border-slate-400 bg-[#eeb32a] text-black">
                <td className="border border-black p-1"></td>
                <td className="border border-black p-1"></td>
                <td className="border border-black p-1"></td>
                <td className="border border-black p-1 text-center font-mono">6</td>
                <td className="border border-black p-1 text-center font-mono">1</td>
                <td className="border border-black p-1">Penerimaan Pembiayaan</td>
                <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(pembiayaanPenerimaanAnggaran)}</td>
                <td className="border border-black p-1"></td>
              </tr>

              {pembiayaanPenerimaan.map(pem => (
                <tr key={pem.id} className="border-b border-slate-300">
                  <td className="border border-black p-1"></td>
                  <td className="border border-black p-1"></td>
                  <td className="border border-black p-1"></td>
                  <td className="border border-black p-1 text-center font-mono">6</td>
                  <td className="border border-black p-1 text-center font-mono">1</td>
                  <td className="border border-black p-1 pl-3">{pem.nama}</td>
                  <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(pem.anggaran)}</td>
                  <td className="border border-black p-1 text-center font-bold text-[7pt]">{pem.sumberDana || "SILPA"}</td>
                </tr>
              ))}
            </>
          )}

          {pembiayaanPengeluaran.length > 0 && (
            <>
              <tr className="font-bold border-b border-slate-400 bg-[#eeb32a] text-black">
                <td className="border border-black p-1"></td>
                <td className="border border-black p-1"></td>
                <td className="border border-black p-1"></td>
                <td className="border border-black p-1 text-center font-mono">6</td>
                <td className="border border-black p-1 text-center font-mono">2</td>
                <td className="border border-black p-1">Pengeluaran Pembiayaan</td>
                <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(pembiayaanPengeluaranAnggaran)}</td>
                <td className="border border-black p-1"></td>
              </tr>

              {pembiayaanPengeluaran.map(pem => (
                <tr key={pem.id} className="border-b border-slate-300">
                  <td className="border border-black p-1"></td>
                  <td className="border border-black p-1"></td>
                  <td className="border border-black p-1"></td>
                  <td className="border border-black p-1 text-center font-mono">6</td>
                  <td className="border border-black p-1 text-center font-mono">2</td>
                  <td className="border border-black p-1 pl-3">{pem.nama}</td>
                  <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(pem.anggaran)}</td>
                  <td className="border border-black p-1 text-center font-bold text-[7pt]">{pem.sumberDana || "DDS"}</td>
                </tr>
              ))}
            </>
          )}

          <tr className="font-extrabold border-t-2 border-b-2 border-black bg-[#95d35a] text-black">
            <td className="border border-black p-1 text-center" colSpan={6}>JUMLAH PEMBIAYAAN NETTO</td>
            <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(pembiayaanNettoPrint)}</td>
            <td className="border border-black p-1"></td>
          </tr>

          <tr className="font-extrabold border-b-2 border-black bg-[#eeb32a] text-black">
            <td className="border border-black p-1 text-center" colSpan={6}>SISA LEBIH / (KURANG) PEMBIAYAAN ANGGARAN</td>
            <td className="border border-black p-1 text-right font-mono font-bold">{formatAnggaranVal(silpaTahunBerjalan)}</td>
            <td className="border border-black p-1"></td>
          </tr>
        </tbody>
      </table>
    );
  };

  return (
    <div className="space-y-6">
      {/* ------------------------------------------------------------- */}
      {/* 1. TOP SUMMARY CARDS (ON SCREEN VIEW)                         */}
      {/* ------------------------------------------------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 no-print">
        <div className="bg-gradient-to-br from-emerald-50 to-white p-6 rounded-3xl border border-emerald-200 text-slate-900 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Total Pendapatan</span>
            <Coins size={18} className="text-emerald-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">Rp {totalAnggaranPendapatan.toLocaleString("id-ID")}</p>
          <p className="text-[10px] text-emerald-700 font-semibold mt-1">✓ Anggaran Konsolidasi Murni</p>
        </div>

        <div className="bg-gradient-to-br from-sky-50 to-white p-6 rounded-3xl border border-sky-200 text-slate-900 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Total Belanja</span>
            <Banknote size={18} className="text-sky-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">Rp {totalAnggaranBelanja.toLocaleString("id-ID")}</p>
          <p className="text-[10px] text-sky-700 font-semibold mt-1">✓ Total Alokasi Kegiatan RKKD</p>
        </div>

        <div className={`${surplusDefisitAnggaran < 0 ? "bg-gradient-to-br from-rose-50 to-white border-rose-200 text-rose-950" : "bg-gradient-to-br from-teal-50 to-emerald-50 border-emerald-200 text-emerald-950"} border p-6 rounded-3xl shadow-sm relative overflow-hidden`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-xs font-bold uppercase tracking-wider ${surplusDefisitAnggaran < 0 ? "text-rose-700" : "text-emerald-700"}`}>Surplus / (Defisit)</span>
            <TrendingUp size={18} className={surplusDefisitAnggaran < 0 ? "text-rose-600" : "text-emerald-600"} />
          </div>
          <p className="text-2xl font-black">Rp {formatAnggaranVal(surplusDefisitAnggaran)}</p>
          <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[9px] font-black uppercase ${surplusDefisitAnggaran < 0 ? "bg-rose-100 text-rose-800" : "bg-emerald-100 text-emerald-800"}`}>
            {surplusDefisitAnggaran < 0
              ? "Defisit (Ditutup Pembiayaan)"
              : surplusDefisitAnggaran === 0
                ? "Anggaran Berimbang"
                : "Sisa Pagu Belum Terpakai"}
          </span>
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-3xl border border-indigo-200 text-indigo-950 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">SiLPA Tahun Berjalan</span>
            <Calculator size={18} className="text-indigo-600" />
          </div>
          <p className="text-2xl font-black">Rp {silpaTahunBerjalan.toLocaleString("id-ID")}</p>
          <p className="text-[10px] text-indigo-700 font-semibold mt-1">Net Pembiayaan (6.1) + Surplus</p>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 2. TOOLBAR UTAMA & PEMILIH TAMPILAN (INFOGRAFIS / TABEL / PREVIEW) */}
      {/* ------------------------------------------------------------- */}
      <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200/70 shadow-sm no-print space-y-4">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-all cursor-pointer shrink-0"
                aria-label="Kembali"
              >
                <ArrowLeft size={17} />
              </button>
            )}
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-extrabold text-slate-800 text-base flex items-center gap-2">
                  <FileSpreadsheet className="text-emerald-600" size={20} />{" "}
                  {previewOnly
                    ? `Preview & Cetak APBDes TA ${kopHeaderData.tahunAnggaran}`
                    : `Konsolidasi APBDes TA ${kopHeaderData.tahunAnggaran}`}
                </h3>
                <CloudSyncIndicator />
              </div>
              <p className="text-slate-500 text-xs mt-0.5 font-medium">
                Desa {kopHeaderData.namaDesa} • Perdes No. {kopHeaderData.nomorPerdes} Tahun {kopHeaderData.tahunPerdes}
                {previewOnly ? " • Tersinkron otomatis dari inputan RKKD Perencanaan" : ""}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* View Switcher Pills (disembunyikan pada mode Preview-Only Sekdes) */}
            {!previewOnly && (
              <div className="flex flex-wrap items-center bg-slate-100 p-1 rounded-2xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setViewMode("infografis")}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${viewMode === "infografis"
                      ? "bg-blue-600 text-white shadow-sm font-extrabold"
                      : "text-slate-600 hover:text-slate-900"
                    }`}
                >
                  <BarChart3 size={15} /> Infografis
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("table")}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${viewMode === "table"
                      ? "bg-white text-slate-900 shadow-sm font-extrabold"
                      : "text-slate-600 hover:text-slate-900"
                    }`}
                >
                  <Table size={15} /> Tabel Data
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("preview")}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${viewMode === "preview"
                      ? "bg-emerald-600 text-white shadow-sm font-extrabold"
                      : "text-slate-600 hover:text-slate-900"
                    }`}
                >
                  <Eye size={15} /> Preview Dokumen
                </button>
              </div>
            )}

            {viewMode === "preview" && (
              <button
                type="button"
                onClick={() => setIsPreviewFullscreen(true)}
                className="px-3.5 py-2 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                title="Buka Preview Dokumen Layar Penuh"
              >
                <Maximize2 size={14} /> Full Screen
              </button>
            )}

            {!previewOnly && (
              <>
                <button
                  type="button"
                  onClick={() => setShowKopForm((prev) => !prev)}
                  className="px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Edit3 size={14} className="text-emerald-600" />
                  <span>Kop Perdes</span>
                  <ChevronDown size={14} className={`transition-transform ${showKopForm ? "rotate-180" : ""}`} />
                </button>

                <button
                  type="button"
                  onClick={() => setIsAddBelanjaModalOpen(true)}
                  className="px-3.5 py-2 rounded-2xl bg-sky-600 text-white hover:bg-sky-700 text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                >
                  <Plus size={15} /> Tambah Belanja
                </button>

                <button
                  type="button"
                  onClick={handleVerifyCppEngine}
                  disabled={verifyingCpp}
                  className="px-3.5 py-2 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 text-xs font-extrabold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer disabled:opacity-50"
                >
                  <Calculator size={14} /> {verifyingCpp ? "Menghitung..." : "Verifikasi"}
                </button>
              </>
            )}

            <button
              type="button"
              onClick={handleDirectPrint}
              className="px-4 py-2 rounded-2xl bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-extrabold flex items-center gap-1.5 transition-all shadow-md shadow-emerald-600/20 cursor-pointer"
            >
              <Printer size={15} /> Cetak
            </button>
          </div>
        </div>

        {/* Collapsible Form Input Kop Peraturan Desa */}
        {showKopForm && (
          <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs animate-in fade-in duration-150">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Nomor Peraturan Desa</label>
              <input
                type="text"
                value={kopHeaderData.nomorPerdes}
                onChange={(e) => setKopHeaderData({ ...kopHeaderData, nomorPerdes: e.target.value })}
                placeholder="Contoh: 6"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Tahun Perdes</label>
              <input
                type="text"
                value={kopHeaderData.tahunPerdes}
                onChange={(e) => setKopHeaderData({ ...kopHeaderData, tahunPerdes: e.target.value })}
                placeholder="Contoh: 2025"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Tahun Anggaran APBDes</label>
              <input
                type="text"
                value={kopHeaderData.tahunAnggaran}
                onChange={(e) => setKopHeaderData({ ...kopHeaderData, tahunAnggaran: e.target.value })}
                placeholder="Contoh: 2026"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Nama Desa</label>
              <input
                type="text"
                value={kopHeaderData.namaDesa}
                onChange={(e) => setKopHeaderData({ ...kopHeaderData, namaDesa: e.target.value })}
                placeholder="Contoh: CIMANGGU I"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        )}
      </div>

      {cppAuditResult && (
        <div className="no-print bg-emerald-50 text-emerald-950 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 border border-emerald-200 shadow-sm text-xs">
          <div className="flex items-center gap-3">
            <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
            <div>
              <span className="font-black">Audit Presisi {cppAuditResult.executionMode}: </span>
              <span className="text-emerald-800">
                Status <strong className="text-amber-700">{cppAuditResult.balanceStatus}</strong> • SILPA Rp {cppAuditResult.silpa.toLocaleString("id-ID")} • Digest <span className="font-mono text-emerald-700">{cppAuditResult.integrityHash.slice(0, 12)}</span>
              </span>
            </div>
          </div>
          {cppAuditResult.overBudgetSources?.length > 0 && (
            <span className="px-3 py-1 rounded-full bg-rose-100 border border-rose-300 text-rose-800 font-bold">
              Peringatan Over-Pagu: {cppAuditResult.overBudgetSources.map((s) => s.sumber).join(", ")}
            </span>
          )}
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 4. INTERACTIVE VIEW CONTENT (INFOGRAFIS / TABLE / PREVIEW)    */}
      {/* ------------------------------------------------------------- */}
      {viewMode === "infografis" ? (
        <ApbdesInfografisView
          pendapatanList={pendapatanList}
          belanjaList={belanjaList}
          pembiayaanList={pembiayaanList}
          totalPendapatan={totalAnggaranPendapatan}
          totalBelanja={totalAnggaranBelanja}
          surplusDefisit={surplusDefisitAnggaran}
          silpaBerjalan={silpaTahunBerjalan}
          kopHeaderData={kopHeaderData}
          onOpenTable={() => setViewMode("table")}
          onOpenFullscreenPreview={() => {
            setViewMode("preview");
            setIsPreviewFullscreen(true);
          }}
        />
      ) : viewMode === "table" ? (
        <div className="bg-white rounded-[2.5rem] border border-slate-200/80 shadow-sm overflow-hidden no-print">
          {/* Table Filters & Search */}
          <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-50/50">
            <div className="relative w-full md:w-80">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Cari Uraian, Kode Rekening, atau Sumber Dana..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-2xl border border-slate-200 bg-white text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
              {[
                { id: "ALL", label: "Semua APBDes" },
                { id: "PENDAPATAN", label: `4. Pendapatan (${pendapatanList.length})` },
                { id: "BELANJA", label: `5. Belanja (${belanjaList.length})` },
                { id: "PEMBIAYAAN", label: `6. Pembiayaan (${pembiayaanList.length})` }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilterCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${activeFilterCategory === cat.id
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                      : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                    }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sync Success Notice Toast */}
          {showSyncSuccessNotice && (
            <div className="mx-5 mt-4 p-3 bg-emerald-600 text-white font-bold text-xs rounded-2xl flex items-center justify-between shadow-lg animate-in fade-in">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={18} /> Pagu Pendapatan Transfer (ADD, DDS, PBH, PBK, PBP) berhasil disinkronkan dengan RKKD!
              </span>
              <button onClick={() => setShowSyncSuccessNotice(false)} className="text-emerald-200 hover:text-white cursor-pointer">
                <X size={16} />
              </button>
            </div>
          )}

          {/* Dynamic Input Table (Tanpa Kolom Realisasi) */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100/80 text-slate-700 font-extrabold uppercase tracking-wider text-[11px] border-b border-slate-200">
                  <th className="py-3 px-4 w-36">Kode Rekening</th>
                  <th className="py-3 px-4">Uraian / Kegiatan APBDes</th>
                  <th className="py-3 px-4 text-right w-44">Anggaran (Rp)</th>
                  <th className="py-3 px-4 w-32">Sumber Dana</th>
                  <th className="py-3 px-4 text-center w-28">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {/* Render Pendapatan Rows */}
                {(activeFilterCategory === "ALL" || activeFilterCategory === "PENDAPATAN") && (
                  <>
                    <tr className="bg-emerald-50/70 font-bold text-emerald-900 border-t-2 border-emerald-200">
                      <td className="py-2.5 px-4 font-mono font-black">4.</td>
                      <td className="py-2.5 px-4 flex items-center justify-between">
                        <span className="font-extrabold text-emerald-950">PENDAPATAN DESA</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={handleOpenAddPendapatanModal}
                            className="px-2.5 py-1 rounded-xl bg-emerald-600 text-white text-[10px] font-bold flex items-center gap-1 hover:bg-emerald-700 transition-all cursor-pointer shadow-sm"
                          >
                            <Plus size={12} /> Tambah Item Pendapatan
                          </button>
                          <button
                            onClick={handleSyncPendapatanFromRkkd}
                            className="px-2.5 py-1 rounded-xl bg-sky-600 text-white text-[10px] font-bold flex items-center gap-1 hover:bg-sky-700 transition-all cursor-pointer shadow-sm"
                            title="Sinkronkan Pagu Pendapatan dengan Pagu RKKD Masing-masing Sumber Dana"
                          >
                            <RefreshCw size={12} /> Sinkronkan Pagu RKKD
                          </button>
                        </div>
                      </td>
                      <td className="py-2.5 px-4 text-right font-black">Rp {totalAnggaranPendapatan.toLocaleString("id-ID")}</td>
                      <td className="py-2.5 px-4">---</td>
                      <td className="py-2.5 px-4 text-center">---</td>
                    </tr>

                    {pendapatanList
                      .filter(p => !searchQuery || p.nama.toLowerCase().includes(searchQuery.toLowerCase()) || p.kode.includes(searchQuery))
                      .map(p => (
                        <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                          <td className="py-2.5 px-4 font-mono font-bold text-slate-700">{p.kode}</td>
                          <td className="py-2.5 px-4 font-bold text-slate-800">{p.nama}</td>
                          <td className="py-2.5 px-4 text-right font-bold text-emerald-700 font-mono">Rp {p.paguAnggaran.toLocaleString("id-ID")}</td>
                          <td className="py-2.5 px-4">{renderSumberDanaBadge(p.sumberDana)}</td>
                          <td className="py-2.5 px-4 text-center space-x-1">
                            <button
                              onClick={() => handleOpenEditPendapatanModal(p)}
                              className="text-emerald-600 hover:text-emerald-800 p-1 cursor-pointer bg-emerald-50 rounded"
                              title="Edit Anggaran Manual / Ubah Item"
                            >
                              <Edit3 size={14} />
                            </button>
                            <button
                              onClick={() => setPendapatanList(pendapatanList.filter(item => item.id !== p.id))}
                              className="text-rose-400 hover:text-rose-600 p-1 cursor-pointer bg-rose-50 rounded"
                              title="Hapus Item Pendapatan"
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </>
                )}

                {/* Render Belanja Rows (APBDes Konsolidasi Permendagri 20/2018: Bidang -> Sub-Bidang -> Kegiatan -> Jenis Belanja) */}
                {(activeFilterCategory === "ALL" || activeFilterCategory === "BELANJA") && (
                  <>
                    <tr className="bg-rose-50/70 font-bold text-rose-900 border-t-2 border-rose-200">
                      <td className="py-2.5 px-4 font-mono font-black">5.</td>
                      <td className="py-2.5 px-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span>BELANJA DESA (KONSOLIDASI PERDES PERMENDAGRI)</span>
                          <button
                            type="button"
                            onClick={() => setShowAllTemplateBelanja((v) => !v)}
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border transition-colors cursor-pointer ${showAllTemplateBelanja
                                ? "bg-blue-600 text-white border-blue-600"
                                : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                              }`}
                          >
                            {showAllTemplateBelanja ? "Hanya Kegiatan Terisi" : "Tampilkan Semua Template Bidang"}
                          </button>
                        </div>
                      </td>
                      <td className="py-2.5 px-4 text-right font-black">Rp {totalAnggaranBelanja.toLocaleString("id-ID")}</td>
                      <td className="py-2.5 px-4 text-[10px] text-rose-700">Stop Level Jenis</td>
                      <td className="py-2.5 px-4 text-center">---</td>
                    </tr>

                    {permendagriTableTree.map((bidGroup) => (
                      <React.Fragment key={`tbl-bid-${bidGroup.bidangCode}`}>
                        <tr className="bg-amber-100/80 font-extrabold text-amber-950 border-t border-amber-300/80">
                          <td className="py-2 px-4 font-mono font-black">{bidGroup.bidangCode}</td>
                          <td className="py-2 px-4 uppercase tracking-tight text-xs">{bidGroup.namaBidang}</td>
                          <td className="py-2 px-4 text-right font-mono font-black text-amber-950">Rp {bidGroup.anggaran.toLocaleString("id-ID")}</td>
                          <td className="py-2 px-4 text-[10px] font-bold text-amber-800">{bidGroup.subBidangs.length} Sub-Bidang</td>
                          <td className="py-2 px-4 text-center">---</td>
                        </tr>

                        {bidGroup.subBidangs.map((sb) => (
                          <React.Fragment key={`tbl-sb-${sb.subBidangCode}`}>
                            <tr className="bg-rose-100/70 font-bold text-slate-900 border-t border-rose-200/80">
                              <td className="py-1.5 px-4 pl-5 font-mono text-[11px]">{sb.subBidangCode}</td>
                              <td className="py-1.5 px-4 text-xs">{sb.namaSubBidang}</td>
                              <td className="py-1.5 px-4 text-right font-mono font-extrabold">Rp {sb.anggaran.toLocaleString("id-ID")}</td>
                              <td className="py-1.5 px-4 text-[10px] text-slate-600">{sb.kegiatanList.length} Kegiatan</td>
                              <td className="py-1.5 px-4 text-center">---</td>
                            </tr>

                            {sb.kegiatanList.map((keg) => (
                              <React.Fragment key={`tbl-keg-${keg.kodeKegiatan}`}>
                                <tr className="bg-slate-50/90 font-semibold italic text-slate-800 border-t border-slate-200/70">
                                  <td className="py-2 px-4 pl-6 font-mono text-[11px] text-slate-600 not-italic">{keg.kodeKegiatan}</td>
                                  <td className="py-2 px-4 text-xs text-slate-900">{keg.namaKegiatan}</td>
                                  <td className="py-2 px-4 text-right font-mono font-bold text-slate-900 not-italic">
                                    {keg.anggaran > 0 ? `Rp ${keg.anggaran.toLocaleString("id-ID")}` : "-"}
                                  </td>
                                  <td className="py-2 px-4 not-italic"></td>
                                  <td className="py-2 px-4 text-center text-[10px] text-slate-400 not-italic">Kegiatan</td>
                                </tr>

                                {keg.jenisList.map((jb) => (
                                  <tr key={`tbl-jb-${keg.kodeKegiatan}-${jb.jenisCode}`} className="hover:bg-slate-50 transition-colors border-t border-slate-100">
                                    <td className="py-1.5 px-4 pl-8 font-mono">
                                      <span className="font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200 text-[11px]">
                                        {jb.jenisCode}
                                      </span>
                                    </td>
                                    <td className="py-1.5 px-4 pl-6">
                                      <p className="font-semibold text-rose-700 text-xs">{jb.jenisName}</p>
                                    </td>
                                    <td className="py-1.5 px-4 text-right font-bold text-rose-700 font-mono">
                                      {jb.anggaran > 0 ? `Rp ${jb.anggaran.toLocaleString("id-ID")}` : "-"}
                                    </td>
                                    <td className="py-1.5 px-4">{renderSumberDanaBadge(jb.sumberDanaText)}</td>
                                    <td className="py-1.5 px-4 text-center">
                                      {jb.customItemIds.length > 0 ? (
                                        <button
                                          onClick={() => handleDeleteBelanjaItem(jb.customItemIds[0])}
                                          className="text-rose-400 hover:text-rose-600 p-1 cursor-pointer"
                                          title="Hapus Item Tambahan Manual"
                                        >
                                          <Trash2 size={14} />
                                        </button>
                                      ) : jb.anggaran > 0 ? (
                                        <span className="text-[10px] text-emerald-700 font-bold">RKKD</span>
                                      ) : (
                                        <span className="text-[10px] text-slate-300">-</span>
                                      )}
                                    </td>
                                  </tr>
                                ))}
                              </React.Fragment>
                            ))}
                          </React.Fragment>
                        ))}
                      </React.Fragment>
                    ))}
                  </>
                )}

                {/* Render Pembiayaan Rows */}
                {(activeFilterCategory === "ALL" || activeFilterCategory === "PEMBIAYAAN") && (
                  <>
                    <tr className="bg-indigo-50/70 font-bold text-indigo-900 border-t-2 border-indigo-200">
                      <td className="py-2.5 px-4 font-mono font-black">6.</td>
                      <td className="py-2.5 px-4">PEMBIAYAAN DESA (NETTO)</td>
                      <td className="py-2.5 px-4 text-right font-black">Rp {formatAnggaranVal(netPembiayaan)}</td>
                      <td className="py-2.5 px-4">---</td>
                      <td className="py-2.5 px-4 text-center">---</td>
                    </tr>

                    {pembiayaanList.map(p => (
                      <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-2.5 px-4 font-mono font-bold text-indigo-800">{p.kode}</td>
                        <td className="py-2.5 px-4 font-bold text-slate-800">{p.nama}</td>
                        <td className="py-2.5 px-4 text-right font-bold text-indigo-900 font-mono">Rp {p.anggaran.toLocaleString("id-ID")}</td>
                        <td className="py-2.5 px-4"><span className="px-2 py-0.5 rounded text-[10px] bg-indigo-100 text-indigo-800 font-bold">{p.sumberDana || (p.type === "PENERIMAAN" ? "SILPA" : "DDS")}</span></td>
                        <td className="py-2.5 px-4 text-center">---</td>
                      </tr>
                    ))}
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : !isPreviewFullscreen ? (
        /* INLINE DOCUMENT PREVIEW + FULLSCREEN TRIGGER */
        <div className="bg-slate-200/80 p-4 md:p-6 rounded-[2.5rem] border border-slate-300 shadow-inner no-print space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white/90 px-4 py-2.5 rounded-2xl border border-slate-200">
            <span className="text-xs font-black text-slate-800 flex items-center gap-2">
              <Eye size={15} className="text-emerald-600" /> Preview Dokumen Resmi APBDes (Kertas F4 Portrait)
            </span>
            <div className="flex items-center gap-2">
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
                onClick={() => setIsPreviewFullscreen(true)}
                className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
              >
                <Maximize2 size={14} /> Full Screen
              </button>
              <button
                type="button"
                onClick={handleDirectPrint}
                className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
              >
                <Printer size={14} /> Cetak
              </button>
            </div>
          </div>

          <div className="flex justify-center overflow-x-auto py-2">
            <div
              className="bg-white text-black p-[10mm] rounded-sm shadow-2xl border border-slate-300 w-[215.9mm] min-h-[330mm] font-serif text-[8pt] leading-snug shrink-0 box-border origin-top transition-transform"
              style={{ transform: `scale(${previewZoom / 100})` }}
            >
              {renderOfficialSiskeudesHeader()}
              {renderOfficialSiskeudesDocumentTable()}
              <div className="mt-8 flex justify-end text-center font-bold text-[9pt]">
                <div className="w-64 space-y-1 font-serif">
                  <div>{kopHeaderData.kabupaten.toUpperCase()}, {new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</div>
                  <div>KEPALA DESA {kopHeaderData.namaDesa.toUpperCase()}</div>
                  <div className="h-16"></div>
                  <div className="underline uppercase font-extrabold">{kopHeaderData.namaKepalaDesa.toUpperCase()}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* FULLSCREEN PREVIEW MODAL OVERLAY */}
      {isPreviewFullscreen && (
        <div className="fixed inset-0 z-50 bg-slate-200/90 backdrop-blur-md flex flex-col no-print">
          <div className="shrink-0 px-4 sm:px-6 py-3 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-slate-900 shadow-xs">
            <div className="flex items-center gap-3">
              <Eye size={18} className="text-emerald-600" />
              <div>
                <h4 className="text-sm font-black tracking-tight">
                  Preview Layar Penuh — APBDes TA {kopHeaderData.tahunAnggaran} ({kopHeaderData.namaDesa})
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
                onClick={handleDirectPrint}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Printer size={15} /> Cetak
              </button>
              <button
                type="button"
                onClick={() => setIsPreviewFullscreen(false)}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Minimize2 size={15} /> Tutup Full Screen
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-4 sm:p-8 flex justify-center items-start">
            <div
              className="bg-white text-black p-[10mm] rounded-sm shadow-2xl border border-slate-400 w-[215.9mm] min-h-[330mm] font-serif text-[8pt] leading-snug shrink-0 box-border origin-top transition-transform"
              style={{ transform: `scale(${previewZoom / 100})` }}
            >
              {renderOfficialSiskeudesHeader()}
              {renderOfficialSiskeudesDocumentTable()}
              <div className="mt-8 flex justify-end text-center font-bold text-[9pt]">
                <div className="w-64 space-y-1 font-serif">
                  <div>{kopHeaderData.kabupaten.toUpperCase()}, {new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</div>
                  <div>KEPALA DESA {kopHeaderData.namaDesa.toUpperCase()}</div>
                  <div className="h-16"></div>
                  <div className="underline uppercase font-extrabold">{kopHeaderData.namaKepalaDesa.toUpperCase()}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 5. ISOLATED PRINT CONTAINER (SAFE PORTAL FOR F4 PRINTING)       */}
      {/* ------------------------------------------------------------- */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @page {
          size: 215.9mm 330.2mm portrait;
          margin: 0;
        }
        @media screen {
          #apbdes-print-mount-root {
            display: none !important;
          }
        }
        @media print {
          html, body {
            background: #ffffff !important;
            color: #000000 !important;
            height: auto !important;
            min-height: 0 !important;
            max-height: none !important;
            overflow: visible !important;
            position: static !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          body > *:not(.siskeudes-print-portal-mount):not([id*="print-mount-root"]):not(#siskeudes-official-print-document) {
            display: none !important;
          }

          #apbdes-print-mount-root {
            display: block !important;
            visibility: visible !important;
          }

          #siskeudes-official-print-document {
            display: block !important;
            visibility: visible !important;
            position: static !important;
            float: none !important;
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
            margin: 0 auto !important;
            padding: 0 !important;
            background: #ffffff !important;
            color: #000000 !important;
            height: auto !important;
            max-height: none !important;
            overflow: visible !important;
            box-shadow: none !important;
            border: none !important;
            font-family: Cambria, "Times New Roman", Times, serif !important;
          }

          #siskeudes-official-print-document table {
            display: table !important;
            width: 100% !important;
            border-collapse: collapse !important;
            table-layout: fixed !important;
          }

          #siskeudes-official-print-document tr {
            display: table-row !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }

          #siskeudes-official-print-document thead {
            display: table-header-group !important;
          }

          #siskeudes-official-print-document tbody {
            display: table-row-group !important;
          }

          #siskeudes-official-print-document td, 
          #siskeudes-official-print-document th {
            display: table-cell !important;
            border-color: #000000 !important;
            word-break: break-word !important;
            overflow-wrap: break-word !important;
          }
        }
        `
      }} />

      <SafePrintPortal portalId="apbdes-print-mount-root" enablePageFrame lazyOnPrintOnly={viewMode !== "preview" && !isPreviewFullscreen}>
        <div id="siskeudes-official-print-document">
          <div
            className="bg-white mx-auto text-black font-serif text-[8pt] leading-snug box-border w-full"
            style={{
              width: "100%",
              margin: "0 auto",
              fontFamily: "Cambria, 'Times New Roman', serif",
              color: "#000"
            }}
          >
            {/* HEADER RESMI SISKEUDES */}
            {renderOfficialSiskeudesHeader()}

            {/* TABLE RESMI SISKEUDES PER FORMAT LAMPIRAN 1 (5 KOLOM, TANPA REALISASI) */}
            {renderOfficialSiskeudesDocumentTable()}

            {/* SIGNATURE BLOCK */}
            <div className="mt-8 flex justify-end text-center font-bold text-[9pt] avoid-break">
              <div className="w-64 space-y-1 font-serif">
                <div>{kopHeaderData.kabupaten.toUpperCase()}, {new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</div>
                <div>KEPALA DESA {kopHeaderData.namaDesa.toUpperCase()}</div>
                <div className="h-16"></div>
                <div className="underline uppercase font-extrabold">{kopHeaderData.namaKepalaDesa.toUpperCase()}</div>
              </div>
            </div>
          </div>
        </div>
      </SafePrintPortal>

      {/* ------------------------------------------------------------- */}
      {/* 6. MODAL TAMBAH BELANJA APBDES WITH KODE REKENING AUTO-FILL    */}
      {/* ------------------------------------------------------------- */}
      {isAddBelanjaModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-100 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-extrabold text-slate-800 text-base flex items-center gap-2">
                <Plus size={18} className="text-emerald-600" /> Tambah Item Belanja APBDes
              </h3>
              <button onClick={() => setIsAddBelanjaModalOpen(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateBelanjaItem} className="space-y-3 text-xs">
              <div className="space-y-2 bg-emerald-50/60 p-3 rounded-2xl border border-emerald-200">
                <div>
                  <label className="block font-bold text-slate-800 text-[11px] mb-1">⚡ Auto-fill Kode Bidang & Kegiatan (SiskeuDes Kab. Bogor)</label>
                  <select
                    onChange={(e) => {
                      const selectedId = e.target.value;
                      if (!selectedId) return;
                      const found = savedKodeKegiatan.find(k => k.id === selectedId);
                      if (found) {
                        const bCode = found.kodeBidang.replace(/^0/, "") as any;
                        setNewBidangCode(["1", "2", "3", "4", "5"].includes(bCode) ? bCode : "1");
                        setNewSubBidangCode(formatKodeKegiatanForApbdes(found.kodeSubBidang));
                        setNewSubBidangName(found.namaSubBidang);
                        setNewKodeRekeningKegiatan(formatKodeKegiatanForApbdes(found.kodeKegiatan));
                        setNewUraianSubKegiatan(found.namaKegiatan);
                        if (found.itemCodes && found.itemCodes.length > 0) {
                          const firstCode = found.itemCodes[0];
                          setNewKodeRekeningRincian(firstCode);
                          setNewJenisBelanjaKode(firstCode.startsWith("5.1") ? "5.1." : firstCode.startsWith("5.3") ? "5.3." : firstCode.startsWith("5.4") ? "5.4." : "5.2.");
                        }
                      }
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-emerald-300 bg-white text-xs font-bold text-emerald-900"
                  >
                    <option value="">-- Pilih dari Master Parameter Kegiatan ({savedKodeKegiatan.length} Items) --</option>
                    {savedKodeKegiatan.map(k => (
                      <option key={k.id} value={k.id}>
                        [{k.kodeKegiatan}] {k.namaKegiatan}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-800 text-[11px] mb-1">📒 Auto-fill Kode Rekening Belanja (4-Level)</label>
                  <select
                    onChange={(e) => {
                      const selectedId = e.target.value;
                      if (!selectedId) return;
                      const found = savedRekeningApbdes.find(r => r.id === selectedId);
                      if (found) {
                        setNewKodeRekeningRincian(found.kode);
                        setNewUraian(found.uraian);
                        setNewJenisBelanjaKode(found.kode.startsWith("5.1") ? "5.1." : found.kode.startsWith("5.3") ? "5.3." : found.kode.startsWith("5.4") ? "5.4." : "5.2.");
                      }
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-purple-300 bg-white text-xs font-bold text-purple-900"
                  >
                    <option value="">-- Pilih Item Rekening Belanja 4-Level ({savedRekeningApbdes.length} Item) --</option>
                    {savedRekeningApbdes.map(r => (
                      <option key={r.id} value={r.id}>
                        [{r.kode}] {r.uraian}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-800 text-[11px] mb-1">🎯 Auto-fill Kegiatan & Output Standar</label>
                  <select
                    onChange={(e) => {
                      const selectedId = e.target.value;
                      if (!selectedId) return;
                      const found = savedKodeRekening.find(k => k.id === selectedId);
                      if (found) {
                        const bCode = found.kodeBidang.replace(/^0/, "") as any;
                        setNewBidangCode(["1", "2", "3", "4", "5"].includes(bCode) ? bCode : "1");
                        setNewSubBidangCode(formatKodeKegiatanForApbdes(found.kodeSubBidang));
                        setNewSubBidangName(found.namaSubBidang);
                        setNewKodeRekeningKegiatan(formatKodeKegiatanForApbdes(found.kodeKegiatan));
                        setNewUraianSubKegiatan(found.namaKegiatan);
                        setNewUraian(found.uraianOutput);
                      }
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-blue-300 bg-white text-xs font-bold text-blue-900"
                  >
                    <option value="">-- Pilih dari Master Parameter Kode Output ({savedKodeRekening.length} Items) --</option>
                    {savedKodeRekening.map(k => (
                      <option key={k.id} value={k.id}>
                        [{k.kodeOutput}] {k.uraianOutput} - {k.namaKegiatan}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Bidang APBDes</label>
                  <select
                    value={newBidangCode}
                    onChange={(e) => {
                      const b = e.target.value as "1" | "2" | "3" | "4" | "5";
                      setNewBidangCode(b);
                      setNewSubBidangCode(`${b}.1`);
                      setNewKodeRekeningKegiatan(`${b}.1.01`);
                      setNewUraianSubKegiatan("");
                    }}
                    className="w-full p-2.5 rounded-xl border font-bold"
                  >
                    <option value="1">1. Penyelenggaraan Pemdes</option>
                    <option value="2">2. Pembangunan Desa</option>
                    <option value="3">3. Pembinaan Kemasyarakatan</option>
                    <option value="4">4. Pemberdayaan Masyarakat</option>
                    <option value="5">5. Penanggulangan Bencana/BLT</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Jenis Belanja</label>
                  <select
                    value={newJenisBelanjaKode}
                    onChange={(e) => setNewJenisBelanjaKode(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border font-bold"
                  >
                    <option value="5.1.">5.1. Belanja Pegawai</option>
                    <option value="5.2.">5.2. Belanja Barang dan Jasa</option>
                    <option value="5.3.">5.3. Belanja Modal</option>
                    <option value="5.4.">5.4. Belanja Tidak Terduga</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Kode Rekening Rincian (e.g. 5.1.1.01.)</label>
                <input
                  type="text"
                  value={newKodeRekeningRincian}
                  onChange={(e) => setNewKodeRekeningRincian(e.target.value)}
                  placeholder="Contoh: 5.1.1.01."
                  className="w-full p-2.5 rounded-xl border font-mono font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Nama Uraian Kegiatan APBDes *</label>
                <input
                  type="text"
                  required
                  value={newUraianSubKegiatan}
                  onChange={(e) => setNewUraianSubKegiatan(e.target.value)}
                  placeholder="Contoh: Penyediaan Penghasilan Tetap dan Tunjangan Kepala Desa"
                  className="w-full p-2.5 rounded-xl border font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Rincian Uraian Belanja *</label>
                <input
                  type="text"
                  required
                  value={newUraian}
                  onChange={(e) => setNewUraian(e.target.value)}
                  placeholder="Contoh: Penghasilan Tetap Kepala Desa"
                  className="w-full p-2.5 rounded-xl border font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Anggaran Pagu (Rp) *</label>
                <input
                  type="number"
                  value={newAnggaran || ""}
                  onChange={(e) => setNewAnggaran(Number(e.target.value))}
                  placeholder="0"
                  className="w-full p-2.5 rounded-xl border font-mono font-bold text-emerald-700"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Sumber Dana (Tunggal)</label>
                <select
                  value={newSumberDana}
                  onChange={(e) => setNewSumberDana(e.target.value)}
                  className="w-full p-2.5 rounded-xl border font-bold"
                >
                  {savedSumberDana.map(s => (
                    <option key={s.id} value={s.kode}>
                      {s.kode} - {s.nama}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t">
                <button type="button" onClick={() => setIsAddBelanjaModalOpen(false)} className="px-4 py-2 rounded-xl border text-slate-600 font-bold cursor-pointer">Batal</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-bold flex items-center gap-1.5 cursor-pointer shadow-md"><Save size={14} /> Simpan ke APBDes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 7. MODAL TAMBAH / EDIT ITEM PENDAPATAN (MANUAL BUDGET & SYNC)  */}
      {/* ------------------------------------------------------------- */}
      {isAddPendapatanModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-extrabold text-slate-800 text-base flex items-center gap-2">
                <Coins size={18} className="text-emerald-600" /> {editingPendapatanId ? "Edit Item Pendapatan APBDes" : "Tambah Item Pendapatan APBDes"}
              </h3>
              <button onClick={() => setIsAddPendapatanModalOpen(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSavePendapatanItem} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Kode Rekening Pendapatan *</label>
                <input
                  type="text"
                  required
                  value={pendapatanKodeInput}
                  onChange={(e) => setPendapatanKodeInput(e.target.value)}
                  placeholder="Contoh: 4.1.1.01. atau 4.2.3.01."
                  className="w-full p-2.5 rounded-xl border font-mono font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Nama Uraian Pendapatan *</label>
                <input
                  type="text"
                  required
                  value={pendapatanNamaInput}
                  onChange={(e) => setPendapatanNamaInput(e.target.value)}
                  placeholder="Contoh: Hasil Usaha Desa / Alokasi Dana Desa"
                  className="w-full p-2.5 rounded-xl border font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Sumber Dana (Tunggal)</label>
                <select
                  value={pendapatanSumberDanaInput}
                  onChange={(e) => setPendapatanSumberDanaInput(e.target.value)}
                  className="w-full p-2.5 rounded-xl border font-bold"
                >
                  {savedSumberDana.map(s => (
                    <option key={s.id} value={s.kode}>
                      {s.kode} - {s.nama}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Anggaran Pagu (Rp) - Ketik Manual *</label>
                <input
                  type="number"
                  required
                  value={pendapatanPaguInput || ""}
                  onChange={(e) => setPendapatanPaguInput(Number(e.target.value))}
                  placeholder="0"
                  className="w-full p-2.5 rounded-xl border font-mono font-extrabold text-emerald-700 text-sm focus:ring-2 focus:ring-emerald-500"
                />
                <p className="text-[10px] text-slate-500 mt-1 font-medium">
                  💡 Anggaran ini dapat diketik manual atau disinkronkan langsung dari fitur RKKD (ADD, DD, BHPRD, Bankeu).
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t">
                <button type="button" onClick={() => setIsAddPendapatanModalOpen(false)} className="px-4 py-2 rounded-xl border text-slate-600 font-bold cursor-pointer">Batal</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-bold flex items-center gap-1.5 cursor-pointer shadow-md"><Save size={14} /> Simpan Item Pendapatan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
