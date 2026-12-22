# LIKHITHA.OS — Production Deployment & Setup Guide

## Architecture Summary
- **Framework**: Next.js 15 (App Router, TypeScript, Tailwind CSS v4)
- **Database**: PostgreSQL via Prisma ORM (`prisma/schema.prisma`)
- **Authentication**: Google Identity Services (ID Token verified server-side via `google-auth-library`) + HMAC-SHA256 HttpOnly Session Cookie (`jose`)
- **Authorization**: Two-admin RBAC (`ADMIN_EMAILS`) enforced on all `/api/admin/*` routes

## Required Environment Variables
Set these in `.env` (locally) and in **Vercel Project Settings -> Environment Variables** (production):

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string (e.g., Neon, Supabase, or Vercel Postgres) |
| `GOOGLE_CLIENT_ID` | Google OAuth 2.0 Web Client ID |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Same Google OAuth 2.0 Web Client ID for the client sign-in button |
| `ADMIN_EMAILS` | `sailikhithadonkina.1505@gmail.com,donkinasailikhitha.1505@gmail.com` |
| `SESSION_SECRET` | Random 32+ character secret for signing session cookies |

## Database Migration & Seeding
Once `DATABASE_URL` is configured:
```bash
npx prisma db push
npm run db:seed
```

## Google OAuth Console Setup
In Google Cloud Console -> APIs & Services -> Credentials -> OAuth 2.0 Client ID:
- Add `http://localhost:3000` and your production `https://your-domain.vercel.app` to **Authorized JavaScript origins**.

## Note on Serverless File Uploads
On Vercel's serverless filesystem, local `/public/uploads/` writes are ephemeral across cold starts. For persistent production media uploads, connect an object store (such as Vercel Blob or S3) or paste hosted image/PDF URLs in the Admin Console.
