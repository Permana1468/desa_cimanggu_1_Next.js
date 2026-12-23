"use client";

import { Capacitor } from "@capacitor/core";
import { Camera, CameraResultType, CameraSource } from "@capacitor/camera";
import { Geolocation, type Position } from "@capacitor/geolocation";
import { Haptics, ImpactStyle } from "@capacitor/haptics";
import { Browser } from "@capacitor/browser";
import { Share } from "@capacitor/share";
import { Network, type ConnectionStatus } from "@capacitor/network";

export type NativePlatform = "android" | "ios" | "web";

export function isNativeApp(): boolean {
  if (typeof window === "undefined") return false;
  return Capacitor.isNativePlatform();
}

export function getNativePlatform(): NativePlatform {
  if (typeof window === "undefined") return "web";
  const platform = Capacitor.getPlatform();
  if (platform === "android" || platform === "ios") return platform;
  return "web";
}

export async function takeNativePhoto(options?: {
  source?: CameraSource;
  quality?: number;
}) {
  const image = await Camera.getPhoto({
    quality: options?.quality ?? 85,
    allowEditing: false,
    resultType: CameraResultType.DataUrl,
    source: options?.source ?? CameraSource.Prompt,
    promptLabelHeader: "Pilih Sumber Foto",
    promptLabelPhoto: "Dari Galeri",
    promptLabelPicture: "Ambil Foto dengan Kamera",
    promptLabelCancel: "Batal",
  });
  return image;
}

export async function getNativeLocation(options?: {
  enableHighAccuracy?: boolean;
  timeout?: number;
}): Promise<Position> {
  if (isNativeApp()) {
    const perms = await Geolocation.checkPermissions();
    if (perms.location !== "granted" && perms.coarseLocation !== "granted") {
      await Geolocation.requestPermissions();
    }
  }
  return Geolocation.getCurrentPosition({
    enableHighAccuracy: options?.enableHighAccuracy ?? true,
    timeout: options?.timeout ?? 15000,
  });
}

export async function triggerHaptic(style: ImpactStyle = ImpactStyle.Light) {
  if (!isNativeApp()) return;
  try {
    await Haptics.impact({ style });
  } catch {
    // Ignore on devices without haptic motor
  }
}

export async function openExternalUrl(url: string) {
  if (isNativeApp()) {
    await Browser.open({ url, toolbarColor: "#0b1120" });
    return;
  }
  window.open(url, "_blank", "noopener,noreferrer");
}

export async function shareContent(payload: {
  title?: string;
  text?: string;
  url?: string;
}) {
  if (isNativeApp()) {
    await Share.share({
      title: payload.title,
      text: payload.text,
      url: payload.url,
      dialogTitle: payload.title ?? "Bagikan",
    });
    return true;
  }
  if (typeof navigator !== "undefined" && navigator.share) {
    await navigator.share(payload);
    return true;
  }
  return false;
}

export async function getNetworkStatus(): Promise<ConnectionStatus> {
  return Network.getStatus();
}
