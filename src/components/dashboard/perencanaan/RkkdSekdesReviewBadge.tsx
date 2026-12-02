"use client";

import React, { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, MessageSquareWarning, Check } from "lucide-react";
import type { RkkdSourceKey } from "@/lib/rkkdStore";
import {
  fetchRkkdReviews,
  getCachedRkkdReviews,
  makeReviewKey,
  REVIEW_UPDATED_EVENT,
  submitSekdesReview,
  type RkkdReviewMap,
} from "@/lib/perencanaanReviewStore";

const reviewSubscribers = new Set<() => void>();
let reviewSingletonTeardown: (() => void) | null = null;

function ensureReviewSingletonListener() {
  if (typeof window === "undefined" || reviewSingletonTeardown) return;

  const notifyAll = () => {
    reviewSubscribers.forEach((cb) => cb());
  };

  const onFocus = () => {
    if (document.visibilityState === "visible") {
      void fetchRkkdReviews(true);
    }
  };

  window.addEventListener(REVIEW_UPDATED_EVENT, notifyAll);
  window.addEventListener("focus", onFocus);
  document.addEventListener("visibilitychange", onFocus);

  let bc: BroadcastChannel | null = null;
  if ("BroadcastChannel" in window) {
    try {
      bc = new BroadcastChannel("desa_cimanggu_realtime_sync");
      bc.onmessage = (e) => {
        if (e.data?.type === "REVIEW_UPDATED") {
          void fetchRkkdReviews(true);
        }
      };
    } catch {}
  }

  const timer = setInterval(() => {
    if (document.visibilityState === "visible") {
      void fetchRkkdReviews(true);
    }
  }, 15000);

  void fetchRkkdReviews();

  reviewSingletonTeardown = () => {
    clearInterval(timer);
    window.removeEventListener(REVIEW_UPDATED_EVENT, notifyAll);
    window.removeEventListener("focus", onFocus);
    document.removeEventListener("visibilitychange", onFocus);
    if (bc) bc.close();
    reviewSingletonTeardown = null;
  };
}

export function usePerencanaanReviews() {
  const [reviews, setReviews] = useState<RkkdReviewMap>(() => getCachedRkkdReviews());

  useEffect(() => {
    const syncLocal = () => setReviews({ ...getCachedRkkdReviews() });
    reviewSubscribers.add(syncLocal);
    ensureReviewSingletonListener();
    syncLocal();

    return () => {
      reviewSubscribers.delete(syncLocal);
      if (reviewSubscribers.size === 0 && reviewSingletonTeardown) {
        reviewSingletonTeardown();
      }
    };
  }, []);

  return reviews;
}

export function RkkdSekdesReviewBanner({ sourceKey }: { sourceKey: RkkdSourceKey }) {
  const reviews = usePerencanaanReviews();
  const items = Object.values(reviews).filter(
    (r) => r.sourceKey === sourceKey && r.status === "PERLU_KOREKSI" && !r.resolvedByPerencanaan
  );

  if (items.length === 0) return null;

  return (
    <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex flex-col gap-2.5 no-print">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-rose-800 font-black text-xs uppercase tracking-wider">
          <MessageSquareWarning size={16} className="text-rose-600 shrink-0" />
          <span>Catatan Koreksi Sekretaris Desa ({items.length} Item Perlu Diperbaiki)</span>
        </div>
      </div>
      <div className="space-y-1.5">
        {items.map((item) => (
          <div
            key={`${item.sourceKey}-${item.itemId}`}
            className="bg-white/90 border border-rose-200/80 rounded-xl px-3 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
          >
            <div className="min-w-0">
              <p className="font-black text-slate-900 truncate">{item.itemTitle}</p>
              <p className="text-rose-700 font-semibold mt-0.5">
                Catatan Sekdes: &ldquo;{item.note}&rdquo;
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                void submitSekdesReview({
                  sourceKey: item.sourceKey,
                  itemId: item.itemId,
                  itemTitle: item.itemTitle,
                  action: "resolve",
                })
              }
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] flex items-center gap-1 shrink-0 cursor-pointer self-start sm:self-center"
            >
              <Check size={13} />
              <span>Tandai Sudah Diperbaiki</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RkkdRowReviewBadge({
  sourceKey,
  itemId,
  itemTitle,
  reviews,
}: {
  sourceKey: RkkdSourceKey;
  itemId: string;
  itemTitle: string;
  reviews: RkkdReviewMap;
}) {
  const review = reviews[makeReviewKey(sourceKey, itemId)];
  if (!review) return null;

  if (review.status === "TERVERIFIKASI") {
    return (
      <span className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
        <CheckCircle2 size={11} /> Terverifikasi Sekdes
      </span>
    );
  }

  if (review.resolvedByPerencanaan) {
    return (
      <span className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-bold">
        <Check size={11} /> Diperbaiki (Menunggu Cek Ulang Sekdes)
      </span>
    );
  }

  return (
    <div className="mt-1.5 inline-flex flex-wrap items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-300 text-rose-700 text-[11px] font-bold">
      <AlertTriangle size={12} className="shrink-0" />
      <span>Koreksi Sekdes: {review.note}</span>
      <button
        type="button"
        onClick={() =>
          void submitSekdesReview({
            sourceKey,
            itemId,
            itemTitle,
            action: "resolve",
          })
        }
        className="ml-1 underline text-emerald-700 hover:text-emerald-900 font-black cursor-pointer"
      >
        Selesai
      </button>
    </div>
  );
}

