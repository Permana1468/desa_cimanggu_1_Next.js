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

