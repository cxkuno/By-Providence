import { NextResponse } from 'next/server';

// Real, server-side password check. The password never ships to the
// browser in any form -- this is the piece a static HTML file can't do.
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }

  const configured = process.env.SITE_PASSWORD;
  if (!configured) {
    return NextResponse.json(
      { error: 'SITE_PASSWORD is not set in your Vercel project environment variables yet.' },
      { status: 500 }
    );
  }

  const submitted = (body.password || '').trim().toLowerCase();
  if (submitted !== configured.trim().toLowerCase()) {
    return NextResponse.json({ error: 'wrong' }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set('bp_unlocked', '1', {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });
  return res;
}
