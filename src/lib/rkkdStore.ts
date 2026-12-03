// Helper store for Real-time RKKD Pagu & Belanja Synchronization with APBDes & RKP Desa (SiskeuDes)
import {
  getSavedKodeKegiatanList,
  getSavedKodeKegiatanMap,
  getSavedRekeningApbdesList,
  getSavedRekeningApbdesMap,
  getCachedBelanjaLevel4Options,
  CURRENT_PARAM_SCHEMA_VERSION,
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
  PBP: 40000000,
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
  return parts
    .map((p, idx) => {
      const trimmed = p.trim();
      if (idx === 2) {
        if (/^\d+$/.test(trimmed)) return String(parseInt(trimmed, 10)).padStart(2, "0");
        return trimmed;
      }
      return /^\d+$/.test(trimmed) ? String(parseInt(trimmed, 10)) : trimmed;
    })
    .join(".");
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
  return getCachedBelanjaLevel4Options();
}

const TYPO_EXACT_MAP: Record<string, string> = {
  pengadan: "pengadaan",
  pgadaan: "pengadaan",
  pngadaan: "pengadaan",
  pengadaanbrg: "pengadaan barang",
  pembangun: "pembangunan",
  pembngunan: "pembangunan",
  pmbangunan: "pembangunan",
  rehablitasi: "rehabilitasi",
  rehabillitasi: "rehabilitasi",
  pemeliharan: "pemeliharaan",
  pmeliharaan: "pemeliharaan",
  ketenagakerjan: "ketenagakerjaan",
  ketengakerjaan: "ketenagakerjaan",
  perangkt: "perangkat",
  prangkat: "perangkat",
  perangkatdesaa: "perangkat desa",
  kepaladesaa: "kepala desa",
  kpla: "kepala",
  posiyandu: "posyandu",
  posyadu: "posyandu",
  drinase: "drainase",
  drainse: "drainase",
  betonsasi: "betonisasi",
  hotmik: "hotmix",
  hotmixs: "hotmix",
  aspl: "aspal",
  komputr: "komputer",
  kompter: "komputer",
  leptop: "laptop",
  lapotop: "laptop",
  laptp: "laptop",
  printr: "printer",
  priter: "printer",
  mebeler: "mebelair",
  mebel: "mebelair",
  kursii: "kursi",
  mejaa: "meja",
  sistem: "sistem",
  soun: "sound",
  stuting: "stunting",
  stantig: "stunting",
  insentip: "insentif",
  insntif: "insentif",
  oprational: "operasional",
  oprasional: "operasional",
  honorarim: "honorarium",
  honorer: "honor",
  puskesoss: "puskesos",
  puskeso: "puskesos",
  sertipikat: "sertifikat",
  sertfikat: "sertifikat",
  kegitan: "kegiatan",
  kegiatn: "kegiatan",
  peralatan: "peralatan",
  pralatan: "peralatan",
  perlengkpan: "perlengkapan",
  kntor: "kantor",
  kantr: "kantor",
  kndaraan: "kendaraan",
  kendaraaan: "kendaraan",
  ambulan: "ambulans",
  jembatn: "jembatan",
  jln: "jalan",
  jalingg: "jaling",
  brg: "barang",
  elektronik: "elektronik",
  elektronk: "elektronik",
  pertanin: "pertanian",
  perternakan: "peternakan",
  periknan: "perikanan",
  perpustakan: "perpustakaan",
  olahrga: "olahraga",
  olahrg: "olahraga",
  pelatihn: "pelatihan",
  bmtk: "bimtek",
  bimbngan: "bimbingan",
  seragm: "seragam",
  pakaia: "pakaian",
  pakaiian: "pakaian",
  bumn: "bumdes",
  bumds: "bumdes",
  listrk: "listrik",
  internett: "internet",
  intrnet: "internet",
  indihom: "indihome",
  smph: "sampah",
  smpah: "sampah",
  rtlh: "rtlh",
  rutilahu: "rutilahu",
  tpt: "tpt",
  dpt: "dpt",
  pju: "pju",
  atk: "atk",
};

const FUZZY_CANONICAL_WORDS = [
  "pengadaan", "pembangunan", "rehabilitasi", "pemeliharaan", "operasional",
  "honorarium", "insentif", "tunjangan", "penghasilan", "perangkat", "komputer",
  "laptop", "printer", "scanner", "proyektor", "mebelair", "elektronik",
  "kendaraan", "ambulans", "jembatan", "drainase", "betonisasi", "hotmix",
  "posyandu", "stunting", "puskesos", "sertifikat", "pelatihan", "pertanian",
  "peternakan", "perikanan", "kesehatan", "pendidikan", "perpustakaan",
  "olahraga", "keamanan", "internet", "listrik", "seragam", "pakaian",
  "konsumsi", "perjalanan", "ketahanan", "masyarakat", "lingkungan",
];

const KNOWN_SAFE_WORDS = new Set([
  ...FUZZY_CANONICAL_WORDS,
  "barang", "kantor", "linmas", "traktor", "sistem", "sound", "system",
  "tenis", "meja", "kursi", "lemari", "sofa", "aula", "desa", "guru",
  "ngaji", "kader", "bides", "bumil", "balita", "lansia", "ketua", "wakil",
  "anggota", "sekdes", "kades", "kaur", "kasi", "kadus", "dusun", "jalan",
  "jaling", "rapat", "bantuan", "modal", "tanah", "gedung", "sampah", "warga",
]);

function boundedLevenshtein(a: string, b: string, maxDist = 2): number {
  if (Math.abs(a.length - b.length) > maxDist) return maxDist + 1;
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    let rowMin = dp[0];
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = tmp;
      if (dp[j] < rowMin) rowMin = dp[j];
    }
    if (rowMin > maxDist) return maxDist + 1;
  }
  return dp[b.length];
}

/**
 * Membersihkan & memperbaiki typo umum penulisan item kegiatan/barang dalam bahasa Indonesia
 * secara instan tanpa mengubah singkatan resmi SiskeuDes (TPT, DPT, PJU, BLT, BPD, RT/RW, ATK).
 */
export function normalizeIndonesianItemTypo(raw: string): {
  corrected: string;
  changed: boolean;
} {
  const trimmed = (raw || "").trim().replace(/\s+/g, " ");
  if (!trimmed) return { corrected: "", changed: false };
  const wasAllUpper = trimmed === trimmed.toUpperCase() && /[A-Z]/.test(trimmed);

  let changed = false;
  const fixedTokens = trimmed.split(" ").map((token) => {
    const m = token.match(/^([^A-Za-z0-9]*)([A-Za-z0-9-]+)([^A-Za-z0-9]*)$/);
    if (!m) return token;
    const [, prefix, core, suffix] = m;
    const lower = core.toLowerCase();
    if (lower.length < 3 || /^\d+$/.test(lower) || UPPER_ACRONYMS.has(core.toUpperCase())) {
      return token;
    }

    let replacement: string | null = TYPO_EXACT_MAP[lower] || null;
    if (!replacement && lower.length >= 6 && !KNOWN_SAFE_WORDS.has(lower)) {
      const allowedDist = lower.length >= 8 ? 2 : 1;
      let bestDist = allowedDist + 1;
      let bestWord: string | null = null;
      for (const cand of FUZZY_CANONICAL_WORDS) {
        // Wajib huruf awal sama agar kata valid yang mirip panjang tidak tertukar
        if (cand[0] !== lower[0]) continue;
        if (Math.abs(cand.length - lower.length) > allowedDist) continue;
        const d = boundedLevenshtein(lower, cand, allowedDist);
        if (d < bestDist) {
          bestDist = d;
          bestWord = cand;
        }
      }
      replacement = bestWord;
    }

    if (!replacement || replacement === lower) return token;
    changed = true;
    const styled = wasAllUpper
      ? replacement.toUpperCase()
      : core[0] === core[0].toUpperCase()
      ? replacement.charAt(0).toUpperCase() + replacement.slice(1)
      : replacement;
    return `${prefix}${styled}${suffix}`;
  });

  const joined = fixedTokens.join(" ").replace(/\s+/g, " ").trim();
  return { corrected: joined, changed: changed && joined.toLowerCase() !== trimmed.toLowerCase() };
}

export function suggestRekeningBelanjaFromText(
  kegiatanText: string,
  bidangNo: string,
  kodeKegiatan?: string
): { kodeRekeningBelanja: string; uraianRekeningBelanja: string } {
  const k = normalizeIndonesianItemTypo(kegiatanText || "").corrected.toUpperCase();
  const rekMap = getSavedRekeningApbdesMap();
  const findByCode = (kode: string, fallbackUraian: string) => {
    const cleanKode = kode.endsWith(".") ? kode : `${kode}.`;
    const found = rekMap.get(cleanKode) || rekMap.get(cleanKode.replace(/\.$/, ""));
    return {
      kodeRekeningBelanja: found?.kode || cleanKode,
      uraianRekeningBelanja: found?.uraian || fallbackUraian,
    };
  };

  if (bidangNo === "06" || k.includes("PENYERTAAN MODAL") || k.includes("PEMBIAYAAN")) {
    return findByCode("6.2.2.01.", "Penyertaan Modal Desa");
  }
  if (k.includes("PELATIHAN KEPALA DESA") || k.includes("PENINGKATAN KAPASITAS") || (k.includes("PELATIHAN") && (bidangNo === "04" || k.includes("LKD")))) {
    return findByCode("5.2.3.03.", "Belanja Kursus Pelatihan");
  }
  if (k.includes("MITIGASI BENCANA") || kodeKegiatan === "03.01.04") {
    return findByCode("5.2.7.03.", "Belanja Bantuan Bangunan untuk Diserahkan kepada Masyarakat");
  }
  if (
    bidangNo === "05" ||
    k.includes("BLT") ||
    k.includes("MENDESAK") ||
    ((k.includes("BENCANA") || k.includes("DARURAT") || k.includes("DESTANA")) && !k.includes("KAPASITAS") && !k.includes("PELATIHAN"))
  ) {
    return findByCode("5.4.1.01.", "Belanja Tidak Terduga");
  }
  if (bidangNo === "01") {
    if (k.includes("BPJS") || k.includes("JAMINAN SOSIAL") || k.includes("JAMINAN KES")) {
      if (k.includes("BPD")) return findByCode("5.1.3.04.", "Jaminan Ketenagakerjaan Perangkat Desa");
      if (k.includes("KES.") || k.includes("KESEHATAN")) {
        if (k.includes("KEPALA DESA") || /\bKADES\b/.test(k)) return findByCode("5.1.3.01.", "Jaminan Kesehatan Kepala Desa");
        return findByCode("5.1.3.02.", "Jaminan Kesehatan Perangkat Desa");
      }
      if (k.includes("KEPALA DESA") || /\bKADES\b/.test(k)) return findByCode("5.1.3.03.", "Jaminan Ketenagakerjaan Kepala Desa");
      return findByCode("5.1.3.04.", "Jaminan Ketenagakerjaan Perangkat Desa");
    }
    if (k.includes("SEKRETARIS") || k.includes("SEKDES") || /\bKASI\b/.test(k) || /\bKAUR\b/.test(k) || k.includes("KEPALA DUSUN") || /\bKADUS\b/.test(k) || (k.includes("PERANGKAT") && !k.includes("KADES"))) {
      if (k.includes("BPD")) {
        if (k.includes("OPERASIONAL") || k.includes("RAPAT")) return findByCode("5.2.2.07.", "Belanja Jasa Honorarium Staf Administrasi BPD");
        if (k.includes("ATK")) return findByCode("5.2.1.01.", "Belanja Alat Tulis Kantor dan Benda Pos");
        if (k.includes("THR") || k.includes("HARI RAYA") || k.includes("KINERJA") || k.includes("BPD - ")) {
          return findByCode("5.1.4.02.", "Tunjangan Kinerja BPD");
        }
        return findByCode("5.1.4.01.", "Tunjangan Kedudukan BPD");
      }
      if (k.includes("TPAPD") || k.includes("BANPROV") || k.includes("PERANGKAT DESA - ")) {
        return findByCode("5.1.2.90.", "Tunjangan Penghasilan Aparatur Pemerintah Desa Perangkat Desa");
      }
      if (k.includes("THR") || k.includes("HARI RAYA")) return findByCode("5.1.2.99.", "Penerimaan Lain-lain Perangkat Desa yang Sah");
      if (k.includes("TUNJANGAN")) return findByCode("5.1.2.02.", "Tunjangan Perangkat Desa");
      return findByCode("5.1.2.01.", "Penghasilan Tetap Perangkat Desa");
    }
    if (k.includes("KEPALA DESA") || /\bKADES\b/.test(k)) {
      if (k.includes("TPAPD") || k.includes("BANPROV") || k.includes("PERANGKAT DESA - KADES")) {
        return findByCode("5.1.1.90.", "Tunjangan Penghasilan Aparatur Pemerintah Desa Kepala Desa");
      }
      if (k.includes("THR") || k.includes("HARI RAYA")) return findByCode("5.1.1.99.", "Penerimaan Lain-lain Kepala Desa yang Sah");
      if (k.includes("TUNJANGAN")) return findByCode("5.1.1.02.", "Tunjangan Kepala Desa");
      return findByCode("5.1.1.01.", "Penghasilan Tetap Kepala Desa");
    }
    if (k.includes("BPD")) {
      if (k.includes("OPERASIONAL") || k.includes("RAPAT")) return findByCode("5.2.2.07.", "Belanja Jasa Honorarium Staf Administrasi BPD");
      if (k.includes("ATK")) return findByCode("5.2.1.01.", "Belanja Alat Tulis Kantor dan Benda Pos");
      if (k.includes("THR") || k.includes("HARI RAYA") || k.includes("KINERJA") || k.includes("BPD - ")) {
        return findByCode("5.1.4.02.", "Tunjangan Kinerja BPD");
      }
      return findByCode("5.1.4.01.", "Tunjangan Kedudukan BPD");
    }
    if (/\bRT\b/.test(k) || /\bRW\b/.test(k) || k.includes("RT/RW")) {
      return findByCode("5.2.5.08.", "Belanja Insentif/Operasional RT/RW");
    }
    if (k.includes("ATK")) return findByCode("5.2.1.01.", "Belanja Alat Tulis Kantor dan Benda Pos");
    if (k.includes("ALMANAK") || k.includes("KALENDER")) return findByCode("5.2.1.05.", "Belanja Barang Cetak dan Penggandaan");
    if (k.includes("RAPAT") && !k.includes("MEJA RAPAT")) return findByCode("5.2.1.06.", "Belanja Barang Konsumsi (Makan/Minum)");
    if (k.includes("MUSRENBANG")) return findByCode("5.2.1.06.", "Belanja Barang Konsumsi (Makan/Minum)");
    if (k.includes("PENYUSUNAN RKP") || k.includes("PENYUSUNAN APB")) return findByCode("5.2.1.01.", "Belanja Alat Tulis Kantor dan Benda Pos");
    if (k.includes("PAKAIAN") || k.includes("SERAGAM")) return findByCode("5.2.1.09.", "Belanja Pakaian Dinas/Seragam/Atribut");
    if (k.includes("STAFF") || k.includes("STAF")) return findByCode("5.2.2.03.", "Belanja Jasa Honorarium/Insentif Pelayanan Desa");
    if (k.includes("KEBERSIHAN") || k.includes("SOPIR") || k.includes("OPERATOR")) {
      return findByCode("5.2.2.02.", "Belanja Jasa Honorarium Pembantu Tugas Umum Desa/Operator");
    }
    if (k.includes("PUSKESOS") || k.includes("FASILITATOR") || k.includes("THR PETUGAS") || k.includes("POTENSI PAJAK")) {
      return findByCode("5.2.2.05.", "Belanja Jasa Honorarium Petugas");
    }
    if (k.includes("LISTRIK")) return findByCode("5.2.5.01.", "Belanja Jasa Langganan Listrik");
    if (k.includes("INTERNET") || k.includes("INDIHOME") || k.includes("WIFI")) return findByCode("5.2.5.05.", "Belanja Jasa Langganan Internet");
    if (k.includes("PAJAK KENDARAAN")) return findByCode("5.2.5.07.", "Belanja Jasa Perpanjangan Izin / Pajak Kendaraan");
    if (k.includes("PAJAK BUMI") || k.includes("PBB")) return findByCode("5.2.5.99.", "Belanja Operasional Perkantoran lainnya");
    if (k.includes("PERAWATAN KENDARAAN")) return findByCode("5.2.6.02.", "Belanja Pemeliharaan Kendaraan Bermotor");
    if (k.includes("PERBAIKAN")) return findByCode("5.2.6.03.", "Belanja Pemeliharaan Peralatan");
    if (k.includes("SERTIFIKASI TANAH")) return findByCode("5.3.1.03.", "Belanja Modal Pengukuran dan Pembuatan Sertifikat Tanah");
    if (k.includes("TENIS MEJA") || k.includes("OLAHRAGA")) return findByCode("5.3.9.02.", "Belanja Khusus Olahraga");
    if (k.includes("MEBELAIR") || k.includes("KURSI") || k.includes("LEMARI") || k.includes("MEJA")) return findByCode("5.3.2.04.", "Belanja Modal Peralatan Mebelair dan Aksesoris Ruangan");
    if (k.includes("KOMPUTER") || k.includes("LAPTOP") || k.includes("PRINTER") || k.includes("TABLET") || k.includes("SCANNER") || k.includes("PROYEKTOR")) return findByCode("5.3.2.03.", "Belanja Modal Peralatan Komputer");
    if (k.includes("KAMERA") || k.includes("DRON") || k.includes("SOUND SYSTEM") || k.includes("SOUND SISTEM") || k.includes("CCTV") || k.includes("ELEKTRONIK")) return findByCode("5.3.2.02.", "Belanja Modal Peralatan Elektronik dan Alat Studio");
    if (k.includes("KENDARAAN") || k.includes("MOTOR") || k.includes("MOBIL")) return findByCode("5.3.3.02.", "Belanja Modal Kendaraan Darat Bermotor");
    if (k.includes("GEDUNG") || k.includes("REHAB") || (k.includes("KANTOR") && !k.includes("PENGADAAN"))) return findByCode("5.3.4.03.", "Belanja Modal Gedung, Bangunan, Taman - Bahan Baku/Material");
    return findByCode("5.2.5.99.", "Belanja Operasional Perkantoran lainnya");
  }

  if (k.includes("TENIS MEJA") || k.includes("OLAHRAGA") || k.includes("BOLA") || k.includes("BADMINTON") || k.includes("VOLLY") || k.includes("FUTSAL")) {
    return findByCode("5.3.9.02.", "Belanja Khusus Olahraga");
  }
  if (k.includes("BUKU") || k.includes("PERPUSTAKAAN") || k.includes("TAMAN BACA")) {
    return findByCode("5.3.9.01.", "Belanja Khusus Pendidikan dan Perpustakaan");
  }
  if (k.includes("KOMPUTER") || k.includes("LAPTOP") || k.includes("PRINTER") || k.includes("SCANNER") || k.includes("TABLET") || k.includes("PC") || k.includes("SERVER") || k.includes("PROYEKTOR")) {
    return findByCode("5.3.2.03.", "Belanja Modal Peralatan Komputer");
  }
  if (k.includes("MEBELAIR") || k.includes("MEJA") || k.includes("KURSI") || k.includes("LEMARI") || k.includes("RAK ") || k.includes("SOFA") || k.includes("AC ") || k.includes("KIPAS ANGIN") || k.includes("DISPEN")) {
    return findByCode("5.3.2.04.", "Belanja Modal Peralatan Mebelair dan Aksesoris Ruangan");
  }
  if (k.includes("KAMERA") || k.includes("DRON") || k.includes("SOUND SYSTEM") || k.includes("SOUND SISTEM") || k.includes("SPEAKER") || k.includes("MICROPHONE") || k.includes("TELEVISI") || /\bTV\b/.test(k) || /\bHT\b/.test(k) || k.includes("CCTV") || k.includes("ELEKTRONIK")) {
    return findByCode("5.3.2.02.", "Belanja Modal Peralatan Elektronik dan Alat Studio");
  }
  if (k.includes("KENDARAAN") || k.includes("MOTOR") || k.includes("MOBIL") || k.includes("AMBULANS") || k.includes("OPERASIONAL RODA")) {
    return findByCode("5.3.3.02.", "Belanja Modal Kendaraan Darat Bermotor");
  }
  if (k.includes("PUPUK") || k.includes("PESTISIDA") || k.includes("OBAT PERTANIAN")) {
    return findByCode("5.2.1.12.", "Belanja Pupuk/Obat-obatan Pertanian");
  }
  if (k.includes("ALAT PERTANIAN") || k.includes("TRAKTOR") || k.includes("MESIN RUMPUT") || k.includes("PERIKANAN") || k.includes("PETERNAKAN")) {
    return findByCode("5.3.2.09.", "Belanja Modal Peralatan Khusus Pertanian/Peternakan/Perikanan");
  }
  if (k.includes("APAR") || k.includes("BBM") || k.includes("BENSIN") || k.includes("SOLAR")) {
    return findByCode("5.2.1.04.", "Belanja Bahan Bakar Minyak/Gas/Isi Ulang Tabung Pemadam Kebakaran");
  }
  if (k.includes("KEBERSIHAN") || k.includes("SAPU") || k.includes("TEMPAT SAMPAH") || k.includes("GEROBAK SAMPAH")) {
    return findByCode("5.2.1.03.", "Belanja Perlengkapan Alat Rumah Tangga dan Bahan Kebersihan");
  }
  if (k.includes("ATK") || k.includes("KERTAS") || k.includes("TINTA") || k.includes("MATERAI")) {
    return findByCode("5.2.1.01.", "Belanja Alat Tulis Kantor dan Benda Pos");
  }
  if (k.includes("SERAGAM") || k.includes("PAKAIAN") || k.includes("ROMPI") || k.includes("BAJU")) {
    return findByCode("5.2.1.09.", "Belanja Pakaian Dinas/Seragam/Atribut");
  }

  if (k.includes("JEMBATAN")) return findByCode("5.3.6.03.", "Belanja Modal Jembatan - Bahan Baku/Material");
  if (
    k.includes("DRAINASE") ||
    k.includes("TPT") ||
    k.includes("DPT") ||
    k.includes("IRIGASI") ||
    k.includes("GORONG") ||
    k.includes("TURAP")
  ) {
    if (k.includes("JALING") || k.includes("HOTMIX") || k.includes("BETON") || k.includes("JALAN")) {
      return findByCode("5.3.5.03.", "Belanja Modal Jalan - Bahan Baku/Material");
    }
    return findByCode("5.3.7.03.", "Belanja Modal Irigasi/Embung/Drainase/dll - Bahan Baku/Material");
  }
  if (k.includes("PJU") || k.includes("AIR BERSIH") || k.includes("SUMUR") || k.includes("SAB")) {
    return findByCode("5.3.8.03.", "Belanja Modal Jaringan/Instalasi - Bahan Baku/Material");
  }
  if (k.includes("PEMELIHARAAN JALAN")) return findByCode("5.2.6.05.", "Belanja Pemeliharaan Jalan");
  if (k.includes("JALAN") || k.includes("JALING") || k.includes("HOTMIX") || k.includes("BETON") || k.includes("ASPAL") || k.includes("RABAT") || kodeKegiatan === "02.03.10" || kodeKegiatan === "02.03.11") {
    return findByCode("5.3.5.03.", "Belanja Modal Jalan - Bahan Baku/Material");
  }
  if (/\bTENSI(METER)?\b/.test(k) || k.includes("GULA DARAH") || k.includes("TIMBANGAN") || k.includes("ALAT UNTUK BIDES")) {
    return findByCode("5.3.2.08.", "Belanja Modal Peralatan Khusus Kesehatan");
  }
  if (k.includes("GEDUNG") || (k.includes("POSYANDU") && (k.includes("BANGUN") || k.includes("REHAB"))) || k.includes("MCK") || (k.includes("MADRASAH") && (k.includes("BANGUN") || k.includes("REHAB")))) {
    return findByCode("5.3.4.03.", "Belanja Modal Gedung, Bangunan, Taman - Bahan Baku/Material");
  }
  if (k.includes("RTLH") || k.includes("RUTILAHU")) {
    return findByCode("5.2.7.03.", "Belanja Bantuan Bangunan untuk Diserahkan kepada Masyarakat");
  }
  if (k.includes("SARJANA") || k.includes("BEASISWA")) {
    return findByCode("5.2.7.05.", "Belanja Beasiswa Berprestasi/Masyarakat Miskin");
  }
  if (k.includes("KETAHANAN PANGAN")) {
    return findByCode("5.2.7.04.", "Belanja Bantuan Bibit Tanaman/Hewan/Ikan untuk Diserahkan kepada Masyarakat");
  }
  if (k.includes("GERAKAN PANGAN MURAH") || k.includes("GPM")) {
    return findByCode("5.2.7.01.", "Belanja Bahan Perlengkapan untuk Diserahkan kepada Masyarakat");
  }
  if (k.includes("DATA DIGITAL")) {
    return findByCode("5.2.5.05.", "Belanja Jasa Langganan Internet");
  }
  if (k.includes("SAMPAH")) {
    return findByCode("5.2.2.02.", "Belanja Jasa Honorarium Pembantu Tugas Umum Desa/Operator");
  }
  if (k.includes("BPJS")) {
    return findByCode("5.1.3.04.", "Jaminan Ketenagakerjaan Perangkat Desa");
  }
  if (k.includes("TBC") || k.includes("SIAGA")) {
    return findByCode("5.2.1.10.", "Belanja Obat-obatan / Bahan Medis Habis Pakai");
  }
  if (k.includes("PHBI") || k.includes("PHBN") || k.includes("PHJB") || k.includes("PENGAJIAN") || k.includes("STUNTING") || k.includes("PMT") || k.includes("MAKAN")) {
    return findByCode("5.2.1.06.", "Belanja Barang Konsumsi (Makan/Minum)");
  }
  if (k.includes("INSENTIF") || k.includes("KADER") || k.includes("KPM") || k.includes("GURU NGAJI") || k.includes("LINMAS") || k.includes("KARANG TARUNA") || k.includes("LPM") || k.includes("PKK") || k.includes("DASA WISMA") || k.includes("OPERASIONAL POSYANDU")) {
    return findByCode("5.2.2.05.", "Belanja Jasa Honorarium Petugas");
  }
  if (k.includes("PEMBERDAYAAN") || k.includes("PELATIHAN") || k.includes("BIMTEK") || k.includes("PENYULUHAN")) {
    return findByCode("5.2.2.04.", "Belanja Jasa Honorarium Tenaga Ahli/Profesi/Konsultan/Narasumber");
  }
  if (k.includes("PENGADAAN") || k.includes("SARANA")) {
    return findByCode("5.3.9.99.", "Belanja Modal Lainnya");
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
  const k = normalizeIndonesianItemTypo(kegiatan || "").corrected.toUpperCase();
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
    const kegMap = getSavedKodeKegiatanMap();
    const matchedKeg = kegMap.get(kodeKegiatan);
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
  if (k.includes("BENCANA") || (k.includes("DESTANA") && !k.includes("KAPASITAS") && !k.includes("PELATIHAN"))) {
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

  // 04. Pelatihan Kepala Desa, LKD & Kapasitas Aparatur (prioritaskan sebelum cek KEPALA DESA agar Pelatihan Kades tidak masuk Siltap!)
  if (k.includes("PELATIHAN LKD")) {
    return buildResult(
      "03",
      "BIDANG PEMBINAAN KEMASYARAKATAN",
      "03.04",
      "Sub Bidang Kelembagaan Masyarakat",
      "03.04.04",
      "Pelatihan Pembinaan Lembaga Kemasyarakatan",
      "Meningkatkan Kapasitas Lembaga Kemasyarakatan Desa",
      "1 Bulan"
    );
  }
  if (k.includes("PELATIHAN KEPALA DESA") || k.includes("KAPASITAS") || k.includes("BIMTEK")) {
    return buildResult(
      "04",
      "BIDANG PEMBERDAYAAN MASYARAKAT",
      "04.03",
      "Sub Bidang Peningkatan Kapasitas Aparatur Desa",
      "04.03.01",
      "Peningkatan Kapasitas Kepala Desa",
      "Meningkatkan Kapasitas SDM Desa",
      "1 Bulan"
    );
  }
  if (k.includes("PEMBERDAYAAN KEMASYARAKATAN")) {
    return buildResult(
      "04",
      "BIDANG PEMBERDAYAAN MASYARAKAT",
      "04.04",
      "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
      "04.04.02",
      "Pelatihan dan Penyuluhan Perlindungan Anak",
      "Meningkatkan Kemandirian Masyarakat Desa",
      "1 Tahun"
    );
  }

  // 01. BIDANG PENYELENGGARAAN PEMERINTAHAN DESA
  if (
    sumberDana !== "PBK" &&
    (k.includes("BPJS") || k.includes("JAMINAN SOSIAL") || k.includes("JAMINAN KES"))
  ) {
    const isBpd = k.includes("BPD");
    return buildResult(
      "01",
      "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      "01.01",
      "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
      isBpd ? "01.01.09" : "01.01.03",
      isBpd
        ? "Penyediaan Jaminan Sosial bagi BPD"
        : "Penyediaan Jaminan Sosial bagi Kepala Desa dan Perangkat Desa",
      "Jaminan Sosial Aparatur Desa",
      "12 Bulan"
    );
  }
  if (sumberDana === "PBK" && k.includes("BPJS")) {
    return buildResult(
      "02",
      "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
      "02.02",
      "Sub Bidang Kesehatan",
      "02.02.04",
      "Penyelenggaraan Desa Siaga Kesehatan",
      "Melindungi Kesehatan & Ketenagakerjaan Masyarakat",
      "12 Bulan"
    );
  }
  if (
    sumberDana === "PBP" &&
    (k.includes("PERANGKAT DESA -") || k.includes("TPAPD"))
  ) {
    return buildResult(
      "01",
      "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      "01.01",
      "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
      "01.01.90",
      "Tunjangan Penghasilan Aparatur Pemerintah Desa (Banprov)",
      "Meningkatkan Kinerja Pemerintah Desa",
      "12 Bulan"
    );
  }
  if (
    k.includes("SEKRETARIS") ||
    k.includes("SEKDES") ||
    /\bKASI\b/.test(k) ||
    /\bKAUR\b/.test(k) ||
    k.includes("KEPALA DUSUN") ||
    /\bKADUS\b/.test(k) ||
    (k.includes("PERANGKAT") && !k.includes("KEPALA DESA") && !/\bKADES\b/.test(k))
  ) {
    if (k.includes("BPD")) {
      return buildResult(
        "01",
        "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
        "01.01",
        "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
        "01.01.05",
        "Penyediaan Tunjangan BPD",
        "Meningkatkan Kinerja BPD",
        "12 Bulan"
      );
    }
    return buildResult(
      "01",
      "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      "01.01",
      "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
      "01.01.02",
      "Penyediaan Penghasilan Tetap dan Tunjangan Perangkat Desa",
      "Meningkatkan Kinerja Perangkat Desa",
      "12 Bulan"
    );
  }
  if (k.includes("KEPALA DESA") || /\bKADES\b/.test(k)) {
    return buildResult(
      "01",
      "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      "01.01",
      "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
      "01.01.01",
      "Penyediaan Penghasilan Tetap dan Tunjangan Kepala Desa",
      "Meningkatkan Kinerja Pemerintah Desa",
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
  if (k.includes("OPERASIONAL PEMERINTAH") || k.includes("OPERASIONAL PEMDES") || k.includes("THR PETUGAS") || k.includes("HONOR KEBERSIHAN") || k.includes("HONOR SOPIR") || k.includes("HONOR PETUGAS") || k.includes("HONORARIUM STAFF") || k.includes("PAKAIAN DINAS") || k.includes("ALMANAK") || k.includes("KALENDER")) {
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
    k.includes("PAJAK KENDARAAN") ||
    k.includes("KANTOR DESA") ||
    k.includes("MEJA RAPAT") ||
    k.includes("SOUND SYSTEM") ||
    k.includes("TABLET") ||
    k.includes("LAPTOP") ||
    k.includes("KOMPUTER") ||
    k.includes("PRINTER") ||
    k.includes("SCANNER") ||
    k.includes("PROYEKTOR") ||
    k.includes("MEBELAIR") ||
    k.includes("KURSI") ||
    k.includes("LEMARI") ||
    k.includes("KAMERA") ||
    k.includes("CCTV") ||
    k.includes("KENDARAAN") ||
    k.includes("MOTOR") ||
    k.includes("MOBIL") ||
    k.includes("SARANA PRASARANA PEMERINTAH")
  ) {
    const isRehab = k.includes("REHAB") || k.includes("PEMBANGUNAN");
    const isOperasional = k.includes("ATK") || k.includes("LISTRIK") || k.includes("INTERNET") || k.includes("PAJAK KENDARAAN");
    const isAsetTetap =
      k.includes("KOMPUTER") ||
      k.includes("LAPTOP") ||
      k.includes("PRINTER") ||
      k.includes("SCANNER") ||
      k.includes("PROYEKTOR") ||
      k.includes("TABLET") ||
      k.includes("MEBELAIR") ||
      k.includes("KURSI") ||
      k.includes("LEMARI") ||
      k.includes("KAMERA") ||
      k.includes("SOUND SYSTEM") ||
      k.includes("CCTV") ||
      k.includes("KENDARAAN") ||
      k.includes("MOTOR") ||
      k.includes("MOBIL") ||
      (k.includes("PENGADAAN") && !isOperasional);
    return buildResult(
      "01",
      "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      isOperasional ? "01.01" : "01.02",
      isOperasional
        ? "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa"
        : "Sub Bidang Sarana Prasarana Pemerintahan Desa",
      isOperasional ? "01.01.04" : isRehab ? "01.02.03" : isAsetTetap ? "01.02.01" : "01.02.02",
      isOperasional
        ? "Penyediaan Operasional Pemerintah Desa (ATK, Honor PKPKD dan PPKD dll)"
        : isAsetTetap
        ? "Penyediaan Sarana (Aset Tetap) Perkantoran/Pemerintahan"
        : "Pemeliharaan Gedung/Prasarana Kantor Desa",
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
  if (k.includes("PERTANAHAN") || k.includes("TANAH KAS") || k.includes("SERTIFIKASI TANAH") || k.includes("PAJAK BUMI") || k.includes("POTENSI PAJAK") || k.includes("PBB")) {
    return buildResult(
      "01",
      "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      "01.05",
      "Sub Bidang Pertanahan",
      k.includes("SERTIFIKASI") ? "01.05.01" : "01.05.06",
      k.includes("SERTIFIKASI") ? "Sertifikasi Tanah Kas Desa" : "Administrasi Pajak Bumi dan Bangunan (PBB)",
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
  if (k.includes("GURU NGAJI") || k.includes("PENGAJIAN") || k.includes("KEAGAMAAN") || k.includes("FESTIVAL") || k.includes("KESENIAN") || k.includes("PHBI") || k.includes("MAULID") || k.includes("PHBN") || k.includes("PHJB") || k.includes("BOGOR") || k.includes("HUT RI") || k.includes("ISRA") || k.includes("MTQ")) {
    const isKeagamaanRutin = k.includes("GURU NGAJI") || k.includes("PENGAJIAN");
    return buildResult(
      "03",
      "BIDANG PEMBINAAN KEMASYARAKATAN",
      "03.02",
      "Sub Bidang Kebudayaan dan Keagamaan",
      isKeagamaanRutin ? "03.02.90" : "03.02.03",
      isKeagamaanRutin
        ? "Penyuluhan dan Pendampingan Keagamaan"
        : "Penyelenggaraan Festival Kesenian, Adat/Kebudayaan, dan Keagamaan (HUT RI, Raya Keagamaan dll)",
      "Menunjang Pembinaan Keagamaan & Budaya",
      "12 Bulan"
    );
  }
  if (k.includes("KARANG TARUNA") || k.includes("KARANGTARUNA") || k.includes("OLAHRAGA") || k.includes("TENIS MEJA") || k.includes("KEPEMUDAAN")) {
    const isSarana = k.includes("PENGADAAN") || k.includes("TENIS MEJA") || k.includes("SARANA");
    return buildResult(
      "03",
      "BIDANG PEMBINAAN KEMASYARAKATAN",
      "03.03",
      "Sub Bidang Kepemudaan dan Olah Raga",
      isSarana ? "03.03.05" : "03.03.06",
      isSarana
        ? "Pembangunan/Rehabilitasi/Peningkatan Sarana dan Prasarana Kepemudaan & Olahraga Milik Desa"
        : "Pembinaan Karang Taruna/Klub Kepemudaan/Olahraga Tingkat Desa",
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
  if (k.includes("PENDIDIKAN") || k.includes("SARJANA") || k.includes("SISWA") || k.includes("PAUD") || k.includes("MADRASAH") || k.includes("TPQ") || k.includes("BUKU") || k.includes("PERPUSTAKAAN") || k.includes("TAMAN BACA")) {
    const isPerpus = k.includes("BUKU") || k.includes("PERPUSTAKAAN") || k.includes("TAMAN BACA");
    const isBuild = k.includes("BANGUN") || k.includes("REHAB") || k.includes("SARANA");
    const isBeasiswa = k.includes("SARJANA") || k.includes("SISWA") || k.includes("BEASISWA");
    return buildResult(
      "02",
      "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
      "02.01",
      "Sub Bidang Pendidikan",
      isPerpus ? "02.01.05" : isBeasiswa ? "02.01.10" : isBuild ? "02.01.06" : "02.01.01",
      isPerpus
        ? "Penyediaan Sarana dan Prasarana Perpustakaan/Taman Bacaan/Sanggar Belajar Milik Desa"
        : isBeasiswa
        ? "Dukungan Pendidikan bagi Siswa Miskin/Berprestasi"
        : "Penyelenggaraan PAUD/TK/TPA/TKA/TPQ/Madrasah Non-Formal Milik Desa (Honor, Pakaian dll)",
      "Meningkatkan Kualitas Pendidikan Masyarakat",
      "12 Bulan"
    );
  }
  if (k.includes("POSYANDU") || k.includes("PMT") || k.includes("BUMIL") || k.includes("STUNTING") || k.includes("KPM") || k.includes("KESEHATAN") || k.includes("TBC") || k.includes("SIAGA") || k.includes("DASA WISMA") || k.includes("POLINDES") || k.includes("BIDES") || k.includes("TENSI") || k.includes("TIMBANGAN")) {
    const isBuildOrAlkes = k.includes("BANGUN") || k.includes("REHAB") || k.includes("TENSI") || k.includes("TIMBANGAN") || k.includes("GULA DARAH") || k.includes("ALAT UNTUK BIDES");
    const kegCode = isBuildOrAlkes ? "02.02.09" : k.includes("TBC") || k.includes("SIAGA") ? "02.02.04" : k.includes("STUNTING") || k.includes("PENYULUHAN") ? "02.02.03" : k.includes("POLINDES") || k.includes("PKD") ? "02.02.01" : "02.02.02";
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

  // Pengadaan barang/peralatan/perlengkapan umum tanpa kata kunci jalan -> 01.02.01 / 01.01.04
  const isJalanUtama = k.includes("JALING") || k.includes("HOTMIX") || k.includes("BETON") || k.includes("ASPAL") || k.includes("RABAT");
  if (
    !isJalanUtama &&
    !k.includes("JALAN") &&
    !k.includes("JEMBATAN") &&
    !k.includes("DRAINASE") &&
    !k.includes("TPT") &&
    !k.includes("DPT") &&
    (k.includes("PENGADAAN") || k.includes("BARANG") || k.includes("PERLENGKAPAN") || k.includes("PERALATAN") || k.includes("SERAGAM") || k.includes("PAKAIAN"))
  ) {
    const isOpsBarang = k.includes("SERAGAM") || k.includes("PAKAIAN") || k.includes("APAR") || k.includes("ATK") || k.includes("KONSUMSI");
    return buildResult(
      "01",
      "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      isOpsBarang ? "01.01" : "01.02",
      isOpsBarang
        ? "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa"
        : "Sub Bidang Sarana Prasarana Pemerintahan Desa",
      isOpsBarang ? "01.01.04" : "01.02.01",
      isOpsBarang
        ? "Penyediaan Operasional Pemerintah Desa (ATK, Honor PKPKD dan PPKD dll)"
        : "Penyediaan Sarana (Aset Tetap) Perkantoran/Pemerintahan",
      "Mendukung Sarana dan Prasarana Pemerintahan Desa",
      "12 Bulan"
    );
  }

  // Default 02.03 - Pekerjaan Umum dan Penataan Ruang (Jalan, Jaling, Hotmix, Drainase, TPT, DPT, Jembatan)
  const kegPu = k.includes("JEMBATAN")
    ? "02.03.13"
    : !isJalanUtama && (k.includes("DRAINASE") || k.includes("TPT") || k.includes("DPT") || k.includes("GORONG"))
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

let paguCacheRaw: string | null = null;
let paguCacheVal: RkkdPaguData | null = null;

export function getRkkdPagus(): RkkdPaguData {
  if (typeof window === "undefined") return DEFAULT_RKKD_PAGU;
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || "";
    if (paguCacheRaw === raw && paguCacheVal) return paguCacheVal;
    if (!raw) {
      paguCacheRaw = "";
      paguCacheVal = DEFAULT_RKKD_PAGU;
      return DEFAULT_RKKD_PAGU;
    }
    const parsed = JSON.parse(raw);
    const parseNum = (v: unknown, def: number) => {
      if (v === undefined || v === null || v === "") return def;
      const n = Number(v);
      return Number.isFinite(n) && n >= 0 ? n : def;
    };
    const val: RkkdPaguData = {
      ADD: parseNum(parsed.ADD, DEFAULT_RKKD_PAGU.ADD),
      DDS: parseNum(parsed.DDS, DEFAULT_RKKD_PAGU.DDS),
      PBH: parseNum(parsed.PBH, DEFAULT_RKKD_PAGU.PBH),
      PBK: parseNum(parsed.PBK, DEFAULT_RKKD_PAGU.PBK),
      PBP: parseNum(parsed.PBP, DEFAULT_RKKD_PAGU.PBP),
    };
    paguCacheRaw = raw;
    paguCacheVal = val;
    return val;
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
    const raw = JSON.stringify(updated);
    localStorage.setItem(STORAGE_KEY, raw);
    paguCacheRaw = raw;
    paguCacheVal = updated;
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
      subBidangCode: auto.subBidangCode,
      subBidangName: auto.subBidangName,
      kodeKegiatan: auto.kodeKegiatan,
      namaKegiatanSiskeudes: auto.namaKegiatanSiskeudes,
      kodeRekeningBelanja: auto.kodeRekeningBelanja,
      uraianRekeningBelanja: auto.uraianRekeningBelanja,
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
      { id: "add-1", kegiatan: "KEPALA DESA", anggaran: 57000000, volume: "1 OB" },
      { id: "add-2", kegiatan: "SEKRETARIS DESA", anggaran: 45000000, volume: "1 OB" },
      { id: "add-3", kegiatan: "KASI PELAYANAN", anggaran: 36000000, volume: "1 OB" },
      { id: "add-4", kegiatan: "KASI PEMERINTAHAN", anggaran: 36000000, volume: "1 OB" },
      { id: "add-5", kegiatan: "KASI KESEJAHTERAAN", anggaran: 36000000, volume: "1 OB" },
      { id: "add-6", kegiatan: "KAUR PERENCANAAN", anggaran: 34200000, volume: "1 OB" },
      { id: "add-7", kegiatan: "KAUR KEUANGAN", anggaran: 34200000, volume: "1 OB" },
      { id: "add-8", kegiatan: "KAUR TU & UMUM", anggaran: 34200000, volume: "1 OB" },
      { id: "add-9", kegiatan: "KEPALA DUSUN I", anggaran: 24300000, volume: "1 OB" },
      { id: "add-10", kegiatan: "KEPALA DUSUN II", anggaran: 24300000, volume: "1 OB" },
      { id: "add-11", kegiatan: "KEPALA DUSUN III", anggaran: 24300000, volume: "1 OB" },
      { id: "add-12", kegiatan: "KEPALA DUSUN IV", anggaran: 24300000, volume: "1 OB" },
      { id: "add-13", kegiatan: "OPERASIONAL PEMDES", anggaran: 500000, volume: "1 Paket" },
      { id: "add-24", kegiatan: "JAMINAN KES. KEPALA DESA", anggaran: 2477664, volume: "1 OB" },
      { id: "add-25", kegiatan: "JAMINAN KES. PERANGKAT", anggaran: 27254304, volume: "1 OB" },
      { id: "add-14", kegiatan: "KETUA BPD", anggaran: 12600000, volume: "1 OB" },
      { id: "add-15", kegiatan: "WAKIL KETUA BPD", anggaran: 11400000, volume: "1 OB" },
      { id: "add-16", kegiatan: "SEKRETARIS BPD", anggaran: 10800000, volume: "1 OB" },
      { id: "add-17", kegiatan: "ANGGOTA BPD", anggaran: 57600000, volume: "6 OB" },
      { id: "add-18", kegiatan: "OPERASIONAL BPD", anggaran: 1500000, volume: "1 Paket" },
      { id: "add-19", kegiatan: "RT", anggaran: 230400000, volume: "32 OB" },
      { id: "add-20", kegiatan: "RW", anggaran: 64800000, volume: "9 OB" },
      { id: "add-21", kegiatan: "OPERASIONAL POSYANDU", anggaran: 21000000, volume: "7 Paket" },
      { id: "add-22", kegiatan: "INSENTIF GURU NGAJI", anggaran: 60000000, volume: "25 OB" },
      { id: "add-23", kegiatan: "INTENSIF LINMAS DESA", anggaran: 36000000, volume: "10 OB" },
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
      { id: "dd-21", kegiatan: "DESTANA", anggaran: 10000000, volume: "1 Paket" },
      { id: "dd-22", kegiatan: "PENYERTAAN MODAL BUMDES", anggaran: 10000000, volume: "1 Paket" },
    ]),
    PBH: buildSeededSource("PBH", [
      { id: "bh-1", kegiatan: "TUNJANGAN KINERJA KEPALA DESA", anggaran: 18000000, volume: "1 OB" },
      { id: "bh-2", kegiatan: "TUNJANGAN HARI RAYA KEPALA DESA", anggaran: 7500000, volume: "1 Paket" },
      { id: "bh-3", kegiatan: "TUNJANGAN KINERJA PERANGKAT DESA", anggaran: 55200000, volume: "6 OB" },
      { id: "bh-4", kegiatan: "TUNJANGAN HARI RAYA PERANGKAT DESA", anggaran: 26000000, volume: "6 OB" },
      { id: "bh-5", kegiatan: "IURAN BPJS KETENAGA KERJAAN PERANGKAT DESA", anggaran: 19169280, volume: "1 OB" },
      { id: "bh-5b", kegiatan: "IURAN BPJS KETENAGA KERJAAN BPD", anggaran: 13478400, volume: "1 OB" },
      { id: "bh-6", kegiatan: "ATK", anggaran: 19126609, volume: "1 Paket" },
      { id: "bh-7", kegiatan: "LANGGANAN LISTRIK KANTOR DESA", anggaran: 2436000, volume: "1 OB" },
      { id: "bh-8", kegiatan: "LANGGANAN JARINGAN INTERNET (INDIHOME)", anggaran: 5220000, volume: "1 OB" },
      { id: "bh-9", kegiatan: "HONOR KEBERSIHAN KANTOR DESA (2 ORG X 12 BLN)", anggaran: 24000000, volume: "2 OB" },
      { id: "bh-10", kegiatan: "HONOR SOPIR SIAGA DESA", anggaran: 12000000, volume: "1 OB" },
      { id: "bh-10b", kegiatan: "PAKAIAN DINAS PEMDES", anggaran: 7500000, volume: "1 Paket" },
      { id: "bh-10c", kegiatan: "PENGADAAN ALMANAK/KALENDER 2025", anggaran: 9000000, volume: "1 Paket" },
      { id: "bh-10d", kegiatan: "HONOR PETUGAS PUSKESOS (2 ORG X 12 X 300.000)", anggaran: 7200000, volume: "2 OB" },
      { id: "bh-10e", kegiatan: "HONOR PETUGAS FASILITATOR", anggaran: 4800000, volume: "1 OB" },
      { id: "bh-10f", kegiatan: "HONORARIUM STAFF", anggaran: 21000000, volume: "1 OB" },
      { id: "bh-11", kegiatan: "PERAWATAN KENDARAAN RODA DUA (3 UNIT)", anggaran: 6000000, volume: "3 Unit" },
      { id: "bh-12", kegiatan: "PERAWATAN KENDARAAN RODA EMPAT (2 UNIT)", anggaran: 9000000, volume: "2 Unit" },
      { id: "bh-13", kegiatan: "RAPAT EVALUASI PERKEMBANGAN DESA (3 KEG.)", anggaran: 9000000, volume: "1 Paket" },
      { id: "bh-13b", kegiatan: "MUSRENBANGDES (1 KEG.)", anggaran: 6000000, volume: "1 Paket" },
      { id: "bh-13c", kegiatan: "PENGADAAN SARANA OLAHRAGA (TENIS MEJA)", anggaran: 6000000, volume: "1 Paket" },
      { id: "bh-13m", kegiatan: "PERBAIKAN MEJA RAPAT DAN VATAKA", anggaran: 4500000, volume: "1 Paket" },
      { id: "bh-13n", kegiatan: "PERBAIKAN SOUND SYSTEM", anggaran: 3500000, volume: "1 Paket" },
      { id: "bh-13o", kegiatan: "SERTIFIKASI TANAH KAS DESA (7 POSYANDU)", anggaran: 7000000, volume: "1 Paket" },
      { id: "bh-13d", kegiatan: "THR BPD", anggaran: 4500000, volume: "1 Paket" },
      { id: "bh-13p", kegiatan: "THR PETUGAS (JALENG, BM, ACENG DAN EPUL)", anggaran: 4750000, volume: "1 Paket" },
      { id: "bh-13e", kegiatan: "PENYUSUNAN RKP DESA", anggaran: 3500000, volume: "1 Paket" },
      { id: "bh-13f", kegiatan: "PENYUSUNAN APBDESA", anggaran: 3500000, volume: "1 Paket" },
      { id: "bh-13g", kegiatan: "RAPAT LAPORAN AKHIR TAHUN DESA (1 KEG.)", anggaran: 6000000, volume: "1 Paket" },
      { id: "bh-13h", kegiatan: "PENGADAAN TABLET, KAMERA, DRON DAN ALAT SCAN DESA", anggaran: 25800000, volume: "1 Paket" },
      { id: "bh-13i", kegiatan: "PENGADAAN PRINTER", anggaran: 12000000, volume: "1 Paket" },
      { id: "bh-13j", kegiatan: "PENDATAAN POTENSI PAJAK", anggaran: 3000000, volume: "1 Paket" },
      { id: "bh-13k", kegiatan: "PAJAK KENDARAAN BERMOTOR", anggaran: 2154000, volume: "1 Paket" },
      { id: "bh-13l", kegiatan: "PAJAK BUMI DAN BANGUNAN", anggaran: 199000, volume: "1 Paket" },
      { id: "bh-21", kegiatan: "PENGADAAN ALAT TENSI DARAH (7 POSYANDU)", anggaran: 7000000, volume: "1 Paket" },
      { id: "bh-21b", kegiatan: "PENGADAAN ALAT CEK GULA DARAH (7 POSYANDU)", anggaran: 7000000, volume: "1 Paket" },
      { id: "bh-21c", kegiatan: "TIMBANGAN BAYI DIGITAL (7 POSYANDU)", anggaran: 8400000, volume: "1 Paket" },
      { id: "bh-21d", kegiatan: "TIMBANGAN BB DEWASA (7 POSYANDU)", anggaran: 10500000, volume: "1 Paket" },
      { id: "bh-21e", kegiatan: "ALAT UNTUK BIDES (TERMOGUN, TENSI MANUAL, DEKTSI JANTUNG)", anggaran: 1500000, volume: "1 Paket" },
      { id: "bh-14", kegiatan: "PENGAJIAN RUTIN KAUM IBU (11 BULAN)", anggaran: 19250000, volume: "1 Paket" },
      { id: "bh-15", kegiatan: "PENGAJIAN RUTIN KAUM BAPAK (11 BULAN)", anggaran: 13145000, volume: "1 Paket" },
      { id: "bh-16", kegiatan: "PHBI/MAULID NABI", anggaran: 25000000, volume: "1 Paket" },
      { id: "bh-17", kegiatan: "PHBN/HUT RI", anggaran: 25000000, volume: "1 Paket" },
      { id: "bh-17b", kegiatan: "PHJB/HUT BOGOR", anggaran: 5000000, volume: "1 Paket" },
      { id: "bh-18", kegiatan: "KARANG TARUNA", anggaran: 3000000, volume: "1 Paket" },
      { id: "bh-19", kegiatan: "LPM", anggaran: 30600000, volume: "1 Paket" },
      { id: "bh-20", kegiatan: "INSENTIF PKK", anggaran: 47040000, volume: "1 Paket" },
      { id: "bh-22", kegiatan: "PELATIHAN KEPALA DESA", anggaran: 10000000, volume: "1 Kali" },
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
      { id: "bp-1", kegiatan: "PERANGKAT DESA - KADES (HERNAWAN M. SODIK)", anggaran: 22000000, volume: "1 Orang x 11 Bulan" },
      { id: "bp-2", kegiatan: "PERANGKAT DESA - SEKDES (FAJAR TRI APRIANA)", anggaran: 2200000, volume: "1 Orang x 11 Bulan" },
      { id: "bp-3", kegiatan: "PERANGKAT DESA - KAUR KEUANGAN (ENJEN NURDIN)", anggaran: 1350000, volume: "1 Orang x 9 Bulan" },
      { id: "bp-4", kegiatan: "PERANGKAT DESA - KAUR TU (IYAN SURYANI)", anggaran: 1350000, volume: "1 Orang x 9 Bulan" },
      { id: "bp-5", kegiatan: "PERANGKAT DESA - KAUR PERENCANAAN (MUHAMAD ALDIANSYAH)", anggaran: 1350000, volume: "1 Orang x 9 Bulan" },
      { id: "bp-6", kegiatan: "PERANGKAT DESA - KASI PEMERINTAHAN (ANGGA HARJADIPURA)", anggaran: 1050000, volume: "1 Orang x 7 Bulan" },
      { id: "bp-7", kegiatan: "PERANGKAT DESA - KASI KESEJAHTERAAN (ABDUL AZIZ)", anggaran: 1050000, volume: "1 Orang x 7 Bulan" },
      { id: "bp-8", kegiatan: "PERANGKAT DESA - KASI PELAYANAN (NURJANAH)", anggaran: 1050000, volume: "1 Orang x 7 Bulan" },
      { id: "bp-9", kegiatan: "PERANGKAT DESA - KADUS I (SUHENDRI)", anggaran: 900000, volume: "1 Orang x 6 Bulan" },
      { id: "bp-10", kegiatan: "PERANGKAT DESA - KADUS II (HASANUDIN)", anggaran: 900000, volume: "1 Orang x 6 Bulan" },
      { id: "bp-11", kegiatan: "PERANGKAT DESA - KADUS III (DERIS SETIAWAN)", anggaran: 900000, volume: "1 Orang x 6 Bulan" },
      { id: "bp-12", kegiatan: "PERANGKAT DESA - KADUS IV (IRFAN SAFARUDIN)", anggaran: 900000, volume: "1 Orang x 6 Bulan" },
      { id: "bp-13", kegiatan: "BPD - KETUA BPD (ABDUROHIM)", anggaran: 800000, volume: "1 Orang x 8 Bulan" },
      { id: "bp-14", kegiatan: "BPD - WAKIL KETUA BPD (MOH. YUSUP)", anggaran: 720000, volume: "1 Orang x 8 Bulan" },
      { id: "bp-15", kegiatan: "BPD - SEKRETARIS BPD (DEDI SUPRIADI)", anggaran: 600000, volume: "1 Orang x 8 Bulan" },
      { id: "bp-16", kegiatan: "BPD - KETUA BIDANG (RAY NANDI)", anggaran: 480000, volume: "1 Orang x 8 Bulan" },
      { id: "bp-17", kegiatan: "BPD - KETUA BIDANG (ISAK SUGIANA)", anggaran: 480000, volume: "1 Orang x 8 Bulan" },
      { id: "bp-18", kegiatan: "BPD - ANGGOTA (ASEP MULYANA)", anggaran: 480000, volume: "1 Orang x 8 Bulan" },
      { id: "bp-19", kegiatan: "BPD - ANGGOTA (TOLIB)", anggaran: 480000, volume: "1 Orang x 8 Bulan" },
      { id: "bp-20", kegiatan: "BPD - ANGGOTA (OTIH SARTIKAH)", anggaran: 480000, volume: "1 Orang x 8 Bulan" },
      { id: "bp-21", kegiatan: "BPD - ANGGOTA (SUMINTA)", anggaran: 480000, volume: "1 Orang x 8 Bulan" },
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

const defaultSourceCache: Partial<Record<RkkdSourceKey, RkkdSyncedBelanjaItem[]>> = {};

function getDefaultSourceItems(sourceKey: RkkdSourceKey): RkkdSyncedBelanjaItem[] {
  if (defaultSourceCache[sourceKey]) return defaultSourceCache[sourceKey]!;
  const all = getDefaultRkkdBelanjaStore();
  defaultSourceCache[sourceKey] = all[sourceKey];
  return all[sourceKey];
}

function fastStrHash(s: string): string {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

// Only truly deprecated/pre-2026-Bogor codes trigger automatic upgrade on read
const DEPRECATED_PRE_BOGOR_2026_REKENING = new Set([
  "5.2.5.04.", "5.2.5.06.", "5.2.5.90.", "5.3.1.02.",
]);

function isDeprecatedSectionItemMeta(it: any, sourceKey: RkkdSourceKey): boolean {
  if (!it) return false;
  const subUpper = String(it.subBidangName || "").toUpperCase().trim();
  if (!subUpper || LEGACY_SUB_BIDANG.has(subUpper)) return true;
  if (!it.kodeKegiatan || !it.kodeRekeningBelanja) return true;
  if (DEPRECATED_PRE_BOGOR_2026_REKENING.has(String(it.kodeRekeningBelanja))) return true;
  // Detect old seeded defaults before official Kab. Bogor Dec 2026 alignment
  const keg = String(it.namaKegiatan || it.uraianKegiatan || it.prasarana || it.kegiatan || "").toUpperCase();
  const rek = String(it.kodeRekeningBelanja);
  const act = String(it.kodeKegiatan);
  if (rek === "5.2.5.07." && (/\bRT\b/.test(keg) || /\bRW\b/.test(keg))) return true;
  if (rek === "5.1.3.01." && keg.includes("PERANGKAT")) return true;
  if (rek === "5.1.4.02." && keg.includes("BPJS")) return true;
  if (rek === "5.2.1.01." && keg.includes("OPERASIONAL BPD")) return true;
  if (rek === "5.2.2.03." && (keg.includes("POSYANDU") || keg.includes("GURU NGAJI") || keg.includes("LINMAS") || keg.includes("PKK") || keg.includes("LPM") || keg.includes("KPM") || keg.includes("BPJS"))) return true;
  if (rek === "5.3.2.06." && (keg.includes("TENSI") || keg.includes("GULA DARAH") || keg.includes("TIMBANGAN") || keg.includes("BIDES") || keg.includes("TENIS MEJA"))) return true;
  if (rek === "5.3.2.09." && keg.includes("TENIS MEJA")) return true;
  if (sourceKey === "PBP" && (act === "01.01.01" || act === "01.01.02" || rek === "5.1.1.02." || rek === "5.1.2.02.")) return true;
  const isPerangkatRole =
    keg.includes("SEKRETARIS") ||
    keg.includes("SEKDES") ||
    /\bKASI\b/.test(keg) ||
    /\bKAUR\b/.test(keg) ||
    keg.includes("KEPALA DUSUN") ||
    /\bKADUS\b/.test(keg);
  if (isPerangkatRole && (act === "01.01.01" || rek === "5.1.1.01." || rek === "5.1.1.02.")) return true;
  if (act === "04.04.03" && keg.includes("PELATIHAN LKD")) return true;
  if (act === "03.02.03" && (keg.includes("GURU NGAJI") || keg.includes("PENGAJIAN"))) return true;
  if (act === "03.03.02" && (keg.includes("TENIS MEJA") || keg.includes("KARANG TARUNA"))) return true;
  return false;
}

function normalizeBelanjaItems(sourceKey: RkkdSourceKey, list: RkkdSyncedBelanjaItem[]): RkkdSyncedBelanjaItem[] {
  return list.map((it) => {
    const needsCodeRefresh = isDeprecatedSectionItemMeta(it, sourceKey);

    if (!needsCodeRefresh && it.bidangNo && it.bidangName) {
      return {
        ...it,
        bidangNo: String(it.bidangNo).padStart(2, "0"),
        lokasi: it.lokasi || "Desa Cimanggu I",
        volume: it.volume || "1 Paket",
        sumberDana: sourceKey,
      };
    }
    const auto = classifyRkkdToSiskeudes(it.kegiatan, sourceKey);
    return {
      ...it,
      bidangNo: needsCodeRefresh ? auto.bidangNo : String(it.bidangNo || auto.bidangNo).padStart(2, "0"),
      bidangName: needsCodeRefresh ? auto.bidangName : (it.bidangName || auto.bidangName),
      subBidangCode: needsCodeRefresh ? auto.subBidangCode : (it.subBidangCode || auto.subBidangCode),
      subBidangName: needsCodeRefresh ? auto.subBidangName : it.subBidangName,
      kodeKegiatan: needsCodeRefresh ? auto.kodeKegiatan : it.kodeKegiatan,
      namaKegiatanSiskeudes: needsCodeRefresh ? auto.namaKegiatanSiskeudes : (it.namaKegiatanSiskeudes || auto.namaKegiatanSiskeudes),
      kodeRekeningBelanja: needsCodeRefresh ? auto.kodeRekeningBelanja : it.kodeRekeningBelanja,
      uraianRekeningBelanja: needsCodeRefresh ? auto.uraianRekeningBelanja : (it.uraianRekeningBelanja || auto.uraianRekeningBelanja),
      lokasi: it.lokasi || "Desa Cimanggu I",
      volume: it.volume || "1 Paket",
      sasaranManfaat: it.sasaranManfaat || auto.sasaranManfaat,
      waktuPelaksanaan: it.waktuPelaksanaan || auto.waktuPelaksanaan,
      polaPelaksanaan: it.polaPelaksanaan || auto.polaPelaksanaan,
      sumberDana: sourceKey,
    };
  });
}

let belanjaStoreCacheKey: string | null = null;
let belanjaStoreCacheVal: RkkdBelanjaStoreData | null = null;

function mapSectionArrayToSynced(
  sourceKey: RkkdSourceKey,
  rawArr: any[]
): RkkdSyncedBelanjaItem[] {
  return rawArr.map((it: any) => {
    const rawTitle = String(
      it.namaKegiatan || it.uraianKegiatan || it.prasarana || it.kegiatan || ""
    );
    const computedAnggaran =
      typeof it.besarnyaBiaya === "number"
        ? Math.round(it.besarnyaBiaya)
        : typeof it.anggaran === "number"
        ? Math.round(it.anggaran)
        : Math.round((it.volCount || 0) * (it.volMultiplier || 0) * (it.satuanBiaya || 0));
    const computedVol =
      it.vol ||
      it.volume ||
      (typeof it.volCount === "number"
        ? `${it.volCount || 1} ${(it.volMultiplier || 1) === 12 ? "OB" : "Paket"}`
        : "1 Paket");

    const needsCodeRefresh = isDeprecatedSectionItemMeta(it, sourceKey);
    const hasFullMeta =
      !needsCodeRefresh &&
      Boolean(it.bidangNo && it.bidangName && it.kodeKegiatan && it.kodeRekeningBelanja && it.uraianRekeningBelanja);
    const auto = hasFullMeta
      ? null
      : classifyRkkdToSiskeudes(rawTitle || String(it.kategoriGroup || ""), sourceKey);

    return {
      id: String(it.id || `${sourceKey.toLowerCase()}-${Math.random()}`),
      bidangNo: needsCodeRefresh ? (auto?.bidangNo || "01") : String(it.bidangNo || auto?.bidangNo || "01").padStart(2, "0"),
      bidangName: needsCodeRefresh ? (auto?.bidangName || "") : (it.bidangName || auto?.bidangName || ""),
      subBidangCode: needsCodeRefresh ? auto?.subBidangCode : (it.subBidangCode || auto?.subBidangCode),
      subBidangName: needsCodeRefresh ? (auto?.subBidangName || "") : it.subBidangName,
      kodeKegiatan: needsCodeRefresh ? auto?.kodeKegiatan : (it.kodeKegiatan || auto?.kodeKegiatan),
      namaKegiatanSiskeudes: needsCodeRefresh ? auto?.namaKegiatanSiskeudes : (it.namaKegiatanSiskeudes || auto?.namaKegiatanSiskeudes),
      kodeRekeningBelanja: needsCodeRefresh ? auto?.kodeRekeningBelanja : (it.kodeRekeningBelanja || auto?.kodeRekeningBelanja),
      uraianRekeningBelanja: needsCodeRefresh ? auto?.uraianRekeningBelanja : (it.uraianRekeningBelanja || auto?.uraianRekeningBelanja),
      kegiatan: rawTitle,
      lokasi: it.lokasi || "Desa Cimanggu I",
      volume: computedVol,
      sasaranManfaat: it.sasaranManfaat || auto?.sasaranManfaat,
      waktuPelaksanaan: it.waktuPelaksanaan || auto?.waktuPelaksanaan,
      polaPelaksanaan: it.polaPelaksanaan || auto?.polaPelaksanaan,
      anggaran: computedAnggaran,
      sumberDana: sourceKey,
    };
  });
}

export function getRkkdBelanjaStore(): RkkdBelanjaStoreData {
  if (typeof window === "undefined") return getDefaultRkkdBelanjaStore();
  try {
    const rawBelanja = localStorage.getItem(BELANJA_STORAGE_KEY) || "";
    const rawAdd = localStorage.getItem("rkkd_items_add_v1") || "";
    const rawDd = localStorage.getItem("rkkd_items_dd_v1") || "";
    const rawPbh = localStorage.getItem("rkkd_items_bhprd_v2") || "";
    const rawPbk = localStorage.getItem("rkkd_items_bankeu_v1") || "";
    const rawPbp = localStorage.getItem("rkkd_items_banprov_v1") || "";
    const flagAdd = localStorage.getItem("rkkd_add_2026_excel_seed_v1") || "";
    const flagPbh = localStorage.getItem("rkkd_bhprd_2026_excel_seed_v2") || "";
    const flagPbp = localStorage.getItem("rkkd_banprov_2026_excel_seed_v1") || "";
    const rawMasterRek = localStorage.getItem("desa_cimanggu_rekening_apbdes_list_v1") || "";
    const rawMasterKeg = localStorage.getItem("desa_cimanggu_kode_kegiatan_list_v1") || "";
    const masterRekSig = `${CURRENT_PARAM_SCHEMA_VERSION}:${fastStrHash(rawMasterRek)}:${fastStrHash(rawMasterKeg)}`;

    const cacheKey = `${rawBelanja}|${rawAdd}|${rawDd}|${rawPbh}|${rawPbk}|${rawPbp}|${flagAdd}|${flagPbh}|${flagPbp}|${masterRekSig}`;
    if (belanjaStoreCacheKey === cacheKey && belanjaStoreCacheVal) {
      return belanjaStoreCacheVal;
    }

    const parsedStore = rawBelanja ? JSON.parse(rawBelanja) : {};

    const resolveLiveSource = (
      sourceKey: RkkdSourceKey,
      sectionRaw: string,
      shouldUseSeedOverride: (arr: any[]) => boolean
    ): RkkdSyncedBelanjaItem[] => {
      if (sectionRaw) {
        try {
          const parsedSection = JSON.parse(sectionRaw);
          if (Array.isArray(parsedSection)) {
            if (shouldUseSeedOverride(parsedSection)) {
              return getDefaultSourceItems(sourceKey);
            }
            return mapSectionArrayToSynced(sourceKey, parsedSection);
          }
        } catch {}
      }
      if (Array.isArray(parsedStore[sourceKey])) {
        const storedArr = parsedStore[sourceKey];
        if (shouldUseSeedOverride(storedArr)) {
          return getDefaultSourceItems(sourceKey);
        }
        return normalizeBelanjaItems(sourceKey, storedArr);
      }
      return getDefaultSourceItems(sourceKey);
    };

    const result: RkkdBelanjaStoreData = {
      ADD: resolveLiveSource("ADD", rawAdd, (arr) => {
        if (flagAdd === "1") return false;
        return (
          arr.length === 0 ||
          (arr[0]?.id === "add-1" &&
            (arr[0]?.namaKegiatan === "1. Kepala Desa" ||
              arr[0]?.kegiatan === "1. Kepala Desa") &&
            !arr.some((it) => it.id === "add-24")) ||
          arr[0]?.id === "add-siltap-kades"
        );
      }),
      DDS: resolveLiveSource("DDS", rawDd, () => false),
      PBH: resolveLiveSource("PBH", rawPbh, (arr) => {
        if (flagPbh === "1") return false;
        return !arr.some((it) => it.id === "bh-13m" || it.id === "bh-21b");
      }),
      PBK: resolveLiveSource("PBK", rawPbk, () => false),
      PBP: resolveLiveSource("PBP", rawPbp, (arr) => {
        if (flagPbp === "1") return false;
        return !arr.some((it) => it.id === "bp-21");
      }),
    };

    belanjaStoreCacheKey = cacheKey;
    belanjaStoreCacheVal = result;
    return result;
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

const STORAGE_KEY_TO_SOURCE: Record<string, RkkdSourceKey> = {
  rkkd_items_add_v1: "ADD",
  rkkd_items_dd_v1: "DDS",
  rkkd_items_bhprd_v2: "PBH",
  rkkd_items_bankeu_v1: "PBK",
  rkkd_items_banprov_v1: "PBP",
};

export function loadRkkdSectionItems<T>(storageKey: string, fallback: T[]): T[] {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return fallback;
    const sourceKey = STORAGE_KEY_TO_SOURCE[storageKey];
    const verKey = `${storageKey}_schema_ver`;
    if (sourceKey && localStorage.getItem(verKey) !== CURRENT_PARAM_SCHEMA_VERSION) {
      let changed = false;
      const upgraded = parsed.map((it: any) => {
        if (!isDeprecatedSectionItemMeta(it, sourceKey)) return it;
        changed = true;
        const title = String(it.namaKegiatan || it.uraianKegiatan || it.prasarana || it.kegiatan || "");
        const auto = classifyRkkdToSiskeudes(
          title || String(it.kategoriGroup || ""),
          sourceKey
        );
        return {
          ...it,
          bidangNo: auto.bidangNo,
          bidangName: auto.bidangName,
          subBidangCode: auto.subBidangCode,
          subBidangName: auto.subBidangName,
          kodeKegiatan: auto.kodeKegiatan,
          namaKegiatanSiskeudes: auto.namaKegiatanSiskeudes,
          kodeRekeningBelanja: auto.kodeRekeningBelanja,
          uraianRekeningBelanja: auto.uraianRekeningBelanja,
        };
      });
      if (changed) {
        localStorage.setItem(storageKey, JSON.stringify(upgraded));
        belanjaStoreCacheKey = null;
        belanjaStoreCacheVal = null;
      }
      localStorage.setItem(verKey, CURRENT_PARAM_SCHEMA_VERSION);
      return upgraded as T[];
    }
    return parsed;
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
    belanjaStoreCacheKey = null;
    belanjaStoreCacheVal = null;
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
  const kegUpper = (it.kegiatan || "").toUpperCase();
  const autoCls = classifyRkkdToSiskeudes(
    it.kegiatan,
    it.sumberDana === "PAD" ? "ADD" : it.sumberDana
  );
  const rekMap = getSavedRekeningApbdesMap();
  const kegMap = getSavedKodeKegiatanMap();

  const resolveRek = (rawKode: string, fallbackUraian: string) => {
    let cleanKode = rawKode.endsWith(".") ? rawKode : `${rawKode}.`;
    // Koreksi otomatis kode perangkat ADD/Banprov jika masih membawa seed awal
    if (
      cleanKode === "5.1.1.02." &&
      (kegUpper.includes("SEKRETARIS") ||
        /\bKASI\b/.test(kegUpper) ||
        /\bKAUR\b/.test(kegUpper) ||
        kegUpper.includes("KEPALA DUSUN") ||
        /\bKADUS\b/.test(kegUpper))
    ) {
      cleanKode = it.sumberDana === "PBP" ? "5.1.2.90." : "5.1.2.01.";
    } else if (
      cleanKode === "5.1.2.01." &&
      (kegUpper.includes("- KADES") || kegUpper === "KEPALA DESA")
    ) {
      cleanKode = kegUpper.includes("- KADES") ? "5.1.1.90." : "5.1.1.01.";
    } else if (cleanKode === "5.1.3.01." && kegUpper.includes("PERANGKAT")) {
      cleanKode = "5.1.3.02.";
    } else if (cleanKode === "5.1.3.02." && (kegUpper.includes("TENAGA KERJA") || kegUpper.includes("BPJS KETENAGA"))) {
      cleanKode = "5.1.3.04.";
    }
    const matchedRek = rekMap.get(cleanKode) || rekMap.get(cleanKode.replace(/\.$/, ""));
    const finalKode = matchedRek?.kode || cleanKode;
    const jbKode = (
      finalKode.startsWith("5.1")
        ? "5.1."
        : finalKode.startsWith("5.3")
        ? "5.3."
        : finalKode.startsWith("5.4")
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

    // Hilangkan detail contoh dalam tanda kurung agar nama rekening APBDes Konsolidasi rapi
    const officialTitle = (matchedRek?.uraian || fallbackUraian).trim();
    return {
      kodeRekeningRincian: finalKode,
      uraian: officialTitle,
      jenisBelanjaKode: jbKode,
      jenisBelanjaName: jbName,
    };
  };

  // Pastikan bidang mengikuti hasil klasifikasi SiskeuDes bila item merupakan kegiatan lintas bidang (mis. Guru Ngaji 03.02 / Pelatihan Kades 04.03)
  const effectiveBidangRaw =
    it.kodeKegiatan && it.kodeKegiatan.startsWith("0")
      ? it.kodeKegiatan.split(".")[0]
      : autoCls.bidangNo || it.bidangNo || "02";
  const normBidang = String(parseInt(effectiveBidangRaw, 10) || 2);
  const bCode = (["1", "2", "3", "4", "5"].includes(normBidang) ? normBidang : "2") as "1" | "2" | "3" | "4" | "5";

  const rawKegCode = it.kodeKegiatan || autoCls.kodeKegiatan;
  const matchedKeg = kegMap.get(rawKegCode);
  const apbdesKegCode = formatKodeKegiatanForApbdes(rawKegCode) || `${bCode}.1.1`;
  const rawSubCode = it.subBidangCode || rawKegCode.split(".").slice(0, 2).join(".") || `${bCode}.1`;
  const apbdesSubCode = formatKodeKegiatanForApbdes(rawSubCode) || `${bCode}.1`;
  const resolvedSubName =
    matchedKeg?.namaSubBidang ||
    autoCls.subBidangName ||
    it.subBidangName ||
    `Sub Bidang ${apbdesSubCode}`;
  const resolvedKegName =
    matchedKeg?.namaKegiatan ||
    autoCls.namaKegiatanSiskeudes ||
    it.namaKegiatanSiskeudes ||
    formatKegiatanTitleCase(it.kegiatan);

  const rekInfo = resolveRek(
    it.kodeRekeningBelanja || autoCls.kodeRekeningBelanja,
    it.uraianRekeningBelanja || autoCls.uraianRekeningBelanja
  );

  return {
    bidangCode: bCode,
    subBidangCode: apbdesSubCode,
    subBidangName: resolvedSubName,
    kodeRekeningKegiatan: apbdesKegCode,
    uraianSubKegiatan: resolvedKegName,
    jenisBelanjaKode: rekInfo.jenisBelanjaKode,
    jenisBelanjaName: rekInfo.jenisBelanjaName,
    kodeRekeningRincian: rekInfo.kodeRekeningRincian,
    uraian: rekInfo.uraian,
  };
}

/**
 * Mengkonsolidasi rincian item RKKD untuk dokumen RKP berdasarkan
 * `(sumberDana + kodeKegiatanSiskeudes)` sehingga item individu seperti
 * 11 Perangkat Desa, 32 RT + 9 RW, atau rincian dalam 1 kegiatan dirangkum
 * menjadi satu baris kegiatan PER sumber anggaran tanpa menggabungkan lintas sumber dana.
 */
export function consolidateRkkdItemsPerSumberForRkp(
  items: RkkdSyncedBelanjaItem[]
): RkkdSyncedBelanjaItem[] {
  const kegMap = getSavedKodeKegiatanMap();
  const groupMap = new Map<string, RkkdSyncedBelanjaItem & { _count: number }>();

  for (const it of items) {
    const hasClassified = Boolean(it.kodeKegiatan && it.bidangNo && it.subBidangName);
    const cls = hasClassified ? null : classifyRkkdToSiskeudes(it.kegiatan, it.sumberDana);
    const rawKegCode = it.kodeKegiatan || cls?.kodeKegiatan || "01.01.99";
    const matchedKeg = kegMap.get(rawKegCode);

    const bNo = String(
      parseInt(it.bidangNo || matchedKeg?.kodeBidang || cls?.bidangNo || "01", 10) || 1
    ).padStart(2, "0");
    const bName = matchedKeg?.namaBidang || it.bidangName || cls?.bidangName || "";
    const subCode = it.subBidangCode || matchedKeg?.kodeSubBidang || cls?.subBidangCode || `${bNo}.01`;
    const subName = matchedKeg?.namaSubBidang || it.subBidangName || cls?.subBidangName || "";
    const kegTitle =
      matchedKeg?.namaKegiatan ||
      cls?.namaKegiatanSiskeudes ||
      it.namaKegiatanSiskeudes ||
      formatKegiatanTitleCase(it.kegiatan);
    const sumber = (it.sumberDana || "DDS").toUpperCase().trim();
    const key = `${sumber}::${rawKegCode}`;

    const amt = Math.round(Number(it.anggaran) || 0);
    const existing = groupMap.get(key);
    if (existing) {
      existing.anggaran = Math.round(existing.anggaran || 0) + amt;
      existing._count += 1;
      existing.volume = `1 Paket (${existing._count} Item)`;
    } else {
      groupMap.set(key, {
        ...it,
        id: `rkp-grp-${sumber}-${rawKegCode}`,
        bidangNo: bNo,
        bidangName: bName,
        subBidangCode: subCode,
        subBidangName: subName,
        kodeKegiatan: rawKegCode,
        namaKegiatanSiskeudes: kegTitle,
        kegiatan: kegTitle,
        lokasi: it.lokasi || "Desa Cimanggu I",
        volume: it.volume || "1 Paket",
        sasaranManfaat: it.sasaranManfaat || cls?.sasaranManfaat || "Pemerintah Desa / Masyarakat",
        waktuPelaksanaan: it.waktuPelaksanaan || cls?.waktuPelaksanaan || "12 Bulan",
        anggaran: amt,
        sumberDana: sumber as RkkdSourceKey,
        polaPelaksanaan: it.polaPelaksanaan || "SWAKELOLA",
        _count: 1,
      });
    }
  }

  return Array.from(groupMap.values())
    .map(({ _count, ...rest }) => rest)
    .sort(
      (a, b) =>
        (a.kodeKegiatan || "").localeCompare(b.kodeKegiatan || "", undefined, { numeric: true }) ||
        (a.sumberDana || "").localeCompare(b.sumberDana || "")
    );
}

