// Helper store for Real-time RKKD Pagu & Belanja Synchronization with APBDes

export interface RkkdPaguData {
  ADD: number;
  DDS: number;
  PBH: number;
  PBK: number;
  PBP: number;
}

export type RkkdSourceKey = keyof RkkdPaguData;

export interface RkkdSyncedBelanjaItem {
  id: string;
  bidangNo: string;
  bidangName: string;
  subBidangName: string;
  kegiatan: string;
  anggaran: number;
  sumberDana: RkkdSourceKey;
}

export type RkkdBelanjaStoreData = Record<RkkdSourceKey, RkkdSyncedBelanjaItem[]>;

export const DEFAULT_RKKD_PAGU: RkkdPaguData = {
  ADD: 916400000,
  DDS: 1530900000,
  PBH: 435351216,
  PBK: 1500000000,
  PBP: 130000000,
};

const STORAGE_KEY = "rkkd_pagu_store_v1";
const BELANJA_STORAGE_KEY = "rkkd_belanja_store_v1";

export function getRkkdPagus(): RkkdPaguData {
  if (typeof window === "undefined") return DEFAULT_RKKD_PAGU;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_RKKD_PAGU;
    const parsed = JSON.parse(raw);
    return {
      ADD: Number(parsed.ADD) || DEFAULT_RKKD_PAGU.ADD,
      DDS: Number(parsed.DDS) || DEFAULT_RKKD_PAGU.DDS,
      PBH: Number(parsed.PBH) || DEFAULT_RKKD_PAGU.PBH,
      PBK: Number(parsed.PBK) || DEFAULT_RKKD_PAGU.PBK,
      PBP: Number(parsed.PBP) || DEFAULT_RKKD_PAGU.PBP,
    };
  } catch {
    return DEFAULT_RKKD_PAGU;
  }
}

export function updateRkkdPagu(sourceKey: RkkdSourceKey, newPagu: number) {
  if (typeof window === "undefined") return;
  try {
    const current = getRkkdPagus();
    const cleanVal = Number(newPagu) || 0;
    if (current[sourceKey] === cleanVal) return;
    const updated = { ...current, [sourceKey]: cleanVal };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event("rkkd_pagu_updated"));
  } catch (e) {
    console.error("Error updating RKKD pagu store:", e);
  }
}

export function getRkkdBelanjaStore(): RkkdBelanjaStoreData {
  const empty: RkkdBelanjaStoreData = { ADD: [], DDS: [], PBH: [], PBK: [], PBP: [] };
  if (typeof window === "undefined") return empty;
  try {
    const raw = localStorage.getItem(BELANJA_STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    return {
      ADD: Array.isArray(parsed.ADD) ? parsed.ADD : [],
      DDS: Array.isArray(parsed.DDS) ? parsed.DDS : [],
      PBH: Array.isArray(parsed.PBH) ? parsed.PBH : [],
      PBK: Array.isArray(parsed.PBK) ? parsed.PBK : [],
      PBP: Array.isArray(parsed.PBP) ? parsed.PBP : [],
    };
  } catch {
    return empty;
  }
}

export function updateRkkdBelanja(sourceKey: RkkdSourceKey, items: RkkdSyncedBelanjaItem[]) {
  if (typeof window === "undefined") return;
  try {
    const current = getRkkdBelanjaStore();
    const nextJson = JSON.stringify(items);
    const prevJson = JSON.stringify(current[sourceKey] || []);
    if (nextJson === prevJson) return;
    const updated = { ...current, [sourceKey]: items };
    localStorage.setItem(BELANJA_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event("rkkd_pagu_updated"));
  } catch (e) {
    console.error("Error updating RKKD belanja store:", e);
  }
}

export function getRkkdTotalSummary() {
  const pagus = getRkkdPagus();
  const belanja = getRkkdBelanjaStore();
  const sumItems = (arr: RkkdSyncedBelanjaItem[]) =>
    arr.reduce((acc, it) => acc + Math.max(0, Math.round(it.anggaran || 0)), 0);

  const totalPagu = pagus.ADD + pagus.DDS + pagus.PBH + pagus.PBK + pagus.PBP;
  const totalBelanjaRkkd =
    sumItems(belanja.ADD) +
    sumItems(belanja.DDS) +
    sumItems(belanja.PBH) +
    sumItems(belanja.PBK) +
    sumItems(belanja.PBP);

  return {
    pagus,
    belanja,
    totalPagu,
    totalBelanjaRkkd,
    bySource: {
      ADD: { pagu: pagus.ADD, belanja: sumItems(belanja.ADD), count: belanja.ADD.length },
      DDS: { pagu: pagus.DDS, belanja: sumItems(belanja.DDS), count: belanja.DDS.length },
      PBH: { pagu: pagus.PBH, belanja: sumItems(belanja.PBH), count: belanja.PBH.length },
      PBK: { pagu: pagus.PBK, belanja: sumItems(belanja.PBK), count: belanja.PBK.length },
      PBP: { pagu: pagus.PBP, belanja: sumItems(belanja.PBP), count: belanja.PBP.length },
    },
  };
}

export function loadRkkdSectionItems<T>(storageKey: string, fallback: T[]): T[] {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function saveRkkdSectionItems<T>(storageKey: string, items: T[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(storageKey, JSON.stringify(items));
  } catch {}
}
