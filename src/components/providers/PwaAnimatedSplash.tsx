"use client";

import React, { useEffect, useState, useRef } from "react";

const SPLASH_SESSION_KEY = "desa_cimanggu_pwa_splash_seen_v2";

interface PwaAnimatedSplashProps {
  forceShow?: boolean;
  onFinish?: () => void;
}

const FLOATING_PARTICLES = [
  { top: "14%", left: "56%", size: 4, color: "gold", delay: "0s", dur: "5.2s" },
  { top: "22%", left: "22%", size: 3, color: "cyan", delay: "1.1s", dur: "6.4s" },
  { top: "36%", left: "88%", size: 4.5, color: "cyan", delay: "0.6s", dur: "5.8s" },
  { top: "42%", left: "14%", size: 3, color: "gold", delay: "1.8s", dur: "6.1s" },
  { top: "55%", left: "82%", size: 2.5, color: "gold", delay: "2.3s", dur: "5.5s" },
  { top: "68%", left: "17%", size: 3.5, color: "gold", delay: "0.4s", dur: "6.8s" },
  { top: "77%", left: "25%", size: 3, color: "cyan", delay: "1.5s", dur: "5.4s" },
  { top: "82%", left: "78%", size: 3.5, color: "cyan", delay: "0.9s", dur: "6.2s" },
  { top: "18%", left: "72%", size: 2.5, color: "cyan", delay: "2.0s", dur: "4.9s" },
  { top: "29%", left: "36%", size: 2.5, color: "gold", delay: "1.3s", dur: "5.7s" },
  { top: "62%", left: "70%", size: 3, color: "gold", delay: "0.2s", dur: "6.0s" },
  { top: "48%", left: "91%", size: 2.5, color: "cyan", delay: "2.6s", dur: "5.3s" },
  { top: "87%", left: "42%", size: 2.5, color: "gold", delay: "1.7s", dur: "6.5s" },
  { top: "11%", left: "30%", size: 3, color: "cyan", delay: "0.8s", dur: "5.9s" },
];

function getStatusMessage(progress: number): string {
  if (progress < 32) return "Menyiapkan Antarmuka Smart Village...";
  if (progress < 66) return "Menghubungkan Layanan & Data Desa...";
  if (progress < 94) return "Menyelaraskan Sistem Digital...";
  return "Siap Melayani Masyarakat";
}

export function PwaAnimatedSplash({ forceShow = false, onFinish }: PwaAnimatedSplashProps) {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);
  const doneRef = useRef(false);
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const urlParams = new URLSearchParams(window.location.search);
    const queryPreview = urlParams.get("pwa-splash") === "1";
    const isCapacitorNative = Boolean(
      (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } })
        .Capacitor?.isNativePlatform?.()
    );
    const isStandalone =
      isCapacitorNative ||
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((window.navigator as unknown as { standalone?: boolean }).standalone);

    const alreadySeen = sessionStorage.getItem(SPLASH_SESSION_KEY) === "1";
    const shouldDisplay = forceShow || queryPreview || !alreadySeen || (isStandalone && !alreadySeen);

    if (!shouldDisplay) return;

    doneRef.current = false;
    setExiting(false);
    setProgress(4);
    setVisible(true);
    sessionStorage.setItem(SPLASH_SESSION_KEY, "1");

    const startTime = performance.now();
    const totalDuration = 2300; // ~2.3 detik: mewah & hidup namun tetap responsif

    const finishSplash = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      setProgress(100);
      setTimeout(() => {
        setExiting(true);
        setTimeout(() => {
          setVisible(false);
          setExiting(false);
          onFinishRef.current?.();
        }, 420);
      }, 200);
    };

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / totalDuration);
      // Smooth energy charge curve: fast start, poised mid-sync, crisp surge to 100%
      const eased =
        t < 0.72
          ? (t / 0.72) * 0.8
          : 0.8 + ((t - 0.72) / 0.28) * 0.2;
      const pct = Math.min(100, Math.max(4, Math.round(eased * 100)));
      setProgress(pct);

      if (t < 1 && !doneRef.current) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        finishSplash();
      }
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [forceShow]);

  if (!visible) return null;

  const handleSkip = () => {
    if (doneRef.current) return;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    doneRef.current = true;
    setProgress(100);
    setExiting(true);
    setTimeout(() => {
      setVisible(false);
      setExiting(false);
      onFinishRef.current?.();
    }, 320);
  };

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Memuat Aplikasi Desa Cimanggu I"
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-between overflow-hidden select-none transition-all duration-500 ease-out ${
        exiting ? "opacity-0 scale-[1.03] pointer-events-none" : "opacity-100 scale-100"
      }`}
      style={{
        background:
          "radial-gradient(ellipse 85% 65% at 50% 34%, #103260 0%, #092042 46%, #051226 82%, #030b18 100%)",
      }}
    >
      <style>{`
        @keyframes pwaSplashFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes pwaSplashSpinSlow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pwaSplashSpinReverse {
          0% { transform: rotate(360deg); }
          100% { transform: rotate(0deg); }
        }
        @keyframes pwaSplashBreathe {
          0%, 100% { opacity: 0.48; transform: scale(1); }
          50% { opacity: 0.88; transform: scale(1.1); }
        }
        @keyframes pwaSplashLensPulse {
          0%, 100% { opacity: 0.45; transform: translate(-50%, -50%) scaleX(0.9); }
          50% { opacity: 0.98; transform: translate(-50%, -50%) scaleX(1.12); }
        }
        @keyframes pwaSplashLogoGlow {
          0%, 100% { filter: drop-shadow(0 0 18px rgba(243,207,114,0.38)) drop-shadow(0 12px 22px rgba(0,0,0,0.62)); }
          50% { filter: drop-shadow(0 0 32px rgba(243,207,114,0.68)) drop-shadow(0 0 16px rgba(56,189,248,0.42)) drop-shadow(0 14px 26px rgba(0,0,0,0.7)); }
        }
        @keyframes pwaSplashContourFlow {
          0% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: -120; }
        }
        @keyframes pwaSplashBatikPulse {
          0%, 100% { opacity: 0.28; }
          50% { opacity: 0.56; }
        }
        @keyframes pwaSplashParticleFloat {
          0% { transform: translateY(0px) scale(0.8); opacity: 0.15; }
          50% { transform: translateY(-18px) scale(1.3); opacity: 0.95; }
          100% { transform: translateY(0px) scale(0.8); opacity: 0.15; }
        }
        @keyframes pwaSplashSparkPulse {
          0%, 100% { transform: translate(50%, -50%) scale(0.92); opacity: 0.92; }
          50% { transform: translate(50%, -50%) scale(1.32); opacity: 1; }
        }
        @keyframes pwaSplashEntry {
          0% { opacity: 0; transform: translateY(18px) scale(0.94); }
          100% { opacity: 1; transform: translateY(0px) scale(1); }
        }
        @keyframes pwaSplashShimmerSweep {
          0% { transform: translateX(-140%) skewX(-24deg); opacity: 0; }
          30% { opacity: 0.55; }
          70% { opacity: 0.55; }
          100% { transform: translateX(240%) skewX(-24deg); opacity: 0; }
        }
        .pwaSplash-float {
          animation: pwaSplashFloat 4.2s ease-in-out infinite;
        }
        .pwaSplash-spin-slow {
          animation: pwaSplashSpinSlow 26s linear infinite;
        }
        .pwaSplash-spin-reverse {
          animation: pwaSplashSpinReverse 34s linear infinite;
        }
        .pwaSplash-breathe {
          animation: pwaSplashBreathe 4.4s ease-in-out infinite;
        }
        .pwaSplash-lens {
          animation: pwaSplashLensPulse 3.1s ease-in-out infinite;
        }
        .pwaSplash-logo-glow {
          animation: pwaSplashLogoGlow 3.6s ease-in-out infinite;
        }
        .pwaSplash-gold-text {
          background: linear-gradient(
            180deg,
            #fff7d1 0%,
            #f3cf72 34%,
            #d4a23f 64%,
            #fbe49d 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          filter: drop-shadow(0 4px 14px rgba(212, 162, 63, 0.3));
        }
        .pwaSplash-contour {
          stroke-dasharray: 12 6;
          animation: pwaSplashContourFlow 16s linear infinite;
        }
        .pwaSplash-batik {
          animation: pwaSplashBatikPulse 4.8s ease-in-out infinite;
        }
        .pwaSplash-entry {
          animation: pwaSplashEntry 0.72s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .pwaSplash-spark {
          animation: pwaSplashSparkPulse 1.05s ease-in-out infinite;
        }
        .pwaSplash-shimmer-bar {
          animation: pwaSplashShimmerSweep 2.4s ease-in-out infinite;
        }
      `}</style>

      {/* LAPISAN AURA CAHAYA BELAKANG (BREATHING GLOW) */}
      <div
        className="pointer-events-none absolute top-[18%] left-1/2 -translate-x-1/2 w-[380px] h-[380px] sm:w-[480px] sm:h-[480px] rounded-full blur-[95px] pwaSplash-breathe"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(212,162,63,0.16) 46%, transparent 72%)",
        }}
      />

      {/* AURA CYAN LEMBUT DI POJOK KANAN ATAS MENYINARI BATIK KAWUNG */}
      <div
        className="pointer-events-none absolute -top-10 -right-10 w-64 h-64 sm:w-80 sm:h-80 rounded-full blur-[70px] pwaSplash-breathe"
        style={{
          background:
            "radial-gradient(circle, rgba(103,232,249,0.34) 0%, rgba(14,165,233,0.14) 55%, transparent 78%)",
        }}
      />

      {/* ORNAMEN BATIK KAWUNG & KONTUR TOPOGRAFI POJOK KANAN ATAS (HIDUP) */}
      <svg
        className="pointer-events-none absolute top-0 right-0 w-[270px] h-[270px] sm:w-[360px] sm:h-[360px] pwaSplash-batik"
        viewBox="0 0 320 320"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="pwaBatikFade" cx="84%" cy="18%" r="82%">
            <stop offset="0%" stopColor="#a5f3fc" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#38bdf8" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>
          <pattern id="pwaKawungPattern" width="54" height="54" patternUnits="userSpaceOnUse">
            <path
              d="M27 3 C33 13 33 21 27 27 C21 21 21 13 27 3 Z M27 51 C33 41 33 33 27 27 C21 33 21 41 27 51 Z M3 27 C13 21 21 21 27 27 C21 33 13 33 3 27 Z M51 27 C41 21 33 21 27 27 C33 33 41 33 51 27 Z"
              stroke="url(#pwaBatikFade)"
              strokeWidth="1.25"
              fill="none"
            />
            <circle cx="27" cy="27" r="2.6" fill="url(#pwaBatikFade)" />
            <circle cx="27" cy="14" r="1.2" fill="url(#pwaBatikFade)" />
            <circle cx="27" cy="40" r="1.2" fill="url(#pwaBatikFade)" />
            <circle cx="14" cy="27" r="1.2" fill="url(#pwaBatikFade)" />
            <circle cx="40" cy="27" r="1.2" fill="url(#pwaBatikFade)" />
          </pattern>
        </defs>
        <rect x="82" y="0" width="238" height="225" fill="url(#pwaKawungPattern)" />
        {/* Garis Kontur Topografi Mengalir */}
        <path
          d="M88 0 C108 55 150 68 172 110 C196 158 250 165 320 205"
          stroke="url(#pwaBatikFade)"
          strokeWidth="1.15"
          className="pwaSplash-contour"
        />
        <path
          d="M118 0 C138 46 176 56 196 95 C216 140 264 148 320 180"
          stroke="url(#pwaBatikFade)"
          strokeWidth="0.95"
          className="pwaSplash-contour"
        />
        <path
          d="M148 0 C166 38 202 46 220 82 C238 118 278 128 320 154"
          stroke="url(#pwaBatikFade)"
          strokeWidth="0.85"
          className="pwaSplash-contour"
        />
      </svg>

      {/* GARIS KONTUR TOPOGRAFI POJOK KIRI BAWAH (HIDUP) */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 w-[260px] h-[220px] sm:w-[340px] sm:h-[260px] opacity-35"
        viewBox="0 0 320 260"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="pwaContourBottomFade" cx="10%" cy="90%" r="90%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#d4a23f" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M0 40 C58 55 64 115 118 135 C172 155 186 218 248 260"
          stroke="url(#pwaContourBottomFade)"
          strokeWidth="1.2"
          className="pwaSplash-contour"
        />
        <path
          d="M0 78 C46 92 52 142 98 160 C146 178 158 228 206 260"
          stroke="url(#pwaContourBottomFade)"
          strokeWidth="1"
          className="pwaSplash-contour"
        />
        <path
          d="M0 116 C38 126 42 168 80 184 C118 200 132 238 168 260"
          stroke="url(#pwaContourBottomFade)"
          strokeWidth="0.9"
          className="pwaSplash-contour"
        />
      </svg>

      {/* PARTIKEL DEBU BINTANG EMAS & CYAN YANG MELAYANG HIDUP */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {FLOATING_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="absolute rounded-full"
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              background:
                p.color === "gold"
                  ? "radial-gradient(circle, #fff6cc 0%, #e5b84f 65%, transparent 100%)"
                  : "radial-gradient(circle, #e0f9ff 0%, #38bdf8 65%, transparent 100%)",
              boxShadow:
                p.color === "gold"
                  ? "0 0 10px rgba(243,207,114,0.9)"
                  : "0 0 10px rgba(56,189,248,0.9)",
              animation: `pwaSplashParticleFloat ${p.dur} ease-in-out ${p.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* BAR ATAS (TOMBOL LEWATI HALUS) */}
      <div className="relative z-10 w-full flex justify-end px-5 pt-[max(1rem,env(safe-area-inset-top))]">
        <button
          type="button"
          onClick={handleSkip}
          className="px-3.5 py-1 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-[10px] font-bold tracking-wider uppercase text-sky-200/80 hover:text-white transition-all cursor-pointer backdrop-blur-sm"
        >
          Lewati
        </button>
      </div>

      {/* KONTEN TENGAH: EMBLEM HIDUP + TIPOGRAFI EMAS */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center pwaSplash-entry">
        {/* EMBLEM PUSAT: SAYAP GARUDA MENJULANG BEBAS + CINCIN ORBITAL + LENS FLARE + PITA EMAS */}
        <div className="relative w-52 h-52 sm:w-60 sm:h-60 flex items-center justify-center mb-4 pwaSplash-float">
          {/* Horizontal Cyan Lens Flare menyapu di tengah medali */}
          <div
            className="pointer-events-none absolute left-1/2 top-[58%] w-[310px] sm:w-[380px] h-[3px] pwaSplash-lens"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.4) 22%, rgba(224,249,255,0.98) 50%, rgba(56,189,248,0.4) 78%, transparent 100%)",
              boxShadow: "0 0 26px 5px rgba(56,189,248,0.48)",
            }}
          />

          {/* Glow Emas & Royal Blue di belakang emblem */}
          <div
            className="pointer-events-none absolute top-[18%] inset-x-4 bottom-2 rounded-full blur-2xl opacity-70"
            style={{
              background:
                "radial-gradient(circle, rgba(243,207,114,0.48) 0%, rgba(37,99,235,0.3) 54%, transparent 76%)",
            }}
          />

          {/* Cincin Orbital Emas & Cyan Berputar Perlahan (mengelilingi lingkaran bawah emblem) */}
          <svg
            className="pointer-events-none absolute top-[14%] left-1/2 -translate-x-1/2 w-[184px] h-[184px] sm:w-[214px] sm:h-[214px] pwaSplash-spin-slow"
            viewBox="0 0 220 220"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="pwaGoldRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff4c4" />
                <stop offset="40%" stopColor="#e2b44c" />
                <stop offset="75%" stopColor="#8d6218" />
                <stop offset="100%" stopColor="#fbe398" />
              </linearGradient>
            </defs>
            <circle
              cx="110"
              cy="110"
              r="98"
              stroke="url(#pwaGoldRingGrad)"
              strokeWidth="1.6"
              strokeDasharray="52 16 12 16"
              opacity="0.78"
            />
            <circle cx="110" cy="12" r="3.2" fill="#fff6cc" />
            <circle cx="208" cy="110" r="2.4" fill="#67e8f9" />
          </svg>

          <svg
            className="pointer-events-none absolute top-[18%] left-1/2 -translate-x-1/2 w-[166px] h-[166px] sm:w-[194px] sm:h-[194px] pwaSplash-spin-reverse"
            viewBox="0 0 200 200"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="100"
              cy="100"
              r="86"
              stroke="#38bdf8"
              strokeWidth="1.1"
              strokeDasharray="18 28"
              opacity="0.52"
            />
          </svg>

          {/* Logo Resmi Desa Cimanggu I (Transparan & Bebas Menjulang Persis Referensi) */}
          <img
            src="/images/logo-512.png"
            alt="Logo Resmi Desa Cimanggu I"
            className="relative z-10 w-44 h-44 sm:w-52 sm:h-52 object-contain pwaSplash-logo-glow"
          />

          {/* Pita Emas Bawah Medali (SVG) */}
          <svg
            className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 z-20 w-40 sm:w-48 h-10 drop-shadow-[0_6px_12px_rgba(0,0,0,0.72)]"
            viewBox="0 0 180 42"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="pwaRibbonGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#946518" />
                <stop offset="22%" stopColor="#fae295" />
                <stop offset="50%" stopColor="#d9a43d" />
                <stop offset="78%" stopColor="#fff4c4" />
                <stop offset="100%" stopColor="#8a5c14" />
              </linearGradient>
            </defs>
            <path
              d="M12 7 C46 25 134 25 168 7 L157 26 C126 40 54 40 23 26 Z"
              fill="url(#pwaRibbonGold)"
              stroke="#fff4c4"
              strokeWidth="0.9"
            />
          </svg>
        </div>

        {/* JUDUL EMAS METALIK 3D */}
        <div className="space-y-0.5 mt-1">
          <h1
            className="text-3xl sm:text-4xl font-black tracking-[0.14em] uppercase pwaSplash-gold-text leading-tight"
            style={{ fontFamily: "Georgia, Cambria, 'Times New Roman', serif" }}
          >
            DESA
          </h1>
          <h2
            className="text-3xl sm:text-[2.65rem] font-black tracking-[0.09em] uppercase pwaSplash-gold-text leading-tight"
            style={{ fontFamily: "Georgia, Cambria, 'Times New Roman', serif" }}
          >
            CIMANGGU I
          </h2>
        </div>

        {/* DIVIDER SMART VILLAGE */}
        <div className="flex items-center justify-center gap-3 w-full max-w-xs mt-3.5">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#d4a23f]/80 to-[#fbe49d]" />
          <span className="w-2 h-2 rotate-45 bg-[#f6d379] shadow-[0_0_10px_rgba(246,211,121,0.95)]" />
          <span className="text-xs sm:text-sm font-black tracking-[0.22em] text-white uppercase">
            SMART VILLAGE
          </span>
          <span className="w-2 h-2 rotate-45 bg-[#f6d379] shadow-[0_0_10px_rgba(246,211,121,0.95)]" />
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#d4a23f]/80 to-[#fbe49d]" />
        </div>

        {/* SUBJUDUL */}
        <p className="mt-2 text-[11px] sm:text-xs font-bold tracking-[0.18em] text-sky-100/95 uppercase">
          PELAYANAN &amp; INFORMASI DIGITAL
        </p>
        <p className="mt-1.5 text-[11px] sm:text-xs font-medium text-sky-200/75">
          Progressive Web App Resmi • Kabupaten Bogor
        </p>
      </div>

      {/* BAGIAN BAWAH: GLOWING ENERGY LOADING BAR + FOOTER + PWA VERSI 2.0 */}
      <div className="relative z-10 w-full max-w-sm px-6 pb-[max(1.75rem,env(safe-area-inset-bottom))] flex flex-col items-center text-center space-y-3.5">
        {/* STATUS & PERSENTASE */}
        <div className="w-full flex items-center justify-between text-[10px] font-semibold text-sky-200/80 px-1">
          <span>{getStatusMessage(progress)}</span>
          <span className="font-mono font-bold text-[#fbe49d]">{progress}%</span>
        </div>

        {/* GLOWING CYAN-GOLD ENERGY BAR (PERSIS REFERENSI) */}
        <div className="relative w-full h-3 rounded-full p-[2px] bg-gradient-to-r from-[#8f6620] via-[#f6d983] to-[#8f6620] shadow-[0_0_20px_rgba(56,189,248,0.25)]">
          <div className="relative w-full h-full rounded-full bg-[#06152c] overflow-visible">
            {/* Bar Energi Menyala */}
            <div
              className="relative h-full rounded-full transition-[width] duration-100 ease-linear"
              style={{
                width: `${progress}%`,
                background:
                  "linear-gradient(90deg, #1d4ed8 0%, #0ea5e9 52%, #67e8f9 86%, #ecfeff 100%)",
                boxShadow:
                  "0 0 14px rgba(56,189,248,0.88), 0 0 28px rgba(14,165,233,0.48)",
              }}
            >
              {/* Kilauan mengalir di dalam bar */}
              <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
                <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent pwaSplash-shimmer-bar" />
              </div>

              {/* Titik Cahaya (Glowing Spark Tip) di Ujung Progress Bar */}
              <span
                className="pointer-events-none absolute right-0 top-1/2 w-4 h-4 rounded-full pwaSplash-spark"
                style={{
                  background:
                    "radial-gradient(circle, #ffffff 0%, #a5f3fc 42%, rgba(56,189,248,0.48) 75%, transparent 100%)",
                  boxShadow:
                    "0 0 18px 6px rgba(103,232,249,0.92), 0 0 32px 10px rgba(56,189,248,0.48)",
                }}
              />
            </div>
          </div>
        </div>

        {/* TAGLINE & COPYRIGHT */}
        <div className="space-y-0.5 pt-1">
          <p className="text-[11px] font-medium text-sky-100/80">
            Menghubungkan Masyarakat • Melayani dengan Sepenuh Hati
          </p>
          <p className="text-[10px] font-medium text-sky-300/60">
            © Pemerintah Desa Cimanggu I
          </p>
        </div>

        {/* PILL BADGE PWA VERSI 2.0 */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0c2345]/85 border border-[#67e8f9]/35 shadow-[0_4px_20px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]">
          <span className="text-xs font-black tracking-wider bg-gradient-to-r from-white via-sky-300 to-cyan-400 bg-clip-text text-transparent">
            PWA
          </span>
          <span className="text-[11px] font-extrabold tracking-[0.14em] text-slate-200 uppercase">
            VERSI 2.0
          </span>
        </div>
      </div>
    </div>
  );
}
