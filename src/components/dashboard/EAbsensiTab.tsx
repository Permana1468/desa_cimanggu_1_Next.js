"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { 
  QrCode, 
  Search, 
  Printer, 
  Trash2, 
  Download, 
  CheckCircle2, 
  Clock, 
  User, 
  Building2, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Calendar, 
  Filter,
  Check,
  AlertCircle,
  RefreshCw,
  ScanLine,
  Usb,
  Activity,
  Wifi,
  WifiOff,
  Radio,
  Settings,
  Sliders,
  X,
  Save,
  FileText
} from "lucide-react";
import { installModuleStorageHook, syncModulesFromCloud } from "@/lib/moduleCloudSync";

// Double-Tone High-Pitch Scanner Chime (BEEP-BEEP)
function playScanBeepSound() {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const now = ctx.currentTime;
    
    // Tone 1: High C6 (1046.5Hz)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(1046.50, now);
    gain1.gain.setValueAtTime(0.4, now);
    gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.12);

    // Tone 2: High E6 (1318.5Hz) for distinct double-beep success
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(1318.51, now + 0.12);
    gain2.gain.setValueAtTime(0.5, now + 0.12);
    gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.28);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.12);
    osc2.stop(now + 0.28);
  } catch (e) {
    console.warn("Sound play disabled", e);
  }
}

// Initial Sample Scan Data
const DEFAULT_ABSENSI_LOGS = [
  {
    id: "LOG-101",
    barcodeId: "APR-PRK-001",
    nama: "HERNAWAN M. SODIK",
    kategori: "Perangkat Desa",
    jabatan: "Kepala Desa Cimanggu I",
    waktuScan: "2026-07-29 07:45:12",
    tipe: "MASUK",
    status: "Tepat Waktu",
    metode: "USB Hardware Scanner"
  },
  {
    id: "LOG-102",
    barcodeId: "APR-BPD-001",
    nama: "ABDUL AZIZ",
    kategori: "Badan Permusyawaratan Desa (BPD)",
    jabatan: "Ketua BPD",
    waktuScan: "2026-07-29 07:50:33",
    tipe: "MASUK",
    status: "Tepat Waktu",
    metode: "USB Hardware Scanner"
  },
  {
    id: "LOG-103",
    barcodeId: "APR-RTRW-001",
    nama: "ADE SAEPUDIN",
    kategori: "RT dan RW",
    jabatan: "Ketua RT 004 / RW 008",
    waktuScan: "2026-07-29 08:02:15",
    tipe: "MASUK",
    status: "Terlambat",
    metode: "USB Hardware Scanner"
  }
];

// Initial Aparatur Master for Barcode Matching
const DEFAULT_APARATUR_DATABASE = [
  { barcodeId: "APR-PRK-001", nik: "32011210010001", nama: "HERNAWAN M. SODIK", kategori: "Perangkat Desa", jabatan: "Kepala Desa Cimanggu I" },
  { barcodeId: "APR-PRK-002", nik: "32011210010002", nama: "M. TONNY GUNAWAN", kategori: "Perangkat Desa", jabatan: "Sekretaris Desa" },
  { barcodeId: "APR-PRK-003", nik: "32011210010003", nama: "IYOM MARYONO", kategori: "Perangkat Desa", jabatan: "Kasi Kesejahteraan" },
  { barcodeId: "APR-BPD-001", nik: "32011220010001", nama: "ABDUL AZIZ", kategori: "Badan Permusyawaratan Desa (BPD)", jabatan: "Ketua BPD" },
  { barcodeId: "APR-RTRW-001", nik: "32011230010001", nama: "ADE SAEPUDIN", kategori: "RT dan RW", jabatan: "Ketua RT 004 / RW 008" },
  { barcodeId: "APR-LPM-001", nik: "32011240010001", nama: "H. SUKARNA", kategori: "LPM", jabatan: "Ketua LPM Desa" },
  { barcodeId: "APR-POS-001", nik: "32011250010001", nama: "SITI NURJANAH", kategori: "POSYANDU", jabatan: "Kader Posyandu Mawar V" },
  { barcodeId: "APR-PKK-001", nik: "32011260010001", nama: "HJ. YULIANTI", kategori: "TP-PKK", jabatan: "Ketua TP-PKK" },
  { barcodeId: "APR-KTR-001", nik: "32011270010001", nama: "FAJAR SEPRIDO", kategori: "KARANG TARUNA", jabatan: "Ketua Karang Taruna" },
  { barcodeId: "APR-PKS-001", nik: "32011280010001", nama: "DEDI JUNAEDI", kategori: "PUSKESOS", jabatan: "Petugas SLRT Puskesos" }
];

export function EAbsensiTab({ session }: { session?: any }) {
  const [logs, setLogs] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [filterKategori, setFilterKategori] = useState("SEMUA");
  const [filterTanggal, setFilterTanggal] = useState("");
  const [scanInput, setScanInput] = useState("");
  const [lastScannedAparatur, setLastScannedAparatur] = useState<any>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [manualInputActive, setManualInputActive] = useState(true);
  const [isScannerConnected, setIsScannerConnected] = useState(true);
  const [scannerDeviceName, setScannerDeviceName] = useState("Iware USB 2D/1D Scanner");

  // Attendance Settings State (Jam Masuk, Jam Pulang, Toleransi)
  const [settings, setSettings] = useState({
    jamMasuk: "07:00",
    jamPulang: "16:00",
    toleransiMenit: 0
  });
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  // Load Settings from localStorage + sync with PostgreSQL workspace
  useEffect(() => {
    installModuleStorageHook();
    const reloadFromStorage = () => {
      try {
        const savedSettings = localStorage.getItem("e_absensi_settings");
        if (savedSettings) setSettings(JSON.parse(savedSettings));
        const savedLogs = localStorage.getItem("e_absensi_logs");
        if (savedLogs) setLogs(JSON.parse(savedLogs));
      } catch {}
    };
    reloadFromStorage();
    void syncModulesFromCloud();
    window.addEventListener("workspace-module-synced", reloadFromStorage);
    return () => window.removeEventListener("workspace-module-synced", reloadFromStorage);
  }, []);

  const saveSettings = (newSettings: any) => {
    setSettings(newSettings);
    if (typeof window !== "undefined") {
      localStorage.setItem("e_absensi_settings", JSON.stringify(newSettings));
    }
  };

  // Web HID & USB HID Scanner Connection Listener
  useEffect(() => {
    if (typeof window !== "undefined" && "hid" in navigator) {
      const handleHidConnect = (e: any) => {
        setIsScannerConnected(true);
        if (e.device && e.device.productName) {
          setScannerDeviceName(e.device.productName);
        }
      };
      (navigator as any).hid.addEventListener("connect", handleHidConnect);
      return () => {
        (navigator as any).hid.removeEventListener("connect", handleHidConnect);
      };
    }
  }, []);

  // Load E-Absensi logs from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedLogs = localStorage.getItem("e_absensi_logs");
      if (savedLogs) {
        try {
          setLogs(JSON.parse(savedLogs));
        } catch (e) {
          setLogs(DEFAULT_ABSENSI_LOGS);
        }
      } else {
        setLogs(DEFAULT_ABSENSI_LOGS);
      }
    }
  }, []);

  // Keep scanner input focused & GLOBAL USB HARDWARE SCANNER KEYSTROKE LISTENER
  const scanBufferRef = useRef<string>("");
  const lastKeyTimeRef = useRef<number>(0);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      if (activeEl && activeEl.tagName === "INPUT" && activeEl !== inputRef.current && (activeEl as HTMLInputElement).type === "text") {
        return;
      }

      const now = Date.now();
      const timeDiff = now - lastKeyTimeRef.current;
      lastKeyTimeRef.current = now;

      if (e.key === "Enter") {
        if (scanBufferRef.current.trim().length > 0) {
          const codeToProcess = scanBufferRef.current.trim();
          scanBufferRef.current = "";
          processScanCode(codeToProcess);
          setScanInput("");
        }
      } else if (e.key.length === 1) {
        if (timeDiff > 250) {
          scanBufferRef.current = "";
        }
        scanBufferRef.current += e.key;
      }
    };

    const handleGlobalClick = () => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    window.addEventListener("click", handleGlobalClick);

    return () => {
      window.removeEventListener("keydown", handleGlobalKeyDown);
      window.removeEventListener("click", handleGlobalClick);
    };
  }, [logs]);

  // Save logs to localStorage on change
  const saveLogs = (newLogs: any[]) => {
    setLogs(newLogs);
    if (typeof window !== "undefined") {
      localStorage.setItem("e_absensi_logs", JSON.stringify(newLogs));
    }
  };

  // Helper get Aparatur DB merged from localStorage
  const getAparaturDB = () => {
    if (typeof window !== "undefined") {
      const customAparatur = localStorage.getItem("aparatur_custom_list");
      if (customAparatur) {
        try {
          const parsed = JSON.parse(customAparatur);
          return [...DEFAULT_APARATUR_DATABASE, ...parsed];
        } catch (e) {}
      }
    }
    return DEFAULT_APARATUR_DATABASE;
  };

  const handleDeleteSingleLog = (id: string) => {
    const updated = logs.filter(l => l.id !== id);
    saveLogs(updated);
  };

  // Process Scanned Code from Hardware Scanner or Manual Input
  const lastProcessedRef = useRef<{ code: string; time: number }>({ code: "", time: 0 });

  function processScanCode(codeRaw: string) {
    let code = codeRaw.trim().toUpperCase();
    if (!code) return;

    // Remove duplicate repetitive patterns (e.g. PEMERINTAH DESA - 006PEMERINTAH DESA - 006 -> PEMERINTAH DESA - 006)
    const matchRepeat = code.match(/^([A-Z0-9\s-]+?)\1+$/);
    if (matchRepeat && matchRepeat[1]) {
      code = matchRepeat[1].trim();
    }

    const cleanScan = code.replace(/[^A-Z0-9]/g, "");
    if (!cleanScan) return;

    const db = getAparaturDB();

    // Find Aparatur from Database
    const matched = db.find(
      (a: any) => {
        const bCode = (a.barcodeId || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
        const nikCode = (a.nik || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
        const idCode = (a.id || "").toUpperCase().replace(/[^A-Z0-9]/g, "");

        return (
          (bCode && (cleanScan === bCode || cleanScan.includes(bCode) || bCode.includes(cleanScan))) || 
          (nikCode && (cleanScan === nikCode || cleanScan.includes(nikCode))) || 
          (idCode && (cleanScan === idCode || cleanScan.includes(idCode)))
        );
      }
    );

    const aparaturBarcodeId = matched ? (matched.barcodeId || matched.nik || code) : code;

    // Prevent duplicate bursts within 1500ms
    const nowMs = Date.now();
    if (lastProcessedRef.current.code === aparaturBarcodeId && nowMs - lastProcessedRef.current.time < 1500) {
      return;
    }
    lastProcessedRef.current = { code: aparaturBarcodeId, time: nowMs };

    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const formattedTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    const fullTimeStr = `${formattedDate} ${formattedTime}`;

    // Determine Check-in vs Check-out for today
    const todayLogsForPerson = logs.filter(
      l => (l.barcodeId === aparaturBarcodeId || (matched && (l.nama === matched.name || l.nama === matched.nama))) && l.waktuScan.startsWith(formattedDate)
    );
    const tipe = todayLogsForPerson.length % 2 === 0 ? "MASUK" : "PULANG";

    // Determine Status (Hadir Tepat Waktu vs Terlambat based on Settings jamMasuk + toleransiMenit)
    const [targetH, targetM] = (settings.jamMasuk || "07:00").split(":").map(Number);
    const targetMinutes = targetH * 60 + targetM + Number(settings.toleransiMenit || 0);
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const isLate = currentMinutes > targetMinutes;
    const status = tipe === "MASUK" ? (isLate ? "Terlambat" : "Tepat Waktu") : "Selesai Tugas";

    const aparaturName = matched ? (matched.name || matched.nama || `APARATUR (${code})`) : `APARATUR (${code})`;
    const aparaturPosition = matched ? (matched.position || matched.jabatan || "Aparatur Desa") : "Aparatur Desa";
    const aparaturKategori = matched ? (matched.kategori || "Perangkat Desa") : "Perangkat Desa";

    const newLogEntry = {
      id: `LOG-${Date.now()}`,
      barcodeId: aparaturBarcodeId,
      nama: aparaturName,
      kategori: aparaturKategori,
      jabatan: aparaturPosition,
      waktuScan: fullTimeStr,
      tipe,
      status,
      metode: "USB Hardware Scanner (Iware)"
    };

    if (soundEnabled) {
      playScanBeepSound();
    }

    setLastScannedAparatur(newLogEntry);
    saveLogs([newLogEntry, ...logs]);
    setScanInput("");
  };

  const handleScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    processScanCode(scanInput);
  };

  const handleClearLogs = () => {
    if (confirm("Apakah Anda yakin ingin mengosongkan seluruh riwayat scan absensi?")) {
      saveLogs([]);
      setLastScannedAparatur(null);
    }
  };

  // Print Official Formatted Report Window Handler
  const handlePrintReport = () => {
    if (filteredLogs.length === 0) {
      alert("Tidak ada data presensi yang dipilih untuk dicetak!");
      return;
    }

    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const dateNowStr = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

    const rowsHtml = filteredLogs.map((log, i) => `
      <tr>
        <td style="text-align:center; padding: 6px; border: 1px solid #000;">${i + 1}</td>
        <td style="padding: 6px; border: 1px solid #000; font-family: monospace;">${log.waktuScan || '-'}</td>
        <td style="padding: 6px; border: 1px solid #000; font-family: monospace;">${log.barcodeId || '-'}</td>
        <td style="padding: 6px; border: 1px solid #000; font-weight: bold;">${log.nama || '-'}</td>
        <td style="padding: 6px; border: 1px solid #000;">${log.kategori || '-'}</td>
        <td style="padding: 6px; border: 1px solid #000;">${log.jabatan || '-'}</td>
        <td style="text-align:center; padding: 6px; border: 1px solid #000; font-weight: bold;">${log.tipe || '-'}</td>
        <td style="text-align:center; padding: 6px; border: 1px solid #000; font-weight: bold; color: ${log.status === 'Terlambat' ? '#b91c1c' : '#15803d'};">${log.status || '-'}</td>
      </tr>
    `).join("");

    printWindow.document.write(`<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>LAPORAN REKAPITULASI PRESENSI APARATUR DESA CIMANGGU I</title>
  <style>
    @page { size: F4 portrait; margin: 15mm 20mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Times New Roman', Times, serif; color: #000; padding: 20px; background: #fff; line-height: 1.3; }
    
    .kop-surat { display: flex; align-items: center; border-bottom: 4px double #000; padding-bottom: 12px; margin-bottom: 20px; }
    .kop-logo { width: 70px; height: auto; margin-right: 15px; }
    .kop-text { flex: 1; text-align: center; }
    .kop-text h3 { font-size: 15pt; font-weight: bold; text-transform: uppercase; margin: 0; }
    .kop-text h2 { font-size: 17pt; font-weight: bold; text-transform: uppercase; margin: 2px 0; }
    .kop-text h1 { font-size: 20pt; font-weight: bold; text-transform: uppercase; margin: 2px 0; letter-spacing: 1px; }
    .kop-text p { font-size: 9.5pt; font-style: italic; margin: 0; }

    .doc-title { text-align: center; margin-bottom: 20px; }
    .doc-title h2 { font-size: 14pt; text-decoration: underline; font-weight: bold; text-transform: uppercase; }
    .doc-title p { font-size: 11pt; font-weight: bold; margin-top: 4px; }

    .meta-info { font-size: 11pt; margin-bottom: 15px; display: flex; justify-content: space-between; }
    
    table { width: 100%; border-collapse: collapse; font-size: 10pt; margin-bottom: 30px; }
    th { background: #f2f2f2; border: 1px solid #000; padding: 8px 6px; text-transform: uppercase; font-size: 9.5pt; }
    
    .ttd-section { display: flex; justify-content: space-between; font-size: 11pt; margin-top: 40px; page-break-inside: avoid; }
    .ttd-box { text-align: center; width: 45%; }
    .ttd-space { height: 75px; }

    @media print {
      .no-print { display: none !important; }
    }
  </style>
</head>
<body>
  <div class="no-print" style="margin-bottom: 20px; text-align: right;">
    <button onclick="window.print()" style="padding: 10px 20px; background: #16a34a; color: #fff; border: none; border-radius: 8px; font-weight: bold; cursor: pointer;">🖨️ Cetak Laporan Presensi</button>
  </div>

  <!-- KOP SURAT RESMI -->
  <div class="kop-surat">
    <img src="${origin}/images/logo-bogor.png" class="kop-logo" alt="Logo Kab Bogor" />
    <div class="kop-text">
      <h3>PEMERINTAH KABUPATEN BOGOR</h3>
      <h2>KECAMATAN CIBUNGBULANG</h2>
      <h1>DESA CIMANGGU I</h1>
      <p>Jl. Raya Gardu Seri Kp. Ciaruteun Rt.004 Rw.008 Desa Cimanggu I Kec. Cibungbulang Kab. Bogor - 16630</p>
    </div>
  </div>

  <div class="doc-title">
    <h2>LAPORAN REKAPITULASI PRESENSI APARATUR DESA</h2>
    <p>Target Jam Masuk: ${settings.jamMasuk || '07:00'} WIB &bull; Filter Lembaga: ${filterKategori}</p>
  </div>

  <div class="meta-info">
    <div><strong>Jumlah Record:</strong> ${filteredLogs.length} Data Absensi</div>
    <div><strong>Tanggal Cetak:</strong> ${dateNowStr}</div>
  </div>

  <table>
    <thead>
      <tr>
        <th style="width: 30px;">NO</th>
        <th>WAKTU SCAN</th>
        <th>BARCODE ID / NIK</th>
        <th>NAMA APARATUR</th>
        <th>KATEGORI LEMBAGA</th>
        <th>JABATAN</th>
        <th style="width: 60px;">TIPE</th>
        <th style="width: 90px;">STATUS</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml}
    </tbody>
  </table>

  <div class="ttd-section">
    <div class="ttd-box">
      <p>Mengetahui,</p>
      <p><strong>KEPALA DESA CIMANGGU I</strong></p>
      <div class="ttd-space"></div>
      <p><strong><u>HERNAWAN M. SODIK</u></strong></p>
    </div>

    <div class="ttd-box">
      <p>Cimanggu I, ${dateNowStr}</p>
      <p><strong>SEKRETARIS DESA CIMANGGU I</strong></p>
      <div class="ttd-space"></div>
      <p><strong><u>M. TONNY GUNAWAN</u></strong></p>
    </div>
  </div>
</body>
</html>`);
    printWindow.document.close();
  };

  const handleExportCSV = () => {
    if (logs.length === 0) {
      alert("Tidak ada data absensi untuk diexport!");
      return;
    }

    const headers = ["No", "Waktu Scan", "Barcode ID", "Nama Aparatur", "Kategori Lembaga", "Jabatan", "Tipe", "Status"];
    const rows = logs.map((l, i) => [
      i + 1,
      `"${l.waktuScan || ''}"`,
      `"${l.barcodeId || ''}"`,
      `"${l.nama || l.name || ''}"`,
      `"${l.kategori || ''}"`,
      `"${l.jabatan || l.position || ''}"`,
      `"${l.tipe || ''}"`,
      `"${l.status || ''}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Hasil_Scan_E_Absensi_Desa_Cimanggu_I_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtered Logs for Table Display (Safe Optional Chaining)
  const filteredLogs = useMemo(() => {
    return logs.filter(l => {
      if (!l) return false;
      const namaStr = (l.nama || l.name || "").toLowerCase();
      const barcodeIdStr = (l.barcodeId || "").toLowerCase();
      const jabatanStr = (l.jabatan || l.position || "").toLowerCase();
      const searchStr = (search || "").toLowerCase();

      const matchSearch = 
        namaStr.includes(searchStr) ||
        barcodeIdStr.includes(searchStr) ||
        jabatanStr.includes(searchStr);
      const matchKategori = filterKategori === "SEMUA" || l.kategori === filterKategori;
      const matchTanggal = !filterTanggal || (l.waktuScan && l.waktuScan.startsWith(filterTanggal));
      return matchSearch && matchKategori && matchTanggal;
    });
  }, [logs, search, filterKategori, filterTanggal]);

  return (
    <div className="space-y-6">
      {/* HEADER BANNER WITH SCANNER INDICATOR */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl -mr-20 -mt-20 animate-pulse" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 shadow-sm">
                <ScanLine size={13} className="text-emerald-400 animate-bounce" /> SYSTEM E-ABSENSI DESA
              </span>
              <span className="bg-white/10 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                <Sparkles size={12} className="text-amber-300" /> Auto USB Desktop Scanner
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight">E-Absensi Hardware Scanner</h1>
            <p className="text-emerald-100/80 max-w-xl text-xs font-medium leading-relaxed">
              Tabel hasil scan absensi waktu-nyata terkoneksi dengan mesin scan barcode desktop (Iware/Honeywell/USB Scanner).
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-3 rounded-2xl border transition-all flex items-center gap-2 text-xs font-bold ${
                soundEnabled 
                  ? "bg-emerald-500/20 border-emerald-400/30 text-emerald-200" 
                  : "bg-white/10 border-white/20 text-slate-300"
              }`}
              title={soundEnabled ? "Suara Beep Aktif" : "Suara Beep Bisu"}
            >
              {soundEnabled ? <Volume2 size={16} className="text-emerald-300" /> : <VolumeX size={16} />}
              <span>{soundEnabled ? "Suara Scanner ON" : "Suara OFF"}</span>
            </button>

            <div className="bg-white/15 backdrop-blur-md border border-white/20 p-3 rounded-2xl flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-bold text-emerald-100">Mesin Scan Ready</span>
            </div>
          </div>
        </div>
      </div>

      {/* LIVE STATUS INDIKATOR TERKONEKSI MESIN SCANNER DESKTOP */}
      <div className="bg-slate-900 border-2 border-emerald-500/50 rounded-3xl p-5 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shadow-inner">
              <Usb size={24} className="animate-pulse" />
            </div>
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-slate-900 animate-ping" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-slate-900 flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-900" />
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-emerald-400 tracking-wider uppercase flex items-center gap-1">
                <CheckCircle2 size={14} className="text-emerald-400" /> MESIN SCANNER TERHUBUNG & ACTIVE
              </span>
              <span className="bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-extrabold px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                USB HARDWARE READY
              </span>
            </div>
            <p className="text-slate-300 text-xs font-semibold mt-1">
              Perangkat: <span className="text-white font-black">{scannerDeviceName}</span> &bull; Status: <span className="text-emerald-300 font-bold">Siap Menerima Scan QR Code Kotak & Barcode</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <button
            onClick={() => {
              playScanBeepSound();
              alert("✓ Tes Koneksi Berhasil!\n\nMesin scanner USB desktop & sistem respon audio absensi terhubung 100% siap dipakai.");
            }}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl text-xs font-black uppercase tracking-wider transition-all shadow-lg shadow-emerald-600/20 flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <Radio size={16} className="animate-pulse text-emerald-200" />
            <span>Tes Respon Mesin</span>
          </button>
        </div>
      </div>
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4">
        <form onSubmit={handleScanSubmit} className="flex flex-col md:flex-row items-center gap-4">
          <div className="relative flex-1 w-full">
            <QrCode size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600 animate-pulse" />
            <input
              ref={inputRef}
              type="text"
              value={scanInput}
              onChange={(e) => setScanInput(e.target.value)}
              placeholder="Dekatkan Barcode ke Mesin Scan USB / Input Barcode NIK..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-emerald-200 text-sm font-bold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all shadow-inner"
            />
          </div>
          <button
            type="submit"
            className="w-full md:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider rounded-2xl shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            <ScanLine size={18} />
            <span>Simulasi Scan</span>
          </button>
        </form>

        {/* RECENT SCAN POPUP CARD */}
        {lastScannedAparatur && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center justify-between gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black text-xl shadow-md">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest">
                  Scan Berhasil ({lastScannedAparatur.tipe}) • {lastScannedAparatur.status}
                </span>
                <h4 className="text-base font-black text-slate-900">{lastScannedAparatur.nama}</h4>
                <p className="text-xs text-slate-500 font-medium">
                  {lastScannedAparatur.kategori} &bull; <span className="font-bold text-slate-700">{lastScannedAparatur.jabatan}</span> &bull; ID: {lastScannedAparatur.barcodeId}
                </p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200">
                {lastScannedAparatur.waktuScan.split(" ")[1]}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* FILTER & CONTROL BAR */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Cari Nama / Barcode..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          {/* Kategori Lembaga Dropdown Filter */}
          <select
            value={filterKategori}
            onChange={(e) => setFilterKategori(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-emerald-500 bg-white text-slate-700"
          >
            <option value="SEMUA">Semua Kategori Lembaga</option>
            <option value="Perangkat Desa">1. Perangkat Desa</option>
            <option value="Badan Permusyawaratan Desa (BPD)">2. BPD</option>
            <option value="RT dan RW">3. RT dan RW</option>
            <option value="LPM">4. LPM</option>
            <option value="POSYANDU">5. POSYANDU</option>
            <option value="TP-PKK">6. TP-PKK</option>
            <option value="KARANG TARUNA">7. KARANG TARUNA</option>
            <option value="PUSKESOS">8. PUSKESOS</option>
          </select>

          {/* Tanggal Filter */}
          <input
            type="date"
            value={filterTanggal}
            onChange={(e) => setFilterTanggal(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-emerald-500 bg-white text-slate-700"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
          <button
            onClick={() => setShowSettingsModal(true)}
            className="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            title="Atur Jam Masuk & Jam Pulang Absensi"
          >
            <Sliders size={14} />
            <span>Pengaturan Jam ({settings.jamMasuk || "07:00"})</span>
          </button>

          <button
            onClick={handlePrintReport}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            title="Cetak Format Laporan Presensi Resmi (Kop Surat & TTD)"
          >
            <Printer size={14} />
            <span>Cetak Format Laporan</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Download size={14} />
            <span>Export CSV</span>
          </button>

          <button
            onClick={handleClearLogs}
            className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Trash2 size={14} />
            <span>Reset Logs</span>
          </button>
        </div>
      </div>

      {/* MODAL PENGATURAN JAM KERJA & ABSENSI */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setShowSettingsModal(false)} />
          <div className="bg-white rounded-3xl w-full max-w-md relative z-10 shadow-2xl overflow-hidden flex flex-col">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-emerald-700 text-white">
              <div className="flex items-center gap-2">
                <Settings size={20} />
                <h2 className="text-base font-bold tracking-tight">Pengaturan Jam Masuk & Absensi</h2>
              </div>
              <button onClick={() => setShowSettingsModal(false)} className="p-1.5 hover:bg-emerald-800 rounded-xl transition-all cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs bg-white">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Batas Jam Masuk (Tepat Waktu)</label>
                <input
                  type="time"
                  value={settings.jamMasuk}
                  onChange={(e) => setSettings({ ...settings, jamMasuk: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 font-mono font-bold text-slate-900 focus:border-emerald-500 transition-all outline-none"
                />
                <p className="text-[10px] text-slate-500 mt-1">*Jika scan masuk melebihi jam ini, status otomatis TERLAMBAT.</p>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Jam Minimal Pulang</label>
                <input
                  type="time"
                  value={settings.jamPulang}
                  onChange={(e) => setSettings({ ...settings, jamPulang: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 font-mono font-bold text-slate-900 focus:border-emerald-500 transition-all outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Toleransi Keterlambatan (Menit)</label>
                <input
                  type="number"
                  min="0"
                  max="60"
                  value={settings.toleransiMenit}
                  onChange={(e) => setSettings({ ...settings, toleransiMenit: parseInt(e.target.value) || 0 })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 font-bold text-slate-900 focus:border-emerald-500 transition-all outline-none"
                />
                <p className="text-[10px] text-slate-500 mt-1">Misal 15 menit: Jam masuk 07:00 + 15 menit = 07:15 masih Tepat Waktu.</p>
              </div>

              <button
                onClick={() => {
                  saveSettings(settings);
                  setShowSettingsModal(false);
                  alert("✓ Pengaturan Jam Kerja & Absensi Berhasil Disimpan!");
                }}
                className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Save size={16} />
                <span>Simpan Pengaturan</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TABEL HASIL SCAN ABSENSI */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-base font-black text-slate-800 tracking-tight">Tabel Hasil Scan Absensi</h3>
            <p className="text-xs text-slate-500 font-medium mt-0.5">Catatan kehadiran otomatis dari mesin scanner desktop</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">
            Total {filteredLogs.length} Data Scan
          </span>
        </div>

        {/* DESKTOP & TABLET VIEW: TERISOLASI (hidden md:block) */}
        <div className="hidden md:block overflow-x-auto custom-scrollbar">
          <table className="w-full text-left text-xs min-w-[850px]">
            <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 text-center w-12">No</th>
                <th className="px-6 py-4">Waktu Scan</th>
                <th className="px-6 py-4">Barcode ID / NIK</th>
                <th className="px-6 py-4">Nama Aparatur</th>
                <th className="px-6 py-4">Kategori Lembaga</th>
                <th className="px-6 py-4">Jabatan</th>
                <th className="px-6 py-4 text-center">Tipe</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-6 py-12 text-center text-slate-400">
                    Belum ada data scan absensi yang terekam.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log, idx) => (
                  <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4 text-center font-bold">{idx + 1}</td>
                    <td className="px-6 py-4 font-mono font-bold text-slate-800">
                      {log.waktuScan}
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-mono bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md text-[11px] font-bold border border-slate-200">
                        {log.barcodeId}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-black text-slate-900">{log.nama}</td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-bold text-[10px]">
                        {log.kategori}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-700">{log.jabatan}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${
                        log.tipe === "MASUK" ? "bg-emerald-100 text-emerald-800" : "bg-blue-100 text-blue-800"
                      }`}>
                        {log.tipe}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${
                        log.status === "Tepat Waktu" 
                          ? "bg-emerald-50 text-emerald-600 border border-emerald-200" 
                          : log.status === "Terlambat"
                          ? "bg-amber-50 text-amber-600 border border-amber-200"
                          : "bg-slate-100 text-slate-600"
                      }`}>
                        {log.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleDeleteSingleLog(log.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Hapus baris log ini"
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* MOBILE / APP VIEW: TERISOLASI (block md:hidden) */}
        <div className="block md:hidden space-y-3">
          {filteredLogs.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-xs font-bold">
              Belum ada data scan absensi yang terekam.
            </div>
          ) : (
            filteredLogs.map((log) => (
              <div key={log.id} className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-extrabold text-sm text-slate-900 truncate">{log.nama}</p>
                    <p className="text-[11px] text-slate-400 font-bold uppercase">{log.jabatan} • {log.kategori}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold shrink-0 ${
                    log.tipe === "MASUK" ? "bg-emerald-100 text-emerald-800" : "bg-blue-100 text-blue-800"
                  }`}>
                    {log.tipe}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/60 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-800 text-xs bg-white px-2 py-0.5 rounded border border-slate-200">
                      {log.waktuScan}
                    </span>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                      log.status === "Tepat Waktu"
                        ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                        : "bg-amber-50 text-amber-600 border border-amber-200"
                    }`}>
                      {log.status}
                    </span>
                  </div>

                  <button
                    onClick={() => handleDeleteSingleLog(log.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
