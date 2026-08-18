import { NextResponse } from 'next/server';

// Server-side password gate. Runs on every request (at the edge, before
// any page or API route), so the real check never reaches the browser.
export function middleware(request) {
  const unlocked = request.cookies.get('bp_unlocked');
  if (unlocked) return NextResponse.next();

  const { pathname } = request.nextUrl;

  // Always allow the lock screen itself, the unlock API, and Next.js internals.
  if (
    pathname.startsWith('/locked') ||
    pathname.startsWith('/api/unlock') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon')
  ) {
    return NextResponse.next();
  }

  // Rewrite (not redirect) so the visitor's URL bar still shows your real
  // domain / path, not "/locked" -- same trick Shopify's password page uses.
  const url = request.nextUrl.clone();
  url.pathname = '/locked';
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
