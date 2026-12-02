import type { MouseEvent } from "react";

/**
 * Navigasi cepat antar tab pada halaman yang sama (/dashboard?tab=...)
 * Menggunakan history.pushState untuk memperbarui useSearchParams() secara instan (<5ms)
 * tanpa round-trip Server Component, dan fallback ke router.push untuk pindah rute halaman.
 */
export function fastNavigateUrl(
  href: string,
  router?: { push: (url: string, opts?: any) => void }
) {
  if (typeof window === "undefined") {
    router?.push(href, { scroll: false });
    return;
  }
  try {
    const targetUrl = new URL(href, window.location.origin);
    if (
      targetUrl.origin === window.location.origin &&
      targetUrl.pathname === window.location.pathname
    ) {
      window.history.pushState(null, "", targetUrl.pathname + targetUrl.search + targetUrl.hash);
      return;
    }
  } catch {
    // Fallback to router.push
  }
  router?.push(href, { scroll: false });
}

/**
 * Interceptor ringan untuk Next.js <Link> agar perpindahan ?tab= pada pathname yang sama
 * berlangsung instan tanpa RSC network round-trip.
 */
export function handleFastTabLinkClick(
  e: MouseEvent<HTMLAnchorElement>,
  href: string
) {
  if (
    e.defaultPrevented ||
    e.button !== 0 ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey ||
    typeof window === "undefined"
  ) {
    return;
  }
  try {
    const targetUrl = new URL(href, window.location.origin);
    if (
      targetUrl.origin === window.location.origin &&
      targetUrl.pathname === window.location.pathname
    ) {
      e.preventDefault();
      window.history.pushState(null, "", targetUrl.pathname + targetUrl.search + targetUrl.hash);
    }
  } catch {
    // Fallback to default NextLink behavior
  }
}
