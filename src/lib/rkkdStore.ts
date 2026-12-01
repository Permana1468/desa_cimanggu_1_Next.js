// Helper store for Real-time RKKD Pagu & Belanja Synchronization with APBDes & RKP Desa (SiskeuDes)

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
  subBidangName: string;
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
  ADD: 916400000,
  DDS: 1530900000,
  PBH: 445623299,
  PBK: 1500000000,
  PBP: 130000000,
};

const STORAGE_KEY = "rkkd_pagu_store_v1";
const BELANJA_STORAGE_KEY = "rkkd_belanja_store_v1";

export interface SiskeudesBidangOption {
  bidangNo: string;
  bidangName: string;
  subBidangName: string;
}

/**
 * Daftar resmi Bidang & Sub Bidang SiskeuDes (Pemendagri 20/2018) untuk
 * pemetaan RKKD (ADD, DD, BHPRD, BANKEU, BANPROV) ke RKP Desa & APBDes.
 */
export const SISKEUDES_BIDANG_OPTIONS: SiskeudesBidangOption[] = [
  { bidangNo: "01", bidangName: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA", subBidangName: "Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa" },
  { bidangNo: "01", bidangName: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA", subBidangName: "Penyediaan Sarana Prasarana Pemerintahan Desa" },
  { bidangNo: "01", bidangName: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA", subBidangName: "Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan" },
  { bidangNo: "02", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangName: "Sub Bidang Pekerjaan Umum dan Penataan Ruang" },
  { bidangNo: "02", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangName: "Sub Bidang Kesehatan" },
  { bidangNo: "02", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangName: "Sub Bidang Kawasan Pemukiman" },
  { bidangNo: "02", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangName: "Sub Bidang Pendidikan" },
  { bidangNo: "02", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangName: "Sub Bidang Kehutanan dan Lingkungan Hidup" },
  { bidangNo: "02", bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", subBidangName: "Sub Bidang Perhubungan, Komunikasi dan Informatika" },
  { bidangNo: "03", bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN", subBidangName: "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat" },
  { bidangNo: "03", bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN", subBidangName: "Sub Bidang Kebudayaan dan Keagamaan" },
  { bidangNo: "03", bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN", subBidangName: "Sub Bidang Kepemudaan dan Olahraga" },
  { bidangNo: "03", bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN", subBidangName: "Sub Bidang Kelembagaan Masyarakat" },
  { bidangNo: "04", bidangName: "BIDANG PEMBERDAYAAN MASYARAKAT", subBidangName: "Sub Bidang Pertanian dan Peternakan" },
  { bidangNo: "04", bidangName: "BIDANG PEMBERDAYAAN MASYARAKAT", subBidangName: "Sub Bidang Peningkatan Kapasitas Aparatur Desa" },
  { bidangNo: "04", bidangName: "BIDANG PEMBERDAYAAN MASYARAKAT", subBidangName: "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga" },
  { bidangNo: "04", bidangName: "BIDANG PEMBERDAYAAN MASYARAKAT", subBidangName: "Sub Bidang Koperasi, Usaha Mikro Kecil dan Menengah (UMKM)" },
  { bidangNo: "05", bidangName: "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK", subBidangName: "Sub Bidang Penanggulangan Bencana" },
  { bidangNo: "05", bidangName: "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK", subBidangName: "Sub Bidang Keadaan Mendesak" },
];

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
  subBidangName: string;
  sasaranManfaat: string;
  waktuPelaksanaan: string;
  polaPelaksanaan: PolaPelaksanaan;
} {
  const k = (kegiatan || "").toUpperCase();

  // 05. BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK
  if (k.includes("BLT") || k.includes("MENDESAK") || k.includes("BENCANA") || k.includes("DARURAT")) {
    return {
      bidangNo: "05",
      bidangName: "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK",
      subBidangName: "Sub Bidang Keadaan Mendesak",
      sasaranManfaat: "Meningkatkan Ekonomi Masyarakat",
      waktuPelaksanaan: "12 Bulan",
      polaPelaksanaan: "SWAKELOLA",
    };
  }

  // 06. PEMBIAYAAN (Penyertaan Modal / Ketahanan Pangan BUMDes)
  if (k.includes("PENYERTAAN MODAL") || k.includes("PEMBIAYAAN")) {
    return {
      bidangNo: "06",
      bidangName: "PEMBIAYAAN",
      subBidangName: k.includes("MODAL") ? "Penyertaan Modal Desa" : "Pengeluaran Pembiayaan Lainnya",
      sasaranManfaat: "Meningkatkan Perekonomian Desa",
      waktuPelaksanaan: "12 Bulan",
      polaPelaksanaan: "SWAKELOLA",
    };
  }

  // 01. BIDANG PENYELENGGARAAN PEMERINTAHAN DESA
  if (
    k.includes("KEPALA DESA") ||
    k.includes("PERANGKAT") ||
    k.includes("SEKRETARIS") ||
    /\bKASI\b/.test(k) ||
    /\bKAUR\b/.test(k) ||
    k.includes("KEPALA DUSUN") ||
    /\bKADUS\b/.test(k) ||
    k.includes("SILTAP") ||
    k.includes("BPD") ||
    /\bRT\b/.test(k) ||
    /\bRW\b/.test(k) ||
    k.includes("RT/RW") ||
    k.includes("RT / RW") ||
    k.includes("BPJS KETENAGAKERJAAN PERANGKAT") ||
    k.includes("BPJS KETENAGA KERJAAN") ||
    k.includes("OPERASIONAL PEMERINTAH") ||
    k.includes("OPERASIONAL PEMDES")
  ) {
    return {
      bidangNo: "01",
      bidangName: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      subBidangName: "Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
      sasaranManfaat: "Meningkatkan Kinerja Pemerintah Desa",
      waktuPelaksanaan: "12 Bulan",
      polaPelaksanaan: "SWAKELOLA",
    };
  }

  if (
    k.includes("ATK") ||
    k.includes("LISTRIK") ||
    k.includes("INTERNET") ||
    k.includes("KEBERSIHAN") ||
    k.includes("SOPIR") ||
    k.includes("PERAWATAN KENDARAAN") ||
    k.includes("GEDUNG") ||
    k.includes("KANTOR DESA") ||
    k.includes("SARANA")
  ) {
    return {
      bidangNo: "01",
      bidangName: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      subBidangName: "Penyediaan Sarana Prasarana Pemerintahan Desa",
      sasaranManfaat: "Mendukung Sarana dan Prasarana Kantor Desa",
      waktuPelaksanaan: "12 Bulan",
      polaPelaksanaan: "SWAKELOLA",
    };
  }

  if (k.includes("DATA DIGITAL") || k.includes("PROFIL DESA") || k.includes("KEMISKINAN")) {
    return {
      bidangNo: "01",
      bidangName: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      subBidangName: "Pengelolaan Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
      sasaranManfaat: "Tersedianya Data yang Akurat",
      waktuPelaksanaan: "12 Bulan",
      polaPelaksanaan: k.includes("PROFIL") ? "PIHAK_KETIGA" : "SWAKELOLA",
    };
  }

  if (
    k.includes("RAPAT") ||
    k.includes("MUSYAWARAH") ||
    k.includes("PERENCANAAN") ||
    k.includes("APBDES") ||
    k.includes("LAPORAN") ||
    k.includes("SISTEM INFORMASI") ||
    k.includes("PILKADES")
  ) {
    return {
      bidangNo: "01",
      bidangName: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      subBidangName: "Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
      sasaranManfaat: "Mendukung Tata Kelola Pemerintahan Desa",
      waktuPelaksanaan: "1 Tahun",
      polaPelaksanaan: "SWAKELOLA",
    };
  }

  if (k.includes("PERTANAHAN") || k.includes("TANAH KAS") || k.includes("PBB")) {
    return {
      bidangNo: "01",
      bidangName: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      subBidangName: "Sub Bidang Pertanahan",
      sasaranManfaat: "Tertib Administrasi Pertanahan Desa",
      waktuPelaksanaan: "12 Bulan",
      polaPelaksanaan: "SWAKELOLA",
    };
  }

  // 03. BIDANG PEMBINAAN KEMASYARAKATAN
  if (k.includes("LINMAS") || k.includes("POS KEAMANAN") || k.includes("KETENTRAMAN") || k.includes("KEAMANAN")) {
    return {
      bidangNo: "03",
      bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN",
      subBidangName: "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
      sasaranManfaat: "Meningkatkan Keamanan & Ketertiban Desa",
      waktuPelaksanaan: "12 Bulan",
      polaPelaksanaan: "SWAKELOLA",
    };
  }

  if (
    k.includes("GURU NGAJI") ||
    k.includes("PENGAJIAN") ||
    k.includes("KEAGAMAAN") ||
    k.includes("FESTIVAL") ||
    k.includes("KESENIAN") ||
    k.includes("PHBI") ||
    k.includes("MAULID") ||
    k.includes("PHBN") ||
    k.includes("HUT RI") ||
    k.includes("ISRA") ||
    k.includes("MTQ")
  ) {
    return {
      bidangNo: "03",
      bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN",
      subBidangName: "Sub Bidang Kebudayaan dan Keagamaan",
      sasaranManfaat: "Menunjang Pembinaan Keagamaan & Budaya",
      waktuPelaksanaan: "12 Bulan",
      polaPelaksanaan: "SWAKELOLA",
    };
  }

  if (k.includes("KARANG TARUNA") || k.includes("KARANGTARUNA") || k.includes("OLAHRAGA") || k.includes("KEPEMUDAAN")) {
    return {
      bidangNo: "03",
      bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN",
      subBidangName: "Sub Bidang Kepemudaan dan Olahraga",
      sasaranManfaat: "Meningkatkan Kinerja Karang Taruna & Pemuda",
      waktuPelaksanaan: "12 Bulan",
      polaPelaksanaan: "SWAKELOLA",
    };
  }

  if (k.includes("LPM") || k.includes("PKK") || k.includes("LEMBAGA")) {
    return {
      bidangNo: "03",
      bidangName: "BIDANG PEMBINAAN KEMASYARAKATAN",
      subBidangName: "Sub Bidang Kelembagaan Masyarakat",
      sasaranManfaat: "Meningkatkan Kinerja Lembaga Kemasyarakatan",
      waktuPelaksanaan: "12 Bulan",
      polaPelaksanaan: "SWAKELOLA",
    };
  }

  // 04. BIDANG PEMBERDAYAAN MASYARAKAT
  if (k.includes("PERTANIAN") || k.includes("PETERNAKAN") || k.includes("KETAHANAN PANGAN") || k.includes("PANGAN")) {
    return {
      bidangNo: "04",
      bidangName: "BIDANG PEMBERDAYAAN MASYARAKAT",
      subBidangName: "Sub Bidang Pertanian dan Peternakan",
      sasaranManfaat: "Meningkatkan Ketahanan Pangan & Petani Desa",
      waktuPelaksanaan: "1 Tahun",
      polaPelaksanaan: "SWAKELOLA",
    };
  }

  if (k.includes("KAPASITAS") || k.includes("BIMTEK") || k.includes("PELATIHAN LKD")) {
    return {
      bidangNo: "04",
      bidangName: "BIDANG PEMBERDAYAAN MASYARAKAT",
      subBidangName: "Sub Bidang Peningkatan Kapasitas Aparatur Desa",
      sasaranManfaat: "Meningkatkan Kapasitas SDM Desa",
      waktuPelaksanaan: "1 Bulan",
      polaPelaksanaan: "SWAKELOLA",
    };
  }

  if (k.includes("PEREMPUAN") || k.includes("KELUARGA")) {
    return {
      bidangNo: "04",
      bidangName: "BIDANG PEMBERDAYAAN MASYARAKAT",
      subBidangName: "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
      sasaranManfaat: "Meningkatkan Pemberdayaan Perempuan Desa",
      waktuPelaksanaan: "1 Bulan",
      polaPelaksanaan: "SWAKELOLA",
    };
  }

  if (k.includes("UMKM") || k.includes("KOPERASI") || k.includes("EKONOMI PRODUKTIF")) {
    return {
      bidangNo: "04",
      bidangName: "BIDANG PEMBERDAYAAN MASYARAKAT",
      subBidangName: "Sub Bidang Koperasi, Usaha Micro Kecil dan Menengah (UMKM)",
      sasaranManfaat: "Meningkatkan Ekonomi Pelaku UMKM Desa",
      waktuPelaksanaan: "1 Tahun",
      polaPelaksanaan: "SWAKELOLA",
    };
  }

  // 02. BIDANG PELAKSANAAN PEMBANGUNAN DESA
  if (k.includes("PENDIDIKAN") || k.includes("SARJANA") || k.includes("SISWA") || k.includes("PAUD")) {
    return {
      bidangNo: "02",
      bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
      subBidangName: "Sub Bidang Pendidikan",
      sasaranManfaat: "Meningkatkan Kualitas Pendidikan Masyarakat",
      waktuPelaksanaan: "12 Bulan",
      polaPelaksanaan: "SWAKELOLA",
    };
  }

  if (
    k.includes("POSYANDU") ||
    k.includes("PMT") ||
    k.includes("BUMIL") ||
    k.includes("STUNTING") ||
    k.includes("KPM") ||
    k.includes("KESEHATAN") ||
    k.includes("TBC") ||
    k.includes("SIAGA") ||
    k.includes("DASA WISMA")
  ) {
    return {
      bidangNo: "02",
      bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
      subBidangName: "Sub Bidang Kesehatan",
      sasaranManfaat: "Tercapainya Desa Sehat & Bebas Stunting",
      waktuPelaksanaan: "12 Bulan",
      polaPelaksanaan: "SWAKELOLA",
    };
  }

  if (k.includes("SAMPAH") || k.includes("JAMBAN") || k.includes("MCK") || k.includes("RUMAH TIDAK LAYAK") || k.includes("RTLH")) {
    return {
      bidangNo: "02",
      bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
      subBidangName: "Sub Bidang Kawasan Pemukiman",
      sasaranManfaat: "Meningkatkan Kebersihan & Kenyamanan Lingkungan",
      waktuPelaksanaan: "1 Tahun",
      polaPelaksanaan: "SWAKELOLA",
    };
  }

  if (k.includes("LINGKUNGAN HIDUP") || k.includes("KEHUTANAN")) {
    return {
      bidangNo: "02",
      bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
      subBidangName: "Sub Bidang Kehutanan dan Lingkungan Hidup",
      sasaranManfaat: "Terkelolanya Lingkungan Hidup Milik Desa",
      waktuPelaksanaan: "1 Tahun",
      polaPelaksanaan: "SWAKELOLA",
    };
  }

  if (k.includes("RAMBU")) {
    return {
      bidangNo: "02",
      bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
      subBidangName: "Sub Bidang Perhubungan, Komunikasi dan Informatika",
      sasaranManfaat: "Meningkatkan Kenyamanan Transportasi Desa",
      waktuPelaksanaan: "1 Tahun",
      polaPelaksanaan: "SWAKELOLA",
    };
  }

  // Default 02 - Pekerjaan Umum dan Penataan Ruang (Jaling, Hotmix, Drainase, TPT, DPT, PJU)
  return {
    bidangNo: "02",
    bidangName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    subBidangName: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    sasaranManfaat: "Meningkatkan Infrastruktur & Akses Jalan Desa",
    waktuPelaksanaan: sumberDana === "PBK" || sumberDana === "DDS" ? "12 Bulan" : "1 Tahun",
    polaPelaksanaan: "SWAKELOLA",
  };
}

export function getRkkdPagus(): RkkdPaguData {
  if (typeof window === "undefined") return DEFAULT_RKKD_PAGU;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_RKKD_PAGU;
    const parsed = JSON.parse(raw);
    return {
      ADD: Number(parsed.ADD) || DEFAULT_RKKD_PAGU.ADD,
      DDS: Number(parsed.DDS) || DEFAULT_RKKD_PAGU.DDS,
      PBH: Number(parsed.PBH) || DEFAULT_RKKD_PAGU.PBH,
      PBK: Number(parsed.PBK) || DEFAULT_RKKD_PAGU.PBK,
      PBP: Number(parsed.PBP) || DEFAULT_RKKD_PAGU.PBP,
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
  const defaults = getDefaultRkkdBelanjaStore();
  if (typeof window === "undefined") return defaults;
  try {
    const raw = localStorage.getItem(BELANJA_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      ADD: Array.isArray(parsed.ADD) && parsed.ADD.length > 0 ? normalizeBelanjaItems("ADD", parsed.ADD) : defaults.ADD,
      DDS: Array.isArray(parsed.DDS) && parsed.DDS.length > 0 ? normalizeBelanjaItems("DDS", parsed.DDS) : defaults.DDS,
      PBH: Array.isArray(parsed.PBH) && parsed.PBH.length > 0 ? normalizeBelanjaItems("PBH", parsed.PBH) : defaults.PBH,
      PBK: Array.isArray(parsed.PBK) && parsed.PBK.length > 0 ? normalizeBelanjaItems("PBK", parsed.PBK) : defaults.PBK,
      PBP: Array.isArray(parsed.PBP) && parsed.PBP.length > 0 ? normalizeBelanjaItems("PBP", parsed.PBP) : defaults.PBP,
    };
  } catch {
    return defaults;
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
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function saveRkkdSectionItems<T>(storageKey: string, items: T[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(storageKey, JSON.stringify(items));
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
  jenisBelanjaKode: "5.1." | "5.2." | "5.3.";
  jenisBelanjaName: string;
  kodeRekeningRincian: string;
  uraian: string;
} {
  const normBidang = String(parseInt(it.bidangNo || "2", 10) || 2);
  const bCode = (["1", "2", "3", "4", "5"].includes(normBidang) ? normBidang : "2") as "1" | "2" | "3" | "4" | "5";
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
  else if (subUpper.includes("KAWASAN PEMUKIMAN")) subCode = "2.4";
  else if (subUpper.includes("KEHUTANAN")) subCode = "2.5";
  else if (subUpper.includes("PERHUBUNGAN")) subCode = "2.6";
  else if (subUpper.includes("KEBUDAYAAN")) subCode = "3.2";
  else if (subUpper.includes("KEPEMUDAAN")) subCode = "3.3";
  else if (subUpper.includes("KELEMBAGAAN")) subCode = "3.4";
  else if (subUpper.includes("PERTANIAN")) subCode = "4.2";
  else if (subUpper.includes("KAPASITAS APARATUR")) subCode = "4.3";
  else if (subUpper.includes("PEREMPUAN")) subCode = "4.4";
  else if (subUpper.includes("KOPERASI") || subUpper.includes("UMKM")) subCode = "4.6";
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
        uraianSubKegiatan: "Penyediaan Insentif / Operasional RT/RW",
        jenisBelanjaKode: "5.2.",
        jenisBelanjaName: "Belanja Barang dan Jasa",
        kodeRekeningRincian: "5.2.5.01.",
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
  const isMendesak = bCode === "5" && (k.includes("BLT") || k.includes("MENDESAK"));
  const jenisKode: "5.1." | "5.2." | "5.3." = isPegawai && bCode === "1" ? "5.1." : isModal ? "5.3." : "5.2.";
  const jenisName =
    jenisKode === "5.1." ? "Belanja Pegawai" : jenisKode === "5.3." ? "Belanja Modal" : isMendesak ? "Belanja Tidak Terduga" : "Belanja Barang dan Jasa";
  const rincianKode = jenisKode === "5.1." ? "5.1.2.01." : jenisKode === "5.3." ? "5.3.5.01." : isMendesak ? "5.4.1.01." : "5.2.2.01.";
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
