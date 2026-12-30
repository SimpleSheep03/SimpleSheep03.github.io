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

1. Create a public GitHub repo named exactly `SimpleSheep03.github.io` (your username + `.github.io`). That makes the site live at `https://simplesheep03.github.io/` with no path prefix.
2. Push this folder to it (`main` branch):
   ```bash
   git remote add origin https://github.com/SimpleSheep03/SimpleSheep03.github.io.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`. First deploy takes about a minute.

If you would rather use a project repo (for example `portfolio`), set `base: "/portfolio/"` in `vite.config.ts` and the site will be at `https://simplesheep03.github.io/portfolio/`.

### Custom domain (optional, also free apart from the domain itself)

Add a `CNAME` file in `public/` containing the domain, and point the domain's DNS at GitHub Pages.

### Alternative free hosts

Vercel, Netlify and Cloudflare Pages all deploy a Vite site for free: import the repo, build command `npm run build`, output `dist`.
