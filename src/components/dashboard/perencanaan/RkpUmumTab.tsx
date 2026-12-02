"use client";

import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import {
  Printer,
  RefreshCw,
  Edit3,
  X,
  Table,
  Eye,
  CheckCircle2,
  Search,
  Lock,
  Unlock,
} from "lucide-react";
import {
  getRkkdBelanjaStore,
  classifyRkkdToRkpUmum,
  formatKegiatanTitleCase,
  type RkkdSyncedBelanjaItem,
  type PolaPelaksanaan,
} from "@/lib/rkkdStore";
import { SafePrintPortal } from "./SafePrintPortal";

const BIDANG_META: Record<string, { no: string; shortLabel: string; fullName: string }> = {
  "01": { no: "1", shortLabel: "Penyelenggaraan Pemerintahan Desa", fullName: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA" },
  "02": { no: "2", shortLabel: "Pembangunan Desa", fullName: "BIDANG PELAKSANAAN PEMBANGUNAN DESA" },
  "03": { no: "3", shortLabel: "Pembinaan Kemasyarakatan", fullName: "BIDANG PEMBINAAN KEMASYARAKATAN" },
  "04": { no: "4", shortLabel: "Pemberdayaan Masyarakat", fullName: "BIDANG PEMBERDAYAAN MASYARAKAT" },
  "05": { no: "5", shortLabel: "Penanggulangan Bencana, Darurat dan Mendesak Desa", fullName: "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK" },
  "06": { no: "6", shortLabel: "Pembiayaan (Penyertaan Modal)", fullName: "PEMBIAYAAN" },
};

interface RkpUmumOverride {
  sdgsKe?: string;
  dataEksisting?: string;
  targetCapaian?: string;
  lokasi?: string;
  volume?: string;
  sasaranManfaat?: string;
  waktuPelaksanaan?: string;
  polaPelaksanaan?: PolaPelaksanaan;
  pelaksanaKegiatan?: string;
}

interface RkpUmumMeta {
  tahun: string;
  namaDesa: string;
  kecamatan: string;
  kabupaten: string;
  provinsi: string;
  tempatTanggal: string;
  namaKepalaDesa: string;
  namaKetuaTim: string;
  isSignatoryLocked: boolean;
}

const DEFAULT_META: RkpUmumMeta = {
  tahun: "2026",
  namaDesa: "CIMANGGU I",
  kecamatan: "CIBUNGBULANG",
  kabupaten: "BOGOR",
  provinsi: "JAWA BARAT",
  tempatTanggal: "Cimanggu I, 17 September 2025",
  namaKepalaDesa: "HERNAWAN M. SODIK",
  namaKetuaTim: "FAJAR TRI APRIANA",
  isSignatoryLocked: false,
};

const formatRp = (val: number) => {
  const num = Math.round(val || 0);
  if (num === 0) return "-";
  return num.toLocaleString("id-ID");
};

const formatPolaLabel = (pola?: PolaPelaksanaan) => {
  if (pola === "KERJA_SAMA") return "Kerja Sama";
  if (pola === "PIHAK_KETIGA") return "Pihak Ketiga";
  return "Swakelola";
};

export function RkpUmumTab() {
  const [mounted, setMounted] = useState(false);
  const [viewMode, setViewMode] = useState<"preview" | "table">("preview");
  const [consolidateSiltap, setConsolidateSiltap] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterBidang, setFilterBidang] = useState("ALL");

  const [meta, setMeta] = useState<RkpUmumMeta>(DEFAULT_META);
  const [rkkdItems, setRkkdItems] = useState<RkkdSyncedBelanjaItem[]>([]);
  const [customItems, setCustomItems] = useState<RkkdSyncedBelanjaItem[]>([]);
  const [overrides, setOverrides] = useState<Record<string, RkpUmumOverride>>({});
  const [syncNotice, setSyncNotice] = useState(false);

  // Edit Modal State
  const [editingRow, setEditingRow] = useState<(RkkdSyncedBelanjaItem & RkpUmumOverride) | null>(null);
  const [editForm, setEditForm] = useState<RkpUmumOverride>({});

  const loadFromStore = useCallback(() => {
    const store = getRkkdBelanjaStore();
    const allSynced: RkkdSyncedBelanjaItem[] = [
      ...(store.ADD || []),
      ...(store.DDS || []),
      ...(store.PBH || []),
      ...(store.PBK || []),
      ...(store.PBP || []),
    ];
    setRkkdItems(allSynced);
    try {
      const rawExtra = localStorage.getItem("rkp_desa_extra_items_v1");
      if (rawExtra) setCustomItems(JSON.parse(rawExtra));
      const rawOv = localStorage.getItem("rkp_umum_overrides_v1");
      if (rawOv) setOverrides(JSON.parse(rawOv));
    } catch {}
  }, []);

  const skipOvPersistRef = useRef(true);
  const skipMetaPersistRef = useRef(true);

  const loadLocalMeta = useCallback(() => {
    try {
      const rawMeta = localStorage.getItem("rkp_umum_meta_v1");
      if (rawMeta) {
        const nextMeta = { ...DEFAULT_META, ...JSON.parse(rawMeta) };
        setMeta((prev) => (JSON.stringify(prev) === JSON.stringify(nextMeta) ? prev : nextMeta));
      }
    } catch {}
  }, []);

  useEffect(() => {
    skipOvPersistRef.current = true;
    skipMetaPersistRef.current = true;
    setMounted(true);
    loadLocalMeta();
    loadFromStore();

    const onSync = () => {
      skipOvPersistRef.current = true;
      skipMetaPersistRef.current = true;
      loadLocalMeta();
      loadFromStore();
    };
    window.addEventListener("rkkd_pagu_updated", onSync);
    window.addEventListener("perencanaan-cloud-synced", onSync);
    window.addEventListener("storage", onSync);
    return () => {
      window.removeEventListener("rkkd_pagu_updated", onSync);
      window.removeEventListener("perencanaan-cloud-synced", onSync);
      window.removeEventListener("storage", onSync);
    };
  }, [loadFromStore, loadLocalMeta]);

  useEffect(() => {
    if (!mounted) return;
    if (skipOvPersistRef.current) {
      skipOvPersistRef.current = false;
      return;
    }
    try {
      const nextOv = JSON.stringify(overrides);
      if (localStorage.getItem("rkp_umum_overrides_v1") !== nextOv) {
        localStorage.setItem("rkp_umum_overrides_v1", nextOv);
      }
    } catch {}
  }, [overrides, mounted]);

  useEffect(() => {
    if (!mounted) return;
    if (skipMetaPersistRef.current) {
      skipMetaPersistRef.current = false;
      return;
    }
    try {
      const nextMeta = JSON.stringify(meta);
      if (localStorage.getItem("rkp_umum_meta_v1") !== nextMeta) {
        localStorage.setItem("rkp_umum_meta_v1", nextMeta);
      }
    } catch {}
  }, [meta, mounted]);

  const enrichedItems = useMemo(() => {
    const rawAll = [...rkkdItems, ...customItems];

    // Kelompokkan item rutin sejenis dalam 1 sumber anggaran + bidang + sub-bidang yang sama
    const getGroupSpec = (it: RkkdSyncedBelanjaItem): { key: string; label: string; volume: string } | null => {
      if (!consolidateSiltap) return null;
      const k = (it.kegiatan || "").toUpperCase().trim();
      const bNo = String(it.bidangNo || "01").padStart(2, "0");
      const baseScope = `${it.sumberDana}::${bNo}::${it.subBidangName}`;

      if (
        k.includes("SEKRETARIS DESA") ||
        k.includes("KASI ") ||
        k.includes("KAUR ") ||
        k.includes("KEPALA DUSUN") ||
        k.includes("SILTAP PERANGKAT") ||
        k.includes("PENGHASILAN TETAP PERANGKAT")
      ) {
        return { key: `${baseScope}::siltap-perangkat`, label: "Penghasilan Tetap Perangkat Desa", volume: "11 OB" };
      }

      if (
        k.includes("KETUA BPD") ||
        k.includes("WAKIL KETUA BPD") ||
        k.includes("SEKRETARIS BPD") ||
        k.includes("ANGGOTA BPD") ||
        (k.includes("TUNJANGAN") && k.includes("BPD") && !k.includes("THR") && !k.includes("HARI RAYA"))
      ) {
        return { key: `${baseScope}::tunjangan-bpd`, label: "Tunjangan Ketua dan Anggota BPD", volume: "9 OB" };
      }

      if (
        k === "RT" ||
        k === "RW" ||
        k.includes("INSENTIF RT") ||
        k.includes("INSENTIF RW") ||
        k.includes("KETUA RT") ||
        k.includes("KETUA RW")
      ) {
        return { key: `${baseScope}::insentif-rtrw`, label: "Insentif Ketua RT/RW", volume: "41 Orang X 12 Bulan" };
      }

      if (k.includes("TUNJANGAN KINERJA") && k.includes("PERANGKAT")) {
        return { key: `${baseScope}::tunjangan-kinerja-perangkat`, label: "Tunjangan Kinerja Perangkat Desa", volume: "11 OB" };
      }

      if ((k.includes("THR") || k.includes("HARI RAYA")) && k.includes("PERANGKAT")) {
        return { key: `${baseScope}::thr-perangkat`, label: "Tunjangan Hari Raya Keagamaan Perangkat Desa", volume: "11 OB" };
      }

      if (k.includes("OPERASIONAL BPD") || (k.includes("BPD") && (k.includes("ATK") || k.includes("RAPAT")))) {
        return { key: `${baseScope}::operasional-bpd`, label: "Operasional BPD (Rapat, ATK, Seragam)", volume: "1 Paket" };
      }

      return null;
    };

    const groupedMap = new Map<string, RkkdSyncedBelanjaItem & { _count?: number }>();
    const consolidatedSource: RkkdSyncedBelanjaItem[] = [];

    for (const it of rawAll) {
      const spec = getGroupSpec(it);
      if (!spec) {
        consolidatedSource.push(it);
        continue;
      }
      const existing = groupedMap.get(spec.key);
      if (existing) {
        existing.anggaran = (Number(existing.anggaran) || 0) + (Number(it.anggaran) || 0);
        existing._count = (existing._count || 1) + 1;
      } else {
        const merged: RkkdSyncedBelanjaItem & { _count?: number } = {
          ...it,
          id: `consolidated-${spec.key}`,
          bidangNo: String(it.bidangNo || "01").padStart(2, "0"),
          kegiatan: spec.label,
          lokasi: it.lokasi || "Cimanggu I",
          volume: spec.volume,
          anggaran: Number(it.anggaran) || 0,
          polaPelaksanaan: it.polaPelaksanaan || "SWAKELOLA",
          _count: 1,
        };
        groupedMap.set(spec.key, merged);
        consolidatedSource.push(merged);
      }
    }

    return consolidatedSource.map((it) => {
      const bNo = String(it.bidangNo || "01").padStart(2, "0");
      const auto = classifyRkkdToRkpUmum({
        bidangNo: bNo,
        subBidangName: it.subBidangName,
        kegiatan: it.kegiatan,
        volume: it.volume,
        lokasi: it.lokasi,
        sumberDana: it.sumberDana,
        tahun: meta.tahun,
      });
      const ov = overrides[it.id] || {};
      return {
        ...it,
        kegiatan: formatKegiatanTitleCase(it.kegiatan),
        bidangNo: bNo,
        sdgsKe: ov.sdgsKe ?? auto.sdgsKe,
        dataEksisting: ov.dataEksisting ?? auto.dataEksisting,
        targetCapaian: ov.targetCapaian ?? auto.targetCapaian,
        lokasi: ov.lokasi ?? (it.lokasi || "Cimanggu I"),
        volume: ov.volume ?? (it.volume || "1 Paket"),
        sasaranManfaat: ov.sasaranManfaat ?? (it.sasaranManfaat || "Pemerintah Desa / Masyarakat"),
        waktuPelaksanaan: ov.waktuPelaksanaan ?? auto.waktuPelaksanaan,
        polaPelaksanaan: ov.polaPelaksanaan ?? (it.polaPelaksanaan || "SWAKELOLA"),
        pelaksanaKegiatan: ov.pelaksanaKegiatan ?? auto.pelaksanaKegiatan,
      };
    });
  }, [rkkdItems, customItems, overrides, meta.tahun, consolidateSiltap]);

  const groupedByBidang = useMemo(() => {
    return ["01", "02", "03", "04", "05", "06"]
      .map((kd) => {
        const bMeta = BIDANG_META[kd];
        const rows = enrichedItems.filter((it) => it.bidangNo === kd);
        const subMap = new Map<string, typeof rows>();
        for (const r of rows) {
          const sub = r.subBidangName || "Sub Bidang Lainnya";
          if (!subMap.has(sub)) subMap.set(sub, []);
          subMap.get(sub)!.push(r);
        }
        const subBidangs = Array.from(subMap.entries()).map(([subName, items], idx) => ({
          subCode: `${bMeta.no}.${idx + 1}.`,
          subName,
          items,
        }));
        const total = rows.reduce((s, i) => s + (Number(i.anggaran) || 0), 0);
        return {
          kd,
          no: bMeta.no,
          shortLabel: bMeta.shortLabel,
          fullName: bMeta.fullName,
          subBidangs,
          rows,
          total,
        };
      })
      .filter((b) => b.rows.length > 0);
  }, [enrichedItems]);

  const grandTotal = useMemo(
    () => enrichedItems.reduce((s, it) => s + (Number(it.anggaran) || 0), 0),
    [enrichedItems]
  );

  const filteredTableItems = useMemo(() => {
    return enrichedItems.filter((it) => {
      if (filterBidang !== "ALL" && it.bidangNo !== filterBidang) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          it.kegiatan.toLowerCase().includes(q) ||
          it.subBidangName.toLowerCase().includes(q) ||
          it.sdgsKe.toLowerCase().includes(q) ||
          (it.lokasi || "").toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [enrichedItems, filterBidang, searchQuery]);

  const openEditModal = (row: (typeof enrichedItems)[number]) => {
    setEditingRow(row);
    setEditForm({
      sdgsKe: row.sdgsKe,
      dataEksisting: row.dataEksisting,
      targetCapaian: row.targetCapaian,
      lokasi: row.lokasi,
      volume: row.volume,
      sasaranManfaat: row.sasaranManfaat,
      waktuPelaksanaan: row.waktuPelaksanaan,
      polaPelaksanaan: row.polaPelaksanaan,
      pelaksanaKegiatan: row.pelaksanaKegiatan,
    });
  };

  const handleSaveOverride = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRow) return;
    setOverrides((prev) => ({
      ...prev,
      [editingRow.id]: editForm,
    }));
    setEditingRow(null);
  };

  const renderOfficialDocument = () => (
    <div
      className="bg-white text-black font-serif"
      style={{
        fontFamily: 'Cambria, "Times New Roman", Georgia, serif',
        fontSize: "7.5pt",
        lineHeight: 1.25,
      }}
    >
      {/* JUDUL */}
      <div className="text-center font-bold uppercase mb-3">
        <div style={{ fontSize: "10.5pt" }}>RANCANGAN RENCANA KERJA PEMERINTAH DESA</div>
        <div style={{ fontSize: "10pt" }}>RKP DESA TAHUN {meta.tahun}</div>
      </div>

      {/* METADATA */}
      <table className="mb-2.5 font-bold uppercase" style={{ fontSize: "7.5pt", borderCollapse: "collapse" }}>
        <tbody>
          <tr><td style={{ width: "26mm" }}>DESA</td><td style={{ width: "4mm" }}>:</td><td>{meta.namaDesa}</td></tr>
          <tr><td>KECAMATAN</td><td>:</td><td>{meta.kecamatan}</td></tr>
          <tr><td>KABUPATEN</td><td>:</td><td>{meta.kabupaten}</td></tr>
          <tr><td>PROVINSI</td><td>:</td><td>{meta.provinsi}</td></tr>
        </tbody>
      </table>

      {/* TABEL 14 KOLOM FORMAT UMUM + SDGS */}
      <table className="w-full border-collapse border border-black" style={{ fontSize: "6.8pt", tableLayout: "fixed" }}>
        <colgroup>
          <col style={{ width: "2.5%" }} />
          <col style={{ width: "6.5%" }} />
          <col style={{ width: "3%" }} />
          <col style={{ width: "16%" }} />
          <col style={{ width: "4.5%" }} />
          <col style={{ width: "10.5%" }} />
          <col style={{ width: "10.5%" }} />
          <col style={{ width: "6.5%" }} />
          <col style={{ width: "6%" }} />
          <col style={{ width: "8%" }} />
          <col style={{ width: "5.5%" }} />
          <col style={{ width: "7.5%" }} />
          <col style={{ width: "4.5%" }} />
          <col style={{ width: "4.5%" }} />
          <col style={{ width: "4%" }} />
        </colgroup>
        <thead className="table-header-group">
          <tr className="bg-slate-100 text-center font-bold">
            <th rowSpan={2} className="border border-black p-1 align-middle">No</th>
            <th colSpan={3} className="border border-black p-1 align-middle">Bidang/ Jenis Kegiatan</th>
            <th rowSpan={2} className="border border-black p-1 align-middle">Mendukung SDGS Ke-</th>
            <th rowSpan={2} className="border border-black p-1 align-middle">Data Eksisting Tahun Berjalan</th>
            <th rowSpan={2} className="border border-black p-1 align-middle">Target Capaian Tahun {meta.tahun}</th>
            <th rowSpan={2} className="border border-black p-1 align-middle">Lokasi</th>
            <th rowSpan={2} className="border border-black p-1 align-middle">Volume/Satuan</th>
            <th rowSpan={2} className="border border-black p-1 align-middle">Sasaran/Penerima Manfaat</th>
            <th rowSpan={2} className="border border-black p-1 align-middle">Waktu Pelaksanaan</th>
            <th colSpan={2} className="border border-black p-1 align-middle">Biaya dan Sumber Pembiayaan</th>
            <th rowSpan={2} className="border border-black p-1 align-middle">Pola Pelaksanaan (Swakelola/Kerja sama Antar Desa/Kerja sama Pihak Ketiga)</th>
            <th rowSpan={2} className="border border-black p-1 align-middle">Rencana Pelaksana Kegiatan</th>
          </tr>
          <tr className="bg-slate-100 text-center font-bold">
            <th className="border border-black p-1 align-middle">Bidang</th>
            <th colSpan={2} className="border border-black p-1 align-middle">Jenis Kegiatan</th>
            <th className="border border-black p-1 align-middle">Jumlah (Rp)</th>
            <th className="border border-black p-1 align-middle">Sumber Biaya</th>
          </tr>
          <tr className="bg-white text-center font-bold" style={{ fontSize: "6.3pt" }}>
            <td className="border border-black p-0.5">a</td>
            <td className="border border-black p-0.5">b</td>
            <td className="border border-black p-0.5">c</td>
            <td className="border border-black p-0.5">d</td>
            <td className="border border-black p-0.5">e</td>
            <td className="border border-black p-0.5">f</td>
            <td className="border border-black p-0.5">g</td>
            <td className="border border-black p-0.5">h</td>
            <td className="border border-black p-0.5">i</td>
            <td className="border border-black p-0.5">j</td>
            <td className="border border-black p-0.5">k</td>
            <td className="border border-black p-0.5">l</td>
            <td className="border border-black p-0.5">m</td>
            <td className="border border-black p-0.5">n</td>
            <td className="border border-black p-0.5">o</td>
          </tr>
        </thead>
        <tbody>
          {groupedByBidang.map((bidang) => (
            <React.Fragment key={bidang.kd}>
              {bidang.subBidangs.map((sub, subIdx) => (
                <React.Fragment key={`${bidang.kd}-${sub.subName}`}>
                  <tr className="font-bold bg-slate-50">
                    <td className="border border-black p-1 text-center align-top">{subIdx === 0 ? bidang.no : ""}</td>
                    <td className="border border-black p-1 align-top">{subIdx === 0 ? bidang.shortLabel : ""}</td>
                    <td className="border border-black p-1 text-center align-top">{sub.subCode}</td>
                    <td colSpan={12} className="border border-black p-1 align-top">{sub.subName}</td>
                  </tr>
                  {sub.items.map((item, idx) => (
                    <tr key={item.id}>
                      <td className="border border-black p-1"></td>
                      <td className="border border-black p-1"></td>
                      <td className="border border-black p-1 text-center align-top">{idx + 1}.</td>
                      <td className="border border-black p-1 align-top">{item.kegiatan}</td>
                      <td className="border border-black p-1 text-center align-top font-bold">{item.sdgsKe}</td>
                      <td className="border border-black p-1 align-top">{item.dataEksisting}</td>
                      <td className="border border-black p-1 align-top">{item.targetCapaian}</td>
                      <td className="border border-black p-1 text-center align-top">{item.lokasi}</td>
                      <td className="border border-black p-1 text-center align-top">{item.volume}</td>
                      <td className="border border-black p-1 align-top">{item.sasaranManfaat}</td>
                      <td className="border border-black p-1 text-center align-top">{item.waktuPelaksanaan}</td>
                      <td className="border border-black p-1 text-right font-mono align-top">{formatRp(item.anggaran)}</td>
                      <td className="border border-black p-1 text-center font-bold align-top">{item.sumberDana}</td>
                      <td className="border border-black p-1 text-center align-top">{formatPolaLabel(item.polaPelaksanaan)}</td>
                      <td className="border border-black p-1 text-center align-top">{item.pelaksanaKegiatan}</td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
              <tr className="font-bold bg-slate-100">
                <td colSpan={11} className="border border-black p-1 text-right">Jumlah Per Bidang {bidang.no}</td>
                <td className="border border-black p-1 text-right font-mono">{formatRp(bidang.total)}</td>
                <td colSpan={3} className="border border-black p-1"></td>
              </tr>
            </React.Fragment>
          ))}
          <tr className="font-extrabold bg-slate-200">
            <td colSpan={11} className="border border-black p-1.5 text-right uppercase">JUMLAH TOTAL</td>
            <td className="border border-black p-1.5 text-right font-mono">{formatRp(grandTotal)}</td>
            <td colSpan={3} className="border border-black p-1.5"></td>
          </tr>
        </tbody>
      </table>

      {/* BLOK TANDA TANGAN */}
      <div className="mt-6 grid grid-cols-2 gap-8 text-center font-bold" style={{ fontSize: "8pt", pageBreakInside: "avoid" }}>
        <div className="space-y-1">
          <div>Mengetahui,</div>
          <div>Kepala Desa {meta.namaDesa}</div>
          <div style={{ height: "16mm" }}></div>
          <div className="underline uppercase font-extrabold">{meta.namaKepalaDesa}</div>
        </div>
        <div className="space-y-1">
          <div>{meta.tempatTanggal}</div>
          <div>Disusun oleh :</div>
          <div>Tim Penyusun RKP Desa</div>
          <div>Ketua</div>
          <div style={{ height: "12mm" }}></div>
          <div className="underline uppercase font-extrabold">{meta.namaKetuaTim}</div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-5 pb-20 font-sans">
      <style>{`
        @page {
          size: 330.2mm 215.9mm landscape;
          margin: 0;
        }
        @media screen {
          #rkp-umum-print-mount-root { display: none !important; }
        }
        @media print {
          body > *:not(#rkp-umum-print-mount-root) {
            display: none !important;
          }
          #rkp-umum-print-mount-root {
            display: block !important;
            width: 100% !important;
          }
          #rkp-umum-print-portal {
            padding: 0 !important;
            width: 100% !important;
            box-sizing: border-box !important;
          }
          #rkp-umum-print-portal thead {
            display: table-header-group !important;
          }
          #rkp-umum-print-portal tr {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
        }
      `}</style>

      {syncNotice && (
        <div className="no-print bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2">
          <CheckCircle2 size={16} /> Data RKP Format Umum (14 Kolom + SDGs) berhasil disinkronisasi real-time dari RKKD!
        </div>
      )}

      {/* TOOLBAR + KOP & PENANDATANGAN (MANUAL + KUNCI) */}
      <div className="no-print bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-2xl">
            <button
              onClick={() => setViewMode("preview")}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                viewMode === "preview" ? "bg-indigo-600 text-white shadow-xs" : "text-slate-600"
              }`}
            >
              <Eye size={14} /> Preview Format Umum + SDGs (F4)
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                viewMode === "table" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
              }`}
            >
              <Table size={14} /> Kelola SDGs, Eksisting &amp; Target
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setConsolidateSiltap((v) => !v)}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer border transition-all ${
                consolidateSiltap
                  ? "bg-indigo-50 border-indigo-200 text-indigo-800"
                  : "bg-white border-slate-200 text-slate-600"
              }`}
            >
              <span>{consolidateSiltap ? "✓ Gabung Siltap, Tunjangan & RT/RW" : "Rinci Semua Item"}</span>
            </button>
            <button
              onClick={() => {
                loadFromStore();
                setSyncNotice(true);
                setTimeout(() => setSyncNotice(false), 3000);
              }}
              className="px-3.5 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-black flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw size={14} /> Sinkronkan RKKD
            </button>
            <button
              onClick={() => window.print()}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <Printer size={15} /> Cetak
            </button>
          </div>
        </div>

        {/* PENGATURAN KEPALA DESA & KETUA TIM (BISA MANUAL & DIKUNCI) */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-black uppercase tracking-wider text-slate-700">
              Identitas Dokumen &amp; Penandatangan Resmi
            </span>
            <button
              type="button"
              onClick={() => setMeta((prev) => ({ ...prev, isSignatoryLocked: !prev.isSignatoryLocked }))}
              className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer transition-all ${
                meta.isSignatoryLocked
                  ? "bg-amber-100 text-amber-900 border border-amber-300"
                  : "bg-emerald-100 text-emerald-900 border border-emerald-300"
              }`}
            >
              {meta.isSignatoryLocked ? <Lock size={13} /> : <Unlock size={13} />}
              <span>{meta.isSignatoryLocked ? "Penandatangan Terkunci (Klik untuk Buka)" : "Kunci Nama Penandatangan"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="text-[10px] font-black uppercase text-slate-500 block mb-1">Tahun RKP</label>
              <input
                type="text"
                value={meta.tahun}
                disabled={meta.isSignatoryLocked}
                onChange={(e) => setMeta({ ...meta, tahun: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white disabled:bg-slate-100 disabled:text-slate-500"
              />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase text-slate-500 block mb-1">Tempat &amp; Tanggal</label>
              <input
                type="text"
                value={meta.tempatTanggal}
                disabled={meta.isSignatoryLocked}
                onChange={(e) => setMeta({ ...meta, tempatTanggal: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white disabled:bg-slate-100 disabled:text-slate-500"
              />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase text-slate-500 block mb-1">Nama Kepala Desa</label>
              <input
                type="text"
                value={meta.namaKepalaDesa}
                disabled={meta.isSignatoryLocked}
                onChange={(e) => setMeta({ ...meta, namaKepalaDesa: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold uppercase bg-white disabled:bg-slate-100 disabled:text-slate-500"
              />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase text-slate-500 block mb-1">Nama Ketua Tim Penyusun</label>
              <input
                type="text"
                value={meta.namaKetuaTim}
                disabled={meta.isSignatoryLocked}
                onChange={(e) => setMeta({ ...meta, namaKetuaTim: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold uppercase bg-white disabled:bg-slate-100 disabled:text-slate-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* PREVIEW ATAU TABEL MANAJEMEN */}
      {viewMode === "preview" ? (
        <div className="no-print bg-slate-200 p-4 rounded-3xl overflow-x-auto">
          <div className="bg-white mx-auto shadow-2xl p-[8mm]" style={{ width: "330.2mm", minHeight: "215.9mm" }}>
            {renderOfficialDocument()}
          </div>
        </div>
      ) : (
        <div className="no-print bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kegiatan, SDGs, atau lokasi..."
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
              />
            </div>
            <select
              value={filterBidang}
              onChange={(e) => setFilterBidang(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
            >
              <option value="ALL">Semua Bidang (1–5)</option>
              {Object.entries(BIDANG_META).map(([kd, m]) => (
                <option key={kd} value={kd}>Bidang {m.no} — {m.shortLabel}</option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-900 text-white text-[11px]">
                  <th className="p-3">Bidang</th>
                  <th className="p-3">Jenis Kegiatan</th>
                  <th className="p-3 text-center">SDGs Ke-</th>
                  <th className="p-3">Data Eksisting</th>
                  <th className="p-3">Target Capaian</th>
                  <th className="p-3 text-right">Anggaran</th>
                  <th className="p-3 text-center">Sumber</th>
                  <th className="p-3 text-center">Edit</th>
                </tr>
              </thead>
              <tbody>
                {filteredTableItems.map((row) => (
                  <tr key={row.id} className="border-t border-slate-100 hover:bg-slate-50">
                    <td className="p-3 font-bold text-indigo-700">Bidang {Number(row.bidangNo)}</td>
                    <td className="p-3 font-semibold text-slate-900">{row.kegiatan}</td>
                    <td className="p-3 text-center font-black text-emerald-700">{row.sdgsKe}</td>
                    <td className="p-3 text-slate-600 max-w-[180px] truncate" title={row.dataEksisting}>{row.dataEksisting}</td>
                    <td className="p-3 text-slate-600 max-w-[180px] truncate" title={row.targetCapaian}>{row.targetCapaian}</td>
                    <td className="p-3 text-right font-mono font-bold">Rp {Math.round(row.anggaran).toLocaleString("id-ID")}</td>
                    <td className="p-3 text-center font-bold">{row.sumberDana}</td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => openEditModal(row)}
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-indigo-100 text-slate-700 hover:text-indigo-700 cursor-pointer"
                        title="Edit SDGs / Eksisting / Target"
                      >
                        <Edit3 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODAL EDIT BARIS SDGS & EKSISTING */}
      {editingRow && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-black text-slate-900 text-sm">Edit Rincian SDGs &amp; Eksisting</h3>
              <button onClick={() => setEditingRow(null)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSaveOverride} className="space-y-3 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-50 font-bold text-slate-800">{editingRow.kegiatan}</div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Mendukung SDGs Ke-</label>
                  <input
                    type="text"
                    value={editForm.sdgsKe || ""}
                    onChange={(e) => setEditForm({ ...editForm, sdgsKe: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Pelaksana Kegiatan</label>
                  <input
                    type="text"
                    value={editForm.pelaksanaKegiatan || ""}
                    onChange={(e) => setEditForm({ ...editForm, pelaksanaKegiatan: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border font-bold"
                  />
                </div>
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Data Eksisting Tahun Berjalan</label>
                <input
                  type="text"
                  value={editForm.dataEksisting || ""}
                  onChange={(e) => setEditForm({ ...editForm, dataEksisting: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border font-semibold"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Target Capaian Tahun {meta.tahun}</label>
                <input
                  type="text"
                  value={editForm.targetCapaian || ""}
                  onChange={(e) => setEditForm({ ...editForm, targetCapaian: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border font-semibold"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Waktu Pelaksanaan</label>
                  <input
                    type="text"
                    value={editForm.waktuPelaksanaan || ""}
                    onChange={(e) => setEditForm({ ...editForm, waktuPelaksanaan: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border font-semibold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Sasaran / Penerima Manfaat</label>
                  <input
                    type="text"
                    value={editForm.sasaranManfaat || ""}
                    onChange={(e) => setEditForm({ ...editForm, sasaranManfaat: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border font-semibold"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t">
                <button type="button" onClick={() => setEditingRow(null)} className="px-4 py-2 rounded-xl border font-bold cursor-pointer">
                  Batal
                </button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold cursor-pointer">
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <SafePrintPortal portalId="rkp-umum-print-mount-root" enablePageFrame>
        <div id="rkp-umum-print-portal">{renderOfficialDocument()}</div>
      </SafePrintPortal>
    </div>
  );
}

