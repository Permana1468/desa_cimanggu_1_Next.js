import {
  getRkkdPagus,
  getRkkdBelanjaStore,
  type RkkdPaguData,
  type RkkdBelanjaStoreData,
  type RkkdSourceKey,
} from "./rkkdStore";

export interface PerencanaanAnnualArchive {
  id: string;
  tahun: string;
  status: "FINAL" | "DRAFT";
  archivedAt: string;
  catatan: string;
  namaDesa: string;
  pagu: RkkdPaguData;
  belanjaBySource: RkkdBelanjaStoreData;
  rawSections: Record<string, string | null>;
  summary: {
    totalPendapatan: number;
    totalBelanja: number;
    surplusDefisit: number;
    totalKegiatan: number;
    perSumber: Record<RkkdSourceKey, number>;
  };
}

const ARCHIVE_STORAGE_KEY = "perencanaan_annual_archives_v1";

const RAW_SECTION_KEYS = [
  "rkkd_pagu_store_v1",
  "rkkd_belanja_store_v1",
  "rkkd_items_add_v1",
  "rkkd_items_dd_v1",
  "rkkd_items_bhprd_v1",
  "rkkd_items_bhprd_v2",
  "rkkd_items_bankeu_v1",
  "rkkd_items_banprov_v1",
  "rkp_desa_extra_items_v1",
  "rkp_desa_overrides_v1",
  "rkp_desa_header_v1",
  "rkp_umum_overrides_v1",
  "rkp_umum_meta_v1",
  "apbdes_pendapatan_list_v1",
  "apbdes_belanja_list_v1",
  "apbdes_pembiayaan_list_v1",
  "apbdes_kop_header_v1",
  "cyberplan_ahsp_list_v2",
  "cyberplan_progress_projects_v1",
  "ssh_sk_meta_config",
  "musrenbang_undangan_list_v1",
  "musrenbang_kadus_proposals_v1",
];

export function computeLiveWorkspaceSummary() {
  const pagu = getRkkdPagus();
  const belanjaBySource = getRkkdBelanjaStore();

  const perSumber: Record<RkkdSourceKey, number> = {
    ADD: (belanjaBySource.ADD || []).reduce((s, i) => s + (Number(i.anggaran) || 0), 0),
    DDS: (belanjaBySource.DDS || []).reduce((s, i) => s + (Number(i.anggaran) || 0), 0),
    PBH: (belanjaBySource.PBH || []).reduce((s, i) => s + (Number(i.anggaran) || 0), 0),
    PBK: (belanjaBySource.PBK || []).reduce((s, i) => s + (Number(i.anggaran) || 0), 0),
    PBP: (belanjaBySource.PBP || []).reduce((s, i) => s + (Number(i.anggaran) || 0), 0),
  };

  let totalPendapatan =
    (Number(pagu.ADD) || 0) +
    (Number(pagu.DDS) || 0) +
    (Number(pagu.PBH) || 0) +
    (Number(pagu.PBK) || 0) +
    (Number(pagu.PBP) || 0);

  let totalBelanja = Object.values(perSumber).reduce((a, b) => a + b, 0);
  let namaDesa = "Desa Cimanggu I";

  if (typeof window !== "undefined") {
    try {
      const savedPen = localStorage.getItem("apbdes_pendapatan_list_v1");
      if (savedPen) {
        const parsed = JSON.parse(savedPen);
        if (Array.isArray(parsed) && parsed.length > 0) {
          totalPendapatan = parsed.reduce((s: number, p: any) => s + (Number(p.paguAnggaran) || 0), 0);
        }
      }
      const savedBel = localStorage.getItem("apbdes_belanja_list_v1");
      if (savedBel) {
        const parsed = JSON.parse(savedBel);
        if (Array.isArray(parsed) && parsed.length > 0) {
          totalBelanja = parsed.reduce((s: number, b: any) => s + (Number(b.anggaran) || 0), 0);
        }
      }
      const savedKop = localStorage.getItem("apbdes_kop_header_v1");
      if (savedKop) {
        const parsedKop = JSON.parse(savedKop);
        if (parsedKop?.namaDesa) namaDesa = parsedKop.namaDesa;
      }
    } catch {}
  }

  const totalKegiatan = (["ADD", "DDS", "PBH", "PBK", "PBP"] as RkkdSourceKey[]).reduce(
    (sum, k) => sum + (belanjaBySource[k]?.length || 0),
    0
  );

  return {
    pagu,
    belanjaBySource,
    namaDesa,
    summary: {
      totalPendapatan,
      totalBelanja,
      surplusDefisit: totalPendapatan - totalBelanja,
      totalKegiatan,
      perSumber,
    },
  };
}

export function getAnnualArchives(): PerencanaanAnnualArchive[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(ARCHIVE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistAnnualArchives(list: PerencanaanAnnualArchive[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(ARCHIVE_STORAGE_KEY, JSON.stringify(list));
  } catch {}
}

export function saveAnnualArchive(params: {
  tahun: string;
  status: "FINAL" | "DRAFT";
  catatan: string;
}): PerencanaanAnnualArchive[] {
  const { pagu, belanjaBySource, namaDesa, summary } = computeLiveWorkspaceSummary();
  const rawSections: Record<string, string | null> = {};
  if (typeof window !== "undefined") {
    for (const key of RAW_SECTION_KEYS) {
      try {
        rawSections[key] = localStorage.getItem(key);
      } catch {
        rawSections[key] = null;
      }
    }
  }

  const entry: PerencanaanAnnualArchive = {
    id: `arch-${params.tahun}-${Date.now()}`,
    tahun: params.tahun,
    status: params.status,
    archivedAt: new Date().toISOString(),
    catatan: params.catatan.trim() || `Arsip Rancangan RKP, RKKD & APBDes Tahun Anggaran ${params.tahun}`,
    namaDesa,
    pagu,
    belanjaBySource,
    rawSections,
    summary,
  };

  const existing = getAnnualArchives();
  const updated = [entry, ...existing];
  persistAnnualArchives(updated);
  return updated;
}

export function deleteAnnualArchive(id: string): PerencanaanAnnualArchive[] {
  const updated = getAnnualArchives().filter((a) => a.id !== id);
  persistAnnualArchives(updated);
  return updated;
}

export function restoreAnnualArchiveToWorkspace(archive: PerencanaanAnnualArchive): void {
  if (typeof window === "undefined") return;
  for (const key of RAW_SECTION_KEYS) {
    const val = archive.rawSections?.[key];
    try {
      if (val !== null && val !== undefined) {
        localStorage.setItem(key, val);
      } else {
        localStorage.removeItem(key);
      }
    } catch {}
  }
  window.dispatchEvent(new Event("rkkd_pagu_updated"));
  window.dispatchEvent(new Event("perencanaan-cloud-synced"));
  window.dispatchEvent(new Event("storage"));
}

