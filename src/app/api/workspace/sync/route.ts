import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { resolveEffectiveRole } from "@/lib/roleResolver";
import { isWorkspaceModuleKey } from "@/lib/moduleCloudSync";

function getModuleRecordId(tenantId?: string | null) {
  const safeTenant = (tenantId || "default").replace(/[^a-zA-Z0-9_-]/g, "_");
  return `desa_module_workspace_${safeTenant}`;
}

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const tenantId = (session.user as any).tenantId || "default";
    const recordId = getModuleRecordId(tenantId);
    const row = await prisma.systemSetting.findUnique({ where: { id: recordId } });
    const rawData =
      (row?.settings as any)?.data && typeof (row?.settings as any).data === "object"
        ? ((row?.settings as any).data as Record<string, string>)
        : {};

    const data: Record<string, string> = {};
    for (const [k, v] of Object.entries(rawData)) {
      if (isWorkspaceModuleKey(k) && typeof v === "string") {
        data[k] = v;
      }
    }

    return NextResponse.json({
      exists: Boolean(row && Object.keys(data).length > 0),
      updatedAt: row?.updatedAt?.toISOString() || null,
      data,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || "Database error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const role = resolveEffectiveRole(session.user as any);
  if (role === "WARGA") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const incoming =
      body?.data && typeof body.data === "object" ? (body.data as Record<string, unknown>) : null;
    if (!incoming) {
      return NextResponse.json({ error: "Payload tidak valid" }, { status: 400 });
    }

    const sanitized: Record<string, string> = {};
    for (const [k, v] of Object.entries(incoming)) {
      if (isWorkspaceModuleKey(k) && typeof v === "string") {
        sanitized[k] = v;
      }
    }

    const tenantId = (session.user as any).tenantId || "default";
    const recordId = getModuleRecordId(tenantId);
    const existing = await prisma.systemSetting.findUnique({ where: { id: recordId } });
    const existingData =
      (existing?.settings as any)?.data && typeof (existing?.settings as any).data === "object"
        ? ((existing?.settings as any).data as Record<string, string>)
        : {};

    const merged = { ...existingData, ...sanitized };
    const saved = await prisma.systemSetting.upsert({
      where: { id: recordId },
      create: {
        id: recordId,
        settings: { tenantId, data: merged } as any,
      },
      update: {
        settings: { tenantId, data: merged } as any,
      },
    });

    return NextResponse.json({
      success: true,
      updatedAt: saved.updatedAt.toISOString(),
      count: Object.keys(merged).length,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || "Database error" }, { status: 500 });
  }
}

