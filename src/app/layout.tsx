import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/providers/SessionProvider";
import SessionTimeoutHandler from "@/components/providers/SessionTimeoutHandler";
import { ProgressBarProvider } from "@/components/providers/ProgressBarProvider";
import { PwaInstallProvider } from "@/components/providers/PwaInstallProvider";
import { CapacitorProvider } from "@/components/providers/CapacitorProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Desa Cimanggu I",
  description: "Platform digital terpadu untuk mengelola, memonitor, dan menganalisis data pemberdayaan masyarakat.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Desa Cimanggu I",
  },
  icons: {
    icon: "/images/LOGO-DESA 2026.png",
    apple: "/images/pwa-mascot-apple.png",
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050d1c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050d1c] font-sans">
        <Script id="pwa-prompt-capture" strategy="beforeInteractive">
          {`window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__pwaDeferredPrompt=e;window.dispatchEvent(new Event('pwa-prompt-ready'));});`}
        </Script>
        <AuthProvider>
          <PwaInstallProvider>
            <CapacitorProvider />
            <SessionTimeoutHandler />
            <ProgressBarProvider>
              {children}
            </ProgressBarProvider>
          </PwaInstallProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
