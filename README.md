# Atik: Portfolio

Personal portfolio of **Md. Atikul Islam Atik**, full-stack software engineer. Live at [iamatik.me](https://iamatik.me).

Built with Next.js 16 (App Router, static generation), React 19, Tailwind CSS 4, GSAP and Lenis.

## Structure

```
src/app/                 routes, metadata, sitemap, robots, OG image
src/views/home/          home sections (Hero, FeaturedWorks, EngineeringDepth, ...) and the case-study page
src/components/portfolio ProjectVisual, FlowDiagram
src/data/                single source of truth: personalData.js, projects.js
public/images/projects/  screenshots per project (WebP)
public/videos/           silent demo loops
public/resume.pdf        generated from resume/resume.html
scripts/                 capture-screenshots.mjs, make-demo-clip.py, build-resume.mjs
```

All content lives in `src/data/`. Add a project by adding an entry to `projects.js`; the case-study page, sitemap and cards are generated from it.

## Develop

```bash
pnpm install
pnpm dev
```

Copy `demo.env` to `.env.local`. The contact form sends through `/api/contact` using [Resend](https://resend.com): verify the `iamatik.me` domain, then set `RESEND_API_KEY` (and optionally `CONTACT_FROM` / `CONTACT_TO`). Without a key the form opens the visitor's mail client.

## Maintenance scripts

```bash
# screenshots from public live sites (needs playwright-core + a Chromium build)
CHROME_PATH=/path/to/chrome node scripts/capture-screenshots.mjs [project-slug]

# resume PDF from resume/resume.html
CHROME_PATH=/path/to/chrome node scripts/build-resume.mjs

# short silent highlight loop from a long screen recording (PyAV + Pillow)
python scripts/make-demo-clip.py in.mp4 public/videos/out.mp4 poster.jpg 60:12 200:12
```

Only capture public pages. Never commit screenshots that show real user, patient or applicant data.
