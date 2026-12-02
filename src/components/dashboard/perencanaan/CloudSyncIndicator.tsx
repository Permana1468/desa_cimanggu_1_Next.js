"use client";

import { useEffect, useState } from "react";
import {
  getLastPerencanaanSyncStatus,
  isPerencanaanSynced,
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

  return (
    <span
      title={
        synced
          ? `Data tersinkronisasi ke database${
              status.updatedAt
                ? ` (${new Date(status.updatedAt).toLocaleTimeString("id-ID")})`
                : ""
            }`
          : status.error || "Perubahan belum tersinkron ke database"
      }
      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border font-bold text-xs transition-colors ${
        synced
          ? "bg-emerald-50 border-emerald-200 text-emerald-700"
          : "bg-rose-50 border-rose-200 text-rose-700"
      } ${className}`}
    >
      <span
        className={`w-2.5 h-2.5 rounded-full shrink-0 ${
          synced ? "bg-emerald-500" : "bg-rose-500 animate-pulse"
        }`}
      />
      <span>{synced ? "Tersinkron" : "Belum Tersinkron"}</span>
    </span>
  );
}

