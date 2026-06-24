# PursueU — College Discovery Platform

**Discover. Compare. Decide.** A modern, student-first platform to search, compare,
and evaluate colleges across India using fees, placements, ratings, and rank data.

Built on the mandated production stack:

| Layer | Tech |
|---|---|
| Frontend | **Next.js 14** (App Router) · React · TypeScript · **TailwindCSS** |
| Backend | **Node.js** · TypeScript · Next.js API Routes |
| Database | **PostgreSQL** · **Prisma ORM** |
| Auth | JWT session cookie (httpOnly) · bcrypt password hashing |
| Deploy | **Vercel** + **Neon** (Postgres) |

---

## Features

1. **College Listing + Search** — full-text search, multi-facet filters (type, state,
   course, exam, fees range, rating, package), sort, pagination, and loading / empty /
   error states.
2. **College Detail** — hero, tabbed Overview / Courses / Placements / Reviews, quick facts.
3. **Compare** — up to 3 colleges side-by-side; the best value in each row is highlighted.
4. **Predictor** — enter exam + rank → colleges bucketed into **Safe / Target / Reach**
   from seeded closing-rank data.
5. **Authentication + Saved Items** — sign up / log in / log out; save colleges and
   comparison sets to a dashboard. Saved items persist server-side when logged in, and
   fall back to `localStorage` for guests.
6. **Dark mode** — token-based theme, toggled in the navbar, persisted, applied app-wide.
7. **Mobile-first** — responsive nav (hamburger), filters, compare, and predictor.

---

## Getting started (local)

```bash
cd pursueu-next
npm install

# 1. Configure environment
cp .env.example .env
#   set DATABASE_URL (+ DIRECT_URL) to your Postgres, and a random AUTH_SECRET
#   -> AUTH_SECRET:  openssl rand -base64 32

# 2. Create schema + seed data (14 colleges, courses, reviews, cutoffs, demo user)
npx prisma migrate dev --name init   # or: npm run db:push
npm run db:seed

# 3. Run
npm run dev   # http://localhost:3000
```

**Demo account:** `demo@pursueu.app` / `password123`

---

## Project structure

```
pursueu-next/
├─ prisma/
│  ├─ schema.prisma        # User, College, Course, Review, Cutoff, SavedCollege, SavedComparison
│  └─ seed.ts              # seeds DB from src/data/colleges.ts + demo user
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx        # fonts, theme bootstrap, Providers + Chrome
│  │  ├─ globals.css       # Tailwind + light/dark CSS-var tokens
│  │  ├─ page.tsx          # Home
│  │  ├─ colleges/         # Listing + [id] detail
│  │  ├─ compare/          # Compare
│  │  ├─ predictor/        # Rank predictor
│  │  ├─ saved/            # Saved dashboard
│  │  ├─ login/ signup/    # Auth
│  │  └─ api/              # auth, colleges, saved, comparisons, predict (route handlers)
│  ├─ components/          # Navbar, Footer, CollegeCard, Filters, DetailClient, AuthForm, States, providers
│  ├─ lib/                 # prisma, auth, format, predictor, types
│  └─ data/colleges.ts     # source dataset (seeded into Postgres)
├─ tailwind.config.ts      # design tokens mapped to utilities
└─ .env.example
```

---

## API routes

| Method | Path | Purpose |
|---|---|---|
| POST | `/api/auth/signup` · `/login` · `/logout` | session auth (sets/clears cookie) |
| GET  | `/api/auth/me` | current user |
| GET  | `/api/colleges` | list + filter + sort + paginate |
| GET  | `/api/colleges/[id]` | one college + courses/reviews/cutoffs |
| GET/POST | `/api/saved` | list / toggle saved college (auth) |
| GET/POST/DELETE | `/api/comparisons` | saved comparison sets (auth) |
| GET  | `/api/predict?exam=&rank=` | rank → Safe/Target/Reach matches |

---

## Deploy to Vercel + Neon

1. **Neon** → create a Postgres project. Copy the **pooled** connection string into
   `DATABASE_URL` and the **direct** string into `DIRECT_URL` (both with `?sslmode=require`).
2. **Vercel** → import this repo. Add env vars: `DATABASE_URL`, `DIRECT_URL`, `AUTH_SECRET`.
3. Build command is `npm run build` (runs `prisma generate`). After the first deploy, run
   the migration + seed against the production DB once:
   ```bash
   DATABASE_URL="<neon-direct-url>" npx prisma migrate deploy
   DATABASE_URL="<neon-direct-url>" npm run db:seed
   ```

> Other supported hosts (Railway / Render / Cloudflare) work the same way — provision a
> Postgres instance, set the three env vars, run migrate + seed.

---

## Notes

- The original interactive design reference lives in the repo root as `PursueU.dc.html`;
  this Next.js app reproduces it 1:1 with real data + a database.
- All colors come from design tokens (`bg-surface`, `text-txt-strong`, `text-indigo-600`,
  `shadow-card`, `font-display`…) so dark mode is automatic.
- Figures are representative public data (NIRF / placement reports, rounded); reviews are illustrative.
