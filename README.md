# Muhammed Mirshan V — Developer Portfolio

A premium, fully responsive, frontend-only portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Motion** and **Lucide icons**. No backend, database or paid service required — it deploys directly to the **Vercel free plan**.

## Features

- Dark theme by default (`#080B12`) with a light theme toggle (remembered between visits)
- Sticky navigation with scroll-spy, smooth scrolling and a mobile menu
- Scroll-reveal animations, glassmorphism cards, custom cursor (desktop only), reduced-motion support
- Sections: Hero, About, Skills, Experience, Featured Projects, Education, Contact, Footer
- SEO + Open Graph metadata, sitemap, robots, JSON-LD
- Content lives in static TypeScript files — no CMS needed

## Project structure

```
app/            layout.tsx, page.tsx, globals.css, sitemap/robots/icon
components/     Navbar, Hero, About, Skills, Experience, Projects, Education, Contact, Footer, ...
data/           site.ts, projects.ts, skills.ts, experience.ts   <- edit your content here
public/         images/ (hero illustration), projects/ (screenshot placeholders), og.png
```

## 1. Installation

Requires **Node.js 20.9 or newer** (Node 22 LTS recommended).

```bash
npm install
```

## 2. Development

```bash
npm run dev
```

Open http://localhost:3000. Other useful commands:

```bash
npm run typecheck   # TypeScript check
```

## 3. Production build

```bash
npm run build
npm run start       # serve the production build locally
```

## 4. Make it yours (important)

Edit these files:

| File | What to change |
| --- | --- |
| `data/site.ts` | **Email, LinkedIn URL and WhatsApp number are placeholders** — replace them. |
| `data/projects.ts` | Add real `liveUrl` / `sourceUrl` links and replace `image` with real screenshots (put them in `public/projects/`). While a link is `null`, its button shows as disabled. |
| `data/skills.ts`, `data/experience.ts` | Update skills and experience text. |
| `public/og.png` | 1200×630 social-sharing image (replace with your own if you like). |

### Contact form

- **Default:** the form opens the visitor's email app with the message pre-filled (`mailto:`) — no setup needed.
- **Optional free form service:** create a form at [Formspree](https://formspree.io) (or similar), then set `NEXT_PUBLIC_FORM_ENDPOINT` to its URL (locally in a `.env.local` file; on Vercel under *Settings → Environment Variables*). The form will then submit directly and show success/error states.

## 5. Upload to GitHub

1. Create a new empty repository on https://github.com/new (e.g. `portfolio`) — do not add a README.
2. In this folder run:

```bash
git init
git add .
git commit -m "Initial commit: portfolio"
git branch -M main
git remote add origin https://github.com/mirshanv/portfolio.git
git push -u origin main
```

(Replace the repository URL with your own.)

## 6. Deploy to Vercel (free)

1. Go to https://vercel.com and sign up / log in with **Continue with GitHub**.
2. Click **Add New… → Project**.
3. Find your portfolio repository and click **Import**.
4. Vercel auto-detects **Next.js** — leave the defaults (Build command `next build`, no output directory changes).
5. (Optional) Add environment variables from `.env.example`.
6. Click **Deploy**. After about a minute your site is live at `https://<project-name>.vercel.app`.
7. Every `git push` to `main` redeploys automatically.

**Custom domain (optional):** Project → *Settings → Domains* → add your domain and follow the DNS instructions. Set `NEXT_PUBLIC_SITE_URL` to your domain so SEO/Open Graph URLs are correct.

## Tech stack

Next.js · App Router · TypeScript · Tailwind CSS v4 · Motion · Lucide React · `next/image` · `next/font` (Inter + Space Grotesk)
