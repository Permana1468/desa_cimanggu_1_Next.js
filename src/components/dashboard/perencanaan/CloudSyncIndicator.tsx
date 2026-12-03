"use client";

import { useEffect, useState } from "react";
import {
  getLastPerencanaanSyncStatus,
  isPerencanaanSynced,
  pushPerencanaanToCloud,
  type CloudSyncStatusDetail,
} from "@/lib/perencanaanCloudSync";

export function usePerencanaanSyncStatus() {
  const [status, setStatus] = useState<CloudSyncStatusDetail>(() =>
    getLastPerencanaanSyncStatus()
  );

  useEffect(() => {
    setStatus(getLastPerencanaanSyncStatus());
    const onStatus = (e: Event) => {
      const detail = (e as CustomEvent<CloudSyncStatusDetail>).detail;
      if (detail) setStatus(detail);
    };
    window.addEventListener("perencanaan-cloud-status", onStatus);
    return () => window.removeEventListener("perencanaan-cloud-status", onStatus);
  }, []);

  return {
    status,
    synced: isPerencanaanSynced(status),
  };
}

export function CloudSyncIndicator({ className = "" }: { className?: string }) {
  const { status, synced } = usePerencanaanSyncStatus();
  const isError = status.state === "error";
  const isSyncing = status.state === "syncing";

  return (
    <button
      type="button"
      onClick={() => {
        if (isError || status.hasPending) {
          void pushPerencanaanToCloud("merge");
        }
      }}
      title={
        synced
          ? `Data tersinkronisasi ke database${
              status.updatedAt
                ? ` (${new Date(status.updatedAt).toLocaleTimeString("id-ID")})`
                : ""
            }`
          : isError
          ? `Gagal sinkron (${status.error || "koneksi terputus"}) — klik untuk coba lagi`
          : isSyncing
          ? "Sedang menyinkronkan ke database..."
          : "Siap menyinkronkan ke database"
      }
      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border font-bold text-xs transition-colors ${
        synced
          ? "bg-emerald-50 border-emerald-200 text-emerald-700 cursor-default"
          : isError
          ? "bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100 cursor-pointer"
          : isSyncing
          ? "bg-amber-50 border-amber-200 text-amber-800 cursor-default"
          : "bg-slate-50 border-slate-200 text-slate-600 cursor-default"
      } ${className}`}
    >
      <span
        className={`w-2.5 h-2.5 rounded-full shrink-0 ${
          synced
            ? "bg-emerald-500"
            : isError
            ? "bg-rose-500 animate-pulse"
            : isSyncing
            ? "bg-amber-500 animate-pulse"
            : "bg-slate-400"
        }`}
      />
      <span>
        {synced
          ? "Tersinkron"
          : isError
          ? "Gagal Sinkron • Coba Lagi"
          : isSyncing
          ? "Menyinkronkan..."
          : "Siap Sinkron"}
      </span>
    </button>
  );
}

