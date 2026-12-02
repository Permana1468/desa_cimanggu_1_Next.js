import type { RkkdSourceKey } from "./rkkdStore";

export type RkkdReviewStatus = "TERVERIFIKASI" | "PERLU_KOREKSI";

export interface RkkdItemReview {
  itemId: string;
  sourceKey: RkkdSourceKey;
  itemTitle: string;
  status: RkkdReviewStatus;
  note: string;
  reviewerName: string;
  reviewedAt: string;
  resolvedByPerencanaan?: boolean;
  resolvedAt?: string | null;
}

export type RkkdReviewMap = Record<string, RkkdItemReview>;

const REVIEW_CACHE_KEY = "perencanaan_review_cache_v1";
export const REVIEW_UPDATED_EVENT = "perencanaan-review-updated";

export function makeReviewKey(sourceKey: RkkdSourceKey, itemId: string): string {
  return `${sourceKey}::${itemId}`;
}

export function getSourceTabSlug(sourceKey: RkkdSourceKey): string {
  switch (sourceKey) {
    case "ADD":
      return "rkkd-add";
    case "DDS":
      return "rkkd-dd";
    case "PBH":
      return "rkkd-bhprd";
    case "PBK":
      return "rkkd-bankeu";
    case "PBP":
      return "rkkd-banprov";
  }
}

export function getSourceLabel(sourceKey: RkkdSourceKey): string {
  switch (sourceKey) {
    case "ADD":
      return "RKKD ADD";
    case "DDS":
      return "RKKD DD";
    case "PBH":
      return "RKKD BHPRD";
    case "PBK":
      return "RKKD BANKEU";
    case "PBP":
      return "RKKD BANPROV";
  }
}

let cachedReviews: RkkdReviewMap = {};
let hasLoadedCache = false;
let inFlightReviewFetch: Promise<RkkdReviewMap> | null = null;
let lastReviewFetchAt = 0;

function readLocalReviewCache(): RkkdReviewMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(REVIEW_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") return parsed as RkkdReviewMap;
    }
  } catch {}
  return {};
}

function writeLocalReviewCache(reviews: RkkdReviewMap) {
  cachedReviews = reviews;
  hasLoadedCache = true;
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(REVIEW_CACHE_KEY, JSON.stringify(reviews));
  } catch {}
}

export function getCachedRkkdReviews(): RkkdReviewMap {
  if (!hasLoadedCache && typeof window !== "undefined") {
    cachedReviews = readLocalReviewCache();
    hasLoadedCache = true;
  }
  return cachedReviews;
}

export async function fetchRkkdReviews(force = false): Promise<RkkdReviewMap> {
  if (typeof window === "undefined") return {};
  if (inFlightReviewFetch) return inFlightReviewFetch;
  const now = Date.now();
  if (!force && hasLoadedCache && now - lastReviewFetchAt < 5000) {
    return cachedReviews;
  }

  inFlightReviewFetch = (async () => {
    try {
      const res = await fetch("/api/perencanaan/review", { cache: "no-store" });
      if (!res.ok) return getCachedRkkdReviews();
      const json = await res.json();
      const reviews =
        json?.reviews && typeof json.reviews === "object"
          ? (json.reviews as RkkdReviewMap)
          : {};
      writeLocalReviewCache(reviews);
      lastReviewFetchAt = Date.now();
      window.dispatchEvent(new Event(REVIEW_UPDATED_EVENT));
      return reviews;
    } catch {
      return getCachedRkkdReviews();
    } finally {
      inFlightReviewFetch = null;
    }
  })();

  return inFlightReviewFetch;
}

function broadcastReviewChange() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(REVIEW_UPDATED_EVENT));
  window.dispatchEvent(new Event("refresh-notifications"));
  if ("BroadcastChannel" in window) {
    try {
      const bc = new BroadcastChannel("desa_cimanggu_realtime_sync");
      bc.postMessage({ type: "REVIEW_UPDATED", timestamp: Date.now() });
      bc.close();
    } catch {}
  }
}

export async function submitSekdesReview(params: {
  sourceKey: RkkdSourceKey;
  itemId: string;
  itemTitle: string;
  action: "verify" | "correct" | "clear" | "resolve";
  note?: string;
}): Promise<{ success: boolean; reviews?: RkkdReviewMap; error?: string }> {
  try {
    const res = await fetch("/api/perencanaan/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { success: false, error: json?.error || `HTTP ${res.status}` };
    }
    const reviews = (json?.reviews || {}) as RkkdReviewMap;
    writeLocalReviewCache(reviews);
    lastReviewFetchAt = Date.now();
    broadcastReviewChange();
    return { success: true, reviews };
  } catch (err: any) {
    return { success: false, error: err?.message || "Gagal menyimpan verifikasi" };
  }
}

