"use client";

import { useSession, signOut } from "next-auth/react";
import { useEffect, useState, useRef, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ShieldAlert, LogOut, CheckCircle2 } from "lucide-react";

// Total inactivity allowed before auto-logout: 15 minutes (in milliseconds)
const INACTIVITY_TIMEOUT = 15 * 60 * 1000;
// Countdown warning starts 60 seconds before auto-logout
const WARNING_THRESHOLD = 60 * 1000;
export const SESSION_LAST_ACTIVE_KEY = "desa_session_last_active";

function readStoredActivity(): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = localStorage.getItem(SESSION_LAST_ACTIVE_KEY);
    if (!raw) return 0;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export default function SessionTimeoutHandler() {
  const { status } = useSession();
  const pathname = usePathname();
  const router = useRouter();

  const [showWarningModal, setShowWarningModal] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(60);
  const lastActivityRef = useRef<number>(0);
  const isLoggingOutRef = useRef<boolean>(false);

  // Check if current route is a protected/guarded route
  const isGuardedRoute =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/kelembagaan") ||
    pathname.startsWith("/master-admin") ||
    pathname.startsWith("/resident") ||
    pathname.startsWith("/gis-dashboard") ||
    pathname.startsWith("/sensus-app/admin") ||
    pathname.startsWith("/sensus-app/surveyor");

  const performAutoLogout = useCallback(async () => {
    if (isLoggingOutRef.current) return;
    isLoggingOutRef.current = true;
    try {
      localStorage.removeItem(SESSION_LAST_ACTIVE_KEY);
    } catch {}
    await signOut({ callbackUrl: "/login?reason=inactive" });
  }, []);

  // Broadcast activity to local storage for multi-tab sync
  const recordActivity = useCallback(() => {
    if (isLoggingOutRef.current) return;
    const now = Date.now();
    lastActivityRef.current = now;
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(SESSION_LAST_ACTIVE_KEY, String(now));
      } catch {}
    }
    setShowWarningModal(false);
  }, []);

  // Multi-tab sync listener
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === SESSION_LAST_ACTIVE_KEY) {
        if (e.newValue === null && status === "authenticated" && isGuardedRoute) {
          void performAutoLogout();
          return;
        }
        if (e.newValue) {
          const remoteTime = Number(e.newValue);
          if (!isNaN(remoteTime) && remoteTime > lastActivityRef.current) {
            lastActivityRef.current = remoteTime;
            setShowWarningModal(false);
          }
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [status, isGuardedRoute, performAutoLogout]);

  // Redirect immediately if NextAuth session becomes unauthenticated on guarded route
  useEffect(() => {
    if (status === "unauthenticated" && isGuardedRoute && !isLoggingOutRef.current) {
      isLoggingOutRef.current = true;
      try {
        localStorage.removeItem(SESSION_LAST_ACTIVE_KEY);
      } catch {}
      router.replace("/login?reason=inactive");
    }
  }, [status, isGuardedRoute, router]);

  // Inactivity detection & countdown timer loop
  useEffect(() => {
    if (status !== "authenticated" || !isGuardedRoute) {
      setShowWarningModal(false);
      return;
    }

    isLoggingOutRef.current = false;

    // Check existing stored timestamp FIRST before initializing,
    // so closed/suspended tabs returning after >= 15 mins are logged out immediately.
    const storedBeforeMount = readStoredActivity();
    if (storedBeforeMount > 0 && Date.now() - storedBeforeMount >= INACTIVITY_TIMEOUT) {
      void performAutoLogout();
      return;
    }

    if (storedBeforeMount > 0) {
      lastActivityRef.current = storedBeforeMount;
    } else {
      recordActivity();
    }

    // User interaction events that reset the activity timer
    const events = ["pointerdown", "mousemove", "keydown", "click", "scroll", "touchstart", "wheel"];
    const handleUserInteraction = () => {
      const now = Date.now();
      if (now - lastActivityRef.current > 2000) {
        recordActivity();
      }
    };

    events.forEach((event) => {
      window.addEventListener(event, handleUserInteraction, { passive: true });
    });

    const evaluateInactivity = () => {
      let latestTime = Math.max(lastActivityRef.current, readStoredActivity());
      if (latestTime > lastActivityRef.current) {
        lastActivityRef.current = latestTime;
      }
      if (latestTime === 0) {
        latestTime = Date.now();
        lastActivityRef.current = latestTime;
      }

      const elapsed = Date.now() - latestTime;
      const timeLeft = INACTIVITY_TIMEOUT - elapsed;

      if (timeLeft <= 0) {
        void performAutoLogout();
        return true;
      }

      if (timeLeft <= WARNING_THRESHOLD) {
        const secs = Math.ceil(timeLeft / 1000);
        setSecondsRemaining(Math.max(1, secs));
        setShowWarningModal(true);
      } else {
        setShowWarningModal(false);
      }
      return false;
    };

    // Check timer every 1 second
    const interval = setInterval(() => {
      if (evaluateInactivity()) {
        clearInterval(interval);
      }
    }, 1000);

    // Immediate check on laptop wake or mobile/desktop tab switch back
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        evaluateInactivity();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("focus", handleVisibilityChange);

    return () => {
      events.forEach((event) => {
        window.removeEventListener(event, handleUserInteraction);
      });
      clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("focus", handleVisibilityChange);
    };
  }, [status, isGuardedRoute, recordActivity, performAutoLogout]);

  if (!showWarningModal || status !== "authenticated" || !isGuardedRoute) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] p-7 sm:p-8 shadow-2xl border border-rose-100 text-center space-y-5 animate-in zoom-in-95 duration-200">
        <div className="w-16 h-16 rounded-3xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto shadow-inner border border-rose-100 relative">
          <ShieldAlert size={32} className="animate-pulse" />
        </div>

        <div>
          <h3 className="text-xl font-black text-slate-900 tracking-tight">Sesi Akan Segera Berakhir</h3>
          <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
            Tidak ada aktivitas terdeteksi selama 14 menit terakhir. Demi keamanan data desa, sistem akan mengeluarkan Anda secara otomatis dalam:
          </p>
        </div>

        <div className="py-3 bg-slate-50 rounded-2xl border border-slate-100">
          <span className="text-4xl font-black font-mono text-rose-600 tabular-nums">
            {secondsRemaining}
          </span>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mt-0.5">
            Detik Lagi
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => void performAutoLogout()}
            className="flex-1 py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            <LogOut size={15} />
            <span>Keluar Sekarang</span>
          </button>
          <button
            type="button"
            onClick={recordActivity}
            className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
          >
            <CheckCircle2 size={15} />
            <span>Lanjutkan Bekerja</span>
          </button>
        </div>
      </div>
    </div>
  );
}
