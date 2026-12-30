# Sambhav Sinha — portfolio

Single-page portfolio. React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion. Zero hosting cost on GitHub Pages.

## Edit content

All text lives in `src/data.ts` (profile, stats, about, experience, projects, skills, achievements, education, nav). The resume PDF is `public/Sambhav_Sinha_Resume.pdf`; replace the file to update the download.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve dist/ on http://localhost:4173
```

## Deploy for free (GitHub Pages)

The site is published from the `gh-pages` branch (no GitHub Actions runners needed). One command builds and pushes it:

```bash
npm run deploy
```

One-time setup, already done: repo `SimpleSheep03.github.io`, and in **Settings → Pages** the source is "Deploy from a branch", branch `gh-pages`, folder `/ (root)`. The site is at https://simplesheep03.github.io/. Each `npm run deploy` goes live within a minute or two.

Keep committing source changes to `main` as usual; `gh-pages` only ever holds the built files.

### Custom domain (optional, also free apart from the domain itself)

Add a `CNAME` file in `public/` containing the domain, and point the domain's DNS at GitHub Pages.

### Alternative free hosts

Vercel, Netlify and Cloudflare Pages all deploy a Vite site for free: import the repo, build command `npm run build`, output `dist`.
