"use client";

import { useState, useEffect, useCallback } from "react";
import { 
  ShieldAlert, 
  CheckCircle2, 
  Activity, 
  Info, 
  FileText, 
  MessageSquare, 
  HeartPulse, 
  Clock,
  LucideIcon 
} from "lucide-react";
import type { LiveNotification } from "@/actions/notifications";
export type { LiveNotification };

export interface NotificationItem {
  id: string;
  type: "security" | "system" | "surat" | "pengaduan" | "posyandu" | "info";
  title: string;
  description: string;
  time: string;
  read: boolean;
  actionUrl?: string;
  iconType?: string;
  badgeColor?: string;
  priority?: "high" | "medium" | "low";
}

const STORAGE_READ_KEY = "desa_cimanggu_read_notif_ids_v2";
const STORAGE_DELETED_KEY = "desa_cimanggu_deleted_notif_ids_v2";
const SYNC_CHANNEL_NAME = "desa_cimanggu_realtime_sync";
const MIN_DEDUP_INTERVAL_MS = 8000;

// Shared singleton notification state across MobileDashboardHeader, DesktopDashboardHeader & drawers
let sharedNotifications: NotificationItem[] = [];
let sharedIsLoaded = false;
let sharedLastFetchAt = 0;
let sharedInFlight: Promise<void> | null = null;
const subscribers = new Set<() => void>();

function notifySubscribers() {
  subscribers.forEach((fn) => fn());
}

function getStoredSet(key: string): Set<string> {
  if (typeof window === "undefined") return new Set<string>();
  try {
    const stored = localStorage.getItem(key);
    if (stored) {
      const arr = JSON.parse(stored);
      if (Array.isArray(arr)) return new Set(arr);
    }
  } catch {}
  return new Set<string>();
}

function saveStoredSet(key: string, set: Set<string>) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(Array.from(set)));
  } catch (e) {
    console.warn("Failed to persist notification state to localStorage:", e);
  }
}

async function fetchSharedNotifications(force = false): Promise<void> {
  if (typeof document !== "undefined" && document.visibilityState !== "visible") return;
  if (sharedInFlight) return sharedInFlight;
  const now = Date.now();
  if (!force && sharedIsLoaded && now - sharedLastFetchAt < MIN_DEDUP_INTERVAL_MS) {
    return;
  }

  sharedInFlight = (async () => {
    try {
      const res = await fetch("/api/notifications", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to fetch notifications API");
      const json = await res.json();
      const liveData: any[] = json.notifications || [];

      const readSet = getStoredSet(STORAGE_READ_KEY);
      const deletedSet = getStoredSet(STORAGE_DELETED_KEY);

      sharedNotifications = liveData
        .filter((item) => !deletedSet.has(item.id))
        .map((item) => ({
          ...item,
          read: readSet.has(item.id) || item.read,
          iconType: item.type,
        }));
      sharedIsLoaded = true;
      sharedLastFetchAt = Date.now();
      notifySubscribers();
    } catch (err) {
      console.warn("Error fetching live notifications:", err);
    } finally {
      sharedInFlight = null;
    }
  })();

  return sharedInFlight;
}

function getBroadcastChannel(): BroadcastChannel | null {
  if (typeof window !== "undefined" && "BroadcastChannel" in window) {
    try {
      return new BroadcastChannel(SYNC_CHANNEL_NAME);
    } catch {
      return null;
    }
  }
  return null;
}

export function triggerNotificationRefresh() {
  if (typeof window !== "undefined") {
    sharedLastFetchAt = 0;
    window.dispatchEvent(new Event("refresh-notifications"));

    try {
      const channel = getBroadcastChannel();
      if (channel) {
        channel.postMessage({ type: "SYNC_EVENT", timestamp: Date.now() });
        channel.close();
      }
    } catch {
      try {
        localStorage.setItem("desa_cimanggu_last_sync", String(Date.now()));
      } catch {}
    }
  }
}

export function useNotifications() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(sharedNotifications);
  const [isLoaded, setIsLoaded] = useState(sharedIsLoaded);

  const syncFromShared = useCallback(() => {
    setNotifications(sharedNotifications);
    setIsLoaded(sharedIsLoaded);
  }, []);

  const fetchLive = useCallback(() => {
    void fetchSharedNotifications(false);
  }, []);

  useEffect(() => {
    subscribers.add(syncFromShared);
    syncFromShared();
    void fetchSharedNotifications(false);

    const handleRefresh = () => void fetchSharedNotifications(true);
    const handleFocus = () => void fetchSharedNotifications(false);

    window.addEventListener("refresh-notifications", handleRefresh);
    window.addEventListener("focus", handleFocus);

    let channel: BroadcastChannel | null = null;
    if (typeof window !== "undefined" && "BroadcastChannel" in window) {
      try {
        channel = new BroadcastChannel(SYNC_CHANNEL_NAME);
        channel.onmessage = (event) => {
          if (event.data?.type === "SYNC_EVENT") {
            void fetchSharedNotifications(true);
          }
        };
      } catch {}
    }

    const handleStorage = (e: StorageEvent) => {
      if (e.key === "desa_cimanggu_last_sync") {
        void fetchSharedNotifications(true);
      }
    };
    window.addEventListener("storage", handleStorage);

    const interval = setInterval(() => {
      if (typeof document !== "undefined" && document.visibilityState !== "visible") return;
      void fetchSharedNotifications(false);
    }, 30000);

    return () => {
      subscribers.delete(syncFromShared);
      window.removeEventListener("refresh-notifications", handleRefresh);
      window.removeEventListener("focus", handleFocus);
      window.removeEventListener("storage", handleStorage);
      if (channel) {
        try {
          channel.close();
        } catch {}
      }
      clearInterval(interval);
    };
  }, [syncFromShared]);

  const markAsRead = useCallback((id: string) => {
    const readSet = getStoredSet(STORAGE_READ_KEY);
    readSet.add(id);
    saveStoredSet(STORAGE_READ_KEY, readSet);
    sharedNotifications = sharedNotifications.map((n) => (n.id === id ? { ...n, read: true } : n));
    notifySubscribers();
  }, []);

  const markAllAsRead = useCallback(() => {
    const readSet = getStoredSet(STORAGE_READ_KEY);
    sharedNotifications.forEach((n) => readSet.add(n.id));
    saveStoredSet(STORAGE_READ_KEY, readSet);
    sharedNotifications = sharedNotifications.map((n) => ({ ...n, read: true }));
    notifySubscribers();
  }, []);

  const removeNotification = useCallback((id: string) => {
    const deletedSet = getStoredSet(STORAGE_DELETED_KEY);
    deletedSet.add(id);
    saveStoredSet(STORAGE_DELETED_KEY, deletedSet);
    sharedNotifications = sharedNotifications.filter((n) => n.id !== id);
    notifySubscribers();
  }, []);

  const clearAll = useCallback(() => {
    const deletedSet = getStoredSet(STORAGE_DELETED_KEY);
    sharedNotifications.forEach((n) => deletedSet.add(n.id));
    saveStoredSet(STORAGE_DELETED_KEY, deletedSet);
    sharedNotifications = [];
    notifySubscribers();
  }, []);

  const addNotification = useCallback((notif: Omit<NotificationItem, "id" | "time" | "read">) => {
    const newNotif: NotificationItem = {
      ...notif,
      id: `manual-notif-${Date.now()}`,
      time: new Date().toISOString(),
      read: false,
    };
    sharedNotifications = [newNotif, ...sharedNotifications];
    notifySubscribers();
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return {
    notifications,
    unreadCount,
    isLoaded,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearAll,
    addNotification,
    refreshNotifications: fetchLive,
    refresh: fetchLive,
  };
}

export function getNotificationIcon(type: string): LucideIcon {
  switch (type) {
    case "security":
      return ShieldAlert;
    case "surat":
      return FileText;
    case "pengaduan":
      return MessageSquare;
    case "posyandu":
      return HeartPulse;
    case "system":
      return Activity;
    default:
      return Info;
  }
}

export function getNotificationIconConfig(type: string): { icon: LucideIcon; color: string; bg: string } {
  switch (type) {
    case "security":
      return { icon: ShieldAlert, color: "text-rose-600", bg: "bg-rose-50" };
    case "surat":
      return { icon: FileText, color: "text-amber-600", bg: "bg-amber-50" };
    case "posyandu":
      return { icon: HeartPulse, color: "text-emerald-600", bg: "bg-emerald-50" };
    case "pengaduan":
      return { icon: MessageSquare, color: "text-blue-600", bg: "bg-blue-50" };
    case "system":
      return { icon: Activity, color: "text-indigo-600", bg: "bg-indigo-50" };
    default:
      return { icon: Info, color: "text-slate-600", bg: "bg-slate-50" };
  }
}
