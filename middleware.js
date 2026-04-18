import { NextResponse } from 'next/server';

const PASSWORD = process.env.SITE_PASSWORD || 'cepl2026';
const COOKIE_NAME = 'cepl_auth';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Allow login page and its POST
  if (pathname === '/login') return NextResponse.next();

  // Check auth cookie
  const cookie = request.cookies.get(COOKIE_NAME);
  if (cookie?.value === PASSWORD) return NextResponse.next();

  // Redirect to login
  const loginUrl = new URL('/login', request.url);
  loginUrl.searchParams.set('from', pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ['/((?!_next|favicon.ico).*)'],
};
