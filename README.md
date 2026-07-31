# Udbhav Mishra — Portfolio

IDE-themed personal portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**. The whole site is designed to look and feel like a code editor — a file-explorer sidebar, VS Code-style tabs, a git-log for experience, and a terminal for the contact form.

## Stack

- Next.js 16 (App Router, Turbopack)
- TypeScript
- Tailwind CSS v4
- Framer Motion (scroll reveals, page-load animation)
- Nodemailer (real backend — sends contact form emails via SMTP)
- lucide-react (icons)

## Getting started

```bash
npm install
cp .env.local.example .env.local   # then fill in real SMTP values
npm run dev
```

Open http://localhost:3000.

## Wiring up the contact form (backend)

The form posts to `/api/contact` (`src/app/api/contact/route.ts`), which validates the input, blocks bots (honeypot field), rate-limits by IP, and sends a real email via Nodemailer.

Fill these into `.env.local`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-16-char-app-password
CONTACT_TO_EMAIL=mishraudbhav5@gmail.com
```

**Gmail users:** turn on 2-Step Verification, then generate an App Password at
https://myaccount.google.com/apppasswords — use that as `SMTP_PASS`, not your normal Gmail password.

Any SMTP provider works (Gmail, Zoho, Brevo, SendGrid SMTP, your hosting provider, etc.) — just change `SMTP_HOST`/`SMTP_PORT`.

## Editing your content

Everything resume-related lives in one file: `src/data/resume.ts`. Change your summary, skills, experience, education, certifications, or languages there and every section updates automatically — no need to touch component files.

Your resume PDF (for the "Download Resume" button) lives at `public/Udbhav_Mishra_Resume.pdf` — swap it whenever you update your resume, keeping the same filename (or update the `href` in `src/components/Hero.tsx`).

## Project structure

```
src/
  app/
    api/contact/route.ts   # backend — Nodemailer email handler
    layout.tsx              # fonts + SEO metadata
    page.tsx                 # assembles all sections + scrollspy
    globals.css               # design tokens (colors, fonts)
  components/
    Sidebar.tsx                # file-explorer nav (desktop)
    TabBar.tsx                  # VS Code-style tab bar (top)
    MobileNav.tsx                # bottom nav (mobile)
    StatusBar.tsx                 # VS Code-style status bar (bottom)
    CodePanel.tsx                  # shared section wrapper (line numbers, reveal anim)
    Hero.tsx, Skills.tsx, Experience.tsx, Education.tsx,
    Certifications.tsx, Contact.tsx
  data/resume.ts                    # single source of truth for all content
```

## Deploying to Vercel

1. Push this project to a GitHub repo.
2. Import it in Vercel.
3. Add the same environment variables (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO_EMAIL`) under Project Settings → Environment Variables.
4. Deploy. Done — contact form works in production immediately.

## Notes

- Fonts (Inter, JetBrains Mono) load via a CSS `@import` from Google Fonts at runtime, so the build has zero external network dependency.
- Respects `prefers-reduced-motion`.
- Fully responsive: sidebar + tabs on desktop, bottom nav on mobile.
