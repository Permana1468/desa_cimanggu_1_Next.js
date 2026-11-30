"use client";

import React, { useState, useEffect } from "react";
import { createPortal, flushSync } from "react-dom";

interface SafePrintPortalProps {
  children: React.ReactNode;
  portalId?: string;
}

export function SafePrintPortal({
  children,
  portalId = "siskeudes-print-mount-root"
}: SafePrintPortalProps) {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  const [readyToRender, setReadyToRender] = useState(false);

  useEffect(() => {
    let el = document.getElementById(portalId);
    if (!el) {
      el = document.createElement("div");
      el.id = portalId;
      el.className = "siskeudes-print-portal-mount";
      document.body.appendChild(el);
    } else {
      el.className = "siskeudes-print-portal-mount";
    }
    setContainer(el);

    // Tunda render DOM cetak F4 tersembunyi agar UI layar utama tampil instan tanpa lag,
    // namun langsung aktif secara sinkron (flushSync) saat user menekan Print / Ctrl+P.
    const handleBeforePrint = () => {
      flushSync(() => {
        setReadyToRender(true);
      });
    };
    window.addEventListener("beforeprint", handleBeforePrint);

    let idleHandle: number | null = null;
    let timerHandle: ReturnType<typeof setTimeout> | null = null;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      idleHandle = win.requestIdleCallback(() => setReadyToRender(true), { timeout: 250 });
    } else {
      timerHandle = setTimeout(() => setReadyToRender(true), 80);
    }

    return () => {
      window.removeEventListener("beforeprint", handleBeforePrint);
      if (idleHandle !== null && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleHandle);
      }
      if (timerHandle !== null) {
        clearTimeout(timerHandle);
      }
      if (el && el.childElementCount === 0) {
        el.remove();
      }
    };
  }, [portalId]);

  if (!container || !readyToRender) return null;

  return createPortal(children, container);
}
