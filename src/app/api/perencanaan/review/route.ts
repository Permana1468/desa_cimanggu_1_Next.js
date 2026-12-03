import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { resolveEffectiveRole } from "@/lib/roleResolver";
import {
  makeReviewKey,
  type RkkdReviewMap,
} from "@/lib/perencanaanReviewStore";
import type { RkkdSourceKey } from "@/lib/rkkdStore";

const VALID_SOURCES = new Set<RkkdSourceKey>(["ADD", "DDS", "PBH", "PBK", "PBP"]);
const SEKDES_REVIEW_ROLES = new Set([
  "SEKDES",
  "KADES",
  "ADMIN_DESA",
  "ADMIN_MASTER",
  "MASTER_ADMIN",
]);
const PERENCANAAN_RESOLVE_ROLES = new Set([
  "KAUR",
  "KAUR_PERENCANAAN",
  "OPERATOR_DESA",
  "SEKDES",
  "KADES",
  "ADMIN_DESA",
  "ADMIN_MASTER",
  "MASTER_ADMIN",
]);

function getReviewRecordId(tenantId?: string | null) {
  const safeTenant = (tenantId || "default").replace(/[^a-zA-Z0-9_-]/g, "_");
  return `perencanaan_review_${safeTenant}`;
}

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const tenantId = (session.user as any).tenantId || "default";
    const recordId = getReviewRecordId(tenantId);
    const row = await prisma.systemSetting.findUnique({ where: { id: recordId } });
    const reviews =
      (row?.settings as any)?.reviews && typeof (row?.settings as any).reviews === "object"
        ? ((row?.settings as any).reviews as RkkdReviewMap)
        : {};

    return NextResponse.json({
      reviews,
      updatedAt: row?.updatedAt?.toISOString() || null,
    });
  } catch (error: any) {
    console.error("[PERENCANAAN_REVIEW_GET]", error);
    return NextResponse.json(
      { error: error?.message || "Gagal mengambil data verifikasi RKKD" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const role = resolveEffectiveRole(session.user as any);

  try {
    const body = await req.json();
    const sourceKey = String(body?.sourceKey || "").toUpperCase() as RkkdSourceKey;
    const itemId = String(body?.itemId || "").trim();
    const itemTitle = String(body?.itemTitle || "").trim();
    const action = String(body?.action || "").toLowerCase();
    const note = String(body?.note || "").trim();

    if (!VALID_SOURCES.has(sourceKey) || !itemId) {
      return NextResponse.json({ error: "Data item RKKD tidak valid" }, { status: 400 });
    }

    if (action === "resolve") {
      if (!PERENCANAAN_RESOLVE_ROLES.has(role)) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
    } else if (action === "verify" || action === "correct" || action === "clear") {
      if (!SEKDES_REVIEW_ROLES.has(role)) {
        return NextResponse.json(
          { error: "Hanya Sekretaris Desa / Pimpinan yang dapat memverifikasi atau memberi catatan koreksi" },
          { status: 403 }
        );
      }
      if (action === "correct" && !note) {
        return NextResponse.json(
          { error: "Catatan koreksi wajib diisi agar Perencanaan mengetahui bagian yang perlu diperbaiki" },
          { status: 400 }
        );
      }
    } else {
      return NextResponse.json({ error: "Aksi review tidak dikenali" }, { status: 400 });
    }

    const tenantId = (session.user as any).tenantId || "default";
    const recordId = getReviewRecordId(tenantId);
    const key = makeReviewKey(sourceKey, itemId);
    const nowIso = new Date().toISOString();
    const actorName = session.user.name || (session.user as any).fullName || "Sekretaris Desa";

    const txResult = await prisma.$transaction(async (tx) => {
      const existingRow = await tx.systemSetting.findUnique({ where: { id: recordId } });
      const currentReviews: RkkdReviewMap = {
        ...(((existingRow?.settings as any)?.reviews as RkkdReviewMap) || {}),
      };

      if (action === "clear") {
        delete currentReviews[key];
      } else if (action === "resolve") {
        const existing = currentReviews[key];
        if (existing) {
          currentReviews[key] = {
            ...existing,
            resolvedByPerencanaan: true,
            resolvedAt: nowIso,
          };
        }
      } else {
        currentReviews[key] = {
          itemId,
          sourceKey,
          itemTitle: itemTitle || currentReviews[key]?.itemTitle || "Kegiatan RKKD",
          status: action === "verify" ? "TERVERIFIKASI" : "PERLU_KOREKSI",
          note: action === "correct" ? note : "",
          reviewerName: actorName,
          reviewedAt: nowIso,
          resolvedByPerencanaan: false,
          resolvedAt: null,
        };
      }

      const saved = await tx.systemSetting.upsert({
        where: { id: recordId },
        create: {
          id: recordId,
          settings: {
            tenantId,
            updatedBy: actorName,
            reviews: currentReviews,
          } as any,
        },
        update: {
          settings: {
            tenantId,
            updatedBy: actorName,
            reviews: currentReviews,
          } as any,
        },
      });
      return { saved, reviews: currentReviews };
    });

    return NextResponse.json({
      success: true,
      reviews: txResult.reviews,
      updatedAt: txResult.saved.updatedAt.toISOString(),
    });
  } catch (error: any) {
    console.error("[PERENCANAAN_REVIEW_POST]", error);
    return NextResponse.json(
      { error: error?.message || "Gagal menyimpan catatan koreksi Sekdes" },
      { status: 500 }
    );
  }
}

