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
  { id: "kor-1", kodeBelanjaModal: "5.3.1.01", namaBelanjaModal: "Belanja Modal Pembebasan/Pembelian Tanah", kodeDebet: "1.3.1.01", namaDebet: "Tanah Kas Desa", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-2", kodeBelanjaModal: "5.3.1.02", namaBelanjaModal: "Belanja Modal Pembayaran Honorarium Tim Tanah", kodeDebet: "1.3.1.01", namaDebet: "Tanah Kas Desa", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-3", kodeBelanjaModal: "5.3.1.03", namaBelanjaModal: "Belanja Modal Pengukuran dan Pembuatan Sertifikat Tanah", kodeDebet: "1.3.1.01", namaDebet: "Tanah Kas Desa", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-4", kodeBelanjaModal: "5.3.1.04", namaBelanjaModal: "Belanja Modal Pengurukan dan Pematangan Tanah", kodeDebet: "1.3.1.01", namaDebet: "Tanah Kas Desa", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-5", kodeBelanjaModal: "5.3.1.05", namaBelanjaModal: "Belanja Modal Perjalanan Pengadaan Tanah", kodeDebet: "1.3.1.01", namaDebet: "Tanah Kas Desa", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-6", kodeBelanjaModal: "5.3.1.99", namaBelanjaModal: "Belanja Modal Pengadaan Tanah Lainnya", kodeDebet: "1.3.1.01", namaDebet: "Tanah Kas Desa", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-7", kodeBelanjaModal: "5.3.2.01", namaBelanjaModal: "Belanja Modal Pembayaran Honor Tim Pelaksana Kegiatan (PM)", kodeDebet: "1.3.2.11", namaDebet: "Peralatan dan Mesin Lainnya", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-8", kodeBelanjaModal: "5.3.2.02", namaBelanjaModal: "Belanja Modal Peralatan Elektronik dan Alat Studio", kodeDebet: "1.3.2.06", namaDebet: "Alat Studio, Komunikasi dan Pemancar", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-9", kodeBelanjaModal: "5.3.2.03", namaBelanjaModal: "Belanja Modal Peralatan Komputer", kodeDebet: "1.3.2.07", namaDebet: "Komputer", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-10", kodeBelanjaModal: "5.3.2.04", namaBelanjaModal: "Belanja Modal Peralatan Mebelair dan Aksesoris Ruangan", kodeDebet: "1.3.2.05", namaDebet: "Alat Kantor dan Rumah Tangga", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-11", kodeBelanjaModal: "5.3.2.05", namaBelanjaModal: "Belanja Modal Peralatan Dapur", kodeDebet: "1.3.2.05", namaDebet: "Alat Kantor dan Rumah Tangga", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-12", kodeBelanjaModal: "5.3.2.06", namaBelanjaModal: "Belanja Modal Peralatan Alat Ukur / Alat Kesehatan (Timbangan Bayi, Stunting, Tensimeter)", kodeDebet: "1.3.2.03", namaDebet: "Alat Bengkel dan Alat Ukur / Kesehatan", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-13", kodeBelanjaModal: "5.3.2.07", namaBelanjaModal: "Belanja Modal Peralatan Pertanian / Peternakan / Perikanan (Traktor, Mesin Penggiling, Pompa Air)", kodeDebet: "1.3.2.04", namaDebet: "Alat Pertanian dan Perikanan", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-14", kodeBelanjaModal: "5.3.2.08", namaBelanjaModal: "Belanja Modal Peralatan Komunikasi dan Navigasi (HT, Repeater, Router / Jaringan Internet)", kodeDebet: "1.3.2.06", namaDebet: "Alat Studio, Komunikasi dan Pemancar", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-15", kodeBelanjaModal: "5.3.2.09", namaBelanjaModal: "Belanja Modal Peralatan Olahraga dan Kesenian (Alat Musik Tradisional, Tiang/Gawang Olahraga)", kodeDebet: "1.3.5.02", namaDebet: "Barang Bercorak Seni, Kebudayaan dan Olahraga", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-16", kodeBelanjaModal: "5.3.2.10", namaBelanjaModal: "Belanja Modal Mesin", kodeDebet: "1.3.2.11", namaDebet: "Peralatan dan Mesin Lainnya", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-17", kodeBelanjaModal: "5.3.2.11", namaBelanjaModal: "Belanja Modal Pengadaan Alat-alat Berat", kodeDebet: "1.3.2.01", namaDebet: "Alat Besar", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-18", kodeBelanjaModal: "5.3.2.99", namaBelanjaModal: "Belanja Modal Peralatan, Mesin dan Alat Berat Lainnya", kodeDebet: "1.3.2.01", namaDebet: "Alat Besar", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-19", kodeBelanjaModal: "5.3.3.01", namaBelanjaModal: "Belanja Modal Honor Tim Pengadaan (Kendaraan)", kodeDebet: "1.3.2.02", namaDebet: "Alat Angkutan", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-20", kodeBelanjaModal: "5.3.3.02", namaBelanjaModal: "Belanja Modal Kendaraan Darat Bermotor", kodeDebet: "1.3.2.02", namaDebet: "Alat Angkutan", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-21", kodeBelanjaModal: "5.3.3.03", namaBelanjaModal: "Belanja Modal Kendaaran Darat Tidak Bermotor", kodeDebet: "1.3.2.02", namaDebet: "Alat Angkutan", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-22", kodeBelanjaModal: "5.3.3.04", namaBelanjaModal: "Belanja Modal Kendaraan Air Bermotor", kodeDebet: "1.3.2.02", namaDebet: "Alat Angkutan", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-23", kodeBelanjaModal: "5.3.3.05", namaBelanjaModal: "Belanja Modal Kendaraan Air Tidak Bermotor", kodeDebet: "1.3.2.02", namaDebet: "Alat Angkutan", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-24", kodeBelanjaModal: "5.3.3.99", namaBelanjaModal: "Belanja Modal Kendaraan Lainnya", kodeDebet: "1.3.2.02", namaDebet: "Alat Angkutan", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-25", kodeBelanjaModal: "5.3.4.01", namaBelanjaModal: "Belanja Modal Gedung, Bangunan, Taman - Honor Pelaksana Kegiatan", kodeDebet: "1.3.3.25", namaDebet: "Bangunan Gedung Tempat Kerja Lainnya", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-26", kodeBelanjaModal: "5.3.4.02", namaBelanjaModal: "Belanja Modal Gedung, Bangunan, Taman - Upah Tenaga Kerja", kodeDebet: "1.3.3.25", namaDebet: "Bangunan Gedung Tempat Kerja Lainnya", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-27", kodeBelanjaModal: "5.3.4.03", namaBelanjaModal: "Belanja Modal Gedung, Bangunan, Taman - Bahan Baku/Material", kodeDebet: "1.3.3.25", namaDebet: "Bangunan Gedung Tempat Kerja Lainnya", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-28", kodeBelanjaModal: "5.3.4.04", namaBelanjaModal: "Belanja Modal Gedung, Bangunan, Taman - Sewa Peralatan", kodeDebet: "1.3.3.25", namaDebet: "Bangunan Gedung Tempat Kerja Lainnya", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-29", kodeBelanjaModal: "5.3.4.05", namaBelanjaModal: "Belanja Modal Gedung, Bangunan, Taman - Administrasi Kegiatan", kodeDebet: "1.3.3.25", namaDebet: "Bangunan Gedung Tempat Kerja Lainnya", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-30", kodeBelanjaModal: "5.3.5.01", namaBelanjaModal: "Belanja Modal Jalan - Honor Tim Pelaksana Kegiatan", kodeDebet: "1.3.4.01", namaDebet: "Jalan", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-31", kodeBelanjaModal: "5.3.5.02", namaBelanjaModal: "Belanja Modal Jalan - Upah Tenaga Kerja", kodeDebet: "1.3.4.01", namaDebet: "Jalan", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-32", kodeBelanjaModal: "5.3.5.03", namaBelanjaModal: "Belanja Modal Jalan - Bahan Baku/Material", kodeDebet: "1.3.4.01", namaDebet: "Jalan", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-33", kodeBelanjaModal: "5.3.5.04", namaBelanjaModal: "Belanja Modal Jalan - Sewa Peralatan", kodeDebet: "1.3.4.01", namaDebet: "Jalan", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-34", kodeBelanjaModal: "5.3.5.05", namaBelanjaModal: "Belanja Modal Jalan - Administrasi Kegiatan", kodeDebet: "1.3.4.01", namaDebet: "Jalan", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-35", kodeBelanjaModal: "5.3.6.01", namaBelanjaModal: "Belanja Modal Jembatan - Honor Pelaksana Kegiatan", kodeDebet: "1.3.4.02", namaDebet: "Jembatan", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-36", kodeBelanjaModal: "5.3.6.02", namaBelanjaModal: "Belanja Modal Jembatan - Upah Tenaga Kerja", kodeDebet: "1.3.4.02", namaDebet: "Jembatan", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-37", kodeBelanjaModal: "5.3.6.03", namaBelanjaModal: "Belanja Modal Jembatan - Bahan Baku/Material", kodeDebet: "1.3.4.02", namaDebet: "Jembatan", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-38", kodeBelanjaModal: "5.3.6.04", namaBelanjaModal: "Belanja Modal Jembatan - Sewa Peralatan", kodeDebet: "1.3.4.02", namaDebet: "Jembatan", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-39", kodeBelanjaModal: "5.3.6.05", namaBelanjaModal: "Belanja Modal Jembatan - Administrasi Kegiatan", kodeDebet: "1.3.4.02", namaDebet: "Jembatan", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-40", kodeBelanjaModal: "5.3.7.01", namaBelanjaModal: "Belanja Modal Irigasi/Embung/Drainase/dll - Honor Tim Pelaksana", kodeDebet: "1.3.4.03", namaDebet: "Bangunan Air Irigasi", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-41", kodeBelanjaModal: "5.3.7.02", namaBelanjaModal: "Belanja Modal Irigasi/Embung/Drainase/dll - Upah Tenaga Kerja", kodeDebet: "1.3.4.03", namaDebet: "Bangunan Air Irigasi", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-42", kodeBelanjaModal: "5.3.7.03", namaBelanjaModal: "Belanja Modal Irigasi/Embung/Drainase/dll - Bahan Baku/Material", kodeDebet: "1.3.4.03", namaDebet: "Bangunan Air Irigasi", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-43", kodeBelanjaModal: "5.3.7.04", namaBelanjaModal: "Belanja Modal Irigasi/Embung/Drainase/dll - Sewa Peralatan", kodeDebet: "1.3.4.03", namaDebet: "Bangunan Air Irigasi", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-44", kodeBelanjaModal: "5.3.7.05", namaBelanjaModal: "Belanja Modal Irigasi/Embung/Drainase/dll - Administrasi Kegiatan", kodeDebet: "1.3.4.03", namaDebet: "Bangunan Air Irigasi", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-45", kodeBelanjaModal: "5.3.8.01", namaBelanjaModal: "Belanja Modal Jaringan/Instalasi - Honor Tim Pelaksana Kegiatan", kodeDebet: "1.3.4.16", namaDebet: "Instalasi Lainnya", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-46", kodeBelanjaModal: "5.3.8.02", namaBelanjaModal: "Belanja Modal Jaringan/Instalasi - Upah Tenaga Kerja", kodeDebet: "1.3.4.16", namaDebet: "Instalasi Lainnya", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-47", kodeBelanjaModal: "5.3.8.03", namaBelanjaModal: "Belanja Modal Jaringan/Instalasi - Bahan Baku/Material", kodeDebet: "1.3.4.16", namaDebet: "Instalasi Lainnya", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-48", kodeBelanjaModal: "5.3.8.04", namaBelanjaModal: "Belanja Modal Jaringan/Instalasi - Sewa Peralatan", kodeDebet: "1.3.4.16", namaDebet: "Instalasi Lainnya", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-49", kodeBelanjaModal: "5.3.8.05", namaBelanjaModal: "Belanja Modal Jaringan/Instalasi - Administrasi Kegiatan", kodeDebet: "1.3.4.16", namaDebet: "Instalasi Lainnya", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-50", kodeBelanjaModal: "5.3.9.01", namaBelanjaModal: "Belanja Modal Honor TPK Lainnya", kodeDebet: "1.3.5.01", namaDebet: "Aset Tetap Lainnya", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-51", kodeBelanjaModal: "5.3.9.02", namaBelanjaModal: "Belanja Modal Upah Tenaga Kerja Lainnya", kodeDebet: "1.3.5.02", namaDebet: "Barang Bercorak Seni, Kebudayaan dan Olahraga", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-52", kodeBelanjaModal: "5.3.9.03", namaBelanjaModal: "Belanja Modal Bahan Baku / Material Lainnya", kodeDebet: "1.3.2.11", namaDebet: "Peralatan dan Mesin Lainnya", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-53", kodeBelanjaModal: "5.3.9.04", namaBelanjaModal: "Belanja Modal Sewa Peralatan Lainnya", kodeDebet: "1.3.2.11", namaDebet: "Peralatan dan Mesin Lainnya", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-54", kodeBelanjaModal: "5.3.9.05", namaBelanjaModal: "Belanja Modal Pengadaan Buku Perpustakaan / Koleksi Barang Bercorak Kesenian", kodeDebet: "1.3.5.01", namaDebet: "Bahan Perpustakaan & Kesenian", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-54b", kodeBelanjaModal: "5.3.9.06", namaBelanjaModal: "Belanja Modal Pengadaan Hewan / Tanaman untuk Aset Desa", kodeDebet: "1.3.5.03", namaDebet: "Hewan dan Ternak / Tanaman", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-54c", kodeBelanjaModal: "5.3.9.90", namaBelanjaModal: "Belanja Modal Lainnya", kodeDebet: "1.5.5.03", namaDebet: "Aset Lain-lain Lainnya", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-55", kodeBelanjaModal: "5.3.9.99", namaBelanjaModal: "Belanja Modal Lainnya (Kode Alternatif Siskeudes)", kodeDebet: "1.5.5.03", namaDebet: "Aset Lain-lain Lainnya", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-56", kodeBelanjaModal: "6.2.1.01", namaBelanjaModal: "Pembentukan Dana Cadangan", kodeDebet: "1.4.1.01", namaDebet: "Dana Cadangan", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" },
  { id: "kor-57", kodeBelanjaModal: "6.2.2.01", namaBelanjaModal: "Penyertaan Modal Desa", kodeDebet: "1.2.1.01", namaDebet: "Penyertaan Modal Pemerintah Desa", kodeKredit: "3.1.1.01", namaKredit: "Ekuitas" }
];

// =========================================================================
// 3. DAFTAR PARAMETER REKENING APBDESA (AKUN 1 - 7)
// =========================================================================
export const INITIAL_REKENING_APBDES_LIST: RekeningApbdesItem[] = [
  // --- 1. ASET ---
  { id: "rek-1", kode: "1.", uraian: "ASET", kategoriAkun: "1. ASET", level: 1 },
  { id: "rek-1.1", kode: "1.1.", uraian: "Aset Lancar", kategoriAkun: "1. ASET", level: 2 },
  { id: "rek-1.1.1", kode: "1.1.1.", uraian: "Kas dan Bank", kategoriAkun: "1. ASET", level: 3 },
  { id: "rek-1.1.1.01", kode: "1.1.1.01.", uraian: "Kas di Bendahara Desa", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.1.1.02", kode: "1.1.1.02.", uraian: "Rekening Kas Desa", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.1.2", kode: "1.1.2.", uraian: "Piutang", kategoriAkun: "1. ASET", level: 3 },
  { id: "rek-1.1.2.01", kode: "1.1.2.01.", uraian: "Piutang Sewa Tanah", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.1.2.02", kode: "1.1.2.02.", uraian: "Piutang Sewa Gedung", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.1.3", kode: "1.1.3.", uraian: "Persediaan", kategoriAkun: "1. ASET", level: 3 },
  { id: "rek-1.1.3.01", kode: "1.1.3.01.", uraian: "Persediaan Benda Pos dan Materai", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.1.3.02", kode: "1.1.3.02.", uraian: "Persediaan Alat Tulis Kantor", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.1.3.03", kode: "1.1.3.03.", uraian: "Persediaan Blangko dan Barang Cetakan", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.1.3.04", kode: "1.1.3.04.", uraian: "Persediaan Alat-Alat Listrik/Lampu/Batterai", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.1.3.05", kode: "1.1.3.05.", uraian: "Persediaan Bahan/Material", kategoriAkun: "1. ASET", level: 4 },

  { id: "rek-1.2", kode: "1.2.", uraian: "Investasi", kategoriAkun: "1. ASET", level: 2 },
  { id: "rek-1.2.1.01", kode: "1.2.1.01.", uraian: "Penyertaan Modal Pemerintah Desa", kategoriAkun: "1. ASET", level: 4 },

  { id: "rek-1.3", kode: "1.3.", uraian: "Aset Tetap", kategoriAkun: "1. ASET", level: 2 },
  { id: "rek-1.3.1.01", kode: "1.3.1.01.", uraian: "Tanah Kas Desa", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.3.2.01", kode: "1.3.2.01.", uraian: "Alat Besar", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.3.2.02", kode: "1.3.2.02.", uraian: "Alat Angkutan", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.3.2.03", kode: "1.3.2.03.", uraian: "Alat Bengkel dan Alat Ukur", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.3.2.04", kode: "1.3.2.04.", uraian: "Alat Pertanian dan Perikanan", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.3.2.05", kode: "1.3.2.05.", uraian: "Alat Kantor dan Rumah Tangga", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.3.2.06", kode: "1.3.2.06.", uraian: "Alat Studio, Komunikasi dan Pemancar", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.3.2.07", kode: "1.3.2.07.", uraian: "Komputer", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.3.2.11", kode: "1.3.2.11.", uraian: "Peralatan dan Mesin Lainnya", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.3.3.01", kode: "1.3.3.01.", uraian: "Bangunan Gedung Kantor", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.3.3.25", kode: "1.3.3.25.", uraian: "Bangunan Gedung Tempat Kerja Lainnya", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.3.4.01", kode: "1.3.4.01.", uraian: "Jalan", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.3.4.02", kode: "1.3.4.02.", uraian: "Jembatan", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.3.4.03", kode: "1.3.4.03.", uraian: "Bangunan Air Irigasi", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.3.4.16", kode: "1.3.4.16.", uraian: "Instalasi Lainnya", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.3.5.01", kode: "1.3.5.01.", uraian: "Bahan Perpustakaan", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.3.5.02", kode: "1.3.5.02.", uraian: "Barang Bercorak Seni, Kebudayaan dan Olahraga", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.3.5.03", kode: "1.3.5.03.", uraian: "Hewan dan Ternak", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.3.5.05", kode: "1.3.5.05.", uraian: "Tanaman", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.4", kode: "1.4.", uraian: "Dana Cadangan", kategoriAkun: "1. ASET", level: 2 },
  { id: "rek-1.4.1.01", kode: "1.4.1.01.", uraian: "Dana Cadangan", kategoriAkun: "1. ASET", level: 4 },
  { id: "rek-1.5", kode: "1.5.", uraian: "Aset Lainnya", kategoriAkun: "1. ASET", level: 2 },
  { id: "rek-1.5.5.03", kode: "1.5.5.03.", uraian: "Aset Lain-lain Lainnya", kategoriAkun: "1. ASET", level: 4 },

  // --- 2. KEWAJIBAN ---
  { id: "rek-2", kode: "2.", uraian: "KEWAJIBAN", kategoriAkun: "2. KEWAJIBAN", level: 1 },
  { id: "rek-2.1", kode: "2.1.", uraian: "Kewajiban Jangka Pendek", kategoriAkun: "2. KEWAJIBAN", level: 2 },
  { id: "rek-2.1.1.01", kode: "2.1.1.01.", uraian: "Hutang Jaminan Pelaksanaan Pekerjaan", kategoriAkun: "2. KEWAJIBAN", level: 4 },
  { id: "rek-2.1.3.01", kode: "2.1.3.01.", uraian: "Hutang Pajak Pertambahan Nilai (PPN)", kategoriAkun: "2. KEWAJIBAN", level: 4 },
  { id: "rek-2.1.3.02", kode: "2.1.3.02.", uraian: "Hutang Pajak Penghasilan PPh 21", kategoriAkun: "2. KEWAJIBAN", level: 4 },
  { id: "rek-2.1.3.03", kode: "2.1.3.03.", uraian: "Hutang Pajak Penghasilan PPh 22", kategoriAkun: "2. KEWAJIBAN", level: 4 },

  // --- 3. EKUITAS ---
  { id: "rek-3", kode: "3.", uraian: "EKUITAS", kategoriAkun: "3. EKUITAS", level: 1 },
  { id: "rek-3.1.1.01", kode: "3.1.1.01.", uraian: "Ekuitas", kategoriAkun: "3. EKUITAS", level: 4 },
  { id: "rek-3.1.2.01", kode: "3.1.2.01.", uraian: "Ekuitas SAL", kategoriAkun: "3. EKUITAS", level: 4 },

  // --- 4. PENDAPATAN ---
  { id: "rek-4", kode: "4.", uraian: "PENDAPATAN", kategoriAkun: "4. PENDAPATAN", level: 1 },
  { id: "rek-4.1", kode: "4.1.", uraian: "Pendapatan Asli Desa (PADes)", kategoriAkun: "4. PENDAPATAN", level: 2 },
  { id: "rek-4.1.1.01", kode: "4.1.1.01.", uraian: "Bagi Hasil BUMDes", kategoriAkun: "4. PENDAPATAN", level: 4 },
  { id: "rek-4.1.2.01", kode: "4.1.2.01.", uraian: "Pengelolaan Tanah Kas Desa", kategoriAkun: "4. PENDAPATAN", level: 4 },
  { id: "rek-4.1.2.03", kode: "4.1.2.03.", uraian: "Pasar Desa", kategoriAkun: "4. PENDAPATAN", level: 4 },
  { id: "rek-4.1.3.01", kode: "4.1.3.01.", uraian: "Hasil Swadaya, Partisipasi dan Gotong Royong", kategoriAkun: "4. PENDAPATAN", level: 4 },
  { id: "rek-4.2", kode: "4.2.", uraian: "Pendapatan Transfer", kategoriAkun: "4. PENDAPATAN", level: 2 },
  { id: "rek-4.2.1.01", kode: "4.2.1.01.", uraian: "Dana Desa (DDS)", kategoriAkun: "4. PENDAPATAN", level: 4 },
  { id: "rek-4.2.2.01", kode: "4.2.2.01.", uraian: "Bagi Hasil Pajak dan Retribusi Daerah Kabupaten (PBH)", kategoriAkun: "4. PENDAPATAN", level: 4 },
  { id: "rek-4.2.3.01", kode: "4.2.3.01.", uraian: "Alokasi Dana Desa (ADD)", kategoriAkun: "4. PENDAPATAN", level: 4 },
  { id: "rek-4.2.4.01", kode: "4.2.4.01.", uraian: "Bantuan Keuangan dari APBD Provinsi (PBP)", kategoriAkun: "4. PENDAPATAN", level: 4 },
  { id: "rek-4.2.5.01", kode: "4.2.5.01.", uraian: "Bantuan Keuangan dari APBD Kabupaten (PBK)", kategoriAkun: "4. PENDAPATAN", level: 4 },
  { id: "rek-4.2.5.92", kode: "4.2.5.92.", uraian: "Bantuan Keuangan Infrastruktur Desa (SAMISADE)", kategoriAkun: "4. PENDAPATAN", level: 4 },
  { id: "rek-4.3", kode: "4.3.", uraian: "Pendapatan Lain-Lain", kategoriAkun: "4. PENDAPATAN", level: 2 },
  { id: "rek-4.3.5.01", kode: "4.3.5.01.", uraian: "Koreksi Kesalahan Belanja Tahun-tahun Sebelumnya", kategoriAkun: "4. PENDAPATAN", level: 4 },
  { id: "rek-4.3.6.01", kode: "4.3.6.01.", uraian: "Bunga Bank", kategoriAkun: "4. PENDAPATAN", level: 4 },

  // --- 5. BELANJA (KAMUS LENGKAP 4-LEVEL PER-ITEM SESUAI MATRIKS SISKEUDES KAB. BOGOR) ---
  { id: "rek-5", kode: "5.", uraian: "BELANJA DESA", kategoriAkun: "5. BELANJA", level: 1 },
  { id: "rek-5.1", kode: "5.1.", uraian: "Belanja Pegawai (Penghasilan Tetap, Tunjangan & Jaminan Sosial)", kategoriAkun: "5. BELANJA", level: 2 },
  { id: "rek-5.1.1", kode: "5.1.1.", uraian: "Penghasilan Tetap dan Tunjangan Kepala Desa", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.1.1.01", kode: "5.1.1.01.", uraian: "Penghasilan Tetap Kepala Desa", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.1.1.02", kode: "5.1.1.02.", uraian: "Tunjangan Kepala Desa (Tunjangan Jabatan, Kinerja, Kesejahteraan, Purnabakti)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.1.1.99", kode: "5.1.1.99.", uraian: "Penerimaan Lain-Lain Kepala Desa yang Sah (THR)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.1.2", kode: "5.1.2.", uraian: "Penghasilan Tetap dan Tunjangan Perangkat Desa", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.1.2.01", kode: "5.1.2.01.", uraian: "Penghasilan Tetap Perangkat Desa (Sekdes, Kaur, Kasi, Kepala Dusun)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.1.2.02", kode: "5.1.2.02.", uraian: "Tunjangan Perangkat Desa (Tunjangan Jabatan, Kinerja, Tambahan Tunjangan)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.1.2.99", kode: "5.1.2.99.", uraian: "Penerimaan Lain-Lain Perangkat Desa yang Sah (THR)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.1.3", kode: "5.1.3.", uraian: "Jaminan Sosial Kepala Desa dan Perangkat Desa", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.1.3.01", kode: "5.1.3.01.", uraian: "Jaminan Kesehatan Kepala Desa dan Perangkat Desa (Iuran BPJS Kesehatan)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.1.3.02", kode: "5.1.3.02.", uraian: "Jaminan Ketenagakerjaan Kepala Desa dan Perangkat Desa (JKK, JKM, JHT BPJS TK)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.1.3.04", kode: "5.1.3.04.", uraian: "Jaminan Ketenagakerjaan Perangkat Desa (Kode Alternatif Siskeudes)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.1.4", kode: "5.1.4.", uraian: "Tunjangan BPD", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.1.4.01", kode: "5.1.4.01.", uraian: "Tunjangan Kedudukan BPD (Ketua, Wakil Ketua, Sekretaris, Ketua Bidang, Anggota BPD)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.1.4.02", kode: "5.1.4.02.", uraian: "Tunjangan Kinerja / Jaminan Ketenagakerjaan BPD", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.1.4.99", kode: "5.1.4.99.", uraian: "Tunjangan Hari Raya / Penerimaan Lain BPD", kategoriAkun: "5. BELANJA", level: 4 },

  { id: "rek-5.2", kode: "5.2.", uraian: "Belanja Barang dan Jasa (Operasional, Honorarium, Pemeliharaan & Bantuan Masyarakat)", kategoriAkun: "5. BELANJA", level: 2 },
  { id: "rek-5.2.1", kode: "5.2.1.", uraian: "Belanja Barang Perlengkapan", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.2.1.01", kode: "5.2.1.01.", uraian: "Belanja Alat Tulis Kantor dan Benda Pos (Kertas HVS, Pulpen, Tinta Printer, Materai, Map, Penjilidan)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.1.02", kode: "5.2.1.02.", uraian: "Belanja Perlengkapan Alat-alat Listrik (Lampu LED, Kabel, Saklar, Stop Kontak, Baterai)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.1.03", kode: "5.2.1.03.", uraian: "Belanja Perlengkapan Alat-alat Rumah Tangga dan Bahan Kebersihan (Sapu, Pel, Sabun, Pengharum, Tempat Sampah)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.1.04", kode: "5.2.1.04.", uraian: "Belanja Bahan Bakar Minyak (BBM) / Gas Elpiji / Isi Ulang Tabung Pemadam Kebakaran (APAR)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.1.05", kode: "5.2.1.05.", uraian: "Belanja Perlengkapan Cetak / Penggandaan (Fotokopi, Cetak Blanko Surat, Spanduk, Baliho, Banner, Leaflet)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.1.06", kode: "5.2.1.06.", uraian: "Belanja Barang Konsumsi (Makan dan Minum Rapat, Musdes, Tamu Dinas, Piket/Lembur)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.1.07", kode: "5.2.1.07.", uraian: "Belanja Bahan / Material (Semen, Pasir, Batu, Besi, Kayu, Cat untuk Swakelola / Pemeliharaan)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.1.08", kode: "5.2.1.08.", uraian: "Belanja Bendera / Umbul-umbul / Spanduk Hari Besar", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.1.09", kode: "5.2.1.09.", uraian: "Belanja Pakaian Dinas / Seragam / Atribut (PDH, PDL, Batik, Seragam Linmas, Kader Posyandu, RT/RW)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.1.10", kode: "5.2.1.10.", uraian: "Belanja Obat-obatan / Bahan Medis Habis Pakai (Kotak P3K, Obat Posyandu/Polindes)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.1.11", kode: "5.2.1.11.", uraian: "Belanja Pupuk / Obat-obatan Pertanian / Pakan Ternak & Ikan", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.1.90", kode: "5.2.1.90.", uraian: "Belanja Barang Perlengkapan Lainnya", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.1.99", kode: "5.2.1.99.", uraian: "Belanja Barang Perlengkapan Lainnya (Kompatibilitas Siskeudes)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.2", kode: "5.2.2.", uraian: "Belanja Jasa Honorarium", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.2.2.01", kode: "5.2.2.01.", uraian: "Belanja Jasa Honorarium Tim Pelaksana Kegiatan (TPK) / Panitia Pengadaan", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.2.02", kode: "5.2.2.02.", uraian: "Belanja Jasa Honorarium Pembantu Tugas Umum Desa / Operator Siskeudes / Staf Administrasi Desa", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.2.03", kode: "5.2.2.03.", uraian: "Belanja Jasa Honorarium / Insentif Pelayanan Masyarakat (Kader Posyandu, Guru PAUD/Ngaji, Linmas)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.2.04", kode: "5.2.2.04.", uraian: "Belanja Jasa Honorarium Ahli / Profesi / Konsultan / Narasumber / Moderator / Juri", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.2.05", kode: "5.2.2.05.", uraian: "Belanja Jasa Honorarium Petugas Kebersihan / Penjaga Kantor / Keamanan Kantor Desa", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.2.06", kode: "5.2.2.06.", uraian: "Belanja Jasa Upah Tenaga Kerja (Tukang dan Pekerja Padat Karya Tunai Desa / PKTD)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.2.07", kode: "5.2.2.07.", uraian: "Belanja Jasa Honorarium PKPKD dan PPKD (Pengelola Keuangan Desa)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.2.08", kode: "5.2.2.08.", uraian: "Belanja Jasa Uang Saku Peserta Pelatihan / Rapat / Sosialisasi", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.2.90", kode: "5.2.2.90.", uraian: "Belanja Jasa Honorarium Lainnya", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.3", kode: "5.2.3.", uraian: "Belanja Perjalanan Dinas", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.2.3.01", kode: "5.2.3.01.", uraian: "Belanja Perjalanan Dinas Dalam Kabupaten / Kota", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.3.02", kode: "5.2.3.02.", uraian: "Belanja Perjalanan Dinas Luar Kabupaten / Kota", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.3.03", kode: "5.2.3.03.", uraian: "Belanja Kursus / Pelatihan / Bimbingan Teknis (Biaya Kontribusi Bimtek)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.4", kode: "5.2.4.", uraian: "Belanja Jasa Sewa", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.2.4.01", kode: "5.2.4.01.", uraian: "Belanja Jasa Sewa Bangunan / Gedung / Ruang Rapat", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.4.02", kode: "5.2.4.02.", uraian: "Belanja Jasa Sewa Peralatan / Perlengkapan (Tenda, Kursi, Sound System, Genset, Molen)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.4.03", kode: "5.2.4.03.", uraian: "Belanja Jasa Sewa Sarana Mobilitas / Kendaraan", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.4.90", kode: "5.2.4.90.", uraian: "Belanja Jasa Sewa Lainnya", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.5", kode: "5.2.5.", uraian: "Belanja Operasional Perkantoran", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.2.5.01", kode: "5.2.5.01.", uraian: "Belanja Jasa Langganan Listrik (Token / Rekening Listrik Kantor Desa, Posyandu, PJU)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.5.02", kode: "5.2.5.02.", uraian: "Belanja Jasa Langganan Air Bersih (PDAM)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.5.03", kode: "5.2.5.03.", uraian: "Belanja Jasa Langganan Majalah / Surat Kabar / Media Publikasi", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.5.04", kode: "5.2.5.04.", uraian: "Belanja Jasa Langganan Telepon / Internet / Paket Data / Hosting Website Desa", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.5.05", kode: "5.2.5.05.", uraian: "Belanja Jasa Kurir / Pos / Giro / Pengiriman Dokumen", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.5.06", kode: "5.2.5.06.", uraian: "Belanja Jasa Perpanjangan Izin / Pajak Kendaraan Dinas Desa (STNK / KIR Mobil Siaga & Motor Dinas)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.5.07", kode: "5.2.5.07.", uraian: "Belanja Insentif / Operasional RT / RW (Insentif Ketua RT & Ketua RW Kab. Bogor)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.5.08", kode: "5.2.5.08.", uraian: "Belanja Insentif / Operasional RT / RW (Kode Alternatif Siskeudes)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.5.90", kode: "5.2.5.90.", uraian: "Belanja Operasional Perkantoran Lainnya", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.5.99", kode: "5.2.5.99.", uraian: "Belanja Operasional Perkantoran / Kelembagaan Lainnya", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.6", kode: "5.2.6.", uraian: "Belanja Pemeliharaan", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.2.6.01", kode: "5.2.6.01.", uraian: "Belanja Pemeliharaan Mesin dan Peralatan (Servis Komputer, Laptop, Printer, AC, Mesin Potong Rumput)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.6.02", kode: "5.2.6.02.", uraian: "Belanja Pemeliharaan Kendaraan Bermotor (Servis Rutin, Ganti Oli, Ban Mobil Siaga & Motor Dinas)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.6.03", kode: "5.2.6.03.", uraian: "Belanja Pemeliharaan Bangunan (Perbaikan Ringan / Pengecatan Kantor Desa, Balai, Posyandu)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.6.04", kode: "5.2.6.04.", uraian: "Belanja Pemeliharaan Jalan (Tambal Sulam / Pembersihan Bahu Jalan Desa & Lingkungan)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.6.05", kode: "5.2.6.05.", uraian: "Belanja Pemeliharaan Jembatan", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.6.06", kode: "5.2.6.06.", uraian: "Belanja Pemeliharaan Irigasi / Saluran Sungai / Embung / Drainase", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.6.07", kode: "5.2.6.07.", uraian: "Belanja Pemeliharaan Jaringan dan Instalasi (Air Bersih, Listrik, Internet Desa)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.6.90", kode: "5.2.6.90.", uraian: "Belanja Pemeliharaan Lainnya", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.7", kode: "5.2.7.", uraian: "Belanja Barang dan Jasa yang Diserahkan kepada Masyarakat", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.2.7.01", kode: "5.2.7.01.", uraian: "Belanja Bahan Perlengkapan yang Diserahkan kepada Masyarakat", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.7.02", kode: "5.2.7.02.", uraian: "Belanja Bantuan Mesin / Peralatan yang Diserahkan kepada Masyarakat (Kelompok Tani / UMKM)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.7.03", kode: "5.2.7.03.", uraian: "Belanja Bantuan Bangunan / Rehab Rumah (Material RTLH) yang Diserahkan kepada Masyarakat", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.7.04", kode: "5.2.7.04.", uraian: "Belanja Bantuan Bibit Tanaman / Hewan Ternak / Ikan yang Diserahkan kepada Masyarakat", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.7.05", kode: "5.2.7.05.", uraian: "Belanja Beasiswa / Bantuan Pendidikan Siswa Miskin / Berprestasi", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.7.06", kode: "5.2.7.06.", uraian: "Belanja Bantuan Makanan Tambahan (PMT Posyandu Balita, Ibu Hamil, Lansia, Penanganan Stunting)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.2.7.90", kode: "5.2.7.90.", uraian: "Belanja Barang dan Jasa yang Diserahkan kepada Masyarakat Lainnya", kategoriAkun: "5. BELANJA", level: 4 },

  { id: "rek-5.3", kode: "5.3.", uraian: "Belanja Modal (Pengadaan / Pembangunan Aset Tetap Milik Desa)", kategoriAkun: "5. BELANJA", level: 2 },
  { id: "rek-5.3.1", kode: "5.3.1.", uraian: "Belanja Modal Pengadaan Tanah", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.3.1.01", kode: "5.3.1.01.", uraian: "Belanja Modal Pengadaan Tanah (Pembebasan / Pembelian Tanah untuk Fasilitas Desa)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.1.02", kode: "5.3.1.02.", uraian: "Belanja Modal Pengurusan Sertifikat / Pembuatan Patok Batas Tanah Desa", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.1.03", kode: "5.3.1.03.", uraian: "Belanja Modal Pengukuran dan Pembuatan Sertifikat Tanah", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.2", kode: "5.3.2.", uraian: "Belanja Modal Peralatan, Mesin dan Alat Berat", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.3.2.01", kode: "5.3.2.01.", uraian: "Belanja Modal Honor Tim Pelaksana Kegiatan (TPK) Pengadaan Peralatan dan Mesin", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.2.02", kode: "5.3.2.02.", uraian: "Belanja Modal Peralatan Elektronik dan Studio (TV, Kamera, Proyektor, Sound System, CCTV)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.2.03", kode: "5.3.2.03.", uraian: "Belanja Modal Peralatan Komputer (PC Desktop, Laptop, Printer, Scanner, Server)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.2.04", kode: "5.3.2.04.", uraian: "Belanja Modal Peralatan Mebelair dan Aksesori Ruangan (Meja, Kursi, Lemari Arsip, Brankas, AC)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.2.05", kode: "5.3.2.05.", uraian: "Belanja Modal Peralatan Dapur dan Rumah Tangga Kantor Desa", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.2.06", kode: "5.3.2.06.", uraian: "Belanja Modal Peralatan Alat Ukur / Alat Kesehatan (Timbangan Bayi, Alat Ukur Tinggi/Stunting, Tensimeter)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.2.07", kode: "5.3.2.07.", uraian: "Belanja Modal Peralatan Pertanian / Peternakan / Perikanan (Traktor, Mesin Penggiling, Pompa Air)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.2.08", kode: "5.3.2.08.", uraian: "Belanja Modal Peralatan Komunikasi dan Navigasi (HT, Repeater, Router/Perangkat Jaringan Internet)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.2.09", kode: "5.3.2.09.", uraian: "Belanja Modal Peralatan Olahraga dan Kesenian (Alat Musik Tradisional, Tiang/Gawang Olahraga)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.2.10", kode: "5.3.2.10.", uraian: "Belanja Modal Mesin / Peralatan Pendukung", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.2.90", kode: "5.3.2.90.", uraian: "Belanja Modal Peralatan dan Mesin Lainnya", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.3", kode: "5.3.3.", uraian: "Belanja Modal Kendaraan", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.3.3.01", kode: "5.3.3.01.", uraian: "Belanja Modal Honor TPK Pengadaan Kendaraan", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.3.02", kode: "5.3.3.02.", uraian: "Belanja Modal Kendaraan Darat Bermotor (Motor Dinas, Mobil Siaga Desa / Ambulans Desa)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.3.03", kode: "5.3.3.03.", uraian: "Belanja Modal Angkutan Darat Tidak Bermotor (Gerobak Sampah, Troli)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.3.04", kode: "5.3.3.04.", uraian: "Belanja Modal Kendaraan Air (Perahu / Sampan Milik Desa)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.4", kode: "5.3.4.", uraian: "Belanja Modal Gedung, Bangunan dan Taman", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.3.4.01", kode: "5.3.4.01.", uraian: "Belanja Modal Honor TPK Gedung, Bangunan dan Taman", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.4.02", kode: "5.3.4.02.", uraian: "Belanja Modal Upah Tenaga Kerja Gedung, Bangunan dan Taman", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.4.03", kode: "5.3.4.03.", uraian: "Belanja Modal Bahan Baku / Material Gedung, Bangunan dan Taman", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.4.04", kode: "5.3.4.04.", uraian: "Belanja Modal Sewa Peralatan Gedung, Bangunan dan Taman", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.4.05", kode: "5.3.4.05.", uraian: "Belanja Modal Gedung, Bangunan, Taman - Administrasi Kegiatan", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.5", kode: "5.3.5.", uraian: "Belanja Modal Jalan / Prasarana Jalan", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.3.5.01", kode: "5.3.5.01.", uraian: "Belanja Modal Honor TPK Jalan / Prasarana Jalan", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.5.02", kode: "5.3.5.02.", uraian: "Belanja Modal Upah Tenaga Kerja Jalan / Prasarana Jalan (Betonisasi, Hotmix, Paving Block, TPT)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.5.03", kode: "5.3.5.03.", uraian: "Belanja Modal Bahan Baku / Material Jalan / Prasarana Jalan (Ready Mix, Batu Split, Aspal, Paving)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.5.04", kode: "5.3.5.04.", uraian: "Belanja Modal Sewa Peralatan Jalan / Prasarana Jalan (Stamper, Molen, Excavator, Vibrator)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.6", kode: "5.3.6.", uraian: "Belanja Modal Jembatan", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.3.6.01", kode: "5.3.6.01.", uraian: "Belanja Modal Honor TPK Jembatan", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.6.02", kode: "5.3.6.02.", uraian: "Belanja Modal Upah Tenaga Kerja Jembatan", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.6.03", kode: "5.3.6.03.", uraian: "Belanja Modal Bahan Baku / Material Jembatan", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.6.04", kode: "5.3.6.04.", uraian: "Belanja Modal Sewa Peralatan Jembatan", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.7", kode: "5.3.7.", uraian: "Belanja Modal Irigasi / Embung / Air Sungai / Drainase", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.3.7.01", kode: "5.3.7.01.", uraian: "Belanja Modal Honor TPK Irigasi / Embung / Air Sungai / Drainase", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.7.02", kode: "5.3.7.02.", uraian: "Belanja Modal Upah Tenaga Kerja Irigasi / Embung / Air Sungai / Drainase", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.7.03", kode: "5.3.7.03.", uraian: "Belanja Modal Bahan Baku / Material Irigasi / Embung / Air Sungai / Drainase", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.7.04", kode: "5.3.7.04.", uraian: "Belanja Modal Sewa Peralatan Irigasi / Embung / Air Sungai / Drainase", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.8", kode: "5.3.8.", uraian: "Belanja Modal Jaringan / Instalasi", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.3.8.01", kode: "5.3.8.01.", uraian: "Belanja Modal Honor TPK Jaringan / Instalasi (Air Bersih, Listrik/PJU, Internet Desa)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.8.02", kode: "5.3.8.02.", uraian: "Belanja Modal Upah Tenaga Kerja Jaringan / Instalasi", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.8.03", kode: "5.3.8.03.", uraian: "Belanja Modal Bahan Baku / Material Jaringan / Instalasi (Pipa HDPE/PVC, Tiang & Lampu PJU, Kabel)", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.8.04", kode: "5.3.8.04.", uraian: "Belanja Modal Sewa Peralatan Jaringan / Instalasi", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.9", kode: "5.3.9.", uraian: "Belanja Modal Lainnya", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.3.9.01", kode: "5.3.9.01.", uraian: "Belanja Modal Honor TPK Lainnya", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.9.02", kode: "5.3.9.02.", uraian: "Belanja Modal Upah Tenaga Kerja Lainnya", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.9.03", kode: "5.3.9.03.", uraian: "Belanja Modal Bahan Baku / Material Lainnya", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.9.04", kode: "5.3.9.04.", uraian: "Belanja Modal Sewa Peralatan Lainnya", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.9.05", kode: "5.3.9.05.", uraian: "Belanja Modal Pengadaan Buku Perpustakaan / Koleksi Barang Bercorak Kesenian", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.9.06", kode: "5.3.9.06.", uraian: "Belanja Modal Pengadaan Hewan / Tanaman untuk Aset Desa", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.9.90", kode: "5.3.9.90.", uraian: "Belanja Modal Lainnya", kategoriAkun: "5. BELANJA", level: 4 },
  { id: "rek-5.3.9.99", kode: "5.3.9.99.", uraian: "Belanja Modal Lainnya (Kode Alternatif Siskeudes)", kategoriAkun: "5. BELANJA", level: 4 },

  { id: "rek-5.4", kode: "5.4.", uraian: "Belanja Tak Terduga", kategoriAkun: "5. BELANJA", level: 2 },
  { id: "rek-5.4.1", kode: "5.4.1.", uraian: "Belanja Tak Terduga", kategoriAkun: "5. BELANJA", level: 3 },
  { id: "rek-5.4.1.01", kode: "5.4.1.01.", uraian: "Belanja Tak Terduga (Penanggulangan Bencana, Keadaan Darurat, dan Penyaluran BLT Desa)", kategoriAkun: "5. BELANJA", level: 4 },

  // --- 6. PEMBIAYAAN ---
  { id: "rek-6", kode: "6.", uraian: "PEMBIAYAAN", kategoriAkun: "6. PEMBIAYAAN", level: 1 },
  { id: "rek-6.1", kode: "6.1.", uraian: "Penerimaan Pembiayaan", kategoriAkun: "6. PEMBIAYAAN", level: 2 },
  { id: "rek-6.1.1.01", kode: "6.1.1.01.", uraian: "SILPA Tahun Sebelumnya", kategoriAkun: "6. PEMBIAYAAN", level: 4 },
  { id: "rek-6.1.2.01", kode: "6.1.2.01.", uraian: "Pencairan Dana Cadangan", kategoriAkun: "6. PEMBIAYAAN", level: 4 },
  { id: "rek-6.2", kode: "6.2.", uraian: "Pengeluaran Pembiayaan", kategoriAkun: "6. PEMBIAYAAN", level: 2 },
  { id: "rek-6.2.1.01", kode: "6.2.1.01.", uraian: "Pembentukan Dana Cadangan", kategoriAkun: "6. PEMBIAYAAN", level: 4 },
  { id: "rek-6.2.2.01", kode: "6.2.2.01.", uraian: "Penyertaan Modal Desa", kategoriAkun: "6. PEMBIAYAAN", level: 4 },

  // --- 7. NON ANGGARAN ---
  { id: "rek-7", kode: "7.", uraian: "NON ANGGARAN", kategoriAkun: "7. NON ANGGARAN", level: 1 },
  { id: "rek-7.1", kode: "7.1.", uraian: "Perhitungan Fihak Ketiga (PFK)", kategoriAkun: "7. NON ANGGARAN", level: 2 },
  { id: "rek-7.1.1.01", kode: "7.1.1.01.", uraian: "Potongan Pajak PPN Pusat", kategoriAkun: "7. NON ANGGARAN", level: 4 },
  { id: "rek-7.1.1.02", kode: "7.1.1.02.", uraian: "Potongan Pajak PPh Pasal 21", kategoriAkun: "7. NON ANGGARAN", level: 4 },
  { id: "rek-7.1.1.03", kode: "7.1.1.03.", uraian: "Potongan Pajak PPh Pasal 22", kategoriAkun: "7. NON ANGGARAN", level: 4 },
  { id: "rek-7.1.1.04", kode: "7.1.1.04.", uraian: "Potongan Pajak PPh Pasal 23", kategoriAkun: "7. NON ANGGARAN", level: 4 }
];

// =========================================================================
// 4. DAFTAR PARAMETER BIDANG DAN KEGIATAN SISKEUDES (KABUPATEN BOGOR)
// =========================================================================
export const INITIAL_KODE_KEGIATAN_LIST: KodeKegiatanItem[] = [
  // ================= BIDANG 01 : PENYELENGGARAAN PEMERINTAHAN DESA =================
  // Sub-Bidang 01.01
  {
    id: "keg-01.01.01",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.01",
    namaSubBidang: "Sub Bidang Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    kodeKegiatan: "01.01.01",
    namaKegiatan: "Penyediaan Penghasilan Tetap dan Tunjangan Kepala Desa",
    jenisBelanja: "5.1. Belanja Pegawai",
    rincianItem: "5.1.1.01 Siltap Kades; 5.1.1.02 Tunjangan Kades",
    itemCodes: ["5.1.1.01.", "5.1.1.02."],
  },
  {
    id: "keg-01.01.02",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.01",
    namaSubBidang: "Sub Bidang Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    kodeKegiatan: "01.01.02",
    namaKegiatan: "Penyediaan Penghasilan Tetap dan Tunjangan Perangkat Desa",
    jenisBelanja: "5.1. Belanja Pegawai",
    rincianItem: "5.1.2.01 Siltap Perangkat; 5.1.2.02 Tunjangan Perangkat",
    itemCodes: ["5.1.2.01.", "5.1.2.02."],
  },
  {
    id: "keg-01.01.03",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.01",
    namaSubBidang: "Sub Bidang Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    kodeKegiatan: "01.01.03",
    namaKegiatan: "Penyediaan Jaminan Sosial bagi Kepala Desa dan Perangkat Desa",
    jenisBelanja: "5.1. Belanja Pegawai",
    rincianItem: "5.1.3.01 BPJS Kesehatan; 5.1.3.02 BPJS Ketenagakerjaan",
    itemCodes: ["5.1.3.01.", "5.1.3.02."],
  },
  {
    id: "keg-01.01.04",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.01",
    namaSubBidang: "Sub Bidang Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    kodeKegiatan: "01.01.04",
    namaKegiatan: "Penyediaan Operasional Pemerintah Desa (ATK, Honor PKPKD dan PPKD, Perlengkapan Perkantoran, Pakaian Dinas/Atribut, Listrik/Telepon, dll.)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.02 Alat Listrik; 5.2.1.03 Kebersihan; 5.2.1.04 BBM/Gas; 5.2.1.05 Cetak/Penggandaan; 5.2.1.06 Makan Minum; 5.2.1.08 Bendera; 5.2.1.09 Pakaian Dinas; 5.2.2.02 Honor Staf/Operator; 5.2.2.05 Petugas Kebersihan/Keamanan; 5.2.2.07 Honor PKPKD & PPKD; 5.2.3.01–02 Perjalanan Dinas; 5.2.5.01 Listrik; 5.2.5.02 Air; 5.2.5.03 Koran; 5.2.5.04 Internet/Telepon; 5.2.5.05 Pos; 5.2.5.06 Pajak STNK/KIR; 5.2.6.01 Servis Komputer/AC; 5.2.6.02 Servis Kendaraan Dinas",
    itemCodes: ["5.2.1.01.", "5.2.1.02.", "5.2.1.03.", "5.2.1.04.", "5.2.1.05.", "5.2.1.06.", "5.2.1.08.", "5.2.1.09.", "5.2.2.02.", "5.2.2.05.", "5.2.2.07.", "5.2.3.01.", "5.2.3.02.", "5.2.5.01.", "5.2.5.02.", "5.2.5.03.", "5.2.5.04.", "5.2.5.05.", "5.2.5.06.", "5.2.6.01.", "5.2.6.02."],
  },
  {
    id: "keg-01.01.05",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.01",
    namaSubBidang: "Sub Bidang Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    kodeKegiatan: "01.01.05",
    namaKegiatan: "Penyediaan Tunjangan BPD",
    jenisBelanja: "5.1. Belanja Pegawai",
    rincianItem: "5.1.4.01 Tunjangan Kedudukan BPD; 5.1.4.02 Tunjangan Kinerja BPD",
    itemCodes: ["5.1.4.01.", "5.1.4.02."],
  },
  {
    id: "keg-01.01.06",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.01",
    namaSubBidang: "Sub Bidang Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    kodeKegiatan: "01.01.06",
    namaKegiatan: "Penyediaan Operasional BPD (Rapat-rapat, ATK, Makan Minum, Pakaian Seragam, Perjalanan Dinas, dll.)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.05 Cetak/Penggandaan; 5.2.1.06 Makan Minum Rapat BPD; 5.2.1.09 Seragam BPD; 5.2.3.01–02 Perjalanan Dinas BPD",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.1.06.", "5.2.1.09.", "5.2.3.01.", "5.2.3.02."],
  },
  {
    id: "keg-01.01.07",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.01",
    namaSubBidang: "Sub Bidang Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    kodeKegiatan: "01.01.07",
    namaKegiatan: "Penyediaan Insentif/Operasional RT/RW",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.5.07 Belanja Insentif/Operasional RT/RW; 5.2.1.01 ATK RT/RW; 5.2.1.09 Seragam RT/RW",
    itemCodes: ["5.2.5.07.", "5.2.1.01.", "5.2.1.09."],
  },
  {
    id: "keg-01.01.08",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.01",
    namaSubBidang: "Sub Bidang Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    kodeKegiatan: "01.01.08",
    namaKegiatan: "Penyediaan Operasional Pemerintah Desa yang Bersumber dari Dana Desa (Maksimal 3% Dana Desa)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.06 Makan Minum Koordinasi; 5.2.3.01–02 Perjalanan Dinas Koordinasi; 5.2.5.90 Operasional Dukungan Kerawanan Sosial/Seremonial",
    itemCodes: ["5.2.1.06.", "5.2.3.01.", "5.2.3.02.", "5.2.5.90."],
  },
  {
    id: "keg-01.01.90",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.01",
    namaSubBidang: "Sub Bidang Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    kodeKegiatan: "01.01.90",
    namaKegiatan: "Penyediaan Insentif/Operasional Staf Desa / Petugas Kebersihan & Keamanan Kantor Desa (Kode Lokal Kab. Bogor)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.2.02 Honorarium Pembantu Tugas Umum Desa; 5.2.2.05 Honorarium Petugas Kebersihan/Penjaga Kantor",
    itemCodes: ["5.2.2.02.", "5.2.2.05."],
  },
  {
    id: "keg-01.01.99",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.01",
    namaSubBidang: "Sub Bidang Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
    kodeKegiatan: "01.01.99",
    namaKegiatan: "Lain-lain Sub Bidang Siltap dan Operasional Pemerintahan Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.5.90 Operasional Perkantoran Lainnya; 5.2.2.90 Honorarium Lainnya",
    itemCodes: ["5.2.5.90.", "5.2.2.90."],
  },
  // Sub-Bidang 01.02
  {
    id: "keg-01.02.01",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.02",
    namaSubBidang: "Sub Bidang Sarana dan Prasarana Pemerintahan Desa",
    kodeKegiatan: "01.02.01",
    namaKegiatan: "Penyediaan Sarana (Aset Tetap) Perkantoran/Pemerintahan",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.03 Perlengkapan Rumah Tangga; 5.2.2.01 Honor TPK; 5.3.2.01 Honor TPK; 5.3.2.02 Elektronik/Studio; 5.3.2.03 Komputer/Laptop/Printer; 5.3.2.04 Mebelair/AC; 5.3.2.05 Peralatan Dapur Kantor; 5.3.3.01–02 Kendaraan Dinas",
    itemCodes: ["5.2.1.03.", "5.2.2.01.", "5.3.2.01.", "5.3.2.02.", "5.3.2.03.", "5.3.2.04.", "5.3.2.05.", "5.3.3.01.", "5.3.3.02."],
  },
  {
    id: "keg-01.02.02",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.02",
    namaSubBidang: "Sub Bidang Sarana dan Prasarana Pemerintahan Desa",
    kodeKegiatan: "01.02.02",
    namaKegiatan: "Pemeliharaan Gedung/Prasarana Kantor Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.07 Bahan Cat/Semen; 5.2.2.06 Upah Tukang; 5.2.6.03 Pemeliharaan Bangunan Kantor; 5.3.4.01–04 Rehab Modal Gedung Kantor",
    itemCodes: ["5.2.1.07.", "5.2.2.06.", "5.2.6.03.", "5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  {
    id: "keg-01.02.03",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.02",
    namaSubBidang: "Sub Bidang Sarana dan Prasarana Pemerintahan Desa",
    kodeKegiatan: "01.02.03",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Gedung/Prasarana Kantor Desa",
    jenisBelanja: "5.3. Belanja Modal (+ 5.2.1.05 Papan Proyek)",
    rincianItem: "5.3.4.01 Honor TPK Gedung; 5.3.4.02 Upah Tenaga Kerja; 5.3.4.03 Bahan Baku/Material; 5.3.4.04 Sewa Peralatan; 5.2.1.05 Papan Proyek",
    itemCodes: ["5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04.", "5.2.1.05."],
  },
  // Sub-Bidang 01.03
  {
    id: "keg-01.03.01",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.03",
    namaSubBidang: "Sub Bidang Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
    kodeKegiatan: "01.03.01",
    namaKegiatan: "Pelayanan Administrasi Umum dan Kependudukan (Surat Pengantar/Keterangan, KTP, KK, Akta, dll.)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.05 Cetak Formulir/Blanko; 5.2.2.02 Honor Petugas Register Kependudukan; 5.2.3.01 Perjalanan Dinas ke Disdukcapil",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.2.02.", "5.2.3.01."],
  },
  {
    id: "keg-01.03.02",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.03",
    namaSubBidang: "Sub Bidang Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
    kodeKegiatan: "01.03.02",
    namaKegiatan: "Penyusunan/Pendataan/Pemutakhiran Profil Desa (Profil Kependudukan dan Potensi Desa / IDM / SDGs Desa)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.05 Cetak Kuesioner/Buku Profil; 5.2.1.06 Makan Minum; 5.2.2.02 Honor Petugas Pendata/Enumerator; 5.2.2.08 Uang Saku",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.1.06.", "5.2.2.02.", "5.2.2.08."],
  },
  {
    id: "keg-01.03.03",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.03",
    namaSubBidang: "Sub Bidang Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
    kodeKegiatan: "01.03.03",
    namaKegiatan: "Pengelolaan Administrasi dan Kearsipan Pemerintahan Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK/Boks Arsip/Map Ordner; 5.2.1.05 Cetak Buku Register/Ekspedisi; 5.2.2.02 Honor Petugas Arsip",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.2.02."],
  },
  {
    id: "keg-01.03.04",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.03",
    namaSubBidang: "Sub Bidang Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
    kodeKegiatan: "01.03.04",
    namaKegiatan: "Penyuluhan dan Penyadaran Masyarakat tentang Kependudukan dan Pencatatan Sipil",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.05 Spanduk/Leaflet; 5.2.1.06 Makan Minum; 5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku Peserta",
    itemCodes: ["5.2.1.05.", "5.2.1.06.", "5.2.2.04.", "5.2.2.08."],
  },
  {
    id: "keg-01.03.05",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.03",
    namaSubBidang: "Sub Bidang Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
    kodeKegiatan: "01.03.05",
    namaKegiatan: "Pemetaan dan Analisis Kemiskinan Desa secara Partisipatif (Pendataan DTKS / P3KE)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.05 Cetak Instrumen; 5.2.1.06 Makan Minum Musdes Validasi DTKS; 5.2.2.02 Honor Petugas Verval DTKS",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.1.06.", "5.2.2.02."],
  },
  // Sub-Bidang 01.04
  {
    id: "keg-01.04.01",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.04",
    namaSubBidang: "Sub Bidang Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    kodeKegiatan: "01.04.01",
    namaKegiatan: "Penyelenggaraan Musyawarah Perencanaan Desa/Pembahasan APBDes (Musrenbangdes/Musdes Reguler)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.05 Spanduk & Penggandaan Materi; 5.2.1.06 Makan Minum Peserta; 5.2.2.04 Honor Narasumber; 5.2.4.02 Sewa Sound/Tenda",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.1.06.", "5.2.2.04.", "5.2.4.02."],
  },
  {
    id: "keg-01.04.02",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.04",
    namaSubBidang: "Sub Bidang Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    kodeKegiatan: "01.04.02",
    namaKegiatan: "Penyelenggaraan Musyawarah Desa Lainnya (Musdus, Rembug Warga Non-Reguler)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.05 Penggandaan; 5.2.1.06 Makan Minum Musdus",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.1.06."],
  },
  {
    id: "keg-01.04.03",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.04",
    namaSubBidang: "Sub Bidang Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    kodeKegiatan: "01.04.03",
    namaKegiatan: "Penyusunan Dokumen Perencanaan Desa (RPJMDes/RKPDes, dll.)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.05 Cetak & Jilid Dokumen RPJMDes/RKPDes; 5.2.1.06 Makan Minum Tim Penyusun; 5.2.2.01 Honor Tim Penyusun RKPDes",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.1.06.", "5.2.2.01."],
  },
  {
    id: "keg-01.04.04",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.04",
    namaSubBidang: "Sub Bidang Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    kodeKegiatan: "01.04.04",
    namaKegiatan: "Penyusunan Dokumen Keuangan Desa (APBDes, APBDes Perubahan, LPJ APBDes, dll.)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.05 Cetak & Jilid Dokumen APBDes/LPJ/SPJ; 5.2.1.06 Makan Minum Penyusunan; 5.2.3.01 Perjalanan Dinas Evaluasi/Asistensi APBDes",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.1.06.", "5.2.3.01."],
  },
  {
    id: "keg-01.04.05",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.04",
    namaSubBidang: "Sub Bidang Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    kodeKegiatan: "01.04.05",
    namaKegiatan: "Pengelolaan/Administrasi/Inventarisasi/Penilaian Aset Desa (Sipades)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.05 Cetak Label/Stiker Kodefikasi Aset & Buku Inventaris; 5.2.2.02 Honor Petugas Pengurus Barang/Sipades",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.2.02."],
  },
  {
    id: "keg-01.04.06",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.04",
    namaSubBidang: "Sub Bidang Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    kodeKegiatan: "01.04.06",
    namaKegiatan: "Penyusunan Kebijakan Desa (Perdes/Perkades selain Perencanaan/Keuangan)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.05 Penggandaan Lembaran/Berita Desa; 5.2.1.06 Makan Minum Pembahasan Perdes",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.1.06."],
  },
  {
    id: "keg-01.04.07",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.04",
    namaSubBidang: "Sub Bidang Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    kodeKegiatan: "01.04.07",
    namaKegiatan: "Penyusunan Laporan Kepala Desa, LPPDesa dan Informasi Kepada Masyarakat",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.05 Cetak LPPDesa/LKPPDesa & Baliho Infografis APBDes; 5.2.1.06 Makan Minum",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.1.06."],
  },
  {
    id: "keg-01.04.08",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.04",
    namaSubBidang: "Sub Bidang Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    kodeKegiatan: "01.04.08",
    namaKegiatan: "Pengembangan Sistem Informasi Desa (Website Desa, Aplikasi Pelayanan)",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.2.02 Honor Admin SID; 5.2.5.04 Sewa Domain/Hosting Website desa.id; 5.3.2.03/08 Perangkat Server/Jaringan",
    itemCodes: ["5.2.2.02.", "5.2.5.04.", "5.3.2.03.", "5.3.2.08."],
  },
  {
    id: "keg-01.04.09",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.04",
    namaSubBidang: "Sub Bidang Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    kodeKegiatan: "01.04.09",
    namaKegiatan: "Koordinasi/Kerjasama Penyelenggaraan Pemerintahan dan Pembangunan Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.06 Makan Minum Tamu/Rapat Koordinasi; 5.2.3.01–02 Perjalanan Dinas Koordinasi Kecamatan/Kabupaten",
    itemCodes: ["5.2.1.06.", "5.2.3.01.", "5.2.3.02."],
  },
  {
    id: "keg-01.04.10",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.04",
    namaSubBidang: "Sub Bidang Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    kodeKegiatan: "01.04.10",
    namaKegiatan: "Dukungan Pelaksanaan & Sosialisasi Pilkades, Pemilihan Kepala Kewilayahan dan BPD",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.05 Cetak Surat Suara/Spanduk; 5.2.1.06 Makan Minum Panitia; 5.2.2.01 Honor Panitia; 5.2.4.02 Sewa Tenda/Kursi/Sound",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.1.06.", "5.2.2.01.", "5.2.4.02."],
  },
  {
    id: "keg-01.04.11",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.04",
    namaSubBidang: "Sub Bidang Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
    kodeKegiatan: "01.04.11",
    namaKegiatan: "Penyelenggaraan Lomba Antar Kewilayahan dan Pengiriman Kontingen dalam Lomba Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.05 Spanduk/Dekorasi; 5.2.1.06 Makan Minum Penilaian Lomba Desa; 5.2.2.04 Honor Tim Penilai/Juri; 5.2.7.01 Hadiah/Trophy Lomba",
    itemCodes: ["5.2.1.05.", "5.2.1.06.", "5.2.2.04.", "5.2.7.01."],
  },
  // Sub-Bidang 01.05
  {
    id: "keg-01.05.01",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.05",
    namaSubBidang: "Sub Bidang Pertanahan",
    kodeKegiatan: "01.05.01",
    namaKegiatan: "Sertifikasi Tanah Kas Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.3.01 Perjalanan Dinas ke BPN; 5.3.1.02 Pengurusan Sertifikat & Patok Tanah Desa",
    itemCodes: ["5.2.3.01.", "5.3.1.02."],
  },
  {
    id: "keg-01.05.02",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.05",
    namaSubBidang: "Sub Bidang Pertanahan",
    kodeKegiatan: "01.05.02",
    namaKegiatan: "Administrasi Pertanahan (Pendaftaran Tanah dan Pemberian Registrasi Agenda Pertanahan)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.05 Cetak Buku Letter C/Register Tanah; 5.2.2.02 Honor Petugas Pertanahan",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.2.02."],
  },
  {
    id: "keg-01.05.03",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.05",
    namaSubBidang: "Sub Bidang Pertanahan",
    kodeKegiatan: "01.05.03",
    namaKegiatan: "Fasilitasi Sertifikasi Tanah untuk Masyarakat Miskin (PTSL)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.06 Makan Minum Sosialisasi/Pengukuran; 5.2.2.02 Honor Pendamping PTSL",
    itemCodes: ["5.2.1.01.", "5.2.1.06.", "5.2.2.02."],
  },
  {
    id: "keg-01.05.04",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.05",
    namaSubBidang: "Sub Bidang Pertanahan",
    kodeKegiatan: "01.05.04",
    namaKegiatan: "Mediasi Konflik Pertanahan",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.06 Makan Minum Rapat Mediasi; 5.2.3.01 Perjalanan Dinas Cek Lokasi",
    itemCodes: ["5.2.1.01.", "5.2.1.06.", "5.2.3.01."],
  },
  {
    id: "keg-01.05.05",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.05",
    namaSubBidang: "Sub Bidang Pertanahan",
    kodeKegiatan: "01.05.05",
    namaKegiatan: "Penyuluhan Pertanahan",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.05 Spanduk; 5.2.1.06 Makan Minum; 5.2.2.04 Honor Narasumber Pertanahan",
    itemCodes: ["5.2.1.05.", "5.2.1.06.", "5.2.2.04."],
  },
  {
    id: "keg-01.05.06",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.05",
    namaSubBidang: "Sub Bidang Pertanahan",
    kodeKegiatan: "01.05.06",
    namaKegiatan: "Administrasi Pajak Bumi dan Bangunan (PBB-P2 Desa)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.05 Cetak Tanda Terima SPPT; 5.2.2.02 Honor Kolektor PBB Desa; 5.2.3.01 Perjalanan Dinas ke Bappenda",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.2.02.", "5.2.3.01."],
  },
  {
    id: "keg-01.05.07",
    kodeBidang: "01",
    namaBidang: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA",
    kodeSubBidang: "01.05",
    namaSubBidang: "Sub Bidang Pertanahan",
    kodeKegiatan: "01.05.07",
    namaKegiatan: "Penentuan/Penegasan Batas/Patok Tanah Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.07 Bahan Patok; 5.2.2.06 Upah Pemasangan; 5.3.1.02 Pembuatan Patok Batas Tanah Desa",
    itemCodes: ["5.2.1.07.", "5.2.2.06.", "5.3.1.02."],
  },

  // ================= BIDANG 02 : PELAKSANAAN PEMBANGUNAN DESA =================
  // Sub-Bidang 02.01
  {
    id: "keg-02.01.01",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.01",
    namaSubBidang: "Sub Bidang Pendidikan",
    kodeKegiatan: "02.01.01",
    namaKegiatan: "Penyelenggaraan PAUD/TK/TPA/TKA/TPQ/Madrasah Non-Formal Milik Desa (Honor, Pakaian, dll.)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK PAUD/TPQ; 5.2.1.09 Pakaian Seragam Guru/Siswa; 5.2.2.03 Honor/Insentif Guru PAUD/TPA/TPQ/Guru Ngaji",
    itemCodes: ["5.2.1.01.", "5.2.1.09.", "5.2.2.03."],
  },
  {
    id: "keg-02.01.02",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.01",
    namaSubBidang: "Sub Bidang Pendidikan",
    kodeKegiatan: "02.01.02",
    namaKegiatan: "Dukungan Penyelenggaraan PAUD (APE, Sarana PAUD, dst.)",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.7.01 Alat Permainan Edukatif/APE yang Diserahkan; 5.3.2.04/09 Sarana/Mebelair PAUD Milik Desa",
    itemCodes: ["5.2.7.01.", "5.3.2.04.", "5.3.2.09."],
  },
  {
    id: "keg-02.01.03",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.01",
    namaSubBidang: "Sub Bidang Pendidikan",
    kodeKegiatan: "02.01.03",
    namaKegiatan: "Penyuluhan dan Pelatihan Pendidikan bagi Masyarakat",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.06 Makan Minum; 5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku",
    itemCodes: ["5.2.1.01.", "5.2.1.06.", "5.2.2.04.", "5.2.2.08."],
  },
  {
    id: "keg-02.01.04",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.01",
    namaSubBidang: "Sub Bidang Pendidikan",
    kodeKegiatan: "02.01.04",
    namaKegiatan: "Pemeliharaan Sarana dan Prasarana Perpustakaan/Taman Bacaan Desa/Sanggar Belajar Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.6.03 Pemeliharaan Bangunan Perpustakaan; 5.3.4.01–04 Rehab Gedung",
    itemCodes: ["5.2.6.03.", "5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  {
    id: "keg-02.01.05",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.01",
    namaSubBidang: "Sub Bidang Pendidikan",
    kodeKegiatan: "02.01.05",
    namaKegiatan: "Pemeliharaan Sarana dan Prasarana PAUD/TK/TPA/TKA/TPQ/Madrasah Non-Formal Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.07 Bahan Cat/Material; 5.2.2.06 Upah Tukang; 5.2.6.03 Pemeliharaan Bangunan PAUD",
    itemCodes: ["5.2.1.07.", "5.2.2.06.", "5.2.6.03."],
  },
  {
    id: "keg-02.01.06",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.01",
    namaSubBidang: "Sub Bidang Pendidikan",
    kodeKegiatan: "02.01.06",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/Prasarana/Alat Peraga PAUD/TK/TPA/TPQ",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.05 Papan Proyek; 5.3.2.04 Mebelair; 5.3.4.01 Honor TPK; 5.3.4.02 Upah Tenaga Kerja; 5.3.4.03 Bahan Baku; 5.3.4.04 Sewa Alat",
    itemCodes: ["5.2.1.05.", "5.3.2.04.", "5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  {
    id: "keg-02.01.07",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.01",
    namaSubBidang: "Sub Bidang Pendidikan",
    kodeKegiatan: "02.01.07",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Sarana Prasarana Perpustakaan/Taman Bacaan Desa",
    jenisBelanja: "5.3. Belanja Modal",
    rincianItem: "5.3.4.01 Honor TPK; 5.3.4.02 Upah Tenaga Kerja; 5.3.4.03 Bahan Baku Gedung; 5.3.4.04 Sewa Alat",
    itemCodes: ["5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  {
    id: "keg-02.01.08",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.01",
    namaSubBidang: "Sub Bidang Pendidikan",
    kodeKegiatan: "02.01.08",
    namaKegiatan: "Pengelolaan Perpustakaan Milik Desa (Pengadaan Buku-buku Bacaan, Honor Penjaga, dll.)",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.01 ATK; 5.2.2.03 Honor Petugas Perpustakaan; 5.3.9.05 Pengadaan Buku Perpustakaan Desa",
    itemCodes: ["5.2.1.01.", "5.2.2.03.", "5.3.9.05."],
  },
  {
    id: "keg-02.01.09",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.01",
    namaSubBidang: "Sub Bidang Pendidikan",
    kodeKegiatan: "02.01.09",
    namaKegiatan: "Pengembangan dan Pembinaan Sanggar Seni dan Belajar",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.06 Makan Minum; 5.2.2.04 Honor Pelatih Sanggar; 5.2.7.01 Perlengkapan Sanggar",
    itemCodes: ["5.2.1.06.", "5.2.2.04.", "5.2.7.01."],
  },
  {
    id: "keg-02.01.10",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.01",
    namaSubBidang: "Sub Bidang Pendidikan",
    kodeKegiatan: "02.01.10",
    namaKegiatan: "Dukungan Pendidikan bagi Siswa Miskin/Berprestasi",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.7.01 Seragam/Tas Sekolah; 5.2.7.05 Beasiswa/Bantuan Pendidikan Siswa Miskin/Berprestasi",
    itemCodes: ["5.2.7.01.", "5.2.7.05."],
  },
  // Sub-Bidang 02.02
  {
    id: "keg-02.02.01",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.02",
    namaSubBidang: "Sub Bidang Kesehatan",
    kodeKegiatan: "02.02.01",
    namaKegiatan: "Penyelenggaraan Pos Kesehatan Desa (PKD)/Polindes Milik Desa (Obat, Insentif, KB, dsb.)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.10 Obat-obatan & Alat Kesehatan Habis Pakai; 5.2.2.03 Honor Bidan/Perawat Desa",
    itemCodes: ["5.2.1.01.", "5.2.1.10.", "5.2.2.03."],
  },
  {
    id: "keg-02.02.02",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.02",
    namaSubBidang: "Sub Bidang Kesehatan",
    kodeKegiatan: "02.02.02",
    namaKegiatan: "Penyelenggaraan Posyandu (Makanan Tambahan, Kelas Ibu Hamil, Kelas Lansia, Insentif Kader)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK Posyandu; 5.2.1.09 Seragam Kader; 5.2.2.03 Insentif Kader Posyandu & KPM; 5.2.7.06 Makanan Tambahan/PMT Balita, Bumil, Lansia & Stunting",
    itemCodes: ["5.2.1.01.", "5.2.1.09.", "5.2.2.03.", "5.2.7.06."],
  },
  {
    id: "keg-02.02.03",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.02",
    namaSubBidang: "Sub Bidang Kesehatan",
    kodeKegiatan: "02.02.03",
    namaKegiatan: "Penyuluhan dan Pelatihan Bidang Kesehatan (Untuk Masyarakat, Tenaga dan Kader Kesehatan, Pencegahan Stunting)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.05 Spanduk/Leaflet; 5.2.1.06 Makan Minum Rembuk Stunting; 5.2.2.04 Honor Narasumber Kesehatan; 5.2.2.08 Uang Saku Kader",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.1.06.", "5.2.2.04.", "5.2.2.08."],
  },
  {
    id: "keg-02.02.04",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.02",
    namaSubBidang: "Sub Bidang Kesehatan",
    kodeKegiatan: "02.02.04",
    namaKegiatan: "Penyelenggaraan Desa Siaga Kesehatan (Operasional Mobil Siaga, Kader Desa Siaga)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.04 BBM Mobil Siaga Desa; 5.2.2.03 Honor Supir/Kader Desa Siaga; 5.2.5.06 Pajak STNK Mobil Siaga; 5.2.6.02 Servis Mobil Siaga",
    itemCodes: ["5.2.1.04.", "5.2.2.03.", "5.2.5.06.", "5.2.6.02."],
  },
  {
    id: "keg-02.02.05",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.02",
    namaSubBidang: "Sub Bidang Kesehatan",
    kodeKegiatan: "02.02.05",
    namaKegiatan: "Pembinaan Palang Merah Remaja (PMR) Tingkat Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.06 Makan Minum; 5.2.1.10 Perlengkapan P3K; 5.2.2.04 Honor Pelatih PMR",
    itemCodes: ["5.2.1.06.", "5.2.1.10.", "5.2.2.04."],
  },
  {
    id: "keg-02.02.06",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.02",
    namaSubBidang: "Sub Bidang Kesehatan",
    kodeKegiatan: "02.02.06",
    namaKegiatan: "Pengasuhan Bersama atau Bina Keluarga Balita (BKB)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.06 Makan Minum Pertemuan BKB; 5.2.2.03 Insentif Kader BKB",
    itemCodes: ["5.2.1.01.", "5.2.1.06.", "5.2.2.03."],
  },
  {
    id: "keg-02.02.07",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.02",
    namaSubBidang: "Sub Bidang Kesehatan",
    kodeKegiatan: "02.02.07",
    namaKegiatan: "Pembinaan dan Pengawasan Upaya Kesehatan Tradisional",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.06 Makan Minum; 5.2.2.04 Honor Narasumber; 5.2.7.04 Bibit Tanaman Obat Keluarga/TOGA",
    itemCodes: ["5.2.1.06.", "5.2.2.04.", "5.2.7.04."],
  },
  {
    id: "keg-02.02.08",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.02",
    namaSubBidang: "Sub Bidang Kesehatan",
    kodeKegiatan: "02.02.08",
    namaKegiatan: "Pemeliharaan Sarana/Prasarana Posyandu/Polindes/PKD",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.6.01 Servis Alat Kesehatan; 5.2.6.03 Pemeliharaan Gedung Posyandu",
    itemCodes: ["5.2.6.01.", "5.2.6.03."],
  },
  {
    id: "keg-02.02.09",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.02",
    namaSubBidang: "Sub Bidang Kesehatan",
    kodeKegiatan: "02.02.09",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan/Pengadaan Sarana/Prasarana Posyandu/Polindes/PKD",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.05 Papan Proyek; 5.3.2.04 Mebelair Posyandu; 5.3.2.06 Alat Antropometri/Timbangan Bayi; 5.3.4.01–04 Pembangunan Gedung Posyandu",
    itemCodes: ["5.2.1.05.", "5.3.2.04.", "5.3.2.06.", "5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  // Sub-Bidang 02.03
  {
    id: "keg-02.03.01",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.01",
    namaKegiatan: "Pemeliharaan Jalan Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.07 Bahan Aspal/Semen/Batu; 5.2.2.06 Upah Pekerja PKTD; 5.2.6.04 Pemeliharaan Jalan",
    itemCodes: ["5.2.1.07.", "5.2.2.06.", "5.2.6.04."],
  },
  {
    id: "keg-02.03.02",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.02",
    namaKegiatan: "Pemeliharaan Jalan Lingkungan Permukiman/Gang",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.07 Bahan Material; 5.2.2.06 Upah Pekerja PKTD; 5.2.6.04 Pemeliharaan Jalan",
    itemCodes: ["5.2.1.07.", "5.2.2.06.", "5.2.6.04."],
  },
  {
    id: "keg-02.03.03",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.03",
    namaKegiatan: "Pemeliharaan Jalan Usaha Tani",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.07 Bahan Material; 5.2.2.06 Upah Pekerja PKTD; 5.2.6.04 Pemeliharaan Jalan",
    itemCodes: ["5.2.1.07.", "5.2.2.06.", "5.2.6.04."],
  },
  {
    id: "keg-02.03.04",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.04",
    namaKegiatan: "Pemeliharaan Jembatan Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.07 Bahan Material; 5.2.2.06 Upah Tukang; 5.2.6.05 Pemeliharaan Jembatan",
    itemCodes: ["5.2.1.07.", "5.2.2.06.", "5.2.6.05."],
  },
  {
    id: "keg-02.03.05",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.05",
    namaKegiatan: "Pemeliharaan Prasarana Jalan Desa (Gorong-gorong, Selokan, Box/Slab Culvert, Drainase, Prasarana Jalan Lain)",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.07 Bahan Material; 5.2.2.06 Upah Pekerja PKTD; 5.2.6.04 / 5.2.6.06 Pemeliharaan Drainase/Prasarana Jalan",
    itemCodes: ["5.2.1.07.", "5.2.2.06.", "5.2.6.04.", "5.2.6.06."],
  },
  {
    id: "keg-02.03.06",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.06",
    namaKegiatan: "Pemeliharaan Gedung/Prasarana Balai Desa/Balai Kemasyarakatan",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.07 Bahan Cat/Material; 5.2.2.06 Upah Tukang; 5.2.6.03 Pemeliharaan Bangunan Balai; 5.3.4.01–04 Rehab",
    itemCodes: ["5.2.1.07.", "5.2.2.06.", "5.2.6.03.", "5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  {
    id: "keg-02.03.07",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.07",
    namaKegiatan: "Pemeliharaan Pemakaman Milik Desa/Situs Bersejarah Milik Desa/Petilasan Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.2.06 Upah Pembersihan Makam PKTD; 5.2.6.03 Pemeliharaan Bangunan/Pagar Makam",
    itemCodes: ["5.2.2.06.", "5.2.6.03."],
  },
  {
    id: "keg-02.03.08",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.08",
    namaKegiatan: "Pemeliharaan Embung Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.2.06 Upah Pekerja PKTD; 5.2.6.06 Pemeliharaan Embung",
    itemCodes: ["5.2.2.06.", "5.2.6.06."],
  },
  {
    id: "keg-02.03.09",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.09",
    namaKegiatan: "Pemeliharaan Monumen/Gapura/Batas Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.07 Cat/Material; 5.2.2.06 Upah Tukang; 5.2.6.03 Pemeliharaan Gapura",
    itemCodes: ["5.2.1.07.", "5.2.2.06.", "5.2.6.03."],
  },
  {
    id: "keg-02.03.10",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.10",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan/Pengerasan Jalan Desa (Betonisasi, Hotmix, Aspal — Termasuk Dana Samisade Kab. Bogor)",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.05 Papan Proyek & Prasasti; 5.3.5.01 Honor TPK Jalan; 5.3.5.02 Upah Tenaga Kerja; 5.3.5.03 Bahan Baku Ready Mix/Batu Split/Aspal/Besi; 5.3.5.04 Sewa Molen/Vibrator/Alat Berat",
    itemCodes: ["5.2.1.05.", "5.3.5.01.", "5.3.5.02.", "5.3.5.03.", "5.3.5.04."],
  },
  {
    id: "keg-02.03.11",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.11",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan/Pengerasan Jalan Lingkungan Permukiman/Gang (Paving Block, Rabat Beton)",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.05 Papan Proyek & Prasasti; 5.3.5.01 Honor TPK; 5.3.5.02 Upah Tenaga Kerja; 5.3.5.03 Bahan Paving Block/Abu Batu/Semen/Pasir; 5.3.5.04 Sewa Stamper/Molen",
    itemCodes: ["5.2.1.05.", "5.3.5.01.", "5.3.5.02.", "5.3.5.03.", "5.3.5.04."],
  },
  {
    id: "keg-02.03.12",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.12",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan/Pengerasan Jalan Usaha Tani",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.05 Papan Proyek; 5.3.5.01 Honor TPK; 5.3.5.02 Upah Pekerja PKTD; 5.3.5.03 Bahan Baku Perkerasan; 5.3.5.04 Sewa Alat",
    itemCodes: ["5.2.1.05.", "5.3.5.01.", "5.3.5.02.", "5.3.5.03.", "5.3.5.04."],
  },
  {
    id: "keg-02.03.13",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.13",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan/Pengerasan Jembatan Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.05 Papan Proyek; 5.3.6.01 Honor TPK Jembatan; 5.3.6.02 Upah Tenaga Kerja; 5.3.6.03 Bahan Baku Jembatan; 5.3.6.04 Sewa Peralatan",
    itemCodes: ["5.2.1.05.", "5.3.6.01.", "5.3.6.02.", "5.3.6.03.", "5.3.6.04."],
  },
  {
    id: "keg-02.03.14",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.14",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Prasarana Jalan Desa (Gorong-gorong, Selokan, Drainase, TPT/Dinding Penahan Tanah)",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.05 Papan Proyek; 5.3.5.01 Honor TPK; 5.3.5.02 Upah Tenaga Kerja; 5.3.5.03 Bahan Batu Kali/Semen/Pasir/U-Ditch; 5.3.5.04 Sewa Alat",
    itemCodes: ["5.2.1.05.", "5.3.5.01.", "5.3.5.02.", "5.3.5.03.", "5.3.5.04."],
  },
  {
    id: "keg-02.03.15",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.15",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Balai Desa/Balai Kemasyarakatan",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.05 Papan Proyek; 5.3.4.01 Honor TPK; 5.3.4.02 Upah Tenaga Kerja; 5.3.4.03 Bahan Baku Bangunan; 5.3.4.04 Sewa Peralatan",
    itemCodes: ["5.2.1.05.", "5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  {
    id: "keg-02.03.16",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.16",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Pemakaman Milik Desa/Situs Bersejarah/Petilasan",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.05 Papan Proyek; 5.3.4.01–04 TPK/Upah/Bahan/Sewa Pagar atau Bangunan Makam",
    itemCodes: ["5.2.1.05.", "5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  {
    id: "keg-02.03.17",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.17",
    namaKegiatan: "Pembuatan/Pemutakhiran Peta Wilayah dan Sosial Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.05 Cetak Peta Wilayah Desa; 5.2.2.04 Jasa Konsultan Pemetaan/GIS",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.2.04."],
  },
  {
    id: "keg-02.03.18",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.18",
    namaKegiatan: "Penyusunan Dokumen Perencanaan Tata Ruang Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.05 Cetak Dokumen; 5.2.1.06 Makan Minum; 5.2.2.04 Jasa Konsultan Perencanaan",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.1.06.", "5.2.2.04."],
  },
  {
    id: "keg-02.03.19",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.19",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Embung Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.05 Papan Proyek; 5.3.7.01 Honor TPK; 5.3.7.02 Upah Tenaga Kerja; 5.3.7.03 Bahan Baku; 5.3.7.04 Sewa Excavator/Alat",
    itemCodes: ["5.2.1.05.", "5.3.7.01.", "5.3.7.02.", "5.3.7.03.", "5.3.7.04."],
  },
  {
    id: "keg-02.03.20",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.03",
    namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
    kodeKegiatan: "02.03.20",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Monumen/Gapura/Batas Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.05 Papan Proyek; 5.3.4.01 Honor TPK; 5.3.4.02 Upah Tenaga Kerja; 5.3.4.03 Bahan Baku; 5.3.4.04 Sewa Alat",
    itemCodes: ["5.2.1.05.", "5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  // Sub-Bidang 02.04
  {
    id: "keg-02.04.01",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.04",
    namaSubBidang: "Sub Bidang Kawasan Permukiman",
    kodeKegiatan: "02.04.01",
    namaKegiatan: "Dukungan Pelaksanaan Program Pembangunan/Rehab Rumah Tidak Layak Huni (RTLH) GAKIN",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.2.01 Honor TPK; 5.2.7.03 Belanja Bantuan Bahan/Material Rehab RTLH yang Diserahkan kepada Masyarakat",
    itemCodes: ["5.2.2.01.", "5.2.7.03."],
  },
  {
    id: "keg-02.04.02",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.04",
    namaSubBidang: "Sub Bidang Kawasan Permukiman",
    kodeKegiatan: "02.04.02",
    namaKegiatan: "Pemeliharaan Sumur Resapan Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.2.06 Upah Pekerja; 5.2.6.06 Pemeliharaan Sumur Resapan",
    itemCodes: ["5.2.2.06.", "5.2.6.06."],
  },
  {
    id: "keg-02.04.03",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.04",
    namaSubBidang: "Sub Bidang Kawasan Permukiman",
    kodeKegiatan: "02.04.03",
    namaKegiatan: "Pemeliharaan Sumber Air Bersih Milik Desa (Mata Air/Tandon/Sumur Bor, dll.)",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.6.01 Servis Mesin Pompa Air; 5.2.6.07 Pemeliharaan Instalasi Air Bersih",
    itemCodes: ["5.2.6.01.", "5.2.6.07."],
  },
  {
    id: "keg-02.04.04",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.04",
    namaSubBidang: "Sub Bidang Kawasan Permukiman",
    kodeKegiatan: "02.04.04",
    namaKegiatan: "Pemeliharaan Sambungan Air Bersih ke Rumah Tangga (Pipanisasi, dll.)",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.07 Pipa/Lem/Sambungan; 5.2.2.06 Upah Tukang; 5.2.6.07 Pemeliharaan Jaringan Pipa",
    itemCodes: ["5.2.1.07.", "5.2.2.06.", "5.2.6.07."],
  },
  {
    id: "keg-02.04.05",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.04",
    namaSubBidang: "Sub Bidang Kawasan Permukiman",
    kodeKegiatan: "02.04.05",
    namaKegiatan: "Pemeliharaan Sanitasi Permukiman (Gorong-gorong, Selokan, Parit di luar Prasarana Jalan)",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.2.06 Upah Pekerja PKTD; 5.2.6.06 Pemeliharaan Saluran Sanitasi",
    itemCodes: ["5.2.2.06.", "5.2.6.06."],
  },
  {
    id: "keg-02.04.06",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.04",
    namaSubBidang: "Sub Bidang Kawasan Permukiman",
    kodeKegiatan: "02.04.06",
    namaKegiatan: "Pemeliharaan Fasilitas Jamban Umum/MCK Umum, dll.",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.03 Bahan Kebersihan; 5.2.6.03 Pemeliharaan Bangunan MCK",
    itemCodes: ["5.2.1.03.", "5.2.6.03."],
  },
  {
    id: "keg-02.04.07",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.04",
    namaSubBidang: "Sub Bidang Kawasan Permukiman",
    kodeKegiatan: "02.04.07",
    namaKegiatan: "Pemeliharaan Fasilitas Pengelolaan Sampah Desa/Permukiman (Penampungan, Bank Sampah, dll.)",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.04 BBM Pengangkut Sampah; 5.2.2.05 Honor Petugas Sampah; 5.2.6.03 Pemeliharaan TPS",
    itemCodes: ["5.2.1.04.", "5.2.2.05.", "5.2.6.03."],
  },
  {
    id: "keg-02.04.08",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.04",
    namaSubBidang: "Sub Bidang Kawasan Permukiman",
    kodeKegiatan: "02.04.08",
    namaKegiatan: "Pemeliharaan Sistem Pembuangan Air Limbah (Drainase, Air Limbah Rumah Tangga)",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.2.06 Upah Pekerja; 5.2.6.06 Pemeliharaan Saluran Air Limbah",
    itemCodes: ["5.2.2.06.", "5.2.6.06."],
  },
  {
    id: "keg-02.04.09",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.04",
    namaSubBidang: "Sub Bidang Kawasan Permukiman",
    kodeKegiatan: "02.04.09",
    namaKegiatan: "Pemeliharaan Taman/Taman Bermain Anak Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.07 Cat/Material; 5.2.2.05 Honor Petugas Taman; 5.2.6.03 Pemeliharaan Taman",
    itemCodes: ["5.2.1.07.", "5.2.2.05.", "5.2.6.03."],
  },
  {
    id: "keg-02.04.10",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.04",
    namaSubBidang: "Sub Bidang Kawasan Permukiman",
    kodeKegiatan: "02.04.10",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Sumur Resapan",
    jenisBelanja: "5.3. Belanja Modal",
    rincianItem: "5.3.7.01 Honor TPK; 5.3.7.02 Upah Tenaga Kerja; 5.3.7.03 Bahan Baku Buis Beton/Ijuk; 5.3.7.04 Sewa Alat",
    itemCodes: ["5.3.7.01.", "5.3.7.02.", "5.3.7.03.", "5.3.7.04."],
  },
  {
    id: "keg-02.04.11",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.04",
    namaSubBidang: "Sub Bidang Kawasan Permukiman",
    kodeKegiatan: "02.04.11",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Sumber Air Bersih Milik Desa (Sumur Bor, Bak Penampung, dll.)",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.05 Papan Proyek; 5.3.2.07 Mesin Pompa Submersible; 5.3.8.01 Honor TPK; 5.3.8.02 Upah Pengeboran/Tukang; 5.3.8.03 Bahan Baku Tandon/Pipa; 5.3.8.04 Sewa Mesin Bor",
    itemCodes: ["5.2.1.05.", "5.3.2.07.", "5.3.8.01.", "5.3.8.02.", "5.3.8.03.", "5.3.8.04."],
  },
  {
    id: "keg-02.04.12",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.04",
    namaSubBidang: "Sub Bidang Kawasan Permukiman",
    kodeKegiatan: "02.04.12",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Sambungan Air Bersih ke Rumah Tangga (Pipanisasi, dll.)",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.05 Papan Proyek; 5.3.8.01 Honor TPK; 5.3.8.02 Upah Tenaga Kerja; 5.3.8.03 Bahan Pipa HDPE/PVC/Meteran Air; 5.3.8.04 Sewa Alat",
    itemCodes: ["5.2.1.05.", "5.3.8.01.", "5.3.8.02.", "5.3.8.03.", "5.3.8.04."],
  },
  {
    id: "keg-02.04.13",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.04",
    namaSubBidang: "Sub Bidang Kawasan Permukiman",
    kodeKegiatan: "02.04.13",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Sanitasi Permukiman",
    jenisBelanja: "5.3. Belanja Modal",
    rincianItem: "5.3.7.01 Honor TPK; 5.3.7.02 Upah Tenaga Kerja; 5.3.7.03 Bahan Baku; 5.3.7.04 Sewa Alat",
    itemCodes: ["5.3.7.01.", "5.3.7.02.", "5.3.7.03.", "5.3.7.04."],
  },
  {
    id: "keg-02.04.14",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.04",
    namaSubBidang: "Sub Bidang Kawasan Permukiman",
    kodeKegiatan: "02.04.14",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Fasilitas Jamban Umum/MCK Umum, dll.",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.05 Papan Proyek; 5.3.4.01 Honor TPK; 5.3.4.02 Upah Tenaga Kerja; 5.3.4.03 Bahan Baku Bangunan MCK; 5.3.4.04 Sewa Alat",
    itemCodes: ["5.2.1.05.", "5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  {
    id: "keg-02.04.15",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.04",
    namaSubBidang: "Sub Bidang Kawasan Permukiman",
    kodeKegiatan: "02.04.15",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Fasilitas Pengelolaan Sampah Desa/Permukiman (TPS3R/Bank Sampah)",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.05 Papan Proyek; 5.3.3.03 Pengadaan Gerobak Sampah; 5.3.4.01–04 Pembangunan Hanggar TPS3R",
    itemCodes: ["5.2.1.05.", "5.3.3.03.", "5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  {
    id: "keg-02.04.16",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.04",
    namaSubBidang: "Sub Bidang Kawasan Permukiman",
    kodeKegiatan: "02.04.16",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Sistem Pembuangan Air Limbah (IPAL Komunal/Drainase)",
    jenisBelanja: "5.3. Belanja Modal",
    rincianItem: "5.3.7.01 Honor TPK; 5.3.7.02 Upah Tenaga Kerja; 5.3.7.03 Bahan Baku IPAL; 5.3.7.04 Sewa Alat",
    itemCodes: ["5.3.7.01.", "5.3.7.02.", "5.3.7.03.", "5.3.7.04."],
  },
  {
    id: "keg-02.04.17",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.04",
    namaSubBidang: "Sub Bidang Kawasan Permukiman",
    kodeKegiatan: "02.04.17",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Taman/Taman Bermain Anak Milik Desa",
    jenisBelanja: "5.3. Belanja Modal",
    rincianItem: "5.3.4.01 Honor TPK; 5.3.4.02 Upah Tenaga Kerja; 5.3.4.03 Bahan Baku Taman & Wahana; 5.3.4.04 Sewa Alat",
    itemCodes: ["5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  // Sub-Bidang 02.05
  {
    id: "keg-02.05.01",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.05",
    namaSubBidang: "Sub Bidang Kehutanan dan Lingkungan Hidup",
    kodeKegiatan: "02.05.01",
    namaKegiatan: "Pengelolaan Hutan Milik Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.11 Pupuk; 5.2.2.06 Upah Pemeliharaan Hutan Desa",
    itemCodes: ["5.2.1.11.", "5.2.2.06."],
  },
  {
    id: "keg-02.05.02",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.05",
    namaSubBidang: "Sub Bidang Kehutanan dan Lingkungan Hidup",
    kodeKegiatan: "02.05.02",
    namaKegiatan: "Pengelolaan Lingkungan Hidup Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.2.06 Upah Gotong Royong/Penghijauan; 5.2.7.04 Bibit Pohon Pelindung",
    itemCodes: ["5.2.2.06.", "5.2.7.04."],
  },
  {
    id: "keg-02.05.03",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.05",
    namaSubBidang: "Sub Bidang Kehutanan dan Lingkungan Hidup",
    kodeKegiatan: "02.05.03",
    namaKegiatan: "Pelatihan/Sosialisasi/Penyuluhan tentang Lingkungan Hidup",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.06 Makan Minum; 5.2.2.04 Honor Narasumber",
    itemCodes: ["5.2.1.06.", "5.2.2.04."],
  },
  // Sub-Bidang 02.06
  {
    id: "keg-02.06.01",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.06",
    namaSubBidang: "Sub Bidang Perhubungan, Komunikasi, dan Informatika",
    kodeKegiatan: "02.06.01",
    namaKegiatan: "Pembuatan Rambu-rambu di Jalan Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.07 Bahan Rambu; 5.3.9.01–04 Pemasangan Cermin Tikungan/Rambu Jalan",
    itemCodes: ["5.2.1.07.", "5.3.9.01.", "5.3.9.02.", "5.3.9.03.", "5.3.9.04."],
  },
  {
    id: "keg-02.06.02",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.06",
    namaSubBidang: "Sub Bidang Perhubungan, Komunikasi, dan Informatika",
    kodeKegiatan: "02.06.02",
    namaKegiatan: "Penyelenggaraan Informasi Publik Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.05 Cetak Baliho/Billboard APBDes & Realisasi; 5.2.5.03 Publikasi Media",
    itemCodes: ["5.2.1.05.", "5.2.5.03."],
  },
  {
    id: "keg-02.06.03",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.06",
    namaSubBidang: "Sub Bidang Perhubungan, Komunikasi, dan Informatika",
    kodeKegiatan: "02.06.03",
    namaKegiatan: "Pengelolaan dan Pembuatan Jaringan/Instalasi Komunikasi dan Informasi Lokal Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.5.04 Langganan Internet Publik; 5.3.2.08 Router/Perangkat Wi-Fi; 5.3.8.01–04 Instalasi Jaringan",
    itemCodes: ["5.2.5.04.", "5.3.2.08.", "5.3.8.01.", "5.3.8.02.", "5.3.8.03.", "5.3.8.04."],
  },
  // Sub-Bidang 02.07
  {
    id: "keg-02.07.01",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.07",
    namaSubBidang: "Sub Bidang Energi dan Sumber Daya Mineral",
    kodeKegiatan: "02.07.01",
    namaKegiatan: "Pemeliharaan Sarana dan Prasarana Energi Alternatif Tingkat Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.02 Lampu/Baterai PJU; 5.2.6.07 Pemeliharaan PJU",
    itemCodes: ["5.2.1.02.", "5.2.6.07."],
  },
  {
    id: "keg-02.07.02",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.07",
    namaSubBidang: "Sub Bidang Energi dan Sumber Daya Mineral",
    kodeKegiatan: "02.07.02",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Sarana dan Prasarana Energi Alternatif Tingkat Desa (PJU Desa)",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.05 Papan Proyek; 5.3.8.01 Honor TPK; 5.3.8.02 Upah Pemasangan; 5.3.8.03 Tiang & Lampu PJU Tenaga Surya/LED; 5.3.8.04 Sewa Alat",
    itemCodes: ["5.2.1.05.", "5.3.8.01.", "5.3.8.02.", "5.3.8.03.", "5.3.8.04."],
  },
  // Sub-Bidang 02.08
  {
    id: "keg-02.08.01",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.08",
    namaSubBidang: "Sub Bidang Pariwisata",
    kodeKegiatan: "02.08.01",
    namaKegiatan: "Pemeliharaan Sarana dan Prasarana Pariwisata Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.6.03 Pemeliharaan Bangunan Wisata Desa",
    itemCodes: ["5.2.6.03."],
  },
  {
    id: "keg-02.08.02",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.08",
    namaSubBidang: "Sub Bidang Pariwisata",
    kodeKegiatan: "02.08.02",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Sarana dan Prasarana Pariwisata Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.3.4.01–04 Pembangunan Fasilitas Wisata Desa",
    itemCodes: ["5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  {
    id: "keg-02.08.03",
    kodeBidang: "02",
    namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA",
    kodeSubBidang: "02.08",
    namaSubBidang: "Sub Bidang Pariwisata",
    kodeKegiatan: "02.08.03",
    namaKegiatan: "Pengembangan Pariwisata Tingkat Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.05 Brosur/Promosi Wisata; 5.2.1.06 Makan Minum; 5.2.2.04 Pelatihan Pokdarwis",
    itemCodes: ["5.2.1.05.", "5.2.1.06.", "5.2.2.04."],
  },

  // ================= BIDANG 03 : PEMBINAAN KEMASYARAKATAN DESA =================
  // Sub-Bidang 03.01
  {
    id: "keg-03.01.01",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.01",
    namaSubBidang: "Sub Bidang Ketenteraman, Ketertiban Umum, dan Perlindungan Masyarakat",
    kodeKegiatan: "03.01.01",
    namaKegiatan: "Pengadaan/Penyelenggaraan Pos Keamanan Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.06 Makan Minum Ronda; 5.3.4.01–04 Pembangunan Pos Kamling",
    itemCodes: ["5.2.1.06.", "5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  {
    id: "keg-03.01.02",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.01",
    namaSubBidang: "Sub Bidang Ketenteraman, Ketertiban Umum, dan Perlindungan Masyarakat",
    kodeKegiatan: "03.01.02",
    namaKegiatan: "Penguatan dan Peningkatan Kapasitas Tenaga Keamanan/Ketertiban (Satlinmas)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.09 Seragam & Atribut Linmas; 5.2.2.03 Insentif/Honor Anggota Satlinmas; 5.2.2.04 Pelatihan Linmas",
    itemCodes: ["5.2.1.09.", "5.2.2.03.", "5.2.2.04."],
  },
  {
    id: "keg-03.01.03",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.01",
    namaSubBidang: "Sub Bidang Ketenteraman, Ketertiban Umum, dan Perlindungan Masyarakat",
    kodeKegiatan: "03.01.03",
    namaKegiatan: "Koordinasi Pembinaan Ketentraman, Ketertiban, dan Perlindungan Masyarakat",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.06 Makan Minum Rapat Forkopimcam/Babinsa/Bhabinkamtibmas; 5.2.3.01 Perjalanan Dinas",
    itemCodes: ["5.2.1.06.", "5.2.3.01."],
  },
  {
    id: "keg-03.01.04",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.01",
    namaSubBidang: "Sub Bidang Ketenteraman, Ketertiban Umum, dan Perlindungan Masyarakat",
    kodeKegiatan: "03.01.04",
    namaKegiatan: "Pelatihan Kesiapsiagaan/Tanggap Bencana Skala Lokal Desa (Destana)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.06 Makan Minum; 5.2.2.04 Honor Narasumber BPBD; 5.2.2.08 Uang Saku Relawan",
    itemCodes: ["5.2.1.06.", "5.2.2.04.", "5.2.2.08."],
  },
  {
    id: "keg-03.01.05",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.01",
    namaSubBidang: "Sub Bidang Ketenteraman, Ketertiban Umum, dan Perlindungan Masyarakat",
    kodeKegiatan: "03.01.05",
    namaKegiatan: "Penyediaan Pos Kesiapsiagaan Bencana Skala Lokal Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.03 Perlengkapan Darurat; 5.3.2.08 HT/Alat Komunikasi Kebencanaan",
    itemCodes: ["5.2.1.03.", "5.3.2.08."],
  },
  {
    id: "keg-03.01.06",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.01",
    namaSubBidang: "Sub Bidang Ketenteraman, Ketertiban Umum, dan Perlindungan Masyarakat",
    kodeKegiatan: "03.01.06",
    namaKegiatan: "Bantuan Hukum untuk Aparatur Desa dan Masyarakat Miskin",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.2.04 Jasa Konsultasi/Pendampingan Hukum",
    itemCodes: ["5.2.2.04."],
  },
  {
    id: "keg-03.01.07",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.01",
    namaSubBidang: "Sub Bidang Ketenteraman, Ketertiban Umum, dan Perlindungan Masyarakat",
    kodeKegiatan: "03.01.07",
    namaKegiatan: "Pelatihan/Penyuluhan/Sosialisasi di Bidang Hukum dan Perlindungan Masyarakat (Kadarkum)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.06 Makan Minum; 5.2.2.04 Honor Narasumber",
    itemCodes: ["5.2.1.06.", "5.2.2.04."],
  },
  {
    id: "keg-03.01.90",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.01",
    namaSubBidang: "Sub Bidang Ketenteraman, Ketertiban Umum, dan Perlindungan Masyarakat",
    kodeKegiatan: "03.01.90",
    namaKegiatan: "Penyediaan Insentif/Operasional Linmas (Kode Lokal Siskeudes)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.2.03 Insentif/Honor Linmas; 5.2.1.09 Seragam Linmas",
    itemCodes: ["5.2.2.03.", "5.2.1.09."],
  },
  // Sub-Bidang 03.02
  {
    id: "keg-03.02.01",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.02",
    namaSubBidang: "Sub Bidang Kebudayaan dan Keagamaan",
    kodeKegiatan: "03.02.01",
    namaKegiatan: "Pembinaan Group Kesenian dan Kebudayaan Tingkat Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.06 Makan Minum; 5.2.2.04 Honor Pelatih Seni; 5.2.7.01 Kostum/Alat Seni",
    itemCodes: ["5.2.1.06.", "5.2.2.04.", "5.2.7.01."],
  },
  {
    id: "keg-03.02.02",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.02",
    namaSubBidang: "Sub Bidang Kebudayaan dan Keagamaan",
    kodeKegiatan: "03.02.02",
    namaKegiatan: "Pengiriman Kontingen Group Kesenian dan Kebudayaan sebagai Wakil Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.06 Makan Minum; 5.2.2.08 Uang Saku Kontingen; 5.2.4.03 Sewa Kendaraan",
    itemCodes: ["5.2.1.06.", "5.2.2.08.", "5.2.4.03."],
  },
  {
    id: "keg-03.02.03",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.02",
    namaSubBidang: "Sub Bidang Kebudayaan dan Keagamaan",
    kodeKegiatan: "03.02.03",
    namaKegiatan: "Penyelenggaraan Festival Kesenian, Adat/Kebudayaan, dan Keagamaan (HUT RI, PHBI, MTQ)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.05 Spanduk; 5.2.1.06 Makan Minum; 5.2.2.04 Honor Penceramah/Qori/Juri; 5.2.4.02 Sewa Panggung/Tenda/Sound",
    itemCodes: ["5.2.1.05.", "5.2.1.06.", "5.2.2.04.", "5.2.4.02."],
  },
  {
    id: "keg-03.02.04",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.02",
    namaSubBidang: "Sub Bidang Kebudayaan dan Keagamaan",
    kodeKegiatan: "03.02.04",
    namaKegiatan: "Pemeliharaan Sarana dan Prasarana Kebudayaan/Rumah Adat/Keagamaan Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.6.03 Pemeliharaan Bangunan",
    itemCodes: ["5.2.6.03."],
  },
  {
    id: "keg-03.02.05",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.02",
    namaSubBidang: "Sub Bidang Kebudayaan dan Keagamaan",
    kodeKegiatan: "03.02.05",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Sarana dan Prasarana Kebudayaan/Rumah Adat/Keagamaan Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.3.4.01–04 TPK/Upah/Bahan/Sewa Alat",
    itemCodes: ["5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  // Sub-Bidang 03.03
  {
    id: "keg-03.03.01",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.03",
    namaSubBidang: "Sub Bidang Kepemudaan dan Olah Raga",
    kodeKegiatan: "03.03.01",
    namaKegiatan: "Pengiriman Kontingen Kepemudaan dan Olah Raga sebagai Wakil Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.09 Kostum Tim; 5.2.2.08 Uang Saku Atlet; 5.2.4.03 Sewa Kendaraan",
    itemCodes: ["5.2.1.09.", "5.2.2.08.", "5.2.4.03."],
  },
  {
    id: "keg-03.03.02",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.03",
    namaSubBidang: "Sub Bidang Kepemudaan dan Olah Raga",
    kodeKegiatan: "03.03.02",
    namaKegiatan: "Penyelenggaraan Pelatihan Kepemudaan Tingkat Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.06 Makan Minum; 5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku Peserta",
    itemCodes: ["5.2.1.01.", "5.2.1.06.", "5.2.2.04.", "5.2.2.08."],
  },
  {
    id: "keg-03.03.03",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.03",
    namaSubBidang: "Sub Bidang Kepemudaan dan Olah Raga",
    kodeKegiatan: "03.03.03",
    namaKegiatan: "Penyelenggaraan Festival/Lomba Kepemudaan dan Olahraga Tingkat Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.05 Spanduk; 5.2.1.06 Makan Minum; 5.2.2.04 Honor Wasit/Juri; 5.2.7.01 Trophy/Hadiah Pembinaan",
    itemCodes: ["5.2.1.05.", "5.2.1.06.", "5.2.2.04.", "5.2.7.01."],
  },
  {
    id: "keg-03.03.04",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.03",
    namaSubBidang: "Sub Bidang Kepemudaan dan Olah Raga",
    kodeKegiatan: "03.03.04",
    namaKegiatan: "Pemeliharaan Sarana dan Prasarana Kepemudaan dan Olah Raga Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.2.06 Upah Perawatan Lapangan; 5.2.6.03 Pemeliharaan GOR/Lapangan Desa",
    itemCodes: ["5.2.2.06.", "5.2.6.03."],
  },
  {
    id: "keg-03.03.05",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.03",
    namaSubBidang: "Sub Bidang Kepemudaan dan Olah Raga",
    kodeKegiatan: "03.03.05",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Sarana dan Prasarana Kepemudaan dan Olah Raga Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.3.2.09 Peralatan Olahraga Desa; 5.3.4.01–04 Pembangunan Lapangan/GOR",
    itemCodes: ["5.3.2.09.", "5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  {
    id: "keg-03.03.06",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.03",
    namaSubBidang: "Sub Bidang Kepemudaan dan Olah Raga",
    kodeKegiatan: "03.03.06",
    namaKegiatan: "Pembinaan Karang Taruna/Klub Kepemudaan/Klub Olah Raga",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK Karang Taruna; 5.2.1.06 Makan Minum Rapat; 5.2.7.01 Perlengkapan Olahraga",
    itemCodes: ["5.2.1.01.", "5.2.1.06.", "5.2.7.01."],
  },
  // Sub-Bidang 03.04
  {
    id: "keg-03.04.01",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.04",
    namaSubBidang: "Sub Bidang Kelembagaan Masyarakat",
    kodeKegiatan: "03.04.01",
    namaKegiatan: "Pembinaan Lembaga Adat",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.06 Makan Minum; 5.2.3.01 Perjalanan Dinas",
    itemCodes: ["5.2.1.06.", "5.2.3.01."],
  },
  {
    id: "keg-03.04.02",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.04",
    namaSubBidang: "Sub Bidang Kelembagaan Masyarakat",
    kodeKegiatan: "03.04.02",
    namaKegiatan: "Pembinaan LKMD/LPM/LPMD",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK LPM; 5.2.1.06 Makan Minum Rapat LPM; 5.2.3.01 Perjalanan Dinas",
    itemCodes: ["5.2.1.01.", "5.2.1.06.", "5.2.3.01."],
  },
  {
    id: "keg-03.04.03",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.04",
    namaSubBidang: "Sub Bidang Kelembagaan Masyarakat",
    kodeKegiatan: "03.04.03",
    namaKegiatan: "Pembinaan PKK (Operasional TP-PKK Desa, Pokja I–IV)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK PKK; 5.2.1.05 Cetak Buku Administrasi PKK; 5.2.1.06 Makan Minum Rapat/Kegiatan Pokja; 5.2.1.09 Seragam PKK; 5.2.3.01 Perjalanan Dinas PKK",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.1.06.", "5.2.1.09.", "5.2.3.01."],
  },
  {
    id: "keg-03.04.04",
    kodeBidang: "03",
    namaBidang: "BIDANG PEMBINAAN KEMASYARAKATAN DESA",
    kodeSubBidang: "03.04",
    namaSubBidang: "Sub Bidang Kelembagaan Masyarakat",
    kodeKegiatan: "03.04.04",
    namaKegiatan: "Pelatihan Pembinaan Lembaga Kemasyarakatan (RT, RW, LPM, PKK, Karang Taruna)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.06 Makan Minum; 5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku Peserta",
    itemCodes: ["5.2.1.01.", "5.2.1.06.", "5.2.2.04.", "5.2.2.08."],
  },

  // ================= BIDANG 04 : PEMBERDAYAAN MASYARAKAT DESA =================
  // Sub-Bidang 04.01
  {
    id: "keg-04.01.01",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.01",
    namaSubBidang: "Sub Bidang Kelautan dan Perikanan",
    kodeKegiatan: "04.01.01",
    namaKegiatan: "Pemeliharaan Karamba/Kolam Perikanan Darat Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.6.06 Pemeliharaan Kolam Desa",
    itemCodes: ["5.2.6.06."],
  },
  {
    id: "keg-04.01.02",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.01",
    namaSubBidang: "Sub Bidang Kelautan dan Perikanan",
    kodeKegiatan: "04.01.02",
    namaKegiatan: "Pemeliharaan Pelabuhan Perikanan Sungai/Kecil Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.6.03 Pemeliharaan Dermaga Kecil",
    itemCodes: ["5.2.6.03."],
  },
  {
    id: "keg-04.01.03",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.01",
    namaSubBidang: "Sub Bidang Kelautan dan Perikanan",
    kodeKegiatan: "04.01.03",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Karamba/Kolam Perikanan Darat Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.3.7.01–04 Pembangunan Kolam Desa",
    itemCodes: ["5.3.7.01.", "5.3.7.02.", "5.3.7.03.", "5.3.7.04."],
  },
  {
    id: "keg-04.01.04",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.01",
    namaSubBidang: "Sub Bidang Kelautan dan Perikanan",
    kodeKegiatan: "04.01.04",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Pelabuhan Perikanan Sungai/Kecil Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.3.4.01–04 TPK/Upah/Bahan/Sewa",
    itemCodes: ["5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  {
    id: "keg-04.01.05",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.01",
    namaSubBidang: "Sub Bidang Kelautan dan Perikanan",
    kodeKegiatan: "04.01.05",
    namaKegiatan: "Bantuan Perikanan (Bibit/Pakan/dll.)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.7.02 Peralatan Perikanan Masyarakat; 5.2.7.04 Bantuan Bibit Ikan & Pakan untuk Kelompok",
    itemCodes: ["5.2.7.02.", "5.2.7.04."],
  },
  {
    id: "keg-04.01.06",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.01",
    namaSubBidang: "Sub Bidang Kelautan dan Perikanan",
    kodeKegiatan: "04.01.06",
    namaKegiatan: "Pelatihan/Bimtek/Pengenalan Teknologi Tepat Guna untuk Perikanan Darat",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.06 Makan Minum; 5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku",
    itemCodes: ["5.2.1.06.", "5.2.2.04.", "5.2.2.08."],
  },
  // Sub-Bidang 04.02
  {
    id: "keg-04.02.01",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.02",
    namaSubBidang: "Sub Bidang Pertanian dan Peternakan",
    kodeKegiatan: "04.02.01",
    namaKegiatan: "Peningkatan Produksi Tanaman Pangan (Alat Produksi/Pengolahan Pertanian, Bibit/Pupuk)",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.7.02 Alsintan untuk Poktan; 5.2.7.04 Bibit Padi/Palawija/Pupuk; 5.3.2.07 Mesin Pertanian Aset Desa",
    itemCodes: ["5.2.7.02.", "5.2.7.04.", "5.3.2.07."],
  },
  {
    id: "keg-04.02.02",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.02",
    namaSubBidang: "Sub Bidang Pertanian dan Peternakan",
    kodeKegiatan: "04.02.02",
    namaKegiatan: "Peningkatan Produksi Peternakan (Alat Pengelolaan Peternakan, Kandang, Bibit Ternak)",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.7.04 Bibit Kambing/Domba/Unggas & Pakan; 5.3.4.01–04 Pembangunan Kandang Komunal Desa",
    itemCodes: ["5.2.7.04.", "5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  {
    id: "keg-04.02.03",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.02",
    namaSubBidang: "Sub Bidang Pertanian dan Peternakan",
    kodeKegiatan: "04.02.03",
    namaKegiatan: "Penguatan Ketahanan Pangan Tingkat Desa (Lumbung Desa, Program Ketahanan Pangan Nabati & Hewani)",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.7.02 Peralatan Tani/Ternak Masyarakat; 5.2.7.04 Bibit Tanaman/Ternak/Ikan; 5.3.2.07 Mesin Pengolah Pangan; 5.3.4.01–04 Lumbung Pangan Desa",
    itemCodes: ["5.2.7.02.", "5.2.7.04.", "5.3.2.07.", "5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  {
    id: "keg-04.02.04",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.02",
    namaSubBidang: "Sub Bidang Pertanian dan Peternakan",
    kodeKegiatan: "04.02.04",
    namaKegiatan: "Pemeliharaan Saluran Irigasi Tersier/Sederhana",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.2.06 Upah Pekerja PKTD; 5.2.6.06 Pemeliharaan Saluran Irigasi",
    itemCodes: ["5.2.2.06.", "5.2.6.06."],
  },
  {
    id: "keg-04.02.05",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.02",
    namaSubBidang: "Sub Bidang Pertanian dan Peternakan",
    kodeKegiatan: "04.02.05",
    namaKegiatan: "Pelatihan/Bimtek/Pengenalan Teknologi Tepat Guna untuk Pertanian/Peternakan",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.06 Makan Minum; 5.2.2.04 Honor Narasumber Penyuluh; 5.2.2.08 Uang Saku Petani",
    itemCodes: ["5.2.1.06.", "5.2.2.04.", "5.2.2.08."],
  },
  {
    id: "keg-04.02.06",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.02",
    namaSubBidang: "Sub Bidang Pertanian dan Peternakan",
    kodeKegiatan: "04.02.06",
    namaKegiatan: "Pembangunan Saluran Irigasi Tersier/Sederhana",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.05 Papan Proyek; 5.3.7.01 Honor TPK; 5.3.7.02 Upah Tenaga Kerja; 5.3.7.03 Bahan Batu/Semen/Pasir; 5.3.7.04 Sewa Alat",
    itemCodes: ["5.2.1.05.", "5.3.7.01.", "5.3.7.02.", "5.3.7.03.", "5.3.7.04."],
  },
  // Sub-Bidang 04.03
  {
    id: "keg-04.03.01",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.03",
    namaSubBidang: "Sub Bidang Peningkatan Kapasitas Aparatur Desa",
    kodeKegiatan: "04.03.01",
    namaKegiatan: "Peningkatan Kapasitas Kepala Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.3.01–02 Perjalanan Dinas Bimtek; 5.2.3.03 Biaya Kontribusi Pelatihan/Bimtek Kades",
    itemCodes: ["5.2.3.01.", "5.2.3.02.", "5.2.3.03."],
  },
  {
    id: "keg-04.03.02",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.03",
    namaSubBidang: "Sub Bidang Peningkatan Kapasitas Aparatur Desa",
    kodeKegiatan: "04.03.02",
    namaKegiatan: "Peningkatan Kapasitas Perangkat Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.3.01–02 Perjalanan Dinas Bimtek; 5.2.3.03 Biaya Kontribusi Bimtek Siskeudes/Sipades/Perencanaan",
    itemCodes: ["5.2.3.01.", "5.2.3.02.", "5.2.3.03."],
  },
  {
    id: "keg-04.03.03",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.03",
    namaSubBidang: "Sub Bidang Peningkatan Kapasitas Aparatur Desa",
    kodeKegiatan: "04.03.03",
    namaKegiatan: "Peningkatan Kapasitas BPD",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.3.01–02 Perjalanan Dinas Bimtek; 5.2.3.03 Biaya Kontribusi Bimtek BPD",
    itemCodes: ["5.2.3.01.", "5.2.3.02.", "5.2.3.03."],
  },
  // Sub-Bidang 04.04
  {
    id: "keg-04.04.01",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.04",
    namaSubBidang: "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
    kodeKegiatan: "04.04.01",
    namaKegiatan: "Pelatihan/Penyuluhan Pemberdayaan Perempuan",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.06 Makan Minum; 5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku Peserta",
    itemCodes: ["5.2.1.01.", "5.2.1.06.", "5.2.2.04.", "5.2.2.08."],
  },
  {
    id: "keg-04.04.02",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.04",
    namaSubBidang: "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
    kodeKegiatan: "04.04.02",
    namaKegiatan: "Pelatihan/Penyuluhan Perlindungan Anak",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.05 Spanduk; 5.2.1.06 Makan Minum; 5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku",
    itemCodes: ["5.2.1.05.", "5.2.1.06.", "5.2.2.04.", "5.2.2.08."],
  },
  {
    id: "keg-04.04.03",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.04",
    namaSubBidang: "Sub Bidang Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
    kodeKegiatan: "04.04.03",
    namaKegiatan: "Pelatihan dan Penguatan Penyandang Difabel/Penyandang Disabilitas",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.06 Makan Minum; 5.2.2.04 Honor Pelatih; 5.2.7.01 Alat Bantu/Perlengkapan Difabel",
    itemCodes: ["5.2.1.06.", "5.2.2.04.", "5.2.7.01."],
  },
  // Sub-Bidang 04.05
  {
    id: "keg-04.05.01",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.05",
    namaSubBidang: "Sub Bidang Koperasi, Usaha Mikro Kecil dan Menengah (UMKM)",
    kodeKegiatan: "04.05.01",
    namaKegiatan: "Pelatihan Manajemen Pengelolaan Koperasi/KUD/UMKM",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.06 Makan Minum; 5.2.2.04 Honor Narasumber; 5.2.2.08 Uang Saku Pelaku UMKM",
    itemCodes: ["5.2.1.01.", "5.2.1.06.", "5.2.2.04.", "5.2.2.08."],
  },
  {
    id: "keg-04.05.02",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.05",
    namaSubBidang: "Sub Bidang Koperasi, Usaha Mikro Kecil dan Menengah (UMKM)",
    kodeKegiatan: "04.05.02",
    namaKegiatan: "Pengembangan Sarana Prasarana Usaha Mikro, Kecil dan Menengah serta Koperasi",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.7.02 Bantuan Peralatan Usaha UMKM; 5.3.2.07 Mesin Produksi Aset Desa",
    itemCodes: ["5.2.7.02.", "5.3.2.07."],
  },
  {
    id: "keg-04.05.03",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.05",
    namaSubBidang: "Sub Bidang Koperasi, Usaha Mikro Kecil dan Menengah (UMKM)",
    kodeKegiatan: "04.05.03",
    namaKegiatan: "Pengadaan Teknologi Tepat Guna untuk Pengembangan Ekonomi Pedesaan Non-Pertanian",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.7.02 Bantuan Mesin TTG; 5.3.2.07 Mesin TTG Milik Desa",
    itemCodes: ["5.2.7.02.", "5.3.2.07."],
  },
  // Sub-Bidang 04.06
  {
    id: "keg-04.06.01",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.06",
    namaSubBidang: "Sub Bidang Dukungan Penanaman Modal",
    kodeKegiatan: "04.06.01",
    namaKegiatan: "Pembentukan BUM Desa (Persiapan dan Pembentukan Awal BUM Desa)",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.01 ATK; 5.2.1.05 Cetak AD/ART BUMDes; 5.2.1.06 Makan Minum Musdes Pendirian BUMDes",
    itemCodes: ["5.2.1.01.", "5.2.1.05.", "5.2.1.06."],
  },
  {
    id: "keg-04.06.02",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.06",
    namaSubBidang: "Sub Bidang Dukungan Penanaman Modal",
    kodeKegiatan: "04.06.02",
    namaKegiatan: "Pelatihan Pengelolaan BUM Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.06 Makan Minum; 5.2.2.04 Honor Narasumber; 5.2.3.03 Biaya Bimtek Pengurus BUMDes",
    itemCodes: ["5.2.1.06.", "5.2.2.04.", "5.2.3.03."],
  },
  // Sub-Bidang 04.07
  {
    id: "keg-04.07.01",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.07",
    namaSubBidang: "Sub Bidang Perdagangan dan Perindustrian",
    kodeKegiatan: "04.07.01",
    namaKegiatan: "Pemeliharaan Pasar Desa/Kios Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.6.03 Pemeliharaan Bangunan Pasar/Kios Desa",
    itemCodes: ["5.2.6.03."],
  },
  {
    id: "keg-04.07.02",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.07",
    namaSubBidang: "Sub Bidang Perdagangan dan Perindustrian",
    kodeKegiatan: "04.07.02",
    namaKegiatan: "Pembangunan/Rehabilitasi/Peningkatan Pasar Desa/Kios Milik Desa",
    jenisBelanja: "5.2. / 5.3. Barang & Jasa / Modal",
    rincianItem: "5.2.1.05 Papan Proyek; 5.3.4.01–04 TPK/Upah/Bahan/Sewa Alat",
    itemCodes: ["5.2.1.05.", "5.3.4.01.", "5.3.4.02.", "5.3.4.03.", "5.3.4.04."],
  },
  {
    id: "keg-04.07.03",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.07",
    namaSubBidang: "Sub Bidang Perdagangan dan Perindustrian",
    kodeKegiatan: "04.07.03",
    namaKegiatan: "Pengembangan Industri Kecil Level Desa",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.06 Makan Minum; 5.2.2.04 Pendampingan IKM; 5.2.7.01 Bahan Kemasan Produk",
    itemCodes: ["5.2.1.06.", "5.2.2.04.", "5.2.7.01."],
  },
  {
    id: "keg-04.07.04",
    kodeBidang: "04",
    namaBidang: "BIDANG PEMBERDAYAAN MASYARAKAT DESA",
    kodeSubBidang: "04.07",
    namaSubBidang: "Sub Bidang Perdagangan dan Perindustrian",
    kodeKegiatan: "04.07.04",
    namaKegiatan: "Pembentukan/Fasilitasi/Pelatihan/Pendampingan Kelompok Usaha Ekonomi Produktif",
    jenisBelanja: "5.2. Belanja Barang dan Jasa",
    rincianItem: "5.2.1.06 Makan Minum; 5.2.2.04 Honor Narasumber; 5.2.7.02 Bantuan Peralatan Kelompok Usaha",
    itemCodes: ["5.2.1.06.", "5.2.2.04.", "5.2.7.02."],
  },

  // ================= BIDANG 05 : PENANGGULANGAN BENCANA, KEADAAN DARURAT DAN MENDESAK DESA =================
  {
    id: "keg-05.01.00",
    kodeBidang: "05",
    namaBidang: "BIDANG PENANGGULANGAN BENCANA, KEADAAN DARURAT DAN MENDESAK DESA",
    kodeSubBidang: "05.01",
    namaSubBidang: "Sub Bidang Penanggulangan Bencana",
    kodeKegiatan: "05.01.00",
    namaKegiatan: "Kegiatan Penanggulangan Bencana",
    jenisBelanja: "5.4. Belanja Tak Terduga",
    rincianItem: "5.4.1.01 Belanja Tak Terduga untuk Evakuasi, Dapur Umum, Logistik Darurat, Perbaikan Darurat Pascabencana",
    itemCodes: ["5.4.1.01."],
  },
  {
    id: "keg-05.02.00",
    kodeBidang: "05",
    namaBidang: "BIDANG PENANGGULANGAN BENCANA, KEADAAN DARURAT DAN MENDESAK DESA",
    kodeSubBidang: "05.02",
    namaSubBidang: "Sub Bidang Keadaan Darurat",
    kodeKegiatan: "05.02.00",
    namaKegiatan: "Penanganan Keadaan Darurat",
    jenisBelanja: "5.4. Belanja Tak Terduga",
    rincianItem: "5.4.1.01 Belanja Tak Terduga untuk Penanganan Wabah/KLB/Krisis Kesehatan Masyarakat",
    itemCodes: ["5.4.1.01."],
  },
  {
    id: "keg-05.03.00",
    kodeBidang: "05",
    namaBidang: "BIDANG PENANGGULANGAN BENCANA, KEADAAN DARURAT DAN MENDESAK DESA",
    kodeSubBidang: "05.03",
    namaSubBidang: "Sub Bidang Keadaan Mendesak",
    kodeKegiatan: "05.03.00",
    namaKegiatan: "Penanganan Keadaan Mendesak (BLT Dana Desa)",
    jenisBelanja: "5.4. Belanja Tak Terduga",
    rincianItem: "5.4.1.01 Belanja Tak Terduga untuk Penyaluran Bantuan Langsung Tunai / BLT Desa",
    itemCodes: ["5.4.1.01."],
  },
];

// =========================================================================
// 5. DAFTAR PARAMETER KODE OUTPUT KEGIATAN KABUPATEN BOGOR
// =========================================================================
export const INITIAL_KODE_REKENING_LIST: KodeRekeningItem[] = [
  { id: "kr-110101", kodeBidang: "01", namaBidang: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", kodeSubBidang: "01.01", namaSubBidang: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeKegiatan: "01.01.01", namaKegiatan: "Penyediaan Penghasilan Tetap dan Tunjangan Kepala Desa", kodeOutput: "110101", uraianOutput: "Penghasilan Tetap Kepala Desa", satuanOutput: "OB (Orang/Bulan)" },
  { id: "kr-110102", kodeBidang: "01", namaBidang: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", kodeSubBidang: "01.01", namaSubBidang: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeKegiatan: "01.01.01", namaKegiatan: "Penyediaan Penghasilan Tetap dan Tunjangan Kepala Desa", kodeOutput: "110102", uraianOutput: "Tunjangan Kepala Desa", satuanOutput: "OB (Orang/Bulan)" },
  { id: "kr-110201", kodeBidang: "01", namaBidang: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", kodeSubBidang: "01.01", namaSubBidang: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeKegiatan: "01.01.02", namaKegiatan: "Penyediaan Penghasilan Tetap dan Tunjangan Perangkat Desa", kodeOutput: "110201", uraianOutput: "Penghasilan Tetap Perangkat Desa", satuanOutput: "OB (Orang/Bulan)" },
  { id: "kr-110202", kodeBidang: "01", namaBidang: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", kodeSubBidang: "01.01", namaSubBidang: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeKegiatan: "01.01.02", namaKegiatan: "Penyediaan Penghasilan Tetap dan Tunjangan Perangkat Desa", kodeOutput: "110202", uraianOutput: "Tunjangan Perangkat Desa", satuanOutput: "OB (Orang/Bulan)" },
  { id: "kr-110401", kodeBidang: "01", namaBidang: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", kodeSubBidang: "01.01", namaSubBidang: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeKegiatan: "01.01.04", namaKegiatan: "Penyediaan Operasional Pemerintah Desa (ATK, Honor PKPKD dan PPKD dll)", kodeOutput: "110401", uraianOutput: "Operasional Pemerintah Desa", satuanOutput: "Paket" },
  { id: "kr-110501", kodeBidang: "01", namaBidang: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", kodeSubBidang: "01.01", namaSubBidang: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeKegiatan: "01.01.05", namaKegiatan: "Penyediaan Tunjangan BPD", kodeOutput: "110501", uraianOutput: "Tunjangan BPD", satuanOutput: "OB (Orang/Bulan)" },
  { id: "kr-110701", kodeBidang: "01", namaBidang: "BIDANG PENYELENGGARAN PEMERINTAHAN DESA", kodeSubBidang: "01.01", namaSubBidang: "Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa", kodeKegiatan: "01.01.07", namaKegiatan: "Penyediaan Insentif/Operasional RT/RW", kodeOutput: "110701", uraianOutput: "Operasional RT/RW", satuanOutput: "Paket" },
  { id: "kr-231001", kodeBidang: "02", namaBidang: "BIDANG PELAKSANAAN PEMBANGUNAN DESA", kodeSubBidang: "02.03", namaSubBidang: "Sub Bidang Pekerjaan Umum dan Penataan Ruang", kodeKegiatan: "02.03.10", namaKegiatan: "Pembangunan/Rehabilitas/Peningkatan/Pengerasan Jalan Desa", kodeOutput: "231001", uraianOutput: "Jalan Desa", satuanOutput: "Meter (M)" },
  { id: "kr-530001", kodeBidang: "05", namaBidang: "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK DESA", kodeSubBidang: "05.03", namaSubBidang: "Sub Bidang Keadaan Mendesak", kodeKegiatan: "05.03.00", namaKegiatan: "Penanganan Keadaan Mendesak", kodeOutput: "530001", uraianOutput: "Bantuan Langsung Tunai (BLT)", satuanOutput: "KK" }
];

// Storage Keys
const LOCAL_STORAGE_KEY_OUTPUT = "desa_cimanggu_kode_rekening_list_v1";
const LOCAL_STORAGE_KEY_KEGIATAN = "desa_cimanggu_kode_kegiatan_list_v1";
const LOCAL_STORAGE_KEY_SUMBER_DANA = "desa_cimanggu_sumber_dana_list_v1";
const LOCAL_STORAGE_KEY_KOROLARI = "desa_cimanggu_korolari_list_v1";
const LOCAL_STORAGE_KEY_REKENING_APBDES = "desa_cimanggu_rekening_apbdes_list_v1";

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
  belanjaLevel4.sort((a, b) => a.kode.localeCompare(b.kode));
  return { byCode, belanjaLevel4 };
}

// 1. Kode Output
export function getSavedKodeRekeningList(): KodeRekeningItem[] {
  if (typeof window === "undefined") return INITIAL_KODE_REKENING_LIST;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY_OUTPUT);
    if (outputCache && outputCache.raw === raw) return outputCache.value;
    let value = INITIAL_KODE_REKENING_LIST;
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) value = parsed;
    }
    outputCache = { raw, value };
    return value;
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
    if (kegiatanCache && kegiatanCache.raw === raw) return kegiatanCache.value;
    if (!raw) {
      kegiatanCache = { raw: null, value: INITIAL_KODE_KEGIATAN_LIST, byCode: buildKegiatanMap(INITIAL_KODE_KEGIATAN_LIST) };
      return INITIAL_KODE_KEGIATAN_LIST;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      kegiatanCache = { raw, value: INITIAL_KODE_KEGIATAN_LIST, byCode: buildKegiatanMap(INITIAL_KODE_KEGIATAN_LIST) };
      return INITIAL_KODE_KEGIATAN_LIST;
    }
    const defMap = new Map(INITIAL_KODE_KEGIATAN_LIST.map((def) => [def.kodeKegiatan, def]));
    const enriched = parsed.map((item: KodeKegiatanItem) => {
      const def = defMap.get(item.kodeKegiatan);
      if (!def) return item;
      return {
        ...item,
        namaBidang: item.isCustom ? item.namaBidang : def.namaBidang,
        namaSubBidang: item.isCustom ? item.namaSubBidang : def.namaSubBidang,
        namaKegiatan: item.isCustom ? item.namaKegiatan : def.namaKegiatan,
        jenisBelanja: item.jenisBelanja || def.jenisBelanja,
        rincianItem: item.rincianItem || def.rincianItem,
        itemCodes: item.itemCodes && item.itemCodes.length > 0 ? item.itemCodes : def.itemCodes,
      };
    });
    const existingCodes = new Set(enriched.map((item: KodeKegiatanItem) => item.kodeKegiatan));
    const missingDefaults = INITIAL_KODE_KEGIATAN_LIST.filter(
      (def) => !existingCodes.has(def.kodeKegiatan)
    );
    const merged = missingDefaults.length > 0 ? [...enriched, ...missingDefaults] : enriched;
    const sorted = merged.sort((a: KodeKegiatanItem, b: KodeKegiatanItem) =>
      a.kodeKegiatan.localeCompare(b.kodeKegiatan, undefined, { numeric: true })
    );
    kegiatanCache = { raw, value: sorted, byCode: buildKegiatanMap(sorted) };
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
    if (korolariCache && korolariCache.raw === raw) return korolariCache.value;
    let value = INITIAL_KOROLARI_LIST;
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) value = parsed;
    }
    korolariCache = { raw, value };
    return value;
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
    if (rekeningCache && rekeningCache.raw === raw) return rekeningCache.value;
    if (!raw) {
      rekeningCache = { raw: null, value: INITIAL_REKENING_APBDES_LIST, ...buildRekeningIndices(INITIAL_REKENING_APBDES_LIST) };
      return INITIAL_REKENING_APBDES_LIST;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      rekeningCache = { raw, value: INITIAL_REKENING_APBDES_LIST, ...buildRekeningIndices(INITIAL_REKENING_APBDES_LIST) };
      return INITIAL_REKENING_APBDES_LIST;
    }
    const existingCodes = new Set(parsed.map((item: RekeningApbdesItem) => item.kode));
    const missingDefaults = INITIAL_REKENING_APBDES_LIST.filter(
      (def) => !existingCodes.has(def.kode)
    );
    const merged = missingDefaults.length > 0 ? [...parsed, ...missingDefaults] : parsed;
    const sorted = merged.sort((a: RekeningApbdesItem, b: RekeningApbdesItem) =>
      a.kode.localeCompare(b.kode, undefined, { numeric: true })
    );
    rekeningCache = { raw, value: sorted, ...buildRekeningIndices(sorted) };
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
