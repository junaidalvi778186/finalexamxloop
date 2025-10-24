// lib/auth.js
import jwt from 'jsonwebtoken';
import { serialize } from 'cookie';

const COOKIE_NAME = 'app_token';

export function signToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
}
export function verifyToken(token) {
  try { return jwt.verify(token, process.env.JWT_SECRET); }
  catch { return null; }
}
export function setAuthCookie(token) {
  const cookie = serialize(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return new Headers({ 'Set-Cookie': cookie });
}
export function clearAuthCookie() {
  const cookie = serialize(COOKIE_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: new Date(0),
  });
  return new Headers({ 'Set-Cookie': cookie });
}

/** Parse one cookie value from a raw Cookie header string */
function getCookieFromHeader(header, name) {
  if (!header) return null;
  const parts = header.split(';');
  for (const p of parts) {
    const [k, ...rest] = p.trim().split('=');
    if (k === name) return decodeURIComponent(rest.join('=') || '');
  }
  return null;
}

/** Use this in Route Handlers (req is the NextRequest) */
export function getUserFromRequest(req) {
  const header = req.headers.get('cookie') || '';
  const token = getCookieFromHeader(header, COOKIE_NAME);
  if (!token) return null;
  return verifyToken(token);
}
