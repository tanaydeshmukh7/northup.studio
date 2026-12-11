# NORTHUP STUDIO

**Live Site:** [northupstudio.vercel.app](https://northupstudio.vercel.app/)

NORTHUP STUDIO is an independent creative studio specializing in bespoke website design, web development, UI/UX architecture, and brand platforms.

---

## Tech Stack

- **Frontend:** React 18, Vite 6, Tailwind CSS, Framer Motion, GSAP, Three.js / React Three Fiber, Lenis
- **Backend & API:** Vercel Node.js Serverless Functions (`/api`)
- **Database & Auth:** Supabase PostgreSQL with Row Level Security (RLS)
- **Email:** Resend transactional notifications

---

## Local Development

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your local credentials:

```bash
cp .env.example .env
```

### 3. Run Development Server

```bash
npm run dev
```

### 4. Build for Production

```bash
npm run build
```

This runs `vite build` followed by `node scripts/prerender.mjs` to generate static pre-rendered HTML routes.

### 5. Preview Production Build

```bash
npm run preview
```
