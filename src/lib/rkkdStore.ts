// Helper store for Real-time RKKD Pagu & Belanja Synchronization with APBDes & RKP Desa (SiskeuDes)
import {
  getSavedKodeKegiatanList,
  getSavedRekeningApbdesList,
  type KodeKegiatanItem,
  type RekeningApbdesItem,
} from "./kodeRekeningData";

export interface RkkdPaguData {
  ADD: number;
  DDS: number;
  PBH: number;
  PBK: number;
  PBP: number;
}

export type RkkdSourceKey = keyof RkkdPaguData;
export type PolaPelaksanaan = "SWAKELOLA" | "KERJA_SAMA" | "PIHAK_KETIGA";

export interface RkkdSyncedBelanjaItem {
  id: string;
  bidangNo: string; // "01" | "02" | "03" | "04" | "05" | "06" (atau "1"-"5")
  bidangName: string;
  subBidangCode?: string;
  subBidangName: string;
  kodeKegiatan?: string; // e.g. "02.03.10"
  namaKegiatanSiskeudes?: string;
  kodeRekeningBelanja?: string; // e.g. "5.3.5.03."
  uraianRekeningBelanja?: string;
  kegiatan: string;
  lokasi?: string;
  volume?: string;
  sasaranManfaat?: string;
  waktuPelaksanaan?: string;
  polaPelaksanaan?: PolaPelaksanaan;
  anggaran: number;
  sumberDana: RkkdSourceKey | "PAD";
}

export type RkkdBelanjaStoreData = Record<RkkdSourceKey, RkkdSyncedBelanjaItem[]>;

export const DEFAULT_RKKD_PAGU: RkkdPaguData = {
  ADD: 946131968,
  DDS: 1530900000,
  PBH: 580468289,
  PBK: 1500000000,
  PBP: 130000000,
};

const STORAGE_KEY = "rkkd_pagu_store_v1";
const BELANJA_STORAGE_KEY = "rkkd_belanja_store_v1";

export interface SiskeudesBidangOption {
  bidangNo: string;
  bidangName: string;
  subBidangCode?: string;
  subBidangName: string;
}

/**
 * Daftar resmi Bidang & Sub Bidang SiskeuDes (Pemendagri 20/2018) untuk
 * pemetaan RKKD (ADD, DD, BHPRD, BANKEU, BANPROV) ke RKP Desa & APBDes.
 */
export const SISKEUDES_BIDANG_OPTIONS: SiskeudesBidangOption[] = [
  { bidangNo: "01", bidangName: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.01", subBidangName: "Sub Bidang Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa" },
  { bidangNo: "01", bidangName: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.02", subBidangName: "Sub Bidang Sarana dan Prasarana Pemerintahan Desa" },
  { bidangNo: "01", bidangName: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.03", subBidangName: "Sub Bidang Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan" },
  { bidangNo: "01", bidangName: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.04", subBidangName: "Sub Bidang Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan" },
  { bidangNo: "01", bidangName: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA", subBidangCode: "01.05", subBidangName: "Sub Bidang Pertanahan" },
  { bidangNo: "02", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "02.01", subBidangName: "Sub Bidang Pendidikan" },
  { bidangNo: "02", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "02.02", subBidangName: "Sub Bidang Kesehatan" },
  { bidangNo: "02", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "02.03", subBidangName: "Sub Bidang Pekerjaan Umum dan Penataan Ruang" },
  { bidangNo: "02", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "02.04", subBidangName: "Sub Bidang Kawasan Permukiman" },
  { bidangNo: "02", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "02.05", subBidangName: "Sub Bidang Kehutanan dan Lingkungan Hidup" },
  { bidangNo: "02", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "02.06", subBidangName: "Sub Bidang Perhubungan, Komunikasi, dan Informatika" },
  { bidangNo: "02", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "02.07", subBidangName: "Sub Bidang Energi dan Sumber Daya Mineral" },
  { bidangNo: "02", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangCode: "02.08", subBidangName: "Sub Bidang Pariwisata" },
  { bidangNo: "03", bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN DESA", subBidangCode: "03.01", subBidangName: "Sub Bidang Ketenteraman, Ketertiban Umum, dan Perlindungan Masyarakat" },
  { bidangNo: "03", bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN DESA", subBidangCode: "03.02", subBidangName: "Sub Bidang Kebudayaan dan Keagamaan" },
  { bidangNo: "03", bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN DESA", subBidangCode: "03.03", subBidangName: "Sub Bidang Kepemudaan dan Olah Raga" },
  { bidangNo: "03", bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN DESA", subBidangCode: "03.04", subBidangName: "Sub Bidang Kelembagaan Masyarakat" },
  { bidangNo: "04", bidangName: "BIDANG PEMBERDAYAAN MASYARAKAT DESA", subBidangCode: "04.01", subBidangName: "Sub Bidang Kelautan dan Perikanan" },
  { bidangNo: "04", bidangName: "BIDANG PEMBERDAYAAN MASYARAKAT DESA", subBidangCode: "04.02", subBidangName: "Sub Bidang Pertanian dan Peternakan" },
  { bidangNo: "04", bidangName: "BIDANG PEMBERDAYAAN MASYARAKAT DESA", subBidangCode: "04.03", subBidangName: "Sub Bidang Peningkatan Kapasitas Aparatur Desa" },
  { bidangNo: "04", bidangName: "BIDANG PEMBERDAYAAN MASYARAKAT DESA", subBidangCode: "04.04", subBidangName: "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga" },
  { bidangNo: "04", bidangName: "BIDANG PEMBERDAYAAN MASYARAKAT DESA", subBidangCode: "04.05", subBidangName: "Sub Bidang Koperasi, Usaha Mikro Kecil dan Menengah (UMKM)" },
  { bidangNo: "04", bidangName: "BIDANG PEMBERDAYAAN MASYARAKAT DESA", subBidangCode: "04.06", subBidangName: "Sub Bidang Dukungan Penanaman Modal" },
  { bidangNo: "04", bidangName: "BIDANG PEMBERDAYAAN MASYARAKAT DESA", subBidangCode: "04.07", subBidangName: "Sub Bidang Perdagangan dan Perindustrian" },
  { bidangNo: "05", bidangName: "BIDANG PENANGGULANGAN BENCANA, KEADAAN DARURAT DAN MENDESAK DESA", subBidangCode: "05.01", subBidangName: "Sub Bidang Penanggulangan Bencana" },
  { bidangNo: "05", bidangName: "BIDANG PENANGGULANGAN BENCANA, KEADAAN DARURAT DAN MENDESAK DESA", subBidangCode: "05.02", subBidangName: "Sub Bidang Keadaan Darurat" },
  { bidangNo: "05", bidangName: "BIDANG PENANGGULANGAN BENCANA, KEADAAN DARURAT DAN MENDESAK DESA", subBidangCode: "05.03", subBidangName: "Sub Bidang Keadaan Mendesak" },
  { bidangNo: "06", bidangName: "PEMBIAYAAN", subBidangCode: "06.02", subBidangName: "Pengeluaran Pembiayaan / Penyertaan Modal Desa" },
];

export function formatKodeKegiatanForApbdes(kodeKegiatan: string): string {
  const parts = (kodeKegiatan || "").split(".").filter(Boolean);
  if (parts.length === 0) return "";
  return parts.map((p) => String(parseInt(p, 10) || 0)).join(".");
}

export function getMasterBidangOptions(): Array<{ bidangNo: string; bidangName: string }> {
  const kegiatanList = getSavedKodeKegiatanList();
  const map = new Map<string, string>();
  SISKEUDES_BIDANG_OPTIONS.forEach((b) => {
    if (!map.has(b.bidangNo)) map.set(b.bidangNo, b.bidangName);
  });
  kegiatanList.forEach((k: KodeKegiatanItem) => {
    const bNo = String(k.kodeBidang || "").padStart(2, "0");
    if (bNo && !map.has(bNo)) map.set(bNo, k.namaBidang);
  });
  return Array.from(map.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([bidangNo, bidangName]) => ({ bidangNo, bidangName }));
}

export function getMasterSubBidangOptions(bidangNo?: string): SiskeudesBidangOption[] {
  const kegiatanList = getSavedKodeKegiatanList();
  const map = new Map<string, SiskeudesBidangOption>();
  SISKEUDES_BIDANG_OPTIONS.forEach((o) => {
    map.set(`${o.bidangNo}::${o.subBidangCode || o.subBidangName}`, o);
  });
  kegiatanList.forEach((k: KodeKegiatanItem) => {
    const bNo = String(k.kodeBidang || "").padStart(2, "0");
    const key = `${bNo}::${k.kodeSubBidang || k.namaSubBidang}`;
    if (!map.has(key)) {
      map.set(key, {
        bidangNo: bNo,
        bidangName: k.namaBidang,
        subBidangCode: k.kodeSubBidang,
        subBidangName: k.namaSubBidang,
      });
    }
  });
  return Array.from(map.values())
    .filter((o) => !bidangNo || o.bidangNo === bidangNo.padStart(2, "0"))
    .sort((a, b) => (a.subBidangCode || a.subBidangName).localeCompare(b.subBidangCode || b.subBidangName));
}

export function getMasterKegiatanOptions(bidangNo?: string, subBidangCode?: string, subBidangName?: string): KodeKegiatanItem[] {
  const kegiatanList = getSavedKodeKegiatanList();
  return kegiatanList
    .filter((k: KodeKegiatanItem) => {
      if (bidangNo && k.kodeBidang.padStart(2, "0") !== bidangNo.padStart(2, "0")) return false;
      if (subBidangCode && k.kodeSubBidang !== subBidangCode) {
        if (!subBidangName || k.namaSubBidang.toLowerCase() !== subBidangName.toLowerCase()) {
          return false;
        }
      }
      return true;
    })
    .sort((a, b) => a.kodeKegiatan.localeCompare(b.kodeKegiatan));
}

export function getMasterBelanjaRekeningOptions(): RekeningApbdesItem[] {
  return getSavedRekeningApbdesList()
    .filter((r: RekeningApbdesItem) => r.kategoriAkun === "5. BELANJA" && r.level >= 4)
    .sort((a, b) => a.kode.localeCompare(b.kode));
}

export function suggestRekeningBelanjaFromText(
  kegiatanText: string,
  bidangNo: string,
  kodeKegiatan?: string
): { kodeRekeningBelanja: string; uraianRekeningBelanja: string } {
  const k = (kegiatanText || "").toUpperCase();
  const belanjaList = getMasterBelanjaRekeningOptions();
  const findByCode = (kode: string, fallbackUraian: string) => {
    const cleanKode = kode.endsWith(".") ? kode : `${kode}.`;
    const found = belanjaList.find((r) => r.kode === cleanKode || r.kode.replace(/\.$/, "") === cleanKode.replace(/\.$/, ""));
    return {
      kodeRekeningBelanja: found?.kode || cleanKode,
      uraianRekeningBelanja: found?.uraian || fallbackUraian,
    };
  };

  if (bidangNo === "05" || k.includes("BLT") || k.includes("MENDESAK") || k.includes("BENCANA") || k.includes("DARURAT")) {
    return findByCode("5.4.1.01.", "Belanja Tidak Terduga (Bencana, Darurat & Mendesak / BLT)");
  }
  if (bidangNo === "01") {
    if (k.includes("BPJS") || k.includes("JAMINAN SOSIAL")) {
      if (k.includes("KEPALA DESA") || k.includes("KADES")) return findByCode("5.1.3.01.", "Jaminan Sosial Kepala Desa (BPJS)");
      if (k.includes("BPD")) return findByCode("5.1.4.02.", "Jaminan Sosial Ketenagakerjaan BPD");
      return findByCode("5.1.3.02.", "Jaminan Sosial Perangkat Desa (BPJS)");
    }
    if (k.includes("KEPALA DESA") || /\bKADES\b/.test(k)) {
      if (k.includes("THR") || k.includes("HARI RAYA")) return findByCode("5.1.1.99.", "Penerimaan Lain-Lain Kepala Desa yang Sah (THR)");
      if (k.includes("TUNJANGAN")) return findByCode("5.1.1.02.", "Tunjangan Kepala Desa");
      return findByCode("5.1.1.01.", "Penghasilan Tetap Kepala Desa");
    }
    if (k.includes("PERANGKAT") || k.includes("SEKRETARIS") || /\bKASI\b/.test(k) || /\bKAUR\b/.test(k) || k.includes("DUSUN") || /\bKADUS\b/.test(k)) {
      if (k.includes("THR") || k.includes("HARI RAYA")) return findByCode("5.1.2.99.", "Penerimaan Lain-Lain Perangkat Desa yang Sah (THR)");
      if (k.includes("TUNJANGAN")) return findByCode("5.1.2.02.", "Tunjangan Perangkat Desa");
      return findByCode("5.1.2.01.", "Penghasilan Tetap Perangkat Desa");
    }
    if (k.includes("BPD")) {
      if (k.includes("OPERASIONAL") || k.includes("ATK") || k.includes("RAPAT")) return findByCode("5.2.1.01.", "Belanja Alat Tulis Kantor dan Benda Pos");
      if (k.includes("THR") || k.includes("HARI RAYA")) return findByCode("5.1.4.99.", "Tunjangan Kinerja / Penerimaan Lain BPD");
      return findByCode("5.1.4.01.", "Tunjangan Kedudukan BPD");
    }
    if (/\bRT\b/.test(k) || /\bRW\b/.test(k) || k.includes("RT/RW")) {
      return findByCode("5.2.5.07.", "Belanja Insentif / Operasional RT / RW");
    }
    if (k.includes("ATK")) return findByCode("5.2.1.01.", "Belanja Alat Tulis Kantor dan Benda Pos");
    if (k.includes("LISTRIK")) return findByCode("5.2.5.01.", "Belanja Jasa Langganan Listrik");
    if (k.includes("INTERNET") || k.includes("INDIHOME") || k.includes("WIFI")) return findByCode("5.2.5.04.", "Belanja Jasa Langganan Telepon / Internet / Paket Data");
    if (k.includes("KOMPUTER") || k.includes("LAPTOP") || k.includes("PRINTER")) return findByCode("5.3.2.03.", "Belanja Modal Peralatan Komputer");
    if (k.includes("GEDUNG") || k.includes("KANTOR") || k.includes("REHAB")) return findByCode("5.3.4.03.", "Belanja Modal Gedung, Bangunan, Taman - Bahan Baku/Material");
    return findByCode("5.2.5.90.", "Belanja Operasional Perkantoran Lainnya");
  }

  if (k.includes("JEMBATAN")) return findByCode("5.3.6.03.", "Belanja Modal Jembatan - Bahan Baku/Material");
  if (k.includes("DRAINASE") || k.includes("TPT") || k.includes("DPT") || k.includes("IRIGASI") || k.includes("GORONG") || k.includes("TURAP")) {
    return findByCode("5.3.7.03.", "Belanja Modal Irigasi / Embung / Air Sungai / Drainase - Bahan Baku/Material");
  }
  if (k.includes("PJU") || k.includes("AIR BERSIH") || k.includes("SUMUR") || k.includes("SAB")) {
    return findByCode("5.3.8.03.", "Belanja Modal Bahan Baku / Material Jaringan / Instalasi");
  }
  if (k.includes("PEMELIHARAAN JALAN")) return findByCode("5.2.6.04.", "Belanja Pemeliharaan Jalan");
  if (k.includes("JALAN") || k.includes("JALING") || k.includes("HOTMIX") || k.includes("BETON") || k.includes("ASPAL") || k.includes("RABAT") || kodeKegiatan === "02.03.10" || kodeKegiatan === "02.03.11") {
    return findByCode("5.3.5.03.", "Belanja Modal Jalan / Prasarana Jalan - Bahan Baku/Material");
  }
  if (k.includes("GEDUNG") || k.includes("POSYANDU") && (k.includes("BANGUN") || k.includes("REHAB")) || k.includes("MCK") || k.includes("RUTILAHU") || k.includes("RTLH") || k.includes("MADRASAH") && (k.includes("BANGUN") || k.includes("REHAB"))) {
    return findByCode("5.3.4.03.", "Belanja Modal Gedung, Bangunan dan Taman - Bahan Baku/Material");
  }
  if (k.includes("INSENTIF") || k.includes("KADER") || k.includes("KPM") || k.includes("GURU NGAJI") || k.includes("LINMAS")) {
    return findByCode("5.2.2.03.", "Belanja Jasa Honorarium / Insentif Pelayanan Masyarakat");
  }
  if (k.includes("STUNTING") || k.includes("PMT") || k.includes("MAKAN")) {
    return findByCode("5.2.1.06.", "Belanja Barang Konsumsi (Makan dan Minum)");
  }
  if (k.includes("PELATIHAN") || k.includes("BIMTEK") || k.includes("PENYULUHAN")) {
    return findByCode("5.2.2.04.", "Belanja Jasa Honorarium Ahli / Profesi / Konsultan / Narasumber");
  }
  if (k.includes("PENGADAAN") || k.includes("SARANA")) {
    return findByCode("5.3.2.06.", "Belanja Modal Peralatan Alat Ukur / Alat Kesehatan");
  }
  return findByCode("5.2.2.01.", "Belanja Jasa Honorarium Tim Pelaksana Kegiatan");
}

/**
 * Pemetaan otomatis kegiatan RKKD (ADD, DD, BHPRD, BANKEU, BANPROV)
 * ke Bidang & Sub Bidang resmi SiskeuDes agar RKP Desa dan APBDes tersinkron 100%.
 */
export function classifyRkkdToSiskeudes(
  kegiatan: string,
  sumberDana: RkkdSourceKey | "PAD"
): {
  bidangNo: string;
  bidangName: string;
  subBidangCode: string;
  subBidangName: string;
  kodeKegiatan: string;
  namaKegiatanSiskeudes: string;
  kodeRekeningBelanja: string;
  uraianRekeningBelanja: string;
  sasaranManfaat: string;
  waktuPelaksanaan: string;
  polaPelaksanaan: PolaPelaksanaan;
} {
  const k = (kegiatan || "").toUpperCase();
  const buildResult = (
    bidangNo: string,
    bidangName: string,
    subBidangCode: string,
    subBidangName: string,
    kodeKegiatan: string,
    fallbackNamaKeg: string,
    sasaranManfaat: string,
    waktuPelaksanaan: string,
    polaPelaksanaan: PolaPelaksanaan = "SWAKELOLA"
  ) => {
    const kegList = getSavedKodeKegiatanList();
    const matchedKeg = kegList.find((item) => item.kodeKegiatan === kodeKegiatan);
    const rek = suggestRekeningBelanjaFromText(kegiatan, bidangNo, kodeKegiatan);
    return {
      bidangNo,
      bidangName,
      subBidangCode,
      subBidangName,
      kodeKegiatan: matchedKeg?.kodeKegiatan || kodeKegiatan,
      namaKegiatanSiskeudes: matchedKeg?.namaKegiatan || fallbackNamaKeg,
      kodeRekeningBelanja: rek.kodeRekeningBelanja,
      uraianRekeningBelanja: rek.uraianRekeningBelanja,
      sasaranManfaat,
      waktuPelaksanaan,
      polaPelaksanaan,
    };
  };

  // 05. BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK DESA
  if (k.includes("BLT") || k.includes("MENDESAK")) {
    return buildResult(
      "05",
      "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK DESA",
      "05.03",
      "Sub Bidang Keadaan Mendesak",
      "05.03.00",
      "Penanganan Keadaan Mendesak (BLT Dana Desa)",
      "Meningkatkan Ekonomi Masyarakat",
      "12 Bulan"
    );
  }
  if (k.includes("DARURAT")) {
    return buildResult(
      "05",
      "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK DESA",
      "05.02",
      "Sub Bidang Keadaan Darurat",
      "05.02.00",
      "Penanganan Keadaan Darurat",
      "Penanganan Cepat Keadaan Darurat",
      "12 Bulan"
    );
  }
  if (k.includes("BENCANA")) {
    return buildResult(
      "05",
      "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK DESA",
      "05.01",
      "Sub Bidang Penanggulangan Bencana",
      "05.01.00",
      "Kegiatan Penanggulangan Bencana",
      "Kesiapsiagaan & Penanggulangan Bencana",
      "12 Bulan"
    );
  }

  // 06. PEMBIAYAAN
  if (k.includes("PENYERTAAN MODAL") || k.includes("PEMBIAYAAN")) {
    return buildResult(
      "06",
      "PEMBIAYAAN",
      "06.02",
      k.includes("MODAL") ? "Penyertaan Modal Desa" : "Pengeluaran Pembiayaan Lainnya",
      "06.02.01",
      "Penyertaan Modal Pemerintah Desa",
      "Meningkatkan Perekonomian Desa",
      "12 Bulan"
    );
  }

  // 01. BIDANG PENYELENGGARAAN PEMERINTAHAN DESA
  if (
    k.includes("BPJS") ||
    k.includes("JAMINAN SOSIAL")
  ) {
    const isBpd = k.includes("BPD");
    return buildResult(
      "01",
      "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      "01.01",
      "Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
      isBpd ? "01.01.06" : "01.01.03",
      isBpd
        ? "Penyediaan Operasional BPD"
        : "Penyediaan Jaminan Sosial bagi Kepala Desa dan Perangkat Desa",
      "Jaminan Sosial Aparatur Desa",
      "12 Bulan"
    );
  }
  if (k.includes("KEPALA DESA") || /\bKADES\b/.test(k)) {
    return buildResult(
      "01",
      "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      "01.01",
      "Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
      "01.01.01",
      "Penyediaan Penghasilan Tetap dan Tunjangan Kepala Desa",
      "Meningkatkan Kinerja Pemerintah Desa",
      "12 Bulan"
    );
  }
  if (
    k.includes("PERANGKAT") ||
    k.includes("SEKRETARIS") ||
    /\bKASI\b/.test(k) ||
    /\bKAUR\b/.test(k) ||
    k.includes("KEPALA DUSUN") ||
    /\bKADUS\b/.test(k) ||
    k.includes("SILTAP")
  ) {
    return buildResult(
      "01",
      "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      "01.01",
      "Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
      "01.01.02",
      "Penyediaan Penghasilan Tetap dan Tunjangan Perangkat Desa",
      "Meningkatkan Kinerja Perangkat Desa",
      "12 Bulan"
    );
  }
  if (k.includes("BPD")) {
    const isOps = k.includes("OPERASIONAL") || k.includes("ATK") || k.includes("RAPAT");
    return buildResult(
      "01",
      "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      "01.01",
      "Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
      isOps ? "01.01.06" : "01.01.05",
      isOps ? "Penyediaan Operasional BPD" : "Penyediaan Tunjangan BPD",
      "Meningkatkan Kinerja BPD",
      "12 Bulan"
    );
  }
  if (/\bRT\b/.test(k) || /\bRW\b/.test(k) || k.includes("RT/RW") || k.includes("RT / RW")) {
    return buildResult(
      "01",
      "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      "01.01",
      "Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
      "01.01.07",
      "Penyediaan Insentif/Operasional RT/RW",
      "Meningkatkan Kinerja Ketua RT dan RW",
      "12 Bulan"
    );
  }
  if (k.includes("OPERASIONAL PEMERINTAH") || k.includes("OPERASIONAL PEMDES")) {
    return buildResult(
      "01",
      "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      "01.01",
      "Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
      sumberDana === "DDS" ? "01.01.08" : "01.01.04",
      "Penyediaan Operasional Pemerintah Desa",
      "Mendukung Operasional Pemerintahan Desa",
      "12 Bulan"
    );
  }
  if (
    k.includes("ATK") ||
    k.includes("LISTRIK") ||
    k.includes("INTERNET") ||
    k.includes("KEBERSIHAN") ||
    k.includes("SOPIR") ||
    k.includes("PERAWATAN KENDARAAN") ||
    k.includes("KANTOR DESA") ||
    k.includes("SARANA PRASARANA PEMERINTAH")
  ) {
    const isRehab = k.includes("REHAB") || k.includes("PEMBANGUNAN");
    const isPeralatan = k.includes("ATK") || k.includes("KOMPUTER") || k.includes("LISTRIK") || k.includes("INTERNET");
    return buildResult(
      "01",
      "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      "01.02",
      "Penyediaan Sarana Prasarana Pemerintahan Desa",
      isRehab ? "01.02.03" : isPeralatan ? "01.02.01" : "01.02.02",
      "Penyediaan / Pemeliharaan Sarana Prasarana Kantor Desa",
      "Mendukung Sarana dan Prasarana Kantor Desa",
      "12 Bulan"
    );
  }
  if (k.includes("DATA DIGITAL") || k.includes("PROFIL DESA") || k.includes("KEMISKINAN") || k.includes("KEPENDUDUKAN") || k.includes("ARSIP")) {
    return buildResult(
      "01",
      "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      "01.03",
      "Pengelolaan Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
      "01.03.01",
      "Pelayanan Administrasi Umum dan Kependudukan",
      "Tersedianya Data Kependudukan yang Akurat",
      "12 Bulan",
      k.includes("PROFIL") ? "PIHAK_KETIGA" : "SWAKELOLA"
    );
  }
  if (k.includes("RAPAT") || k.includes("MUSYAWARAH") || k.includes("PERENCANAAN") || k.includes("RKP") || k.includes("APBDES") || k.includes("LAPORAN") || k.includes("PILKADES")) {
    const kegCode = k.includes("PERENCANAAN") || k.includes("RKP")
      ? "01.04.03"
      : k.includes("APBDES") || k.includes("KEUANGAN")
      ? "01.04.04"
      : "01.04.01";
    return buildResult(
      "01",
      "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      "01.04",
      "Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
      kegCode,
      "Penyelenggaraan Tata Praja, Perencanaan & Keuangan Desa",
      "Mendukung Tata Kelola Pemerintahan Desa",
      "1 Tahun"
    );
  }
  if (k.includes("PERTANAHAN") || k.includes("TANAH KAS") || k.includes("PBB")) {
    return buildResult(
      "01",
      "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      "01.05",
      "Sub Bidang Pertanahan",
      "01.05.01",
      "Administrasi PBB & Sertifikasi Tanah Kas Desa",
      "Tertib Administrasi Pertanahan Desa",
      "12 Bulan"
    );
  }

  // 03. BIDANG PEMBINAAN KEMASYARAKATAN
  if (k.includes("LINMAS") || k.includes("POS KEAMANAN") || k.includes("POSKAMLING") || k.includes("KETENTRAMAN") || k.includes("KEAMANAN")) {
    return buildResult(
      "03",
      "BIDANG PEMBINAAN KEMASYARAKATAN",
      "03.01",
      "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
      k.includes("POS") ? "03.01.01" : "03.01.90",
      "Penyediaan Insentif/Operasional Linmas & Keamanan",
      "Meningkatkan Keamanan & Ketertiban Desa",
      "12 Bulan"
    );
  }
  if (k.includes("GURU NGAJI") || k.includes("PENGAJIAN") || k.includes("KEAGAMAAN") || k.includes("FESTIVAL") || k.includes("KESENIAN") || k.includes("PHBI") || k.includes("MAULID") || k.includes("PHBN") || k.includes("HUT RI") || k.includes("ISRA") || k.includes("MTQ")) {
    return buildResult(
      "03",
      "BIDANG PEMBINAAN KEMASYARAKATAN",
      "03.02",
      "Sub Bidang Kebudayaan dan Keagamaan",
      "03.02.03",
      "Penyelenggaraan Kebudayaan & Keagamaan (PHBI/PHBN/Guru Ngaji)",
      "Menunjang Pembinaan Keagamaan & Budaya",
      "12 Bulan"
    );
  }
  if (k.includes("KARANG TARUNA") || k.includes("KARANGTARUNA") || k.includes("OLAHRAGA") || k.includes("KEPEMUDAAN")) {
    return buildResult(
      "03",
      "BIDANG PEMBINAAN KEMASYARAKATAN",
      "03.03",
      "Sub Bidang Kepemudaan dan Olahraga",
      "03.03.02",
      "Pembinaan Kepemudaan, Olahraga & Karang Taruna",
      "Meningkatkan Kinerja Karang Taruna & Pemuda",
      "12 Bulan"
    );
  }
  if (k.includes("LPM") || k.includes("PKK") || k.includes("LEMBAGA")) {
    return buildResult(
      "03",
      "BIDANG PEMBINAAN KEMASYARAKATAN",
      "03.04",
      "Sub Bidang Kelembagaan Masyarakat",
      k.includes("PKK") ? "03.04.03" : "03.04.02",
      k.includes("PKK") ? "Pembinaan PKK & Kelembagaan" : "Pembinaan LKMD/LPM/LPMD",
      "Meningkatkan Kinerja Lembaga Kemasyarakatan",
      "12 Bulan"
    );
  }

  // 04. BIDANG PEMBERDAYAAN MASYARAKAT
  if (k.includes("PERIKANAN") || k.includes("KARAMBA") || k.includes("KOLAM")) {
    return buildResult(
      "04",
      "BIDANG PEMBERDAYAAN MASYARAKAT",
      "04.01",
      "Sub Bidang Kelautan dan Perikanan",
      "04.01.01",
      "Pemeliharaan Karamba/Kolam Perikanan Darat Milik Desa",
      "Meningkatkan Produksi Perikanan Desa",
      "1 Tahun"
    );
  }
  if (k.includes("PERTANIAN") || k.includes("PETERNAKAN") || k.includes("KETAHANAN PANGAN") || k.includes("PANGAN")) {
    return buildResult(
      "04",
      "BIDANG PEMBERDAYAAN MASYARAKAT",
      "04.02",
      "Sub Bidang Pertanian dan Peternakan",
      k.includes("TERNAK") ? "04.02.02" : "04.02.01",
      "Peningkatan Produksi Pertanian / Peternakan & Ketahanan Pangan",
      "Meningkatkan Ketahanan Pangan & Petani Desa",
      "1 Tahun"
    );
  }
  if (k.includes("KAPASITAS") || k.includes("BIMTEK") || k.includes("PELATIHAN LKD")) {
    return buildResult(
      "04",
      "BIDANG PEMBERDAYAAN MASYARAKAT",
      "04.03",
      "Sub Bidang Peningkatan Kapasitas Aparatur Desa",
      "04.03.01",
      "Peningkatan Kapasitas Kepala Desa, Perangkat Desa dan BPD",
      "Meningkatkan Kapasitas SDM Desa",
      "1 Bulan"
    );
  }
  if (k.includes("PEREMPUAN") || k.includes("KELUARGA")) {
    return buildResult(
      "04",
      "BIDANG PEMBERDAYAAN MASYARAKAT",
      "04.04",
      "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
      "04.04.01",
      "Pelatihan/Penyuluhan Pemberdayaan Perempuan & Perlindungan Anak",
      "Meningkatkan Pemberdayaan Perempuan Desa",
      "1 Bulan"
    );
  }
  if (k.includes("BUMDES")) {
    return buildResult(
      "04",
      "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
      "04.06",
      "Sub Bidang Dukungan Penanaman Modal",
      "04.06.01",
      "Pembentukan BUM Desa (Persiapan dan Pembentukan Awal BUM Desa)",
      "Meningkatkan Kapasitas Pengelolaan BUM Desa",
      "1 Tahun"
    );
  }
  if (k.includes("UMKM") || k.includes("KOPERASI") || k.includes("EKONOMI PRODUKTIF")) {
    return buildResult(
      "04",
      "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
      "04.05",
      "Sub Bidang Koperasi, Usaha Mikro Kecil dan Menengah (UMKM)",
      "04.05.01",
      "Pelatihan Manajemen Pengelolaan Koperasi/KUD/UMKM",
      "Meningkatkan Ekonomi Pelaku UMKM Desa",
      "1 Tahun"
    );
  }

  // 02. BIDANG PELAKSANAAN PEMBANGUNAN DESA
  if (k.includes("PENDIDIKAN") || k.includes("SARJANA") || k.includes("SISWA") || k.includes("PAUD") || k.includes("MADRASAH") || k.includes("TPQ")) {
    const isBuild = k.includes("BANGUN") || k.includes("REHAB") || k.includes("SARANA");
    return buildResult(
      "02",
      "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
      "02.01",
      "Sub Bidang Pendidikan",
      isBuild ? "02.01.06" : "02.01.01",
      "Penyelenggaraan PAUD/TK/TPA/TKA/TPQ/Madrasah Non-Formal Milik Desa",
      "Meningkatkan Kualitas Pendidikan Masyarakat",
      "12 Bulan"
    );
  }
  if (k.includes("POSYANDU") || k.includes("PMT") || k.includes("BUMIL") || k.includes("STUNTING") || k.includes("KPM") || k.includes("KESEHATAN") || k.includes("TBC") || k.includes("SIAGA") || k.includes("DASA WISMA") || k.includes("POLINDES")) {
    const isBuild = k.includes("BANGUN") || k.includes("REHAB");
    const kegCode = isBuild ? "02.02.09" : k.includes("STUNTING") || k.includes("PENYULUHAN") ? "02.02.03" : k.includes("POLINDES") || k.includes("PKD") ? "02.02.01" : "02.02.02";
    return buildResult(
      "02",
      "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
      "02.02",
      "Sub Bidang Kesehatan",
      kegCode,
      "Penyelenggaraan Posyandu, Polindes & Penanganan Stunting",
      "Tercapainya Desa Sehat & Bebas Stunting",
      "12 Bulan"
    );
  }
  if (k.includes("SAMPAH") || k.includes("LINGKUNGAN HIDUP") || k.includes("KEHUTANAN")) {
    const isBuild = k.includes("TPS") || k.includes("BANK SAMPAH") || k.includes("PENGELOLAAN SAMPAH");
    return buildResult(
      "02",
      "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
      isBuild ? "02.04" : "02.05",
      isBuild ? "Sub Bidang Kawasan Permukiman" : "Sub Bidang Kehutanan dan Lingkungan Hidup",
      isBuild ? "02.04.15" : "02.05.01",
      isBuild ? "Pembangunan/Rehabilitasi/Peningkatan Fasilitas Pengelolaan Sampah Desa/Permukiman" : "Pengelolaan Hutan Milik Desa",
      "Terkelolanya Lingkungan Hidup Milik Desa",
      "1 Tahun"
    );
  }
  if (k.includes("PJU") || k.includes("ENERGI")) {
    return buildResult(
      "02",
      "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
      "02.07",
      "Sub Bidang Energi dan Sumber Daya Mineral",
      k.includes("PEMELIHARAAN") ? "02.07.01" : "02.07.02",
      "Pembangunan/Rehabilitasi/Peningkatan Sarana dan Prasarana Energi Alternatif Tingkat Desa (PJU Desa)",
      "Meningkatkan Penerangan & Keamanan Jalan Desa",
      "1 Tahun"
    );
  }
  if (k.includes("JAMBAN") || k.includes("MCK") || k.includes("RUMAH TIDAK LAYAK") || k.includes("RTLH") || k.includes("RUTILAHU") || k.includes("AIR BERSIH") || k.includes("SUMUR") || k.includes("SANITAS")) {
    const kegCode = k.includes("AIR") || k.includes("SUMUR") ? "02.04.11" : k.includes("MCK") || k.includes("JAMBAN") ? "02.04.14" : k.includes("SANITAS") ? "02.04.13" : "02.04.01";
    return buildResult(
      "02",
      "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
      "02.04",
      "Sub Bidang Kawasan Permukiman",
      kegCode,
      "Pembangunan/Rehabilitasi Sarana Kawasan Permukiman (RTLH/SAB/MCK)",
      "Meningkatkan Kebersihan & Kenyamanan Lingkungan",
      "1 Tahun"
    );
  }
  if (k.includes("RAMBU") || k.includes("WEBSITE") || k.includes("SISTEM INFORMASI") || k.includes("KOMUNIKASI") || k.includes("INFORMATIKA") || k.includes("DIGITAL")) {
    return buildResult(
      "02",
      "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
      "02.06",
      "Sub Bidang Perhubungan, Komunikasi dan Informatika",
      "02.06.02",
      "Penyelenggaraan Informasi Publik Desa (Website/Digitalisasi)",
      "Meningkatkan Keterbukaan Informasi & Layanan Publik",
      "1 Tahun"
    );
  }

  // Default 02.03 - Pekerjaan Umum dan Penataan Ruang (Jalan, Jaling, Hotmix, Drainase, TPT, DPT, Jembatan)
  const kegPu = k.includes("JEMBATAN")
    ? "02.03.13"
    : k.includes("DRAINASE") || k.includes("TPT") || k.includes("DPT") || k.includes("GORONG")
    ? "02.03.14"
    : k.includes("JALING") || k.includes("GANG") || k.includes("LINGKUNGAN")
    ? k.includes("PEMELIHARAAN") ? "02.03.02" : "02.03.11"
    : k.includes("PEMELIHARAAN")
    ? "02.03.01"
    : "02.03.10";

  return buildResult(
    "02",
    "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "02.03",
    "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kegPu,
    "Pembangunan/Rehabilitasi/Peningkatan Prasarana Jalan Desa",
    "Meningkatkan Infrastruktur & Akses Jalan Desa",
    sumberDana === "PBK" || sumberDana === "DDS" ? "12 Bulan" : "1 Tahun"
  );
}

export function getRkkdPagus(): RkkdPaguData {
  if (typeof window === "undefined") return DEFAULT_RKKD_PAGU;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_RKKD_PAGU;
    const parsed = JSON.parse(raw);
    const parseNum = (v: unknown, def: number) => {
      if (v === undefined || v === null || v === "") return def;
      const n = Number(v);
      return Number.isFinite(n) && n >= 0 ? n : def;
    };
    return {
      ADD: parseNum(parsed.ADD, DEFAULT_RKKD_PAGU.ADD),
      DDS: parseNum(parsed.DDS, DEFAULT_RKKD_PAGU.DDS),
      PBH: parseNum(parsed.PBH, DEFAULT_RKKD_PAGU.PBH),
      PBK: parseNum(parsed.PBK, DEFAULT_RKKD_PAGU.PBK),
      PBP: parseNum(parsed.PBP, DEFAULT_RKKD_PAGU.PBP),
    };
  } catch {
    return DEFAULT_RKKD_PAGU;
  }
}

export function updateRkkdPagu(sourceKey: RkkdSourceKey, newPagu: number) {
  if (typeof window === "undefined") return;
  try {
    const current = getRkkdPagus();
    const cleanVal = Number(newPagu) || 0;
    if (current[sourceKey] === cleanVal) return;
    const updated = { ...current, [sourceKey]: cleanVal };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event("rkkd_pagu_updated"));
  } catch (e) {
    console.error("Error updating RKKD pagu store:", e);
  }
}

function buildSeededSource(
  sourceKey: RkkdSourceKey,
  rows: { id: string; kegiatan: string; anggaran: number; lokasi?: string; volume?: string }[]
): RkkdSyncedBelanjaItem[] {
  return rows.map((r) => {
    const auto = classifyRkkdToSiskeudes(r.kegiatan, sourceKey);
    return {
      id: r.id,
      bidangNo: auto.bidangNo,
      bidangName: auto.bidangName,
      subBidangName: auto.subBidangName,
      kegiatan: r.kegiatan,
      lokasi: r.lokasi || "Desa Cimanggu I",
      volume: r.volume || "1 Paket",
      sasaranManfaat: auto.sasaranManfaat,
      waktuPelaksanaan: auto.waktuPelaksanaan,
      polaPelaksanaan: auto.polaPelaksanaan,
      anggaran: r.anggaran,
      sumberDana: sourceKey,
    };
  });
}

export function getDefaultRkkdBelanjaStore(): RkkdBelanjaStoreData {
  return {
    ADD: buildSeededSource("ADD", [
      { id: "add-siltap-kades", kegiatan: "Penyediaan Penghasilan Tetap dan Tunjangan Kepala Desa", anggaran: 57000000, volume: "1 OB" },
      { id: "add-siltap-perangkat", kegiatan: "Penyediaan Penghasilan Tetap dan Tunjangan Perangkat Desa", anggaran: 374700000, volume: "11 OB" },
      { id: "add-ops-pemdes", kegiatan: "Penyediaan Operasional Pemerintah Desa", anggaran: 12000000, volume: "1 Paket" },
      { id: "add-bpd-tunjangan", kegiatan: "Penyediaan Tunjangan BPD", anggaran: 92400000, volume: "9 OB" },
      { id: "add-bpd-ops", kegiatan: "Penyediaan Operasional BPD", anggaran: 18000000, volume: "1 Paket" },
      { id: "add-insentif-rtrw", kegiatan: "Penyediaan Insentif/Operasional RT/RW", anggaran: 295200000, volume: "41 OB" },
      { id: "add-posyandu", kegiatan: "Penyelenggaraan Posyandu (Insentif Posyandu ADD)", anggaran: 21000000, volume: "7 Paket" },
      { id: "add-guru-ngaji", kegiatan: "Penyuluhan dan Pendampingan Keagamaan (Insentif Guru Ngaji)", anggaran: 60000000, volume: "25 OB" },
      { id: "add-linmas", kegiatan: "Penyediaan Insentif/Operasional Linmas Desa", anggaran: 36000000, volume: "10 OB" },
    ]),
    DDS: buildSeededSource("DDS", [
      { id: "dd-1", kegiatan: "PMT BALITA", anggaran: 28140000, volume: "7 Pos" },
      { id: "dd-2", kegiatan: "PMT IBU HAMIL", anggaran: 19740000, volume: "7 Pos" },
      { id: "dd-3", kegiatan: "OPS. KADER KPM", anggaran: 8700000, volume: "12 Bulan" },
      { id: "dd-4", kegiatan: "INSENTIF POSYANDU", anggaran: 57000000, volume: "38 Org" },
      { id: "dd-5", kegiatan: "KEGIATAN KETAHANAN PANGAN", anggaran: 266317000, volume: "1 Paket" },
      { id: "dd-6", kegiatan: "BIAYA OPERASIONAL PEMDES", anggaran: 45921000, volume: "1 Paket" },
      { id: "dd-7", kegiatan: "BLT - DD", anggaran: 226800000, volume: "63 KPM" },
      { id: "dd-8", kegiatan: "JALING DAN PELENGKAP (TPT)", lokasi: "RT. 01/05", anggaran: 102641000, volume: "173 Meter" },
      { id: "dd-9", kegiatan: "JALING", lokasi: "RT. 02/05", anggaran: 41220000, volume: "163 Meter" },
      { id: "dd-10", kegiatan: "JALING", lokasi: "RT. 03/05", anggaran: 85452000, volume: "407 Meter" },
      { id: "dd-11", kegiatan: "JALING", lokasi: "RT. 01/03", anggaran: 48765000, volume: "248 Meter" },
      { id: "dd-12", kegiatan: "JALING", lokasi: "RT. 02/03", anggaran: 99761000, volume: "441 Meter" },
      { id: "dd-13", kegiatan: "JALING", lokasi: "RT. 003/003", anggaran: 87234000, volume: "619 Meter" },
      { id: "dd-14", kegiatan: "JALING DAN PELENGKAP (TPT)", lokasi: "RT. 02/08", anggaran: 150648000, volume: "281 Meter" },
      { id: "dd-15", kegiatan: "JALING DAN PELENGKAP (TPT)", lokasi: "RT. 04/01", anggaran: 34757000, volume: "100 Meter" },
      { id: "dd-16", kegiatan: "DRAINASE", lokasi: "RT. 01/09", anggaran: 35000000, volume: "100 Meter" },
      { id: "dd-17", kegiatan: "PJU", anggaran: 110000000, volume: "10 Unit" },
      { id: "dd-18", kegiatan: "STUNTING", anggaran: 16200000, volume: "1 Paket" },
      { id: "dd-19", kegiatan: "PELATIHAN LKD", anggaran: 16427000, volume: "1 Paket" },
      { id: "dd-20", kegiatan: "PEMBANGUNAN / REHAB RTLH", anggaran: 30000000, volume: "3 Unit" },
      { id: "dd-21", kegiatan: "PENYERTAAN MODAL BUMDES", anggaran: 10000000, volume: "1 Paket" },
      { id: "dd-22", kegiatan: "PENINGKATAN KAPASITAS DESTANA", anggaran: 10000000, volume: "1 Paket" },
    ]),
    PBH: buildSeededSource("PBH", [
      { id: "bh-1", kegiatan: "TUNJANGAN KINERJA KEPALA DESA", anggaran: 12000000, volume: "1 OB" },
      { id: "bh-2", kegiatan: "TUNJANGAN HARI RAYA KEPALA DESA", anggaran: 5000000, volume: "1 OB" },
      { id: "bh-3", kegiatan: "TUNJANGAN KINERJA PERANGKAT DESA", anggaran: 36000000, volume: "6 OB" },
      { id: "bh-4", kegiatan: "TUNJANGAN HARI RAYA PERANGKAT DESA", anggaran: 17600000, volume: "6 OB" },
      { id: "bh-5", kegiatan: "IURAN BPJS KETENAGA KERJAAN PERANGKAT DESA", anggaran: 19169280, volume: "8 OB" },
      { id: "bh-5b", kegiatan: "IURAN BPJS KETENAGA KERJAAN BPD", anggaran: 1166400, volume: "1 OB" },
      { id: "bh-6", kegiatan: "ATK", anggaran: 18483619, volume: "1 Paket" },
      { id: "bh-7", kegiatan: "Langganan Listrik Kantor Desa", anggaran: 2436000, volume: "1 OB" },
      { id: "bh-8", kegiatan: "Langganan Jaringan Internet (INDIHOME)", anggaran: 5220000, volume: "1 OB" },
      { id: "bh-9", kegiatan: "HONOR KEBERSIHAN KANTOR DESA (2 Org x 12 bln)", anggaran: 19200000, volume: "2 OB" },
      { id: "bh-10", kegiatan: "HONOR SOPIR SIAGA DESA", anggaran: 10200000, volume: "1 OB" },
      { id: "bh-10b", kegiatan: "PAKAIAN DINAS PEMDES", anggaran: 5000000, volume: "1 Paket" },
      { id: "bh-10c", kegiatan: "PENGADAAN ALMANAK/KALENDER 2025", anggaran: 7000000, volume: "1 Paket" },
      { id: "bh-10d", kegiatan: "HONOR PETUGAS PUSKESOS (2 org x 12x 300.000)", anggaran: 7200000, volume: "2 OB" },
      { id: "bh-10e", kegiatan: "HONOR PETUGAS FASILITATOR", anggaran: 4800000, volume: "1 OB" },
      { id: "bh-10f", kegiatan: "HONORARIUM STAFF (KAUR KEUANGAN)", anggaran: 18000000, volume: "1 OB" },
      { id: "bh-11", kegiatan: "PERAWATAN KENDARAAN RODA DUA (3 UNIT)", anggaran: 4320000, volume: "3 Unit" },
      { id: "bh-12", kegiatan: "PERAWATAN KENDARAAN RODA EMPAT (2 UNIT)", anggaran: 8000000, volume: "2 Unit" },
      { id: "bh-13", kegiatan: "Rapat Evaluasi Perkembangan Desa (3 Keg.)", anggaran: 7500000, volume: "1 Paket" },
      { id: "bh-13b", kegiatan: "MUSRENBANGDES (1 Keg.)", anggaran: 5000000, volume: "1 Paket" },
      { id: "bh-13c", kegiatan: "PENGADAAN SARANA OLAHRAGA (TENIS MEJA)", anggaran: 6000000, volume: "1 Paket" },
      { id: "bh-13d", kegiatan: "THR BPD", anggaran: 4500000, volume: "1 Paket" },
      { id: "bh-13e", kegiatan: "PENYUSUNAN RKP DESA", anggaran: 2500000, volume: "1 Paket" },
      { id: "bh-13f", kegiatan: "PENYUSUNAN APBDESA", anggaran: 2500000, volume: "1 Paket" },
      { id: "bh-13g", kegiatan: "Rapat Laporan akhir Tahun Desa (1 Keg.)", anggaran: 5000000, volume: "1 Paket" },
      { id: "bh-13h", kegiatan: "PENGADAAN LAPTOP KANTOR DESA", anggaran: 39420000, volume: "1 Paket" },
      { id: "bh-13i", kegiatan: "PENGADAAN PRINTER", anggaran: 5500000, volume: "1 Paket" },
      { id: "bh-13j", kegiatan: "PENDATAAN POTENSI PAJAK", anggaran: 2000000, volume: "1 Paket" },
      { id: "bh-13k", kegiatan: "PAJAK KENDARAAN BERMOTOR", anggaran: 2154000, volume: "1 Paket" },
      { id: "bh-13l", kegiatan: "PAJAK BUMI DAN BANGUNAN", anggaran: 199000, volume: "1 Paket" },
      { id: "bh-21", kegiatan: "DASA WISMA", anggaran: 3600000, volume: "1 Paket" },
      { id: "bh-14", kegiatan: "PENGAJIAN RUTIN KAUM IBU (11 BULAN)", anggaran: 17520000, volume: "1 Paket" },
      { id: "bh-15", kegiatan: "PENGAJIAN RUTIN KAUM BAPAK (11 BULAN)", anggaran: 13395000, volume: "1 Paket" },
      { id: "bh-16", kegiatan: "PHBI/MAULID NABI", anggaran: 12000000, volume: "1 Paket" },
      { id: "bh-17", kegiatan: "PHBN/HUT RI", anggaran: 25000000, volume: "1 Paket" },
      { id: "bh-17b", kegiatan: "PHJB/HUT BOGOR", anggaran: 4000000, volume: "1 Paket" },
      { id: "bh-18", kegiatan: "KARANG TARUNA", anggaran: 3000000, volume: "1 Paket" },
      { id: "bh-19", kegiatan: "LPM", anggaran: 28200000, volume: "14 OB" },
      { id: "bh-20", kegiatan: "INSENTIF PKK", anggaran: 45840000, volume: "19 OB" },
      { id: "bh-22", kegiatan: "Pelatihan Kepala Desa", anggaran: 10000000, volume: "1 Kali" },
    ]),
    PBK: buildSeededSource("PBK", [
      { id: "bk-1", kegiatan: "BETONISASI JALAN DESA DAN PELENGKAP (TPT)", lokasi: "003/007", anggaran: 222984000, volume: "170 Meter" },
      { id: "bk-2", kegiatan: "HOTMIX DAN PELENGKAP (DRAINASE)", lokasi: "001/007", anggaran: 284297000, volume: "130 Meter" },
      { id: "bk-3", kegiatan: "HOTMIX DAN PELENGKAP (TPT)", lokasi: "002/009", anggaran: 329747000, volume: "250 Meter" },
      { id: "bk-4", kegiatan: "PEMBANGUNAN DPT", lokasi: "001/005", anggaran: 226192000, volume: "30 Meter" },
      { id: "bk-5", kegiatan: "DESA SIAGA TBC", anggaran: 80900000, volume: "1 Paket" },
      { id: "bk-6", kegiatan: "BPJS KETENAGAKERJAAN", anggaran: 50400000, volume: "250 Orang" },
      { id: "bk-7", kegiatan: "1 SARJANA 1 DESA", anggaran: 20000000, volume: "2 Orang" },
      { id: "bk-8", kegiatan: "DATA DIGITAL DESA", anggaran: 63000000, volume: "1 Paket" },
      { id: "bk-9", kegiatan: "PENGELOLAAN SAMPAH", anggaran: 172445000, volume: "1 Paket" },
      { id: "bk-10", kegiatan: "PEMBERDAYAAN KEMASYARAKATAN DESA", anggaran: 27619000, volume: "1 Paket" },
      { id: "bk-11", kegiatan: "GERAKAN PANGAN MURAH (GPM)", anggaran: 22416000, volume: "3 Kegiatan" },
    ]),
    PBP: buildSeededSource("PBP", [
      { id: "bp-1", kegiatan: "REHABILITASI GEDUNG & RUANG PELAYANAN PUBLIK DESA", anggaran: 60000000, volume: "1 Paket" },
      { id: "bp-2", kegiatan: "PEMBANGUNAN SARANA PRASARANA POSYANDU & KESEHATAN DESA", lokasi: "RT 02/RW 04", anggaran: 35000000, volume: "1 Unit" },
      { id: "bp-3", kegiatan: "BIAYA OPERASIONAL POSYANDU SE-DESA (BANTUAN PROVINSI JABAR)", anggaran: 17500000, volume: "7 Pos" },
      { id: "bp-4", kegiatan: "OPERASIONAL TP-PKK DESA BANTUAN PROVINSI", anggaran: 7500000, volume: "1 Thn" },
      { id: "bp-5", kegiatan: "DUKUNGAN DESA DIGITAL & APARATUR DESA PROVINSI", anggaran: 10000000, volume: "1 Paket" },
    ]),
  };
}

const LEGACY_SUB_BIDANG = new Set([
  "INFRASTRUKTUR BANKEU",
  "NON-INFRASTRUKTUR BANKEU",
  "INFRASTRUKTUR BANPROV",
  "NON-INFRASTRUKTUR BANPROV",
  "KESEHATAN",
  "KEBUDAYAAN DAN KEAGAMAAN",
  "KETENTRAMAN, KETERTIBAN UMUM DAN PERLINDUNGAN MASYARAKAT",
  "PENYELENGGARAAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA",
  "PENYELENGGARAN BELANJA SILTAP, TUNJANGAN DAN OPERASIONAL PEMERINTAHAN DESA",
  "I. PENYELENGGARAAN PEMERINTAHAN DESA",
  "II. PEMBANGUNAN DESA",
  "III. PEMBINAAN KEMASYARAKATAN DESA",
  "IV. PEMBERDAYAAN MASYARAKAT",
]);

function normalizeBelanjaItems(sourceKey: RkkdSourceKey, list: RkkdSyncedBelanjaItem[]): RkkdSyncedBelanjaItem[] {
  return list.map((it) => {
    const auto = classifyRkkdToSiskeudes(it.kegiatan, sourceKey);
    const isLegacySub = !it.subBidangName || LEGACY_SUB_BIDANG.has(it.subBidangName.toUpperCase().trim());
    return {
      ...it,
      bidangNo: isLegacySub ? auto.bidangNo : String(it.bidangNo || auto.bidangNo).padStart(2, "0"),
      bidangName: isLegacySub ? auto.bidangName : (it.bidangName || auto.bidangName),
      subBidangName: isLegacySub ? auto.subBidangName : it.subBidangName,
      lokasi: it.lokasi || "Desa Cimanggu I",
      volume: it.volume || "1 Paket",
      sasaranManfaat: it.sasaranManfaat || auto.sasaranManfaat,
      waktuPelaksanaan: it.waktuPelaksanaan || auto.waktuPelaksanaan,
      polaPelaksanaan: it.polaPelaksanaan || auto.polaPelaksanaan,
      sumberDana: sourceKey,
    };
  });
}

export function getRkkdBelanjaStore(): RkkdBelanjaStoreData {
  if (typeof window === "undefined") return getDefaultRkkdBelanjaStore();
  try {
    const raw = localStorage.getItem(BELANJA_STORAGE_KEY);
    if (!raw) return getDefaultRkkdBelanjaStore();
    const parsed = JSON.parse(raw);
    const hasAll =
      Array.isArray(parsed.ADD) &&
      Array.isArray(parsed.DDS) &&
      Array.isArray(parsed.PBH) &&
      Array.isArray(parsed.PBK) &&
      Array.isArray(parsed.PBP);
    const defaults = hasAll ? null : getDefaultRkkdBelanjaStore();
    return {
      ADD: Array.isArray(parsed.ADD) ? normalizeBelanjaItems("ADD", parsed.ADD) : defaults!.ADD,
      DDS: Array.isArray(parsed.DDS) ? normalizeBelanjaItems("DDS", parsed.DDS) : defaults!.DDS,
      PBH: Array.isArray(parsed.PBH) ? normalizeBelanjaItems("PBH", parsed.PBH) : defaults!.PBH,
      PBK: Array.isArray(parsed.PBK) ? normalizeBelanjaItems("PBK", parsed.PBK) : defaults!.PBK,
      PBP: Array.isArray(parsed.PBP) ? normalizeBelanjaItems("PBP", parsed.PBP) : defaults!.PBP,
    };
  } catch {
    return getDefaultRkkdBelanjaStore();
  }
}

export function updateRkkdBelanja(sourceKey: RkkdSourceKey, items: RkkdSyncedBelanjaItem[]) {
  if (typeof window === "undefined") return;
  try {
    // Pastikan setiap item terklasifikasi otomatis ke Bidang & Sub Bidang SiskeuDes jika belum lengkap
    const enriched = items.map((it) => {
      const auto = classifyRkkdToSiskeudes(it.kegiatan, sourceKey);
      return {
        ...it,
        bidangNo: it.bidangNo || auto.bidangNo,
        bidangName: it.bidangName || auto.bidangName,
        subBidangName: it.subBidangName || auto.subBidangName,
        lokasi: it.lokasi || "Desa Cimanggu I",
        volume: it.volume || "1 Paket",
        sasaranManfaat: it.sasaranManfaat || auto.sasaranManfaat,
        waktuPelaksanaan: it.waktuPelaksanaan || auto.waktuPelaksanaan,
        polaPelaksanaan: it.polaPelaksanaan || auto.polaPelaksanaan,
        sumberDana: sourceKey,
      };
    });

    const current = getRkkdBelanjaStore();
    const nextJson = JSON.stringify(enriched);
    const prevJson = JSON.stringify(current[sourceKey] || []);
    if (nextJson === prevJson) return;
    const updated = { ...current, [sourceKey]: enriched };
    localStorage.setItem(BELANJA_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event("rkkd_pagu_updated"));
  } catch (e) {
    console.error("Error updating RKKD belanja store:", e);
  }
}

export function getRkkdTotalSummary() {
  const pagus = getRkkdPagus();
  const belanja = getRkkdBelanjaStore();
  const sumItems = (arr: RkkdSyncedBelanjaItem[]) =>
    arr.reduce((acc, it) => acc + Math.max(0, Math.round(it.anggaran || 0)), 0);

  const totalPagu = pagus.ADD + pagus.DDS + pagus.PBH + pagus.PBK + pagus.PBP;
  const totalBelanjaRkkd =
    sumItems(belanja.ADD) +
    sumItems(belanja.DDS) +
    sumItems(belanja.PBH) +
    sumItems(belanja.PBK) +
    sumItems(belanja.PBP);

  return {
    pagus,
    belanja,
    totalPagu,
    totalBelanjaRkkd,
    bySource: {
      ADD: { pagu: pagus.ADD, belanja: sumItems(belanja.ADD), count: belanja.ADD.length },
      DDS: { pagu: pagus.DDS, belanja: sumItems(belanja.DDS), count: belanja.DDS.length },
      PBH: { pagu: pagus.PBH, belanja: sumItems(belanja.PBH), count: belanja.PBH.length },
      PBK: { pagu: pagus.PBK, belanja: sumItems(belanja.PBK), count: belanja.PBK.length },
      PBP: { pagu: pagus.PBP, belanja: sumItems(belanja.PBP), count: belanja.PBP.length },
    },
  };
}

export function loadRkkdSectionItems<T>(storageKey: string, fallback: T[]): T[] {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function saveRkkdSectionItems<T>(storageKey: string, items: T[]) {
  if (typeof window === "undefined") return;
  try {
    const nextJson = JSON.stringify(items);
    if (localStorage.getItem(storageKey) === nextJson) return;
    localStorage.setItem(storageKey, nextJson);
  } catch {}
}

const UPPER_ACRONYMS = new Set([
  "TPT", "DPT", "PJU", "PJUTS", "BLT", "DD", "BLT-DD", "BPJS", "BPD", "RT", "RW",
  "RT/RW", "ATK", "PMT", "KPM", "LPM", "LPMD", "PKK", "TP-PKK", "TP", "PHBI",
  "PHBN", "PHJB", "HUT", "RI", "BUMDES", "RTLH", "MCK", "RKP", "RKPDES", "APBDES",
  "LPPDES", "ADD", "DDS", "PBH", "PBK", "PBP", "SDGS", "SLRT", "PUSKESOS", "TBC",
  "GPM", "LKD", "THR", "PPKD", "PKPKD", "OB", "KK", "TU", "II", "III", "IV", "V",
]);

/**
 * Menyeragamkan penulisan uraian kegiatan (Title Case rapi dengan tetap menjaga
 * singkatan resmi seperti TPT, DPT, BLT-DD, BPJS, BPD, RT/RW, PKK, BUMDes, dll.).
 */
export function formatKegiatanTitleCase(raw: string): string {
  const cleaned = (raw || "").trim().replace(/\s+/g, " ");
  if (!cleaned) return "";
  return cleaned
    .split(" ")
    .map((token) => {
      const match = token.match(/^([("']*)([A-Za-z0-9\-/]+)([)"'.,:]*)$/);
      if (!match) return token;
      const [, prefix, core, suffix] = match;
      const upper = core.toUpperCase();
      if (UPPER_ACRONYMS.has(upper)) {
        return `${prefix}${upper}${suffix}`;
      }
      if (core.includes("/")) {
        const parts = core.split("/").map((p) => {
          const pu = p.toUpperCase();
          return UPPER_ACRONYMS.has(pu) ? pu : p.charAt(0).toUpperCase() + p.slice(1).toLowerCase();
        });
        return `${prefix}${parts.join("/")}${suffix}`;
      }
      return `${prefix}${core.charAt(0).toUpperCase()}${core.slice(1).toLowerCase()}${suffix}`;
    })
    .join(" ");
}

/**
 * Pemetaan otomatis SDGs Desa (1-18), Data Eksisting Tahun Berjalan, Target Capaian,
 * dan Pelaksana Kegiatan (PPKD/TPK) untuk RKP Desa Format Umum (14 Kolom).
 */
export function classifyRkkdToRkpUmum(item: {
  bidangNo: string;
  subBidangName: string;
  kegiatan: string;
  volume?: string;
  lokasi?: string;
  sumberDana?: string;
  tahun?: string;
}): {
  sdgsKe: string;
  dataEksisting: string;
  targetCapaian: string;
  pelaksanaKegiatan: string;
  waktuPelaksanaan: string;
} {
  const k = (item.kegiatan || "").toUpperCase();
  const sub = (item.subBidangName || "").toUpperCase();
  const bNo = String(item.bidangNo || "01").padStart(2, "0");
  const vol = item.volume || "1 Paket";
  const tahunTarget = item.tahun || "2026";

  // 1. SDGs Desa (1-18) berdasarkan Bidang, Sub Bidang & jenis kegiatan
  let sdgsKe = "8";
  if (bNo === "05" || k.includes("BLT") || k.includes("MENDESAK")) {
    sdgsKe = k.includes("BENCANA") || k.includes("DESTANA") ? "13" : "1,2,3";
  } else if (k.includes("BPJS") || k.includes("JAMINAN") || k.includes("POSYANDU") || k.includes("PMT") || k.includes("KPM") || k.includes("STUNTING") || k.includes("KESEHATAN") || sub.includes("KESEHATAN")) {
    sdgsKe = k.includes("PEMBANGUNAN") || k.includes("REHABILITASI") || k.includes("KANOPI") || k.includes("ATAP") ? "9" : "3";
  } else if (k.includes("MUSRENBANG") || k.includes("EVALUASI")) {
    sdgsKe = "16";
  } else if (k.includes("RKPDES") || k.includes("APBDES") || k.includes("LAPORAN AKHIR") || k.includes("LPPDES") || k.includes("DATA DIGITAL")) {
    sdgsKe = "17";
  } else if (k.includes("TENIS MEJA") || k.includes("SIGNAGE") || k.includes("CAMERA") || k.includes("DRONE") || k.includes("SARANA") || k.includes("PRASARANA") || k.includes("JALAN") || k.includes("JALING") || k.includes("BETONISASI") || k.includes("HOTMIX") || k.includes("PENGASPALAN") || k.includes("DPT") || k.includes("TPT") || k.includes("DRAINASE") || k.includes("MCK") || k.includes("RTLH") || k.includes("PJU") || k.includes("PJUTS") || k.includes("LAPANGAN")) {
    sdgsKe = k.includes("SAMPAH") ? "8,9" : "9";
  } else if (k.includes("SAMPAH")) {
    sdgsKe = bNo === "04" ? "2" : "8,9";
  } else if (k.includes("PUTUS SEKOLAH") || k.includes("PENDIDIKAN") || k.includes("SARJANA") || k.includes("GURU NGAJI") || sub.includes("PENDIDIKAN")) {
    sdgsKe = "4";
  } else if (k.includes("BILLBOARD") || k.includes("PROFIL DESA") || k.includes("INFORMASI PUBLIK") || sub.includes("INFORMATIKA")) {
    sdgsKe = "15";
  } else if (k.includes("KETAHANAN PANGAN") || k.includes("PERTANIAN") || k.includes("TANI") || sub.includes("PERTANIAN")) {
    sdgsKe = "2";
  } else if (bNo === "03" || k.includes("LINMAS") || k.includes("PENGAJIAN") || k.includes("PHBI") || k.includes("PHBN") || k.includes("PHJB") || k.includes("KARANG TARUNA") || k.includes("LPM") || k.includes("PKK") || k.includes("LKD") || k.includes("BUMDES")) {
    sdgsKe = "18";
  }

  // 2. Data Eksisting Tahun Berjalan & Target Capaian
  let dataEksisting = "Terpenuhinya kebutuhan reguler";
  let targetCapaian = "Terpenuhinya kebutuhan reguler";

  if (k.includes("BLT") || k.includes("MENDESAK")) {
    dataEksisting = "63 KK Belum Terpenuhinya Kesejahteraan";
    targetCapaian = "63 KK Terpenuhinya Kesejahteraan";
  } else if (k.includes("KEPALA DESA") && (k.includes("SILTAP") || k.includes("PENGHASILAN TETAP") || k.includes("TUNJANGAN"))) {
    dataEksisting = "1 Orang sudah memenuhi pagu maksimal";
    targetCapaian = k.includes("TUNJANGAN") ? "Terbayarnya Tunjangan Tetap Kepala Desa" : "Terbayarnya Penghasilan Tetap";
  } else if (k.includes("PERANGKAT DESA") && (k.includes("SILTAP") || k.includes("PENGHASILAN TETAP") || k.includes("TUNJANGAN"))) {
    dataEksisting = "10 Orang sudah memenuhi pagu maksimal";
    targetCapaian = k.includes("TUNJANGAN") ? "Terbayarnya Tunjangan Kinerja Perangkat Desa" : "Terbayarnya Penghasilan Tetap";
  } else if (k.includes("BPJS") || k.includes("JAMINAN")) {
    dataEksisting = k.includes("KEPALA DESA") ? "1 Orang terpenuhinya jaminan sosial" : "11 Orang terpenuhinya jaminan sosial";
    targetCapaian = k.includes("KEPALA DESA") ? "1 Orang terpenuhinya jaminan sosial" : "11 Orang terpenuhinya jaminan sosial";
  } else if (k.includes("BPD")) {
    dataEksisting = "9 Orang terpenuhinya kesejahteraan / operasional BPD";
    targetCapaian = "9 Orang terpenuhinya kesejahteraan / operasional BPD";
  } else if (k.includes("RT/RW") || k.includes("RT / RW")) {
    dataEksisting = "41 Orang terpenuhinya kesejahteraannya";
    targetCapaian = `41 Orang terpenuhinya kesejahteraannya TA ${tahunTarget}`;
  } else if (k.includes("JALAN") || k.includes("JALING") || k.includes("BETONISASI") || k.includes("HOTMIX") || k.includes("PENGASPALAN") || k.includes("DPT") || k.includes("TPT")) {
    dataEksisting = `${vol} Dengan Kondisi Rusak`;
    targetCapaian = `${vol} Jalan/Prasarana Desa Kondisi Baik`;
  } else if (k.includes("DRAINASE") || k.includes("MCK") || k.includes("KANOPI") || k.includes("ATAP") || k.includes("RTLH") || k.includes("PJU") || k.includes("PJUTS") || k.includes("PENGADAAN") || k.includes("PEMELIHARAAN")) {
    dataEksisting = "Belum terpenuhinya Sarana Prasarana";
    targetCapaian = "Terpenuhinya Sarana dan Prasarana";
  } else if (k.includes("POSYANDU") || k.includes("PMT") || k.includes("KPM") || k.includes("STUNTING")) {
    dataEksisting = "Terpenuhinya Operasional Posyandu & Kesehatan";
    targetCapaian = "Terpenuhinya Operasional Posyandu & Kesehatan";
  } else if (k.includes("MUSRENBANG") || k.includes("EVALUASI") || k.includes("RKPDES") || k.includes("APBDES") || k.includes("LAPORAN")) {
    dataEksisting = "Terpenuhinya Penyusunan Dokumen Perencanaan Desa";
    targetCapaian = "Terpenuhinya Penyusunan Dokumen Perencanaan Desa";
  } else if (k.includes("PENGAJIAN") || k.includes("PHBI") || k.includes("PHBN") || k.includes("PHJB") || k.includes("KARANG TARUNA") || k.includes("LPM") || k.includes("PKK") || k.includes("LINMAS") || k.includes("GURU NGAJI")) {
    dataEksisting = "Terpenuhinya Operasional & Kesejahteraan Lembaga Desa";
    targetCapaian = "Terpenuhinya Operasional & Kesejahteraan Lembaga Desa";
  } else if (k.includes("BUMDES") || k.includes("PANGAN") || k.includes("TANI") || k.includes("SAMPAH") || k.includes("BENCANA")) {
    dataEksisting = "Masih Perlunya Peningkatan Kapasitas & Sarana";
    targetCapaian = "Terpenuhinya Peningkatan Kapasitas & Sarana";
  }

  return {
    sdgsKe,
    dataEksisting,
    targetCapaian,
    pelaksanaKegiatan: "PPKD",
    waktuPelaksanaan: "Jan - Des",
  };
}

/**
 * Pemetaan kanonik item RKKD ke hirarki resmi SiskeuDes APBDes:
 * Bidang -> Sub Bidang -> Kode Kegiatan -> Jenis Belanja (5.1/5.2/5.3) -> Kode Rincian -> Uraian.
 * Item sejenis (mis. 10 Perangkat Desa, 4 Anggota BPD, RT+RW, Operasional Pemdes lintas sumber)
 * otomatis menyatu di bawah Kode Kegiatan & Rekening yang sama.
 */
export function mapRkkdToApbdesRekening(it: RkkdSyncedBelanjaItem): {
  bidangCode: "1" | "2" | "3" | "4" | "5";
  subBidangCode: string;
  subBidangName: string;
  kodeRekeningKegiatan: string;
  uraianSubKegiatan: string;
  jenisBelanjaKode: "5.1." | "5.2." | "5.3." | "5.4.";
  jenisBelanjaName: string;
  kodeRekeningRincian: string;
  uraian: string;
} {
  const normBidang = String(parseInt(it.bidangNo || "2", 10) || 2);
  const bCode = (["1", "2", "3", "4", "5"].includes(normBidang) ? normBidang : "2") as "1" | "2" | "3" | "4" | "5";

  // Jika item RKKD sudah membawa klasifikasi eksplisit dari Master Parameter Kode Rekening, prioritaskan langsung!
  if (it.kodeKegiatan && it.kodeRekeningBelanja) {
    const kegList = getSavedKodeKegiatanList();
    const rekList = getSavedRekeningApbdesList();
    const matchedKeg = kegList.find((item) => item.kodeKegiatan === it.kodeKegiatan);
    const matchedRek = rekList.find(
      (r) =>
        r.kode === it.kodeRekeningBelanja ||
        r.kode.replace(/\.$/, "") === it.kodeRekeningBelanja?.replace(/\.$/, "")
    );
    const rekCode = matchedRek?.kode || (it.kodeRekeningBelanja.endsWith(".") ? it.kodeRekeningBelanja : `${it.kodeRekeningBelanja}.`);
    const jbKode = (
      rekCode.startsWith("5.1")
        ? "5.1."
        : rekCode.startsWith("5.3")
        ? "5.3."
        : rekCode.startsWith("5.4")
        ? "5.4."
        : "5.2."
    ) as "5.1." | "5.2." | "5.3." | "5.4.";
    const jbName =
      jbKode === "5.1."
        ? "Belanja Pegawai"
        : jbKode === "5.3."
        ? "Belanja Modal"
        : jbKode === "5.4."
        ? "Belanja Tidak Terduga"
        : "Belanja Barang dan Jasa";
    const subBidCode = it.subBidangCode
      ? formatKodeKegiatanForApbdes(it.subBidangCode)
      : formatKodeKegiatanForApbdes(it.kodeKegiatan.split(".").slice(0, 2).join(".")) || `${bCode}.1`;

    return {
      bidangCode: bCode,
      subBidangCode: subBidCode,
      subBidangName: it.subBidangName || matchedKeg?.namaSubBidang || `Sub Bidang ${subBidCode}`,
      kodeRekeningKegiatan: formatKodeKegiatanForApbdes(it.kodeKegiatan) || `${subBidCode}.1`,
      uraianSubKegiatan: it.namaKegiatanSiskeudes || matchedKeg?.namaKegiatan || formatKegiatanTitleCase(it.kegiatan),
      jenisBelanjaKode: jbKode,
      jenisBelanjaName: jbName,
      kodeRekeningRincian: rekCode,
      uraian: it.uraianRekeningBelanja || matchedRek?.uraian || formatKegiatanTitleCase(it.kegiatan),
    };
  }

  const k = (it.kegiatan || "").toUpperCase();
  const subUpper = (it.subBidangName || "").toUpperCase();

  let subCode = `${bCode}.1`;
  if (subUpper.includes("SARANA PRASARANA PEMERINTAHAN")) subCode = "1.2";
  else if (subUpper.includes("ADMINISTRASI KEPENDUDUKAN")) subCode = "1.3";
  else if (subUpper.includes("TATA PRAJA")) subCode = "1.4";
  else if (subUpper.includes("PERTANAHAN")) subCode = "1.5";
  else if (subUpper.includes("PENDIDIKAN")) subCode = "2.1";
  else if (subUpper.includes("KESEHATAN")) subCode = "2.2";
  else if (subUpper.includes("PEKERJAAN UMUM")) subCode = "2.3";
  else if (subUpper.includes("KAWASAN PERMUKIMAN") || subUpper.includes("KAWASAN PEMUKIMAN")) subCode = "2.4";
  else if (subUpper.includes("KEHUTANAN")) subCode = "2.5";
  else if (subUpper.includes("PERHUBUNGAN")) subCode = "2.6";
  else if (subUpper.includes("ENERGI")) subCode = "2.7";
  else if (subUpper.includes("PARIWISATA")) subCode = "2.8";
  else if (subUpper.includes("KEBUDAYAAN")) subCode = "3.2";
  else if (subUpper.includes("KEPEMUDAAN")) subCode = "3.3";
  else if (subUpper.includes("KELEMBAGAAN")) subCode = "3.4";
  else if (subUpper.includes("PERTANIAN")) subCode = "4.2";
  else if (subUpper.includes("KAPASITAS APARATUR")) subCode = "4.3";
  else if (subUpper.includes("PEREMPUAN")) subCode = "4.4";
  else if (subUpper.includes("KOPERASI") || subUpper.includes("UMKM")) subCode = "4.5";
  else if (subUpper.includes("PENANAMAN MODAL") || subUpper.includes("BUMDES")) subCode = "4.6";
  else if (subUpper.includes("PERDAGANGAN") || subUpper.includes("PERINDUSTRIAN")) subCode = "4.7";
  else if (subUpper.includes("KEADAAN MENDESAK")) subCode = "5.3";

  // BIDANG 1 — Sub Bidang 1.1 (Siltap, Tunjangan, BPJS, Operasional Pemdes, BPD, RT/RW)
  if (bCode === "1" && subCode === "1.1") {
    if (k.includes("BPJS") || k.includes("JAMINAN SOSIAL")) {
      const isKades = k.includes("KEPALA DESA");
      const isBpd = k.includes("BPD");
      return {
        bidangCode: "1",
        subBidangCode: "1.1",
        subBidangName: it.subBidangName,
        kodeRekeningKegiatan: isBpd ? "1.1.6" : "1.1.3",
        uraianSubKegiatan: isBpd
          ? "Penyediaan Operasional BPD (Rapat, ATK, Makan Minum, Seragam, BPJS)"
          : "Penyediaan Jaminan Sosial bagi Kepala Desa dan Perangkat Desa",
        jenisBelanjaKode: "5.1.",
        jenisBelanjaName: "Belanja Pegawai",
        kodeRekeningRincian: isKades ? "5.1.3.01." : isBpd ? "5.1.4.02." : "5.1.3.02.",
        uraian: isKades
          ? "Jaminan Sosial Kepala Desa"
          : isBpd
          ? "Jaminan Sosial Ketenagakerjaan BPD"
          : "Jaminan Sosial Perangkat Desa",
      };
    }

    if (k.includes("KEPALA DESA") && (k.includes("SILTAP") || k.includes("PENGHASILAN") || k.includes("TUNJANGAN") || k.includes("THR") || k.includes("HARI RAYA"))) {
      const isThr = k.includes("THR") || k.includes("HARI RAYA");
      const isTunj = k.includes("TUNJANGAN") && !isThr;
      return {
        bidangCode: "1",
        subBidangCode: "1.1",
        subBidangName: it.subBidangName,
        kodeRekeningKegiatan: "1.1.1",
        uraianSubKegiatan: "Penyediaan Penghasilan Tetap dan Tunjangan Kepala Desa",
        jenisBelanjaKode: "5.1.",
        jenisBelanjaName: "Belanja Pegawai",
        kodeRekeningRincian: isThr ? "5.1.1.99." : isTunj ? "5.1.1.02." : "5.1.1.01.",
        uraian: isThr
          ? "Penerimaan Lain-Lain Kepala Desa yang Sah (THR)"
          : isTunj
          ? "Tunjangan Kepala Desa"
          : "Penghasilan Tetap Kepala Desa",
      };
    }

    if (
      k.includes("PERANGKAT") ||
      k.includes("SEKRETARIS") ||
      /\bKASI\b/.test(k) ||
      /\bKAUR\b/.test(k) ||
      k.includes("KEPALA DUSUN") ||
      /\bKADUS\b/.test(k)
    ) {
      const isThr = k.includes("THR") || k.includes("HARI RAYA");
      const isTunj = k.includes("TUNJANGAN") && !isThr;
      return {
        bidangCode: "1",
        subBidangCode: "1.1",
        subBidangName: it.subBidangName,
        kodeRekeningKegiatan: "1.1.2",
        uraianSubKegiatan: "Penyediaan Penghasilan Tetap dan Tunjangan Perangkat Desa",
        jenisBelanjaKode: "5.1.",
        jenisBelanjaName: "Belanja Pegawai",
        kodeRekeningRincian: isThr ? "5.1.2.99." : isTunj ? "5.1.2.02." : "5.1.2.01.",
        uraian: isThr
          ? "Tunjangan Hari Raya Perangkat Desa"
          : isTunj
          ? "Tunjangan Kinerja Perangkat Desa"
          : "Penghasilan Tetap Perangkat Desa",
      };
    }

    if (k.includes("BPD")) {
      const isOps = k.includes("OPERASIONAL") || k.includes("ATK") || k.includes("RAPAT");
      const isThr = k.includes("THR") || k.includes("HARI RAYA");
      return {
        bidangCode: "1",
        subBidangCode: "1.1",
        subBidangName: it.subBidangName,
        kodeRekeningKegiatan: isOps ? "1.1.6" : "1.1.5",
        uraianSubKegiatan: isOps
          ? "Penyediaan Operasional BPD"
          : "Penyediaan Tunjangan BPD",
        jenisBelanjaKode: isOps ? "5.2." : "5.1.",
        jenisBelanjaName: isOps ? "Belanja Barang dan Jasa" : "Belanja Pegawai",
        kodeRekeningRincian: isOps ? "5.2.1.01." : isThr ? "5.1.4.99." : "5.1.4.01.",
        uraian: isOps
          ? "Operasional BPD (Rapat, ATK, Seragam)"
          : isThr
          ? "Tunjangan Hari Raya BPD"
          : "Tunjangan Kedudukan Anggota BPD",
      };
    }

    if (/\bRT\b/.test(k) || /\bRW\b/.test(k) || k.includes("RT/RW") || k.includes("RT / RW")) {
      return {
        bidangCode: "1",
        subBidangCode: "1.1",
        subBidangName: it.subBidangName,
        kodeRekeningKegiatan: "1.1.7",
        uraianSubKegiatan: "Penyediaan Insentif/Operasional RT/RW",
        jenisBelanjaKode: "5.2.",
        jenisBelanjaName: "Belanja Barang dan Jasa",
        kodeRekeningRincian: "5.2.5.07.",
        uraian: "Insentif Ketua RT/RW",
      };
    }

    return {
      bidangCode: "1",
      subBidangCode: "1.1",
      subBidangName: it.subBidangName,
      kodeRekeningKegiatan: "1.1.4",
      uraianSubKegiatan: "Penyediaan Operasional Pemerintah Desa (ATK, Honor, Operasional Pemdes)",
      jenisBelanjaKode: "5.2.",
      jenisBelanjaName: "Belanja Barang dan Jasa",
      kodeRekeningRincian: "5.2.2.01.",
      uraian: formatKegiatanTitleCase(it.kegiatan),
    };
  }

  // BIDANG 2–5: Jenis Belanja 5.1 / 5.2 / 5.3
  const isPegawai = k.includes("INSENTIF") || k.includes("HONOR") || k.includes("TUNJANGAN");
  const isModal =
    k.includes("JALAN") ||
    k.includes("JALING") ||
    k.includes("HOTMIX") ||
    k.includes("BETON") ||
    k.includes("DRAINASE") ||
    k.includes("TPT") ||
    k.includes("DPT") ||
    k.includes("PJU") ||
    k.includes("GEDUNG") ||
    k.includes("REHAB") ||
    k.includes("PEMBANGUNAN") ||
    k.includes("PENGADAAN");
  const isMendesak = bCode === "5" && (k.includes("BLT") || k.includes("MENDESAK") || k.includes("BENCANA") || k.includes("DARURAT"));
  const jenisKode: "5.1." | "5.2." | "5.3." | "5.4." = isMendesak ? "5.4." : isPegawai && bCode === "1" ? "5.1." : isModal ? "5.3." : "5.2.";
  const jenisName =
    jenisKode === "5.1." ? "Belanja Pegawai" : jenisKode === "5.3." ? "Belanja Modal" : jenisKode === "5.4." ? "Belanja Tidak Terduga" : "Belanja Barang dan Jasa";
  const suggested = suggestRekeningBelanjaFromText(it.kegiatan, it.bidangNo.padStart(2, "0"));
  const rincianKode = suggested.kodeRekeningBelanja || (jenisKode === "5.1." ? "5.1.2.01." : jenisKode === "5.3." ? "5.3.5.01." : jenisKode === "5.4." ? "5.4.1.01." : "5.2.2.01.");
  const cleanTitle = formatKegiatanTitleCase(it.kegiatan);

  return {
    bidangCode: bCode,
    subBidangCode: subCode,
    subBidangName: it.subBidangName || `Kegiatan ${it.sumberDana}`,
    kodeRekeningKegiatan: `${subCode}.1`,
    uraianSubKegiatan: it.subBidangName || cleanTitle,
    jenisBelanjaKode: jenisKode,
    jenisBelanjaName: jenisName,
    kodeRekeningRincian: rincianKode,
    uraian: cleanTitle,
  };
}
