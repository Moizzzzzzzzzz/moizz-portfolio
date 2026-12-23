# moizzz.dev

Portfolio of Abdul Moizz, AI engineer and full-stack developer. Built with Next.js (App Router), TypeScript and CSS Modules. Every page is static.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |

GitHub Actions runs lint, typecheck and build on every push to `main` and on every pull request.

## Structure

```
app/                     Routes, font, global styles, SEO files
  page.tsx               Home page: the order of the sections
  work/[slug]/page.tsx   Case-study page
components/
  layout/                Header and footer
  sections/              One component per home-page section
  case-study/            The case-study page
  ui/                    Small shared pieces
content/                 All text and links. Start here to change wording.
  site.ts                Name, email, WhatsApp, LinkedIn, navigation
  home.ts                Text for every home-page section
  sample-call.json       Timing and waveform of the sample call
  projects.ts            Projects
  case-studies.ts        Case-study pages
public/audio/            The sample call
public/images/           Photo and project pictures
```

Each component has its styles beside it in a `.module.css` file. Colors, fonts and spacing are variables at the top of `app/globals.css`.

## Common changes

**Edit text or contact details:** change the files in `content/`. No component needs to change.

**Replace the photo:** overwrite `public/images/abdul-moizz.webp` with a cut-out that has a transparent background, and update its `width` and `height` in `Hero.tsx` and `About.tsx`. The same photo is in the link preview, `public/images/og.png` (1200 x 630).

**Replace a project picture:** overwrite the file in `public/images/work/` (16:9). DocuMind shows the real app. The others are designs, and their caption says so: remove it in `Work.tsx` when real screenshots replace them.

**Change the sample call:** replace the MP3 in `public/audio/`, then update the timing and peaks in `content/sample-call.json` and the words in `content/home.ts`.

**Add a case study:** add an entry to `content/case-studies.ts` with the same `slug` as the project in `content/projects.ts`. The page, the project link, the sitemap and the "Next case study" link follow from that. Until then the project shows "Ask about this project", which opens WhatsApp.

## Deploy

Import the repository in Vercel. It needs no settings or environment variables. Then add `moizzz.dev` under Domains.

## Font and voices

Mona Sans is self-hosted under the SIL Open Font License. The license text is in `app/fonts/`. The voices in the sample call are synthetic, made with Kokoro (Apache 2.0).
