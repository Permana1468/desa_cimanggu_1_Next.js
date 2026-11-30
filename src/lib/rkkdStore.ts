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
  PBH: 435351216,
  PBK: 1500000000,
  PBP: 130000000,
};

const STORAGE_KEY = "rkkd_pagu_store_v1";
const BELANJA_STORAGE_KEY = "rkkd_belanja_store_v1";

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
    k.includes("SILTAP") ||
    k.includes("BPD") ||
    k.includes("RT") ||
    k.includes("RW") ||
    k.includes("BPJS KETENAGAKERJAAN PERANGKAT") ||
    k.includes("BPJS KETENAGA KERJAAN") ||
    k.includes("OPERASIONAL PEMERINTAH") ||
    k.includes("OPERASIONAL PEMDES")
  ) {
    return {
      bidangNo: "01",
      bidangName: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
      subBidangName: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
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

  if (k.includes("GURU NGAJI") || k.includes("PENGAJIAN") || k.includes("KEAGAMAAN") || k.includes("FESTIVAL") || k.includes("KESENIAN")) {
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
    k.includes("SIAGA")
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

export function getRkkdBelanjaStore(): RkkdBelanjaStoreData {
  const empty: RkkdBelanjaStoreData = { ADD: [], DDS: [], PBH: [], PBK: [], PBP: [] };
  if (typeof window === "undefined") return empty;
  try {
    const raw = localStorage.getItem(BELANJA_STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    return {
      ADD: Array.isArray(parsed.ADD) ? parsed.ADD : [],
      DDS: Array.isArray(parsed.DDS) ? parsed.DDS : [],
      PBH: Array.isArray(parsed.PBH) ? parsed.PBH : [],
      PBK: Array.isArray(parsed.PBK) ? parsed.PBK : [],
      PBP: Array.isArray(parsed.PBP) ? parsed.PBP : [],
    };
  } catch {
    return empty;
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
        bidangNo: auto.bidangNo,
        bidangName: auto.bidangName,
        subBidangName: auto.subBidangName,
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
