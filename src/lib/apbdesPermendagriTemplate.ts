import { getSavedKodeKegiatanList, type KodeKegiatanItem } from "./kodeRekeningData";
import { formatKodeKegiatanForApbdes } from "./rkkdStore";

export interface ApbdesJenisNode {
  jenisCode: string; // "5.1" | "5.2" | "5.3" | "5.4"
  ak1: string; // "5"
  ak2: string; // "1" | "2" | "3" | "4"
  jenisName: string;
  anggaran: number;
  sumberDanaTokens: string[];
  sumberDanaText: string;
  itemIds: string[];
  customItemIds: string[];
}

export interface ApbdesKegiatanNode {
  kodeKegiatan: string; // e.g. "1.1.01", "5.3.00"
  partA: string; // "1"
  partB: string; // "1"
  partC: string; // "01"
  namaKegiatan: string;
  anggaran: number;
  sumberDanaTokens: string[];
  sumberDanaText: string;
  jenisList: ApbdesJenisNode[];
}

export interface ApbdesSubBidangNode {
  subBidangCode: string; // e.g. "1.1"
  partA: string; // "1"
  partB: string; // "1"
  namaSubBidang: string;
  anggaran: number;
  kegiatanList: ApbdesKegiatanNode[];
}

export interface ApbdesBidangNode {
  bidangCode: string; // "1" .. "5"
  namaBidang: string;
  anggaran: number;
  subBidangs: ApbdesSubBidangNode[];
}

export interface BelanjaConsolidationInput {
  id: string;
  bidangCode: string;
  bidangName: string;
  subBidangCode: string;
  subBidangName: string;
  kodeRekeningKegiatan: string;
  jenisBelanjaKode: string;
  jenisBelanjaName: string;
  uraianSubKegiatan: string;
  anggaran: number;
  sumberDana: string;
}

export const JENIS_BELANJA_LABELS: Record<string, string> = {
  "5.1": "Belanja Pegawai",
  "5.2": "Belanja Barang dan Jasa",
  "5.3": "Belanja Modal",
  "5.4": "Belanja Tidak Terduga",
};

const BIDANG_TITLES_OFFICIAL: Record<string, string> = {
  "1": "Penyelenggaraan Pemerintahan Desa",
  "2": "Pelaksanaan Pembangunan Desa",
  "3": "Pembinaan Kemasyarakatan Desa",
  "4": "Pemberdayaan Masyarakat Desa",
  "5": "Penanggulangan Bencana, Keadaan Darurat dan Mendesak Desa",
};

/** Normalizes source code tokens into canonical order (`ADD, DD, PBH, PBK, PBP, PAD, ...`). */
export function normalizeSumberTokenForPerdes(tok: string): string {
  const upper = tok.trim().toUpperCase();
  if (upper === "DDS") return "DD";
  return upper;
}

const SUMBER_PRIORITY: Record<string, number> = {
  ADD: 1,
  DD: 2,
  DDS: 2,
  PBH: 3,
  PBK: 4,
  PBP: 5,
  PAD: 6,
  SWD: 7,
  DLL: 8,
};

export function sortAndFormatSumberTokens(tokens: Iterable<string>, forPerdesPdf = false): string[] {
  const set = new Set<string>();
  for (const t of tokens) {
    const clean = forPerdesPdf ? normalizeSumberTokenForPerdes(t) : t.trim().toUpperCase();
    if (clean) set.add(clean);
  }
  return Array.from(set).sort((a, b) => (SUMBER_PRIORITY[a] || 99) - (SUMBER_PRIORITY[b] || 99) || a.localeCompare(b));
}

export function normalizeApbdesJenisCode(code: string): string {
  const clean = (code || "").replace(/\.+$/, "").trim();
  if (clean.startsWith("5.1")) return "5.1";
  if (clean.startsWith("5.2")) return "5.2";
  if (clean.startsWith("5.3")) return "5.3";
  if (clean.startsWith("5.4")) return "5.4";
  return "5.2";
}

export function normalizeApbdesSubBidangCode(code: string, fallbackBidang = "1"): string {
  const norm = formatKodeKegiatanForApbdes(code);
  const parts = norm.split(".").filter(Boolean);
  if (parts.length >= 2) return `${parts[0]}.${parts[1]}`;
  if (parts.length === 1) return `${parts[0]}.1`;
  return `${fallbackBidang}.1`;
}

export function normalizeApbdesKegiatanCode(code: string, fallbackSub = "1.1"): string {
  const norm = formatKodeKegiatanForApbdes(code);
  const parts = norm.split(".").filter(Boolean);
  if (parts.length >= 3) return `${parts[0]}.${parts[1]}.${parts[2]}`;
  return `${fallbackSub}.01`;
}

function parseAllowedJenisCodes(raw?: string): string[] {
  const s = raw || "";
  const found: string[] = [];
  if (s.includes("5.1")) found.push("5.1");
  if (s.includes("5.2")) found.push("5.2");
  if (s.includes("5.3")) found.push("5.3");
  if (s.includes("5.4")) found.push("5.4");
  return found.length > 0 ? found : ["5.2"];
}

function stripSubPrefix(name: string): string {
  return (name || "").replace(/^Sub\s+Bidang\s+/i, "").trim();
}

/**
 * Builds the full Permendagri 20/2018 APBDes Belanja tree (Bidang 1..5 -> Sub-Bidang ->
 * Kegiatan -> Jenis Belanja 5.1..5.4), merging live RKKD & custom Belanja allocations per
 * `(kodeKegiatan, jenisBelanjaKode)` and accumulating multi-source badges cleanly.
 */
export function buildPermendagriApbdesTree(
  belanjaItems: BelanjaConsolidationInput[],
  options: { usePdfSourceNames?: boolean } = {}
): ApbdesBidangNode[] {
  const { usePdfSourceNames = false } = options;
  const masterList: KodeKegiatanItem[] = getSavedKodeKegiatanList();

  type KegMeta = {
    kodeKegiatan: string;
    subBidangCode: string;
    bidangCode: string;
    namaBidang: string;
    namaSubBidang: string;
    namaKegiatan: string;
    defaultJenis: string[];
  };

  const masterKegMap = new Map<string, KegMeta>();
  const masterSubMap = new Map<string, { subCode: string; bidangCode: string; namaSubBidang: string }>();

  for (const item of masterList) {
    const bCode = String(parseInt(item.kodeBidang || "1", 10) || 1);
    const sbCode = normalizeApbdesSubBidangCode(item.kodeSubBidang, bCode);
    const kegCode = normalizeApbdesKegiatanCode(item.kodeKegiatan, sbCode);
    const cleanSubName = stripSubPrefix(item.namaSubBidang);

    if (!masterSubMap.has(sbCode)) {
      masterSubMap.set(sbCode, {
        subCode: sbCode,
        bidangCode: bCode,
        namaSubBidang: cleanSubName,
      });
    }

    if (!masterKegMap.has(kegCode)) {
      masterKegMap.set(kegCode, {
        kodeKegiatan: kegCode,
        subBidangCode: sbCode,
        bidangCode: bCode,
        namaBidang: BIDANG_TITLES_OFFICIAL[bCode] || item.namaBidang,
        namaSubBidang: cleanSubName,
        namaKegiatan: item.namaKegiatan,
        defaultJenis: parseAllowedJenisCodes(item.jenisBelanja),
      });
    }
  }

  // Group all funded items by (normalizedKegCode, jenisCode)
  const fundedMap = new Map<
    string,
    {
      anggaran: number;
      tokens: Set<string>;
      itemIds: string[];
      customItemIds: string[];
      sample: BelanjaConsolidationInput;
    }
  >();

  for (const item of belanjaItems) {
    const bCode = String(parseInt(item.bidangCode || "1", 10) || 1);
    const sbCode = normalizeApbdesSubBidangCode(item.subBidangCode || item.kodeRekeningKegiatan, bCode);
    const kegCode = normalizeApbdesKegiatanCode(item.kodeRekeningKegiatan, sbCode);
    const jenisCode = normalizeApbdesJenisCode(item.jenisBelanjaKode);

    if (!masterSubMap.has(sbCode)) {
      masterSubMap.set(sbCode, {
        subCode: sbCode,
        bidangCode: bCode,
        namaSubBidang: stripSubPrefix(item.subBidangName) || `Sub Bidang ${sbCode}`,
      });
    }

    if (!masterKegMap.has(kegCode)) {
      masterKegMap.set(kegCode, {
        kodeKegiatan: kegCode,
        subBidangCode: sbCode,
        bidangCode: bCode,
        namaBidang: BIDANG_TITLES_OFFICIAL[bCode] || item.bidangName,
        namaSubBidang: stripSubPrefix(item.subBidangName) || masterSubMap.get(sbCode)?.namaSubBidang || "",
        namaKegiatan: item.uraianSubKegiatan || `Kegiatan ${kegCode}`,
        defaultJenis: [jenisCode],
      });
    } else {
      const existing = masterKegMap.get(kegCode)!;
      if (!existing.defaultJenis.includes(jenisCode)) {
        existing.defaultJenis.push(jenisCode);
      }
    }

    const key = `${kegCode}::${jenisCode}`;
    const entry = fundedMap.get(key) || {
      anggaran: 0,
      tokens: new Set<string>(),
      itemIds: [],
      customItemIds: [],
      sample: item,
    };
    entry.anggaran += Math.round(Number(item.anggaran) || 0);
    for (const tok of (item.sumberDana || "").split(",")) {
      const cleanTok = tok.trim();
      if (cleanTok) entry.tokens.add(cleanTok);
    }
    entry.itemIds.push(item.id);
    if (!item.id.startsWith("bel-rkkd-")) {
      entry.customItemIds.push(item.id);
    }
    fundedMap.set(key, entry);
  }

  // Assemble hierarchical 4-level tree
  const bidangCodes = ["1", "2", "3", "4", "5"];
  return bidangCodes.map((bCode) => {
    const subsForBidang = Array.from(masterSubMap.values())
      .filter((s) => s.bidangCode === bCode)
      .sort((a, b) => a.subCode.localeCompare(b.subCode, undefined, { numeric: true }));

    const subBidangs: ApbdesSubBidangNode[] = subsForBidang.map((sub) => {
      const [partA = bCode, partB = "1"] = sub.subCode.split(".");
      const kegsForSub = Array.from(masterKegMap.values())
        .filter((k) => k.subBidangCode === sub.subCode)
        .sort((a, b) => a.kodeKegiatan.localeCompare(b.kodeKegiatan, undefined, { numeric: true }));

      const kegiatanList: ApbdesKegiatanNode[] = kegsForSub.map((keg) => {
        const kParts = keg.kodeKegiatan.split(".");
        const sortedJenisCodes = [...keg.defaultJenis].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
        const kegSources = new Set<string>();

        const jenisList: ApbdesJenisNode[] = sortedJenisCodes.map((jCode) => {
          const agg = fundedMap.get(`${keg.kodeKegiatan}::${jCode}`);
          const [ak1 = "5", ak2 = "2"] = jCode.split(".");
          const tokens = agg ? sortAndFormatSumberTokens(agg.tokens, usePdfSourceNames) : [];
          tokens.forEach((t) => kegSources.add(t));
          return {
            jenisCode: jCode,
            ak1,
            ak2,
            jenisName: JENIS_BELANJA_LABELS[jCode] || "Belanja Barang dan Jasa",
            anggaran: agg ? agg.anggaran : 0,
            sumberDanaTokens: tokens,
            sumberDanaText: tokens.join(", "),
            itemIds: agg ? agg.itemIds : [],
            customItemIds: agg ? agg.customItemIds : [],
          };
        });

        const kegAnggaran = jenisList.reduce((sum, j) => sum + j.anggaran, 0);
        const kegSourceList = sortAndFormatSumberTokens(kegSources, usePdfSourceNames);

        return {
          kodeKegiatan: keg.kodeKegiatan,
          partA: kParts[0] || partA,
          partB: kParts[1] || partB,
          partC: kParts[2] || "01",
          namaKegiatan: keg.namaKegiatan,
          anggaran: kegAnggaran,
          sumberDanaTokens: kegSourceList,
          sumberDanaText: kegSourceList.join(", "),
          jenisList,
        };
      });

      const subAnggaran = kegiatanList.reduce((sum, k) => sum + k.anggaran, 0);
      return {
        subBidangCode: sub.subCode,
        partA,
        partB,
        namaSubBidang: sub.namaSubBidang,
        anggaran: subAnggaran,
        kegiatanList,
      };
    });

    const bidangAnggaran = subBidangs.reduce((sum, s) => sum + s.anggaran, 0);
    return {
      bidangCode: bCode,
      namaBidang: BIDANG_TITLES_OFFICIAL[bCode] || `Bidang ${bCode}`,
      anggaran: bidangAnggaran,
      subBidangs,
    };
  });
}

