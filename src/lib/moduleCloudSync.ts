/**
 * Sinkronisasi modul operasional desa (E-Absensi & Kesra LPJ) dengan database server.
 */

const EXACT_MODULE_KEYS = new Set<string>([
  "e_absensi_settings",
  "e_absensi_logs",
  "aparatur_custom_list",
  "kesra_rgb_theme",
]);

export function isWorkspaceModuleKey(key: string): boolean {
  return EXACT_MODULE_KEYS.has(key) || key.startsWith("lpj_");
}

let isApplyingModuleSync = false;
let moduleHookInstalled = false;
let moduleDebounceTimer: ReturnType<typeof setTimeout> | null = null;
let inFlightModulePush: Promise<void> | null = null;
let moduleEpoch = 0;

export function collectModulePayload(): Record<string, string> {
  const data: Record<string, string> = {};
  if (typeof window === "undefined") return data;
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (!k || !isWorkspaceModuleKey(k)) continue;
      const val = window.localStorage.getItem(k);
      if (val !== null && val !== "") {
        data[k] = val;
      }
    }
  } catch {}
  return data;
}

export async function pushModulesToCloud(keepalive = false): Promise<void> {
  if (typeof window === "undefined" || inFlightModulePush) return;
  const data = collectModulePayload();
  if (Object.keys(data).length === 0) return;

  inFlightModulePush = (async () => {
    try {
      await fetch("/api/workspace/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data }),
        keepalive,
      });
    } catch {
      // Silent retry on next mutation
    } finally {
      inFlightModulePush = null;
    }
  })();

  return inFlightModulePush;
}

export function scheduleModuleCloudPush(delayMs = 800) {
  if (typeof window === "undefined" || isApplyingModuleSync) return;
  moduleEpoch += 1;
  if (moduleDebounceTimer) clearTimeout(moduleDebounceTimer);
  moduleDebounceTimer = setTimeout(() => {
    moduleDebounceTimer = null;
    void pushModulesToCloud(false);
  }, delayMs);
}

export async function syncModulesFromCloud(): Promise<boolean> {
  if (typeof window === "undefined" || moduleDebounceTimer || inFlightModulePush) return false;
  const startEpoch = moduleEpoch;
  try {
    const res = await fetch("/api/workspace/sync", { cache: "no-store" });
    if (!res.ok) return false;
    const json = await res.json();
    if (moduleDebounceTimer || inFlightModulePush || moduleEpoch !== startEpoch) return false;

    const cloudData = (json?.data && typeof json.data === "object" ? json.data : {}) as Record<
      string,
      string | null
    >;

    if (!json?.exists || Object.keys(cloudData).length === 0) {
      if (Object.keys(collectModulePayload()).length > 0) {
        await pushModulesToCloud(false);
      }
      return false;
    }

    let changed = false;
    isApplyingModuleSync = true;
    try {
      for (const [k, v] of Object.entries(cloudData)) {
        if (!isWorkspaceModuleKey(k) || typeof v !== "string") continue;
        if (window.localStorage.getItem(k) !== v) {
          window.localStorage.setItem(k, v);
          changed = true;
        }
      }
    } finally {
      isApplyingModuleSync = false;
    }

    if (changed) {
      window.dispatchEvent(new Event("workspace-module-synced"));
      window.dispatchEvent(new Event("lpj_records_updated"));
      window.dispatchEvent(new Event("kesra_rgb_theme_changed"));
    }
    return changed;
  } catch {
    return false;
  }
}

export function installModuleStorageHook() {
  if (typeof window === "undefined" || moduleHookInstalled) return;
  moduleHookInstalled = true;

  const prevSetItem = window.Storage.prototype.setItem;
  window.Storage.prototype.setItem = function (key: string, value: string) {
    const prev = this === window.localStorage ? window.localStorage.getItem(key) : null;
    prevSetItem.call(this, key, value);
    if (
      this === window.localStorage &&
      !isApplyingModuleSync &&
      isWorkspaceModuleKey(key) &&
      prev !== value
    ) {
      scheduleModuleCloudPush(800);
    }
  };

  window.addEventListener("pagehide", () => {
    if (moduleDebounceTimer) {
      clearTimeout(moduleDebounceTimer);
      moduleDebounceTimer = null;
      void pushModulesToCloud(true);
    }
  });
}

