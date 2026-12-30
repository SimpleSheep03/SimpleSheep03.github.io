# Sambhav Sinha — portfolio

Single-page portfolio. React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion. Zero hosting cost on GitHub Pages.

## Edit content

Facts live in `src/data.ts` (profile, experience, projects, skills, achievements, education). The five chapters, their headlines and what each shows are in `src/chapters.tsx`. The resume PDF is `public/Sambhav_Sinha_Resume.pdf`; replace the file to update the download.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve dist/ on http://localhost:4173
```

## Deploy for free (GitHub Pages)

Two ways to publish, both free:

1. **Automatic (current setup).** Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and deploys it. Pages source in **Settings → Pages** is "GitHub Actions". Live at https://simplesheep03.github.io/.
2. **Manual fallback.** If an Actions run sits in "queued" for a long time, run `npm run deploy`: it builds and pushes `dist/` to the `gh-pages` branch. To make that branch the source, set **Settings → Pages → Source** to "Deploy from a branch", branch `gh-pages`, folder `/ (root)`.

### Custom domain (optional, also free apart from the domain itself)

Add a `CNAME` file in `public/` containing the domain, and point the domain's DNS at GitHub Pages.

### Alternative free hosts

Vercel, Netlify and Cloudflare Pages all deploy a Vite site for free: import the repo, build command `npm run build`, output `dist`.
