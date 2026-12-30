# moizzz.dev

Portfolio of Abdul Moizz, AI engineer and full-stack developer. A static site with no build step.

- `public/index.html`: the whole site (text, styles and script). The Projects page is the `#projects` view in the same file.
- `public/d/`: the 159 frames of the background animation, played by scroll position. Phones load every second frame.
- `public/ui/`: interface designs for the projects, with sample data. Replace a file with a real screenshot of the same name (1760 x 1020) when you have one.
- `vercel.json`: tells Vercel to serve `public/` as it is, plus security headers and redirects from the old `/work/...` pages.

Run it locally with `npx serve public`. Every push to `main` goes live on moizzz.dev through Vercel.
