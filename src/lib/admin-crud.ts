import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import type { ZodTypeAny } from 'zod';
import { guardAdminWithDb, handleApiError } from './admin-api';

interface PrismaDelegate {
  findMany: (args?: Record<string, unknown>) => Promise<unknown[]>;
  create: (args: { data: Record<string, unknown> }) => Promise<unknown>;
  update: (args: { where: { id: string }; data: Record<string, unknown> }) => Promise<unknown>;
  delete: (args: { where: { id: string } }) => Promise<unknown>;
}

export function createCollectionHandlers(
  name: string,
  delegate: PrismaDelegate,
  schema: ZodTypeAny,
  revalidatePaths: string[],
  orderBy: Record<string, 'asc' | 'desc'> = { sortOrder: 'asc' }
) {
  return {
    async GET() {
      const guard = await guardAdminWithDb();
      if (!guard.ok) return guard.response;
      try {
        const items = await delegate.findMany({ orderBy });
        return NextResponse.json({ items });
      } catch (err) {
        return handleApiError(err, `${name}.GET`);
      }
    },

    async POST(req: NextRequest) {
      const guard = await guardAdminWithDb();
      if (!guard.ok) return guard.response;
      try {
        const body = await req.json();
        const parsed = schema.safeParse(body);
        if (!parsed.success) {
          return NextResponse.json(
            { error: parsed.error.issues[0]?.message || `Invalid ${name} payload.` },
            { status: 400 }
          );
        }
        const item = await delegate.create({ data: parsed.data as Record<string, unknown> });
        revalidatePaths.forEach((p) => revalidatePath(p));
        return NextResponse.json({ item }, { status: 201 });
      } catch (err) {
        return handleApiError(err, `${name}.POST`);
      }
    },
  };
}

export function createItemHandlers(
  name: string,
  delegate: PrismaDelegate,
  partialSchema: ZodTypeAny,
  revalidatePaths: string[]
) {
  return {
    async PATCH(
      req: NextRequest,
      context: { params: Promise<{ id: string }> }
    ) {
      const guard = await guardAdminWithDb();
      if (!guard.ok) return guard.response;
      try {
        const { id } = await context.params;
        const body = await req.json();
        const parsed = partialSchema.safeParse(body);
        if (!parsed.success) {
          return NextResponse.json(
            { error: parsed.error.issues[0]?.message || `Invalid ${name} update.` },
            { status: 400 }
          );
        }
        const item = await delegate.update({
          where: { id },
          data: parsed.data as Record<string, unknown>,
        });
        revalidatePaths.forEach((p) => revalidatePath(p));
        return NextResponse.json({ item });
      } catch (err) {
        return handleApiError(err, `${name}.PATCH`);
      }
    },

    async DELETE(
      _req: NextRequest,
      context: { params: Promise<{ id: string }> }
    ) {
      const guard = await guardAdminWithDb();
      if (!guard.ok) return guard.response;
      try {
        const { id } = await context.params;
        await delegate.delete({ where: { id } });
        revalidatePaths.forEach((p) => revalidatePath(p));
        return NextResponse.json({ ok: true });
      } catch (err) {
        return handleApiError(err, `${name}.DELETE`);
      }
    },
  };
}
