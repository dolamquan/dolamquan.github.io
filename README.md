# Quan Do — personal site

Next.js (static export). All content lives in `lib/content.ts`.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the static site to out/
```

## Adding the headshot

Save a portrait as `public/headshot.jpg` (4:5, at least 600×750) and rebuild. The "About" section shows it automatically; without the file, the section stays text-only.

## Updating the CV

Replace `public/QuanDo_CV.pdf`. The site links to it from the chip's "Download CV" pin and the footer.

## Deploying

`out/` is plain HTML/CSS/JS. Any static host works:

- **Vercel / Netlify:** import the repo; build command `npm run build`, output directory `out`.
- **GitHub Pages at `dolamquan.github.io`:** push the contents of `out/` to the Pages branch (`public/.nojekyll` is already included so `_next/` is served).
