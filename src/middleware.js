import { NextResponse } from 'next/server';
import {
  ADMIN_SESSION_COOKIE,
  NAV_GATE_COOKIE,
  verifyAdminSession,
  verifyNavGate,
} from '@/lib/admin-session';
import { isEnPath } from '@/lib/i18n';
import { navKeyForPath, normalizeLockedNavKeys } from '@/lib/nav-visibility';

const LOCK_TTL_MS = 10_000;
let lockCache = { at: 0, keys: [] };

async function getLockedNavKeys() {
  if (Date.now() - lockCache.at < LOCK_TTL_MS) return lockCache.keys;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return lockCache.keys;
  try {
    const response = await fetch(
      `${url}/rest/v1/site_settings?id=eq.1&select=nav_locked`,
      {
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
        },
        cache: 'no-store',
      }
    );
    if (!response.ok) {
      lockCache = { at: Date.now(), keys: [] };
      return [];
    }
    const rows = await response.json();
    const keys = normalizeLockedNavKeys(rows?.[0]?.nav_locked);
    lockCache = { at: Date.now(), keys };
    return keys;
  } catch {
    return lockCache.keys;
  }
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-locale', isEnPath(pathname) ? 'en' : 'ko');
  requestHeaders.set('x-pathname', pathname);

  if (pathname.startsWith('/admin')) {
    const raw = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
    const ok = await verifyAdminSession(raw);
    if (!ok) {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  const navKey = navKeyForPath(pathname);
  if (navKey) {
    const locked = await getLockedNavKeys();
    if (locked.includes(navKey)) {
      const adminOk = await verifyAdminSession(
        request.cookies.get(ADMIN_SESSION_COOKIE)?.value
      );
      const gateOk = await verifyNavGate(request.cookies.get(NAV_GATE_COOKIE)?.value);
      if (!adminOk && !gateOk) {
        const url = request.nextUrl.clone();
        url.pathname = isEnPath(pathname) ? '/en/nav-lock' : '/nav-lock';
        url.search = '';
        return NextResponse.rewrite(url, {
          request: { headers: requestHeaders },
        });
      }
    }
  }

  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|images/|favicon.ico|.*\\..*).*)'],
};
