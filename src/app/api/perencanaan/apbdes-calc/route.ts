import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { executeCppApbdesEngine } from "@/lib/apbdesEngine";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: any = null;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Payload JSON tidak valid" }, { status: 400 });
  }

  try {
    const result = await executeCppApbdesEngine({
      pendapatan: Array.isArray(body?.pendapatan) ? body.pendapatan : [],
      belanja: Array.isArray(body?.belanja) ? body.belanja : [],
      penerimaanPembiayaan: Number(body?.penerimaanPembiayaan) || 0,
      pengeluaranPembiayaan: Number(body?.pengeluaranPembiayaan) || 0,
    });
    return NextResponse.json({ success: true, result });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || "Calculation error" }, { status: 500 });
  }
}

