import { spawn } from "child_process";
import fs from "fs";
import path from "path";

export interface ApbdesCalcLine {
  sumber: string;
  amount: number;
}

export interface ApbdesCalcInput {
  pendapatan: ApbdesCalcLine[];
  belanja: ApbdesCalcLine[];
  penerimaanPembiayaan: number;
  pengeluaranPembiayaan: number;
}

export interface ApbdesCalcResult {
  totalPendapatan: number;
  totalBelanja: number;
  surplusDefisit: number;
  netPembiayaan: number;
  silpa: number;
  balanceStatus: "BALANCED" | "SURPLUS" | "DEFISIT";
  overBudgetSources: { sumber: string; pagu: number; belanja: number }[];
  integrityHash: string;
  executionMode: "CPP_NATIVE" | "TYPESCRIPT_INTEGER_FALLBACK";
}

function computeDigest(payload: string): string {
  const FNV_OFFSET = BigInt("14695981039346656037");
  const FNV_PRIME = BigInt("1099511628211");
  const MASK_64 = BigInt("0xFFFFFFFFFFFFFFFF");
  let h1 = FNV_OFFSET;
  let h2 = FNV_OFFSET ^ BigInt("0x9e3779b97f4a7c15");
  for (const b of Buffer.from(payload, "utf8")) {
    const c = BigInt(b);
    h1 = ((h1 ^ c) * FNV_PRIME) & MASK_64;
    h2 = ((h2 * FNV_PRIME) ^ (c + BigInt("0x517cc1b727220a95"))) & MASK_64;
  }
  return (
    h1.toString(16).toUpperCase().padStart(16, "0") +
    h2.toString(16).toUpperCase().padStart(16, "0")
  );
}

export function calculateApbdesFallback(input: ApbdesCalcInput): ApbdesCalcResult {
  let totalPendapatan = 0;
  const penBySource: Record<string, number> = {};
  for (const p of input.pendapatan) {
    const amt = Math.max(0, Math.round(p.amount || 0));
    const src = p.sumber || "DLL";
    totalPendapatan += amt;
    penBySource[src] = (penBySource[src] || 0) + amt;
  }

  let totalBelanja = 0;
  const belBySource: Record<string, number> = {};
  for (const b of input.belanja) {
    const amt = Math.max(0, Math.round(b.amount || 0));
    const src = b.sumber || "DLL";
    totalBelanja += amt;
    belBySource[src] = (belBySource[src] || 0) + amt;
  }

  const surplusDefisit = totalPendapatan - totalBelanja;
  const netPembiayaan =
    Math.max(0, Math.round(input.penerimaanPembiayaan || 0)) -
    Math.max(0, Math.round(input.pengeluaranPembiayaan || 0));
  const silpa = surplusDefisit + netPembiayaan;
  const balanceStatus = silpa === 0 ? "BALANCED" : silpa > 0 ? "SURPLUS" : "DEFISIT";

  const overBudgetSources: { sumber: string; pagu: number; belanja: number }[] = [];
  for (const [sumber, belanja] of Object.entries(belBySource)) {
    if (sumber.includes(",")) continue;
    const pagu = penBySource[sumber] || 0;
    if (pagu > 0 && belanja > pagu) {
      overBudgetSources.push({ sumber, pagu, belanja });
    }
  }

  const integrityHash = computeDigest(
    `${totalPendapatan}|${totalBelanja}|${netPembiayaan}|${silpa}`
  );

  return {
    totalPendapatan,
    totalBelanja,
    surplusDefisit,
    netPembiayaan,
    silpa,
    balanceStatus,
    overBudgetSources,
    integrityHash,
    executionMode: "TYPESCRIPT_INTEGER_FALLBACK",
  };
}

export async function executeCppApbdesEngine(
  input: ApbdesCalcInput
): Promise<ApbdesCalcResult> {
  const binPath = path.join(process.cwd(), "services", "cpp_geo", "bin", "apbdes_engine");
  if (!fs.existsSync(binPath)) {
    return calculateApbdesFallback(input);
  }

  return new Promise((resolve) => {
    try {
      const sanitizeSumber = (s: string) =>
        String(s || "")
          .replace(/["\\{}\[\]]/g, "")
          .trim();

      const payload = JSON.stringify({
        pendapatan: input.pendapatan
          .filter((p) => !String(p.sumber || "").includes(","))
          .map((p) => ({
            sumber: sanitizeSumber(p.sumber),
            amount: Math.max(0, Math.round(p.amount || 0)),
          })),
        belanja: input.belanja
          .filter((b) => !String(b.sumber || "").includes(","))
          .map((b) => ({
            sumber: sanitizeSumber(b.sumber),
            amount: Math.max(0, Math.round(b.amount || 0)),
          })),
        penerimaanPembiayaan: Math.max(0, Math.round(input.penerimaanPembiayaan || 0)),
        pengeluaranPembiayaan: Math.max(0, Math.round(input.pengeluaranPembiayaan || 0)),
      });

      const proc = spawn(binPath, [], { timeout: 2500 });
      proc.stdin.on("error", () => {});
      proc.stdin.write(payload);
      proc.stdin.end();
      let stdout = "";
      proc.stdout.on("data", (d) => {
        stdout += d.toString();
      });
      proc.on("close", (code) => {
        if (code === 0 && stdout.trim()) {
          try {
            const parsed = JSON.parse(stdout.trim());
            resolve({ ...parsed, executionMode: "CPP_NATIVE" });
            return;
          } catch {}
        }
        resolve(calculateApbdesFallback(input));
      });
      proc.on("error", () => resolve(calculateApbdesFallback(input)));
    } catch {
      resolve(calculateApbdesFallback(input));
    }
  });
}

