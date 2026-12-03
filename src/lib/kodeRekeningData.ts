// Master Parameter Kode Rekening SiskeuDes (Kabupaten Bogor)
// Termasuk: 
// 1. Parameter Kode Rekening APBDes (Struktur Akun 1-7)
// 2. Parameter Bidang & Kegiatan SiskeuDes
// 3. Parameter Kode Output Kegiatan
// 4. Parameter Sumber Dana (PAD, ADD, DDS, PBH, PBK, PBP, SWD, DLL)
// 5. Tabel Korolari Belanja Modal ke Aktiva Tetap

export interface KodeRekeningItem {
  id: string;
  kodeBidang: string;
  namaBidang: string;
  kodeSubBidang: string;
  namaSubBidang: string;
  kodeKegiatan: string;
  namaKegiatan: string;
  kodeOutput: string;
  uraianOutput: string;
  satuanOutput: string;
  isCustom?: boolean;
}

export interface KodeKegiatanItem {
  id: string;
  kodeBidang: string;
  namaBidang: string;
  kodeSubBidang: string;
  namaSubBidang: string;
  kodeKegiatan: string;
  namaKegiatan: string;
  jenisBelanja?: string;
  rincianItem?: string;
  itemCodes?: string[];
  isCustom?: boolean;
}

export interface SumberDanaItem {
  id: string;
  no: number;
  kode: string;
  nama: string;
  keterangan?: string;
  isCustom?: boolean;
}

export interface RekeningApbdesItem {
  id: string;
  kode: string;
  uraian: string;
  kategoriAkun: "1. ASET" | "2. KEWAJIBAN" | "3. EKUITAS" | "4. PENDAPATAN" | "5. BELANJA" | "6. PEMBIAYAAN" | "7. NON ANGGARAN";
  level: number;
  isCustom?: boolean;
}

export interface KorolariItem {
  id: string;
  kodeBelanjaModal: string;
  namaBelanjaModal: string;
  kodeDebet: string;
  namaDebet: string;
  kodeKredit: string;
  namaKredit: string;
  isCustom?: boolean;
}

// =========================================================================
// 1. DAFTAR PARAMETER SUMBERDANA (KABUPATEN BOGOR)
// =========================================================================
export const INITIAL_SUMBER_DANA_LIST: SumberDanaItem[] = [
  { id: "sd-1", no: 1, kode: "PAD", nama: "Pendapatan Asli Desa", keterangan: "Hasil Usaha, Hasil Aset, Swadaya, dll" },
  { id: "sd-2", no: 2, kode: "ADD", nama: "Alokasi Dana Desa", keterangan: "Alokasi Dana Desa dari APBD Kabupaten" },
  { id: "sd-3", no: 3, kode: "DDS", nama: "Dana Desa (Dropping APBN)", keterangan: "Dana Desa Sumber APBN Kemendes/Kemenkeu" },
  { id: "sd-4", no: 4, kode: "PBH", nama: "Pen. Bagi Hasil Pajak Retribusi Daerah", keterangan: "Bagi Hasil Pajak & Retribusi Daerah Kabupaten" },
  { id: "sd-5", no: 5, kode: "PBK", nama: "Pen. Bantuan Keuangan Kab/Kota", keterangan: "Bantuan Keuangan Kabupaten (e.g. SAMISADE)" },
  { id: "sd-6", no: 6, kode: "PBP", nama: "Pen. Bantuan Keuangan Provinsi", keterangan: "Bantuan Keuangan Pemerintah Provinsi Jawa Barat" },
  { id: "sd-7", no: 7, kode: "SWD", nama: "Swadaya Masyarakat", keterangan: "Sumbangan & Partisipasi Swadaya Masyarakat" },
  { id: "sd-8", no: 8, kode: "DLL", nama: "Pendapatan Lain Lain", keterangan: "Bunga Bank, Hibah & Penerimaan Sah Lainnya" }
];

// =========================================================================
// 2. TABEL PARAMETER KOROLARI BELANJA MODAL KE AKTIVA TETAP
// =========================================================================
export const INITIAL_KOROLARI_LIST: KorolariItem[] = [
  {
    "id": "kor-5.3.1.01",
    "kodeBelanjaModal": "5.3.1.01.",
    "namaBelanjaModal": "Belanja Modal Pembebasan/Pembelian Tanah",
    "kodeDebet": "1.3.1.01.",
    "namaDebet": "Tanah Kas Desa",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.1.02",
    "kodeBelanjaModal": "5.3.1.02.",
    "namaBelanjaModal": "Belanja Modal Pembayaran Honorarium Tim Tanah",
    "kodeDebet": "1.3.1.01.",
    "namaDebet": "Tanah Kas Desa",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.1.03",
    "kodeBelanjaModal": "5.3.1.03.",
    "namaBelanjaModal": "Belanja Modal Pengukuran dan Pembuatan Sertifikat Tanah",
    "kodeDebet": "1.3.1.01.",
    "namaDebet": "Tanah Kas Desa",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.1.04",
    "kodeBelanjaModal": "5.3.1.04.",
    "namaBelanjaModal": "Belanja Modal Pengurukan dan Pematangan Tanah",
    "kodeDebet": "1.3.1.01.",
    "namaDebet": "Tanah Kas Desa",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.1.05",
    "kodeBelanjaModal": "5.3.1.05.",
    "namaBelanjaModal": "Belanja Modal Perjalanan Pengadaan Tanah",
    "kodeDebet": "1.3.1.01.",
    "namaDebet": "Tanah Kas Desa",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.1.06",
    "kodeBelanjaModal": "5.3.1.06.",
    "namaBelanjaModal": "Belanja Modal Pembayaran Iuran Jaminan Ketenagakerjaan bagi Pekerja (Pengurukan Pematangan Tanah)",
    "kodeDebet": "1.3.1.01.",
    "namaDebet": "Tanah Kas Desa",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.1.99",
    "kodeBelanjaModal": "5.3.1.99.",
    "namaBelanjaModal": "Belanja Modal Pengadaan Tanah Lainnya",
    "kodeDebet": "1.3.1.01.",
    "namaDebet": "Tanah Kas Desa",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.2.01",
    "kodeBelanjaModal": "5.3.2.01.",
    "namaBelanjaModal": "Belanja Modal Pembayaran Honor Tim Pelaksana Kegiatan (PM)",
    "kodeDebet": "1.3.2.11.",
    "namaDebet": "Peralatan dan Mesin Lainnya",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.2.02",
    "kodeBelanjaModal": "5.3.2.02.",
    "namaBelanjaModal": "Belanja Modal Peralatan Elektronik dan Alat Studio",
    "kodeDebet": "1.3.2.06.",
    "namaDebet": "Alat Studio, Komunikasi dan Pemancar",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.2.03",
    "kodeBelanjaModal": "5.3.2.03.",
    "namaBelanjaModal": "Belanja Modal Peralatan Komputer",
    "kodeDebet": "1.3.2.07.",
    "namaDebet": "Komputer",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.2.04",
    "kodeBelanjaModal": "5.3.2.04.",
    "namaBelanjaModal": "Belanja Modal Peralatan Mebelair dan Aksesoris Ruangan",
    "kodeDebet": "1.3.2.05.",
    "namaDebet": "Alat Kantor dan Rumah Tangga",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.2.05",
    "kodeBelanjaModal": "5.3.2.05.",
    "namaBelanjaModal": "Belanja Modal Peralatan Dapur",
    "kodeDebet": "1.3.2.05.",
    "namaDebet": "Alat Kantor dan Rumah Tangga",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.2.06",
    "kodeBelanjaModal": "5.3.2.06.",
    "namaBelanjaModal": "Belanja Modal Peralatan Alat Ukur",
    "kodeDebet": "1.3.2.03.",
    "namaDebet": "Alat Bengkel dan Alat Ukur",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.2.07",
    "kodeBelanjaModal": "5.3.2.07.",
    "namaBelanjaModal": "Belanja Modal Peralatan Rambu-rambu/Patok Tanah",
    "kodeDebet": "1.3.2.11.",
    "namaDebet": "Peralatan dan Mesin Lainnya",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.2.08",
    "kodeBelanjaModal": "5.3.2.08.",
    "namaBelanjaModal": "Belanja Modal Peralatan Khusus Kesehatan",
    "kodeDebet": "1.3.2.11.",
    "namaDebet": "Peralatan dan Mesin Lainnya",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.2.09",
    "kodeBelanjaModal": "5.3.2.09.",
    "namaBelanjaModal": "Belanja Modal Peralatan Khusus Pertanian/Peternakan/Perikanan",
    "kodeDebet": "1.3.2.04.",
    "namaDebet": "Alat Pertanian dan Perikanan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.2.10",
    "kodeBelanjaModal": "5.3.2.10.",
    "namaBelanjaModal": "Belanja Modal Mesin",
    "kodeDebet": "1.3.2.11.",
    "namaDebet": "Peralatan dan Mesin Lainnya",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.2.11",
    "kodeBelanjaModal": "5.3.2.11.",
    "namaBelanjaModal": "Belanja Modal Pengadaan Alat-alat Berat",
    "kodeDebet": "1.3.2.01.",
    "namaDebet": "Alat Besar",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.2.99",
    "kodeBelanjaModal": "5.3.2.99.",
    "namaBelanjaModal": "Belanja Modal Peralatan, Mesin dan Alat Berat Lainnya",
    "kodeDebet": "1.3.2.01.",
    "namaDebet": "Alat Besar",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.3.01",
    "kodeBelanjaModal": "5.3.3.01.",
    "namaBelanjaModal": "Belanja Modal Honor Tim Pengadaan (Kendaraan)",
    "kodeDebet": "1.3.2.02.",
    "namaDebet": "Alat Angkutan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.3.02",
    "kodeBelanjaModal": "5.3.3.02.",
    "namaBelanjaModal": "Belanja Modal Kendaraan Darat Bermotor",
    "kodeDebet": "1.3.2.02.",
    "namaDebet": "Alat Angkutan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.3.03",
    "kodeBelanjaModal": "5.3.3.03.",
    "namaBelanjaModal": "Belanja Modal Kendaaran Darat Tidak Bermotor",
    "kodeDebet": "1.3.2.02.",
    "namaDebet": "Alat Angkutan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.3.04",
    "kodeBelanjaModal": "5.3.3.04.",
    "namaBelanjaModal": "Belanja Modal Kendaraan Air Bermotor",
    "kodeDebet": "1.3.2.02.",
    "namaDebet": "Alat Angkutan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.3.05",
    "kodeBelanjaModal": "5.3.3.05.",
    "namaBelanjaModal": "Belanja Modal Kendaraan Air Tidak Bermotor",
    "kodeDebet": "1.3.2.02.",
    "namaDebet": "Alat Angkutan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.3.99",
    "kodeBelanjaModal": "5.3.3.99.",
    "namaBelanjaModal": "Belanja Modal Kendaraan Lainnya",
    "kodeDebet": "1.3.2.02.",
    "namaDebet": "Alat Angkutan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.4.01",
    "kodeBelanjaModal": "5.3.4.01.",
    "namaBelanjaModal": "Belanja Modal Gedung, Bangunan, Taman - Honor Pelaksana Kegiatan",
    "kodeDebet": "1.3.3.25.",
    "namaDebet": "Bangunan Gedung Tempat Kerja Lainnya",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.4.02",
    "kodeBelanjaModal": "5.3.4.02.",
    "namaBelanjaModal": "Belanja Modal Gedung, Bangunan, Taman - Upah Tenaga Kerja",
    "kodeDebet": "1.3.3.25.",
    "namaDebet": "Bangunan Gedung Tempat Kerja Lainnya",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.4.03",
    "kodeBelanjaModal": "5.3.4.03.",
    "namaBelanjaModal": "Belanja Modal Gedung, Bangunan, Taman - Bahan Baku/Material",
    "kodeDebet": "1.3.3.25.",
    "namaDebet": "Bangunan Gedung Tempat Kerja Lainnya",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.4.04",
    "kodeBelanjaModal": "5.3.4.04.",
    "namaBelanjaModal": "Belanja Modal Gedung, Bangunan, Taman - Sewa Peralatan",
    "kodeDebet": "1.3.3.25.",
    "namaDebet": "Bangunan Gedung Tempat Kerja Lainnya",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.4.05",
    "kodeBelanjaModal": "5.3.4.05.",
    "namaBelanjaModal": "Belanja Modal Gedung, Bangunan, Taman - Administrasi Kegiatan",
    "kodeDebet": "1.3.3.25.",
    "namaDebet": "Bangunan Gedung Tempat Kerja Lainnya",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.4.06",
    "kodeBelanjaModal": "5.3.4.06.",
    "namaBelanjaModal": "Belanja Modal Pembayaran Iuran Jaminan Ketenagakerjaan bagi Pekerja",
    "kodeDebet": "1.3.3.25.",
    "namaDebet": "Bangunan Gedung Tempat Kerja Lainnya",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.5.01",
    "kodeBelanjaModal": "5.3.5.01.",
    "namaBelanjaModal": "Belanja Modal Jalan - Honor Tim Pelaksana Kegiatan",
    "kodeDebet": "1.3.4.01.",
    "namaDebet": "Jalan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.5.02",
    "kodeBelanjaModal": "5.3.5.02.",
    "namaBelanjaModal": "Belanja Modal Jalan - Upah Tenaga Kerja",
    "kodeDebet": "1.3.4.01.",
    "namaDebet": "Jalan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.5.03",
    "kodeBelanjaModal": "5.3.5.03.",
    "namaBelanjaModal": "Belanja Modal Jalan - Bahan Baku/Material",
    "kodeDebet": "1.3.4.01.",
    "namaDebet": "Jalan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.5.04",
    "kodeBelanjaModal": "5.3.5.04.",
    "namaBelanjaModal": "Belanja Modal Jalan - Sewa Peralatan",
    "kodeDebet": "1.3.4.01.",
    "namaDebet": "Jalan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.5.05",
    "kodeBelanjaModal": "5.3.5.05.",
    "namaBelanjaModal": "Belanja Modal Jalan - Administrasi Kegiatan",
    "kodeDebet": "1.3.4.01.",
    "namaDebet": "Jalan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.5.06",
    "kodeBelanjaModal": "5.3.5.06.",
    "namaBelanjaModal": "Belanja Modal Pembayaran Iuran Jaminan Ketenagakerjaan bagi Pekerja",
    "kodeDebet": "1.3.4.01.",
    "namaDebet": "Jalan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.6.01",
    "kodeBelanjaModal": "5.3.6.01.",
    "namaBelanjaModal": "Belanja Modal Jembatan - Honor Pelaksana Kegiatan",
    "kodeDebet": "1.3.4.02.",
    "namaDebet": "Jembatan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.6.02",
    "kodeBelanjaModal": "5.3.6.02.",
    "namaBelanjaModal": "Belanja Modal Jembatan - Upah Tenaga Kerja",
    "kodeDebet": "1.3.4.02.",
    "namaDebet": "Jembatan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.6.03",
    "kodeBelanjaModal": "5.3.6.03.",
    "namaBelanjaModal": "Belanja Modal Jembatan - Bahan Baku/Material",
    "kodeDebet": "1.3.4.02.",
    "namaDebet": "Jembatan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.6.04",
    "kodeBelanjaModal": "5.3.6.04.",
    "namaBelanjaModal": "Belanja Modal Jembatan - Sewa Peralatan",
    "kodeDebet": "1.3.4.02.",
    "namaDebet": "Jembatan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.6.05",
    "kodeBelanjaModal": "5.3.6.05.",
    "namaBelanjaModal": "Belanja Modal Jembatan - Administrasi Kegiatan",
    "kodeDebet": "1.3.4.02.",
    "namaDebet": "Jembatan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.6.06",
    "kodeBelanjaModal": "5.3.6.06.",
    "namaBelanjaModal": "Belanja Modal Pembayaran Iuran Jaminan Ketenagakerjaan bagi Pekerja",
    "kodeDebet": "1.3.4.02.",
    "namaDebet": "Jembatan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.7.01",
    "kodeBelanjaModal": "5.3.7.01.",
    "namaBelanjaModal": "Belanja Modal Irigasi/Embung/Drainase/dll - Honor Tim Pelaksana Kegiatan",
    "kodeDebet": "1.3.4.03.",
    "namaDebet": "Bangunan Air Irigasi",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.7.02",
    "kodeBelanjaModal": "5.3.7.02.",
    "namaBelanjaModal": "Belanja Modal Irigasi/Embung/Drainase/dll - Upah Tenaga Kerja",
    "kodeDebet": "1.3.4.03.",
    "namaDebet": "Bangunan Air Irigasi",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.7.03",
    "kodeBelanjaModal": "5.3.7.03.",
    "namaBelanjaModal": "Belanja Modal Irigasi/Embung/Drainase/dll - Bahan Baku/Material",
    "kodeDebet": "1.3.4.03.",
    "namaDebet": "Bangunan Air Irigasi",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.7.04",
    "kodeBelanjaModal": "5.3.7.04.",
    "namaBelanjaModal": "Belanja Modal Irigasi/Embung/Drainase/dll - Sewa Peralatan",
    "kodeDebet": "1.3.4.03.",
    "namaDebet": "Bangunan Air Irigasi",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.7.05",
    "kodeBelanjaModal": "5.3.7.05.",
    "namaBelanjaModal": "Belanja Modal Irigasi/Embung/Drainase/dll - Administrasi Kegiatan",
    "kodeDebet": "1.3.4.03.",
    "namaDebet": "Bangunan Air Irigasi",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.7.06",
    "kodeBelanjaModal": "5.3.7.06.",
    "namaBelanjaModal": "Belanja Modal Pembayaran Iuran Jaminan Ketenagakerjaan bagi Pekerja",
    "kodeDebet": "1.3.4.03.",
    "namaDebet": "Bangunan Air Irigasi",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.8.01",
    "kodeBelanjaModal": "5.3.8.01.",
    "namaBelanjaModal": "Belanja Modal Jaringan/Instalasi - Honor Tim Pelaksana Kegiatan",
    "kodeDebet": "1.3.4.16.",
    "namaDebet": "Instalasi Lainnya",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.8.02",
    "kodeBelanjaModal": "5.3.8.02.",
    "namaBelanjaModal": "Belanja Modal Jaringan/Instalasi - Upah Tenaga Kerja",
    "kodeDebet": "1.3.4.16.",
    "namaDebet": "Instalasi Lainnya",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.8.03",
    "kodeBelanjaModal": "5.3.8.03.",
    "namaBelanjaModal": "Belanja Modal Jaringan/Instalasi - Bahan Baku/Material",
    "kodeDebet": "1.3.4.16.",
    "namaDebet": "Instalasi Lainnya",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.8.04",
    "kodeBelanjaModal": "5.3.8.04.",
    "namaBelanjaModal": "Belanja Modal Jaringan/Instalasi - Sewa Peralatan",
    "kodeDebet": "1.3.4.16.",
    "namaDebet": "Instalasi Lainnya",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.8.05",
    "kodeBelanjaModal": "5.3.8.05.",
    "namaBelanjaModal": "Belanja Modal Jaringan/Instalasi - Administrasi Kegiatan",
    "kodeDebet": "1.3.4.16.",
    "namaDebet": "Instalasi Lainnya",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.8.06",
    "kodeBelanjaModal": "5.3.8.06.",
    "namaBelanjaModal": "Belanja Modal Pembayaran Iuran Jaminan Ketenagakerjaan bagi Pekerja",
    "kodeDebet": "1.3.4.16.",
    "namaDebet": "Instalasi Lainnya",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.9.01",
    "kodeBelanjaModal": "5.3.9.01.",
    "namaBelanjaModal": "Belanja Khusus Pendidikan dan Perpustakaan",
    "kodeDebet": "1.3.5.01.",
    "namaDebet": "Bahan Perpustakaan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.9.02",
    "kodeBelanjaModal": "5.3.9.02.",
    "namaBelanjaModal": "Belanja Khusus Olahraga",
    "kodeDebet": "1.3.5.02.",
    "namaDebet": "Barang Bercorak Seni, Kebudayaan dan Olahraga",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.9.03",
    "kodeBelanjaModal": "5.3.9.03.",
    "namaBelanjaModal": "Belanja Modal Khusus Kesenian/Kebudayaan/Keagamaan",
    "kodeDebet": "1.3.2.11.",
    "namaDebet": "Peralatan dan Mesin Lainnya",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.9.04",
    "kodeBelanjaModal": "5.3.9.04.",
    "namaBelanjaModal": "Belanja Modal Tumbuhan/Tanaman",
    "kodeDebet": "1.3.5.05.",
    "namaDebet": "Tanaman",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.9.05",
    "kodeBelanjaModal": "5.3.9.05.",
    "namaBelanjaModal": "Belanja Modal Hewan",
    "kodeDebet": "1.3.5.03.",
    "namaDebet": "Hewan dan Ternak",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-5.3.9.99",
    "kodeBelanjaModal": "5.3.9.99.",
    "namaBelanjaModal": "Belanja Modal Lainnya",
    "kodeDebet": "1.5.5.03.",
    "namaDebet": "Aset Lain-lain Lainnya",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-6.2.1.01",
    "kodeBelanjaModal": "6.2.1.01.",
    "namaBelanjaModal": "Pembentukan Dana Cadangan",
    "kodeDebet": "1.4.1.01.",
    "namaDebet": "Dana Cadangan",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  },
  {
    "id": "kor-6.2.2.01",
    "kodeBelanjaModal": "6.2.2.01.",
    "namaBelanjaModal": "Penyertaan Modal Desa",
    "kodeDebet": "1.2.1.01.",
    "namaDebet": "Penyertaan Modal Pemerintah Desa",
    "kodeKredit": "3.1.1.01.",
    "namaKredit": "Ekuitas"
  }
];

// Daftar Parameter Rekening APBDes SiskeuDes (Kabupaten Bogor TA 2026 - Akun 1 s/d 7)
export const INITIAL_REKENING_APBDES_LIST: RekeningApbdesItem[] = [
  {
    "id": "rek-1",
    "kode": "1.",
    "uraian": "ASET",
    "kategoriAkun": "1. ASET",
    "level": 1
  },
  {
    "id": "rek-1.1",
    "kode": "1.1.",
    "uraian": "Aset Lancar",
    "kategoriAkun": "1. ASET",
    "level": 2
  },
  {
    "id": "rek-1.1.1",
    "kode": "1.1.1.",
    "uraian": "Kas dan Bank",
    "kategoriAkun": "1. ASET",
    "level": 3
  },
  {
    "id": "rek-1.1.1.01",
    "kode": "1.1.1.01.",
    "uraian": "Kas di Bendahara Desa",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.1.1.02",
    "kode": "1.1.1.02.",
    "uraian": "Rekening Kas Desa",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.1.2",
    "kode": "1.1.2.",
    "uraian": "Piutang",
    "kategoriAkun": "1. ASET",
    "level": 3
  },
  {
    "id": "rek-1.1.2.01",
    "kode": "1.1.2.01.",
    "uraian": "Piutang Sewa Tanah",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.1.2.02",
    "kode": "1.1.2.02.",
    "uraian": "Piutang Sewa Gedung",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.1.3",
    "kode": "1.1.3.",
    "uraian": "Persediaan",
    "kategoriAkun": "1. ASET",
    "level": 3
  },
  {
    "id": "rek-1.1.3.01",
    "kode": "1.1.3.01.",
    "uraian": "Persediaan Benda Pos dan Materai",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.1.3.02",
    "kode": "1.1.3.02.",
    "uraian": "Persediaan Alat Tulis Kantor",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.1.3.03",
    "kode": "1.1.3.03.",
    "uraian": "Persediaan Blangko dan Barang Cetakan",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.1.3.04",
    "kode": "1.1.3.04.",
    "uraian": "Persediaan Alat-Alat Listrik/Lampu/Batterai",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.1.3.05",
    "kode": "1.1.3.05.",
    "uraian": "Persediaan Bahan/Material",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.2",
    "kode": "1.2.",
    "uraian": "Investasi",
    "kategoriAkun": "1. ASET",
    "level": 2
  },
  {
    "id": "rek-1.2.1.01",
    "kode": "1.2.1.01.",
    "uraian": "Penyertaan Modal Pemerintah Desa",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.3",
    "kode": "1.3.",
    "uraian": "Aset Tetap",
    "kategoriAkun": "1. ASET",
    "level": 2
  },
  {
    "id": "rek-1.3.1.01",
    "kode": "1.3.1.01.",
    "uraian": "Tanah Kas Desa",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.3.2.01",
    "kode": "1.3.2.01.",
    "uraian": "Alat Besar",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.3.2.02",
    "kode": "1.3.2.02.",
    "uraian": "Alat Angkutan",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.3.2.03",
    "kode": "1.3.2.03.",
    "uraian": "Alat Bengkel dan Alat Ukur",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.3.2.04",
    "kode": "1.3.2.04.",
    "uraian": "Alat Pertanian dan Perikanan",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.3.2.05",
    "kode": "1.3.2.05.",
    "uraian": "Alat Kantor dan Rumah Tangga",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.3.2.06",
    "kode": "1.3.2.06.",
    "uraian": "Alat Studio, Komunikasi dan Pemancar",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.3.2.07",
    "kode": "1.3.2.07.",
    "uraian": "Komputer",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.3.2.11",
    "kode": "1.3.2.11.",
    "uraian": "Peralatan dan Mesin Lainnya",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.3.3.01",
    "kode": "1.3.3.01.",
    "uraian": "Bangunan Gedung Kantor",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.3.3.25",
    "kode": "1.3.3.25.",
    "uraian": "Bangunan Gedung Tempat Kerja Lainnya",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.3.4.01",
    "kode": "1.3.4.01.",
    "uraian": "Jalan",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.3.4.02",
    "kode": "1.3.4.02.",
    "uraian": "Jembatan",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.3.4.03",
    "kode": "1.3.4.03.",
    "uraian": "Bangunan Air Irigasi",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.3.4.16",
    "kode": "1.3.4.16.",
    "uraian": "Instalasi Lainnya",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.3.5.01",
    "kode": "1.3.5.01.",
    "uraian": "Bahan Perpustakaan",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.3.5.02",
    "kode": "1.3.5.02.",
    "uraian": "Barang Bercorak Seni, Kebudayaan dan Olahraga",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.3.5.03",
    "kode": "1.3.5.03.",
    "uraian": "Hewan dan Ternak",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.3.5.05",
    "kode": "1.3.5.05.",
    "uraian": "Tanaman",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.4",
    "kode": "1.4.",
    "uraian": "Dana Cadangan",
    "kategoriAkun": "1. ASET",
    "level": 2
  },
  {
    "id": "rek-1.4.1.01",
    "kode": "1.4.1.01.",
    "uraian": "Dana Cadangan",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-1.5",
    "kode": "1.5.",
    "uraian": "Aset Lainnya",
    "kategoriAkun": "1. ASET",
    "level": 2
  },
  {
    "id": "rek-1.5.5.03",
    "kode": "1.5.5.03.",
    "uraian": "Aset Lain-lain Lainnya",
    "kategoriAkun": "1. ASET",
    "level": 4
  },
  {
    "id": "rek-2",
    "kode": "2.",
    "uraian": "KEWAJIBAN",
    "kategoriAkun": "2. KEWAJIBAN",
    "level": 1
  },
  {
    "id": "rek-2.1",
    "kode": "2.1.",
    "uraian": "Kewajiban Jangka Pendek",
    "kategoriAkun": "2. KEWAJIBAN",
    "level": 2
  },
  {
    "id": "rek-2.1.1.01",
    "kode": "2.1.1.01.",
    "uraian": "Hutang Jaminan Pelaksanaan Pekerjaan",
    "kategoriAkun": "2. KEWAJIBAN",
    "level": 4
  },
  {
    "id": "rek-2.1.3.01",
    "kode": "2.1.3.01.",
    "uraian": "Hutang Pajak Pertambahan Nilai (PPN)",
    "kategoriAkun": "2. KEWAJIBAN",
    "level": 4
  },
  {
    "id": "rek-2.1.3.02",
    "kode": "2.1.3.02.",
    "uraian": "Hutang Pajak Penghasilan PPh 21",
    "kategoriAkun": "2. KEWAJIBAN",
    "level": 4
  },
  {
    "id": "rek-2.1.3.03",
    "kode": "2.1.3.03.",
    "uraian": "Hutang Pajak Penghasilan PPh 22",
    "kategoriAkun": "2. KEWAJIBAN",
    "level": 4
  },
  {
    "id": "rek-3",
    "kode": "3.",
    "uraian": "EKUITAS",
    "kategoriAkun": "3. EKUITAS",
    "level": 1
  },
  {
    "id": "rek-3.1.1.01",
    "kode": "3.1.1.01.",
    "uraian": "Ekuitas",
    "kategoriAkun": "3. EKUITAS",
    "level": 4
  },
  {
    "id": "rek-3.1.2.01",
    "kode": "3.1.2.01.",
    "uraian": "Ekuitas SAL",
    "kategoriAkun": "3. EKUITAS",
    "level": 4
  },
  {
    "id": "rek-4",
    "kode": "4.",
    "uraian": "PENDAPATAN",
    "kategoriAkun": "4. PENDAPATAN",
    "level": 1
  },
  {
    "id": "rek-4.1",
    "kode": "4.1.",
    "uraian": "Pendapatan Asli Desa (PADes)",
    "kategoriAkun": "4. PENDAPATAN",
    "level": 2
  },
  {
    "id": "rek-4.1.1.01",
    "kode": "4.1.1.01.",
    "uraian": "Bagi Hasil BUMDes",
    "kategoriAkun": "4. PENDAPATAN",
    "level": 4
  },
  {
    "id": "rek-4.1.2.01",
    "kode": "4.1.2.01.",
    "uraian": "Pengelolaan Tanah Kas Desa",
    "kategoriAkun": "4. PENDAPATAN",
    "level": 4
  },
  {
    "id": "rek-4.1.2.03",
    "kode": "4.1.2.03.",
    "uraian": "Pasar Desa",
    "kategoriAkun": "4. PENDAPATAN",
    "level": 4
  },
  {
    "id": "rek-4.1.3.01",
    "kode": "4.1.3.01.",
    "uraian": "Hasil Swadaya, Partisipasi dan Gotong Royong",
    "kategoriAkun": "4. PENDAPATAN",
    "level": 4
  },
  {
    "id": "rek-4.2",
    "kode": "4.2.",
    "uraian": "Pendapatan Transfer",
    "kategoriAkun": "4. PENDAPATAN",
    "level": 2
  },
  {
    "id": "rek-4.2.1.01",
    "kode": "4.2.1.01.",
    "uraian": "Dana Desa (DDS)",
    "kategoriAkun": "4. PENDAPATAN",
    "level": 4
  },
  {
    "id": "rek-4.2.2.01",
    "kode": "4.2.2.01.",
    "uraian": "Bagi Hasil Pajak dan Retribusi Daerah Kabupaten (PBH)",
    "kategoriAkun": "4. PENDAPATAN",
    "level": 4
  },
  {
    "id": "rek-4.2.3.01",
    "kode": "4.2.3.01.",
    "uraian": "Alokasi Dana Desa (ADD)",
    "kategoriAkun": "4. PENDAPATAN",
    "level": 4
  },
  {
    "id": "rek-4.2.4.01",
    "kode": "4.2.4.01.",
    "uraian": "Bantuan Keuangan dari APBD Provinsi (PBP)",
    "kategoriAkun": "4. PENDAPATAN",
    "level": 4
  },
  {
    "id": "rek-4.2.5.01",
    "kode": "4.2.5.01.",
    "uraian": "Bantuan Keuangan dari APBD Kabupaten (PBK)",
    "kategoriAkun": "4. PENDAPATAN",
    "level": 4
  },
  {
    "id": "rek-4.2.5.92",
    "kode": "4.2.5.92.",
    "uraian": "Bantuan Keuangan Infrastruktur Desa (SAMISADE)",
    "kategoriAkun": "4. PENDAPATAN",
    "level": 4
  },
  {
    "id": "rek-4.3",
    "kode": "4.3.",
    "uraian": "Pendapatan Lain-Lain",
    "kategoriAkun": "4. PENDAPATAN",
    "level": 2
  },
  {
    "id": "rek-4.3.5.01",
    "kode": "4.3.5.01.",
    "uraian": "Koreksi Kesalahan Belanja Tahun-tahun Sebelumnya",
    "kategoriAkun": "4. PENDAPATAN",
    "level": 4
  },
  {
    "id": "rek-4.3.6.01",
    "kode": "4.3.6.01.",
    "uraian": "Bunga Bank",
    "kategoriAkun": "4. PENDAPATAN",
    "level": 4
  },
  {
    "id": "rek-5",
    "kode": "5.",
    "uraian": "BELANJA DESA",
    "kategoriAkun": "5. BELANJA",
    "level": 1
  },
  {
    "id": "rek-5.1",
    "kode": "5.1.",
    "uraian": "Belanja Pegawai (Penghasilan Tetap, Tunjangan & Jaminan Sosial)",
    "kategoriAkun": "5. BELANJA",
    "level": 2
  },
  {
    "id": "rek-5.1.1",
    "kode": "5.1.1.",
    "uraian": "Penghasilan Tetap dan Tunjangan Kepala Desa",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.1.1.01",
    "kode": "5.1.1.01.",
    "uraian": "Penghasilan Tetap Kepala Desa",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.1.1.02",
    "kode": "5.1.1.02.",
    "uraian": "Tunjangan Kepala Desa",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.1.1.03",
    "kode": "5.1.1.03.",
    "uraian": "Tunjangan Purnabakti Kepala Desa",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.1.1.90",
    "kode": "5.1.1.90.",
    "uraian": "Tunjangan Penghasilan Aparatur Pemerintah Desa Kepala Desa",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.1.1.99",
    "kode": "5.1.1.99.",
    "uraian": "Penerimaan Lain-lain Kepala Desa yang Sah",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.1.2",
    "kode": "5.1.2.",
    "uraian": "Penghasilan Tetap dan Tunjangan Perangkat Desa",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.1.2.01",
    "kode": "5.1.2.01.",
    "uraian": "Penghasilan Tetap Perangkat Desa",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.1.2.02",
    "kode": "5.1.2.02.",
    "uraian": "Tunjangan Perangkat Desa",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.1.2.90",
    "kode": "5.1.2.90.",
    "uraian": "Tunjangan Penghasilan Aparatur Pemerintah Desa Perangkat Desa",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.1.2.99",
    "kode": "5.1.2.99.",
    "uraian": "Penerimaan Lain-lain Perangkat Desa yang Sah",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.1.3",
    "kode": "5.1.3.",
    "uraian": "Jaminan Sosial Kepala Desa dan Perangkat Desa",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.1.3.01",
    "kode": "5.1.3.01.",
    "uraian": "Jaminan Kesehatan Kepala Desa",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.1.3.02",
    "kode": "5.1.3.02.",
    "uraian": "Jaminan Kesehatan Perangkat Desa",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.1.3.03",
    "kode": "5.1.3.03.",
    "uraian": "Jaminan Ketenagakerjaan Kepala Desa",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.1.3.04",
    "kode": "5.1.3.04.",
    "uraian": "Jaminan Ketenagakerjaan Perangkat Desa",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.1.4",
    "kode": "5.1.4.",
    "uraian": "Tunjangan BPD",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.1.4.01",
    "kode": "5.1.4.01.",
    "uraian": "Tunjangan Kedudukan BPD",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.1.4.02",
    "kode": "5.1.4.02.",
    "uraian": "Tunjangan Kinerja BPD",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2",
    "kode": "5.2.",
    "uraian": "Belanja Barang dan Jasa",
    "kategoriAkun": "5. BELANJA",
    "level": 2
  },
  {
    "id": "rek-5.2.1",
    "kode": "5.2.1.",
    "uraian": "Belanja Barang Perlengkapan",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.2.1.01",
    "kode": "5.2.1.01.",
    "uraian": "Belanja Alat Tulis Kantor dan Benda Pos",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.1.02",
    "kode": "5.2.1.02.",
    "uraian": "Belanja Perlengkapan Alat-alat Listrik",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.1.03",
    "kode": "5.2.1.03.",
    "uraian": "Belanja Perlengkapan Alat Rumah Tangga dan Bahan Kebersihan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.1.04",
    "kode": "5.2.1.04.",
    "uraian": "Belanja Bahan Bakar Minyak/Gas/Isi Ulang Tabung Pemadam Kebakaran",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.1.05",
    "kode": "5.2.1.05.",
    "uraian": "Belanja Barang Cetak dan Penggandaan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.1.06",
    "kode": "5.2.1.06.",
    "uraian": "Belanja Barang Konsumsi (Makan/Minum)",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.1.07",
    "kode": "5.2.1.07.",
    "uraian": "Belanja Bahan Material",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.1.08",
    "kode": "5.2.1.08.",
    "uraian": "Belanja Bendera/Umbul-umbul/Spanduk",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.1.09",
    "kode": "5.2.1.09.",
    "uraian": "Belanja Pakaian Dinas/Seragam/Atribut",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.1.10",
    "kode": "5.2.1.10.",
    "uraian": "Belanja Obat-obatan / Bahan Medis Habis Pakai",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.1.11",
    "kode": "5.2.1.11.",
    "uraian": "Belanja Pakan Ternak/Ikan, Obat-obatan Hewan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.1.12",
    "kode": "5.2.1.12.",
    "uraian": "Belanja Pupuk/Obat-obatan Pertanian",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.1.99",
    "kode": "5.2.1.99.",
    "uraian": "Belanja Barang Perlengkapan Lainnya",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.2",
    "kode": "5.2.2.",
    "uraian": "Belanja Jasa Honorarium",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.2.2.01",
    "kode": "5.2.2.01.",
    "uraian": "Belanja Jasa Honorarium Tim Pelaksana Kegiatan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.2.02",
    "kode": "5.2.2.02.",
    "uraian": "Belanja Jasa Honorarium Pembantu Tugas Umum Desa/Operator",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.2.03",
    "kode": "5.2.2.03.",
    "uraian": "Belanja Jasa Honorarium/Insentif Pelayanan Desa",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.2.04",
    "kode": "5.2.2.04.",
    "uraian": "Belanja Jasa Honorarium Tenaga Ahli/Profesi/Konsultan/Narasumber",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.2.05",
    "kode": "5.2.2.05.",
    "uraian": "Belanja Jasa Honorarium Petugas",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.2.06",
    "kode": "5.2.2.06.",
    "uraian": "Belanja Jasa Upah Tenaga Kerja (Padat Karya Tunai Desa)",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.2.07",
    "kode": "5.2.2.07.",
    "uraian": "Belanja Jasa Honorarium Staf Administrasi BPD",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.2.08",
    "kode": "5.2.2.08.",
    "uraian": "Belanja Jasa Uang Saku Pelatihan/Seminar/Bimbingan Teknis",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.2.90",
    "kode": "5.2.2.90.",
    "uraian": "Belanja Jasa Honorarium Lainnya (Lain-lain)",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.2.99",
    "kode": "5.2.2.99.",
    "uraian": "Belanja Jasa Honorarium Lainnya",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.3",
    "kode": "5.2.3.",
    "uraian": "Belanja Perjalanan Dinas",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.2.3.01",
    "kode": "5.2.3.01.",
    "uraian": "Belanja Perjalanan Dinas Dalam Kabupaten/Kota",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.3.02",
    "kode": "5.2.3.02.",
    "uraian": "Belanja Perjalanan Dinas Luar Kabupaten/Kota",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.3.03",
    "kode": "5.2.3.03.",
    "uraian": "Belanja Kursus Pelatihan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.3.99",
    "kode": "5.2.3.99.",
    "uraian": "Belanja Perjalanan Dinas Lainnya",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.4",
    "kode": "5.2.4.",
    "uraian": "Belanja Jasa Sewa",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.2.4.01",
    "kode": "5.2.4.01.",
    "uraian": "Belanja Jasa Sewa Bangunan/Gedung/Ruang",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.4.02",
    "kode": "5.2.4.02.",
    "uraian": "Belanja Jasa Sewa Peralatan/Perlengkapan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.4.03",
    "kode": "5.2.4.03.",
    "uraian": "Belanja Jasa Sewa Sarana Mobilitas",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.4.04",
    "kode": "5.2.4.04.",
    "uraian": "Belanja Jasa Sewa Mesin / Alat Berat",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.5",
    "kode": "5.2.5.",
    "uraian": "Belanja Operasional Perkantoran",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.2.5.01",
    "kode": "5.2.5.01.",
    "uraian": "Belanja Jasa Langganan Listrik",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.5.02",
    "kode": "5.2.5.02.",
    "uraian": "Belanja Jasa Langganan Air Bersih / PDAM",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.5.03",
    "kode": "5.2.5.03.",
    "uraian": "Belanja Jasa Langganan Majalah/Surat Kabar",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.5.04",
    "kode": "5.2.5.04.",
    "uraian": "Belanja Jasa Langganan Telepon",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.5.05",
    "kode": "5.2.5.05.",
    "uraian": "Belanja Jasa Langganan Internet",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.5.06",
    "kode": "5.2.5.06.",
    "uraian": "Belanja Jasa Pengiriman Surat / Ekspedisi",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.5.07",
    "kode": "5.2.5.07.",
    "uraian": "Belanja Jasa Perpanjangan Izin / Pajak Kendaraan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.5.08",
    "kode": "5.2.5.08.",
    "uraian": "Belanja Insentif/Operasional RT/RW",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.5.99",
    "kode": "5.2.5.99.",
    "uraian": "Belanja Operasional Perkantoran lainnya",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.6",
    "kode": "5.2.6.",
    "uraian": "Belanja Pemeliharaan",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.2.6.01",
    "kode": "5.2.6.01.",
    "uraian": "Belanja Pemeliharaan Mesin dan Peralatan Berat",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.6.02",
    "kode": "5.2.6.02.",
    "uraian": "Belanja Pemeliharaan Kendaraan Bermotor",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.6.03",
    "kode": "5.2.6.03.",
    "uraian": "Belanja Pemeliharaan Peralatan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.6.04",
    "kode": "5.2.6.04.",
    "uraian": "Belanja Pemeliharaan Bangunan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.6.05",
    "kode": "5.2.6.05.",
    "uraian": "Belanja Pemeliharaan Jalan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.6.06",
    "kode": "5.2.6.06.",
    "uraian": "Belanja Pemeliharaan Jembatan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.6.07",
    "kode": "5.2.6.07.",
    "uraian": "Belanja Pemeliharaan Irigasi/Embung/Air Sungai/Drainase",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.6.08",
    "kode": "5.2.6.08.",
    "uraian": "Belanja Pemeliharaan Jaringan dan Instalasi (Listrik, telepon, internet, komunikasi dll)",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.7",
    "kode": "5.2.7.",
    "uraian": "Belanja Barang dan Jasa yang Diserahkan kepada Masyarakat",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.2.7.01",
    "kode": "5.2.7.01.",
    "uraian": "Belanja Bahan Perlengkapan untuk Diserahkan kepada Masyarakat",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.7.02",
    "kode": "5.2.7.02.",
    "uraian": "Belanja Bantuan Mesin/Peralatan untuk Diserahkan kepada Masyarakat",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.7.03",
    "kode": "5.2.7.03.",
    "uraian": "Belanja Bantuan Bangunan untuk Diserahkan kepada Masyarakat",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.7.04",
    "kode": "5.2.7.04.",
    "uraian": "Belanja Bantuan Bibit Tanaman/Hewan/Ikan untuk Diserahkan kepada Masyarakat",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.7.05",
    "kode": "5.2.7.05.",
    "uraian": "Belanja Beasiswa Berprestasi/Masyarakat Miskin",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.2.7.99",
    "kode": "5.2.7.99.",
    "uraian": "Belanja Barang dan Jasa yang Diserahkan kepada Masyarakat Lainnya",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3",
    "kode": "5.3.",
    "uraian": "Belanja Modal",
    "kategoriAkun": "5. BELANJA",
    "level": 2
  },
  {
    "id": "rek-5.3.1",
    "kode": "5.3.1.",
    "uraian": "Belanja Modal Pengadaan Tanah",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.3.1.01",
    "kode": "5.3.1.01.",
    "uraian": "Belanja Modal Pembebasan/Pembelian Tanah",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.1.02",
    "kode": "5.3.1.02.",
    "uraian": "Belanja Modal Pembayaran Honorarium Tim Tanah",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.1.03",
    "kode": "5.3.1.03.",
    "uraian": "Belanja Modal Pengukuran dan Pembuatan Sertifikat Tanah",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.1.04",
    "kode": "5.3.1.04.",
    "uraian": "Belanja Modal Pengurukan dan Pematangan Tanah",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.1.05",
    "kode": "5.3.1.05.",
    "uraian": "Belanja Modal Perjalanan Pengadaan Tanah",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.1.06",
    "kode": "5.3.1.06.",
    "uraian": "Belanja Modal Pembayaran Iuran Jaminan Ketenagakerjaan bagi Pekerja (Pengurukan Pematangan Tanah)",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.1.99",
    "kode": "5.3.1.99.",
    "uraian": "Belanja Modal Pengadaan Tanah Lainnya",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.2",
    "kode": "5.3.2.",
    "uraian": "Belanja Modal Pengadaan Peralatan, Mesin dan Alat Berat",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.3.2.01",
    "kode": "5.3.2.01.",
    "uraian": "Belanja Modal Pembayaran Honor Tim Pelaksana Kegiatan (PM)",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.2.02",
    "kode": "5.3.2.02.",
    "uraian": "Belanja Modal Peralatan Elektronik dan Alat Studio",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.2.03",
    "kode": "5.3.2.03.",
    "uraian": "Belanja Modal Peralatan Komputer",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.2.04",
    "kode": "5.3.2.04.",
    "uraian": "Belanja Modal Peralatan Mebelair dan Aksesoris Ruangan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.2.05",
    "kode": "5.3.2.05.",
    "uraian": "Belanja Modal Peralatan Dapur",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.2.06",
    "kode": "5.3.2.06.",
    "uraian": "Belanja Modal Peralatan Alat Ukur",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.2.07",
    "kode": "5.3.2.07.",
    "uraian": "Belanja Modal Peralatan Rambu-rambu/Patok Tanah",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.2.08",
    "kode": "5.3.2.08.",
    "uraian": "Belanja Modal Peralatan Khusus Kesehatan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.2.09",
    "kode": "5.3.2.09.",
    "uraian": "Belanja Modal Peralatan Khusus Pertanian/Peternakan/Perikanan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.2.10",
    "kode": "5.3.2.10.",
    "uraian": "Belanja Modal Mesin",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.2.11",
    "kode": "5.3.2.11.",
    "uraian": "Belanja Modal Pengadaan Alat-alat Berat",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.2.99",
    "kode": "5.3.2.99.",
    "uraian": "Belanja Modal Peralatan, Mesin dan Alat Berat Lainnya",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.3",
    "kode": "5.3.3.",
    "uraian": "Belanja Modal Kendaraan",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.3.3.01",
    "kode": "5.3.3.01.",
    "uraian": "Belanja Modal Honor Tim Pengadaan (Kendaraan)",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.3.02",
    "kode": "5.3.3.02.",
    "uraian": "Belanja Modal Kendaraan Darat Bermotor",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.3.03",
    "kode": "5.3.3.03.",
    "uraian": "Belanja Modal Kendaaran Darat Tidak Bermotor",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.3.04",
    "kode": "5.3.3.04.",
    "uraian": "Belanja Modal Kendaraan Air Bermotor",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.3.05",
    "kode": "5.3.3.05.",
    "uraian": "Belanja Modal Kendaraan Air Tidak Bermotor",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.3.99",
    "kode": "5.3.3.99.",
    "uraian": "Belanja Modal Kendaraan Lainnya",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.4",
    "kode": "5.3.4.",
    "uraian": "Belanja Modal Gedung, Bangunan dan Taman",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.3.4.01",
    "kode": "5.3.4.01.",
    "uraian": "Belanja Modal Gedung, Bangunan, Taman - Honor Pelaksana Kegiatan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.4.02",
    "kode": "5.3.4.02.",
    "uraian": "Belanja Modal Gedung, Bangunan, Taman - Upah Tenaga Kerja",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.4.03",
    "kode": "5.3.4.03.",
    "uraian": "Belanja Modal Gedung, Bangunan, Taman - Bahan Baku/Material",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.4.04",
    "kode": "5.3.4.04.",
    "uraian": "Belanja Modal Gedung, Bangunan, Taman - Sewa Peralatan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.4.05",
    "kode": "5.3.4.05.",
    "uraian": "Belanja Modal Gedung, Bangunan, Taman - Administrasi Kegiatan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.4.06",
    "kode": "5.3.4.06.",
    "uraian": "Belanja Modal Pembayaran Iuran Jaminan Ketenagakerjaan bagi Pekerja",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.5",
    "kode": "5.3.5.",
    "uraian": "Belanja Modal Jalan/Prasarana Jalan",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.3.5.01",
    "kode": "5.3.5.01.",
    "uraian": "Belanja Modal Jalan - Honor Tim Pelaksana Kegiatan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.5.02",
    "kode": "5.3.5.02.",
    "uraian": "Belanja Modal Jalan - Upah Tenaga Kerja",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.5.03",
    "kode": "5.3.5.03.",
    "uraian": "Belanja Modal Jalan - Bahan Baku/Material",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.5.04",
    "kode": "5.3.5.04.",
    "uraian": "Belanja Modal Jalan - Sewa Peralatan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.5.05",
    "kode": "5.3.5.05.",
    "uraian": "Belanja Modal Jalan - Administrasi Kegiatan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.5.06",
    "kode": "5.3.5.06.",
    "uraian": "Belanja Modal Pembayaran Iuran Jaminan Ketenagakerjaan bagi Pekerja",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.6",
    "kode": "5.3.6.",
    "uraian": "Belanja Modal Jembatan",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.3.6.01",
    "kode": "5.3.6.01.",
    "uraian": "Belanja Modal Jembatan - Honor Pelaksana Kegiatan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.6.02",
    "kode": "5.3.6.02.",
    "uraian": "Belanja Modal Jembatan - Upah Tenaga Kerja",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.6.03",
    "kode": "5.3.6.03.",
    "uraian": "Belanja Modal Jembatan - Bahan Baku/Material",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.6.04",
    "kode": "5.3.6.04.",
    "uraian": "Belanja Modal Jembatan - Sewa Peralatan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.6.05",
    "kode": "5.3.6.05.",
    "uraian": "Belanja Modal Jembatan - Administrasi Kegiatan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.6.06",
    "kode": "5.3.6.06.",
    "uraian": "Belanja Modal Pembayaran Iuran Jaminan Ketenagakerjaan bagi Pekerja",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.7",
    "kode": "5.3.7.",
    "uraian": "Belanja Modal Irigasi/Embung/Drainase/Air Limbah/Persampahan",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.3.7.01",
    "kode": "5.3.7.01.",
    "uraian": "Belanja Modal Irigasi/Embung/Drainase/dll - Honor Tim Pelaksana Kegiatan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.7.02",
    "kode": "5.3.7.02.",
    "uraian": "Belanja Modal Irigasi/Embung/Drainase/dll - Upah Tenaga Kerja",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.7.03",
    "kode": "5.3.7.03.",
    "uraian": "Belanja Modal Irigasi/Embung/Drainase/dll - Bahan Baku/Material",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.7.04",
    "kode": "5.3.7.04.",
    "uraian": "Belanja Modal Irigasi/Embung/Drainase/dll - Sewa Peralatan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.7.05",
    "kode": "5.3.7.05.",
    "uraian": "Belanja Modal Irigasi/Embung/Drainase/dll - Administrasi Kegiatan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.7.06",
    "kode": "5.3.7.06.",
    "uraian": "Belanja Modal Pembayaran Iuran Jaminan Ketenagakerjaan bagi Pekerja",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.8",
    "kode": "5.3.8.",
    "uraian": "Belanja Modal Jaringan/Instalasi",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.3.8.01",
    "kode": "5.3.8.01.",
    "uraian": "Belanja Modal Jaringan/Instalasi - Honor Tim Pelaksana Kegiatan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.8.02",
    "kode": "5.3.8.02.",
    "uraian": "Belanja Modal Jaringan/Instalasi - Upah Tenaga Kerja",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.8.03",
    "kode": "5.3.8.03.",
    "uraian": "Belanja Modal Jaringan/Instalasi - Bahan Baku/Material",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.8.04",
    "kode": "5.3.8.04.",
    "uraian": "Belanja Modal Jaringan/Instalasi - Sewa Peralatan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.8.05",
    "kode": "5.3.8.05.",
    "uraian": "Belanja Modal Jaringan/Instalasi - Administrasi Kegiatan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.8.06",
    "kode": "5.3.8.06.",
    "uraian": "Belanja Modal Pembayaran Iuran Jaminan Ketenagakerjaan bagi Pekerja",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.9",
    "kode": "5.3.9.",
    "uraian": "Belanja Modal Lainnya",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.3.9.01",
    "kode": "5.3.9.01.",
    "uraian": "Belanja Khusus Pendidikan dan Perpustakaan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.9.02",
    "kode": "5.3.9.02.",
    "uraian": "Belanja Khusus Olahraga",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.9.03",
    "kode": "5.3.9.03.",
    "uraian": "Belanja Modal Khusus Kesenian/Kebudayaan/Keagamaan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.9.04",
    "kode": "5.3.9.04.",
    "uraian": "Belanja Modal Tumbuhan/Tanaman",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.9.05",
    "kode": "5.3.9.05.",
    "uraian": "Belanja Modal Hewan",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.3.9.99",
    "kode": "5.3.9.99.",
    "uraian": "Belanja Modal Lainnya",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.4",
    "kode": "5.4.",
    "uraian": "Belanja Tidak Terduga",
    "kategoriAkun": "5. BELANJA",
    "level": 2
  },
  {
    "id": "rek-5.4.1",
    "kode": "5.4.1.",
    "uraian": "Belanja Tidak Terduga",
    "kategoriAkun": "5. BELANJA",
    "level": 3
  },
  {
    "id": "rek-5.4.1.01",
    "kode": "5.4.1.01.",
    "uraian": "Belanja Tidak Terduga",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-5.4.1.99",
    "kode": "5.4.1.99.",
    "uraian": "Belanja Tidak Terduga Lainnya",
    "kategoriAkun": "5. BELANJA",
    "level": 4
  },
  {
    "id": "rek-6",
    "kode": "6.",
    "uraian": "PEMBIAYAAN",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 1
  },
  {
    "id": "rek-6.1",
    "kode": "6.1.",
    "uraian": "Penerimaan Pembiayaan",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 2
  },
  {
    "id": "rek-6.1.1",
    "kode": "6.1.1.",
    "uraian": "SILPA Tahun Sebelumnya",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 3
  },
  {
    "id": "rek-6.1.1.01",
    "kode": "6.1.1.01.",
    "uraian": "SILPA Tahun Sebelumnya",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 4
  },
  {
    "id": "rek-6.1.2",
    "kode": "6.1.2.",
    "uraian": "Pencairan Dana Cadangan",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 3
  },
  {
    "id": "rek-6.1.2.01",
    "kode": "6.1.2.01.",
    "uraian": "Pencairan Dana Cadangan",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 4
  },
  {
    "id": "rek-6.1.3",
    "kode": "6.1.3.",
    "uraian": "Hasil Penjualan Kekayaan Desa yang Dipisahkan",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 3
  },
  {
    "id": "rek-6.1.3.01",
    "kode": "6.1.3.01.",
    "uraian": "Hasil Penjualan Kekayaan Desa Yang Dipisahkan",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 4
  },
  {
    "id": "rek-6.1.4",
    "kode": "6.1.4.",
    "uraian": "Penerimaan Kembali Penyertaan Modal",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 3
  },
  {
    "id": "rek-6.1.4.01",
    "kode": "6.1.4.01.",
    "uraian": "Penerimaan Kembali Penyertaan Modal",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 4
  },
  {
    "id": "rek-6.1.9",
    "kode": "6.1.9.",
    "uraian": "Penerimaan Pembiayaan Lainnya",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 3
  },
  {
    "id": "rek-6.1.9.99",
    "kode": "6.1.9.99.",
    "uraian": "Penerimaan Pembiayaan Lainnya",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 4
  },
  {
    "id": "rek-6.2",
    "kode": "6.2.",
    "uraian": "Pengeluaran Pembiayaan",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 2
  },
  {
    "id": "rek-6.2.1",
    "kode": "6.2.1.",
    "uraian": "Pembentukan Dana Cadangan",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 3
  },
  {
    "id": "rek-6.2.1.01",
    "kode": "6.2.1.01.",
    "uraian": "Pembentukan Dana Cadangan",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 4
  },
  {
    "id": "rek-6.2.2",
    "kode": "6.2.2.",
    "uraian": "Penyertaan Modal Desa",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 3
  },
  {
    "id": "rek-6.2.2.01",
    "kode": "6.2.2.01.",
    "uraian": "Penyertaan Modal Desa",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 4
  },
  {
    "id": "rek-6.2.3",
    "kode": "6.2.3.",
    "uraian": "Pengeluaran Pembiayaan Dana Transfer / Sumber Dana",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 3
  },
  {
    "id": "rek-6.2.3.01",
    "kode": "6.2.3.01.",
    "uraian": "Dana Desa",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 4
  },
  {
    "id": "rek-6.2.3.02",
    "kode": "6.2.3.02.",
    "uraian": "Bagian dari Hasil Pajak dan Retribusi Daerah Kabupaten/Kota",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 4
  },
  {
    "id": "rek-6.2.3.03",
    "kode": "6.2.3.03.",
    "uraian": "Alokasi Dana Desa",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 4
  },
  {
    "id": "rek-6.2.3.04",
    "kode": "6.2.3.04.",
    "uraian": "Bantuan Keuangan APBD Provinsi",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 4
  },
  {
    "id": "rek-6.2.3.05",
    "kode": "6.2.3.05.",
    "uraian": "Bantuan Keuangan APBD Kabupaten/Kota",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 4
  },
  {
    "id": "rek-6.2.9",
    "kode": "6.2.9.",
    "uraian": "Pengeluaran Pembiayaan Lainnya",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 3
  },
  {
    "id": "rek-6.2.9.99",
    "kode": "6.2.9.99.",
    "uraian": "Pengeluaran Pembiayaan Lainnya",
    "kategoriAkun": "6. PEMBIAYAAN",
    "level": 4
  },
  {
    "id": "rek-7",
    "kode": "7.",
    "uraian": "NON ANGGARAN",
    "kategoriAkun": "7. NON ANGGARAN",
    "level": 1
  },
  {
    "id": "rek-7.1",
    "kode": "7.1.",
    "uraian": "Perhitungan Fihak Ketiga (PFK)",
    "kategoriAkun": "7. NON ANGGARAN",
    "level": 2
  },
  {
    "id": "rek-7.1.1.01",
    "kode": "7.1.1.01.",
    "uraian": "Potongan Pajak PPN Pusat",
    "kategoriAkun": "7. NON ANGGARAN",
    "level": 4
  },
  {
    "id": "rek-7.1.1.02",
    "kode": "7.1.1.02.",
    "uraian": "Potongan Pajak PPh Pasal 21",
    "kategoriAkun": "7. NON ANGGARAN",
    "level": 4
  },
  {
    "id": "rek-7.1.1.03",
    "kode": "7.1.1.03.",
    "uraian": "Potongan Pajak PPh Pasal 22",
    "kategoriAkun": "7. NON ANGGARAN",
    "level": 4
  },
  {
    "id": "rek-7.1.1.04",
    "kode": "7.1.1.04.",
    "uraian": "Potongan Pajak PPh Pasal 23",
    "kategoriAkun": "7. NON ANGGARAN",
    "level": 4
  }
];

// Master Kode Bidang, Sub-Bidang & Kegiatan SiskeuDes (Permendagri 20/2018 & Kab. Bogor TA 2026)
export const INITIAL_KODE_KEGIATAN_LIST: KodeKegiatanItem[] = [
  {
    "id": "keg-01.01.01",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.01",
    "namaKegiatan": "Penyediaan Penghasilan Tetap dan Tunjangan Kepala Desa",
    "jenisBelanja": "5.1. Belanja Pegawai",
    "rincianItem": "5.1.1.01 Penghasilan Tetap Kepala Desa; 5.1.1.02 Tunjangan Kepala Desa; 5.1.1.99 Penerimaan Lain-lain Kepala Desa",
    "itemCodes": [
      "5.1.1.01.",
      "5.1.1.02.",
      "5.1.1.99."
    ]
  },
  {
    "id": "keg-01.01.02",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.02",
    "namaKegiatan": "Penyediaan Penghasilan Tetap dan Tunjangan Perangkat Desa",
    "jenisBelanja": "5.1. Belanja Pegawai",
    "rincianItem": "5.1.2.01 Siltap Perangkat; 5.1.2.02 Tunjangan Perangkat; 5.1.2.99 Penerimaan Lain-lain Perangkat (THR)",
    "itemCodes": [
      "5.1.2.01.",
      "5.1.2.02.",
      "5.1.2.99."
    ]
  },
  {
    "id": "keg-01.01.03",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.03",
    "namaKegiatan": "Penyediaan Jaminan Sosial bagi Kepala Desa dan Perangkat Desa",
    "jenisBelanja": "5.1. Belanja Pegawai",
    "rincianItem": "5.1.3.01 JKN Kepala Desa; 5.1.3.02 JKN Perangkat Desa; 5.1.3.03 JKK Kepala Desa; 5.1.3.04 JKK Perangkat Desa",
    "itemCodes": [
      "5.1.3.01.",
      "5.1.3.02.",
      "5.1.3.03.",
      "5.1.3.04."
    ]
  },
  {
    "id": "keg-01.01.04",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.04",
    "namaKegiatan": "Penyediaan Operasional Pemerintah Desa (ATK, Honor PKPKD dan PPKD dll)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.02 Listrik/Lampu; 5.2.1.05 Cetak/Almanak; 5.2.1.06 Makan Minum; 5.2.1.09 Pakaian Dinas; 5.2.2.02 Kebersihan/Driver/Operator; 5.2.2.03 Honor Staf; 5.2.2.05 Petugas Puskesos; 5.2.5.01 Listrik; 5.2.5.05 Internet; 5.2.5.07 Pajak Kendaraan",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.02.",
      "5.2.1.05.",
      "5.2.1.06.",
      "5.2.1.09.",
      "5.2.2.02.",
      "5.2.2.03.",
      "5.2.2.05.",
      "5.2.5.01.",
      "5.2.5.03.",
      "5.2.5.05.",
      "5.2.5.07.",
      "5.2.5.99.",
      "5.2.6.01.",
      "5.2.6.02."
    ]
  },
  {
    "id": "keg-01.01.05",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.05",
    "namaKegiatan": "Penyediaan Tunjangan BPD",
    "jenisBelanja": "5.1. Belanja Pegawai",
    "rincianItem": "5.1.4.01 Tunjangan Kedudukan BPD; 5.1.4.02 Tunjangan Kinerja BPD (Banprov/BHP/Lainnya)",
    "itemCodes": [
      "5.1.4.01.",
      "5.1.4.02."
    ]
  },
  {
    "id": "keg-01.01.06",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.06",
    "namaKegiatan": "Penyediaan Operasional BPD (rapat, ATK, Makan Minum, Pakaian Seragam, Listrik dll)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Makan Minum Rapat; 5.2.2.07 Honor Staf Administrasi / Operasional BPD",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.1.09.",
      "5.2.2.07."
    ]
  },
  {
    "id": "keg-01.01.07",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.07",
    "namaKegiatan": "Penyediaan Insentif/Operasional RT/RW",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.5.08 Belanja Insentif/Operasional RT/RW",
    "itemCodes": [
      "5.2.5.08."
    ]
  },
  {
    "id": "keg-01.01.08",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.08",
    "namaKegiatan": "Penyediaan Operasional Pemerintah Desa yang bersumber dari Dana Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.06 Konsumsi; 5.2.3.01-02 Perjalanan Dinas; 5.2.5.99 Operasional Pemdes Dana Desa (3%)",
    "itemCodes": [
      "5.2.1.06.",
      "5.2.3.01.",
      "5.2.3.02.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-01.01.09",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.09",
    "namaKegiatan": "Penyediaan Jaminan Sosial bagi BPD",
    "jenisBelanja": "5.1. Belanja Pegawai",
    "rincianItem": "5.1.3.04 Jaminan Ketenagakerjaan BPD (Iuran BPJS Ketenagakerjaan Anggota BPD)",
    "itemCodes": [
      "5.1.3.04."
    ]
  },
  {
    "id": "keg-01.01.90",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.90",
    "namaKegiatan": "Tunjangan Penghasilan Aparatur Pemerintah Desa (Banprov)",
    "jenisBelanja": "5.1. Belanja Pegawai",
    "rincianItem": "5.1.1.90 TPAPD Kepala Desa (Banprov); 5.1.2.90 TPAPD Perangkat Desa (Banprov); 5.1.4.02 Tunjangan Kinerja BPD (Banprov)",
    "itemCodes": [
      "5.1.1.90.",
      "5.1.2.90.",
      "5.1.4.02."
    ]
  },
  {
    "id": "keg-01.01.99",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.99",
    "namaKegiatan": "Lain-lain Sub Bidang Siltap dan Operasional Pemerintahan Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-01.02.01",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.02",
    "namaSubBidang": "Sub Bidang Penyediaan Sarana Prasarana Pemerintahan Desa",
    "kodeKegiatan": "01.02.01",
    "namaKegiatan": "Penyediaan Sarana (Aset Tetap) Perkantoran/Pemerintahan",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.2.02 Elektronik/Studio; 5.3.2.03 Komputer/Laptop/Printer; 5.3.2.04 Mebelair; 5.3.3.02 Kendaraan; 5.3.9.99 Belanja Modal Lainnya",
    "itemCodes": [
      "5.3.2.02.",
      "5.3.2.03.",
      "5.3.2.04.",
      "5.3.3.02.",
      "5.3.9.99."
    ]
  },
  {
    "id": "keg-01.02.02",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.02",
    "namaSubBidang": "Sub Bidang Penyediaan Sarana Prasarana Pemerintahan Desa",
    "kodeKegiatan": "01.02.02",
    "namaKegiatan": "Pemeliharaan Gedung/Prasarana Kantor Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01 Mesin/Peralatan; 5.2.6.02 Kendaraan Bermotor; 5.2.6.03 Peralatan/Sound System; 5.2.6.04 Gedung Kantor",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04."
    ]
  },
  {
    "id": "keg-01.02.03",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.02",
    "namaSubBidang": "Sub Bidang Penyediaan Sarana Prasarana Pemerintahan Desa",
    "kodeKegiatan": "01.02.03",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Gedung/Prasarana Kantor Desa **)",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.4.01-06 Belanja Modal Gedung, Bangunan dan Taman",
    "itemCodes": [
      "5.3.4.01.",
      "5.3.4.02.",
      "5.3.4.03.",
      "5.3.4.04.",
      "5.3.4.05.",
      "5.3.4.06."
    ]
  },
  {
    "id": "keg-01.02.99",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.02",
    "namaSubBidang": "Sub Bidang Penyediaan Sarana Prasarana Pemerintahan Desa",
    "kodeKegiatan": "01.02.99",
    "namaKegiatan": "Lain-lain Sub Bidang Sarana Prasarana Pemerintahan Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-01.03.01",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.03",
    "namaSubBidang": "Sub Bidang Pengelolaan Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
    "kodeKegiatan": "01.03.01",
    "namaKegiatan": "Pelayanan Administrasi Umum dan Kependudukan",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-01.03.02",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.03",
    "namaSubBidang": "Sub Bidang Pengelolaan Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
    "kodeKegiatan": "01.03.02",
    "namaKegiatan": "Penyusunan, Pendataan, dan Pemutakhiran Profil Desa **)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.05 Cetak/Penggandaan; 5.2.1.06 Konsumsi Rapat",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.05.",
      "5.2.1.06.",
      "5.2.2.01."
    ]
  },
  {
    "id": "keg-01.03.03",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.03",
    "namaSubBidang": "Sub Bidang Pengelolaan Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
    "kodeKegiatan": "01.03.03",
    "namaKegiatan": "Pengelolaan Administrasi dan Kearsipan Pemerintahan Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-01.03.04",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.03",
    "namaSubBidang": "Sub Bidang Pengelolaan Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
    "kodeKegiatan": "01.03.04",
    "namaKegiatan": "Penyuluhan dan Penyadaran Masyarakat tentang Kependudukan dan Capil",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku; 5.2.3.03 Kursus Pelatihan; 5.2.1.06 Konsumsi",
    "itemCodes": [
      "5.2.2.04.",
      "5.2.2.08.",
      "5.2.3.03.",
      "5.2.1.06."
    ]
  },
  {
    "id": "keg-01.03.05",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.03",
    "namaSubBidang": "Sub Bidang Pengelolaan Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
    "kodeKegiatan": "01.03.05",
    "namaKegiatan": "Pemetaan dan Analisis Kemiskinan Desa secara Partisipatif",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-01.03.99",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.03",
    "namaSubBidang": "Sub Bidang Pengelolaan Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
    "kodeKegiatan": "01.03.99",
    "namaKegiatan": "Lain-lain Sub Bidang Administrasi Kependudukan, Capil, Statistik dan Kearsipan",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-01.04.01",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.01",
    "namaKegiatan": "Penyelenggaraan Musyawarah Perencanaan Desa/Pembahasan APBDes (Reguler)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.05 Cetak/Penggandaan; 5.2.1.06 Konsumsi Rapat",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.05.",
      "5.2.1.06.",
      "5.2.2.01."
    ]
  },
  {
    "id": "keg-01.04.02",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.02",
    "namaKegiatan": "Penyelenggaraan Musyawarah Desa Lainnya (Musdus, Rembug desa Non Reguler)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.05 Cetak/Penggandaan; 5.2.1.06 Konsumsi Rapat",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.05.",
      "5.2.1.06.",
      "5.2.2.01."
    ]
  },
  {
    "id": "keg-01.04.03",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.03",
    "namaKegiatan": "Penyusunan Dokumen Perencanaan Desa (RPJMDesa/RKPDesa dll)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.05 Cetak/Penggandaan; 5.2.1.06 Konsumsi Rapat",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.05.",
      "5.2.1.06.",
      "5.2.2.01."
    ]
  },
  {
    "id": "keg-01.04.04",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.04",
    "namaKegiatan": "Penyusunan Dokumen Keuangan Desa (APBDes, APBDes Perubahan, LPJ dll)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.05 Cetak/Penggandaan; 5.2.1.06 Konsumsi Rapat",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.05.",
      "5.2.1.06.",
      "5.2.2.01."
    ]
  },
  {
    "id": "keg-01.04.05",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.05",
    "namaKegiatan": "Pengelolaan Administrasi/ Inventarisasi/Penilaian Aset Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-01.04.06",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.06",
    "namaKegiatan": "Penyusunan Kebijakan Desa (Perdes/Perkades selain Perencanaan/Keuangan)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.05 Cetak/Penggandaan; 5.2.1.06 Konsumsi Rapat",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.05.",
      "5.2.1.06.",
      "5.2.2.01."
    ]
  },
  {
    "id": "keg-01.04.07",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.07",
    "namaKegiatan": "Penyusunan Laporan Kepala Desa, LPPDesa dan Informasi Kepada Masyarakat",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.05 Cetak/Penggandaan; 5.2.1.06 Konsumsi Rapat",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.05.",
      "5.2.1.06.",
      "5.2.2.01."
    ]
  },
  {
    "id": "keg-01.04.08",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.08",
    "namaKegiatan": "Pengembangan Sistem Informasi Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-01.04.09",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.09",
    "namaKegiatan": "Koordinasi/Kerjasama Penyelenggaraan Pemerintahan & Pembangunan Desa",
    "jenisBelanja": "5.3. Belanja Modal / 5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.3.4.02-05 Gedung/Bangunan; 5.2.1.07 Material; 5.2.2.06 Upah Tenaga",
    "itemCodes": [
      "5.3.4.02.",
      "5.3.4.03.",
      "5.3.4.04.",
      "5.3.4.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-01.04.10",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.10",
    "namaKegiatan": "Dukungan Pelaksanaan & Sosialisasi Pilkades, Penyaringan dan Penjaringan Perangkat Desa, dan Pemilihan BPD (yang menjadi wewenang Desa)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku; 5.2.3.03 Kursus Pelatihan; 5.2.1.06 Konsumsi",
    "itemCodes": [
      "5.2.2.04.",
      "5.2.2.08.",
      "5.2.3.03.",
      "5.2.1.06."
    ]
  },
  {
    "id": "keg-01.04.11",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.11",
    "namaKegiatan": "Penyelenggaraan Lomba antar Kewilayahan & Pengiriman Kontingen dalam Mengikuti Lomba Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-01.04.12",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.12",
    "namaKegiatan": "Dukungan Biaya Operasional dan Biaya Lainnya untuk Desa Persiapan",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-01.04.99",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.99",
    "namaKegiatan": "Lain-lain Sub Bidang Tata Praja Pemerintahan, Perencanaan, Keuangan & Pelaporan",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.05 Cetak/Penggandaan; 5.2.1.06 Konsumsi Rapat",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.05.",
      "5.2.1.06.",
      "5.2.2.01."
    ]
  },
  {
    "id": "keg-01.05.01",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.05",
    "namaSubBidang": "Sub Bidang Pertanahan",
    "kodeKegiatan": "01.05.01",
    "namaKegiatan": "Sertifikasi Tanah Kas Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-01.05.02",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.05",
    "namaSubBidang": "Sub Bidang Pertanahan",
    "kodeKegiatan": "01.05.02",
    "namaKegiatan": "Administrasi Pertanahan (Pendaftaran Tanah dan Pemberian Registrasi Agenda Pertanahan)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa / 5.3. Belanja Modal",
    "rincianItem": "5.3.1.03 Pengukuran & Pembuatan Sertifikat Tanah Kas Desa; 5.2.2.05 Honor Petugas",
    "itemCodes": [
      "5.3.1.03.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-01.05.03",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.05",
    "namaSubBidang": "Sub Bidang Pertanahan",
    "kodeKegiatan": "01.05.03",
    "namaKegiatan": "Fasilitasi Sertifikasi Tanah untuk Masyarakat Miskin",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-01.05.04",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.05",
    "namaSubBidang": "Sub Bidang Pertanahan",
    "kodeKegiatan": "01.05.04",
    "namaKegiatan": "Kegiatan Mediasi Konflik Pertanahan",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-01.05.05",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.05",
    "namaSubBidang": "Sub Bidang Pertanahan",
    "kodeKegiatan": "01.05.05",
    "namaKegiatan": "Kegiatan Penyuluhan Pertanahan",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku; 5.2.3.03 Kursus Pelatihan; 5.2.1.06 Konsumsi",
    "itemCodes": [
      "5.2.2.04.",
      "5.2.2.08.",
      "5.2.3.03.",
      "5.2.1.06."
    ]
  },
  {
    "id": "keg-01.05.06",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.05",
    "namaSubBidang": "Sub Bidang Pertanahan",
    "kodeKegiatan": "01.05.06",
    "namaKegiatan": "Adminstrasi Pajak Bumi dan Bangunan (PBB)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.05 Honor Petugas Pendataan Pajak; 5.2.5.07 Perpanjangan Izin/PBB; 5.2.5.99 Operasional PBB",
    "itemCodes": [
      "5.2.2.05.",
      "5.2.5.07.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-01.05.07",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.05",
    "namaSubBidang": "Sub Bidang Pertanahan",
    "kodeKegiatan": "01.05.07",
    "namaKegiatan": "Penentuan/Penegasan Batas/patok Tanah Kas Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-01.05.08",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.05",
    "namaSubBidang": "Sub Bidang Pertanahan",
    "kodeKegiatan": "01.05.08",
    "namaKegiatan": "Penyediaan Tanah Kas Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-01.05.99",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.05",
    "namaSubBidang": "Sub Bidang Pertanahan",
    "kodeKegiatan": "01.05.99",
    "namaKegiatan": "Lain-lain Sub Bidang Pertanahan",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.01.01",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.01",
    "namaKegiatan": "Penyelenggaraan PAUD/TK/TPA/TKA/TPQ/Madrasah Non-Formal Milik Desa (Honor, Pakaian dll)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.05 Honorarium Guru PAUD/MDTA; 5.2.1.01 ATK; 5.2.1.09 Seragam",
    "itemCodes": [
      "5.2.2.05.",
      "5.2.1.01.",
      "5.2.1.09."
    ]
  },
  {
    "id": "keg-02.01.02",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.02",
    "namaKegiatan": "Dukungan Penyelenggaraan PAUD (APE, Sarana PAUD dst)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.01.03",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.03",
    "namaKegiatan": "Penyuluhan dan Pelatihan Pendidikan Bagi Masyarakat",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku; 5.2.3.03 Kursus Pelatihan; 5.2.1.06 Konsumsi",
    "itemCodes": [
      "5.2.2.04.",
      "5.2.2.08.",
      "5.2.3.03.",
      "5.2.1.06."
    ]
  },
  {
    "id": "keg-02.01.04",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.04",
    "namaKegiatan": "Pemeliharaan Sarana Prasarana Perpustakaan/Taman Bacaan/Sanggar Belajar Milik Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.01.05",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.05",
    "namaKegiatan": "Pemeliharaan Sarana Prasarana PAUD/TK/TPA/TKA/TPQ/Madrasah Non-formal Milik Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.01.06",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.06",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/Prasarana/Alat Peraga",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.2.02 Elektronik; 5.3.2.03 Komputer; 5.3.2.08 Kesehatan; 5.3.2.09 Pertanian; 5.3.9.99 Modal Lainnya",
    "itemCodes": [
      "5.3.2.02.",
      "5.3.2.03.",
      "5.3.2.08.",
      "5.3.2.09.",
      "5.3.9.99."
    ]
  },
  {
    "id": "keg-02.01.07",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.07",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sarana/Prasarana Perpustakaan/Taman",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.2.02 Elektronik; 5.3.2.03 Komputer; 5.3.2.08 Kesehatan; 5.3.2.09 Pertanian; 5.3.9.99 Modal Lainnya",
    "itemCodes": [
      "5.3.2.02.",
      "5.3.2.03.",
      "5.3.2.08.",
      "5.3.2.09.",
      "5.3.9.99."
    ]
  },
  {
    "id": "keg-02.01.08",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.08",
    "namaKegiatan": "Pengelolaan Perpustakaan Milik Desa (Pengadaan Buku, Honor, Taman Baca)",
    "jenisBelanja": "5.3. Belanja Modal / 5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.3.4.02-05 Gedung/Bangunan; 5.2.1.07 Material; 5.2.2.06 Upah Tenaga",
    "itemCodes": [
      "5.3.4.02.",
      "5.3.4.03.",
      "5.3.4.04.",
      "5.3.4.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.01.09",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.09",
    "namaKegiatan": "Pengembangan dan Pembinaan Sanggar Seni dan Belajar",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.01.10",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.10",
    "namaKegiatan": "Dukungan Pendidikan bagi Siswa Miskin/Berprestasi",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.7.05 Bantuan Beasiswa / 1 Sarjana 1 Desa; 5.2.2.08 Uang Saku Pelatihan",
    "itemCodes": [
      "5.2.7.05.",
      "5.2.2.08.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.01.99",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.99",
    "namaKegiatan": "Lain-lain Kegiatan Sub Bidang Pendidikan",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.02.01",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.01",
    "namaKegiatan": "Penyelenggaraan Pos Kesehatan Desa/Polindes Milik Desa (obat, Insentif, KB, dsb)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa / 5.3. Belanja Modal",
    "rincianItem": "5.2.2.05 Insentif/Honor Petugas; 5.3.2.08 Peralatan Khusus Kesehatan (Tensi, Timbangan, Alat Bides)",
    "itemCodes": [
      "5.2.2.05.",
      "5.3.2.08.",
      "5.2.1.10."
    ]
  },
  {
    "id": "keg-02.02.02",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.02",
    "namaKegiatan": "Penyelenggaraan Posyandu (Makanan Tambahan, Kelas Bumil, Lansia, Insentif)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa / 5.3. Belanja Modal",
    "rincianItem": "5.2.1.06 PMT Balita/Bumil/Lansia; 5.2.2.05 Insentif Kader Posyandu & KPM; 5.3.2.08 Alat Kesehatan Posyandu",
    "itemCodes": [
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.1.01.",
      "5.3.2.08."
    ]
  },
  {
    "id": "keg-02.02.03",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.03",
    "namaKegiatan": "Penyuluhan dan Pelatihan Bidang Kesehatan (Untuk Masyarakat, Tenaga dan Kader Kesehatan dll)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa / 5.1. Belanja Pegawai",
    "rincianItem": "5.1.3.04 JKK Tenaga Rentan; 5.2.1.06 Konsumsi; 5.2.1.10 Obat/Medis; 5.2.2.05 Petugas; 5.2.7.03 Desa Siaga/Kesehatan",
    "itemCodes": [
      "5.1.3.04.",
      "5.2.1.06.",
      "5.2.1.10.",
      "5.2.2.05."
    ]
  },
  {
    "id": "keg-02.02.04",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.04",
    "namaKegiatan": "Penyelenggaraan Desa Siaga Kesehatan",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.02.05",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.05",
    "namaKegiatan": "Pembinaan Palang Merah Remaja (PMR) Tingkat Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.02.06",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.06",
    "namaKegiatan": "Pengasuhan Bersama atau Bina Keluarga Balita (BKB)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.02.07",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.07",
    "namaKegiatan": "Pembinaan dan Pengawasan Upaya Kesehatan Tradisional",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.02.08",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.08",
    "namaKegiatan": "Pemeliharaan Sarana Prasarana Posyandu/Polindes/PKD",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.02.09",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.09",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/PrasaranaPosyandu/Polindes/PKD **",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.4.02-05 Pembangunan/Rehabilitasi Polindes/Posyandu",
    "itemCodes": [
      "5.3.4.02.",
      "5.3.4.03.",
      "5.3.4.04.",
      "5.3.4.05."
    ]
  },
  {
    "id": "keg-02.02.99",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.99",
    "namaKegiatan": "Lain-lain Kegiatan Sub Bidang Kesehatan",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.03.01",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.01",
    "namaKegiatan": "Pemeliharaan Jalan Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.03.02",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.02",
    "namaKegiatan": "Pemeliharaan Jalan Lingkungan Pemukiman/Gang",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.03.03",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.03",
    "namaKegiatan": "Pemeliharaan Jalan Usaha Tani",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.03.04",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.04",
    "namaKegiatan": "Pemeliharaan Jembatan Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.03.05",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.05",
    "namaKegiatan": "Pemeliharaan Prasarana Jalan Desa (Gorong-gorong/Selokan/Parit/Drainase dll)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.03.06",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.06",
    "namaKegiatan": "Pemeliharaan Gedung/Prasarana Balai Desa/Balai Kemasyarakatan",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.03.07",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.07",
    "namaKegiatan": "Pemeliharaan Pemakaman /Situs Bersejarah/Petilasan Milik Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.03.08",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.08",
    "namaKegiatan": "Pemeliharaan Embung Milik Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.03.09",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.09",
    "namaKegiatan": "Pemeliharaan Monumen/Gapura/Batas Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.03.10",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.10",
    "namaKegiatan": "Pembangunan/Rehabilitas/Peningkatan/Pengerasan Jalan Desa **)",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.5.01-06 Belanja Modal Jalan Desa (Honor TPK, Upah, Material, Sewa Alat, Administrasi)",
    "itemCodes": [
      "5.3.5.01.",
      "5.3.5.02.",
      "5.3.5.03.",
      "5.3.5.04.",
      "5.3.5.05."
    ]
  },
  {
    "id": "keg-02.03.11",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.11",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengerasan Jalan Lingkungan Permukiman **)",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.5.01-06 Belanja Modal Jalan Lingkungan/Gang (Jaling, TPT)",
    "itemCodes": [
      "5.3.5.01.",
      "5.3.5.02.",
      "5.3.5.03.",
      "5.3.5.04.",
      "5.3.5.05."
    ]
  },
  {
    "id": "keg-02.03.12",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.12",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengerasan Jalan Usaha Tani **)",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.5.01-05 Belanja Modal Jalan / Infrastruktur",
    "itemCodes": [
      "5.3.5.01.",
      "5.3.5.02.",
      "5.3.5.03.",
      "5.3.5.04.",
      "5.3.5.05."
    ]
  },
  {
    "id": "keg-02.03.13",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.13",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengerasan Jembatan Milik Desa **)",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.6.01-06 Belanja Modal Jembatan Milik Desa",
    "itemCodes": [
      "5.3.6.01.",
      "5.3.6.02.",
      "5.3.6.03.",
      "5.3.6.04.",
      "5.3.6.05."
    ]
  },
  {
    "id": "keg-02.03.14",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.14",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Prasarana Jalan Desa (Gorong, selokan dll)",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.7.01-06 Belanja Modal Gorong-gorong, Drainase, Irigasi & TPT",
    "itemCodes": [
      "5.3.7.01.",
      "5.3.7.02.",
      "5.3.7.03.",
      "5.3.7.04.",
      "5.3.7.05."
    ]
  },
  {
    "id": "keg-02.03.15",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.15",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Balai Desa/Balai Kemasyarakatan **)",
    "jenisBelanja": "5.3. Belanja Modal / 5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.3.4.02-05 Gedung/Bangunan; 5.2.1.07 Material; 5.2.2.06 Upah Tenaga",
    "itemCodes": [
      "5.3.4.02.",
      "5.3.4.03.",
      "5.3.4.04.",
      "5.3.4.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.03.16",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.16",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Pemakaman Milik Desa/Situs Bersejarah",
    "jenisBelanja": "5.3. Belanja Modal / 5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.3.4.02-05 Gedung/Bangunan; 5.2.1.07 Material; 5.2.2.06 Upah Tenaga",
    "itemCodes": [
      "5.3.4.02.",
      "5.3.4.03.",
      "5.3.4.04.",
      "5.3.4.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.03.17",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.17",
    "namaKegiatan": "Pembuatan/Pemutakhiran Peta Wilayah dan Sosial Desa **)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.03.18",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.18",
    "namaKegiatan": "Penyusunan Dokumen Perencanaan Tata Ruang Desa",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.7.01-06 Belanja Modal Irigasi / Embung / DPT",
    "itemCodes": [
      "5.3.7.01.",
      "5.3.7.02.",
      "5.3.7.03.",
      "5.3.7.04.",
      "5.3.7.05."
    ]
  },
  {
    "id": "keg-02.03.19",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.19",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Embung Desa **)",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.7.01-05 Belanja Modal Irigasi/Drainase/TPT",
    "itemCodes": [
      "5.3.7.01.",
      "5.3.7.02.",
      "5.3.7.03.",
      "5.3.7.04.",
      "5.3.7.05."
    ]
  },
  {
    "id": "keg-02.03.20",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.20",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Monumen/Gapura/Batas Desa **)",
    "jenisBelanja": "5.3. Belanja Modal / 5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.3.4.02-05 Gedung/Bangunan; 5.2.1.07 Material; 5.2.2.06 Upah Tenaga",
    "itemCodes": [
      "5.3.4.02.",
      "5.3.4.03.",
      "5.3.4.04.",
      "5.3.4.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.03.21",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.21",
    "namaKegiatan": "Pengurukan Tanah dalam rangka mendukung Koperasi Desa Merah Putih (KDMP)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.03.99",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.99",
    "namaKegiatan": "Lain-lain Kegiatan Sub Bidang Pekerjaan Umum dan Tata Ruang",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.04.01",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.01",
    "namaKegiatan": "Dukungan Pelaksanaan Program Pembangunan/Rehab Rumah Tidak Layak Huni GAKIN",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.7.03 Belanja Bantuan Bangunan untuk Diserahkan kepada Masyarakat (RTLH)",
    "itemCodes": [
      "5.2.7.03.",
      "5.2.1.07.",
      "5.2.2.06."
    ]
  },
  {
    "id": "keg-02.04.02",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.02",
    "namaKegiatan": "Pemeliharaan Sumur Resapan Milik Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.04.03",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.03",
    "namaKegiatan": "Pemeliharaan Sumber Air Bersih Milik Desa (Mata Air, Penampung Air, Sumur Bor dll)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.04.04",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.04",
    "namaKegiatan": "Pemeliharaan Sambungan Air Bersih ke Rumah Tangga (Pipanisasi dll)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.04.05",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.05",
    "namaKegiatan": "Pemeliharaan Sanitasi Pemukiman (Gorong-gorong, Selokan, Parit diluar Prasarana Jalan))",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.04.06",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.06",
    "namaKegiatan": "Pemeliharaan Fasilitas Jamban Umum/MCK Umum dll",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.04.07",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.07",
    "namaKegiatan": "Pemeliharaan Fasilitas Pengelolaan Sampah Desa (Penampungan,Bank Sampah, dll)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.04.08",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.08",
    "namaKegiatan": "Pemeliharaan Sistem Pembuangan Air Limbah (Drainase, Air limbah Rumah Tangga)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.04.09",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.09",
    "namaKegiatan": "Pemeliharaan Taman/Taman Bermain Anak Milik Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.04.10",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.10",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sumur Resapan **)",
    "jenisBelanja": "5.3. Belanja Modal / 5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.3.4.02-05 Gedung/Bangunan; 5.2.1.07 Material; 5.2.2.06 Upah Tenaga",
    "itemCodes": [
      "5.3.4.02.",
      "5.3.4.03.",
      "5.3.4.04.",
      "5.3.4.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.04.11",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.11",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sumber Air Bersih Milik Desa **)",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.8.01-05 Belanja Modal Jaringan/Instalasi",
    "itemCodes": [
      "5.3.8.01.",
      "5.3.8.02.",
      "5.3.8.03.",
      "5.3.8.04.",
      "5.3.8.05."
    ]
  },
  {
    "id": "keg-02.04.12",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.12",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sambungan Air Bersih ke Rumah Tangga **)",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.8.01-05 Belanja Modal Jaringan/Instalasi",
    "itemCodes": [
      "5.3.8.01.",
      "5.3.8.02.",
      "5.3.8.03.",
      "5.3.8.04.",
      "5.3.8.05."
    ]
  },
  {
    "id": "keg-02.04.13",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.13",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sanitasi Permukiman **)",
    "jenisBelanja": "5.3. Belanja Modal / 5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.3.4.02-05 Gedung/Bangunan; 5.2.1.07 Material; 5.2.2.06 Upah Tenaga",
    "itemCodes": [
      "5.3.4.02.",
      "5.3.4.03.",
      "5.3.4.04.",
      "5.3.4.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.04.14",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.14",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Fasilitas Jamban Umum/MCK umum, dll **)",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.8.01-06 Belanja Modal Jaringan/Instalasi PJU, Air Bersih & Sanitasi",
    "itemCodes": [
      "5.3.8.01.",
      "5.3.8.02.",
      "5.3.8.03.",
      "5.3.8.04.",
      "5.3.8.05."
    ]
  },
  {
    "id": "keg-02.04.15",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.15",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Fasilitas Pengelolaan Sampah **)",
    "jenisBelanja": "5.3. Belanja Modal / 5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.3.4.02-05 Gedung/Bangunan; 5.2.1.07 Material; 5.2.2.06 Upah Tenaga",
    "itemCodes": [
      "5.3.4.02.",
      "5.3.4.03.",
      "5.3.4.04.",
      "5.3.4.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.04.16",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.16",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sistem Pembuangan Air Limbah **)",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.7.01-06 Sistem Pembuangan Air Limbah & Drainase Permukiman",
    "itemCodes": [
      "5.3.7.01.",
      "5.3.7.02.",
      "5.3.7.03.",
      "5.3.7.04.",
      "5.3.7.05."
    ]
  },
  {
    "id": "keg-02.04.17",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.17",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Taman/Taman Bermain Anak Milik Desa **)",
    "jenisBelanja": "5.3. Belanja Modal / 5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.3.4.02-05 Gedung/Bangunan; 5.2.1.07 Material; 5.2.2.06 Upah Tenaga",
    "itemCodes": [
      "5.3.4.02.",
      "5.3.4.03.",
      "5.3.4.04.",
      "5.3.4.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.04.99",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.99",
    "namaKegiatan": "Lain-lain Kegiatan Sub Bidang Perumahan Rakyat dan Kawasan Pemukiman",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.05.01",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.05",
    "namaSubBidang": "Sub Bidang Kehutanan dan Lingkungan Hidup",
    "kodeKegiatan": "02.05.01",
    "namaKegiatan": "Pengelolaan Hutan Milik Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.02 Kebersihan; 5.2.2.05 Petugas Pengelolaan Sampah",
    "itemCodes": [
      "5.2.2.02.",
      "5.2.2.05.",
      "5.2.1.03.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.05.02",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.05",
    "namaSubBidang": "Sub Bidang Kehutanan dan Lingkungan Hidup",
    "kodeKegiatan": "02.05.02",
    "namaKegiatan": "Pengelolaan Lingkungan Hidup Milik Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.05.03",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.05",
    "namaSubBidang": "Sub Bidang Kehutanan dan Lingkungan Hidup",
    "kodeKegiatan": "02.05.03",
    "namaKegiatan": "Pelatihan/Sosialisasi/Penyuluhan/Penyadaran tentang LH danKehutanan **)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku; 5.2.3.03 Kursus Pelatihan; 5.2.1.06 Konsumsi",
    "itemCodes": [
      "5.2.2.04.",
      "5.2.2.08.",
      "5.2.3.03.",
      "5.2.1.06."
    ]
  },
  {
    "id": "keg-02.05.99",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.05",
    "namaSubBidang": "Sub Bidang Kehutanan dan Lingkungan Hidup",
    "kodeKegiatan": "02.05.99",
    "namaKegiatan": "Lain-lain Kegiatan Sub Bidang Kehutanan dan Lingkungan Hidup",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.06.01",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.06",
    "namaSubBidang": "Sub Bidang Perhubungan, Komunikasi dan Informatika",
    "kodeKegiatan": "02.06.01",
    "namaKegiatan": "Pembuatan Rambu-rambu di Jalan Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.06.02",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.06",
    "namaSubBidang": "Sub Bidang Perhubungan, Komunikasi dan Informatika",
    "kodeKegiatan": "02.06.02",
    "namaKegiatan": "Penyelenggaraan Informasi Publik Desa (Poster, Baliho Dll)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa / 5.3. Belanja Modal",
    "rincianItem": "5.2.5.05 Internet; 5.2.6.08 Pemeliharaan Jaringan; 5.3.2.03 Komputer/Data Digital",
    "itemCodes": [
      "5.2.5.05.",
      "5.2.6.08.",
      "5.3.2.03.",
      "5.2.2.02."
    ]
  },
  {
    "id": "keg-02.06.03",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.06",
    "namaSubBidang": "Sub Bidang Perhubungan, Komunikasi dan Informatika",
    "kodeKegiatan": "02.06.03",
    "namaKegiatan": "Pengelolaan dan Pembuatan Jaringan/Instalasi Komunikasi dan Informasi Lokal Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.06.04",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.06",
    "namaSubBidang": "Sub Bidang Perhubungan, Komunikasi dan Informatika",
    "kodeKegiatan": "02.06.04",
    "namaKegiatan": "Pemeliharaan Sarana dan Prasarana Transportasi Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.06.05",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.06",
    "namaSubBidang": "Sub Bidang Perhubungan, Komunikasi dan Informatika",
    "kodeKegiatan": "02.06.05",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana & Prasarana Transportasi Desa",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.2.02 Elektronik; 5.3.2.03 Komputer; 5.3.2.08 Kesehatan; 5.3.2.09 Pertanian; 5.3.9.99 Modal Lainnya",
    "itemCodes": [
      "5.3.2.02.",
      "5.3.2.03.",
      "5.3.2.08.",
      "5.3.2.09.",
      "5.3.9.99."
    ]
  },
  {
    "id": "keg-02.06.99",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.06",
    "namaSubBidang": "Sub Bidang Perhubungan, Komunikasi dan Informatika",
    "kodeKegiatan": "02.06.99",
    "namaKegiatan": "Lain-lain Kegiatan Sub Bidang Perhubungan, Komunikasi dan Informatika",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.07.01",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.07",
    "namaSubBidang": "Sub Bidang Energi dan Sumberdaya Mineral",
    "kodeKegiatan": "02.07.01",
    "namaKegiatan": "Pemeliharaan Sarana dan Prasarana Energi Alternatif Tingkat Desa",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.8.01-05 Jaringan Listrik Pedesaan / PJU Tenaga Surya",
    "itemCodes": [
      "5.3.8.01.",
      "5.3.8.02.",
      "5.3.8.03.",
      "5.3.8.04.",
      "5.3.8.05."
    ]
  },
  {
    "id": "keg-02.07.02",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.07",
    "namaSubBidang": "Sub Bidang Energi dan Sumberdaya Mineral",
    "kodeKegiatan": "02.07.02",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sarana & Prasarana Energi Alternatif Desa",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.8.01-05 Belanja Modal Jaringan/Instalasi",
    "itemCodes": [
      "5.3.8.01.",
      "5.3.8.02.",
      "5.3.8.03.",
      "5.3.8.04.",
      "5.3.8.05."
    ]
  },
  {
    "id": "keg-02.07.99",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.07",
    "namaSubBidang": "Sub Bidang Energi dan Sumberdaya Mineral",
    "kodeKegiatan": "02.07.99",
    "namaKegiatan": "lain-lain kegiatan sub bidang Energi dan Sumber Daya Mineral",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.08.01",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.08",
    "namaSubBidang": "Sub Bidang Pariwisata",
    "kodeKegiatan": "02.08.01",
    "namaKegiatan": "Pemeliharaan Sarana dan Prasarana Pariwisata Milik Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-02.08.02",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.08",
    "namaSubBidang": "Sub Bidang Pariwisata",
    "kodeKegiatan": "02.08.02",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sarana dan Prasarana Pariwisata Milik **)",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.2.02 Elektronik; 5.3.2.03 Komputer; 5.3.2.08 Kesehatan; 5.3.2.09 Pertanian; 5.3.9.99 Modal Lainnya",
    "itemCodes": [
      "5.3.2.02.",
      "5.3.2.03.",
      "5.3.2.08.",
      "5.3.2.09.",
      "5.3.9.99."
    ]
  },
  {
    "id": "keg-02.08.03",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.08",
    "namaSubBidang": "Sub Bidang Pariwisata",
    "kodeKegiatan": "02.08.03",
    "namaKegiatan": "Pengembangan Pariwisata Tingkat Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-02.08.99",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.08",
    "namaSubBidang": "Sub Bidang Pariwisata",
    "kodeKegiatan": "02.08.99",
    "namaKegiatan": "Lain-Lain Legiatan Sub Bidang Pariwisata",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-03.01.01",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.01",
    "namaSubBidang": "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
    "kodeKegiatan": "03.01.01",
    "namaKegiatan": "Pengadaan/Penyelenggaraan Pos Keamanan Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.05 Honorarium Petugas Linmas; 5.2.1.09 Pakaian Dinas/Seragam Linmas",
    "itemCodes": [
      "5.2.2.05.",
      "5.2.1.09.",
      "5.2.1.06."
    ]
  },
  {
    "id": "keg-03.01.02",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.01",
    "namaSubBidang": "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
    "kodeKegiatan": "03.01.02",
    "namaKegiatan": "Penguatan & Peningkatan Kapasitas Tenaga Keamanan/Ketertiban oleh Pemdes",
    "jenisBelanja": "5.3. Belanja Modal / 5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.3.4.02-05 Gedung/Bangunan; 5.2.1.07 Material; 5.2.2.06 Upah Tenaga",
    "itemCodes": [
      "5.3.4.02.",
      "5.3.4.03.",
      "5.3.4.04.",
      "5.3.4.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-03.01.03",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.01",
    "namaSubBidang": "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
    "kodeKegiatan": "03.01.03",
    "namaKegiatan": "Koordinasi Pembinaan Keamanan, Ketertiban & Perlindungan Masy. Skala Lokal Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.05 Cetak/Penggandaan; 5.2.1.06 Konsumsi Rapat",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.05.",
      "5.2.1.06.",
      "5.2.2.01."
    ]
  },
  {
    "id": "keg-03.01.04",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.01",
    "namaSubBidang": "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
    "kodeKegiatan": "03.01.04",
    "namaKegiatan": "Persiapan Kesiapsiagaan/Tanggap Bencana Skala Lokal Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.7.03 Mitigasi Bencana / Desa Tanggap Bencana (Destana)",
    "itemCodes": [
      "5.2.7.03.",
      "5.2.1.06.",
      "5.2.2.05."
    ]
  },
  {
    "id": "keg-03.01.05",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.01",
    "namaSubBidang": "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
    "kodeKegiatan": "03.01.05",
    "namaKegiatan": "Penyediaan Pos Kesiapsiagaan Bencana Skala Lokal Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-03.01.06",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.01",
    "namaSubBidang": "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
    "kodeKegiatan": "03.01.06",
    "namaKegiatan": "Bantuan Hukum Untuk Aparatur Desa dan Masyarakat Miskin",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-03.01.07",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.01",
    "namaSubBidang": "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
    "kodeKegiatan": "03.01.07",
    "namaKegiatan": "Pelatihan/Penyuluhan/Sosialisasi kepada Masy. di Bid. Hukum & Pelindungan Masy.",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku; 5.2.3.03 Kursus Pelatihan; 5.2.1.06 Konsumsi",
    "itemCodes": [
      "5.2.2.04.",
      "5.2.2.08.",
      "5.2.3.03.",
      "5.2.1.06."
    ]
  },
  {
    "id": "keg-03.01.90",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.01",
    "namaSubBidang": "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
    "kodeKegiatan": "03.01.90",
    "namaKegiatan": "Penyediaan Insentif/Operasional Linmas",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-03.01.99",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.01",
    "namaSubBidang": "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
    "kodeKegiatan": "03.01.99",
    "namaKegiatan": "Lain-lain Kegiatan Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-03.02.01",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.02",
    "namaSubBidang": "Sub Bidang Kebudayaan dan Keagamaan",
    "kodeKegiatan": "03.02.01",
    "namaKegiatan": "Pembinaan Group Kesenian dan Kebudayaan Tingkat Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-03.02.02",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.02",
    "namaSubBidang": "Sub Bidang Kebudayaan dan Keagamaan",
    "kodeKegiatan": "03.02.02",
    "namaKegiatan": "Pengiriman Kontingen Group Kesenian & Kebudayaan (Wakil Desa tkt. Kec/Kab/Kot)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.06 Konsumsi PHBI/PHBN/PHJB; 5.2.1.08 Spanduk/Umbul-umbul; 5.2.2.05 Petugas",
    "itemCodes": [
      "5.2.1.06.",
      "5.2.1.08.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-03.02.03",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.02",
    "namaSubBidang": "Sub Bidang Kebudayaan dan Keagamaan",
    "kodeKegiatan": "03.02.03",
    "namaKegiatan": "Penyelenggaraan Festival Kesenian, Adat/Kebudayaan, dan Keagamaan (HUT RI, Raya Keagamaan dll)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.05 Insentif Guru Ngaji/MDTA & Pengajian Rutin; 5.2.1.06 Konsumsi Pengajian",
    "itemCodes": [
      "5.2.2.05.",
      "5.2.1.06."
    ]
  },
  {
    "id": "keg-03.02.04",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.02",
    "namaSubBidang": "Sub Bidang Kebudayaan dan Keagamaan",
    "kodeKegiatan": "03.02.04",
    "namaKegiatan": "Pemeliharaan Sarana Prasarana Kebudayaan, Rumah Adat dan Keagamaan Milik Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-03.02.05",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.02",
    "namaSubBidang": "Sub Bidang Kebudayaan dan Keagamaan",
    "kodeKegiatan": "03.02.05",
    "namaKegiatan": "Pembangunan/Rehabilitasi Sarana Prasarana Kebudayaan/Rumah Adat/Kegamaan Milik Desa **)",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.2.02 Elektronik; 5.3.2.03 Komputer; 5.3.2.08 Kesehatan; 5.3.2.09 Pertanian; 5.3.9.99 Modal Lainnya",
    "itemCodes": [
      "5.3.2.02.",
      "5.3.2.03.",
      "5.3.2.08.",
      "5.3.2.09.",
      "5.3.9.99."
    ]
  },
  {
    "id": "keg-03.02.90",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.02",
    "namaSubBidang": "Sub Bidang Kebudayaan dan Keagamaan",
    "kodeKegiatan": "03.02.90",
    "namaKegiatan": "Penyuluhan dan Pendampingan Keagamaan",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku; 5.2.3.03 Kursus Pelatihan; 5.2.1.06 Konsumsi",
    "itemCodes": [
      "5.2.2.04.",
      "5.2.2.08.",
      "5.2.3.03.",
      "5.2.1.06."
    ]
  },
  {
    "id": "keg-03.02.99",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.02",
    "namaSubBidang": "Sub Bidang Kebudayaan dan Keagamaan",
    "kodeKegiatan": "03.02.99",
    "namaKegiatan": "Lain-lain Kegiatan Sub Bidang Kebudayaan dan Keagamaan",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-03.03.01",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.03",
    "namaSubBidang": "Sub Bidang Kepemudaan dan Olahraga",
    "kodeKegiatan": "03.03.01",
    "namaKegiatan": "Pengiriman Kontingen Kepemudaan & Olahraga Sebagai Wakil Desa tkt Kec/Kab/Kota",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-03.03.02",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.03",
    "namaSubBidang": "Sub Bidang Kepemudaan dan Olahraga",
    "kodeKegiatan": "03.03.02",
    "namaKegiatan": "Penyelenggaraan Pelatihan Kepemudaan Tingkat Desa",
    "jenisBelanja": "5.3. Belanja Modal / 5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.3.9.02 Belanja Khusus Olahraga (Tenis Meja); 5.2.1.09 Seragam Olahraga",
    "itemCodes": [
      "5.3.9.02.",
      "5.2.1.09.",
      "5.2.1.06."
    ]
  },
  {
    "id": "keg-03.03.03",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.03",
    "namaSubBidang": "Sub Bidang Kepemudaan dan Olahraga",
    "kodeKegiatan": "03.03.03",
    "namaKegiatan": "Penyelenggaraan Festival/Lomba Kepemudaan dan Olahraga Tingkat Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.06 Konsumsi; 5.2.2.05 Petugas; 5.2.5.99 Operasional Karang Taruna",
    "itemCodes": [
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-03.03.04",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.03",
    "namaSubBidang": "Sub Bidang Kepemudaan dan Olahraga",
    "kodeKegiatan": "03.03.04",
    "namaKegiatan": "Pemeliharaan Sarana dan Prasarana Kepemudaan dan Olahraga Milik Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-03.03.05",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.03",
    "namaSubBidang": "Sub Bidang Kepemudaan dan Olahraga",
    "kodeKegiatan": "03.03.05",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sarana dan Prasarana Kepemudaan & Olahraga Milik Desa",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.2.02 Elektronik; 5.3.2.03 Komputer; 5.3.2.08 Kesehatan; 5.3.2.09 Pertanian; 5.3.9.99 Modal Lainnya",
    "itemCodes": [
      "5.3.2.02.",
      "5.3.2.03.",
      "5.3.2.08.",
      "5.3.2.09.",
      "5.3.9.99."
    ]
  },
  {
    "id": "keg-03.03.06",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.03",
    "namaSubBidang": "Sub Bidang Kepemudaan dan Olahraga",
    "kodeKegiatan": "03.03.06",
    "namaKegiatan": "Pembinaan Karang Taruna/Klub Kepemudaan/Olahraga Tingkat Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-03.03.99",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.03",
    "namaSubBidang": "Sub Bidang Kepemudaan dan Olahraga",
    "kodeKegiatan": "03.03.99",
    "namaKegiatan": "Lain-lain Kegiatan Sub Bidang Kepemudaan dan Olahraga",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-03.04.01",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.04",
    "namaSubBidang": "Sub Bidang Kelembagaan Masyarakat",
    "kodeKegiatan": "03.04.01",
    "namaKegiatan": "Pembinaan Lembaga Adat",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.05 Operasional/Insentif LPM; 5.2.1.01 ATK; 5.2.1.06 Konsumsi",
    "itemCodes": [
      "5.2.2.05.",
      "5.2.1.01.",
      "5.2.1.06."
    ]
  },
  {
    "id": "keg-03.04.02",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.04",
    "namaSubBidang": "Sub Bidang Kelembagaan Masyarakat",
    "kodeKegiatan": "03.04.02",
    "namaKegiatan": "Pembinaan LKMD/LPM/LPMD",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-03.04.03",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.04",
    "namaSubBidang": "Sub Bidang Kelembagaan Masyarakat",
    "kodeKegiatan": "03.04.03",
    "namaKegiatan": "Pembinaan PKK",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.05 Insentif Pokja TP-PKK; 5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.1.09 Seragam",
    "itemCodes": [
      "5.2.2.05.",
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.1.09."
    ]
  },
  {
    "id": "keg-03.04.04",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.04",
    "namaSubBidang": "Sub Bidang Kelembagaan Masyarakat",
    "kodeKegiatan": "03.04.04",
    "namaKegiatan": "Pelatihan Pembinaan Lembaga Kemasyarakatan",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku; 5.2.3.03 Kursus Pelatihan; 5.2.1.06 Konsumsi",
    "itemCodes": [
      "5.2.2.04.",
      "5.2.2.08.",
      "5.2.3.03.",
      "5.2.1.06."
    ]
  },
  {
    "id": "keg-03.04.99",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.04",
    "namaSubBidang": "Sub Bidang Kelembagaan Masyarakat",
    "kodeKegiatan": "03.04.99",
    "namaKegiatan": "Lain-lain Sub Bidang Kelembagaan Masyarakat",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-04.01.01",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.01",
    "namaSubBidang": "Sub Bidang Kelautan dan Perikanan",
    "kodeKegiatan": "04.01.01",
    "namaKegiatan": "Pemeliharaan Karamba/Kolam Perikanan Darat Milik Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-04.01.02",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.01",
    "namaSubBidang": "Sub Bidang Kelautan dan Perikanan",
    "kodeKegiatan": "04.01.02",
    "namaKegiatan": "Pemeliharaan Pelabuhan Perikanan Sungai/Kecil Milik Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-04.01.03",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.01",
    "namaSubBidang": "Sub Bidang Kelautan dan Perikanan",
    "kodeKegiatan": "04.01.03",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Karamba/Kolam Perikanan Darat Milik Desa",
    "jenisBelanja": "5.3. Belanja Modal / 5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.3.4.02-05 Gedung/Bangunan; 5.2.1.07 Material; 5.2.2.06 Upah Tenaga",
    "itemCodes": [
      "5.3.4.02.",
      "5.3.4.03.",
      "5.3.4.04.",
      "5.3.4.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-04.01.03",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.01",
    "namaSubBidang": "Sub Bidang Kelautan dan Perikanan",
    "kodeKegiatan": "04.01.03",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Karamba/Kolam Perikanan Darat Milik Desa",
    "jenisBelanja": "5.3. Belanja Modal / 5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.3.4.02-05 Gedung/Bangunan; 5.2.1.07 Material; 5.2.2.06 Upah Tenaga",
    "itemCodes": [
      "5.3.4.02.",
      "5.3.4.03.",
      "5.3.4.04.",
      "5.3.4.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-04.01.04",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.01",
    "namaSubBidang": "Sub Bidang Kelautan dan Perikanan",
    "kodeKegiatan": "04.01.04",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Pelabuhan Perikanan Sungai/Kecil Milik Desa",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.5.01-05 Belanja Modal Jalan / Infrastruktur",
    "itemCodes": [
      "5.3.5.01.",
      "5.3.5.02.",
      "5.3.5.03.",
      "5.3.5.04.",
      "5.3.5.05."
    ]
  },
  {
    "id": "keg-04.01.05",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.01",
    "namaSubBidang": "Sub Bidang Kelautan dan Perikanan",
    "kodeKegiatan": "04.01.05",
    "namaKegiatan": "Bantuan Perikanan (Bibit/Pakan/dll)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-04.01.06",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.01",
    "namaSubBidang": "Sub Bidang Kelautan dan Perikanan",
    "kodeKegiatan": "04.01.06",
    "namaKegiatan": "Bimtek/Pelatihan/Pengenalan TTG untuk Perikanan Darat/Nelayan **)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku; 5.2.3.03 Kursus Pelatihan; 5.2.1.06 Konsumsi",
    "itemCodes": [
      "5.2.2.04.",
      "5.2.2.08.",
      "5.2.3.03.",
      "5.2.1.06."
    ]
  },
  {
    "id": "keg-04.01.99",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.01",
    "namaSubBidang": "Sub Bidang Kelautan dan Perikanan",
    "kodeKegiatan": "04.01.99",
    "namaKegiatan": "Lain-lain Kegiatan Sub Bidang Kelautan dan Perikanan",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-04.02.01",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.02",
    "namaSubBidang": "Sub Bidang Pertanian dan Peternakan",
    "kodeKegiatan": "04.02.01",
    "namaKegiatan": "Peningkatan Produksi Tanaman Pangan (alat produksi/pengelolaan/penggilingan)",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.2.02 Elektronik; 5.3.2.03 Komputer; 5.3.2.08 Kesehatan; 5.3.2.09 Pertanian; 5.3.9.99 Modal Lainnya",
    "itemCodes": [
      "5.3.2.02.",
      "5.3.2.03.",
      "5.3.2.08.",
      "5.3.2.09.",
      "5.3.9.99."
    ]
  },
  {
    "id": "keg-04.02.02",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.02",
    "namaSubBidang": "Sub Bidang Pertanian dan Peternakan",
    "kodeKegiatan": "04.02.02",
    "namaKegiatan": "Peningkatan Produksi Peternakan (alat produksi/pengelolaan/kandang)",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.2.02 Elektronik; 5.3.2.03 Komputer; 5.3.2.08 Kesehatan; 5.3.2.09 Pertanian; 5.3.9.99 Modal Lainnya",
    "itemCodes": [
      "5.3.2.02.",
      "5.3.2.03.",
      "5.3.2.08.",
      "5.3.2.09.",
      "5.3.9.99."
    ]
  },
  {
    "id": "keg-04.02.03",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.02",
    "namaSubBidang": "Sub Bidang Pertanian dan Peternakan",
    "kodeKegiatan": "04.02.03",
    "namaKegiatan": "Penguatan Ketahanan Pangan Tingkat Desa (Lumbung Desa dll)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.12 Pupuk/Obat Pertanian; 5.2.7.04 Bantuan Bibit/Ternak Ketahanan Pangan; 5.2.7.01 Bahan Pangan/GPM",
    "itemCodes": [
      "5.2.1.12.",
      "5.2.7.04.",
      "5.2.7.01.",
      "5.2.1.06."
    ]
  },
  {
    "id": "keg-04.02.04",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.02",
    "namaSubBidang": "Sub Bidang Pertanian dan Peternakan",
    "kodeKegiatan": "04.02.04",
    "namaKegiatan": "Pemeliharaan Saluran Irigasi Tersier/Sederhana",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-04.02.05",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.02",
    "namaSubBidang": "Sub Bidang Pertanian dan Peternakan",
    "kodeKegiatan": "04.02.05",
    "namaKegiatan": "Pelatihan/Bimtek/Pengenalan Teknologi Tepat Guna untuk Pertanian/Peternakan",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku; 5.2.3.03 Kursus Pelatihan; 5.2.1.06 Konsumsi",
    "itemCodes": [
      "5.2.2.04.",
      "5.2.2.08.",
      "5.2.3.03.",
      "5.2.1.06."
    ]
  },
  {
    "id": "keg-04.02.06",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.02",
    "namaSubBidang": "Sub Bidang Pertanian dan Peternakan",
    "kodeKegiatan": "04.02.06",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Saluran Irigasi Tersier/Sederhana",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.7.01-05 Belanja Modal Irigasi/Drainase/TPT",
    "itemCodes": [
      "5.3.7.01.",
      "5.3.7.02.",
      "5.3.7.03.",
      "5.3.7.04.",
      "5.3.7.05."
    ]
  },
  {
    "id": "keg-04.02.99",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.02",
    "namaSubBidang": "Sub Bidang Pertanian dan Peternakan",
    "kodeKegiatan": "04.02.99",
    "namaKegiatan": "Lain-lain Kegiatan Sub Bidang Pertanian dan Peternakan",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-04.03.01",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.03",
    "namaSubBidang": "Sub Bidang Peningkatan Kapasitas Aparatur Desa",
    "kodeKegiatan": "04.03.01",
    "namaKegiatan": "Peningkatan Kapasitas Kepala Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.3.03 Kursus/Pelatihan Kepala Desa & Perangkat; 5.2.2.08 Uang Saku Bimtek; 5.2.3.01-02 Perjadin",
    "itemCodes": [
      "5.2.3.03.",
      "5.2.2.08.",
      "5.2.3.01.",
      "5.2.3.02.",
      "5.2.2.04."
    ]
  },
  {
    "id": "keg-04.03.02",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.03",
    "namaSubBidang": "Sub Bidang Peningkatan Kapasitas Aparatur Desa",
    "kodeKegiatan": "04.03.02",
    "namaKegiatan": "Peningkatan Kapasitas Perangkat Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.3.03 Kursus/Pelatihan; 5.2.2.08 Uang Saku",
    "itemCodes": [
      "5.2.3.03.",
      "5.2.2.08."
    ]
  },
  {
    "id": "keg-04.03.03",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.03",
    "namaSubBidang": "Sub Bidang Peningkatan Kapasitas Aparatur Desa",
    "kodeKegiatan": "04.03.03",
    "namaKegiatan": "Peningkatan Kapasitas BPD",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.3.03 Kursus/Pelatihan BPD; 5.2.2.08 Uang Saku",
    "itemCodes": [
      "5.2.3.03.",
      "5.2.2.08."
    ]
  },
  {
    "id": "keg-04.03.99",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.03",
    "namaSubBidang": "Sub Bidang Peningkatan Kapasitas Aparatur Desa",
    "kodeKegiatan": "04.03.99",
    "namaKegiatan": "Lain-lain Kegiatan Sub Bidang Peningkatan Kapasitas Aparatur Desa",
    "jenisBelanja": "5.3. Belanja Modal / 5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.3.4.02-05 Gedung/Bangunan; 5.2.1.07 Material; 5.2.2.06 Upah Tenaga",
    "itemCodes": [
      "5.3.4.02.",
      "5.3.4.03.",
      "5.3.4.04.",
      "5.3.4.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-04.04.01",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.04",
    "namaSubBidang": "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
    "kodeKegiatan": "04.04.01",
    "namaKegiatan": "Pelatihan dan Penyuluhan Pemberdayaan Perempuan",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku; 5.2.3.03 Kursus Pelatihan; 5.2.1.06 Konsumsi",
    "itemCodes": [
      "5.2.2.04.",
      "5.2.2.08.",
      "5.2.3.03.",
      "5.2.1.06."
    ]
  },
  {
    "id": "keg-04.04.02",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.04",
    "namaSubBidang": "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
    "kodeKegiatan": "04.04.02",
    "namaKegiatan": "Pelatihan dan Penyuluhan Perlindungan Anak",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.04 Narasumber; 5.2.2.08 Uang Saku; 5.2.1.06 Konsumsi; 5.2.3.03 Kursus/Pelatihan",
    "itemCodes": [
      "5.2.2.04.",
      "5.2.2.08.",
      "5.2.1.06.",
      "5.2.3.03."
    ]
  },
  {
    "id": "keg-04.04.03",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.04",
    "namaSubBidang": "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
    "kodeKegiatan": "04.04.03",
    "namaKegiatan": "Pelatihan dan Penguatan Penyandang Difabel (Penyandang Disabilitas)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.04 Narasumber Kecamatan/DPMD; 5.2.2.08 Uang Saku Pelatihan LKD; 5.2.1.06 Konsumsi",
    "itemCodes": [
      "5.2.2.04.",
      "5.2.2.08.",
      "5.2.1.06.",
      "5.2.3.03."
    ]
  },
  {
    "id": "keg-04.04.04",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.04",
    "namaSubBidang": "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
    "kodeKegiatan": "04.04.04",
    "namaKegiatan": "Pengelolaan Ruang Bersama Indonesia (RBI)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-04.04.99",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.04",
    "namaSubBidang": "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
    "kodeKegiatan": "04.04.99",
    "namaKegiatan": "Lain-lain Kegiatan Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-04.05.01",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.05",
    "namaSubBidang": "Sub Bidang Koperasi, Usaha Micro Kecil dan Menengah (UMKM)",
    "kodeKegiatan": "04.05.01",
    "namaKegiatan": "Pelatihan Manajemen Koperasi/KUD/UMKM",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku; 5.2.3.03 Kursus Pelatihan; 5.2.1.06 Konsumsi",
    "itemCodes": [
      "5.2.2.04.",
      "5.2.2.08.",
      "5.2.3.03.",
      "5.2.1.06."
    ]
  },
  {
    "id": "keg-04.05.02",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.05",
    "namaSubBidang": "Sub Bidang Koperasi, Usaha Micro Kecil dan Menengah (UMKM)",
    "kodeKegiatan": "04.05.02",
    "namaKegiatan": "Pengembangan Sarana Prasarana Usaha Mikro, Kecil, Menengah dan Koperasi",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-04.05.03",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.05",
    "namaSubBidang": "Sub Bidang Koperasi, Usaha Micro Kecil dan Menengah (UMKM)",
    "kodeKegiatan": "04.05.03",
    "namaKegiatan": "Pengadaan Teknologi Tepat Guna Untuk Pengembangan Ekonomi Pedesaan Non Pertanian",
    "jenisBelanja": "5.3. Belanja Modal",
    "rincianItem": "5.3.2.02 Elektronik; 5.3.2.03 Komputer; 5.3.2.08 Kesehatan; 5.3.2.09 Pertanian; 5.3.9.99 Modal Lainnya",
    "itemCodes": [
      "5.3.2.02.",
      "5.3.2.03.",
      "5.3.2.08.",
      "5.3.2.09.",
      "5.3.9.99."
    ]
  },
  {
    "id": "keg-04.05.99",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.05",
    "namaSubBidang": "Sub Bidang Koperasi, Usaha Micro Kecil dan Menengah (UMKM)",
    "kodeKegiatan": "04.05.99",
    "namaKegiatan": "Lain-lain Sub Bidang Koperasi, Usaha Micro Kecil dan Menengah (UMKM)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-04.06.01",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.06",
    "namaSubBidang": "Sub Bidang Dukungan Penanaman Modal",
    "kodeKegiatan": "04.06.01",
    "namaKegiatan": "Pembentukan BUM Desa (Persiapan dan Pembentukan Awal BUMDesa)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa / 6.2. Pengeluaran Pembiayaan",
    "rincianItem": "6.2.2.01 Penyertaan Modal Desa (BUMDes); 5.2.2.04 Narasumber",
    "itemCodes": [
      "6.2.2.01.",
      "5.2.2.04."
    ]
  },
  {
    "id": "keg-04.06.02",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.06",
    "namaSubBidang": "Sub Bidang Dukungan Penanaman Modal",
    "kodeKegiatan": "04.06.02",
    "namaKegiatan": "Pelatihan Pengelolaan BUM Desa (Pelatihan yg dilaksanakan oleh Pemdes)",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku; 5.2.3.03 Kursus Pelatihan; 5.2.1.06 Konsumsi",
    "itemCodes": [
      "5.2.2.04.",
      "5.2.2.08.",
      "5.2.3.03.",
      "5.2.1.06."
    ]
  },
  {
    "id": "keg-04.06.99",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.06",
    "namaSubBidang": "Sub Bidang Dukungan Penanaman Modal",
    "kodeKegiatan": "04.06.99",
    "namaKegiatan": "Lain-lain Kegiatan Sub Bidang Dukungan Penanaman Modal",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-04.07.01",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.07",
    "namaSubBidang": "Sub Bidang Perdagangan dan Perindustrian",
    "kodeKegiatan": "04.07.01",
    "namaKegiatan": "Pemeliharaan Pasar Desa/Kios Milik Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.6.01-08 Belanja Pemeliharaan; 5.2.1.07 Bahan Material",
    "itemCodes": [
      "5.2.6.01.",
      "5.2.6.02.",
      "5.2.6.03.",
      "5.2.6.04.",
      "5.2.6.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-04.07.02",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.07",
    "namaSubBidang": "Sub Bidang Perdagangan dan Perindustrian",
    "kodeKegiatan": "04.07.02",
    "namaKegiatan": "Pembangunan/Rehab Pasar Desa/Kios Milik Desa",
    "jenisBelanja": "5.3. Belanja Modal / 5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.3.4.02-05 Gedung/Bangunan; 5.2.1.07 Material; 5.2.2.06 Upah Tenaga",
    "itemCodes": [
      "5.3.4.02.",
      "5.3.4.03.",
      "5.3.4.04.",
      "5.3.4.05.",
      "5.2.1.07."
    ]
  },
  {
    "id": "keg-04.07.03",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.07",
    "namaSubBidang": "Sub Bidang Perdagangan dan Perindustrian",
    "kodeKegiatan": "04.07.03",
    "namaKegiatan": "Pengembangan Industri Kecil Tingkat Desa",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-04.07.04",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.07",
    "namaSubBidang": "Sub Bidang Perdagangan dan Perindustrian",
    "kodeKegiatan": "04.07.04",
    "namaKegiatan": "Pembentukan/Fasilitasi/Pelatihan/Pendampingan kelompok usaha ekonomi produktif",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku; 5.2.3.03 Kursus Pelatihan; 5.2.1.06 Konsumsi",
    "itemCodes": [
      "5.2.2.04.",
      "5.2.2.08.",
      "5.2.3.03.",
      "5.2.1.06."
    ]
  },
  {
    "id": "keg-04.07.99",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.07",
    "namaSubBidang": "Sub Bidang Perdagangan dan Perindustrian",
    "kodeKegiatan": "04.07.99",
    "namaKegiatan": "Lain-lain Sub Bidang Perdagangan dan Perindustrian",
    "jenisBelanja": "5.2. Belanja Barang dan Jasa",
    "rincianItem": "5.2.1.01 ATK; 5.2.1.06 Konsumsi; 5.2.2.05 Honor Petugas; 5.2.5.99 Operasional Lainnya",
    "itemCodes": [
      "5.2.1.01.",
      "5.2.1.06.",
      "5.2.2.05.",
      "5.2.5.99."
    ]
  },
  {
    "id": "keg-05.01.00",
    "kodeBidang": "05",
    "namaBidang": "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK DESA",
    "kodeSubBidang": "05.01",
    "namaSubBidang": "Sub Bidang Penanggulangan Bencana",
    "kodeKegiatan": "05.01.00",
    "namaKegiatan": "Kegiatan Penanggulangan Bencana",
    "jenisBelanja": "5.4. Belanja Tidak Terduga",
    "rincianItem": "5.4.1.01 Belanja Tidak Terduga Penanggulangan Bencana",
    "itemCodes": [
      "5.4.1.01."
    ]
  },
  {
    "id": "keg-05.02.00",
    "kodeBidang": "05",
    "namaBidang": "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK DESA",
    "kodeSubBidang": "05.02",
    "namaSubBidang": "Sub Bidang Keadaan Darurat",
    "kodeKegiatan": "05.02.00",
    "namaKegiatan": "Penanganan Keadaan Darurat",
    "jenisBelanja": "5.4. Belanja Tidak Terduga",
    "rincianItem": "5.4.1.01 Belanja Tidak Terduga Keadaan Darurat",
    "itemCodes": [
      "5.4.1.01."
    ]
  },
  {
    "id": "keg-05.03.00",
    "kodeBidang": "05",
    "namaBidang": "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK DESA",
    "kodeSubBidang": "05.03",
    "namaSubBidang": "Sub Bidang Keadaan Mendesak",
    "kodeKegiatan": "05.03.00",
    "namaKegiatan": "Penanganan Keadaan Mendesak",
    "jenisBelanja": "5.4. Belanja Tidak Terduga",
    "rincianItem": "5.4.1.01 Belanja Tidak Terduga (Bantuan Langsung Tunai / BLT-DD)",
    "itemCodes": [
      "5.4.1.01."
    ]
  },
  {
    "id": "keg-06.02.01",
    "kodeBidang": "06",
    "namaBidang": "PEMBIAYAAN",
    "kodeSubBidang": "06.02",
    "namaSubBidang": "Pengeluaran Pembiayaan / Penyertaan Modal Desa",
    "kodeKegiatan": "06.02.01",
    "namaKegiatan": "Penyertaan Modal Pemerintah Desa",
    "jenisBelanja": "6.2. Pengeluaran Pembiayaan",
    "rincianItem": "6.2.2.01 Penyertaan Modal Desa (BUMDes)",
    "itemCodes": [
      "6.2.2.01."
    ]
  }
];

// Daftar Parameter Kode Output Kegiatan Resmi Kabupaten Bogor (SiskeuDes TA 2026)
export const INITIAL_KODE_REKENING_LIST: KodeRekeningItem[] = [
  {
    "id": "out-110101",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.01",
    "namaKegiatan": "Penyediaan Penghasilan Tetap dan Tunjangan Kepala Desa",
    "kodeOutput": "110101",
    "uraianOutput": "Penghasilan Tetap Kepala Desa",
    "satuanOutput": "OB (Orang/Bulan)"
  },
  {
    "id": "out-110102",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.01",
    "namaKegiatan": "Penyediaan Penghasilan Tetap dan Tunjangan Kepala Desa",
    "kodeOutput": "110102",
    "uraianOutput": "Tunjangan Kepala Desa",
    "satuanOutput": "OB (Orang/Bulan)"
  },
  {
    "id": "out-110201",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.02",
    "namaKegiatan": "Penyediaan Penghasilan Tetap dan Tunjangan Perangkat Desa",
    "kodeOutput": "110201",
    "uraianOutput": "Penghasilan Tetap Perangkat Desa",
    "satuanOutput": "OB (Orang/Bulan)"
  },
  {
    "id": "out-110202",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.02",
    "namaKegiatan": "Penyediaan Penghasilan Tetap dan Tunjangan Perangkat Desa",
    "kodeOutput": "110202",
    "uraianOutput": "Tunjangan Perangkat Desa",
    "satuanOutput": "OB (Orang/Bulan)"
  },
  {
    "id": "out-110301",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.03",
    "namaKegiatan": "Penyediaan Jaminan Sosial bagi Kepala Desa dan Perangkat Desa",
    "kodeOutput": "110301",
    "uraianOutput": "Jaminan Sosial Kepala Desa",
    "satuanOutput": "OB (Orang/Bulan)"
  },
  {
    "id": "out-110302",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.03",
    "namaKegiatan": "Penyediaan Jaminan Sosial bagi Kepala Desa dan Perangkat Desa",
    "kodeOutput": "110302",
    "uraianOutput": "Jaminan Sosial Perangkat Desa",
    "satuanOutput": "OB (Orang/Bulan)"
  },
  {
    "id": "out-110401",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.04",
    "namaKegiatan": "Penyediaan Operasional Pemerintah Desa (ATK, Honor PKPKD dan PPKD dll)",
    "kodeOutput": "110401",
    "uraianOutput": "Operasional Pemerintah Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-110501",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.05",
    "namaKegiatan": "Penyediaan Tunjangan BPD",
    "kodeOutput": "110501",
    "uraianOutput": "Tunjangan BPD",
    "satuanOutput": "OB (Orang/Bulan)"
  },
  {
    "id": "out-110601",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.06",
    "namaKegiatan": "Penyediaan Operasional BPD (rapat, ATK, Makan Minum, Pakaian Seragam, Listrik dll)",
    "kodeOutput": "110601",
    "uraianOutput": "Operasional BPD",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-110701",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.07",
    "namaKegiatan": "Penyediaan Insentif/Operasional RT/RW",
    "kodeOutput": "110701",
    "uraianOutput": "Operasional RT/RW",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-110801",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.08",
    "namaKegiatan": "Penyediaan Operasional Pemerintah Desa yang bersumber dari Dana Desa",
    "kodeOutput": "110801",
    "uraianOutput": "Biaya Koordinasi Pemerintah Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-110802",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.08",
    "namaKegiatan": "Penyediaan Operasional Pemerintah Desa yang bersumber dari Dana Desa",
    "kodeOutput": "110802",
    "uraianOutput": "Dukungan Penyelenggaraan Pencegahan dan Penanggulangan Kerawanan Sosial",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-110803",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.08",
    "namaKegiatan": "Penyediaan Operasional Pemerintah Desa yang bersumber dari Dana Desa",
    "kodeOutput": "110803",
    "uraianOutput": "Dukungan Kegiatan Seremonial di Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-110901",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.09",
    "namaKegiatan": "Penyediaan Jaminan Sosial bagi BPD",
    "kodeOutput": "110901",
    "uraianOutput": "Jaminan Sosial Bagi Anggota BPD",
    "satuanOutput": "OB (orang/bulan)"
  },
  {
    "id": "out-119001",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.90",
    "namaKegiatan": "Tunjangan Penghasilan Aparatur Pemerintah Desa (Banprov)",
    "kodeOutput": "119001",
    "uraianOutput": "Tunjangan Aparatur Pemerintah Desa",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-119901",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.01",
    "namaSubBidang": "Sub Bidang Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    "kodeKegiatan": "01.01.99",
    "namaKegiatan": "Lain-lain Sub Bidang Siltap dan Operasional Pemerintahan Desa",
    "kodeOutput": "119901",
    "uraianOutput": "Lain-Lain Pemerintah Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-120101",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.02",
    "namaSubBidang": "Sub Bidang Penyediaan Sarana Prasarana Pemerintahan Desa",
    "kodeKegiatan": "01.02.01",
    "namaKegiatan": "Penyediaan Sarana (Aset Tetap) Perkantoran/Pemerintahan",
    "kodeOutput": "120101",
    "uraianOutput": "Kendaraan Roda 4",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-120102",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.02",
    "namaSubBidang": "Sub Bidang Penyediaan Sarana Prasarana Pemerintahan Desa",
    "kodeKegiatan": "01.02.01",
    "namaKegiatan": "Penyediaan Sarana (Aset Tetap) Perkantoran/Pemerintahan",
    "kodeOutput": "120102",
    "uraianOutput": "Kendaraan Roda 3",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-120103",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.02",
    "namaSubBidang": "Sub Bidang Penyediaan Sarana Prasarana Pemerintahan Desa",
    "kodeKegiatan": "01.02.01",
    "namaKegiatan": "Penyediaan Sarana (Aset Tetap) Perkantoran/Pemerintahan",
    "kodeOutput": "120103",
    "uraianOutput": "Kendaraan Roda 2",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-120104",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.02",
    "namaSubBidang": "Sub Bidang Penyediaan Sarana Prasarana Pemerintahan Desa",
    "kodeKegiatan": "01.02.01",
    "namaKegiatan": "Penyediaan Sarana (Aset Tetap) Perkantoran/Pemerintahan",
    "kodeOutput": "120104",
    "uraianOutput": "Meubelair Kantor",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-120105",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.02",
    "namaSubBidang": "Sub Bidang Penyediaan Sarana Prasarana Pemerintahan Desa",
    "kodeKegiatan": "01.02.01",
    "namaKegiatan": "Penyediaan Sarana (Aset Tetap) Perkantoran/Pemerintahan",
    "kodeOutput": "120105",
    "uraianOutput": "Komputer",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-120106",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.02",
    "namaSubBidang": "Sub Bidang Penyediaan Sarana Prasarana Pemerintahan Desa",
    "kodeKegiatan": "01.02.01",
    "namaKegiatan": "Penyediaan Sarana (Aset Tetap) Perkantoran/Pemerintahan",
    "kodeOutput": "120106",
    "uraianOutput": "Prasarana Kantor Lainnya",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-120201",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.02",
    "namaSubBidang": "Sub Bidang Penyediaan Sarana Prasarana Pemerintahan Desa",
    "kodeKegiatan": "01.02.02",
    "namaKegiatan": "Pemeliharaan Gedung/Prasarana Kantor Desa",
    "kodeOutput": "120201",
    "uraianOutput": "Pemeliharaan Gedung dan Prasarana Perkantoran Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-120301",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.02",
    "namaSubBidang": "Sub Bidang Penyediaan Sarana Prasarana Pemerintahan Desa",
    "kodeKegiatan": "01.02.03",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Gedung/Prasarana Kantor Desa **)",
    "kodeOutput": "120301",
    "uraianOutput": "Tanah",
    "satuanOutput": "M2"
  },
  {
    "id": "out-120302",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.02",
    "namaSubBidang": "Sub Bidang Penyediaan Sarana Prasarana Pemerintahan Desa",
    "kodeKegiatan": "01.02.03",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Gedung/Prasarana Kantor Desa **)",
    "kodeOutput": "120302",
    "uraianOutput": "Bangunan",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-120303",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.02",
    "namaSubBidang": "Sub Bidang Penyediaan Sarana Prasarana Pemerintahan Desa",
    "kodeKegiatan": "01.02.03",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Gedung/Prasarana Kantor Desa **)",
    "kodeOutput": "120303",
    "uraianOutput": "Halaman dan Area Parkir Kantor",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-120304",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.02",
    "namaSubBidang": "Sub Bidang Penyediaan Sarana Prasarana Pemerintahan Desa",
    "kodeKegiatan": "01.02.03",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Gedung/Prasarana Kantor Desa **)",
    "kodeOutput": "120304",
    "uraianOutput": "Rehabilitasi/Peningkatan Bangunan",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-120305",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.02",
    "namaSubBidang": "Sub Bidang Penyediaan Sarana Prasarana Pemerintahan Desa",
    "kodeKegiatan": "01.02.03",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Gedung/Prasarana Kantor Desa **)",
    "kodeOutput": "120305",
    "uraianOutput": "Rehabilitasi/Peningkatan Halaman dan Area Parkir Kantor Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-130101",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.03",
    "namaSubBidang": "Sub Bidang Pengelolaan Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
    "kodeKegiatan": "01.03.01",
    "namaKegiatan": "Pelayanan Administrasi Umum dan Kependudukan",
    "kodeOutput": "130101",
    "uraianOutput": "Pelayanan Administrasi Umum dan Kependudukan",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-130201",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.03",
    "namaSubBidang": "Sub Bidang Pengelolaan Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
    "kodeKegiatan": "01.03.02",
    "namaKegiatan": "Penyusunan, Pendataan, dan Pemutakhiran Profil Desa **)",
    "kodeOutput": "130201",
    "uraianOutput": "Dokumen Profil Desa (profil kependudukan dan potensi desa)",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-130301",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.03",
    "namaSubBidang": "Sub Bidang Pengelolaan Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
    "kodeKegiatan": "01.03.03",
    "namaKegiatan": "Pengelolaan Administrasi dan Kearsipan Pemerintahan Desa",
    "kodeOutput": "130301",
    "uraianOutput": "Pengelolaan administrasi dan kearsipan pemerintahan desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-130401",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.03",
    "namaSubBidang": "Sub Bidang Pengelolaan Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
    "kodeKegiatan": "01.03.04",
    "namaKegiatan": "Penyuluhan dan Penyadaran Masyarakat tentang Kependudukan dan Capil",
    "kodeOutput": "130401",
    "uraianOutput": "Penyuluhan Kependudukan dan Pencatatan Sipil",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-130501",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.03",
    "namaSubBidang": "Sub Bidang Pengelolaan Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
    "kodeKegiatan": "01.03.05",
    "namaKegiatan": "Pemetaan dan Analisis Kemiskinan Desa secara Partisipatif",
    "kodeOutput": "130501",
    "uraianOutput": "Dokumen Pemetaan Kemiskinan Desa secara Partisipatif",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-140101",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.01",
    "namaKegiatan": "Penyelenggaraan Musyawarah Perencanaan Desa/Pembahasan APBDes (Reguler)",
    "kodeOutput": "140101",
    "uraianOutput": "Terselenggaranya Musyawarah Desa Perencanaan Desa",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-140102",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.01",
    "namaKegiatan": "Penyelenggaraan Musyawarah Perencanaan Desa/Pembahasan APBDes (Reguler)",
    "kodeOutput": "140102",
    "uraianOutput": "Terselenggaranya Musyawarah Perencanaan Pembangunan Desa",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-140103",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.01",
    "namaKegiatan": "Penyelenggaraan Musyawarah Perencanaan Desa/Pembahasan APBDes (Reguler)",
    "kodeOutput": "140103",
    "uraianOutput": "Terselenggaranya Musyawarah Pembahasan APB Desa",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-140104",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.01",
    "namaKegiatan": "Penyelenggaraan Musyawarah Perencanaan Desa/Pembahasan APBDes (Reguler)",
    "kodeOutput": "140104",
    "uraianOutput": "Terselenggaranya Musyawarah Lainnya",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-140201",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.02",
    "namaKegiatan": "Penyelenggaraan Musyawarah Desa Lainnya (Musdus, Rembug desa Non Reguler)",
    "kodeOutput": "140201",
    "uraianOutput": "Terselenggaranya Musyawarah Desa Non Reguler",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-140301",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.03",
    "namaKegiatan": "Penyusunan Dokumen Perencanaan Desa (RPJMDesa/RKPDesa dll)",
    "kodeOutput": "140301",
    "uraianOutput": "Dokumen Perencanaan Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-140401",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.04",
    "namaKegiatan": "Penyusunan Dokumen Keuangan Desa (APBDes, APBDes Perubahan, LPJ dll)",
    "kodeOutput": "140401",
    "uraianOutput": "Dokumen Keuangan Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-140501",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.05",
    "namaKegiatan": "Pengelolaan Administrasi/ Inventarisasi/Penilaian Aset Desa",
    "kodeOutput": "140501",
    "uraianOutput": "Terselenggaranya Pengelolaan Administrasi Aset Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-140601",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.06",
    "namaKegiatan": "Penyusunan Kebijakan Desa (Perdes/Perkades selain Perencanaan/Keuangan)",
    "kodeOutput": "140601",
    "uraianOutput": "Dokumen Kebijakan Desa non Rencana Pembangunan/Keuangan",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-140701",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.07",
    "namaKegiatan": "Penyusunan Laporan Kepala Desa, LPPDesa dan Informasi Kepada Masyarakat",
    "kodeOutput": "140701",
    "uraianOutput": "Laporan Penyelenggaraan Pemerintahan Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-140801",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.08",
    "namaKegiatan": "Pengembangan Sistem Informasi Desa",
    "kodeOutput": "140801",
    "uraianOutput": "Terciptanya Sistem Informasi Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-140901",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.09",
    "namaKegiatan": "Koordinasi/Kerjasama Penyelenggaraan Pemerintahan & Pembangunan Desa",
    "kodeOutput": "140901",
    "uraianOutput": "Terselenggaranya Koordinasi/Kerja sama Penyelenggaraan Pemerintahan dan Pembangunan Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-141001",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.10",
    "namaKegiatan": "Dukungan Pelaksanaan & Sosialisasi Pilkades, Penyaringan dan Penjaringan Perangkat Desa, dan Pemilihan BPD (yang menjadi wewenang Desa)",
    "kodeOutput": "141001",
    "uraianOutput": "Terselenggaranya Dukungan Sosialisasi Pilkades, Pemilihan Kepala Kewilayahan, dan Pemilihan BPD",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-141101",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.11",
    "namaKegiatan": "Penyelenggaraan Lomba antar Kewilayahan & Pengiriman Kontingen dalam Mengikuti Lomba Desa",
    "kodeOutput": "141101",
    "uraianOutput": "Penyelenggaraan Lomba antar Kewilayahan",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-141102",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.11",
    "namaKegiatan": "Penyelenggaraan Lomba antar Kewilayahan & Pengiriman Kontingen dalam Mengikuti Lomba Desa",
    "kodeOutput": "141102",
    "uraianOutput": "Pengiriman kontingen Lomba Desa",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-141201",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.12",
    "namaKegiatan": "Dukungan Biaya Operasional dan Biaya Lainnya untuk Desa Persiapan",
    "kodeOutput": "141201",
    "uraianOutput": "Tersedianya Pembentukan Struktur Organisasi",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-141202",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.12",
    "namaKegiatan": "Dukungan Biaya Operasional dan Biaya Lainnya untuk Desa Persiapan",
    "kodeOutput": "141202",
    "uraianOutput": "Terselenggaranya Pengangkatan Perangkat Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-141203",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.12",
    "namaKegiatan": "Dukungan Biaya Operasional dan Biaya Lainnya untuk Desa Persiapan",
    "kodeOutput": "141203",
    "uraianOutput": "Tersedianya Fasilitas Dasar bagi Penduduk Desa (sesuai kewenangan",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-141204",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.12",
    "namaKegiatan": "Dukungan Biaya Operasional dan Biaya Lainnya untuk Desa Persiapan",
    "kodeOutput": "141204",
    "uraianOutput": "Tersedianya Sarana dan Prasarana Pemerintahan Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-141205",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.04",
    "namaSubBidang": "Sub Bidang Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    "kodeKegiatan": "01.04.12",
    "namaKegiatan": "Dukungan Biaya Operasional dan Biaya Lainnya untuk Desa Persiapan",
    "kodeOutput": "141205",
    "uraianOutput": "Terselenggaranya Pendataan Bidang Kependudukan, Potensi Ekonomi, Pendidikan dan Kesehatan",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-150101",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.05",
    "namaSubBidang": "Sub Bidang Pertanahan",
    "kodeKegiatan": "01.05.01",
    "namaKegiatan": "Sertifikasi Tanah Kas Desa",
    "kodeOutput": "150101",
    "uraianOutput": "Sertifikat Tanah Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-150201",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.05",
    "namaSubBidang": "Sub Bidang Pertanahan",
    "kodeKegiatan": "01.05.02",
    "namaKegiatan": "Administrasi Pertanahan (Pendaftaran Tanah dan Pemberian Registrasi Agenda Pertanahan)",
    "kodeOutput": "150201",
    "uraianOutput": "Terselenggaranya Administrasi Pertanahan",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-150301",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.05",
    "namaSubBidang": "Sub Bidang Pertanahan",
    "kodeKegiatan": "01.05.03",
    "namaKegiatan": "Fasilitasi Sertifikasi Tanah untuk Masyarakat Miskin",
    "kodeOutput": "150301",
    "uraianOutput": "Sertifikat Tanah Masyarakat Miskin",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-150401",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.05",
    "namaSubBidang": "Sub Bidang Pertanahan",
    "kodeKegiatan": "01.05.04",
    "namaKegiatan": "Kegiatan Mediasi Konflik Pertanahan",
    "kodeOutput": "150401",
    "uraianOutput": "Terselenggaranya Mediasi Konflik Pertanahan",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-150501",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.05",
    "namaSubBidang": "Sub Bidang Pertanahan",
    "kodeKegiatan": "01.05.05",
    "namaKegiatan": "Kegiatan Penyuluhan Pertanahan",
    "kodeOutput": "150501",
    "uraianOutput": "Terselenggaranya Penyuluhan Pertanahan",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-150601",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.05",
    "namaSubBidang": "Sub Bidang Pertanahan",
    "kodeKegiatan": "01.05.06",
    "namaKegiatan": "Adminstrasi Pajak Bumi dan Bangunan (PBB)",
    "kodeOutput": "150601",
    "uraianOutput": "Terselenggaranya Administrasi PBB",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-150701",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.05",
    "namaSubBidang": "Sub Bidang Pertanahan",
    "kodeKegiatan": "01.05.07",
    "namaKegiatan": "Penentuan/Penegasan Batas/patok Tanah Kas Desa",
    "kodeOutput": "150701",
    "uraianOutput": "Batas Tanah Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-150801",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.05",
    "namaSubBidang": "Sub Bidang Pertanahan",
    "kodeKegiatan": "01.05.08",
    "namaKegiatan": "Penyediaan Tanah Kas Desa",
    "kodeOutput": "150801",
    "uraianOutput": "Tanah Kas Desa Hasil Tukar Menukar",
    "satuanOutput": "M2"
  },
  {
    "id": "out-150802",
    "kodeBidang": "01",
    "namaBidang": "BIDANG PENYELENGGARAN PEMERINTAHAN DESA",
    "kodeSubBidang": "01.05",
    "namaSubBidang": "Sub Bidang Pertanahan",
    "kodeKegiatan": "01.05.08",
    "namaKegiatan": "Penyediaan Tanah Kas Desa",
    "kodeOutput": "150802",
    "uraianOutput": "Pengadaan Tanah Kas Desa untuk dukungan Koperasi Desa Merah Putih",
    "satuanOutput": "M2"
  },
  {
    "id": "out-210101",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.01",
    "namaKegiatan": "Penyelenggaraan PAUD/TK/TPA/TKA/TPQ/Madrasah Non-Formal Milik Desa (Honor, Pakaian dll)",
    "kodeOutput": "210101",
    "uraianOutput": "Operasional PAUD/TK/TPA/TKA/TPQ/Madrasah Non-Formal Milik Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-210201",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.02",
    "namaKegiatan": "Dukungan Penyelenggaraan PAUD (APE, Sarana PAUD dst)",
    "kodeOutput": "210201",
    "uraianOutput": "Dukungan Penyelenggaraan PAUD non Milik Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-210301",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.03",
    "namaKegiatan": "Penyuluhan dan Pelatihan Pendidikan Bagi Masyarakat",
    "kodeOutput": "210301",
    "uraianOutput": "Jumlah Peserta Penyuluhan dan Pelatihan Pendidikan bagi Masyarakat",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-210401",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.04",
    "namaKegiatan": "Pemeliharaan Sarana Prasarana Perpustakaan/Taman Bacaan/Sanggar Belajar Milik Desa",
    "kodeOutput": "210401",
    "uraianOutput": "Pemeliharaan Sarana dan Prasarana Perpustakaan/Taman Bacaan Desa/ Sanggar Belajar Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-210501",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.05",
    "namaKegiatan": "Pemeliharaan Sarana Prasarana PAUD/TK/TPA/TKA/TPQ/Madrasah Non-formal Milik Desa",
    "kodeOutput": "210501",
    "uraianOutput": "Pemeliharaan Sarana dan Prasarana PAUD/TK/TPA/TKA/TPQ/Madrasah Non-Formal Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-210601",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.06",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/Prasarana/Alat Peraga",
    "kodeOutput": "210601",
    "uraianOutput": "Tanah untuk PAUD/ TK/TPA/TKA/TPQ/Madrasah Non-Formal Milik Desa",
    "satuanOutput": "M2"
  },
  {
    "id": "out-210602",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.06",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/Prasarana/Alat Peraga",
    "kodeOutput": "210602",
    "uraianOutput": "Gedung/Bangunan PAUD/ TK/TPA/TKA/TPQ/Madrasah Non-Formal Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-210603",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.06",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/Prasarana/Alat Peraga",
    "kodeOutput": "210603",
    "uraianOutput": "Buku dan Pelajaran PAUD/ TK/TPA/TKA/TPQ/Madrasah Non-Formal Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-210604",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.06",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/Prasarana/Alat Peraga",
    "kodeOutput": "210604",
    "uraianOutput": "Alat Peraga Edukatif (APE)",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-210605",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.06",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/Prasarana/Alat Peraga",
    "kodeOutput": "210605",
    "uraianOutput": "Meubelair PAUD/ TK/TPA/TKA/TPQ/Madrasah Non-Formal Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-210606",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.06",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/Prasarana/Alat Peraga",
    "kodeOutput": "210606",
    "uraianOutput": "Saran/Prasarana PAUD/ TK/TPA/TKA/TPQ/Madrasah Non-Formal Milik Desa Lainnya",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-210607",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.06",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/Prasarana/Alat Peraga",
    "kodeOutput": "210607",
    "uraianOutput": "Rehabilitasi/Peningkatan Sarana/Prasarana/APE PAUD/ TK/TPA/TKA/TPQ/Madrasah Non-Formal Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-210701",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.07",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sarana/Prasarana Perpustakaan/Taman",
    "kodeOutput": "210701",
    "uraianOutput": "Tanah untuk Perpustakaan/Taman Bacaan/Sanggar Belajar",
    "satuanOutput": "M2"
  },
  {
    "id": "out-210702",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.07",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sarana/Prasarana Perpustakaan/Taman",
    "kodeOutput": "210702",
    "uraianOutput": "Gedung/Bangunan Perpustakaan/Taman Bacaan/Sanggar Belajar",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-210703",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.07",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sarana/Prasarana Perpustakaan/Taman",
    "kodeOutput": "210703",
    "uraianOutput": "Meubelair Perpustakaan/Taman Bacaan/Sanggar Belajar",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-210704",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.07",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sarana/Prasarana Perpustakaan/Taman",
    "kodeOutput": "210704",
    "uraianOutput": "Sarana Perpustakaan/Taman Bacaan/Sanggar Belajar Lainnya",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-210705",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.07",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sarana/Prasarana Perpustakaan/Taman",
    "kodeOutput": "210705",
    "uraianOutput": "Rehabilitasi/Peningkatan Sarana/Prasarana Perpustakaan/Taman Bacaan Desa/Sanggar Belajar",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-210801",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.08",
    "namaKegiatan": "Pengelolaan Perpustakaan Milik Desa (Pengadaan Buku, Honor, Taman Baca)",
    "kodeOutput": "210801",
    "uraianOutput": "Terselenggaranya Operasional Perpustakaan/Taman Bacaan/Sanggar Belajar Lainnya",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-210901",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.09",
    "namaKegiatan": "Pengembangan dan Pembinaan Sanggar Seni dan Belajar",
    "kodeOutput": "210901",
    "uraianOutput": "Tanah untuk Sanggar Seni dan Belajar",
    "satuanOutput": "M2"
  },
  {
    "id": "out-210902",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.09",
    "namaKegiatan": "Pengembangan dan Pembinaan Sanggar Seni dan Belajar",
    "kodeOutput": "210902",
    "uraianOutput": "Gedung/Bangunan Sanggar Seni dan Belajar",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-210903",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.09",
    "namaKegiatan": "Pengembangan dan Pembinaan Sanggar Seni dan Belajar",
    "kodeOutput": "210903",
    "uraianOutput": "Peralatan Kesenian",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-210904",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.09",
    "namaKegiatan": "Pengembangan dan Pembinaan Sanggar Seni dan Belajar",
    "kodeOutput": "210904",
    "uraianOutput": "Meubelair Sanggar Seni dan Belajar",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-210905",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.09",
    "namaKegiatan": "Pengembangan dan Pembinaan Sanggar Seni dan Belajar",
    "kodeOutput": "210905",
    "uraianOutput": "Sarana Sanggar Seni dan Belajar Lainnya",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-211001",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.01",
    "namaSubBidang": "Sub Bidang Pendidikan",
    "kodeKegiatan": "02.01.10",
    "namaKegiatan": "Dukungan Pendidikan bagi Siswa Miskin/Berprestasi",
    "kodeOutput": "211001",
    "uraianOutput": "Jumlah Siswa Penerima Bea Siswa",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-220101",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.01",
    "namaKegiatan": "Penyelenggaraan Pos Kesehatan Desa/Polindes Milik Desa (obat, Insentif, KB, dsb)",
    "kodeOutput": "220101",
    "uraianOutput": "Obat-obatan",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-220102",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.01",
    "namaKegiatan": "Penyelenggaraan Pos Kesehatan Desa/Polindes Milik Desa (obat, Insentif, KB, dsb)",
    "kodeOutput": "220102",
    "uraianOutput": "Jumlah Peserta KB Kontrasepsi keluarga Miskin",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-220103",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.01",
    "namaKegiatan": "Penyelenggaraan Pos Kesehatan Desa/Polindes Milik Desa (obat, Insentif, KB, dsb)",
    "kodeOutput": "220103",
    "uraianOutput": "Terselenggaranya Operasional Pos Kesehatan Desa (PKD)/Polindes Milik Desa Lainnya",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-220201",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.02",
    "namaKegiatan": "Penyelenggaraan Posyandu (Makanan Tambahan, Kelas Bumil, Lansia, Insentif)",
    "kodeOutput": "220201",
    "uraianOutput": "Makanan Tambahan",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-220202",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.02",
    "namaKegiatan": "Penyelenggaraan Posyandu (Makanan Tambahan, Kelas Bumil, Lansia, Insentif)",
    "kodeOutput": "220202",
    "uraianOutput": "Jumlah Ibu Hamil",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-220203",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.02",
    "namaKegiatan": "Penyelenggaraan Posyandu (Makanan Tambahan, Kelas Bumil, Lansia, Insentif)",
    "kodeOutput": "220203",
    "uraianOutput": "Jumlah Lansia",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-220204",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.02",
    "namaKegiatan": "Penyelenggaraan Posyandu (Makanan Tambahan, Kelas Bumil, Lansia, Insentif)",
    "kodeOutput": "220204",
    "uraianOutput": "Terselenggaranya Operasional Pos Kesehatan Desa (PKD)/Polindes Milik Desa Lainnya",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-220205",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.02",
    "namaKegiatan": "Penyelenggaraan Posyandu (Makanan Tambahan, Kelas Bumil, Lansia, Insentif)",
    "kodeOutput": "220205",
    "uraianOutput": "Terselenggaranya pendampingan orang dengan AIDS, Tuberkulosis, Malaria dalam menjalankan perawatan dan pengobatan",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-220301",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.03",
    "namaKegiatan": "Penyuluhan dan Pelatihan Bidang Kesehatan (Untuk Masyarakat, Tenaga dan Kader Kesehatan dll)",
    "kodeOutput": "220301",
    "uraianOutput": "Jumlah Peserta Penyuluhan dan Pelatihan Bidang Kesehatan",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-220302",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.03",
    "namaKegiatan": "Penyuluhan dan Pelatihan Bidang Kesehatan (Untuk Masyarakat, Tenaga dan Kader Kesehatan dll)",
    "kodeOutput": "220302",
    "uraianOutput": "Jumlah Peserta Penyuluhan dan Pelatihan Pencegahan dan Pengendalian AIDS, TB, Malaria",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-220401",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.04",
    "namaKegiatan": "Penyelenggaraan Desa Siaga Kesehatan",
    "kodeOutput": "220401",
    "uraianOutput": "Ambulance",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-220402",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.04",
    "namaKegiatan": "Penyelenggaraan Desa Siaga Kesehatan",
    "kodeOutput": "220402",
    "uraianOutput": "Penyelenggaraan Desa Siaga Kesehatan Lainnya",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-220403",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.04",
    "namaKegiatan": "Penyelenggaraan Desa Siaga Kesehatan",
    "kodeOutput": "220403",
    "uraianOutput": "Penyelenggaraan Desa Siaga Tuberkulosis",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-220501",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.05",
    "namaKegiatan": "Pembinaan Palang Merah Remaja (PMR) Tingkat Desa",
    "kodeOutput": "220501",
    "uraianOutput": "Jumlah (frekuensi) Pembinaan Palang Merah Remaja (PMR) tingkat desa",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-220601",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.06",
    "namaKegiatan": "Pengasuhan Bersama atau Bina Keluarga Balita (BKB)",
    "kodeOutput": "220601",
    "uraianOutput": "Jumlah Pengasuhan Bersama atau Bina Keluarga Balita (BKB)",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-220602",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.06",
    "namaKegiatan": "Pengasuhan Bersama atau Bina Keluarga Balita (BKB)",
    "kodeOutput": "220602",
    "uraianOutput": "Terselenggaranya Operasional Pengasuhan Bersama atau Bina Keluarga Balita (BKB)",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-220701",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.07",
    "namaKegiatan": "Pembinaan dan Pengawasan Upaya Kesehatan Tradisional",
    "kodeOutput": "220701",
    "uraianOutput": "Terselenggaranya Pembinaan dan Pengawasan Upaya Kesehatan Tradisional",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-220801",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.08",
    "namaKegiatan": "Pemeliharaan Sarana Prasarana Posyandu/Polindes/PKD",
    "kodeOutput": "220801",
    "uraianOutput": "Pemeliharaan Sarana/Prasarana Posyandu/Polindes/PKD",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-220901",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.09",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/PrasaranaPosyandu/Polindes/PKD **",
    "kodeOutput": "220901",
    "uraianOutput": "Tanah Posyandu/Polindes/PKD",
    "satuanOutput": "M2"
  },
  {
    "id": "out-220902",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.09",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/PrasaranaPosyandu/Polindes/PKD **",
    "kodeOutput": "220902",
    "uraianOutput": "Gedung/Bangunan Posyandu/Polindes/PKD",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-220903",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.09",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/PrasaranaPosyandu/Polindes/PKD **",
    "kodeOutput": "220903",
    "uraianOutput": "Meubelair Posyandu/Polindes/PKD",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-220904",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.09",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/PrasaranaPosyandu/Polindes/PKD **",
    "kodeOutput": "220904",
    "uraianOutput": "Peralatan Kesehatan Posyandu/Polindes/PKD",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-220905",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.02",
    "namaSubBidang": "Sub Bidang Kesehatan",
    "kodeKegiatan": "02.02.09",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/PrasaranaPosyandu/Polindes/PKD **",
    "kodeOutput": "220905",
    "uraianOutput": "Sarana Posyandu/Polindes/PKD Lainnya",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-230101",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.01",
    "namaKegiatan": "Pemeliharaan Jalan Desa",
    "kodeOutput": "230101",
    "uraianOutput": "Pemeliharaan Jalan Desa",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-230201",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.02",
    "namaKegiatan": "Pemeliharaan Jalan Lingkungan Pemukiman/Gang",
    "kodeOutput": "230201",
    "uraianOutput": "Pemeliharaan Jalan Lingkungan Permukiman/Gang",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-230301",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.03",
    "namaKegiatan": "Pemeliharaan Jalan Usaha Tani",
    "kodeOutput": "230301",
    "uraianOutput": "Jalan Usaha Tani",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-230401",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.04",
    "namaKegiatan": "Pemeliharaan Jembatan Desa",
    "kodeOutput": "230401",
    "uraianOutput": "Jembatan Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-230501",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.05",
    "namaKegiatan": "Pemeliharaan Prasarana Jalan Desa (Gorong-gorong/Selokan/Parit/Drainase dll)",
    "kodeOutput": "230501",
    "uraianOutput": "Pemeliharaan Prasarana Jalan Desa (Gorong-gorong, Selokan, Box/Slab Culvert, Drainase, dll)",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-230601",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.06",
    "namaKegiatan": "Pemeliharaan Gedung/Prasarana Balai Desa/Balai Kemasyarakatan",
    "kodeOutput": "230601",
    "uraianOutput": "Pemeliharaan Gedung Balai Desa/Balai Kemasyarakatan",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-230701",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.07",
    "namaKegiatan": "Pemeliharaan Pemakaman /Situs Bersejarah/Petilasan Milik Desa",
    "kodeOutput": "230701",
    "uraianOutput": "Pemeliharaan Pemakaman Milik Desa/Situs Bersejarah Milik Desa/Petilasan Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-230801",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.08",
    "namaKegiatan": "Pemeliharaan Embung Milik Desa",
    "kodeOutput": "230801",
    "uraianOutput": "Pemeliharaan Embung Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-230901",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.09",
    "namaKegiatan": "Pemeliharaan Monumen/Gapura/Batas Desa",
    "kodeOutput": "230901",
    "uraianOutput": "Pemeliharaan Monumen/Gapura/Batas Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-231001",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.10",
    "namaKegiatan": "Pembangunan/Rehabilitas/Peningkatan/Pengerasan Jalan Desa **)",
    "kodeOutput": "231001",
    "uraianOutput": "Jalan Desa",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-231002",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.10",
    "namaKegiatan": "Pembangunan/Rehabilitas/Peningkatan/Pengerasan Jalan Desa **)",
    "kodeOutput": "231002",
    "uraianOutput": "Rehabilitasi/Peningkatan/Pengerasan Jalan Desa",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-231101",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.11",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengerasan Jalan Lingkungan Permukiman **)",
    "kodeOutput": "231101",
    "uraianOutput": "Jalan Pemukiman/Gang",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-231102",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.11",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengerasan Jalan Lingkungan Permukiman **)",
    "kodeOutput": "231102",
    "uraianOutput": "Rehabilitasi/Peningkatan/Pengerasan Jalan Lingkungan Permukiman/ Gang",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-231201",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.12",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengerasan Jalan Usaha Tani **)",
    "kodeOutput": "231201",
    "uraianOutput": "Pembangunan Jalan Usaha Tani",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-231202",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.12",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengerasan Jalan Usaha Tani **)",
    "kodeOutput": "231202",
    "uraianOutput": "Rehabilitasi/Peningkatan/Pengerasan Jalan Usaha Tani",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-231301",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.13",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengerasan Jembatan Milik Desa **)",
    "kodeOutput": "231301",
    "uraianOutput": "Jembatan Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-231302",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.13",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengerasan Jembatan Milik Desa **)",
    "kodeOutput": "231302",
    "uraianOutput": "Rehabilitasi/Peningkatan Jembatan Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-231401",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.14",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Prasarana Jalan Desa (Gorong, selokan dll)",
    "kodeOutput": "231401",
    "uraianOutput": "Prasarana Jalan Desa (Gorong-gorong, Selokan, Box/Slab Culvert, Drainase, Prasarana Jalan lain)",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-231402",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.14",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Prasarana Jalan Desa (Gorong, selokan dll)",
    "kodeOutput": "231402",
    "uraianOutput": "Rehabilitasi/Peningkatan Prasarana Jalan Desa (Gorong-gorong, Selokan, Box Culvert, Drainase, dll)",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-231501",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.15",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Balai Desa/Balai Kemasyarakatan **)",
    "kodeOutput": "231501",
    "uraianOutput": "Gedung Balai Desa/Balai Kemasyarakatan",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-231502",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.15",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Balai Desa/Balai Kemasyarakatan **)",
    "kodeOutput": "231502",
    "uraianOutput": "Rehabilitasi/Peningkatan Balai Desa/Balai Kemasyarakatan",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-231601",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.16",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Pemakaman Milik Desa/Situs Bersejarah",
    "kodeOutput": "231601",
    "uraianOutput": "Pemakaman Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-231602",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.16",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Pemakaman Milik Desa/Situs Bersejarah",
    "kodeOutput": "231602",
    "uraianOutput": "Situs Bersejarah Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-231603",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.16",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Pemakaman Milik Desa/Situs Bersejarah",
    "kodeOutput": "231603",
    "uraianOutput": "Petilasan Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-231604",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.16",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Pemakaman Milik Desa/Situs Bersejarah",
    "kodeOutput": "231604",
    "uraianOutput": "Rehabilitasi/Peningkatan Pemakaman Milik Desa/Situs Bersejarah Milik Desa/Petilasan",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-231701",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.17",
    "namaKegiatan": "Pembuatan/Pemutakhiran Peta Wilayah dan Sosial Desa **)",
    "kodeOutput": "231701",
    "uraianOutput": "Peta Wilayah dan Sosial Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-231801",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.18",
    "namaKegiatan": "Penyusunan Dokumen Perencanaan Tata Ruang Desa",
    "kodeOutput": "231801",
    "uraianOutput": "Dokumen Perencanaan",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-231901",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.19",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Embung Desa **)",
    "kodeOutput": "231901",
    "uraianOutput": "Embung Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-231902",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.19",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Embung Desa **)",
    "kodeOutput": "231902",
    "uraianOutput": "Rehabilitasi/Peningkatan Embung Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-232001",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.20",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Monumen/Gapura/Batas Desa **)",
    "kodeOutput": "232001",
    "uraianOutput": "Monumen/Gapura/Batas Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-232002",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.20",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Monumen/Gapura/Batas Desa **)",
    "kodeOutput": "232002",
    "uraianOutput": "Rehabilitasi/Peningkatan Monumen/Gapura/Batas Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-232101",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.03",
    "namaSubBidang": "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    "kodeKegiatan": "02.03.21",
    "namaKegiatan": "Pengurukan Tanah dalam rangka mendukung Koperasi Desa Merah Putih (KDMP)",
    "kodeOutput": "232101",
    "uraianOutput": "Pengurukan Tanah dalam rangka mendukung Koperasi Desa Merah Putih (KDMP)",
    "satuanOutput": "M2"
  },
  {
    "id": "out-240101",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.01",
    "namaKegiatan": "Dukungan Pelaksanaan Program Pembangunan/Rehab Rumah Tidak Layak Huni GAKIN",
    "kodeOutput": "240101",
    "uraianOutput": "Jumlah Rumah Tidak Layak Huni (RTLH)",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-240201",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.02",
    "namaKegiatan": "Pemeliharaan Sumur Resapan Milik Desa",
    "kodeOutput": "240201",
    "uraianOutput": "Pemeliharaan Sumur Serapan",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-240301",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.03",
    "namaKegiatan": "Pemeliharaan Sumber Air Bersih Milik Desa (Mata Air, Penampung Air, Sumur Bor dll)",
    "kodeOutput": "240301",
    "uraianOutput": "Pemeliharaan Sumber Air Bersih",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-240401",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.04",
    "namaKegiatan": "Pemeliharaan Sambungan Air Bersih ke Rumah Tangga (Pipanisasi dll)",
    "kodeOutput": "240401",
    "uraianOutput": "Pemeliharaan Sambungan Air Bersih",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-240501",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.05",
    "namaKegiatan": "Pemeliharaan Sanitasi Pemukiman (Gorong-gorong, Selokan, Parit diluar Prasarana Jalan))",
    "kodeOutput": "240501",
    "uraianOutput": "Pemeliharaan Sanitasi",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-240601",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.06",
    "namaKegiatan": "Pemeliharaan Fasilitas Jamban Umum/MCK Umum dll",
    "kodeOutput": "240601",
    "uraianOutput": "Pemeliharaan Fasilitas Jamban Umum/MCK umum, dll",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-240701",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.07",
    "namaKegiatan": "Pemeliharaan Fasilitas Pengelolaan Sampah Desa (Penampungan,Bank Sampah, dll)",
    "kodeOutput": "240701",
    "uraianOutput": "Pemeliharaan Fasilitas Pengelolaan Sampah Desa/Permukiman (Penampungan Bank Sampah, dll)",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-240801",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.08",
    "namaKegiatan": "Pemeliharaan Sistem Pembuangan Air Limbah (Drainase, Air limbah Rumah Tangga)",
    "kodeOutput": "240801",
    "uraianOutput": "Pemeliharaan Sistem Pembuangan Air Limbah",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-240901",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.09",
    "namaKegiatan": "Pemeliharaan Taman/Taman Bermain Anak Milik Desa",
    "kodeOutput": "240901",
    "uraianOutput": "Pemeliharaan Taman/Taman Bermain Anak Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-241001",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.10",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sumur Resapan **)",
    "kodeOutput": "241001",
    "uraianOutput": "Sumur Resapan",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-241002",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.10",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sumur Resapan **)",
    "kodeOutput": "241002",
    "uraianOutput": "Rehabilitasi/Peningkatan Sumur Resapan",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-241101",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.11",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sumber Air Bersih Milik Desa **)",
    "kodeOutput": "241101",
    "uraianOutput": "Sumber Air Bersih Milik Desa (Mata Air/Tandon Penampungan Air Hujan/Sumur Bor, dll)",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-241102",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.11",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sumber Air Bersih Milik Desa **)",
    "kodeOutput": "241102",
    "uraianOutput": "Rehabilitasi/Peningkatan Sumber Air Bersih Milik Desa (Mata Air/Tandon/Sumur Bor, dll)",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-241201",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.12",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sambungan Air Bersih ke Rumah Tangga **)",
    "kodeOutput": "241201",
    "uraianOutput": "Sambungan Air Bersih ke Rumah Tangga (pipanisasi, dll)",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-241202",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.12",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sambungan Air Bersih ke Rumah Tangga **)",
    "kodeOutput": "241202",
    "uraianOutput": "Rehabilitasi/Peningkatan Sambungan Air Bersih ke Rumah Tangga (pipanisasi, dll)",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-241301",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.13",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sanitasi Permukiman **)",
    "kodeOutput": "241301",
    "uraianOutput": "Sanitasi Permukiman (Gorong-gorong, Selokan, Parit, dll., diluar prasarana jalan)",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-241302",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.13",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sanitasi Permukiman **)",
    "kodeOutput": "241302",
    "uraianOutput": "Rehabilitasi/Peningkatan Sanitasi Permukiman (Gorong-gorong, Selokan, Parit ,diluar prasarana jalan)",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-241401",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.14",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Fasilitas Jamban Umum/MCK umum, dll **)",
    "kodeOutput": "241401",
    "uraianOutput": "Fasilitas Jamban Umum/MCK umum, dll",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-241402",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.14",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Fasilitas Jamban Umum/MCK umum, dll **)",
    "kodeOutput": "241402",
    "uraianOutput": "Rehabilitasi/Peningkatan Fasilitas Jamban Umum/MCK umum, dll",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-241501",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.15",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Fasilitas Pengelolaan Sampah **)",
    "kodeOutput": "241501",
    "uraianOutput": "Fasilitas Pengelolaan Sampah Desa/Permukiman (Penampungan, Bank Sampah, dll)",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-241502",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.15",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Fasilitas Pengelolaan Sampah **)",
    "kodeOutput": "241502",
    "uraianOutput": "Rehabilitasi/Peningkatan Fasilitas Pengelolaan Sampah Desa/Permukiman (Penampungan, Bank Sampah,dll)",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-241601",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.16",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sistem Pembuangan Air Limbah **)",
    "kodeOutput": "241601",
    "uraianOutput": "Sistem Pembuangan Air Limbah (Drainase, Air limbah Rumah Tangga)",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-241602",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.16",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sistem Pembuangan Air Limbah **)",
    "kodeOutput": "241602",
    "uraianOutput": "Rehabilitasi/Peningkatan Sistem Pembuangan Air Limbah (Drainase, Air limbah Rumah Tangga)",
    "satuanOutput": "Meter (M)"
  },
  {
    "id": "out-241701",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.17",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Taman/Taman Bermain Anak Milik Desa **)",
    "kodeOutput": "241701",
    "uraianOutput": "Taman/Taman Bermain Anak Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-241702",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.04",
    "namaSubBidang": "Sub Bidang Kawasan Pemukiman",
    "kodeKegiatan": "02.04.17",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Taman/Taman Bermain Anak Milik Desa **)",
    "kodeOutput": "241702",
    "uraianOutput": "Rehabilitasi/Peningkatan Taman/Taman Bermain Anak Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-250101",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.05",
    "namaSubBidang": "Sub Bidang Kehutanan dan Lingkungan Hidup",
    "kodeKegiatan": "02.05.01",
    "namaKegiatan": "Pengelolaan Hutan Milik Desa",
    "kodeOutput": "250101",
    "uraianOutput": "Terselenggaranya Pengelolaan Hutan Milik Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-250201",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.05",
    "namaSubBidang": "Sub Bidang Kehutanan dan Lingkungan Hidup",
    "kodeKegiatan": "02.05.02",
    "namaKegiatan": "Pengelolaan Lingkungan Hidup Milik Desa",
    "kodeOutput": "250201",
    "uraianOutput": "Terselenggaranya Penghijauan Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-250202",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.05",
    "namaSubBidang": "Sub Bidang Kehutanan dan Lingkungan Hidup",
    "kodeKegiatan": "02.05.02",
    "namaKegiatan": "Pengelolaan Lingkungan Hidup Milik Desa",
    "kodeOutput": "250202",
    "uraianOutput": "Terselenggaranya Pengelolaan Lingkungan Hidup Desa Lainnya",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-250301",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.05",
    "namaSubBidang": "Sub Bidang Kehutanan dan Lingkungan Hidup",
    "kodeKegiatan": "02.05.03",
    "namaKegiatan": "Pelatihan/Sosialisasi/Penyuluhan/Penyadaran tentang LH danKehutanan **)",
    "kodeOutput": "250301",
    "uraianOutput": "Terselenggaranya Pelatihan/ Sosialisasi/Penyuluhan/Penyadaran tentang Lingkungan Hidup dan Kehutanan",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-260101",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.06",
    "namaSubBidang": "Sub Bidang Perhubungan, Komunikasi dan Informatika",
    "kodeKegiatan": "02.06.01",
    "namaKegiatan": "Pembuatan Rambu-rambu di Jalan Desa",
    "kodeOutput": "260101",
    "uraianOutput": "Rambu Jalan",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-260201",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.06",
    "namaSubBidang": "Sub Bidang Perhubungan, Komunikasi dan Informatika",
    "kodeKegiatan": "02.06.02",
    "namaKegiatan": "Penyelenggaraan Informasi Publik Desa (Poster, Baliho Dll)",
    "kodeOutput": "260201",
    "uraianOutput": "Poster/Baliho Informasi penetapan/LPJ APBDes untuk informasi kepada masyarakat",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-260301",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.06",
    "namaSubBidang": "Sub Bidang Perhubungan, Komunikasi dan Informatika",
    "kodeKegiatan": "02.06.03",
    "namaKegiatan": "Pengelolaan dan Pembuatan Jaringan/Instalasi Komunikasi dan Informasi Lokal Desa",
    "kodeOutput": "260301",
    "uraianOutput": "Pembuatan dan Pengelolaan Jaringan/Instalasi Komunikasi dan Informasi Lokal Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-260401",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.06",
    "namaSubBidang": "Sub Bidang Perhubungan, Komunikasi dan Informatika",
    "kodeKegiatan": "02.06.04",
    "namaKegiatan": "Pemeliharaan Sarana dan Prasarana Transportasi Desa",
    "kodeOutput": "260401",
    "uraianOutput": "Pemeliharaan Sarana dan Prasarana Transportasi Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-260501",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.06",
    "namaSubBidang": "Sub Bidang Perhubungan, Komunikasi dan Informatika",
    "kodeKegiatan": "02.06.05",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana & Prasarana Transportasi Desa",
    "kodeOutput": "260501",
    "uraianOutput": "Sarana dan Prasarana Transportasi Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-270101",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.07",
    "namaSubBidang": "Sub Bidang Energi dan Sumberdaya Mineral",
    "kodeKegiatan": "02.07.01",
    "namaKegiatan": "Pemeliharaan Sarana dan Prasarana Energi Alternatif Tingkat Desa",
    "kodeOutput": "270101",
    "uraianOutput": "Pemeliharaan Sarana dan Prasarana Energi Alternatif tingkat Desa",
    "satuanOutput": "Watt"
  },
  {
    "id": "out-270201",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.07",
    "namaSubBidang": "Sub Bidang Energi dan Sumberdaya Mineral",
    "kodeKegiatan": "02.07.02",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sarana & Prasarana Energi Alternatif Desa",
    "kodeOutput": "270201",
    "uraianOutput": "Sarana dan Prasarana Energi Alternatif tingkat Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-270202",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.07",
    "namaSubBidang": "Sub Bidang Energi dan Sumberdaya Mineral",
    "kodeKegiatan": "02.07.02",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sarana & Prasarana Energi Alternatif Desa",
    "kodeOutput": "270202",
    "uraianOutput": "Rehabilitasi/Peningkatan Sarana dan Prasarana Energi Alternatif tingkat Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-280101",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.08",
    "namaSubBidang": "Sub Bidang Pariwisata",
    "kodeKegiatan": "02.08.01",
    "namaKegiatan": "Pemeliharaan Sarana dan Prasarana Pariwisata Milik Desa",
    "kodeOutput": "280101",
    "uraianOutput": "Pemeliharaan Sarana dan Prasarana Pariwisata Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-280201",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.08",
    "namaSubBidang": "Sub Bidang Pariwisata",
    "kodeKegiatan": "02.08.02",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sarana dan Prasarana Pariwisata Milik **)",
    "kodeOutput": "280201",
    "uraianOutput": "Sarana dan Prasarana Pariwisata Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-280202",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.08",
    "namaSubBidang": "Sub Bidang Pariwisata",
    "kodeKegiatan": "02.08.02",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sarana dan Prasarana Pariwisata Milik **)",
    "kodeOutput": "280202",
    "uraianOutput": "Rehabilitasi/Peningkatan Sarana dan Prasarana Pariwisata Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-280301",
    "kodeBidang": "02",
    "namaBidang": "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    "kodeSubBidang": "02.08",
    "namaSubBidang": "Sub Bidang Pariwisata",
    "kodeKegiatan": "02.08.03",
    "namaKegiatan": "Pengembangan Pariwisata Tingkat Desa",
    "kodeOutput": "280301",
    "uraianOutput": "Terselenggaranya Pengembangan Pariwisata Tingkat Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-310101",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.01",
    "namaSubBidang": "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
    "kodeKegiatan": "03.01.01",
    "namaKegiatan": "Pengadaan/Penyelenggaraan Pos Keamanan Desa",
    "kodeOutput": "310101",
    "uraianOutput": "Pos Keamanan Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-310102",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.01",
    "namaSubBidang": "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
    "kodeKegiatan": "03.01.01",
    "namaKegiatan": "Pengadaan/Penyelenggaraan Pos Keamanan Desa",
    "kodeOutput": "310102",
    "uraianOutput": "Penyelenggaraan Pos Keamanan Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-310201",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.01",
    "namaSubBidang": "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
    "kodeKegiatan": "03.01.02",
    "namaKegiatan": "Penguatan & Peningkatan Kapasitas Tenaga Keamanan/Ketertiban oleh Pemdes",
    "kodeOutput": "310201",
    "uraianOutput": "Jumlah Peserta Pelatihan Tenaga Keamanan/Ketertiban Pemerintah Desa",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-310301",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.01",
    "namaSubBidang": "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
    "kodeKegiatan": "03.01.03",
    "namaKegiatan": "Koordinasi Pembinaan Keamanan, Ketertiban & Perlindungan Masy. Skala Lokal Desa",
    "kodeOutput": "310301",
    "uraianOutput": "Terselenggaranya Koordinasi Pembinaan Ketenteraman, Ketertiban, dan Pelindungan Masyarakat",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-310401",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.01",
    "namaSubBidang": "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
    "kodeKegiatan": "03.01.04",
    "namaKegiatan": "Persiapan Kesiapsiagaan/Tanggap Bencana Skala Lokal Desa",
    "kodeOutput": "310401",
    "uraianOutput": "Jumlah Peserta Pelatihan Kesiapsiagaan/Tanggap Bencana Skala Lokal Desa",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-310501",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.01",
    "namaSubBidang": "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
    "kodeKegiatan": "03.01.05",
    "namaKegiatan": "Penyediaan Pos Kesiapsiagaan Bencana Skala Lokal Desa",
    "kodeOutput": "310501",
    "uraianOutput": "Pos Kesiapsiagaan Bencana Skala Lokal Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-310601",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.01",
    "namaSubBidang": "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
    "kodeKegiatan": "03.01.06",
    "namaKegiatan": "Bantuan Hukum Untuk Aparatur Desa dan Masyarakat Miskin",
    "kodeOutput": "310601",
    "uraianOutput": "Jumlah Bantuan Hukum Untuk Aparatur Desa dan Masyarakat Miskin",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-310701",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.01",
    "namaSubBidang": "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
    "kodeKegiatan": "03.01.07",
    "namaKegiatan": "Pelatihan/Penyuluhan/Sosialisasi kepada Masy. di Bid. Hukum & Pelindungan Masy.",
    "kodeOutput": "310701",
    "uraianOutput": "Jumlah Peserta Pelatihan/Penyuluhan/Sosialisasi kepada Masyarakat di Bidang Hukum dan Linmas",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-319001",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.01",
    "namaSubBidang": "Sub Bidang Ketenteraman, Ketertiban Umum dan Perlindungan Masyarakat",
    "kodeKegiatan": "03.01.90",
    "namaKegiatan": "Penyediaan Insentif/Operasional Linmas",
    "kodeOutput": "319001",
    "uraianOutput": "Operasional Linmas",
    "satuanOutput": "OB (Orang/Bulan)"
  },
  {
    "id": "out-320101",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.02",
    "namaSubBidang": "Sub Bidang Kebudayaan dan Keagamaan",
    "kodeKegiatan": "03.02.01",
    "namaKegiatan": "Pembinaan Group Kesenian dan Kebudayaan Tingkat Desa",
    "kodeOutput": "320101",
    "uraianOutput": "Terselenggaranya Pembinaan Group Kesenian dan Kebudayaan Tingkat Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-320201",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.02",
    "namaSubBidang": "Sub Bidang Kebudayaan dan Keagamaan",
    "kodeKegiatan": "03.02.02",
    "namaKegiatan": "Pengiriman Kontingen Group Kesenian & Kebudayaan (Wakil Desa tkt. Kec/Kab/Kot)",
    "kodeOutput": "320201",
    "uraianOutput": "Jumlah Frekuensi Pengiriman Kontingen Group Kesenian dan Kebudayaan",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-320301",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.02",
    "namaSubBidang": "Sub Bidang Kebudayaan dan Keagamaan",
    "kodeKegiatan": "03.02.03",
    "namaKegiatan": "Penyelenggaraan Festival Kesenian, Adat/Kebudayaan, dan Keagamaan (HUT RI, Raya Keagamaan dll)",
    "kodeOutput": "320301",
    "uraianOutput": "Jumlah Frekuensi Penyelenggaraan Festival Kesenian, Adat/Kebudayaan, dan Keagamaan",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-320401",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.02",
    "namaSubBidang": "Sub Bidang Kebudayaan dan Keagamaan",
    "kodeKegiatan": "03.02.04",
    "namaKegiatan": "Pemeliharaan Sarana Prasarana Kebudayaan, Rumah Adat dan Keagamaan Milik Desa",
    "kodeOutput": "320401",
    "uraianOutput": "Pemeliharaan Sarana dan Prasarana Kebudayaan/Rumah Adat/Keagamaan Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-320501",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.02",
    "namaSubBidang": "Sub Bidang Kebudayaan dan Keagamaan",
    "kodeKegiatan": "03.02.05",
    "namaKegiatan": "Pembangunan/Rehabilitasi Sarana Prasarana Kebudayaan/Rumah Adat/Kegamaan Milik Desa **)",
    "kodeOutput": "320501",
    "uraianOutput": "Sarana dan Prasarana Kebudayaan/Rumah Adat/Keagamaan Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-320502",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.02",
    "namaSubBidang": "Sub Bidang Kebudayaan dan Keagamaan",
    "kodeKegiatan": "03.02.05",
    "namaKegiatan": "Pembangunan/Rehabilitasi Sarana Prasarana Kebudayaan/Rumah Adat/Kegamaan Milik Desa **)",
    "kodeOutput": "320502",
    "uraianOutput": "Rehabilitasi/Peningkatan Sarana dan Prasarana Kebudayaan/Rumah Adat/Keagamaan Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-329001",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.02",
    "namaSubBidang": "Sub Bidang Kebudayaan dan Keagamaan",
    "kodeKegiatan": "03.02.90",
    "namaKegiatan": "Penyuluhan dan Pendampingan Keagamaan",
    "kodeOutput": "329001",
    "uraianOutput": "Insentif Pengajar Keagamaan",
    "satuanOutput": "OB (Orang/Bulan)"
  },
  {
    "id": "out-329002",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.02",
    "namaSubBidang": "Sub Bidang Kebudayaan dan Keagamaan",
    "kodeKegiatan": "03.02.90",
    "namaKegiatan": "Penyuluhan dan Pendampingan Keagamaan",
    "kodeOutput": "329002",
    "uraianOutput": "Jumlah Peserta Pelatihan/Penyuluhan kepada Masyarakat di Bidang Keagamaan",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-330101",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.03",
    "namaSubBidang": "Sub Bidang Kepemudaan dan Olahraga",
    "kodeKegiatan": "03.03.01",
    "namaKegiatan": "Pengiriman Kontingen Kepemudaan & Olahraga Sebagai Wakil Desa tkt Kec/Kab/Kota",
    "kodeOutput": "330101",
    "uraianOutput": "Jumlah Frekuensi Pengiriman Kontingen Kepemudaan dan Olah Raga",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-330201",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.03",
    "namaSubBidang": "Sub Bidang Kepemudaan dan Olahraga",
    "kodeKegiatan": "03.03.02",
    "namaKegiatan": "Penyelenggaraan Pelatihan Kepemudaan Tingkat Desa",
    "kodeOutput": "330201",
    "uraianOutput": "Jumlah Peserta Pelatihan kepemudaan (Kepemudaan, Penyadaran Wawasan Kebangsaan, dll) tingkat Desa",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-330301",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.03",
    "namaSubBidang": "Sub Bidang Kepemudaan dan Olahraga",
    "kodeKegiatan": "03.03.03",
    "namaKegiatan": "Penyelenggaraan Festival/Lomba Kepemudaan dan Olahraga Tingkat Desa",
    "kodeOutput": "330301",
    "uraianOutput": "Jumlah Frekuensi Penyelenggaraan Festival/Lomba Kepemudaan dan Olahraga tingkat Desa",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-330401",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.03",
    "namaSubBidang": "Sub Bidang Kepemudaan dan Olahraga",
    "kodeKegiatan": "03.03.04",
    "namaKegiatan": "Pemeliharaan Sarana dan Prasarana Kepemudaan dan Olahraga Milik Desa",
    "kodeOutput": "330401",
    "uraianOutput": "Pemeliharaan Sarana dan Prasarana Kepemudaan dan Olah Raga Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-330501",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.03",
    "namaSubBidang": "Sub Bidang Kepemudaan dan Olahraga",
    "kodeKegiatan": "03.03.05",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sarana dan Prasarana Kepemudaan & Olahraga Milik Desa",
    "kodeOutput": "330501",
    "uraianOutput": "Sarana dan Prasarana Kepemudaan dan Olah Raga Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-330502",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.03",
    "namaSubBidang": "Sub Bidang Kepemudaan dan Olahraga",
    "kodeKegiatan": "03.03.05",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Sarana dan Prasarana Kepemudaan & Olahraga Milik Desa",
    "kodeOutput": "330502",
    "uraianOutput": "Rehabilitasi/Peningkatan Sarana dan Prasarana Kepemudaan dan Olah Raga Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-330601",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.03",
    "namaSubBidang": "Sub Bidang Kepemudaan dan Olahraga",
    "kodeKegiatan": "03.03.06",
    "namaKegiatan": "Pembinaan Karang Taruna/Klub Kepemudaan/Olahraga Tingkat Desa",
    "kodeOutput": "330601",
    "uraianOutput": "Terselenggaranya Pembinaan Karang Taruna/Klub Kepemudaan/Klub Olah raga",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-340101",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.04",
    "namaSubBidang": "Sub Bidang Kelembagaan Masyarakat",
    "kodeKegiatan": "03.04.01",
    "namaKegiatan": "Pembinaan Lembaga Adat",
    "kodeOutput": "340101",
    "uraianOutput": "Terselenggaranya Pembinaan Lembaga Adat",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-340201",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.04",
    "namaSubBidang": "Sub Bidang Kelembagaan Masyarakat",
    "kodeKegiatan": "03.04.02",
    "namaKegiatan": "Pembinaan LKMD/LPM/LPMD",
    "kodeOutput": "340201",
    "uraianOutput": "Terselenggaranya Pembinaan LKMD/LPM/LPMD",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-340301",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.04",
    "namaSubBidang": "Sub Bidang Kelembagaan Masyarakat",
    "kodeKegiatan": "03.04.03",
    "namaKegiatan": "Pembinaan PKK",
    "kodeOutput": "340301",
    "uraianOutput": "Terselenggaranya Pembinaan PKK",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-340401",
    "kodeBidang": "03",
    "namaBidang": "BIDANG PEMBINAAN KEMASYARAKATAN",
    "kodeSubBidang": "03.04",
    "namaSubBidang": "Sub Bidang Kelembagaan Masyarakat",
    "kodeKegiatan": "03.04.04",
    "namaKegiatan": "Pelatihan Pembinaan Lembaga Kemasyarakatan",
    "kodeOutput": "340401",
    "uraianOutput": "Jumlah Peserta Pelatihan Pembinaan Lembaga Kemasyarakatan",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-410101",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.01",
    "namaSubBidang": "Sub Bidang Kelautan dan Perikanan",
    "kodeKegiatan": "04.01.01",
    "namaKegiatan": "Pemeliharaan Karamba/Kolam Perikanan Darat Milik Desa",
    "kodeOutput": "410101",
    "uraianOutput": "Pemeliharaan Karamba (darat/laut) dan Kolam Perikanan Darat Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-410201",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.01",
    "namaSubBidang": "Sub Bidang Kelautan dan Perikanan",
    "kodeKegiatan": "04.01.02",
    "namaKegiatan": "Pemeliharaan Pelabuhan Perikanan Sungai/Kecil Milik Desa",
    "kodeOutput": "410201",
    "uraianOutput": "Pemeliharaan Pelabuhan Perikanan Sungai/Kecil Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-410301",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.01",
    "namaSubBidang": "Sub Bidang Kelautan dan Perikanan",
    "kodeKegiatan": "04.01.03",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Karamba/Kolam Perikanan Darat Milik Desa",
    "kodeOutput": "410301",
    "uraianOutput": "Karamba (darat/laut) Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-410302",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.01",
    "namaSubBidang": "Sub Bidang Kelautan dan Perikanan",
    "kodeKegiatan": "04.01.03",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Karamba/Kolam Perikanan Darat Milik Desa",
    "kodeOutput": "410302",
    "uraianOutput": "Kolam Perikanan Darat Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-410303",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.01",
    "namaSubBidang": "Sub Bidang Kelautan dan Perikanan",
    "kodeKegiatan": "04.01.03",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Karamba/Kolam Perikanan Darat Milik Desa",
    "kodeOutput": "410303",
    "uraianOutput": "Rehabilitasi/Peningkatan Karamba (darat/laut) dan Kolam Perikanan Darat Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-410401",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.01",
    "namaSubBidang": "Sub Bidang Kelautan dan Perikanan",
    "kodeKegiatan": "04.01.04",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Pelabuhan Perikanan Sungai/Kecil Milik Desa",
    "kodeOutput": "410401",
    "uraianOutput": "Pelabuhan Perikanan Sungai/Kecil Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-410402",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.01",
    "namaSubBidang": "Sub Bidang Kelautan dan Perikanan",
    "kodeKegiatan": "04.01.04",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Pelabuhan Perikanan Sungai/Kecil Milik Desa",
    "kodeOutput": "410402",
    "uraianOutput": "Rehabilitasi/Peningkatan Pelabuhan Perikanan Sungai/Kecil Milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-410501",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.01",
    "namaSubBidang": "Sub Bidang Kelautan dan Perikanan",
    "kodeKegiatan": "04.01.05",
    "namaKegiatan": "Bantuan Perikanan (Bibit/Pakan/dll)",
    "kodeOutput": "410501",
    "uraianOutput": "Bantuan Perikanan (Bibit/Pakan/dst)",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-410601",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.01",
    "namaSubBidang": "Sub Bidang Kelautan dan Perikanan",
    "kodeKegiatan": "04.01.06",
    "namaKegiatan": "Bimtek/Pelatihan/Pengenalan TTG untuk Perikanan Darat/Nelayan **)",
    "kodeOutput": "410601",
    "uraianOutput": "Jumlah Peserta Pelatihan/Bimtek/Pengenalan Teknologi Tepat Guna untuk Perikanan Darat/Nelayan",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-420101",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.02",
    "namaSubBidang": "Sub Bidang Pertanian dan Peternakan",
    "kodeKegiatan": "04.02.01",
    "namaKegiatan": "Peningkatan Produksi Tanaman Pangan (alat produksi/pengelolaan/penggilingan)",
    "kodeOutput": "420101",
    "uraianOutput": "Jumlah alat produksi dan pengolahan pertanian yang diserahkan",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-420201",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.02",
    "namaSubBidang": "Sub Bidang Pertanian dan Peternakan",
    "kodeKegiatan": "04.02.02",
    "namaKegiatan": "Peningkatan Produksi Peternakan (alat produksi/pengelolaan/kandang)",
    "kodeOutput": "420201",
    "uraianOutput": "Jumlah alat produksi dan pengolahan peternakan yang diserahkan",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-420301",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.02",
    "namaSubBidang": "Sub Bidang Pertanian dan Peternakan",
    "kodeKegiatan": "04.02.03",
    "namaKegiatan": "Penguatan Ketahanan Pangan Tingkat Desa (Lumbung Desa dll)",
    "kodeOutput": "420301",
    "uraianOutput": "Lumbung Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-420302",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.02",
    "namaSubBidang": "Sub Bidang Pertanian dan Peternakan",
    "kodeKegiatan": "04.02.03",
    "namaKegiatan": "Penguatan Ketahanan Pangan Tingkat Desa (Lumbung Desa dll)",
    "kodeOutput": "420302",
    "uraianOutput": "Pengelolaan dan Pemeliharaan Lumbung Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-420303",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.02",
    "namaSubBidang": "Sub Bidang Pertanian dan Peternakan",
    "kodeKegiatan": "04.02.03",
    "namaKegiatan": "Penguatan Ketahanan Pangan Tingkat Desa (Lumbung Desa dll)",
    "kodeOutput": "420303",
    "uraianOutput": "Pengelolaan Kebun Pangan Perempuan",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-420401",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.02",
    "namaSubBidang": "Sub Bidang Pertanian dan Peternakan",
    "kodeKegiatan": "04.02.04",
    "namaKegiatan": "Pemeliharaan Saluran Irigasi Tersier/Sederhana",
    "kodeOutput": "420401",
    "uraianOutput": "Pemeliharaan Saluran Irigasi Tersier/Sederhana",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-420501",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.02",
    "namaSubBidang": "Sub Bidang Pertanian dan Peternakan",
    "kodeKegiatan": "04.02.05",
    "namaKegiatan": "Pelatihan/Bimtek/Pengenalan Teknologi Tepat Guna untuk Pertanian/Peternakan",
    "kodeOutput": "420501",
    "uraianOutput": "Jumlah Peserta Pelatihan/Bimtek/Pengenalan Teknologi Tepat Guna untuk Pertanian/Peternakan",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-420601",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.02",
    "namaSubBidang": "Sub Bidang Pertanian dan Peternakan",
    "kodeKegiatan": "04.02.06",
    "namaKegiatan": "Pembangunan/Rehabilitasi/Peningkatan Saluran Irigasi Tersier/Sederhana",
    "kodeOutput": "420601",
    "uraianOutput": "Saluran Irigasi Tersier/Sederhana",
    "satuanOutput": "Meter"
  },
  {
    "id": "out-430101",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.03",
    "namaSubBidang": "Sub Bidang Peningkatan Kapasitas Aparatur Desa",
    "kodeKegiatan": "04.03.01",
    "namaKegiatan": "Peningkatan Kapasitas Kepala Desa",
    "kodeOutput": "430101",
    "uraianOutput": "Jumlah Frekuensi Peningkatan kapasitas kepala Desa",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-430201",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.03",
    "namaSubBidang": "Sub Bidang Peningkatan Kapasitas Aparatur Desa",
    "kodeKegiatan": "04.03.02",
    "namaKegiatan": "Peningkatan Kapasitas Perangkat Desa",
    "kodeOutput": "430201",
    "uraianOutput": "Jumlah Peserta Peningkatan kapasitas perangkat Desa",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-430301",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.03",
    "namaSubBidang": "Sub Bidang Peningkatan Kapasitas Aparatur Desa",
    "kodeKegiatan": "04.03.03",
    "namaKegiatan": "Peningkatan Kapasitas BPD",
    "kodeOutput": "430301",
    "uraianOutput": "Jumlah Peserta Peningkatan kapasitas BPD",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-440101",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.04",
    "namaSubBidang": "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
    "kodeKegiatan": "04.04.01",
    "namaKegiatan": "Pelatihan dan Penyuluhan Pemberdayaan Perempuan",
    "kodeOutput": "440101",
    "uraianOutput": "Jumlah Frekuensi Pelatihan/Penyuluhan Pemberdayaan Perempuan",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-440102",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.04",
    "namaSubBidang": "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
    "kodeKegiatan": "04.04.01",
    "namaKegiatan": "Pelatihan dan Penyuluhan Pemberdayaan Perempuan",
    "kodeOutput": "440102",
    "uraianOutput": "Penyelenggaraan Pemberdayaan dan Perlindungan Perempuan",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-440201",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.04",
    "namaSubBidang": "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
    "kodeKegiatan": "04.04.02",
    "namaKegiatan": "Pelatihan dan Penyuluhan Perlindungan Anak",
    "kodeOutput": "440201",
    "uraianOutput": "Jumlah Frekuensi Pelatihan/Penyuluhan Perlindungan Anak",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-440202",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.04",
    "namaSubBidang": "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
    "kodeKegiatan": "04.04.02",
    "namaKegiatan": "Pelatihan dan Penyuluhan Perlindungan Anak",
    "kodeOutput": "440202",
    "uraianOutput": "Penyelenggaraan Pelatihan Pemenuhan Hak dan Perlindungan Khusus Anak",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-440301",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.04",
    "namaSubBidang": "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
    "kodeKegiatan": "04.04.03",
    "namaKegiatan": "Pelatihan dan Penguatan Penyandang Difabel (Penyandang Disabilitas)",
    "kodeOutput": "440301",
    "uraianOutput": "Jumlah Frekuensi Pelatihan dan Penguatan Penyandang Difabel (penyandang disabilitas)",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-440302",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.04",
    "namaSubBidang": "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
    "kodeKegiatan": "04.04.03",
    "namaKegiatan": "Pelatihan dan Penguatan Penyandang Difabel (Penyandang Disabilitas)",
    "kodeOutput": "440302",
    "uraianOutput": "Penyelenggaraan Pelatihan dan Penguatan Penyandang Difabel (Penyandang Disabilitas)",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-440401",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.04",
    "namaSubBidang": "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
    "kodeKegiatan": "04.04.04",
    "namaKegiatan": "Pengelolaan Ruang Bersama Indonesia (RBI)",
    "kodeOutput": "440401",
    "uraianOutput": "Penyelenggaraan Ruang Bersama Indonesia (RBI)",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-440402",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.04",
    "namaSubBidang": "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
    "kodeKegiatan": "04.04.04",
    "namaKegiatan": "Pengelolaan Ruang Bersama Indonesia (RBI)",
    "kodeOutput": "440402",
    "uraianOutput": "Penyusunan Rencana Aksi RBI",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-450101",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.05",
    "namaSubBidang": "Sub Bidang Koperasi, Usaha Micro Kecil dan Menengah (UMKM)",
    "kodeKegiatan": "04.05.01",
    "namaKegiatan": "Pelatihan Manajemen Koperasi/KUD/UMKM",
    "kodeOutput": "450101",
    "uraianOutput": "Jumlah Peserta Pelatihan Manajemen Pengelolaan Koperasi/ KUD/ UMKM",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-450201",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.05",
    "namaSubBidang": "Sub Bidang Koperasi, Usaha Micro Kecil dan Menengah (UMKM)",
    "kodeKegiatan": "04.05.02",
    "namaKegiatan": "Pengembangan Sarana Prasarana Usaha Mikro, Kecil, Menengah dan Koperasi",
    "kodeOutput": "450201",
    "uraianOutput": "Terselenggaranya Pengembangan Sarana Prasarana Usaha Mikro, Kecil dan Menengah serta Koperasi",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-450301",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.05",
    "namaSubBidang": "Sub Bidang Koperasi, Usaha Micro Kecil dan Menengah (UMKM)",
    "kodeKegiatan": "04.05.03",
    "namaKegiatan": "Pengadaan Teknologi Tepat Guna Untuk Pengembangan Ekonomi Pedesaan Non Pertanian",
    "kodeOutput": "450301",
    "uraianOutput": "Pengadaan Teknologi Tepat Guna untuk Pengembangan Ekonomi Pedesaan Non-Pertanian",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-460101",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.06",
    "namaSubBidang": "Sub Bidang Dukungan Penanaman Modal",
    "kodeKegiatan": "04.06.01",
    "namaKegiatan": "Pembentukan BUM Desa (Persiapan dan Pembentukan Awal BUMDesa)",
    "kodeOutput": "460101",
    "uraianOutput": "Persiapan dan Pembentukan Awal BUM Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-460201",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.06",
    "namaSubBidang": "Sub Bidang Dukungan Penanaman Modal",
    "kodeKegiatan": "04.06.02",
    "namaKegiatan": "Pelatihan Pengelolaan BUM Desa (Pelatihan yg dilaksanakan oleh Pemdes)",
    "kodeOutput": "460201",
    "uraianOutput": "Jumlah Peserta Pelatihan Pengelolaan BUM Desa (Dilaksanakan Desa)",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-470101",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.07",
    "namaSubBidang": "Sub Bidang Perdagangan dan Perindustrian",
    "kodeKegiatan": "04.07.01",
    "namaKegiatan": "Pemeliharaan Pasar Desa/Kios Milik Desa",
    "kodeOutput": "470101",
    "uraianOutput": "Pemeliharaan Pasar Desa/Kios milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-470201",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.07",
    "namaSubBidang": "Sub Bidang Perdagangan dan Perindustrian",
    "kodeKegiatan": "04.07.02",
    "namaKegiatan": "Pembangunan/Rehab Pasar Desa/Kios Milik Desa",
    "kodeOutput": "470201",
    "uraianOutput": "Pasar Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-470202",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.07",
    "namaSubBidang": "Sub Bidang Perdagangan dan Perindustrian",
    "kodeKegiatan": "04.07.02",
    "namaKegiatan": "Pembangunan/Rehab Pasar Desa/Kios Milik Desa",
    "kodeOutput": "470202",
    "uraianOutput": "Kios milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-470203",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.07",
    "namaSubBidang": "Sub Bidang Perdagangan dan Perindustrian",
    "kodeKegiatan": "04.07.02",
    "namaKegiatan": "Pembangunan/Rehab Pasar Desa/Kios Milik Desa",
    "kodeOutput": "470203",
    "uraianOutput": "Rehabilitasi/Peningkatan Pasar Desa/Kios milik Desa",
    "satuanOutput": "Unit"
  },
  {
    "id": "out-470301",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.07",
    "namaSubBidang": "Sub Bidang Perdagangan dan Perindustrian",
    "kodeKegiatan": "04.07.03",
    "namaKegiatan": "Pengembangan Industri Kecil Tingkat Desa",
    "kodeOutput": "470301",
    "uraianOutput": "Terselenggaranya Pengembangan Industri kecil level Desa",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-470401",
    "kodeBidang": "04",
    "namaBidang": "BIDANG PEMBERDAYAAN MASYARAKAT",
    "kodeSubBidang": "04.07",
    "namaSubBidang": "Sub Bidang Perdagangan dan Perindustrian",
    "kodeKegiatan": "04.07.04",
    "namaKegiatan": "Pembentukan/Fasilitasi/Pelatihan/Pendampingan kelompok usaha ekonomi produktif",
    "kodeOutput": "470401",
    "uraianOutput": "Terselenggaranya Pembentukan/Fasilitasi/Pelatihan/Pendampingan kelompok usaha ekonomi produktif",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-510001",
    "kodeBidang": "05",
    "namaBidang": "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK DESA",
    "kodeSubBidang": "05.01",
    "namaSubBidang": "Sub Bidang Penanggulangan Bencana",
    "kodeKegiatan": "05.01.00",
    "namaKegiatan": "Kegiatan Penanggulangan Bencana",
    "kodeOutput": "510001",
    "uraianOutput": "Sarana prasarana tanggap darurat bencana",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-510002",
    "kodeBidang": "05",
    "namaBidang": "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK DESA",
    "kodeSubBidang": "05.01",
    "namaSubBidang": "Sub Bidang Penanggulangan Bencana",
    "kodeKegiatan": "05.01.00",
    "namaKegiatan": "Kegiatan Penanggulangan Bencana",
    "kodeOutput": "510002",
    "uraianOutput": "Perlengkapan kesehatan tanggap darurat bencana",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-510003",
    "kodeBidang": "05",
    "namaBidang": "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK DESA",
    "kodeSubBidang": "05.01",
    "namaSubBidang": "Sub Bidang Penanggulangan Bencana",
    "kodeKegiatan": "05.01.00",
    "namaKegiatan": "Kegiatan Penanggulangan Bencana",
    "kodeOutput": "510003",
    "uraianOutput": "Terselenggaranya pelayanan tanggap darurat bencana",
    "satuanOutput": "Paket"
  },
  {
    "id": "out-520001",
    "kodeBidang": "05",
    "namaBidang": "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK DESA",
    "kodeSubBidang": "05.02",
    "namaSubBidang": "Sub Bidang Keadaan Darurat",
    "kodeKegiatan": "05.02.00",
    "namaKegiatan": "Penanganan Keadaan Darurat",
    "kodeOutput": "520001",
    "uraianOutput": "Jumlah Kejadian Keadaan Darurat",
    "satuanOutput": "Kali"
  },
  {
    "id": "out-530001",
    "kodeBidang": "05",
    "namaBidang": "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK DESA",
    "kodeSubBidang": "05.03",
    "namaSubBidang": "Sub Bidang Keadaan Mendesak",
    "kodeKegiatan": "05.03.00",
    "namaKegiatan": "Penanganan Keadaan Mendesak",
    "kodeOutput": "530001",
    "uraianOutput": "Bantuan Langsung Tunai (BLT)",
    "satuanOutput": "KK"
  },
  {
    "id": "out-530002",
    "kodeBidang": "05",
    "namaBidang": "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK DESA",
    "kodeSubBidang": "05.03",
    "namaSubBidang": "Sub Bidang Keadaan Mendesak",
    "kodeKegiatan": "05.03.00",
    "namaKegiatan": "Penanganan Keadaan Mendesak",
    "kodeOutput": "530002",
    "uraianOutput": "Bantuan Bahan Pangan",
    "satuanOutput": "KK"
  },
  {
    "id": "out-530003",
    "kodeBidang": "05",
    "namaBidang": "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK DESA",
    "kodeSubBidang": "05.03",
    "namaSubBidang": "Sub Bidang Keadaan Mendesak",
    "kodeKegiatan": "05.03.00",
    "namaKegiatan": "Penanganan Keadaan Mendesak",
    "kodeOutput": "530003",
    "uraianOutput": "Bantuan Pendidikan",
    "satuanOutput": "Orang"
  },
  {
    "id": "out-530004",
    "kodeBidang": "05",
    "namaBidang": "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK DESA",
    "kodeSubBidang": "05.03",
    "namaSubBidang": "Sub Bidang Keadaan Mendesak",
    "kodeKegiatan": "05.03.00",
    "namaKegiatan": "Penanganan Keadaan Mendesak",
    "kodeOutput": "530004",
    "uraianOutput": "Bantuan Pengobatan",
    "satuanOutput": "Orang"
  }
];

const LOCAL_STORAGE_KEY_OUTPUT = "desa_cimanggu_kode_rekening_list_v1";
const LOCAL_STORAGE_KEY_KEGIATAN = "desa_cimanggu_kode_kegiatan_list_v1";
const LOCAL_STORAGE_KEY_SUMBER_DANA = "desa_cimanggu_sumber_dana_list_v1";
const LOCAL_STORAGE_KEY_KOROLARI = "desa_cimanggu_korolari_list_v1";
const LOCAL_STORAGE_KEY_REKENING_APBDES = "desa_cimanggu_rekening_apbdes_list_v1";

export const CURRENT_PARAM_SCHEMA_VERSION = "2026.12.03-bogor-v2";

function upgradeBuiltInListIfNeeded<T extends { id: string; isCustom?: boolean }>(
  storageKey: string,
  defaults: T[]
): { list: T[]; raw: string | null } {
  if (typeof window === "undefined") return { list: defaults, raw: null };
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return { list: defaults, raw: null };
    const parsed = JSON.parse(raw) as T[];
    if (!Array.isArray(parsed) || parsed.length === 0) return { list: defaults, raw };
    const verKey = `${storageKey}_schema_ver`;
    if (localStorage.getItem(verKey) === CURRENT_PARAM_SCHEMA_VERSION) {
      return { list: parsed, raw };
    }
    const customItems = parsed.filter((item) => item && item.isCustom === true);
    const defaultIds = new Set(defaults.map((d) => d.id));
    const merged = [...defaults, ...customItems.filter((c) => !defaultIds.has(c.id))];
    const nextRaw = JSON.stringify(merged);
    localStorage.setItem(storageKey, nextRaw);
    localStorage.setItem(verKey, CURRENT_PARAM_SCHEMA_VERSION);
    return { list: merged, raw: nextRaw };
  } catch {
    return { list: defaults, raw: null };
  }
}


// Module-level memoized caches keyed by raw localStorage string (menghindari JSON.parse & localeCompare berulang)
let outputCache: { raw: string | null; value: KodeRekeningItem[] } | null = null;
let kegiatanCache: { raw: string | null; value: KodeKegiatanItem[]; byCode: Map<string, KodeKegiatanItem> } | null = null;
let sumberDanaCache: { raw: string | null; value: SumberDanaItem[] } | null = null;
let korolariCache: { raw: string | null; value: KorolariItem[] } | null = null;
let rekeningCache: { raw: string | null; value: RekeningApbdesItem[]; byCode: Map<string, RekeningApbdesItem>; belanjaLevel4: RekeningApbdesItem[] } | null = null;

function buildKegiatanMap(items: KodeKegiatanItem[]): Map<string, KodeKegiatanItem> {
  const map = new Map<string, KodeKegiatanItem>();
  for (const it of items) {
    if (it.kodeKegiatan) map.set(it.kodeKegiatan, it);
  }
  return map;
}

function buildRekeningIndices(items: RekeningApbdesItem[]) {
  const byCode = new Map<string, RekeningApbdesItem>();
  const belanjaLevel4: RekeningApbdesItem[] = [];
  for (const it of items) {
    if (it.kode) {
      byCode.set(it.kode, it);
      byCode.set(it.kode.replace(/\.$/, ""), it);
    }
    if (it.kategoriAkun === "5. BELANJA" && it.level >= 4) {
      belanjaLevel4.push(it);
    }
  }
  belanjaLevel4.sort((a, b) => a.kode.localeCompare(b.kode, undefined, { numeric: true }));
  return { byCode, belanjaLevel4 };
}

// 1. Kode Output
export function getSavedKodeRekeningList(): KodeRekeningItem[] {
  if (typeof window === "undefined") return INITIAL_KODE_REKENING_LIST;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY_OUTPUT);
    const ver = localStorage.getItem(`${LOCAL_STORAGE_KEY_OUTPUT}_schema_ver`);
    if (outputCache && outputCache.raw === raw && (!raw || ver === CURRENT_PARAM_SCHEMA_VERSION)) {
      return outputCache.value;
    }
    const upgraded = upgradeBuiltInListIfNeeded(LOCAL_STORAGE_KEY_OUTPUT, INITIAL_KODE_REKENING_LIST);
    outputCache = { raw: upgraded.raw, value: upgraded.list };
    return upgraded.list;
  } catch (err) {
    console.error("Failed to parse saved kode output", err);
    return INITIAL_KODE_REKENING_LIST;
  }
}

export function saveKodeRekeningList(items: KodeRekeningItem[]): void {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(items);
    localStorage.setItem(LOCAL_STORAGE_KEY_OUTPUT, raw);
    outputCache = { raw, value: items };
  } catch (err) { console.error(err); }
}

export function resetKodeRekeningListToDefault(): KodeRekeningItem[] {
  if (typeof window === "undefined") return INITIAL_KODE_REKENING_LIST;
  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY_OUTPUT);
    outputCache = { raw: null, value: INITIAL_KODE_REKENING_LIST };
  } catch (err) { console.error(err); }
  return INITIAL_KODE_REKENING_LIST;
}

// 2. Kode Kegiatan (auto-enrich dengan parameter standar baru tanpa menghapus entri kustom user)
export function getSavedKodeKegiatanList(): KodeKegiatanItem[] {
  if (typeof window === "undefined") return INITIAL_KODE_KEGIATAN_LIST;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY_KEGIATAN);
    const ver = localStorage.getItem(`${LOCAL_STORAGE_KEY_KEGIATAN}_schema_ver`);
    if (kegiatanCache && kegiatanCache.raw === raw && (!raw || ver === CURRENT_PARAM_SCHEMA_VERSION)) {
      return kegiatanCache.value;
    }
    const upgraded = upgradeBuiltInListIfNeeded(LOCAL_STORAGE_KEY_KEGIATAN, INITIAL_KODE_KEGIATAN_LIST);
    const sorted = [...upgraded.list].sort((a, b) =>
      a.kodeKegiatan.localeCompare(b.kodeKegiatan, undefined, { numeric: true })
    );
    kegiatanCache = { raw: upgraded.raw, value: sorted, byCode: buildKegiatanMap(sorted) };
    return sorted;
  } catch (err) {
    console.error("Failed to parse saved kode kegiatan", err);
    return INITIAL_KODE_KEGIATAN_LIST;
  }
}

export function getSavedKodeKegiatanMap(): Map<string, KodeKegiatanItem> {
  const list = getSavedKodeKegiatanList();
  if (kegiatanCache && kegiatanCache.value === list) return kegiatanCache.byCode;
  return buildKegiatanMap(list);
}

export function saveKodeKegiatanList(items: KodeKegiatanItem[]): void {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(items);
    localStorage.setItem(LOCAL_STORAGE_KEY_KEGIATAN, raw);
    kegiatanCache = { raw, value: items, byCode: buildKegiatanMap(items) };
  } catch (err) { console.error(err); }
}

export function resetKodeKegiatanListToDefault(): KodeKegiatanItem[] {
  if (typeof window === "undefined") return INITIAL_KODE_KEGIATAN_LIST;
  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY_KEGIATAN);
    kegiatanCache = { raw: null, value: INITIAL_KODE_KEGIATAN_LIST, byCode: buildKegiatanMap(INITIAL_KODE_KEGIATAN_LIST) };
  } catch (err) { console.error(err); }
  return INITIAL_KODE_KEGIATAN_LIST;
}

// 3. Sumber Dana
export function getSavedSumberDanaList(): SumberDanaItem[] {
  if (typeof window === "undefined") return INITIAL_SUMBER_DANA_LIST;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY_SUMBER_DANA);
    if (sumberDanaCache && sumberDanaCache.raw === raw) return sumberDanaCache.value;
    let value = INITIAL_SUMBER_DANA_LIST;
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) value = parsed;
    }
    sumberDanaCache = { raw, value };
    return value;
  } catch (err) {
    console.error("Failed to parse saved sumber dana", err);
    return INITIAL_SUMBER_DANA_LIST;
  }
}

export function saveSumberDanaList(items: SumberDanaItem[]): void {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(items);
    localStorage.setItem(LOCAL_STORAGE_KEY_SUMBER_DANA, raw);
    sumberDanaCache = { raw, value: items };
  } catch (err) { console.error(err); }
}

export function resetSumberDanaListToDefault(): SumberDanaItem[] {
  if (typeof window === "undefined") return INITIAL_SUMBER_DANA_LIST;
  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY_SUMBER_DANA);
    sumberDanaCache = { raw: null, value: INITIAL_SUMBER_DANA_LIST };
  } catch (err) { console.error(err); }
  return INITIAL_SUMBER_DANA_LIST;
}

// 4. Korolari Belanja Modal
export function getSavedKorolariList(): KorolariItem[] {
  if (typeof window === "undefined") return INITIAL_KOROLARI_LIST;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY_KOROLARI);
    const ver = localStorage.getItem(`${LOCAL_STORAGE_KEY_KOROLARI}_schema_ver`);
    if (korolariCache && korolariCache.raw === raw && (!raw || ver === CURRENT_PARAM_SCHEMA_VERSION)) {
      return korolariCache.value;
    }
    const upgraded = upgradeBuiltInListIfNeeded(LOCAL_STORAGE_KEY_KOROLARI, INITIAL_KOROLARI_LIST);
    korolariCache = { raw: upgraded.raw, value: upgraded.list };
    return upgraded.list;
  } catch (err) {
    console.error("Failed to parse saved korolari", err);
    return INITIAL_KOROLARI_LIST;
  }
}

export function saveKorolariList(items: KorolariItem[]): void {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(items);
    localStorage.setItem(LOCAL_STORAGE_KEY_KOROLARI, raw);
    korolariCache = { raw, value: items };
  } catch (err) { console.error(err); }
}

export function resetKorolariListToDefault(): KorolariItem[] {
  if (typeof window === "undefined") return INITIAL_KOROLARI_LIST;
  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY_KOROLARI);
    korolariCache = { raw: null, value: INITIAL_KOROLARI_LIST };
  } catch (err) { console.error(err); }
  return INITIAL_KOROLARI_LIST;
}

// 5. Rekening APBDes (Struktur Akun 1-7 — auto-enrich dengan akun belanja standar terbaru)
export function getSavedRekeningApbdesList(): RekeningApbdesItem[] {
  if (typeof window === "undefined") return INITIAL_REKENING_APBDES_LIST;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY_REKENING_APBDES);
    const ver = localStorage.getItem(`${LOCAL_STORAGE_KEY_REKENING_APBDES}_schema_ver`);
    if (rekeningCache && rekeningCache.raw === raw && (!raw || ver === CURRENT_PARAM_SCHEMA_VERSION)) {
      return rekeningCache.value;
    }
    const upgraded = upgradeBuiltInListIfNeeded(LOCAL_STORAGE_KEY_REKENING_APBDES, INITIAL_REKENING_APBDES_LIST);
    const sorted = [...upgraded.list].sort((a, b) =>
      a.kode.localeCompare(b.kode, undefined, { numeric: true })
    );
    rekeningCache = { raw: upgraded.raw, value: sorted, ...buildRekeningIndices(sorted) };
    return sorted;
  } catch (err) {
    console.error("Failed to parse saved rekening apbdes", err);
    return INITIAL_REKENING_APBDES_LIST;
  }
}

export function getSavedRekeningApbdesMap(): Map<string, RekeningApbdesItem> {
  const list = getSavedRekeningApbdesList();
  if (rekeningCache && rekeningCache.value === list) return rekeningCache.byCode;
  return buildRekeningIndices(list).byCode;
}

export function getCachedBelanjaLevel4Options(): RekeningApbdesItem[] {
  const list = getSavedRekeningApbdesList();
  if (rekeningCache && rekeningCache.value === list) return rekeningCache.belanjaLevel4;
  return buildRekeningIndices(list).belanjaLevel4;
}

export function saveRekeningApbdesList(items: RekeningApbdesItem[]): void {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(items);
    localStorage.setItem(LOCAL_STORAGE_KEY_REKENING_APBDES, raw);
    rekeningCache = { raw, value: items, ...buildRekeningIndices(items) };
  } catch (err) { console.error(err); }
}

export function resetRekeningApbdesListToDefault(): RekeningApbdesItem[] {
  if (typeof window === "undefined") return INITIAL_REKENING_APBDES_LIST;
  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY_REKENING_APBDES);
    rekeningCache = { raw: null, value: INITIAL_REKENING_APBDES_LIST, ...buildRekeningIndices(INITIAL_REKENING_APBDES_LIST) };
  } catch (err) { console.error(err); }
  return INITIAL_REKENING_APBDES_LIST;
}
