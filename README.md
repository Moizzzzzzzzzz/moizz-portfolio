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
app/                     Routes, fonts, global styles, SEO files
  page.tsx               Home page: the order of the sections
  work/[slug]/page.tsx   Case-study template
components/
  layout/                Header and footer
  sections/              One component per home-page section
  case-study/            Parts of the case-study page
  ui/                    Button, Tag, Icon, Section, Accordion, Pattern
content/                 All text and links. Start here to change wording.
  site.ts                Name, email, WhatsApp, LinkedIn, navigation
  home.ts                Text for every home-page section
  projects.ts            Project cards
  case-studies.ts        Case-study pages
public/images/           Photo, project pictures, background patterns
```

Each component has its styles beside it in a `.module.css` file. Colors, fonts and spacing are variables at the top of `app/globals.css`.

## Common changes

**Edit text or contact details:** change the files in `content/`. No component needs to change.

**Replace the photo:** overwrite `public/images/abdul-moizz.webp` with a cut-out that has a transparent background. It should be portrait, about 2:3, with the head near the top. The same photo is in the link preview, `public/images/og.png` (1200 x 630), so replace that too.

**Replace a project picture:** overwrite the file in `public/images/work/`. Cards use 16:9 (1600 x 900). When real screenshots replace the designs, also remove the "Interface designs shown with sample data" line in `Work.tsx` and `CaseStudyBody.tsx`.

**Add a case study:** add an entry to `content/case-studies.ts` with the same `slug` as the project in `content/projects.ts`. The page, the card link, the sitemap and the "Next case study" link follow from that. Until then the card shows "Ask about this project", which opens WhatsApp.

## Deploy

Import the repository in Vercel. It needs no settings or environment variables. Then add `moizzz.dev` under Domains.

## Fonts

Space Grotesk and Inter are self-hosted under the SIL Open Font License. The license texts are in `app/fonts/`.
