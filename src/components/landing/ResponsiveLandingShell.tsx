"use client";

import React, { useEffect, useState } from "react";

/**
 * Memisahkan mounting DOM antara viewport Desktop (>= 768px) dan Mobile (< 768px)
 * sehingga tidak memutar 2 <video autoPlay> bersamaan, tidak memanggil 2x API cuaca,
 * dan mencegah browser HP mendownload/menjalankan animasi & parallax milik Desktop.
 */
export function ResponsiveLandingShell({
  desktop,
  mobile,
}: {
  desktop: React.ReactNode;
  mobile: React.ReactNode;
}) {
  const [viewport, setViewport] = useState<"unknown" | "desktop" | "mobile">("unknown");

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setViewport(mq.matches ? "desktop" : "mobile");
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (viewport === "unknown") {
    return (
      <div className="min-h-screen w-full bg-[#060b17] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-amber-400 border-t-transparent animate-spin" />
      </div>
    );
  }

  return viewport === "desktop" ? <>{desktop}</> : <>{mobile}</>;
}

