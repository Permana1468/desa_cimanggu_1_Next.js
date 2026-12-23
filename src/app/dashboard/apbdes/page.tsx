"use client";

import React, { Suspense } from "react";
import { useSession } from "next-auth/react";
import { ApbdesTotalTab } from "@/components/dashboard/perencanaan/ApbdesTotalTab";

export default function ApbdesPage() {
  const { data: session } = useSession();
  const role = (session?.user as any)?.role;

  return (
    <Suspense fallback={<div className="flex h-[50vh] items-center justify-center font-bold text-slate-500">Memuat Laporan APBDes...</div>}>
      <div className="space-y-6 animate-in fade-in duration-500 pb-20">
        <ApbdesTotalTab previewOnly={role === "SEKDES"} />
      </div>
    </Suspense>
  );
}
