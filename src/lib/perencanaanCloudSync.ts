/**
 * Sinkronisasi Real-Time Modul Perencanaan (RKKD, RKP, APBDes, RAB, Rekapan Tahunan)
 * antara browser cache dan database PostgreSQL server.
 */

export const PERENCANAAN_SYNC_KEYS = [
  "rkkd_pagu_store_v1",
  "rkkd_belanja_store_v1",
  "rkkd_items_add_v1",
  "rkkd_add_2026_excel_seed_v1",
  "rkkd_items_dd_v1",
  "rkkd_items_bhprd_v1",
  "rkkd_items_bhprd_v2",
  "rkkd_bhprd_2026_excel_seed_v2",
  "rkkd_bhprd_clear_legacy_rek_v1",
  "rkkd_items_bankeu_v1",
  "rkkd_items_banprov_v1",
  "rkkd_banprov_2026_excel_seed_v1",
  "rkp_desa_extra_items_v1",
  "rkp_desa_overrides_v1",
  "rkp_desa_header_v1",
  "rkp_umum_overrides_v1",
  "rkp_umum_meta_v1",
  "apbdes_pendapatan_list_v1",
  "apbdes_belanja_list_v1",
  "apbdes_pembiayaan_list_v1",
  "apbdes_kop_header_v1",
  "perencanaan_annual_archives_v1",
  "cyberplan_ahsp_list_v2",
  "cyberplan_rab_list_v1",
  "cyberplan_progress_projects_v1",
  "ssh_sk_meta_config",
  "musrenbang_undangan_list_v1",
  "musrenbang_kadus_proposals_v1",
  "tos_dpt_sync_data",
  "desa_cimanggu_kode_rekening_list_v1",
  "desa_cimanggu_kode_kegiatan_list_v1",
  "desa_cimanggu_sumber_dana_list_v1",
  "desa_cimanggu_korolari_list_v1",
  "desa_cimanggu_rekening_apbdes_list_v1",
] as const;

export type PerencanaanSyncKey = (typeof PERENCANAAN_SYNC_KEYS)[number];
const SYNC_KEYS_SET = new Set<string>(PERENCANAAN_SYNC_KEYS);

export type CloudSyncState = "idle" | "syncing" | "synced" | "error";

export interface CloudSyncStatusDetail {
  state: CloudSyncState;
  hasPending: boolean;
  updatedAt: string | null;
  error?: string;
}

export function isPerencanaanSynced(detail: CloudSyncStatusDetail): boolean {
  return detail.state === "synced" && !detail.hasPending;
}

let isApplyingCloudSync = false;
let hookInstalled = false;
let debounceTimer: ReturnType<typeof setTimeout> | null = null;
let inFlightPush: Promise<CloudSyncStatusDetail> | null = null;
let inFlightPull: Promise<{
  changed: boolean;
  seededFromLocal: boolean;
  updatedAt: string | null;
}> | null = null;
let localMutationEpoch = 0;
const deletedSyncKeys = new Set<string>();
let lastStatus: CloudSyncStatusDetail = {
  state: "idle",
  hasPending: false,
  updatedAt: null,
};

function emitSyncStatus(detail: CloudSyncStatusDetail) {
  lastStatus = detail;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("perencanaan-cloud-status", { detail }));
  }
}

export function getLastPerencanaanSyncStatus(): CloudSyncStatusDetail {
  return lastStatus;
}

export function collectLocalPerencanaanPayload(includeDeletions = false): Record<string, string | null> {
  const data: Record<string, string | null> = {};
  if (typeof window === "undefined") return data;
  for (const key of PERENCANAAN_SYNC_KEYS) {
    try {
      const val = window.localStorage.getItem(key);
      if (val !== null && val !== "") {
        data[key] = val;
      } else if (includeDeletions && deletedSyncKeys.has(key)) {
        data[key] = null;
      }
    } catch {
      // Ignore storage access errors
    }
  }
  return data;
}

/**
 * Menerapkan data dari server database ke localStorage tanpa memicu echo push balik.
 * Mengembalikan true jika ada nilai yang berubah.
 */
export function applyCloudDataToLocalStorage(data: Record<string, string | null>): boolean {
  if (typeof window === "undefined") return false;
  let changed = false;
  isApplyingCloudSync = true;
  try {
    for (const key of PERENCANAAN_SYNC_KEYS) {
      if (!(key in data)) continue;
      const incoming = data[key];
      if (typeof incoming !== "string") continue;
      const current = window.localStorage.getItem(key);
      if (current !== incoming) {
        window.localStorage.setItem(key, incoming);
        changed = true;
      }
    }
  } finally {
    isApplyingCloudSync = false;
  }

  if (changed) {
    // Gunakan event underscore agar cocok dengan semua komponen RKKD/RKP/APBDes
    window.dispatchEvent(new Event("rkkd_pagu_updated"));
    window.dispatchEvent(new Event("perencanaan-cloud-synced"));
  }
  return changed;
}

export async function pushPerencanaanToCloud(
  mode: "merge" | "replace" = "merge",
  keepalive = false
): Promise<CloudSyncStatusDetail> {
  if (typeof window === "undefined") {
    return { state: "idle", hasPending: false, updatedAt: null };
  }
  if (inFlightPush) return inFlightPush;

  const data = collectLocalPerencanaanPayload(mode === "merge");
  const sentDeletes = Object.entries(data)
    .filter(([, v]) => v === null)
    .map(([k]) => k);
  if (Object.keys(data).length === 0) {
    const cleanStatus: CloudSyncStatusDetail = {
      state: "synced",
      hasPending: false,
      updatedAt: lastStatus.updatedAt,
    };
    emitSyncStatus(cleanStatus);
    return cleanStatus;
  }

  const pushEpoch = localMutationEpoch;
  emitSyncStatus({ state: "syncing", hasPending: true, updatedAt: lastStatus.updatedAt });

  inFlightPush = (async () => {
    try {
      const bodyStr = JSON.stringify({ data, mode });
      const res = await fetch("/api/perencanaan/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: bodyStr,
        // Hindari batas 64 KiB keepalive Chromium bila payload cukup besar
        keepalive: keepalive && bodyStr.length <= 60000,
      });
      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        const detail: CloudSyncStatusDetail = {
          state: "error",
          hasPending: true,
          updatedAt: lastStatus.updatedAt,
          error: errJson?.error || `HTTP ${res.status}`,
        };
        emitSyncStatus(detail);
        return detail;
      }
      const json = await res.json();
      for (const k of sentDeletes) {
        if (window.localStorage.getItem(k) === null) {
          deletedSyncKeys.delete(k);
        }
      }
      const stillDirty = localMutationEpoch !== pushEpoch || debounceTimer !== null;
      const detail: CloudSyncStatusDetail = {
        state: stillDirty ? "syncing" : "synced",
        hasPending: stillDirty,
        updatedAt: json?.updatedAt || new Date().toISOString(),
      };
      emitSyncStatus(detail);
      return detail;
    } catch (err: any) {
      const detail: CloudSyncStatusDetail = {
        state: "error",
        hasPending: true,
        updatedAt: lastStatus.updatedAt,
        error: err?.message || "Koneksi terputus",
      };
      emitSyncStatus(detail);
      return detail;
    } finally {
      inFlightPush = null;
      if (localMutationEpoch !== pushEpoch && !debounceTimer) {
        schedulePerencanaanCloudPush(250);
      }
    }
  })();

  return inFlightPush;
}

export function schedulePerencanaanCloudPush(delayMs = 700) {
  if (typeof window === "undefined" || isApplyingCloudSync) return;
  localMutationEpoch += 1;
  emitSyncStatus({
    state: "syncing",
    hasPending: true,
    updatedAt: lastStatus.updatedAt,
  });
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    debounceTimer = null;
    void pushPerencanaanToCloud("merge");
  }, delayMs);
}

/**
 * Mengambil snapshot terbaru dari database server.
 * Jika database belum memiliki record sama sekali namun browser lokal sudah punya data,
 * otomatis mengunggah data lokal ke database sebagai seed awal.
 */
export async function syncPerencanaanFromCloud(): Promise<{
  changed: boolean;
  seededFromLocal: boolean;
  updatedAt: string | null;
}> {
  if (typeof window === "undefined") {
    return { changed: false, seededFromLocal: false, updatedAt: null };
  }
  if (debounceTimer || inFlightPush) {
    return { changed: false, seededFromLocal: false, updatedAt: lastStatus.updatedAt };
  }
  // Bila push sebelumnya gagal dan masih ada perubahan lokal tertunda, coba push ulang daripada menimpa data lokal
  if (lastStatus.state === "error" && lastStatus.hasPending) {
    await pushPerencanaanToCloud("merge");
    return { changed: false, seededFromLocal: false, updatedAt: lastStatus.updatedAt };
  }
  if (inFlightPull) return inFlightPull;

  const pullStartEpoch = localMutationEpoch;

  inFlightPull = (async () => {
    try {
      const res = await fetch("/api/perencanaan/sync", { cache: "no-store" });
      if (!res.ok) {
        emitSyncStatus({
          state: "error",
          hasPending: true,
          updatedAt: lastStatus.updatedAt,
          error: `HTTP ${res.status}`,
        });
        return { changed: false, seededFromLocal: false, updatedAt: null };
      }

      const json = await res.json();

      // Jangan timpa perubahan lokal yang terjadi saat request pull sedang berjalan
      if (debounceTimer || inFlightPush || localMutationEpoch !== pullStartEpoch || (lastStatus.state === "error" && lastStatus.hasPending)) {
        return { changed: false, seededFromLocal: false, updatedAt: lastStatus.updatedAt };
      }

      const exists = Boolean(json?.exists);
      const cloudData = (json?.data && typeof json.data === "object" ? json.data : {}) as Record<
        string,
        string | null
      >;

      if (!exists || Object.keys(cloudData).length === 0) {
        const localData = collectLocalPerencanaanPayload();
        if (Object.keys(localData).length > 0) {
          const pushed = await pushPerencanaanToCloud("replace");
          return { changed: false, seededFromLocal: true, updatedAt: pushed.updatedAt };
        }
        emitSyncStatus({ state: "synced", hasPending: false, updatedAt: json?.updatedAt || null });
        return { changed: false, seededFromLocal: false, updatedAt: json?.updatedAt || null };
      }

      const changed = applyCloudDataToLocalStorage(cloudData);
      const updatedAt = json?.updatedAt || null;
      emitSyncStatus({ state: "synced", hasPending: false, updatedAt });
      return { changed, seededFromLocal: false, updatedAt };
    } catch (err: any) {
      emitSyncStatus({
        state: "error",
        hasPending: true,
        updatedAt: lastStatus.updatedAt,
        error: err?.message || "Koneksi terputus",
      });
      return { changed: false, seededFromLocal: false, updatedAt: null };
    } finally {
      inFlightPull = null;
    }
  })();

  return inFlightPull;
}

/**
 * Memasang hook pada Storage.prototype.setItem, cross-tab storage listener, serta
 * flush otomatis saat tab ditutup/refresh agar tidak ada perubahan yang hilang.
 */
export function installPerencanaanStorageHook() {
  if (typeof window === "undefined" || hookInstalled) return;
  hookInstalled = true;

  const originalSetItem = window.Storage.prototype.setItem;
  window.Storage.prototype.setItem = function (key: string, value: string) {
    const prev = this === window.localStorage ? window.localStorage.getItem(key) : null;
    originalSetItem.call(this, key, value);
    if (
      this === window.localStorage &&
      !isApplyingCloudSync &&
      SYNC_KEYS_SET.has(key) &&
      prev !== value
    ) {
      deletedSyncKeys.delete(key);
      schedulePerencanaanCloudPush(700);
    }
  };

  const originalRemoveItem = window.Storage.prototype.removeItem;
  window.Storage.prototype.removeItem = function (key: string) {
    const existed = this === window.localStorage ? window.localStorage.getItem(key) !== null : false;
    originalRemoveItem.call(this, key);
    if (
      this === window.localStorage &&
      !isApplyingCloudSync &&
      SYNC_KEYS_SET.has(key) &&
      existed
    ) {
      deletedSyncKeys.add(key);
      schedulePerencanaanCloudPush(700);
    }
  };

  // Sinkronisasi instan antar-tab di origin yang sama
  window.addEventListener("storage", (e) => {
    if (e.key && SYNC_KEYS_SET.has(e.key)) {
      window.dispatchEvent(new Event("rkkd_pagu_updated"));
      window.dispatchEvent(new Event("perencanaan-cloud-synced"));
    }
  });

  // Flush pending changes jika pengguna langsung tutup/refresh tab sebelum 700ms
  const flushPending = () => {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
      debounceTimer = null;
      void pushPerencanaanToCloud("merge", true);
    }
  };

  window.addEventListener("pagehide", flushPending);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      flushPending();
    }
  });
}
