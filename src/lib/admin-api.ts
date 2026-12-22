import { NextResponse } from 'next/server';
import { requireAdminSession, type SessionUser } from './auth';
import { isDatabaseConfigured } from './prisma';

export async function guardAdminWithDb(): Promise<
  { ok: true; user: SessionUser } | { ok: false; response: NextResponse }
> {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth;

  if (!isDatabaseConfigured()) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'DATABASE_URL is not configured. Connect PostgreSQL to persist admin changes.' },
        { status: 503 }
      ),
    };
  }

  return auth;
}

export function handleApiError(err: unknown, context: string): NextResponse {
  console.error(`[Admin API: ${context}]`, err);
  const message = err instanceof Error ? err.message : 'Internal server error';
  return NextResponse.json({ error: message }, { status: 500 });
}
