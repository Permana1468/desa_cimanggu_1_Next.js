import type { CapacitorConfig } from "@capacitor/cli";
import "dotenv/config";

/**
 * URL server Next.js yang akan dimuat oleh aplikasi native Android & iOS.
 *
 * Contoh penggunaan:
 * - Production (Play Store / App Store):
 *     CAPACITOR_SERVER_URL=https://desacimanggu1.id npm run cap:sync
 * - Android Emulator (development lokal):
 *     npm run mobile:dev:android
 * - iOS Simulator (development lokal):
 *     npm run mobile:dev:ios
 * - HP fisik satu jaringan Wi-Fi:
 *     npm run mobile:sync:lan
 */
const serverUrl = process.env.CAPACITOR_SERVER_URL?.trim() || "";
const isHttpDev = serverUrl.startsWith("http://");

function buildAllowNavigation(urlStr: string): string[] {
  const allowed = new Set<string>([
    "*.desacimanggu1.id",
    "*.vercel.app",
    "*.supabase.co",
    "accounts.google.com",
    "localhost",
    "10.0.2.2",
    "192.168.*",
    "172.*",
    "10.*",
  ]);

  if (urlStr) {
    try {
      const { hostname } = new URL(urlStr);
      if (hostname) {
        allowed.add(hostname);
        if (!/^\d+(\.\d+){3}$/.test(hostname) && hostname !== "localhost") {
          allowed.add(`*.${hostname}`);
        }
      }
    } catch {
      // Ignore invalid URL format
    }
  }

  return Array.from(allowed);
}

const config: CapacitorConfig = {
  appId: "id.go.desacimanggu1.app",
  appName: "Desa Cimanggu I",
  webDir: "mobile-shell",
  backgroundColor: "#050d1c",
  ...(serverUrl
    ? {
        server: {
          url: serverUrl,
          cleartext: isHttpDev,
          errorPath: "offline.html",
          androidScheme: isHttpDev ? "http" : "https",
          iosScheme: "capacitor",
          allowNavigation: buildAllowNavigation(serverUrl),
        },
      }
    : {
        server: {
          androidScheme: "https",
          iosScheme: "capacitor",
          errorPath: "offline.html",
        },
      }),
  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      launchAutoHide: true,
      launchFadeOutDuration: 300,
      backgroundColor: "#050d1c",
      androidSplashResourceName: "splash",
      androidScaleType: "CENTER_CROP",
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true,
    },
    StatusBar: {
      style: "DARK",
      backgroundColor: "#050d1c",
      overlaysWebView: false,
    },
  },
  android: {
    allowMixedContent: isHttpDev,
    captureInput: true,
    webContentsDebuggingEnabled: isHttpDev,
    backgroundColor: "#050d1c",
  },
  ios: {
    contentInset: "never",
    allowsLinkPreview: false,
    scrollEnabled: true,
    preferredContentMode: "mobile",
    backgroundColor: "#050d1c",
    limitsNavigationsToAppBoundDomains: false,
  },
};

export default config;
