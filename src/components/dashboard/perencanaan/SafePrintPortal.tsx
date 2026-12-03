"use client";

import React, { useState, useEffect } from "react";
import { createPortal, flushSync } from "react-dom";

interface SafePrintPortalProps {
  children: React.ReactNode;
  portalId?: string;
  enablePageFrame?: boolean;
  lazyOnPrintOnly?: boolean;
}

export function SafePrintPortal({
  children,
  portalId = "siskeudes-print-mount-root",
  enablePageFrame = false,
  lazyOnPrintOnly = false,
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

    // Reset lazy print DOM ketika keluar dari mode preview agar tidak meninggalkan ribuan node tersembunyi
    if (lazyOnPrintOnly) {
      setReadyToRender(false);
    }

    // Tunda render DOM cetak F4 tersembunyi agar UI layar utama tampil instan tanpa lag,
    // namun langsung aktif secara sinkron (flushSync) saat user menekan Print / Ctrl+P.
    const handleBeforePrint = () => {
      flushSync(() => {
        setReadyToRender(true);
      });
    };
    const handleAfterPrint = () => {
      if (lazyOnPrintOnly) {
        setReadyToRender(false);
      }
    };
    window.addEventListener("beforeprint", handleBeforePrint);
    window.addEventListener("afterprint", handleAfterPrint);

    let idleHandle: number | null = null;
    let timerHandle: ReturnType<typeof setTimeout> | null = null;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (!lazyOnPrintOnly) {
      if (typeof win.requestIdleCallback === "function") {
        idleHandle = win.requestIdleCallback(() => setReadyToRender(true), { timeout: 250 });
      } else {
        timerHandle = setTimeout(() => setReadyToRender(true), 80);
      }
    }

    return () => {
      window.removeEventListener("beforeprint", handleBeforePrint);
      window.removeEventListener("afterprint", handleAfterPrint);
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
  }, [portalId, lazyOnPrintOnly]);

  if (!container || !readyToRender) return null;

  const content = enablePageFrame ? (
    <table
      className="print-margin-frame"
      style={{ width: "100%", borderCollapse: "collapse", border: "none", tableLayout: "auto" }}
    >
      <thead className="print-margin-spacer">
        <tr className="print-margin-spacer-row">
          <td
            className="print-margin-spacer-cell"
            style={{ height: "9mm", border: "none", padding: 0, margin: 0 }}
          />
        </tr>
      </thead>
      <tbody>
        <tr className="print-margin-body-row">
          <td
            className="print-margin-body-cell"
            style={{ border: "none", padding: "0 10mm", verticalAlign: "top" }}
          >
            {children}
          </td>
        </tr>
      </tbody>
      <tfoot className="print-margin-spacer">
        <tr className="print-margin-spacer-row">
          <td
            className="print-margin-spacer-cell"
            style={{ height: "9mm", border: "none", padding: 0, margin: 0 }}
          />
        </tr>
      </tfoot>
    </table>
  ) : (
    children
  );

  return createPortal(content, container);
}
