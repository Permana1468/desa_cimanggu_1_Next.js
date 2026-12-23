"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { Capacitor } from "@capacitor/core";
import { Download, Smartphone, Monitor, X, Share, PlusSquare, Sparkles } from "lucide-react";
import { PwaAnimatedSplash } from "./PwaAnimatedSplash";

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
  prompt(): Promise<void>;
}

interface PwaInstallContextValue {
  isStandalone: boolean;
  isIos: boolean;
  canPromptNative: boolean;
  triggerInstall: () => Promise<void>;
  triggerSplashPreview: () => void;
}

const PwaInstallContext = createContext<PwaInstallContextValue>({
  isStandalone: false,
  isIos: false,
  canPromptNative: false,
  triggerInstall: async () => {},
  triggerSplashPreview: () => {},
});

export function usePwaInstall() {
  return useContext(PwaInstallContext);
}

export function PwaInstallProvider({ children }: { children: React.ReactNode }) {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [showSplashPreview, setShowSplashPreview] = useState(false);

  const triggerSplashPreview = useCallback(() => {
    setShowGuideModal(false);
    setShowSplashPreview(true);
  }, []);

  const handleSplashFinish = useCallback(() => {
    setShowSplashPreview(false);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isCapacitorNative = Capacitor.isNativePlatform();

    const checkStandalone = () => {
      const standaloneMedia = window.matchMedia("(display-mode: standalone)").matches;
      const iosStandalone = Boolean((window.navigator as any).standalone);
      setIsStandalone(isCapacitorNative || standaloneMedia || iosStandalone);
    };

    checkStandalone();

    const ua = window.navigator.userAgent || "";
    setIsIos(/iPad|iPhone|iPod/.test(ua) && !(window as any).MSStream);

    if (!isCapacitorNative && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
        // Silent fallback if SW registration is blocked in restricted mode
      });
    }

    const earlyPrompt = (window as any).__pwaDeferredPrompt as BeforeInstallPromptEvent | undefined;
    if (earlyPrompt) {
      setDeferredPrompt(earlyPrompt);
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      (window as any).__pwaDeferredPrompt = e;
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handlePromptReady = () => {
      const p = (window as any).__pwaDeferredPrompt as BeforeInstallPromptEvent | undefined;
      if (p) setDeferredPrompt(p);
    };

    const handleAppInstalled = () => {
      (window as any).__pwaDeferredPrompt = null;
      setDeferredPrompt(null);
      setIsStandalone(true);
      setShowGuideModal(false);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("pwa-prompt-ready", handlePromptReady);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("pwa-prompt-ready", handlePromptReady);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const triggerInstall = useCallback(async () => {
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === "accepted") {
          setDeferredPrompt(null);
        }
        return;
      } catch {
        // Fallback to manual guide modal
      }
    }
    setShowGuideModal(true);
  }, [deferredPrompt]);

  return (
    <PwaInstallContext.Provider
      value={{
        isStandalone,
        isIos,
        canPromptNative: Boolean(deferredPrompt),
        triggerInstall,
        triggerSplashPreview,
      }}
    >
      <PwaAnimatedSplash forceShow={showSplashPreview} onFinish={handleSplashFinish} />
      {children}

      {showGuideModal && (
        <div
          className="fixed inset-0 z-[9999] bg-[#030b18]/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setShowGuideModal(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl shadow-[0_24px_70px_rgba(0,0,0,0.65)] border border-[#f3cf72]/30 overflow-hidden bg-white text-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Royal Navy & Gold */}
            <div
              className="relative px-6 pt-5 pb-5 text-white overflow-hidden"
              style={{
                background:
                  "radial-gradient(ellipse 90% 100% at 50% 0%, #123769 0%, #092042 58%, #051226 100%)",
              }}
            >
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="absolute top-3.5 right-3.5 p-1.5 rounded-xl text-sky-200/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Tutup"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-3.5 pr-8">
                <div className="relative w-14 h-14 rounded-2xl bg-[#0b274f] border border-[#f3cf72]/50 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(243,207,114,0.28)]">
                  <img
                    src="/images/logo-192.png"
                    alt="Logo Desa Cimanggu I"
                    className="w-11 h-11 object-contain drop-shadow"
                  />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sky-400/15 border border-sky-300/30 text-[10px] font-black tracking-wider uppercase text-sky-200 mb-1">
                    {isIos ? <Smartphone size={11} /> : <Monitor size={11} />}
                    <span>PWA VERSI 2.0</span>
                  </div>
                  <h3 className="text-base font-black tracking-wide text-[#fbe49d]">
                    Install Desa Cimanggu I
                  </h3>
                  <p className="text-[11px] text-sky-100/80 leading-snug">
                    Smart Village • Tampil layar penuh layaknya aplikasi resmi
                  </p>
                </div>
              </div>
            </div>

            {/* Konten Panduan Bersih & Terang */}
            <div className="p-6 space-y-4">
              {isIos ? (
                <div className="space-y-2.5 text-xs bg-slate-50 border border-slate-200 rounded-2xl p-4">
                  <p className="font-bold text-slate-900">Langkah Install di iPhone / iPad (Safari):</p>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Share size={15} className="text-[#1d64ec] shrink-0" />
                    <span>1. Ketuk tombol <strong>Bagikan (Share)</strong> di bilah bawah Safari.</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <PlusSquare size={15} className="text-[#1d64ec] shrink-0" />
                    <span>2. Pilih <strong>Tambah ke Layar Utama (Add to Home Screen)</strong>, lalu ketuk <strong>Tambah</strong>.</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5 text-xs bg-slate-50 border border-slate-200 rounded-2xl p-4">
                  <p className="font-bold text-slate-900">Cara Install di Komputer / Android (Chrome &amp; Edge):</p>
                  <p className="text-slate-600 leading-relaxed">
                    1. Klik ikon <strong>Install / Layar dengan Panah</strong> di ujung kanan address bar browser, atau buka menu titik tiga (<span className="font-mono">⋮</span>) di pojok kanan atas.
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    2. Pilih <strong>Install Aplikasi / Pasang Desa Cimanggu I</strong> (atau <em>Simpan dan bagikan → Install halaman sebagai aplikasi</em>).
                  </p>
                  <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 font-medium">
                    Catatan: Pastikan membuka alamat melalui <strong>HTTPS</strong> (domain production) atau <strong>localhost</strong> agar tombol install otomatis muncul.
                  </p>
                </div>
              )}

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={triggerSplashPreview}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-[#092042] hover:bg-[#103260] text-[#fbe49d] border border-[#d4a23f]/40 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Sparkles size={14} />
                  <span>Preview Animasi Splash</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowGuideModal(false)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-[#1d64ec] hover:bg-blue-700 text-white font-bold text-xs transition-all cursor-pointer"
                >
                  Mengerti
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </PwaInstallContext.Provider>
  );
}

export function InstallAppButton({
  variant = "desktop-header",
  className = "",
}: {
  variant?: "desktop-header" | "mobile-header" | "landing" | "landing-desktop" | "landing-mobile" | "landing-mobile-top";
  className?: string;
}) {
  const { isStandalone, triggerInstall } = usePwaInstall();

  // Jika sudah dibuka sebagai aplikasi standalone, sembunyikan tombol install
  if (isStandalone) return null;

  if (variant === "landing-desktop") {
    return (
      <button
        type="button"
        onClick={() => void triggerInstall()}
        title="Install Aplikasi Desa Cimanggu I"
        className={`px-4 py-1.5 rounded-full bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/50 text-emerald-300 hover:text-white text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-[0_0_12px_rgba(16,185,129,0.2)] cursor-pointer shrink-0 ${className}`}
      >
        <Download size={13} />
        <span>Install App</span>
      </button>
    );
  }

  if (variant === "landing-mobile-top") {
    return (
      <button
        type="button"
        onClick={() => void triggerInstall()}
        title="Install Aplikasi"
        className={`px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-[11px] uppercase tracking-wider flex items-center gap-1 shadow-md active:scale-95 transition-all cursor-pointer shrink-0 ${className}`}
      >
        <Download size={13} />
        <span>Install</span>
      </button>
    );
  }

  if (variant === "mobile-header") {
    return (
      <button
        type="button"
        onClick={() => void triggerInstall()}
        title="Install Aplikasi ke HP / Desktop"
        className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#1d64ec]/10 text-[#1d64ec] hover:bg-[#1d64ec]/20 font-bold text-[11px] active:scale-95 transition-all cursor-pointer ${className}`}
      >
        <Download size={14} />
        <span>Install</span>
      </button>
    );
  }

  if (variant === "landing") {
    return (
      <button
        type="button"
        onClick={() => void triggerInstall()}
        title="Install Aplikasi Desa Cimanggu I"
        className={`px-4 py-2 rounded-full bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/40 text-emerald-200 hover:text-white font-extrabold text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 backdrop-blur-md cursor-pointer ${className}`}
      >
        <Download size={14} />
        <span>Install App</span>
      </button>
    );
  }

  if (variant === "landing-mobile") {
    return (
      <button
        type="button"
        onClick={() => void triggerInstall()}
        className={`w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${className}`}
      >
        <Download size={15} />
        <span>Install Aplikasi (HP / Desktop)</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => void triggerInstall()}
      title="Install Aplikasi sebagai Software / App Standalone"
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1d64ec]/10 hover:bg-[#1d64ec] text-[#1d64ec] hover:text-white border border-[#1d64ec]/25 font-bold text-xs transition-all cursor-pointer shrink-0 ${className}`}
    >
      <Download size={14} />
      <span className="hidden lg:inline">Install Aplikasi</span>
    </button>
  );
}

