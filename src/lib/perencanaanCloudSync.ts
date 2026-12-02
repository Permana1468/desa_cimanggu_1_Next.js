/**
 * Sinkronisasi Real-Time Modul Perencanaan (RKKD, RKP, APBDes, Rekapan Tahunan)
 * antara browser (localStorage cache) dan PostgreSQL (Supabase) via Prisma SystemSetting.
 */

export const PERENCANAAN_SYNC_KEYS = [
  "rkkd_pagu_store_v1",
  "rkkd_belanja_store_v1",
  "rkkd_items_add_v1",
  "rkkd_items_dd_v1",
  "rkkd_items_bhprd_v1",
  "rkkd_items_bhprd_v2",
  "rkkd_items_bankeu_v1",
  "rkkd_items_banprov_v1",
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
] as const;

export type PerencanaanSyncKey = (typeof PERENCANAAN_SYNC_KEYS)[number];
const SYNC_KEYS_SET = new Set<string>(PERENCANAAN_SYNC_KEYS);

export type CloudSyncState = "idle" | "syncing" | "synced" | "error";

export interface CloudSyncStatusDetail {
  state: CloudSyncState;
  updatedAt: string | null;
  error?: string;
}

let isApplyingCloudSync = false;
let hookInstalled = false;
let debounceTimer: ReturnType<typeof setTimeout> | null = null;
let inFlightPush: Promise<CloudSyncStatusDetail> | null = null;
let inFlightPull: Promise<{ changed: boolean; seededFromLocal: boolean; updatedAt: string | null }> | null = null;
let lastStatus: CloudSyncStatusDetail = { state: "idle", updatedAt: null };

function emitSyncStatus(detail: CloudSyncStatusDetail) {
  lastStatus = detail;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("perencanaan-cloud-status", { detail }));
  }
}

export function getLastPerencanaanSyncStatus(): CloudSyncStatusDetail {
  return lastStatus;
}

export function collectLocalPerencanaanPayload(): Record<string, string> {
  const data: Record<string, string> = {};
  if (typeof window === "undefined") return data;
  for (const key of PERENCANAAN_SYNC_KEYS) {
    try {
      const val = window.localStorage.getItem(key);
      if (val !== null && val !== "") {
        data[key] = val;
      }
    } catch {
      // Ignore storage access errors
    }
  }
  return data;
}

/**
 * Menerapkan data dari Supabase ke localStorage tanpa memicu echo push balik.
 * Mengembalikan true jika ada nilai yang berubah di localStorage.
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
    window.dispatchEvent(new Event("rkkd-pagu-updated"));
    window.dispatchEvent(new Event("rkkd-belanja-updated"));
    window.dispatchEvent(new Event("perencanaan-cloud-synced"));
  }
  return changed;
}

export async function pushPerencanaanToCloud(
  mode: "merge" | "replace" = "merge"
): Promise<CloudSyncStatusDetail> {
  if (typeof window === "undefined") {
    return { state: "idle", updatedAt: null };
  }
  if (inFlightPush) return inFlightPush;

  const data = collectLocalPerencanaanPayload();
  if (Object.keys(data).length === 0) {
    return lastStatus;
  }

  emitSyncStatus({ state: "syncing", updatedAt: lastStatus.updatedAt });

  inFlightPush = (async () => {
    try {
      const res = await fetch("/api/perencanaan/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data, mode }),
      });
      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        const detail: CloudSyncStatusDetail = {
          state: "error",
          updatedAt: lastStatus.updatedAt,
          error: errJson?.error || `HTTP ${res.status}`,
        };
        emitSyncStatus(detail);
        return detail;
      }
      const json = await res.json();
      const detail: CloudSyncStatusDetail = {
        state: "synced",
        updatedAt: json?.updatedAt || new Date().toISOString(),
      };
      emitSyncStatus(detail);
      return detail;
    } catch (err: any) {
      const detail: CloudSyncStatusDetail = {
        state: "error",
        updatedAt: lastStatus.updatedAt,
        error: err?.message || "Network error",
      };
      emitSyncStatus(detail);
      return detail;
    } finally {
      inFlightPush = null;
    }
  })();

  return inFlightPush;
}

export function schedulePerencanaanCloudPush(delayMs = 800) {
  if (typeof window === "undefined" || isApplyingCloudSync) return;
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    debounceTimer = null;
    void pushPerencanaanToCloud("merge");
  }, delayMs);
}

/**
 * Mengambil snapshot terbaru dari Supabase.
 * Jika Supabase belum memiliki record sama sekali namun browser lokal sudah punya data,
 * otomatis mengunggah data lokal ke Supabase sebagai seed awal.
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
  if (inFlightPull) return inFlightPull;

  emitSyncStatus({ state: "syncing", updatedAt: lastStatus.updatedAt });

  inFlightPull = (async () => {
    try {
      const res = await fetch("/api/perencanaan/sync", { cache: "no-store" });
      if (!res.ok) {
        emitSyncStatus({
          state: "error",
          updatedAt: lastStatus.updatedAt,
          error: `HTTP ${res.status}`,
        });
        return { changed: false, seededFromLocal: false, updatedAt: null };
      }

      const json = await res.json();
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
        emitSyncStatus({ state: "synced", updatedAt: json?.updatedAt || null });
        return { changed: false, seededFromLocal: false, updatedAt: json?.updatedAt || null };
      }

      const changed = applyCloudDataToLocalStorage(cloudData);
      const updatedAt = json?.updatedAt || null;
      emitSyncStatus({ state: "synced", updatedAt });
      return { changed, seededFromLocal: false, updatedAt };
    } catch (err: any) {
      emitSyncStatus({
        state: "error",
        updatedAt: lastStatus.updatedAt,
        error: err?.message || "Network error",
      });
      return { changed: false, seededFromLocal: false, updatedAt: null };
    } finally {
      inFlightPull = null;
    }
  })();

  return inFlightPull;
}

/**
 * Memasang hook ringan pada Storage.prototype.setItem (idempoten) sehingga
 * setiap perubahan pada key PERENCANAAN_SYNC_KEYS di RKKD/RKP/APBDes otomatis
 * ter-push ke PostgreSQL (Supabase) tanpa perlu mengubah seluruh komponen.
 */
export function installPerencanaanStorageHook() {
  if (typeof window === "undefined" || hookInstalled) return;
  hookInstalled = true;

  const originalSetItem = window.Storage.prototype.setItem;
  window.Storage.prototype.setItem = function (key: string, value: string) {
    originalSetItem.call(this, key, value);
    if (this === window.localStorage && !isApplyingCloudSync && SYNC_KEYS_SET.has(key)) {
      schedulePerencanaanCloudPush(800);
    }
  };
}

