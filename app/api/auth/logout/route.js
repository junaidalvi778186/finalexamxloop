import { NextResponse } from 'next/server';
import { clearAuthCookie } from '@/app/lib/auth';

export async function POST(req) {
  // get the cookie header string from our helper
  const headers = clearAuthCookie();
  const cookie = headers.get('Set-Cookie');

  // redirect to home and include the cleared cookie
  const res = NextResponse.redirect(new URL('/', req.url));
  res.headers.set('Set-Cookie', cookie);
  return res;
}
