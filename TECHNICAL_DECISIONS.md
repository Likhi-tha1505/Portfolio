# TECHNICAL_DECISIONS.md

1. **Next.js 15 App Router + TypeScript**: Chosen for unified SSR/RSC public pages, API route handlers, and Vercel deployment compatibility.
2. **Tailwind CSS v4 (`@tailwindcss/postcss`)**: Configured via `@theme` in `src/app/globals.css` with exact Stitch design tokens.
3. **PostgreSQL + Prisma ORM (`prisma/schema.prisma`)**: Provides persistent relational storage for all portfolio entities, drafts/publish flags, media metadata, and Cosmic Inbox messages, with graceful read-only fallback to `src/lib/default-data.ts` when `DATABASE_URL` is unconfigured.
4. **Google Identity Services + Server-Side ID Token Verification (`google-auth-library`) + HMAC-SHA256 Session Cookie (`jose`)**: Avoids client-only auth checks; normalizes verified emails and restricts `ADMIN` role strictly to `ADMIN_EMAILS`.
5. **External Google Fonts `<link>` in `src/app/layout.tsx`**: Avoids build-time network failures in offline environments while preserving `Space Grotesk`, `Inter`, `Orbitron`, `JetBrains Mono`, and `Material Symbols Outlined`.
