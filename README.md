# LIKHITHA.OS — Personal Universe Portfolio

> **A universe of ideas. An operating system of possibilities.**

LIKHITHA.OS is a Cosmic Purple sci-fi interactive portfolio and two-admin content management system built for **Sai Likhitha** (Artificial Intelligence & Data Science student at Vishnu Institute of Technology).

## Destinations
1. **Galaxy Home** (`/`) — Central interactive universe with 6 orbiting planets, Mini Likhitha guide, and bottom navigation dock.
2. **About Me** (`/about`) — Personal Sanctuary with profile, story, interests, highlights, experience, and certifications.
3. **Skill Lab** (`/skills`) — Interactive neural network across *All Systems*, *Programming Languages*, *Web Development*, *AI & Data Science*, and *Tools & Platforms*.
4. **ProjectVerse** (`/projects`) — Orbital Observatory with 6 project worlds and the Futuristic Project Terminal.
5. **Achievement Vault** (`/achievements`) — Celestial Museum organized into *Competitions & Hackathons*, *Volunteering & Community*, and *Google Programs & Recognition*.
6. **Education Archive** (`/education`) — Knowledge Archive with unified *School*, *Intermediate*, and *Undergraduate (B.Tech)* timeline and learning pathways.
7. **Contact Station** (`/contact`) — Interstellar Hub with contact channels and validated Cosmic Inbox submission.
8. **Admin Console** (`/admin`) — Google OAuth protected CMS restricted to the two authorized `ADMIN_EMAILS`.

## Local Development
1. Fill in `DATABASE_URL`, `GOOGLE_CLIENT_ID`, and `NEXT_PUBLIC_GOOGLE_CLIENT_ID` in `.env` (see `.env.example`).
2. Push schema & seed PostgreSQL:
   ```bash
   npx prisma db push
   npm run db:seed
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Run tests and production build:
   ```bash
   npm test
   npm run build
   ```
