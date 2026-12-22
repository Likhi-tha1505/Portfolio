# AGENTS.md — LIKHITHA.OS Engineering Guidelines

## Project Identity
- **Name**: LIKHITHA.OS — Personal Universe Portfolio
- **Owner**: Sai Likhitha (Artificial Intelligence & Data Science, Vishnu Institute of Technology)
- **Visual System**: Cosmic Purple (`#080817`, `#10102B`, `#5426A8`, `#8B5CF6`, `#C4B5FD`, `#60A5FA`, `#F5F3FF`, `#A7A0C2`)

## Architecture Rules
- Preserve the Google Stitch spatial designs in `stitch_likhitha.os_cosmic_portfolio/`.
- Never fabricate personal details, academic scores, graduation dates, certificates, or unbuilt features (e.g. EUNOIA uses `localStorage`, not OpenAI API; E-Commerce Reviews is EDA; US Traffic Accident Analysis does not claim hotspot analysis).
- Enforce two-admin RBAC (`ADMIN_EMAILS`) on the server in `src/lib/auth.ts` for all `/api/admin/*` routes.
- Never commit `.env` or hardcode secrets in source code.

## Verification Commands
```bash
npm test
npx tsc --noEmit
npm run build
```
