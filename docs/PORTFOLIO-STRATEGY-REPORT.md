# Portfolio Strategy Report: Atik

Date: 2026-12-08
Based on: `career-intelligence` knowledge base (27 project docs, verified metrics, claims registry), the full portfolio source, and a production build (`next build` passes).

---

## 0. TL;DR

Design bhalo, kintu **content ekhono placeholder**. Tomar asol shakti (embassy, FACD-CAB, Global Doctors, CRM Drive, Paper Extractor) portfolio te **ekebarei nai**. Ja ache ta tomar real kajer sathe milchhe na.

| # | Sobcheye boro problem | Impact |
|---|---|---|
| 1 | Featured Work e 3 ta project: stock image (Unsplash/Stitch), `liveLink: "#"`, github = profile link. Tech stack tomar real kajer sathe **mile na** (MNMRidez "React/Express/PostgreSQL", asole Next.js sole-frontend; EU Study "Django/Firebase", asole Next.js SSR) | Interviewer jiggesh korle credibility jabe |
| 2 | Tomar 8+ flagship project (36.7k users, ৳10M in 2 days, 242k visits) **zero mention** | HR tomar asol strength dekhei na |
| 3 | Experience section e shudhu 1 line description, **kono metric nai** | Resume er cheye durbol portfolio |
| 4 | Data inconsistency: Soft Valley start Dec 2025 (KB: Aug 2025), Eutropia end Nov 2025 (KB: Aug 2025), CGPA 3.97 (highlights) vs 3.94 (baki sob jaygay), "2+ years" (KB: 3+) | Resume vs portfolio mismatch = red flag |
| 5 | Services section e "Mobile cross-platform iOS/Android", "Cloud/DevOps/CI-CD" claim: evidence nai | Over-claim, interview e fanse jabe |
| 6 | Contact form **kaj kore na** (`onSubmit = preventDefault`). Nav e `/#portfolio` anchor bhanga | Recruiter message pathaite parbe na |
| 7 | SEO/OG/sitemap nai, project page dynamic (ƒ) render, 1.6MB avatar PNG, plain `<img>` | Link share e preview nai, slow, Google e invisible |

**Good news:** tomar kache already ache: GD demo video (`Global Doctor/demo-video/final-silent.mp4`), ready metrics, ready resume bullets, 27 evidence-backed project doc. Content er 80% ami automate korte pari. Tomar lagbe mainly **permission, screenshot access, ar kichu decision** (Section 8).

---

## 1. Current state audit

### 1.1 Ja bhalo ache (rakhbo)
- Dark + green glassmorphic design, GSAP/Lenis motion, SVG signature, GitHub calendar: memorable, "frontend craft" dekhay.
- Data-driven architecture (`src/data/*`): content change korte animation code chhute hoy na. Eta amader plan er foundation.
- Avatar (white shirt, dark bg) theme er sathe perfect match. Rakhbo, shudhu optimize korbo.
- Build clean, Next 16 + React 19 + React Compiler.

### 1.2 Section-by-section

| Section | Ekhon | Problem | Action |
|---|---|---|---|
| **Hero** | "I am Md. Atikul Islam Atik. A Software Engineer." + "Engineering Scalable/Modern Software Solutions" + generic subtext | Generic. 6 second e kon problem solve kori bujha jay na. Proof nai | Value-prop line + **proof strip** (metrics) + CTA: Resume PDF / Email / Case studies |
| **About** | Generic paragraph, "2+ years", CGPA 3.97/3.94 mismatch | Generic, stale | 3+ years, domains, 4 pillars (System Design, DB, Agentic AI, AI Eng), honest positioning |
| **MyServices** | 5 service card (Frontend, Backend, UI, Mobile, Cloud/DevOps) | Freelancer-agency tone; Mobile/DevOps unsupported. Job-seeker portfolio te "services" weak | **Replace** with "Engineering Depth" (System Design / DB / Payments / Auth / AI) with real proof |
| **MyDevelopmentProcess** | Generic process (plan → develop → deploy → maintain) | Every portfolio e same. Zero differentiation | **Remove** or merge into "How I work" (AGENTS.md workflow, written ADRs, tests-first) |
| **FeaturedWorks** | 3 placeholder cards, "View All Projects" button dead (no onClick) | Fake images, fake links, wrong stacks | **Full rewrite**: 6 flagship + "more" list |
| **ProjectDetails** | Template page: features, tags, 4 Unsplash gallery | No problem/role/decisions/outcome; client component (no per-page SEO) | New case-study template (Section 5) |
| **Skills** | Levels "Expert/Advanced"; Jest/Cypress; GitHub calendar | Levels are self-rated and don't match KB (TS usage mixed, you use Playwright/Vitest/pytest, not Jest/Cypress). Missing NestJS, FastAPI, Redis, LiveKit, SSE etc. | Rebuild from `technical-skills.md`; drop self-rating bars, group by evidence |
| **Experience** | 2 roles, 1 sentence each | No bullets, no metrics, dates wrong | Use verified bullets from `resume-master.tex` + project links |
| **Education** | OK | Mismatch CGPA | Fix to 3.94, keep awards/hackathons, add MediLight research line (once publication status is final) |
| **Contact** | Pretty form, no backend | Doesn't work | Real form (API route + email service), plus mailto, WhatsApp, Cal link |
| **Footer** | EyeTracking easter egg | Fine | Keep. Add resume + LinkedIn |
| **Navbar** | 9 anchors | `#portfolio` id nai; `NAV_ITEMS` e `/contact-us` route nai (unused file?) | Trim to 6: Work, Experience, Skills, About, Contact, Resume |

---

## 2. Positioning: HR ke ki bujhate hobe

HR/recruiter prothom 6-10 second e decide kore. Tarpor hiring manager 2-3 minute dekhe. Tarpor interviewer tomar project niye deep jiggesh kore. Portfolio ke ei 3 stage e serve korte hobe:

| Stage | Reader | Ki khoje | Portfolio te ki thakbe |
|---|---|---|---|
| 1. Scan (10s) | HR / recruiter | Role match, years, real company, scale | Hero: title + 3+ yrs + proof strip (36.7k users · 2,490+ bookings · ৳10M/2 days · 242k visits) |
| 2. Evaluate (3 min) | Hiring manager | Ownership, complexity, shipped products | 6 case study card, experience bullets, visuals/video |
| 3. Verify (interview) | Tech interviewer | Depth, trade-offs, honesty | Case study "Key decisions", diagrams, ADR-like notes, GitHub (public repos) |

### Recommended headline
> **Software Engineer. I turn messy business workflows into software that handles real traffic: slot booking, payments, healthcare orders, CRMs.**
> 3+ years · Next.js / React / NestJS / FastAPI / PostgreSQL · AI-assisted engineering

(Resume er pillar gulor sathe consistent. Final wording amra target role dekhe thik korbo, Section 8 Q1.)

### Four pillars: portfolio te kothay
`capability-pillars.md` onujayi: System Design (strong), Database Engineering (strong), Agentic AI (good, practitioner), AI Engineering (good, narrow). Portfolio te ekta "Engineering Depth" section hobe, 4 card, protiti te 1 ta real proof (neeche), **limit ke respect kore** (no "AI Engineer", no "architected GD platform", no distributed-systems scale claim).

### Ja portfolio te claim korbe na (KB er "do not claim")
- "Senior / Lead / Architect", "AI Engineer/ML Engineer"
- Kubernetes/AWS/GCP, CI/CD ownership, mobile app dev, load-test numbers
- Global Doctors e "architected the platform" (scaffold/RLS foundation onner)
- Not-your-work list: study-breeze, glassmor-dashboard, embassy_bd, FACD Accounting, CRM multi-tenancy, etc.
- "50+ companies" shudhu CRM/Drive er sathe, EduInfinite er sathe na.

---

## 3. Proposed new structure

```
Navbar (Work · Experience · Skills · About · Contact · [Resume])
1. Hero            : value prop + proof strip + CTAs (+ optional 60s intro video)
2. Selected Work   : 6 flagship cards (real visuals) + "More projects" compact list
3. Engineering Depth (new): System Design · Database · Payments & Auth · Agentic AI/AI Eng
4. Experience      : Soft Valley, Eutropia, Freelance with metric bullets → link to case studies
5. Skills          : grouped, evidence-based (no % bars), GitHub calendar rakhbo
6. About           : story + education + achievements (hackathons, awards)
7. Contact         : working form + email + WhatsApp + calendar link
Footer
```
`/projects/[slug]`: full case study (SSG + metadata + OG image).
Optional later: `/uses`, `/writing` (1-2 deep-dive posts, ex: "How we prevented double stall booking").

---

## 4. Project selection: kon project kothay, kivabe

### 4.1 Featured (6) + "More"

| Priority | Project | Headline metric (verified/confirmed) | Why it's featured | Ownership wording |
|---|---|---|---|---|
| 1 | **Embassy of Bangladesh, Paris** (consular booking + CMS + kiosk/queue) | 36.7k users, 2,490+ bookings in 2.5 mo, 3 languages, 87 CMS editors on one engine | Gov't scale, real-world workflow, slot locking | Website: sole; admin: primary |
| 2 | **FACD-CAB Expo Platform** (stall map, timed holds, SSLCommerz) | ~৳10M in 2 days; 86.2k users; 86 stalls | Highest-impact business number, concurrency story | Primary (frontends) |
| 3 | **Global Doctors** (5 apps + backend modules + design pack) | ~213 routes, 439 Playwright tests, 1,734-line PRD/ERD, 15-state order lifecycle | Biggest breadth: frontend + backend + system design | Frontend primary; backend major contributor; design doc sole |
| 4 | **mChauffeur** (Australia) | 242k visits, 133k unique; 8-step wizard; 5 payment methods | Public live product, SEO/ISR, you own 100% frontend | Sole frontend |
| 5 | **EduInfinite CRM + Website + CRM Drive** | 49 modules on DataTable framework; ~13k lines duplicate code targeted; CRM Drive ~1,780 tests; 50+ companies (CRM platform) | Architecture/refactoring + desktop sync | Primary / major |
| 6 | **Paper Extractor** (agentic LLM pipeline) | 125 papers, 4,716 verified cell writes, 219 tests | Your AI differentiator, personal & **can be public** | Sole |

**More (compact list):** DPSS / Subflix (95 endpoints, FastAPI), One Direction (RTL e-commerce), Creative Education (Mongo→MySQL migration), Skillscaper, Monir Home Textile (bKash), Prioritizer Board, FastAPI template, Starter templates.

**Remove from featured:** MNMRidez (= mChauffeur; replace), EU Study Help Center and MonirHomeTextile (move to "More", correct stack info). `personal-portfolio`, `llm-token-cost-estimator`, `ai-engineering-experiments`, `ghor-ghor-find`: do not feature.

### 4.2 Case study template (har project page e)

1. **One-line outcome** + metric chips
2. **Context**: client/domain, why it was hard (2-3 lines)
3. **My role & ownership** (honest: sole/primary/major)
4. **Hero visual** (video loop or browser-framed screenshot)
5. **3-4 Key engineering decisions**, each: problem → decision → trade-off → result
   - e.g. Embassy: "Two people can't get the same slot": slot hold + capacity admin; FACD: Redis Lua atomic capacity check + 60s→5min hold + expiry job; GD: FEFO stock reserve with ordered row locks
6. **Diagram** (architecture / state machine / sequence): see 5.3
7. **Gallery** (4-6 shots, captioned)
8. **Stack** (real, from KB)
9. **Links**: Live (if public) / "Private repo, walkthrough on request"
10. **Next project** navigation

---

## 5. Visuals: kothay ki deya uchit

### 5.1 Asset inventory (ja ekhon disk e ache)
| Asset | Path | Usable? |
|---|---|---|
| GD demo video (silent + with voice, 14+ scene recordings) | `D:\ATIK\Global Doctor\demo-video\final-silent.mp4`, `final-with-voice.mp4`, `out/*/scene.webm` | **Yes**: shurur jonno shobcheye boro win. Check kore PII/test data clean ki na |
| Embassy banner video | `FRANCE-EMBASSY/french-embassy/public/bg_banner_video.mp4` | Marginal (site asset) |
| EduInfinite mobile mockup | `EDU INFINITE/eduinfinite-website/public/eduinf-mobile-mockup.png` | Maybe |
| Playwright test videos (EduInfinite) | `playwright-report/*.webm` | Not polished |
| Real screenshots of Embassy / FACD-CAB / mChauffeur / CRM Drive / Paper Extractor | **Nai** | Capture korte hobe |
| Avatar | `public/images/my_avatar.png` (1.6 MB) | Good; compress to WebP ~120KB |

### 5.2 Per-project visual plan

| Project | Hero | Gallery (4-6) | Video (15-30s, silent loop, <3MB) | Diagram | Capture source |
|---|---|---|---|---|---|
| Embassy | Booking wizard step | Trilingual CMS home, multi-applicant form, **check-in kiosk**, **queue display board**, admin slot/capacity grid | Wizard → confirmation → kiosk token | Slot hold / capacity sequence | Public site (live), admin = seed data/staging |
| FACD-CAB | **Stall map** with holds | Membership onboarding, event ticket, admin | Select stall → hold timer → SSLCommerz | Hold/expiry state machine | Live site + staging login |
| Global Doctors | Patient portal overview | Telemedicine (LiveKit), lab/hospital/doctor/admin portal, EN/BN | **Existing `final-silent.mp4`** (trim to 30s + keep full on YouTube unlisted) | **ERD excerpt + 15-state order lifecycle** | Already recorded |
| mChauffeur | Booking wizard (Maps autocomplete) | Fleet, payment step, mobile view, Lighthouse score | Wizard flow | Payment methods flow | Public live site (mchauffeur.com.au) |
| EduInfinite / CRM Drive | DataTable module | Application wizard (website), Drive DOCX editor, Electron app | Edit doc → sync | **3-way sync planner** diagram | Staging / local |
| Paper Extractor | Streamlit review UI | CLI run, validation error → retry, approved cells | Terminal GIF | Pipeline diagram (LLM → schema → PDF verify → human) | Local run (sample paper, not real research data) |

### 5.3 Diagrams: portfolio er secret weapon
Screenshot sobai dey. **Diagram** dile hiring manager bujhe tumi *design* kori. Mermaid → SVG, dark theme match kore. I can generate all of these from KB + code:
1. Slot/stall hold sequence (Embassy / FACD)
2. Medicine order 15-state lifecycle (GD)
3. GD ERD excerpt (9 domains)
4. 3-way sync planner (CRM Drive)
5. Paper Extractor pipeline
6. Auth refresh rotation (httpOnly cookie + Web Locks)

### 5.4 Technical spec for media
- Video: MP4 (H.264) + WebM, 1280×720, 15-30s, no audio, `<video muted loop playsinline preload="none" poster>`; lazy-load on scroll.
- Images: WebP/AVIF, `next/image`, width ≤1600, ~100-200KB each, browser frame mockup.
- **Privacy:** Real applicant data (embassy), patient data (GD), member data (FACD) **kokhono screenshot e jabe na**. Use seed/test data or blur. Check URLs/API keys/emails in browser bar and devtools.
- Aspect ratio consistent (16:10).

### 5.5 Personal visuals
- Hero/About: current avatar fine. Optionally 1 casual "at work" photo.
- **60-90s intro video (Loom/phone)**: "Ami Atik, ei 3 ta project e ami ki korechi". HR der kache highest-conversion asset, especially for international roles. Optional but strongly recommended.

---

## 6. Content rewrite (data fixes: I will apply)

### 6.1 Facts to reconcile (need your confirmation: Section 8 Q4)
| Field | Portfolio now | KB / Resume | Proposed |
|---|---|---|---|
| Soft Valley start | Dec 2025 | Aug 2025 | Aug 2025 – Present |
| Eutropia end | Nov 2025 | Aug 2025 | Aug 2023 – Aug 2025 |
| Eutropia title | Frontend Engineer | Software Developer (Frontend) | Match resume |
| Experience | 2+ years | 3+ years (3y 4m) | 3+ years |
| CGPA | 3.97 (About highlights) & 3.94 | 3.94 | 3.94 |
| Domain | atik-dev.vercel.app (README) | iamatik.me (resume) | Pick one canonical + redirect |
| Resume link | Google Drive | `resume-master.tex` | Self-hosted `/resume.pdf` |

### 6.2 Experience bullets (verified, from `resume-master.tex`)
**Soft Valley: Software Engineer (Aug 2025 – Present)**
- Embassy of Bangladesh, Paris: slot locking and payments; 36.7k users, 2,490+ bookings.
- Expo stall sales: atomic Redis stall holds + SSLCommerz; ~৳10M in 2 days.
- Global Doctors: led frontend of 5 live apps, LiveKit telemedicine, 439 Playwright tests; 1,734-line PRD/architecture/ERD; backend modules (15-state order lifecycle).
- CRM (50+ companies): DataTable framework (49 modules migrated) + Drive module.
- Agent workflow: AGENTS.md rules + auto-merge, 600+ PRs in ~6 weeks.

**Eutropia IT: Software Developer (Frontend) (Aug 2023 – Aug 2025)**
- mChauffeur (Australia): sole frontend owner; 242k visits / 133k unique; 8-step booking wizard, Stripe/PayPal/points.
- Also: Monir Home Textile (bKash), Prioritizer Board (Stripe subscriptions), Imperial Homes (CMS), EU Study Help Center.

**Freelance (2025-2026):** One Direction (Kuwait, Arabic RTL), Decolab, Subflix DPSS (FastAPI, 95 endpoints), mChauffeur 2026 (CyberSource, agent-ready web).

### 6.3 Skills (evidence-based grouping)
- **Frontend:** React, Next.js, TypeScript/JavaScript, TanStack Query, Redux Toolkit, Zustand, Tailwind, GSAP
- **Backend:** NestJS/Fastify, FastAPI, Django, Node/Express, REST, SSE/WebSockets
- **Data:** PostgreSQL (locking, migrations, ERD), MySQL/Prisma, Redis, MongoDB (migration source), SQLite
- **Payments & Auth:** SSLCommerz, bKash, Stripe, CyberSource, PayPal; JWT/refresh rotation, RBAC
- **Quality:** Playwright, Vitest, pytest
- **AI / Agentic:** Claude Code agents, structured LLM output, validation pipelines
- **Ops:** Docker, Caddy, Vercel, GitHub Actions (Docker builds)
Drop "Expert/Advanced" bars (self-rated, can't be defended). Use "years + where used" instead.

### 6.4 Remove / Reword
- Services: "Mobile apps (iOS/Android)", "Cloud & DevOps" → delete.
- Process section → remove (or 3-line "How I work").
- "Transforming ideas into scalable apps" generic lines → concrete.

---

## 7. Technical optimization

### P0 (before sharing portfolio with anyone)
1. **Contact form** kaj korano: Next route handler + Resend/Formspree/Web3Forms, validation, spam honeypot, success/error toast. (Needs API key: Q7)
2. **Broken nav**: `/#portfolio` id → fix; "View All Projects" button dead → link to `/projects`.
3. **Remove placeholder data** (stock images, `#` links, wrong stacks).
4. Fix data inconsistencies (6.1).
5. Self-hosted **resume.pdf** + download tracking.

### P1 (SEO / performance)
6. `generateMetadata` + `generateStaticParams` for `/projects/[slug]` (server component, SSG; ekhon ƒ dynamic + client component).
7. OG/Twitter image (`opengraph-image.js`), `sitemap.js`, `robots.js`, canonical URL, JSON-LD (`Person`), proper title/description with role keywords.
8. Images: `next/image` everywhere (FeaturedWorks, ProjectDetails use raw `<img>`), avatar → WebP (1.6MB → ~100KB), remote hosts only via `images.remotePatterns` (will be gone after local assets).
9. Fonts: Space Grotesk is loaded twice (next/font + `<link>`), Material Symbols via CDN: use next/font once, switch to lucide (already installed) and drop Material Symbols.
10. Lighthouse run (mobile): target Performance ≥90, A11y ≥95, SEO 100. GSAP hero parallax + Lenis on low-end phone ke check.
11. `prefers-reduced-motion` support for GSAP/Lenis/EyeTracking; keyboard focus states, alt texts, color contrast on `text-white/40` (likely fails WCAG AA on black).
12. Lazy-load videos/heavy sections; poster images.

### P2 (hygiene)
13. **Dependency cleanup**: starter leftovers (Formik/yup/zod/jodit-react/react-advanced-cropper/crypto-js/axios/js-cookie/zustand/react-query/`@tailwindcss/vite`/`@shadcn/ui` etc.). Many `components/common/*` are unused. Smaller install, clearer repo; `package.json` name `next-website-starter` → `portfolio`.
14. `proxy.js` has leftover auth-route logic (`/profile`, `/login`): irrelevant to a portfolio, remove.
15. README: says Next 15 (actual 16) and "portfolio-2026"; update with real screenshots.
16. Analytics (Plausible/Umami or Vercel Analytics) + event on "Resume download", "Contact submit", "Case study view": so you know which project HR opens.
17. Dark-only `className="dark"` is fine (design identity); skip theme toggle.
18. A custom 404 and `/projects` index page.

### P3 (nice to have)
19. `/for/frontend`, `/for/fullstack`, `/for/ai` landing variants that reorder featured projects (use in each application link).
20. `/writing`: 1-2 engineering posts (hold/lock design, FEFO locking, agent workflow).
21. Bangla toggle (only if targeting BD-local roles heavily).

---

## 8. Automation split

### 8.1 Ami (Claude) kore dite pari, tumi shudhu review korbe
| Task | How |
|---|---|
| Rewrite `personalData.js`, `projects.js` from KB (6 flagship + more) with correct stacks/metrics | KB → data files; keep single-source-of-truth |
| New case-study template + 6 case study pages (copy, decisions, metrics, honest ownership) | From `projects/*.md` |
| New Hero (proof strip), Engineering Depth, Experience bullets, Skills, About | Edit `src/views/home/*` |
| Remove Services/Process, fix nav, fix dead buttons | |
| Mermaid → SVG diagrams (6) in site theme | From KB + code |
| SEO: metadata, OG image, sitemap, robots, JSON-LD | |
| `next/image`, WebP conversion, font cleanup, dependency + dead-code cleanup | |
| Contact form route handler (once you pick a service) | |
| **Playwright script** to capture screenshots/video from public live sites (mchauffeur.com.au, embassy public site, FACD-CAB public site, GD website), with consistent viewport + browser frame + compression | |
| Compress/trim GD demo video → portfolio-ready 30s loop (ffmpeg) | |
| Lighthouse/a11y audit + fixes | |
| Script to **sync KB → portfolio data** so future projects update automatically (`/career-intelligence` update → portfolio) | |
| Per-application tailoring: suggest which 3 projects/deep-links to put in each resume/cover letter | Extends existing skill |
| Resume PDF compile | Need TeX engine (MiKTeX/Tectonic) or you do Overleaf |

### 8.2 Tomar help lagbe (blocking items)
| # | Item | Why | Priority |
|---|---|---|---|
| Q1 | **Target role**: Frontend vs Full-stack vs AI-apps? (Recommended: Full-stack, frontend-leaning, AI as differentiator) and Local vs International? | Decides hero wording and project order | P0 |
| Q2 | **Permission to show** each project's screenshots, client name, and metrics publicly. Check with Soft Valley (Embassy, FACD-CAB, Global Doctors, CRM), Eutropia clients (mChauffeur), freelance clients (One Direction, Subflix). Government project (Embassy) especially. | Employer owns the work; NDA risk | P0 |
| Q3 | **Which products are publicly live** + URLs. Test/staging logins (admin panels) + seed data, or you record admin screens yourself | Screenshots of admin/internal screens | P0 |
| Q4 | Confirm facts: Soft Valley start (Aug vs Dec 2025), Eutropia end (Aug vs Nov 2025), CGPA 3.94, title wording, MediLight publication status | Consistency | P0 |
| Q5 | Canonical **domain** (iamatik.me vs atik-dev.vercel.app) + DNS access | Resume link, SEO, OG | P0 |
| Q6 | Final **resume PDF** (or OK to compile `resume-master.tex`) | Download button | P0 |
| Q7 | Contact form service account/API key (Resend / Formspree / Web3Forms), which email receives messages | Form | P1 |
| Q8 | Analytics screenshots (GA) for 36.7k / 86.2k / 242k: **private proof**, keep ready; also OK to show publicly? | Interview proof | P1 |
| Q9 | **Make public** (sanitized) repos: Paper Extractor (check no real research data/secrets), FastAPI template, Next starter, this portfolio. Update GitHub profile README + pin 4-6 repos | HR clicks GitHub; today most work is private so pinned repos are the only "code" they can read | P1 |
| Q10 | 2-3 **testimonials / LinkedIn recommendations** (Soft Valley lead, Eutropia lead, mChauffeur or One Direction client) | Social proof; huge for HR | P1 |
| Q11 | Optional: 60-90s intro video; casual photo | Conversion | P2 |
| Q12 | Optional: Calendly/Cal.com link | "Book a call" CTA | P2 |
| Q13 | LinkedIn: align headline/about/featured with portfolio (I can draft text) | Recruiters see LinkedIn first | P1 |

---

## 9. Execution plan

| Phase | Work | Who | Est. |
|---|---|---|---|
| **0. Decisions** | Q1-Q6 answers | You | 30-60 min |
| **1. Truth pass** | Fix data (6.1), rewrite `personalData.js` + `projects.js` with real 6 projects, remove Services/Process, fix nav/buttons, SEO basics | Me | 1 session |
| **2. Case studies** | Template + 6 pages + diagrams (text + SVG), placeholders for visuals | Me | 1-2 sessions |
| **3. Visuals** | Playwright capture from live sites, trim GD video, you supply admin/staging captures + permission | Me + You | 1 session + your input |
| **4. Functional/perf** | Contact form, next/image, fonts, dependency cleanup, Lighthouse, a11y, analytics | Me (+ your API key) | 1 session |
| **5. Distribution** | Public GitHub repos + README, LinkedIn text, deep-linked resume, `/for/*` variants, testimonials | Me + You | 1 session |

Phase 1 + 2 e tomar vison input charai kaj kore deya jay. Visuals (phase 3) hocche **sobcheye boro HR impact**, tai Q2/Q3 age clear korle bhalo.

---

## 10. Interview e kivabe portfolio kaje lagbe

- Resume er protiti project bullet er sathe **deep link** (`iamatik.me/projects/embassy`). Interviewer link e giye diagram + decisions dekhe prostut thake.
- Interview er age: portfolio ta shared screen e kholo; "Key engineering decisions" section tai tomar **talking script** (STAR format ready). I can generate a one-page **interview cheat-sheet per project** from KB: problem, your role, 3 decisions, trade-offs, metrics, "what I'd do differently", likely questions, and the honest weakness answer (e.g., no load-test numbers, backend = major contributor not architect).
- Gaps stay honest: KB already lists them (no CI/CD ownership, no cloud-native, TS mixed). Portfolio should never contradict that.

---

## 11. Immediate next step (recommended)

Reply with answers to **Q1, Q4, Q5** (short) ar bolo ami **Phase 1 (truth pass)** shuru kori. Eta tomar permission/visual dependency chhara ekhoni kora jay ar portfolio er sobcheye bhoyonkor problemgulo (fake projects, wrong stacks, broken nav, dead form data) fix kore dibe.
