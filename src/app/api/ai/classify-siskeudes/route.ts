import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { GoogleGenAI } from "@google/genai";
import { authOptions } from "@/lib/auth";
import { getAiIntegration } from "@/actions/ai";
import {
  INITIAL_KODE_KEGIATAN_LIST,
  INITIAL_REKENING_APBDES_LIST,
} from "@/lib/kodeRekeningData";
import {
  classifyRkkdToSiskeudes,
  normalizeIndonesianItemTypo,
  type RkkdSourceKey,
} from "@/lib/rkkdStore";

// Precompute compact parameter catalogs once per server module instance
const KEGIATAN_CATALOG_TEXT = INITIAL_KODE_KEGIATAN_LIST.map(
  (k) => `${k.kodeKegiatan}|${k.namaKegiatan}`
).join("\n");

const REKENING_CATALOG_TEXT = INITIAL_REKENING_APBDES_LIST.filter(
  (r) =>
    (r.kategoriAkun === "5. BELANJA" || r.kategoriAkun === "6. PEMBIAYAAN") &&
    r.level >= 4
)
  .map((r) => `${r.kode}|${r.uraian}`)
  .join("\n");

const KEG_MAP = new Map(
  INITIAL_KODE_KEGIATAN_LIST.map((k) => [k.kodeKegiatan, k])
);
const REK_MAP = new Map(
  INITIAL_REKENING_APBDES_LIST.flatMap((r) => [
    [r.kode, r],
    [r.kode.replace(/\.$/, ""), r],
  ])
);

const VALID_SOURCES = new Set<string>(["ADD", "DDS", "PBH", "PBK", "PBP", "PAD"]);

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const rawText = String(body?.text || "").trim();
    const rawSource = String(body?.sumberDana || "DDS").toUpperCase();
    const sumberDana = (VALID_SOURCES.has(rawSource) ? rawSource : "DDS") as
      | RkkdSourceKey
      | "PAD";

    if (rawText.length < 2) {
      return NextResponse.json(
        { error: "Uraian item terlalu pendek" },
        { status: 400 }
      );
    }

    const localTypo = normalizeIndonesianItemTypo(rawText);
    const localCls = classifyRkkdToSiskeudes(localTypo.corrected, sumberDana);

    const aiConfig = await getAiIntegration();
    if (!aiConfig?.isConnected || !aiConfig?.apiKey) {
      return NextResponse.json({
        success: true,
        source: "local-smart",
        geminiAvailable: false,
        correctedText: localTypo.corrected,
        wasTypoFixed: localTypo.changed,
        alasan:
          "Klasifikasi otomatis lokal (API Key Gemini belum aktif di Master Admin).",
        classification: localCls,
      });
    }

    const modelName =
      (typeof aiConfig.selectedModel === "string" && aiConfig.selectedModel) ||
      (typeof aiConfig.model === "string" && aiConfig.model) ||
      "gemini-flash-latest";

    const prompt = `Anda adalah asisten ahli SiskeuDes Kabupaten Bogor TA 2026 (Permendagri 20/2018).
Tugas Anda:
1. Perbaiki typo/ejaan penulisan uraian item belanja/kegiatan desa dalam bahasa Indonesia agar rapi dan baku (tetap pertahankan singkatan resmi seperti TPT, DPT, PJU, BPD, BLT, RT/RW, PKK, LPM, ATK, BUMDes, KPM, PMT, RTLH, KDMP, dan huruf besar/kapital jika input awalnya huruf kapital).
2. Pilih SATU \`kodeKegiatan\` paling tepat dari DAFTAR KEGIATAN RESMI di bawah.
3. Pilih SATU \`kodeRekeningBelanja\` paling tepat dari DAFTAR REKENING BELANJA 5.x/6.x di bawah.

Input Item: "${rawText}"
Sumber Dana: ${sumberDana}

DAFTAR KEGIATAN RESMI (kode|uraian):
${KEGIATAN_CATALOG_TEXT}

DAFTAR REKENING BELANJA RESMI (kode|uraian):
${REKENING_CATALOG_TEXT}

Kembalikan HANYA JSON valid tanpa markdown dengan struktur:
{
  "correctedText": "...",
  "wasTypoFixed": true/false,
  "kodeKegiatan": "XX.XX.XX",
  "kodeRekeningBelanja": "X.X.X.XX.",
  "alasan": "Penjelasan singkat 1 kalimat"
}`;

    try {
      const ai = new GoogleGenAI({ apiKey: aiConfig.apiKey });
      const response = await ai.models.generateContent({
        model: modelName,
        contents: prompt,
        config: {
          temperature: 0.1,
          responseMimeType: "application/json",
        },
      });

      const rawResp = (response.text || "{}")
        .replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();
      const parsed = JSON.parse(rawResp);

      const aiText =
        typeof parsed.correctedText === "string" && parsed.correctedText.trim()
          ? parsed.correctedText.trim()
          : localTypo.corrected;
      const aiTypoFixed =
        typeof parsed.wasTypoFixed === "boolean"
          ? parsed.wasTypoFixed || aiText.toLowerCase() !== rawText.toLowerCase()
          : aiText.toLowerCase() !== rawText.toLowerCase();

      // Validate Gemini choices strictly against official master parameters
      const matchedKeg = KEG_MAP.get(String(parsed.kodeKegiatan || "").trim());
      const rawRek = String(parsed.kodeRekeningBelanja || "").trim();
      const matchedRek =
        REK_MAP.get(rawRek) || REK_MAP.get(rawRek.endsWith(".") ? rawRek : `${rawRek}.`);

      // Fallback to local classification using Gemini's corrected text if any code wasn't found
      const refinedLocal = classifyRkkdToSiskeudes(aiText, sumberDana);

      const finalClassification = {
        ...refinedLocal,
        bidangNo: matchedKeg ? matchedKeg.kodeBidang : refinedLocal.bidangNo,
        bidangName: matchedKeg ? matchedKeg.namaBidang : refinedLocal.bidangName,
        subBidangCode: matchedKeg
          ? matchedKeg.kodeSubBidang
          : refinedLocal.subBidangCode,
        subBidangName: matchedKeg
          ? matchedKeg.namaSubBidang
          : refinedLocal.subBidangName,
        kodeKegiatan: matchedKeg
          ? matchedKeg.kodeKegiatan
          : refinedLocal.kodeKegiatan,
        namaKegiatanSiskeudes: matchedKeg
          ? matchedKeg.namaKegiatan
          : refinedLocal.namaKegiatanSiskeudes,
        kodeRekeningBelanja: matchedRek
          ? matchedRek.kode
          : refinedLocal.kodeRekeningBelanja,
        uraianRekeningBelanja: matchedRek
          ? matchedRek.uraian
          : refinedLocal.uraianRekeningBelanja,
      };

      return NextResponse.json({
        success: true,
        source: "gemini",
        geminiAvailable: true,
        correctedText: aiText,
        wasTypoFixed: aiTypoFixed,
        alasan:
          typeof parsed.alasan === "string" && parsed.alasan.trim()
            ? parsed.alasan.trim()
            : "Diklasifikasikan oleh AI Gemini sesuai parameter SiskeuDes Kab. Bogor 2026.",
        classification: finalClassification,
      });
    } catch (aiErr: any) {
      console.warn(
        "[classify-siskeudes] Gemini fallback to local-smart:",
        aiErr?.message || aiErr
      );
      return NextResponse.json({
        success: true,
        source: "local-smart",
        geminiAvailable: true,
        correctedText: localTypo.corrected,
        wasTypoFixed: localTypo.changed,
        alasan:
          "Gemini sedang sibuk — klasifikasi & koreksi typo dijalankan otomatis secara lokal.",
        classification: localCls,
      });
    }
  } catch (error: any) {
    console.error("[classify-siskeudes] Error:", error);
    return NextResponse.json(
      { error: error?.message || "Gagal memproses klasifikasi SiskeuDes" },
      { status: 500 }
    );
  }
}

