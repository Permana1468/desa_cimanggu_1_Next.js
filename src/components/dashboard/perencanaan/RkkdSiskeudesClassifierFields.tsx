"use client";

import React, { useMemo } from "react";
import { Sparkles, Layers, FolderTree, Receipt } from "lucide-react";
import {
  classifyRkkdToSiskeudes,
  getMasterBidangOptions,
  getMasterSubBidangOptions,
  getMasterKegiatanOptions,
  getMasterBelanjaRekeningOptions,
  suggestRekeningBelanjaFromText,
  type RkkdSourceKey,
} from "@/lib/rkkdStore";

export interface SiskeudesClassificationState {
  bidangNo: string;
  bidangName: string;
  subBidangCode: string;
  subBidangName: string;
  kodeKegiatan: string;
  namaKegiatanSiskeudes: string;
  kodeRekeningBelanja: string;
  uraianRekeningBelanja: string;
}

export function createInitialClassification(
  kegiatanText: string,
  sumberDana: RkkdSourceKey
): SiskeudesClassificationState {
  const cls = classifyRkkdToSiskeudes(kegiatanText, sumberDana);
  return {
    bidangNo: cls.bidangNo,
    bidangName: cls.bidangName,
    subBidangCode: cls.subBidangCode,
    subBidangName: cls.subBidangName,
    kodeKegiatan: cls.kodeKegiatan,
    namaKegiatanSiskeudes: cls.namaKegiatanSiskeudes,
    kodeRekeningBelanja: cls.kodeRekeningBelanja,
    uraianRekeningBelanja: cls.uraianRekeningBelanja,
  };
}

interface RkkdSiskeudesClassifierFieldsProps {
  value: SiskeudesClassificationState;
  onChange: (next: SiskeudesClassificationState) => void;
  kegiatanText: string;
  sumberDana: RkkdSourceKey;
  autoLocked: boolean;
  onToggleAutoLock: (locked: boolean) => void;
  accentColor?: "blue" | "emerald" | "purple" | "cyan" | "indigo";
}

export function RkkdSiskeudesClassifierFields({
  value,
  onChange,
  kegiatanText,
  sumberDana,
  autoLocked,
  onToggleAutoLock,
  accentColor = "blue",
}: RkkdSiskeudesClassifierFieldsProps) {
  const bidangOptions = useMemo(() => getMasterBidangOptions(), []);
  const subBidangOptions = useMemo(
    () => getMasterSubBidangOptions(value.bidangNo),
    [value.bidangNo]
  );
  const kegiatanOptions = useMemo(
    () => getMasterKegiatanOptions(value.bidangNo, value.subBidangCode, value.subBidangName),
    [value.bidangNo, value.subBidangCode, value.subBidangName]
  );
  const belanjaRekeningOptions = useMemo(() => getMasterBelanjaRekeningOptions(), []);

  const palette = {
    blue: "bg-blue-50/70 border-blue-200 text-blue-900",
    emerald: "bg-emerald-50/70 border-emerald-200 text-emerald-900",
    purple: "bg-purple-50/70 border-purple-200 text-purple-900",
    cyan: "bg-cyan-50/70 border-cyan-200 text-cyan-900",
    indigo: "bg-indigo-50/70 border-indigo-200 text-indigo-900",
  }[accentColor];

  const handleBidangChange = (newBidangNo: string) => {
    onToggleAutoLock(false);
    const chosenBidang = bidangOptions.find((b) => b.bidangNo === newBidangNo);
    const subs = getMasterSubBidangOptions(newBidangNo);
    const firstSub = subs[0];
    const kegs = firstSub
      ? getMasterKegiatanOptions(newBidangNo, firstSub.subBidangCode, firstSub.subBidangName)
      : [];
    const firstKeg = kegs[0];
    const rek = suggestRekeningBelanjaFromText(
      kegiatanText || firstKeg?.namaKegiatan || "",
      newBidangNo,
      firstKeg?.kodeKegiatan
    );

    onChange({
      bidangNo: newBidangNo,
      bidangName: chosenBidang?.bidangName || value.bidangName,
      subBidangCode: firstSub?.subBidangCode || `${newBidangNo}.01`,
      subBidangName: firstSub?.subBidangName || "",
      kodeKegiatan: firstKeg?.kodeKegiatan || `${newBidangNo}.01.01`,
      namaKegiatanSiskeudes: firstKeg?.namaKegiatan || kegiatanText || "",
      kodeRekeningBelanja: rek.kodeRekeningBelanja,
      uraianRekeningBelanja: rek.uraianRekeningBelanja,
    });
  };

  const handleSubBidangChange = (subKey: string) => {
    onToggleAutoLock(false);
    const chosenSub = subBidangOptions.find(
      (s) => (s.subBidangCode || s.subBidangName) === subKey
    );
    if (!chosenSub) return;

    const kegs = getMasterKegiatanOptions(
      value.bidangNo,
      chosenSub.subBidangCode,
      chosenSub.subBidangName
    );
    const firstKeg = kegs[0];
    const rek = suggestRekeningBelanjaFromText(
      kegiatanText || firstKeg?.namaKegiatan || "",
      value.bidangNo,
      firstKeg?.kodeKegiatan
    );

    onChange({
      ...value,
      bidangName: chosenSub.bidangName,
      subBidangCode: chosenSub.subBidangCode || "",
      subBidangName: chosenSub.subBidangName,
      kodeKegiatan: firstKeg?.kodeKegiatan || value.kodeKegiatan,
      namaKegiatanSiskeudes: firstKeg?.namaKegiatan || value.namaKegiatanSiskeudes,
      kodeRekeningBelanja: rek.kodeRekeningBelanja,
      uraianRekeningBelanja: rek.uraianRekeningBelanja,
    });
  };

  const handleKegiatanChange = (kodeKeg: string) => {
    onToggleAutoLock(false);
    const chosenKeg = kegiatanOptions.find((k) => k.kodeKegiatan === kodeKeg);
    const rek = suggestRekeningBelanjaFromText(
      chosenKeg?.namaKegiatan || kegiatanText,
      value.bidangNo,
      kodeKeg
    );
    onChange({
      ...value,
      kodeKegiatan: kodeKeg,
      namaKegiatanSiskeudes: chosenKeg?.namaKegiatan || value.namaKegiatanSiskeudes,
      kodeRekeningBelanja: rek.kodeRekeningBelanja,
      uraianRekeningBelanja: rek.uraianRekeningBelanja,
    });
  };

  const handleRekeningChange = (kodeRek: string) => {
    onToggleAutoLock(false);
    const chosenRek = belanjaRekeningOptions.find((r) => r.kode === kodeRek);
    onChange({
      ...value,
      kodeRekeningBelanja: kodeRek,
      uraianRekeningBelanja: chosenRek?.uraian || value.uraianRekeningBelanja,
    });
  };

  const handleAutoDetect = () => {
    onToggleAutoLock(true);
    onChange(createInitialClassification(kegiatanText, sumberDana));
  };

  return (
    <div className={`p-3.5 rounded-2xl border space-y-2.5 ${palette}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[11px] font-black">
          <FolderTree size={14} />
          <span>Klasifikasi Otomatis SiskeuDes (Bidang → Sub Bidang → Rekening APBDes)</span>
        </div>
        <button
          type="button"
          onClick={handleAutoDetect}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-black cursor-pointer transition-all ${
            autoLocked
              ? "bg-emerald-600 text-white shadow-xs"
              : "bg-white/90 text-slate-700 border border-slate-300 hover:bg-white"
          }`}
          title="Deteksi ulang otomatis dari uraian kegiatan"
        >
          <Sparkles size={11} />
          <span>{autoLocked ? "Auto-Deteksi Aktif" : "Deteksi Otomatis"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {/* 1. BIDANG */}
        <div>
          <label className="block text-[10px] font-bold text-slate-600 mb-1">
            1. Bidang (Permendagri 20/2018)
          </label>
          <select
            value={value.bidangNo}
            onChange={(e) => handleBidangChange(e.target.value)}
            className="w-full px-2.5 py-2 rounded-xl border border-slate-300 bg-white text-[11px] font-bold text-slate-800 focus:outline-none focus:border-blue-500"
          >
            {bidangOptions.map((b) => (
              <option key={b.bidangNo} value={b.bidangNo}>
                {b.bidangNo}. {b.bidangName.replace(/^BIDANG\s+/i, "")}
              </option>
            ))}
          </select>
        </div>

        {/* 2. SUB BIDANG */}
        <div>
          <label className="block text-[10px] font-bold text-slate-600 mb-1">
            2. Sub Bidang (Otomatis Sesuai Bidang)
          </label>
          <select
            value={
              subBidangOptions.find(
                (s) =>
                  s.subBidangCode === value.subBidangCode ||
                  s.subBidangName.toLowerCase() === value.subBidangName.toLowerCase()
              )?.subBidangCode ||
              value.subBidangCode ||
              value.subBidangName
            }
            onChange={(e) => handleSubBidangChange(e.target.value)}
            className="w-full px-2.5 py-2 rounded-xl border border-slate-300 bg-white text-[11px] font-bold text-slate-800 focus:outline-none focus:border-blue-500"
          >
            {subBidangOptions.map((sub) => (
              <option
                key={sub.subBidangCode || sub.subBidangName}
                value={sub.subBidangCode || sub.subBidangName}
              >
                {sub.subBidangCode ? `[${sub.subBidangCode}] ` : ""}
                {sub.subBidangName}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {/* 3. KODE KEGIATAN SISKEUDES */}
        <div>
          <label className="block text-[10px] font-bold text-slate-600 mb-1">
            3. Kegiatan SiskeuDes (Master Parameter)
          </label>
          <select
            value={
              kegiatanOptions.some((k) => k.kodeKegiatan === value.kodeKegiatan)
                ? value.kodeKegiatan
                : ""
            }
            onChange={(e) => {
              if (e.target.value) handleKegiatanChange(e.target.value);
            }}
            className="w-full px-2.5 py-2 rounded-xl border border-slate-300 bg-white text-[11px] font-bold text-slate-800 focus:outline-none focus:border-blue-500"
          >
            {!kegiatanOptions.some((k) => k.kodeKegiatan === value.kodeKegiatan) && (
              <option value="">
                {value.kodeKegiatan || "Auto"} — {value.namaKegiatanSiskeudes || "Sesuai Uraian"}
              </option>
            )}
            {kegiatanOptions.map((k) => (
              <option key={k.kodeKegiatan} value={k.kodeKegiatan}>
                {k.kodeKegiatan} — {k.namaKegiatan}
              </option>
            ))}
          </select>
        </div>

        {/* 4. KODE REKENING BELANJA APBDES */}
        <div>
          <label className="block text-[10px] font-bold text-slate-600 mb-1">
            4. Kode Rekening Belanja (APBDes 5.x)
          </label>
          <select
            value={
              belanjaRekeningOptions.some((r) => r.kode === value.kodeRekeningBelanja)
                ? value.kodeRekeningBelanja
                : ""
            }
            onChange={(e) => {
              if (e.target.value) handleRekeningChange(e.target.value);
            }}
            className="w-full px-2.5 py-2 rounded-xl border border-slate-300 bg-white text-[11px] font-bold text-slate-800 focus:outline-none focus:border-blue-500 font-mono"
          >
            {!belanjaRekeningOptions.some((r) => r.kode === value.kodeRekeningBelanja) && (
              <option value="">
                {value.kodeRekeningBelanja || "5.2.2.01."} — {value.uraianRekeningBelanja || "Rekening Otomatis"}
              </option>
            )}
            {belanjaRekeningOptions.map((r) => (
              <option key={r.id} value={r.kode}>
                {r.kode} {r.uraian}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Ringkasan posisi otomatis */}
      <div className="bg-white/80 rounded-xl px-2.5 py-1.5 border border-slate-200/80 flex flex-wrap items-center gap-1.5 text-[10px] font-semibold text-slate-600">
        <Layers size={12} className="text-blue-600 shrink-0" />
        <span className="font-black text-slate-800">Posisi Otomatis:</span>
        <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 font-bold">
          Bidang {value.bidangNo}
        </span>
        <span>→</span>
        <span className="text-slate-700 font-bold">{value.subBidangName}</span>
        <span>•</span>
        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 font-mono font-bold">
          <Receipt size={10} /> Keg {value.kodeKegiatan} / Rek {value.kodeRekeningBelanja}
        </span>
      </div>
    </div>
  );
}

export function RkkdSiskeudesMetaBadge({
  bidangNo,
  subBidangName,
  kodeKegiatan,
  kodeRekeningBelanja,
}: {
  bidangNo?: string;
  subBidangName?: string;
  kodeKegiatan?: string;
  kodeRekeningBelanja?: string;
}) {
  if (!bidangNo && !subBidangName && !kodeKegiatan) return null;
  const normBidang = String(bidangNo || "02").padStart(2, "0");
  const badgeColors: Record<string, string> = {
    "01": "bg-blue-50 text-blue-700 border-blue-200",
    "02": "bg-emerald-50 text-emerald-700 border-emerald-200",
    "03": "bg-purple-50 text-purple-700 border-purple-200",
    "04": "bg-amber-50 text-amber-800 border-amber-200",
    "05": "bg-rose-50 text-rose-700 border-rose-200",
  };
  const cls = badgeColors[normBidang] || "bg-slate-100 text-slate-700 border-slate-200";

  return (
    <div className="flex flex-wrap items-center gap-1 mt-1">
      <span className={`px-1.5 py-0.5 rounded-md border text-[9px] font-black uppercase ${cls}`}>
        Bidang {normBidang}
      </span>
      {subBidangName && (
        <span className="text-[10px] font-semibold text-slate-500">
          {subBidangName}
        </span>
      )}
      {(kodeKegiatan || kodeRekeningBelanja) && (
        <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-mono text-[9px] font-bold">
          {[kodeKegiatan, kodeRekeningBelanja].filter(Boolean).join(" • ")}
        </span>
      )}
    </div>
  );
}

