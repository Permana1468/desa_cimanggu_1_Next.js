"use client";

import { useEffect } from "react";
import { Capacitor, type PluginListenerHandle } from "@capacitor/core";
import { App } from "@capacitor/app";
import { StatusBar, Style } from "@capacitor/status-bar";
import { SplashScreen } from "@capacitor/splash-screen";
import { Network } from "@capacitor/network";
import toast from "react-hot-toast";

const ROOT_EXIT_PATHS = new Set(["/", "/dashboard", "/login", "/resident"]);

export function CapacitorProvider() {
  useEffect(() => {
    if (typeof window === "undefined" || !Capacitor.isNativePlatform()) {
      return;
    }

    const platform = Capacitor.getPlatform();
    const root = document.documentElement;
    root.classList.add("capacitor-native", `capacitor-${platform}`);

    // Configure native status bar & hide splash screen after hydration
    (async () => {
      try {
        await StatusBar.setStyle({ style: Style.Dark });
        if (platform === "android") {
          await StatusBar.setBackgroundColor({ color: "#061730" });
          await StatusBar.setOverlaysWebView({ overlay: false });
        }
      } catch {
        // Ignore if status bar plugin unavailable
      }

      try {
        await SplashScreen.hide({ fadeOutDuration: 250 });
      } catch {
        // Ignore if already hidden
      }
    })();

    const listeners: PluginListenerHandle[] = [];
    let isDisposed = false;
    let lastOfflineToastId: string | null = null;

    // Android hardware back button handling
    App.addListener("backButton", ({ canGoBack }) => {
      const currentPath = window.location.pathname;
      if (canGoBack && !ROOT_EXIT_PATHS.has(currentPath)) {
        window.history.back();
      } else {
        void App.exitApp();
      }
    })
      .then((handle) => {
        if (isDisposed) {
          void handle.remove();
        } else {
          listeners.push(handle);
        }
      })
      .catch(() => {});

    // Network connectivity awareness
    Network.addListener("networkStatusChange", (status) => {
      if (!status.connected) {
        if (!lastOfflineToastId) {
          lastOfflineToastId = toast.error("Koneksi internet terputus. Menunggu jaringan kembali...", {
            duration: Infinity,
          });
        }
      } else if (lastOfflineToastId) {
        toast.dismiss(lastOfflineToastId);
        lastOfflineToastId = null;
        toast.success("Koneksi internet tersambung kembali.");
      }
    })
      .then((handle) => {
        if (isDisposed) {
          void handle.remove();
        } else {
          listeners.push(handle);
        }
      })
      .catch(() => {});

    // Auto-recover if a new Next.js deployment invalidated old chunk hashes
    const handleChunkError = (event: ErrorEvent | PromiseRejectionEvent) => {
      const msg =
        "message" in event
          ? String(event.message || "")
          : String((event as PromiseRejectionEvent).reason?.message || "");
      if (msg.includes("ChunkLoadError") || msg.includes("Loading chunk")) {
        window.location.reload();
      }
    };
    window.addEventListener("error", handleChunkError);
    window.addEventListener("unhandledrejection", handleChunkError);

    return () => {
      isDisposed = true;
      root.classList.remove("capacitor-native", `capacitor-${platform}`);
      window.removeEventListener("error", handleChunkError);
      window.removeEventListener("unhandledrejection", handleChunkError);
      for (const listener of listeners) {
        void listener.remove();
      }
      if (lastOfflineToastId) {
        toast.dismiss(lastOfflineToastId);
      }
    };
  }, []);

  return null;
}
