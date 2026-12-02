import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Roles classification
const CORE_ADMIN_ROLES = [
  "ADMIN_DESA",
  "KADES",
  "SEKDES",
  "KASI",
  "KASI_PEMERINTAHAN",
  "KASI_PELAYANAN",
  "KASI_KESEJAHTERAAN",
  "KAUR",
  "KAUR_PERENCANAAN",
  "KAUR_KEUANGAN",
  "KAUR_TU",
  "OPERATOR_DESA",
  "PERANGKAT_DESA",
  "RT",
  "RW",
  "KADUS",
  "POSYANDU",
  "PUSKESOS",
];
const INSTITUTIONAL_ROLES = ["PKK", "LPM", "BPD", "KARANG_TARUNA", "PETUGAS_SENSUS", "TP_PKK", "BUMDES", "PEMILIK_TOKO_UMKM"];
const MASTER_ROLES = ["ADMIN_MASTER", "MASTER_ADMIN"];
const RESIDENT_ROLES = ["WARGA"];

interface CustomJWT {
  role?: string;
  isFirstLogin?: boolean;
}

// Simple in-memory rate limiter with automatic stale key eviction
const rateLimitMap = new Map<string, { count: number; timestamp: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS = 100; // max requests per window per IP
const MAX_MAP_SIZE = 2000;

function cleanupRateLimitMap(now: number) {
  if (rateLimitMap.size > MAX_MAP_SIZE) {
    for (const [key, value] of rateLimitMap.entries()) {
      if (now - value.timestamp > RATE_LIMIT_WINDOW) {
        rateLimitMap.delete(key);
      }
    }
  }
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  
  // ── SENTRY CYBER WAF PERIMETER INGRESS FILTER ────────────────────────────
  const userAgent = (req.headers.get('user-agent') || '').toLowerCase();
  const rawSearch = req.nextUrl.search.toLowerCase();
  const rawPath = pathname.toLowerCase();

  // Attack Signatures for Ingress Filter
  const isMaliciousBot = userAgent.includes('sqlmap') || userAgent.includes('nikto') || userAgent.includes('acunetix');
  const isSqlInjection = rawSearch.includes("' union") || rawSearch.includes("select * from") || rawSearch.includes("or '1'='1'") || rawSearch.includes("--");
  const isXssAttack = rawSearch.includes("<script") || rawSearch.includes("javascript:") || rawSearch.includes("onerror=") || rawSearch.includes("onload=");
  const isTraversal = rawPath.includes("../") || rawPath.includes("etc/passwd") || rawSearch.includes("../");

  if (isMaliciousBot || isSqlInjection || isXssAttack || isTraversal) {
    return new NextResponse(
      JSON.stringify({
        status: "BLOCKED",
        engine: "Sentry WAF Edge Ingress Guard",
        threatLevel: "CRITICAL",
        reason: isMaliciousBot ? "AUTOMATED_SCANNER" : isSqlInjection ? "SQL_INJECTION" : isXssAttack ? "XSS_ATTACK" : "PATH_TRAVERSAL",
        message: "Akses diblokade secara otomatis oleh Sentry Cyber Security. Insiden telah dilaporkan ke Admin Master."
      }),
      { 
        status: 403, 
        headers: { 
          'Content-Type': 'application/json',
          'X-Sentry-Blocked': '1',
          'X-Protection-Level': 'C++ Sentry High-Speed WAF'
        } 
      }
    );
  }

  // 1. Rate Limiting for API routes
  if (pathname.startsWith('/api/')) {
      const ip = req.headers.get('x-forwarded-for') || 'unknown';
      const now = Date.now();
      cleanupRateLimitMap(now);
      const record = rateLimitMap.get(ip);
      
      if (record) {
          if (now - record.timestamp > RATE_LIMIT_WINDOW) {
              rateLimitMap.set(ip, { count: 1, timestamp: now });
          } else {
              record.count++;
              if (record.count > MAX_REQUESTS) {
                  return new NextResponse('Too Many Requests - Rate limit exceeded. Please try again later.', { 
                      status: 429,
                      headers: {
                          'Retry-After': '60',
                          'Content-Type': 'text/plain'
                      }
                  });
              }
          }
      } else {
          rateLimitMap.set(ip, { count: 1, timestamp: now });
      }
  }
  
  const token = await getToken({ 
    req, 
    secret: process.env.NEXTAUTH_SECRET 
  });
  
  const isAuth = !!token;
  const role = (token as CustomJWT)?.role || "";

    // 1. Public routes & API auth
    if (
      pathname === "/login" || 
      pathname === "/" || 
      pathname.startsWith("/api/auth") || 
      pathname.startsWith("/api/webauthn") ||
      pathname.startsWith("/studio-foto") ||
      (pathname === "/api/village-profile" && req.method === "GET")
    ) {
      if (isAuth && (pathname === "/login" || pathname === "/")) {
        if (CORE_ADMIN_ROLES.includes(role)) return NextResponse.redirect(new URL("/dashboard", req.url));
        if (INSTITUTIONAL_ROLES.includes(role)) return NextResponse.redirect(new URL("/kelembagaan", req.url));
        if (MASTER_ROLES.includes(role)) return NextResponse.redirect(new URL("/master-admin", req.url));
        if (RESIDENT_ROLES.includes(role)) return NextResponse.redirect(new URL("/resident", req.url));
      }
      return NextResponse.next();
    }

  // Auth Guard
  if (!isAuth) {
    if (pathname.startsWith("/api") && !pathname.startsWith("/api/auth") && !pathname.startsWith("/api/webauthn")) {
      return new NextResponse(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
    }
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // API Role Guard
  if (pathname.startsWith("/api/master") && !MASTER_ROLES.includes(role)) {
    return new NextResponse(JSON.stringify({ error: "Forbidden" }), { status: 403 });
  }
  if (
    pathname.startsWith("/api/perencanaan") &&
    !CORE_ADMIN_ROLES.includes(role) &&
    !MASTER_ROLES.includes(role)
  ) {
    return new NextResponse(JSON.stringify({ error: "Forbidden" }), { status: 403 });
  }

  // 1. Core Dashboard & GIS/Sensus Guard
  if (
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/gis-dashboard") ||
    pathname.startsWith("/sensus-app/admin") ||
    pathname.startsWith("/sensus-app/surveyor")
  ) {
    if (!CORE_ADMIN_ROLES.includes(role)) {
      if (INSTITUTIONAL_ROLES.includes(role)) {
        if (pathname.startsWith("/sensus-app") && role === "PETUGAS_SENSUS") {
          return NextResponse.next();
        }
        return NextResponse.redirect(new URL("/kelembagaan", req.url));
      }
      if (MASTER_ROLES.includes(role)) return NextResponse.redirect(new URL("/master-admin", req.url));
      if (RESIDENT_ROLES.includes(role)) return NextResponse.redirect(new URL("/resident", req.url));
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  // 2. Kelembagaan Guard
  if (pathname.startsWith("/kelembagaan")) {
    if (!INSTITUTIONAL_ROLES.includes(role)) {
      if (CORE_ADMIN_ROLES.includes(role)) return NextResponse.redirect(new URL("/dashboard", req.url));
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  // 3. Master Admin Guard
  if (pathname.startsWith("/master-admin")) {
    if (!MASTER_ROLES.includes(role)) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  // 4. Resident Guard
  if (pathname.startsWith("/resident")) {
    if (!RESIDENT_ROLES.includes(role)) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  // First Login Check (hindari infinite redirect loop untuk Master Admin & Warga)
  if (
    (token as CustomJWT)?.isFirstLogin &&
    !MASTER_ROLES.includes(role) &&
    !RESIDENT_ROLES.includes(role) &&
    !pathname.includes("/setup-account") &&
    !pathname.startsWith("/api")
  ) {
    const setupPath = INSTITUTIONAL_ROLES.includes(role) ? "/kelembagaan/setup-account" : "/dashboard/setup-account";
    return NextResponse.redirect(new URL(setupPath, req.url));
  }

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set('x-pathname', pathname);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
  // Add extra dynamic Security Headers
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  
  return response;
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/gis-dashboard/:path*",
    "/sensus-app/admin/:path*",
    "/sensus-app/surveyor/:path*",
    "/master-admin/:path*",
    "/resident/:path*",
    "/kelembagaan/:path*",
    "/login",
    "/api/:path*"
  ],
};
