/**
 * Centralized personal data store (single source of truth).
 * Every claim here is backed by the career-intelligence knowledge base.
 */

export const SITE_URL = "https://iamatik.me";

export const personalData = {
  name: "Md. Atikul Islam Atik",
  firstName: "Atikul Islam",
  nickname: "Atik",
  fullName: "Md. Atikul Islam Atik",
  role: "Software Engineer",
  title: "I turn messy business workflows into software that handles real traffic.",
  location: "Dhaka, Bangladesh",
  availability: "Open to local & international roles",
  email: "atik.hasan.dev@gmail.com",
  phone: "+8801790631785",
  github: "https://github.com/atik65",
  linkedin: "https://linkedin.com/in/atik65",
  whatsapp: "https://wa.me/8801790631785",
  resume: "/resume.pdf",
  calendar: "", // add a Cal.com / Calendly link to enable the "Book a call" button

  about: {
    short:
      "Software Engineer with 3+ years building production platforms for tens of thousands of users: consular appointments, expo stall sales, healthcare orders and CRMs.",
    long: [
      "I'm a full-stack software engineer, frontend-leaning, with 3+ years of professional experience shipping production web platforms. I'm strongest in Next.js, React and TypeScript, and I work comfortably on the backend with NestJS, FastAPI and PostgreSQL.",
      "My favourite problems are the ones where two people must never get the same slot or the same stock: timed holds, atomic locks, idempotent payments, state machines. I've built these for an embassy, an education-expo association and a healthcare marketplace.",
      "I also use AI as an engineering tool: an agent-driven delivery workflow with written rules and automated merges, and a pipeline that makes an LLM extract research data and then verifies every value in code.",
    ],
    highlights: [
      "3+ years of professional experience",
      "Full-stack: Next.js, React, NestJS, FastAPI, PostgreSQL",
      "Payments, concurrency control and secure auth",
      "BSc in CSE, CGPA 3.94 (top of batch)",
    ],
  },

  // Proof strip shown under the hero. All values are verified or confirmed by Atik.
  metrics: [
    { value: "36.7k", label: "users on an embassy booking platform" },
    { value: "2,490+", label: "appointments booked in 2.5 months" },
    { value: "৳10M", label: "expo stall sales in 2 days" },
    { value: "242k", label: "visits on a live chauffeur platform" },
  ],

  // Honest, evidence-based depth areas (see capability-pillars in the knowledge base).
  depth: [
    {
      icon: "Network",
      title: "System Design",
      summary:
        "Designing for concurrency, failure and change: holds, locks, state machines and expiry jobs.",
      proof: [
        "Slot and stall holds with atomic capacity checks for an embassy and an expo",
        "15-state medicine order lifecycle with stock holds and automatic refunds",
        "1,734-line PRD, architecture and ERD (~91 entities) for a live healthcare platform",
      ],
    },
    {
      icon: "Database",
      title: "Database Engineering",
      summary:
        "Schemas, migrations and integrity under concurrency in PostgreSQL, MySQL and Redis.",
      proof: [
        "Deadlock-safe FEFO stock reservation with ordered row locks (PostgreSQL)",
        "Row-locked wallet ledger: 22 models, 9 migrations, 95 endpoints (FastAPI)",
        "MongoDB to MySQL (Prisma) migration with zero frontend changes",
      ],
    },
    {
      icon: "CreditCard",
      title: "Payments & Auth",
      summary:
        "Money flows and sessions that survive retries, refreshes and bad networks.",
      proof: [
        "SSLCommerz, bKash, Stripe, PayPal and CyberSource integrations",
        "Idempotency keys across consult, lab, pharmacy and payout payments",
        "Rotation-safe refresh tokens across 5 apps: httpOnly cookies, Web Locks, step-up re-auth",
      ],
    },
    {
      icon: "Bot",
      title: "Agentic AI & AI Engineering",
      summary:
        "AI as a practical tool: orchestrate agents with guardrails, then verify their output in code.",
      proof: [
        "Paper Extractor: headless Claude Code, schema-validated, evidence-quoted output",
        "Agent workflow with AGENTS.md rules and auto-merge: 600+ PRs in ~6 weeks",
        "Parallel Playwright agent lanes that record and subtitle product demos",
      ],
    },
  ],

  skills: {
    Frontend: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "TanStack Query",
      "Redux Toolkit",
      "Zustand",
      "Tailwind CSS",
      "GSAP / Framer Motion",
    ],
    Backend: [
      "NestJS / Fastify",
      "FastAPI",
      "Django (DRF)",
      "Node.js / Express",
      "REST APIs",
      "SSE / WebSockets",
    ],
    Data: [
      "PostgreSQL",
      "MySQL / Prisma",
      "Redis",
      "SQLAlchemy / Alembic",
      "MongoDB (migration)",
    ],
    "Payments & Auth": [
      "SSLCommerz",
      "bKash",
      "Stripe",
      "PayPal",
      "CyberSource",
      "JWT / OAuth",
      "RBAC",
    ],
    Quality: ["Playwright", "Vitest", "pytest"],
    "AI & Agents": [
      "Claude Code agents",
      "Structured LLM output",
      "Validation pipelines",
    ],
    Tooling: ["Docker", "Caddy", "Git / GitHub Actions", "Vercel", "Linux"],
  },

  experience: [
    {
      company: "Soft Valley",
      url: "https://softvalley.net",
      role: "Software Engineer",
      type: "Full-time",
      location: "Banani, Dhaka (On-site)",
      period: "Dec 2025 — Present",
      summary:
        "Primary frontend engineer on government, association, healthcare and CRM products, plus backend modules and system design.",
      achievements: [
        {
          text: "Embassy of Bangladesh, Paris: built the booking site and admin tooling with slot locking and payments; 36.7k users, 2,490+ bookings.",
          project: "embassy-bangladesh-paris",
        },
        {
          text: "Expo stall sales: timed stall holds with atomic Redis capacity checks and SSLCommerz payments; about ৳10M in 2 days.",
          project: "facd-cab-expo-platform",
        },
        {
          text: "Global Doctors: led the frontend of 5 live apps (LiveKit telemedicine, 439 Playwright tests), authored a 1,734-line PRD/ERD and built backend order and finance modules.",
          project: "global-doctors",
        },
        {
          text: "CRM (50+ companies): built a DataTable framework (49 modules migrated) and the Drive module with in-browser DOCX/XLSX editing and a desktop sync client.",
          project: "eduinfinite-crm-drive",
        },
        {
          text: "Agent workflow: AGENTS.md rules, stacked PRs and automated merges; 600+ PRs in about 6 weeks.",
        },
      ],
      skills: ["Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "Redis"],
    },
    {
      company: "Eutropia IT",
      url: "https://eutropia-it.com",
      role: "Software Developer (Frontend)",
      type: "Full-time",
      location: "Dhaka, Bangladesh",
      period: "Aug 2023 — Nov 2025",
      summary:
        "Sole frontend developer on client projects for Australian, UAE and Bangladeshi businesses.",
      achievements: [
        {
          text: "mChauffeur (Australia): owned 100% of the frontend, 40 pages and ~55k lines; 242k visits, 133k unique visitors.",
          project: "mchauffeur",
        },
        {
          text: "Built an 8-step booking wizard with Google Places and Stripe, PayPal and points payments, plus ISR and SEO.",
          project: "mchauffeur",
        },
        {
          text: "Also delivered Monir Home Textile (bKash storefront), Prioritizer Board (Stripe subscriptions), Imperial Homes (CMS) and EU Study Help Center.",
        },
      ],
      skills: ["Next.js", "TypeScript", "Zustand", "Stripe", "Google Maps API", "SEO"],
    },
    {
      company: "Freelance",
      role: "Software Engineer",
      type: "Part-time",
      location: "Remote",
      period: "2025 — 2026",
      summary: "Independent work for clients alongside full-time roles.",
      achievements: [
        {
          text: "Subflix: sole-built FastAPI marketplace backend (95 endpoints, 95 tests) with wallet ledger and SMS-based mobile payment verification.",
        },
        {
          text: "One Direction (Kuwait) and Decolab: Arabic-first RTL storefront and a cinematic GSAP redesign.",
        },
        {
          text: "mChauffeur 2026: CyberSource payments and an agent-readable web layer (llms.txt, WebMCP tools).",
          project: "mchauffeur",
        },
      ],
      skills: ["FastAPI", "PostgreSQL", "Next.js", "i18n / RTL"],
    },
  ],

  education: [
    {
      degree: "BSc in Computer Science & Engineering",
      institution: "University of Asia Pacific",
      period: "2021 — 2025",
      grade: "3.94 / 4.00",
      achievements:
        "6 Vice Chancellor Awards, 2 Dean's Awards. Ranked top of batch.",
      research:
        "Research paper (MediLight) currently under review.",
      details: [
        "Software Engineering",
        "Algorithms",
        "Data Structures",
        "System Analysis",
        "RDBMS",
        "Networking",
        "Operating System",
      ],
    },
    {
      degree: "Higher Secondary Certificate (Science)",
      institution: "New Govt. Degree College, Rajshahi",
      period: "2017 — 2019",
      grade: "5.00 / 5.00",
      details: ["Physics", "Higher Mathematics", "Chemistry"],
    },
  ],

  achievements: [
    {
      title: "Runner-Up - INNOVATEX 2025",
      organization: "National Innovation Competition",
      description:
        "Showcased high-end technical innovation and teamwork in a national hackathon.",
    },
    {
      title: "4th Position - MIST Inventions 4.1",
      organization: "MIST Hackathon 2025",
      description:
        "Developed a rapid prototype for a real-world complex problem under strict time constraints.",
    },
    {
      title: "University Merit Scholarship",
      organization: "University of Asia Pacific",
      description:
        "Awarded for exceptional academic performance across all semesters.",
    },
  ],

  // Space reserved: add real quotes later (LinkedIn recommendations, client notes).
  testimonials: [],
};
