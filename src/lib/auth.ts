import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { OAuth2Client } from 'google-auth-library';
import { SignJWT, jwtVerify } from 'jose';

export type UserRole = 'ADMIN' | 'VIEWER';

export interface SessionUser {
  email: string;
  name: string;
  picture?: string;
  role: UserRole;
}

export const SESSION_COOKIE_NAME = 'likhitha_os_session';

const DEFAULT_ADMIN_EMAILS = [
  'sailikhithadonkina.1505@gmail.com',
  'donkinasailikhitha.1505@gmail.com',
];

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function getAdminEmails(): Set<string> {
  const raw = process.env.ADMIN_EMAILS;
  if (!raw || raw.trim().length === 0) {
    return new Set(DEFAULT_ADMIN_EMAILS);
  }
  const emails = raw
    .split(',')
    .map((e) => normalizeEmail(e))
    .filter(Boolean);
  return new Set(emails.length > 0 ? emails : DEFAULT_ADMIN_EMAILS);
}

export function resolveUserRole(email: string, emailVerified: boolean): UserRole {
  if (!emailVerified) return 'VIEWER';
  return getAdminEmails().has(normalizeEmail(email)) ? 'ADMIN' : 'VIEWER';
}

function getSessionSecretKey(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 16) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('SESSION_SECRET environment variable must be set (min 16 characters) in production.');
    }
    return new TextEncoder().encode('dev-only-insecure-session-secret-change-me');
  }
  return new TextEncoder().encode(secret);
}

export async function verifyGoogleIdToken(idToken: string): Promise<{
  email: string;
  emailVerified: boolean;
  name: string;
  picture?: string;
}> {
  const clientId = process.env.GOOGLE_CLIENT_ID || process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  if (!clientId) {
    throw new Error('GOOGLE_CLIENT_ID is not configured on the server.');
  }

  const client = new OAuth2Client(clientId);
  const ticket = await client.verifyIdToken({
    idToken,
    audience: clientId,
  });

  const payload = ticket.getPayload();
  if (!payload || !payload.email) {
    throw new Error('Google ID token did not contain a valid email.');
  }

  return {
    email: normalizeEmail(payload.email),
    emailVerified: Boolean(payload.email_verified),
    name: payload.name || payload.email,
    picture: payload.picture,
  };
}

export async function signSessionToken(user: SessionUser): Promise<string> {
  const key = getSessionSecretKey();
  return new SignJWT({
    email: user.email,
    name: user.name,
    picture: user.picture ?? '',
    role: user.role,
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(key);
}

export async function verifySessionToken(token: string): Promise<SessionUser | null> {
  try {
    const key = getSessionSecretKey();
    const { payload } = await jwtVerify(token, key, { algorithms: ['HS256'] });
    const email = typeof payload.email === 'string' ? normalizeEmail(payload.email) : '';
    if (!email) return null;
    // Re-evaluate admin status against current ADMIN_EMAILS so revocations take effect immediately
    const role: UserRole =
      payload.role === 'ADMIN' && getAdminEmails().has(email) ? 'ADMIN' : 'VIEWER';
    return {
      email,
      name: typeof payload.name === 'string' ? payload.name : email,
      picture: typeof payload.picture === 'string' && payload.picture ? payload.picture : undefined,
      role,
    };
  } catch {
    return null;
  }
}

export async function getCurrentSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export async function requireAdminSession(): Promise<
  { ok: true; user: SessionUser } | { ok: false; response: NextResponse }
> {
  const session = await getCurrentSession();
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'Authentication required. Please sign in with Google.' },
        { status: 401 }
      ),
    };
  }
  if (session.role !== 'ADMIN') {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'Forbidden. Administrator privileges are required.' },
        { status: 403 }
      ),
    };
  }
  return { ok: true, user: session };
}
