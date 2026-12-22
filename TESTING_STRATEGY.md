# TESTING_STRATEGY.md

## Automated Test Suite (`npm test`)
Executed via **Vitest** (`vitest.config.ts`):
- `tests/auth-and-data.test.ts`:
  - Two-admin RBAC normalization and `email_verified` enforcement.
  - Non-admin `VIEWER` assignment.
  - JWT session signing and verification.
  - Content accuracy assertions for EUNOIA (`localStorage`, no OpenAI claim), E-Commerce Reviews (EDA), US Traffic Accident Analysis (no hotspot claim), Achievement Vault (8 records), Education Archive (`school`, `intermediate`, `undergrad`), and Skill Lab (`python`, `java`, `sql`).
  - Zod contact form validation.
- `tests/api-routes.test.ts`:
  - `GET /api/health` status check.
  - `POST /api/contact` 400 validation failure and 200 valid handling.
  - `GET /api/admin/overview` returning `401` when unauthenticated and `403` when authenticated as `VIEWER`.

## Static & Build Verification
- `npx tsc --noEmit` — strict TypeScript check.
- `npm run build` — `prisma generate && next build` across all 19 pages and API routes.
