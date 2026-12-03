"use client";

import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import dynamic from "next/dynamic";
import {
  Printer,
  RefreshCw,
  Plus,
  Edit3,
  Trash2,
  X,
  FileText,
  Table,
  Eye,
  CheckCircle2,
  Search,
} from "lucide-react";
import {
  getRkkdBelanjaStore,
  getRkkdPagus,
  classifyRkkdToSiskeudes,
  consolidateRkkdItemsPerSumberForRkp,
  formatKegiatanTitleCase,
  type RkkdSyncedBelanjaItem,
  type PolaPelaksanaan,
} from "@/lib/rkkdStore";
import { SafePrintPortal } from "./SafePrintPortal";
import { CloudSyncIndicator } from "./CloudSyncIndicator";

const RkpUmumTab = dynamic(() => import("./RkpUmumTab").then((m) => m.RkpUmumTab), {
  loading: () => (
    <div className="py-16 text-center text-xs font-bold text-slate-400 animate-pulse">
      Memuat RKP Desa Format Umum + SDGs...
    </div>
  ),
});

const BIDANG_ORDER: { kd: string; name: string }[] = [
  { kd: "01", name: "BIDANG PENYELENGGARAAN PEMERINTAHAN DESA" },
  { kd: "02", name: "BIDANG PELAKSANAAN PEMBANGUNAN DESA" },
  { kd: "03", name: "BIDANG PEMBINAAN KEMASYARAKATAN" },
  { kd: "04", name: "BIDANG PEMBERDAYAAN MASYARAKAT" },
  { kd: "05", name: "BIDANG PENANGGULANGAN BENCANA, DARURAT DAN MENDESAK" },
  { kd: "06", name: "PEMBIAYAAN" },
];

const formatSiskeudesRp = (val: number) => {
  const num = Math.round(val || 0);
  return num.toLocaleString("id-ID") + ",00";
};

export function RkpDesaTab() {
  const [mounted, setMounted] = useState(false);
  const [rkpFormat, setRkpFormat] = useState<"siskeudes" | "umum">("siskeudes");
  const [viewMode, setViewMode] = useState<"table" | "preview">("preview");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterBidang, setFilterBidang] = useState("ALL");

  // Header metadata
  const [tahun, setTahun] = useState("2026");
  const [namaDesa, setNamaDesa] = useState("PEMERINTAH DESA CIMANGGU I");
  const [kecamatan, setKecamatan] = useState("KECAMATAN CIBUNGBULANG");
  const [kabupaten, setKabupaten] = useState("KABUPATEN BOGOR");
  const [provinsi, setProvinsi] = useState("PROVINSI JAWA BARAT");
  const [namaKades, setNamaKades] = useState("HERNAWAN M. SODIK");

  // Data dari 5 RKKD + tambahan manual RKP (misal PAD / Pembiayaan)
  const [rkkdItems, setRkkdItems] = useState<RkkdSyncedBelanjaItem[]>([]);
  const [extraItems, setExtraItems] = useState<RkkdSyncedBelanjaItem[]>([]);
  const [overrides, setOverrides] = useState<Record<string, Partial<RkkdSyncedBelanjaItem>>>({});
  const [syncNotice, setSyncNotice] = useState(false);

  // Modal edit / tambah
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<RkkdSyncedBelanjaItem | null>(null);
  const [isExtraEdit, setIsExtraEdit] = useState(false);
  const [formBidang, setFormBidang] = useState("02");
  const [formSubBidang, setFormSubBidang] = useState("Sub Bidang Pekerjaan Umum dan Penataan Ruang");
  const [formKegiatan, setFormKegiatan] = useState("");
  const [formLokasi, setFormLokasi] = useState("Desa Cimanggu I");
  const [formVolume, setFormVolume] = useState("1 Paket");
  const [formSasaran, setFormSasaran] = useState("Meningkatkan Infrastruktur Desa");
  const [formWaktu, setFormWaktu] = useState("12 Bulan");
  const [formAnggaran, setFormAnggaran] = useState<number>(0);
  const [formSumber, setFormSumber] = useState<string>("DDS");
  const [formPola, setFormPola] = useState<PolaPelaksanaan>("SWAKELOLA");

  const loadFromStore = useCallback(() => {
    const store = getRkkdBelanjaStore();
    const rawCombined: RkkdSyncedBelanjaItem[] = [
      ...store.ADD,
      ...store.DDS,
      ...store.PBH,
      ...store.PBK,
      ...store.PBP,
    ];
    setRkkdItems(consolidateRkkdItemsPerSumberForRkp(rawCombined));
  }, []);

  const [pagus, setPagus] = useState(() => ({ ADD: 0, DDS: 0, PBH: 0, PBK: 0, PBP: 0 }));
  const hydratedSnapRef = useRef<{ extra?: string; ov?: string; hdr?: string }>({});

  const loadLocalRkpConfig = useCallback(() => {
    try {
      const savedExtra = localStorage.getItem("rkp_desa_extra_items_v1");
      if (savedExtra) {
        const parsed = JSON.parse(savedExtra);
        if (Array.isArray(parsed)) {
          hydratedSnapRef.current.extra = savedExtra;
          setExtraItems((prev) => (JSON.stringify(prev) === savedExtra ? prev : parsed));
        }
      }
      const savedOverrides = localStorage.getItem("rkp_desa_overrides_v1");
      const rawUmumOv = localStorage.getItem("rkp_umum_overrides_v1");
      let mergedOv: Record<string, Partial<RkkdSyncedBelanjaItem>> = {};
      if (rawUmumOv) {
        try {
          const parsedUmum = JSON.parse(rawUmumOv);
          if (parsedUmum && typeof parsedUmum === "object") {
            Object.entries(parsedUmum).forEach(([k, v]: [string, any]) => {
              if (!v || typeof v !== "object") return;
              mergedOv[k] = {
                ...(v.lokasi !== undefined ? { lokasi: v.lokasi } : {}),
                ...(v.volume !== undefined ? { volume: v.volume } : {}),
                ...(v.sasaranManfaat !== undefined ? { sasaranManfaat: v.sasaranManfaat } : {}),
                ...(v.waktuPelaksanaan !== undefined ? { waktuPelaksanaan: v.waktuPelaksanaan } : {}),
                ...(v.polaPelaksanaan !== undefined ? { polaPelaksanaan: v.polaPelaksanaan } : {}),
              };
            });
          }
        } catch {}
      }
      if (savedOverrides) {
        const parsedOv = JSON.parse(savedOverrides);
        if (parsedOv && typeof parsedOv === "object") {
          Object.entries(parsedOv).forEach(([k, v]: [string, any]) => {
            mergedOv[k] = { ...(mergedOv[k] || {}), ...(v || {}) };
          });
        }
      }
      if (savedOverrides || rawUmumOv) {
        hydratedSnapRef.current.ov = JSON.stringify(mergedOv);
        setOverrides((prev) => (JSON.stringify(prev) === JSON.stringify(mergedOv) ? prev : mergedOv));
      }
      const savedMeta = localStorage.getItem("rkp_desa_header_v1");
      if (savedMeta) {
        hydratedSnapRef.current.hdr = savedMeta;
        const m = JSON.parse(savedMeta);
        if (m.tahun) setTahun(m.tahun);
        if (m.namaKades) setNamaKades(m.namaKades);
      }
    } catch {}
  }, []);

  useEffect(() => {
    setMounted(true);
    setPagus(getRkkdPagus());
    loadLocalRkpConfig();
    loadFromStore();

    let scheduled = false;
    const scheduleRefresh = (withLocal: boolean) => {
      if (scheduled) return;
      scheduled = true;
      queueMicrotask(() => {
        scheduled = false;
        setPagus(getRkkdPagus());
        if (withLocal) loadLocalRkpConfig();
        loadFromStore();
      });
    };

    const onPaguSync = () => scheduleRefresh(false);
    const onCloudSync = () => scheduleRefresh(true);
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key.startsWith("rkkd_") || e.key.startsWith("rkp_")) {
        scheduleRefresh(true);
      }
    };
    window.addEventListener("rkkd_pagu_updated", onPaguSync);
    window.addEventListener("perencanaan-cloud-synced", onCloudSync);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("rkkd_pagu_updated", onPaguSync);
      window.removeEventListener("perencanaan-cloud-synced", onCloudSync);
      window.removeEventListener("storage", onStorage);
    };
  }, [loadFromStore, loadLocalRkpConfig]);

  useEffect(() => {
    if (!mounted) return;
    try {
      const nextExtra = JSON.stringify(extraItems);
      if (hydratedSnapRef.current.extra !== nextExtra) {
        hydratedSnapRef.current.extra = nextExtra;
        if (localStorage.getItem("rkp_desa_extra_items_v1") !== nextExtra) {
          localStorage.setItem("rkp_desa_extra_items_v1", nextExtra);
        }
      }
    } catch {}
  }, [extraItems, mounted]);

  useEffect(() => {
    if (!mounted) return;
    try {
      const nextOv = JSON.stringify(overrides);
      if (hydratedSnapRef.current.ov !== nextOv) {
        hydratedSnapRef.current.ov = nextOv;
        if (localStorage.getItem("rkp_desa_overrides_v1") !== nextOv) {
          localStorage.setItem("rkp_desa_overrides_v1", nextOv);
        }
      }
    } catch {}
  }, [overrides, mounted]);

  useEffect(() => {
    if (!mounted) return;
    const nextHdr = JSON.stringify({ tahun, namaKades });
    if (hydratedSnapRef.current.hdr === nextHdr) return;
    const flush = () => {
      try {
        hydratedSnapRef.current.hdr = nextHdr;
        if (localStorage.getItem("rkp_desa_header_v1") !== nextHdr) {
          localStorage.setItem("rkp_desa_header_v1", nextHdr);
        }
      } catch {}
    };
    const timer = setTimeout(flush, 350);
    return () => {
      clearTimeout(timer);
      flush();
    };
  }, [tahun, namaKades, mounted]);

  const allMergedItems = useMemo(() => {
    return [...rkkdItems, ...extraItems].map((it) => {
      const grpKey = it.kodeKegiatan ? `rkp-grp-${it.sumberDana}-${it.kodeKegiatan}` : "";
      const ov = overrides[it.id] || (grpKey ? overrides[grpKey] : undefined);
      const merged = ov ? { ...it, ...ov } : it;
      return { ...merged, kegiatan: formatKegiatanTitleCase(merged.kegiatan) };
    });
  }, [rkkdItems, extraItems, overrides]);

  const mergedItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allMergedItems.filter((it) => {
      const matchBidang = filterBidang === "ALL" || it.bidangNo === filterBidang;
      const matchSearch =
        !q ||
        it.kegiatan.toLowerCase().includes(q) ||
        it.subBidangName.toLowerCase().includes(q) ||
        (it.sumberDana || "").toLowerCase().includes(q);
      return matchBidang && matchSearch;
    });
  }, [allMergedItems, filterBidang, searchQuery]);

  const groupedByBidang = useMemo(() => {
    return BIDANG_ORDER.map((b) => {
      const rows = mergedItems
        .filter((it) => it.bidangNo === b.kd)
        .sort((a, c) => a.subBidangName.localeCompare(c.subBidangName) || a.kegiatan.localeCompare(c.kegiatan));
      const subtotal = rows.reduce((sum, r) => sum + Math.round(r.anggaran || 0), 0);
      return { ...b, rows, subtotal };
    }).filter((g) => g.rows.length > 0);
  }, [mergedItems]);

  const grandTotal = useMemo(
    () => allMergedItems.reduce((sum, r) => sum + Math.round(r.anggaran || 0), 0),
    [allMergedItems]
  );

  const openAddModal = () => {
    setEditingItem(null);
    setIsExtraEdit(true);
    setFormBidang("06");
    setFormSubBidang("Penyertaan Modal Desa");
    setFormKegiatan("");
    setFormLokasi("Desa Cimanggu I");
    setFormVolume("1 Paket");
    setFormSasaran("Meningkatkan Perekonomian Desa");
    setFormWaktu("12 Bulan");
    setFormAnggaran(0);
    setFormSumber("DDS");
    setFormPola("SWAKELOLA");
    setModalOpen(true);
  };

  const openEditModal = (item: RkkdSyncedBelanjaItem) => {
    setEditingItem(item);
    setIsExtraEdit(extraItems.some((e) => e.id === item.id));
    setFormBidang(item.bidangNo || "02");
    setFormSubBidang(item.subBidangName || "");
    setFormKegiatan(item.kegiatan || "");
    setFormLokasi(item.lokasi || "Desa Cimanggu I");
    setFormVolume(item.volume || "1 Paket");
    setFormSasaran(item.sasaranManfaat || "");
    setFormWaktu(item.waktuPelaksanaan || "12 Bulan");
    setFormAnggaran(item.anggaran || 0);
    setFormSumber(item.sumberDana || "DDS");
    setFormPola(item.polaPelaksanaan || "SWAKELOLA");
    setModalOpen(true);
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    const bidangMeta = BIDANG_ORDER.find((b) => b.kd === formBidang) || BIDANG_ORDER[1];

    if (editingItem && !isExtraEdit) {
      setOverrides((prev) => ({
        ...prev,
        [editingItem.id]: {
          bidangNo: bidangMeta.kd,
          bidangName: bidangMeta.name,
          subBidangName: formSubBidang.trim(),
          kegiatan: formKegiatan.trim(),
          lokasi: formLokasi.trim(),
          volume: formVolume.trim(),
          sasaranManfaat: formSasaran.trim(),
          waktuPelaksanaan: formWaktu.trim(),
          polaPelaksanaan: formPola,
        },
      }));
    } else if (editingItem && isExtraEdit) {
      setExtraItems((prev) =>
        prev.map((it) =>
          it.id === editingItem.id
            ? {
                ...it,
                bidangNo: bidangMeta.kd,
                bidangName: bidangMeta.name,
                subBidangName: formSubBidang.trim(),
                kegiatan: formKegiatan.trim(),
                lokasi: formLokasi.trim(),
                volume: formVolume.trim(),
                sasaranManfaat: formSasaran.trim(),
                waktuPelaksanaan: formWaktu.trim(),
                anggaran: Math.round(Number(formAnggaran) || 0),
                sumberDana: formSumber as any,
                polaPelaksanaan: formPola,
              }
            : it
        )
      );
    } else {
      const newItem: RkkdSyncedBelanjaItem = {
        id: `rkp-extra-${Date.now()}`,
        bidangNo: bidangMeta.kd,
        bidangName: bidangMeta.name,
        subBidangName: formSubBidang.trim(),
        kegiatan: formKegiatan.trim(),
        lokasi: formLokasi.trim(),
        volume: formVolume.trim(),
        sasaranManfaat: formSasaran.trim(),
        waktuPelaksanaan: formWaktu.trim(),
        anggaran: Math.round(Number(formAnggaran) || 0),
        sumberDana: formSumber as any,
        polaPelaksanaan: formPola,
      };
      setExtraItems((prev) => [...prev, newItem]);
    }
    setModalOpen(false);
  };

  const handleDeleteExtra = (id: string) => {
    if (confirm("Hapus item tambahan RKP ini?")) {
      setExtraItems((prev) => prev.filter((e) => e.id !== id));
    }
  };

  const renderOfficialRkpDocument = (isPrintPortal = false) => (
    <div
      id={isPrintPortal ? "rkp-desa-print-portal" : "rkp-desa-preview"}
      className="bg-white text-black font-sans p-4 sm:p-6"
    >
      {/* KOP RKP DESA SISKEUDES */}
      <div className="text-center font-bold text-[11pt] leading-snug mb-3">
        <div>RENCANA KERJA PEMERINTAH DESA</div>
        <div>TAHUN {tahun}</div>
      </div>

      <table className="text-[8.5pt] font-bold mb-3 border-none">
        <tbody>
          <tr>
            <td className="w-36 py-0.5">DESA</td>
            <td className="w-4 text-center">:</td>
            <td>{namaDesa}</td>
          </tr>
          <tr>
            <td className="py-0.5">KECAMATAN</td>
            <td className="text-center">:</td>
            <td>{kecamatan}</td>
          </tr>
          <tr>
            <td className="py-0.5">KABUPATEN/KOTA</td>
            <td className="text-center">:</td>
            <td>{kabupaten}</td>
          </tr>
          <tr>
            <td className="py-0.5">PROVINSI</td>
            <td className="text-center">:</td>
            <td>{provinsi}</td>
          </tr>
        </tbody>
      </table>

      {/* TABEL 12 KOLOM SISKEUDES */}
      <table className="w-full border-collapse border border-black text-[7.5pt] leading-tight">
        <thead className="table-header-group">
          <tr className="bg-white font-bold text-center">
            <th rowSpan={2} className="border border-black p-1 w-8">KD</th>
            <th colSpan={2} className="border border-black p-1">BIDANG/SUB BIDANG/JENIS KEGIATAN</th>
            <th rowSpan={2} className="border border-black p-1 w-24">LOKASI<br />(RT/RW<br />DUSUN)</th>
            <th rowSpan={2} className="border border-black p-1 w-20">PERKIRAAN<br />VOLUME</th>
            <th rowSpan={2} className="border border-black p-1 w-28">SASARAN /<br />MANFAAT</th>
            <th rowSpan={2} className="border border-black p-1 w-20">WAKTU<br />PELAKSANAAN</th>
            <th colSpan={2} className="border border-black p-1">PRAKIRAAN BIAYA &amp; SUMBERDANA</th>
            <th colSpan={3} className="border border-black p-1">POLA PELAKSANAAN</th>
          </tr>
          <tr className="bg-white font-bold text-center">
            <th className="border border-black p-1 w-36">BIDANG/SUB BIDANG</th>
            <th className="border border-black p-1 w-44">JENIS KEGIATAN</th>
            <th className="border border-black p-1 w-28">JUMLAH<br />(RUPIAH)</th>
            <th className="border border-black p-1 w-14">SUMBER</th>
            <th className="border border-black p-1 w-12">SWA<br />KELOLA</th>
            <th className="border border-black p-1 w-12">KERJA<br />SAMA</th>
            <th className="border border-black p-1 w-12">PIHAK<br />KETIGA</th>
          </tr>
          <tr className="text-center font-bold text-[7pt]">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
              <td key={n} className="border border-black py-0.5">{n}</td>
            ))}
          </tr>
        </thead>

        <tbody>
          {groupedByBidang.length === 0 ? (
            <tr>
              <td colSpan={12} className="border border-black p-6 text-center text-slate-500">
                Belum ada kegiatan RKKD yang tersinkronisasi. Buka tab RKKD ADD, DD, BHPRD, BANKEU, atau BANPROV terlebih dahulu lalu klik Sinkronkan.
              </td>
            </tr>
          ) : (
            groupedByBidang.map((group) => {
              let lastSub = "";
              let lastKeg = "";
              return (
                <React.Fragment key={group.kd}>
                  {/* Header Bidang */}
                  <tr className="font-bold bg-slate-50">
                    <td className="border border-black p-1 text-center">{group.kd}</td>
                    <td colSpan={11} className="border border-black p-1 uppercase">{group.name}</td>
                  </tr>

                  {group.rows.map((row) => {
                    const showSub = row.subBidangName !== lastSub;
                    const showKeg = row.kegiatan !== lastKeg || showSub;
                    lastSub = row.subBidangName;
                    lastKeg = row.kegiatan;
                    const pola = row.polaPelaksanaan || "SWAKELOLA";

                    return (
                      <tr key={row.id} className="align-top">
                        <td className="border-x border-black p-1" />
                        <td className={`border border-black p-1 ${showSub ? "" : "border-t-transparent"}`}>
                          {showSub ? row.subBidangName : ""}
                        </td>
                        <td className={`border border-black p-1 ${showKeg ? "" : "border-t-transparent"}`}>
                          {showKeg ? row.kegiatan : ""}
                        </td>
                        <td className="border border-black p-1">{row.lokasi || "Desa Cimanggu I"}</td>
                        <td className="border border-black p-1 text-center">{row.volume || "1 Paket"}</td>
                        <td className="border border-black p-1">{row.sasaranManfaat || "-"}</td>
                        <td className="border border-black p-1 text-center">{row.waktuPelaksanaan || "12 Bulan"}</td>
                        <td className="border border-black p-1 text-right font-mono">
                          {formatSiskeudesRp(row.anggaran)}
                        </td>
                        <td className="border border-black p-1 text-center font-bold">{row.sumberDana}</td>
                        <td className="border border-black p-1 text-center font-bold">{pola === "SWAKELOLA" ? "✓" : ""}</td>
                        <td className="border border-black p-1 text-center font-bold">{pola === "KERJA_SAMA" ? "✓" : ""}</td>
                        <td className="border border-black p-1 text-center font-bold">{pola === "PIHAK_KETIGA" ? "✓" : ""}</td>
                      </tr>
                    );
                  })}

                  {/* JUMLAH PER BIDANG */}
                  <tr className="font-bold bg-slate-50">
                    <td colSpan={7} className="border border-black p-1.5 text-center uppercase">
                      JUMLAH PER BIDANG
                    </td>
                    <td className="border border-black p-1.5 text-right font-mono">
                      {formatSiskeudesRp(group.subtotal)}
                    </td>
                    <td colSpan={4} className="border border-black p-1.5" />
                  </tr>
                </React.Fragment>
              );
            })
          )}

          {/* JUMLAH TOTAL */}
          <tr className="font-bold bg-slate-100 text-[8pt]">
            <td colSpan={7} className="border-2 border-black p-2 text-center uppercase">
              JUMLAH TOTAL
            </td>
            <td className="border-2 border-black p-2 text-right font-mono">
              {formatSiskeudesRp(grandTotal)}
            </td>
            <td colSpan={4} className="border-2 border-black p-2" />
          </tr>
        </tbody>
      </table>

      {/* Tanda Tangan Kepala Desa */}
      <div className="mt-6 flex justify-between items-end text-[8.5pt]">
        <div className="bg-black text-white text-[7pt] px-2 py-0.5 font-mono">
          Printed by Siskeudes
        </div>
        <div className="text-center w-64">
          <div className="font-bold uppercase">KEPALA DESA</div>
          <div className="h-16" />
          <div className="font-bold uppercase underline">{namaKades}</div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 pb-16">
      {/* FORMAT SWITCHER: SISKEUDES (12 KOLOM) VS UMUM + SDGS (14 KOLOM) */}
      <div className="no-print bg-white rounded-2xl p-2 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setRkpFormat("siskeudes")}
            className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer transition-all ${
              rkpFormat === "siskeudes"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <FileText size={14} /> Format 1: RKP SiskeuDes (12 Kolom)
          </button>
          <button
            onClick={() => setRkpFormat("umum")}
            className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer transition-all ${
              rkpFormat === "umum"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Table size={14} /> Format 2: RKP Umum + SDGs (14 Kolom)
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <CloudSyncIndicator />
        </div>
      </div>

      {rkpFormat === "umum" ? (
        <RkpUmumTab />
      ) : (
        <>
      <style jsx global>{`
        @page {
          size: 330.2mm 215.9mm landscape;
          margin: 0;
        }
        #rkp-desa-print-mount-root {
          display: none !important;
        }
        @media print {
          body > *:not(#rkp-desa-print-mount-root) {
            display: none !important;
          }
          #rkp-desa-print-mount-root {
            display: block !important;
            width: 100% !important;
          }
          #rkp-desa-print-portal {
            padding: 0 !important;
            width: 100% !important;
            box-sizing: border-box !important;
          }
          #rkp-desa-print-portal tr {
            page-break-inside: avoid !important;
          }
        }
      `}</style>

      {/* TOP SUMMARY */}
      <div className="no-print grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 text-white rounded-3xl p-5 shadow-sm">
          <span className="text-[10px] font-black uppercase tracking-wider text-amber-300">
            Total Anggaran RKP Desa {tahun}
          </span>
          <div className="text-2xl font-black mt-1">Rp {Math.round(grandTotal).toLocaleString("id-ID")}</div>
          <p className="text-[11px] text-slate-300 mt-1">
            Tersinkronisasi otomatis dari RKKD ADD, DD, BHPRD, BANKEU, BANPROV
          </p>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
            Total Kegiatan Terkonsolidasi
          </span>
          <div className="text-2xl font-black text-slate-900 mt-1">{mergedItems.length} Kegiatan</div>
          <p className="text-[11px] text-slate-500 mt-1">
            {groupedByBidang.length} Bidang Resmi SiskeuDes (01–06)
          </p>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600">
              Pagu 5 Sumber Transfer
            </span>
            <div className="text-xl font-black text-emerald-700 mt-1">
              Rp {(pagus.ADD + pagus.DDS + pagus.PBH + pagus.PBK + pagus.PBP).toLocaleString("id-ID")}
            </div>
          </div>
          <button
            onClick={() => {
              loadFromStore();
              setSyncNotice(true);
              setTimeout(() => setSyncNotice(false), 3000);
            }}
            className="mt-2 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RefreshCw size={13} /> Sinkronkan RKKD Sekarang
          </button>
        </div>
      </div>

      {syncNotice && (
        <div className="no-print bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2">
          <CheckCircle2 size={16} /> Data RKP Desa berhasil disinkronisasi real-time dari RKKD ADD, DD, BHPRD, BANKEU &amp; BANPROV!
        </div>
      )}

      {/* HEADER KOP SETTINGS + ACTION BAR */}
      <div className="no-print bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-2xl">
            <button
              onClick={() => setViewMode("preview")}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                viewMode === "preview" ? "bg-emerald-600 text-white shadow-xs" : "text-slate-600"
              }`}
            >
              <Eye size={14} /> Preview Cetak SiskeuDes (F4)
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                viewMode === "table" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
              }`}
            >
              <Table size={14} /> Kelola &amp; Edit Rincian RKP
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={openAddModal}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer"
            >
              <Plus size={14} /> Tambah Item RKP (PAD/Pembiayaan)
            </button>
            <button
              onClick={() => window.print()}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <Printer size={15} /> Cetak
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100">
          <div>
            <label className="text-[10px] font-black uppercase text-slate-400 block mb-1">Tahun RKP Desa</label>
            <input
              type="text"
              value={tahun}
              onChange={(e) => setTahun(e.target.value)}
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold"
            />
          </div>
          <div>
            <label className="text-[10px] font-black uppercase text-slate-400 block mb-1">Kepala Desa (Penandatangan)</label>
            <input
              type="text"
              value={namaKades}
              onChange={(e) => setNamaKades(e.target.value)}
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold"
            />
          </div>
          <div>
            <label className="text-[10px] font-black uppercase text-slate-400 block mb-1">Filter Bidang / Cari</label>
            <div className="flex gap-2">
              <select
                value={filterBidang}
                onChange={(e) => setFilterBidang(e.target.value)}
                className="border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-bold bg-white"
              >
                <option value="ALL">Semua Bidang</option>
                {BIDANG_ORDER.map((b) => (
                  <option key={b.kd} value={b.kd}>{b.kd}</option>
                ))}
              </select>
              <div className="relative flex-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari kegiatan..."
                  className="w-full border border-slate-200 rounded-xl pl-8 pr-3 py-2 text-xs"
                />
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KONTEN UTAMA */}
      {viewMode === "preview" ? (
        <div className="no-print bg-white rounded-3xl border border-slate-200 shadow-sm overflow-x-auto">
          <div className="min-w-[980px]">{renderOfficialRkpDocument(false)}</div>
        </div>
      ) : (
        <div className="no-print bg-white rounded-3xl border border-slate-200 shadow-xs overflow-x-auto">
          <table className="w-full text-left min-w-[900px] text-xs">
            <thead className="bg-slate-50 text-slate-500 font-black uppercase border-b border-slate-200">
              <tr>
                <th className="p-3.5">KD</th>
                <th className="p-3.5">Sub Bidang</th>
                <th className="p-3.5">Jenis Kegiatan</th>
                <th className="p-3.5">Lokasi &amp; Volume</th>
                <th className="p-3.5 text-right">Anggaran</th>
                <th className="p-3.5 text-center">Sumber</th>
                <th className="p-3.5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mergedItems.map((it) => {
                const isExtra = extraItems.some((e) => e.id === it.id);
                return (
                  <tr key={it.id} className="hover:bg-slate-50">
                    <td className="p-3.5 font-black text-blue-700">{it.bidangNo}</td>
                    <td className="p-3.5 text-slate-600 max-w-[200px]">{it.subBidangName}</td>
                    <td className="p-3.5 font-bold text-slate-900">{it.kegiatan}</td>
                    <td className="p-3.5 text-slate-600">
                      {it.lokasi} • <span className="font-semibold">{it.volume}</span>
                    </td>
                    <td className="p-3.5 text-right font-mono font-black text-slate-900">
                      Rp {Math.round(it.anggaran || 0).toLocaleString("id-ID")}
                    </td>
                    <td className="p-3.5 text-center">
                      <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-black text-[10px]">
                        {it.sumberDana}
                      </span>
                    </td>
                    <td className="p-3.5 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => openEditModal(it)}
                          className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600 cursor-pointer"
                          title="Edit Detail RKP"
                        >
                          <Edit3 size={14} />
                        </button>
                        {isExtra && (
                          <button
                            onClick={() => handleDeleteExtra(it.id)}
                            className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600 cursor-pointer"
                            title="Hapus"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* MODAL EDIT / TAMBAH ITEM RKP */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <form
            onSubmit={handleSaveModal}
            className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-black text-slate-900 flex items-center gap-2">
                <FileText size={17} className="text-blue-600" />
                {editingItem ? "Edit Detail RKP Desa" : "Tambah Kegiatan RKP Desa"}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100">
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label className="font-bold text-slate-600 block mb-1">Bidang (KD)</label>
                <select
                  value={formBidang}
                  onChange={(e) => setFormBidang(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl p-2.5 font-bold bg-white"
                >
                  {BIDANG_ORDER.map((b) => (
                    <option key={b.kd} value={b.kd}>
                      {b.kd} - {b.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="font-bold text-slate-600 block mb-1">Sub Bidang</label>
                <input
                  type="text"
                  required
                  value={formSubBidang}
                  onChange={(e) => setFormSubBidang(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl p-2.5"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="font-bold text-slate-600 block mb-1">Jenis Kegiatan</label>
                <input
                  type="text"
                  required
                  value={formKegiatan}
                  onChange={(e) => setFormKegiatan(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl p-2.5"
                />
              </div>
              <div>
                <label className="font-bold text-slate-600 block mb-1">Lokasi (RT/RW Dusun)</label>
                <input
                  type="text"
                  value={formLokasi}
                  onChange={(e) => setFormLokasi(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl p-2.5"
                />
              </div>
              <div>
                <label className="font-bold text-slate-600 block mb-1">Perkiraan Volume</label>
                <input
                  type="text"
                  value={formVolume}
                  onChange={(e) => setFormVolume(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl p-2.5"
                />
              </div>
              <div>
                <label className="font-bold text-slate-600 block mb-1">Sasaran / Manfaat</label>
                <input
                  type="text"
                  value={formSasaran}
                  onChange={(e) => setFormSasaran(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl p-2.5"
                />
              </div>
              <div>
                <label className="font-bold text-slate-600 block mb-1">Waktu Pelaksanaan</label>
                <input
                  type="text"
                  value={formWaktu}
                  onChange={(e) => setFormWaktu(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl p-2.5"
                />
              </div>
              {isExtraEdit && (
                <>
                  <div>
                    <label className="font-bold text-slate-600 block mb-1">Jumlah Biaya (Rp)</label>
                    <input
                      type="number"
                      required
                      value={formAnggaran}
                      onChange={(e) => setFormAnggaran(Number(e.target.value))}
                      className="w-full border border-slate-300 rounded-xl p-2.5"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-600 block mb-1">Sumber Dana</label>
                    <select
                      value={formSumber}
                      onChange={(e) => setFormSumber(e.target.value)}
                      className="w-full border border-slate-300 rounded-xl p-2.5 bg-white"
                    >
                      <option value="ADD">ADD</option>
                      <option value="DDS">DDS</option>
                      <option value="PBH">PBH</option>
                      <option value="PBK">PBK</option>
                      <option value="PBP">PBP</option>
                      <option value="PAD">PAD</option>
                    </select>
                  </div>
                </>
              )}
              <div className="sm:col-span-2">
                <label className="font-bold text-slate-600 block mb-1">Pola Pelaksanaan</label>
                <select
                  value={formPola}
                  onChange={(e) => setFormPola(e.target.value as PolaPelaksanaan)}
                  className="w-full border border-slate-300 rounded-xl p-2.5 bg-white font-bold"
                >
                  <option value="SWAKELOLA">Swakelola</option>
                  <option value="KERJA_SAMA">Kerja Sama</option>
                  <option value="PIHAK_KETIGA">Pihak Ketiga</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black cursor-pointer"
              >
                Simpan Perubahan
              </button>
            </div>
          </form>
        </div>
      )}

      {/* PORTAL CETAK F4 LANDSCAPE */}
      <SafePrintPortal portalId="rkp-desa-print-mount-root" enablePageFrame lazyOnPrintOnly>
        {renderOfficialRkpDocument(true)}
      </SafePrintPortal>
        </>
      )}
    </div>
  );
}

