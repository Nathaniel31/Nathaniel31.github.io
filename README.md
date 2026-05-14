# nathaniel-im

Personal site for Nathaniel Im — built with Next.js 14 (App Router) + Tailwind, statically exported for GitHub Pages.

## Local dev

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Build

```bash
npm run build
# static output in ./out
```

## Placeholders to fill in

Search the code for `TODO` or `[...]` — these are the spots you should fill in:

- `app/page.tsx` — swap the `[photo]` box for `<Image src="/profile.jpg" ... />` once you drop a photo into `public/profile.jpg`.
- `app/about/page.tsx` — school, graduation year, awards, CV PDF.
- `app/contact/page.tsx` — email, GitHub, LinkedIn, school.
- `app/research/page.tsx` and `app/research/wisafe/page.tsx` — add GitHub repo link when the code is public.
- `public/documents/cv.pdf` — drop your CV here and uncomment the link in About.

## Deploy to GitHub Pages

1. Create a new repo (e.g. `nathaniel-im.github.io` for a user site, or `personal-site` for a project site).
2. Push this directory to that repo.
3. In repo **Settings → Pages**, set **Source = GitHub Actions**.
4. If the repo is **not** a user-root site (`<user>.github.io`), go to **Settings → Secrets and variables → Actions → Variables** and add a repository variable:
   - Name: `NEXT_PUBLIC_BASE_PATH`
   - Value: `/your-repo-name` (leading slash, no trailing slash)
5. Push to `main` — the workflow in `.github/workflows/deploy.yml` builds and publishes.

### Custom domain

Add a `CNAME` file to `public/` with the domain, e.g.:

```
public/CNAME
```

```
nathanielim.com
```

…and configure DNS per GitHub&apos;s docs. Leave `NEXT_PUBLIC_BASE_PATH` unset in that case.

## Structure

```
app/
  page.tsx              home
  research/
    page.tsx            research index
    wisafe/page.tsx     WiSafe full write-up
  about/page.tsx
  contact/page.tsx
components/
  Nav.tsx · Footer.tsx
public/
  figures/              copied from _ISEF/figures
  documents/            wisafe_paper.pdf, wisafe_poster.pdf
```
