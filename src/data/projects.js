/**
 * Case-study data. Every number comes from the career-intelligence knowledge base
 * (verified from code/git, or confirmed by Atik). Ownership wording is deliberately honest.
 * Images live in /public/images/projects/<slug>/ (see scripts/capture-screenshots.mjs).
 */

const img = (slug, name, caption) => ({
  src: `/images/projects/${slug}/${name}.webp`,
  caption,
});

export const projects = [
  {
    slug: "embassy-bangladesh-paris",
    title: "Embassy of Bangladesh, Paris",
    kind: "Consular appointment platform",
    tagline:
      "Online booking, on-site check-in and a trilingual CMS for a busy embassy, replacing walk-in queues.",
    period: "Dec 2025 – Jul 2026",
    employer: "Soft Valley",
    role: "Frontend lead",
    ownership:
      "Sole author of the public website; primary author of the admin and on-site operations panel.",
    live: "",
    privateRepo: true,
    metrics: [
      { value: "43.7k", label: "unique users" },
      { value: "2,490+", label: "bookings" },
      { value: "3", label: "languages (EN / BN / FR)" },
      { value: "87", label: "CMS editors, one form engine" },
    ],
    context:
      "Passport, NID, visa, attestation and other consular services were handled by walk-in. The embassy needed online booking with controlled daily capacity per service desk, an orderly on-site queue, and a way for staff to edit official content without developers.",
    decisions: [
      {
        title: "Multi-applicant, multi-service booking with one slot per service",
        problem:
          "One application can include several people, each needing several services, each with its own time slot and document set. The form shape is unknown until categories are chosen.",
        decision:
          "Indexed field names and a yup schema generated at runtime from the selected categories, de-duplicating required documents across services. Slot count is tied to the number of selected services.",
        result:
          "One wizard serves both logged-in and guest (phone + date of birth) users through a shared API layer.",
      },
      {
        title: "Competing for scarce slots",
        problem:
          "Many applicants chase a small daily capacity, and long forms make stale selections likely.",
        decision:
          "Reserve on click with a visible 10-minute hold countdown that auto-releases and refetches availability, disabled slots with explanations, Turnstile bot protection and a booking-first site mode.",
        result:
          "Slots are held while people fill in documents instead of failing at the final submit.",
      },
      {
        title: "A fully CMS-editable government site in three languages",
        problem:
          "Dozens of different official pages (fee tables, guides, officer lists, news) had to be editable by staff.",
        decision:
          "One schema-driven form engine in the admin (tables, nested and repeatable nodes, rich text, per-language save) and a catch-all route plus component registry on the website.",
        result:
          "87 editors run on a single engine, and a page added in the admin appears on the site without a deploy.",
      },
      {
        title: "On-site kiosk, thermal tokens and queue display",
        problem:
          "The embassy needed self check-in, printed tokens, desk queues and a lobby board.",
        decision:
          "A Zustand state machine for the kiosk (QR scan or phone lookup, then person selection, then token), 80 mm thermal slips with Code128 barcodes, and a display board with bell and speech announcements.",
        result: "Walk-in handling became a managed queue.",
      },
    ],
    diagram: {
      title: "Slot hold flow",
      caption:
        "A slot is reserved the moment it is clicked, so it cannot be double-booked while the applicant uploads documents.",
      type: "flow",
      steps: [
        { label: "Pick services", note: "per applicant" },
        { label: "Click a slot", note: "reserve call" },
        { label: "10-min hold", note: "countdown shown" },
        { label: "Upload documents", note: "per applicant" },
        { label: "Submit", note: "booking confirmed" },
        { label: "Expired?", note: "release and refetch" },
      ],
    },
    stack: [
      "Next.js 16",
      "React 19",
      "Vite",
      "TanStack Query",
      "Zustand",
      "next-intl",
      "Yup",
      "dnd-kit",
      "Docker",
    ],
    gallery: [
      img("embassy-bangladesh-paris", "appointments", "Appointments list (applicant names blurred)"),
      img("embassy-bangladesh-paris", "slots", "Slot management: working days, office hours, off-days and special on-days"),
      img("embassy-bangladesh-paris", "kiosk", "Self-service check-in kiosk"),
      img("embassy-bangladesh-paris", "display-board", "Lobby display board with live queue"),
      img("embassy-bangladesh-paris", "service-desk", "Service desk: call next, recall, waiting queue"),
      img("embassy-bangladesh-paris", "cms", "Schema-driven CMS for every public page"),
      img("embassy-bangladesh-paris", "categories", "Service categories and required documents"),
    ],
    cover: "slots",
    analytics: {
      src: "/images/projects/embassy-bangladesh-paris/analytics-clarity.webp",
      alt: "Microsoft Clarity users overview: 43,666 unique users, 43,072 new-user sessions and 1,772 returning-user sessions",
      caption:
        "Microsoft Clarity users overview for the appointment website: 43,666 unique users across 44,844 sessions, 96% from new visitors.",
    },
    video: "/videos/embassy-kiosk-demo.mp4",
    videoPoster: "/images/projects/embassy-bangladesh-paris/kiosk-poster.jpg",
    videoCaption:
      "Self-service check-in kiosk: QR scan, appointment selection, token slip, and walk-in instant appointment. Test data only.",
  },

  {
    slug: "facd-cab-expo-platform",
    title: "FACD-CAB Expo Platform",
    kind: "Association platform with live stall booking",
    tagline:
      "An interactive expo floor plan where exhibitors hold and buy stalls in real time, plus memberships, events and tickets.",
    period: "Dec 2025 – 2026",
    employer: "Soft Valley",
    role: "Primary frontend engineer",
    ownership:
      "Scaffolded and built the public website, member portal and admin panel. The backend and the accounting panel were team builds.",
    live: "https://www.facdcab.org",
    privateRepo: true,
    metrics: [
      { value: "~৳10M", label: "stall sales in 2 days" },
      { value: "86", label: "stalls, all booked" },
      { value: "99.2k", label: "unique users" },
      { value: "113.9k", label: "sessions" },
    ],
    context:
      "A Bangladeshi association of education consultancies needed to replace a legacy Django site and sell expo stalls first-come-first-served at launch time, where dozens of exhibitors chase the same premium stalls.",
    decisions: [
      {
        title: "Race-free stall booking under a launch spike",
        problem:
          "Double-selling a stall worth up to ৳1,00,000 is unacceptable, and users hold several stalls while filling a form.",
        decision:
          "A two-stage hold (60 seconds on click, extended once to 5 minutes at checkout), a per-stall status machine (available, held by me, held by other, booked), 5-second polling, and countdowns synchronised to server TTLs. The backend uses an atomic Redis capacity check and an expiry job.",
        result:
          "All 86 stalls sold, around ৳10M in two days.",
      },
      {
        title: "Membership onboarding with approvals and payment gating",
        problem:
          "Applicants supply company data, institutions, counselors and recommenders; existing members approve; payment and admin approval decide access.",
        decision:
          "A step registry with per-step forms, instant document upload, and a route guard tied to membership status that only allows setup, profile and payment pages until approval.",
        result: "The complete flow is in production, with approvals visible to admins.",
      },
      {
        title: "A CMS without hand-coding every admin form",
        problem: "Every website section needed an editable admin form.",
        decision:
          "A declarative schema rendered by a recursive form engine with automatic validation, consumed on the website through a server wrapper with cache tags.",
        result: "New content modules need a schema, not new UI code.",
      },
    ],
    diagram: {
      title: "Stall hold lifecycle",
      caption:
        "Each stall is a small state machine. Holds expire on their own so abandoned carts never lock inventory.",
      type: "states",
      steps: [
        { label: "Available", note: "click to hold" },
        { label: "Held by me", note: "60 s, extended to 5 min" },
        { label: "Checkout", note: "SSLCommerz redirect" },
        { label: "Booked", note: "paid" },
        { label: "Expired", note: "back to Available" },
      ],
    },
    stack: [
      "Next.js 16",
      "React",
      "Vite",
      "TanStack Query",
      "Formik",
      "SSLCommerz",
      "dnd-kit",
      "Redis (backend)",
    ],
    gallery: [
      img("facd-cab-expo-platform", "stall-map", "Interactive floor plan: 86 stalls, all booked"),
      img("facd-cab-expo-platform", "admin-reports", "Admin reports and analytics"),
      img("facd-cab-expo-platform", "admin-dashboard", "Admin dashboard"),
      img("facd-cab-expo-platform", "admin-events", "Event management with stall categories and purchases"),
      img("facd-cab-expo-platform", "admin-members", "Membership management (member details blurred)"),
      img("facd-cab-expo-platform", "admin-sponsors", "Sponsor badge subscriptions (names blurred)"),
      img("facd-cab-expo-platform", "accounting-income", "Accounting panel: income, auto-posted from stall bookings and subscriptions"),
      img("facd-cab-expo-platform", "accounting-invoices", "Accounting panel: invoices"),
      img("facd-cab-expo-platform", "accounting-expenses", "Accounting panel: expenses"),
      img("facd-cab-expo-platform", "accounting-transfers", "Accounting panel: bank and cash transfers"),
      img("facd-cab-expo-platform", "accounting-tasks", "Accounting panel: team tasks"),
    ],
    cover: "stall-map",
    mobile: "cover-mobile",
    analytics: {
      src: "/images/projects/facd-cab-expo-platform/analytics-clarity.webp",
      alt: "Microsoft Clarity users overview: 99,223 unique users, 105,685 new-user sessions and 8,171 returning-user sessions",
      caption:
        "Microsoft Clarity users overview for the public website: 99,223 unique users across 113,856 sessions, 92.8% from new visitors.",
    },
  },

  {
    slug: "global-doctors",
    title: "Global Doctors",
    kind: "Healthcare marketplace and telemedicine",
    tagline:
      "Five connected apps for patients, doctors, hospitals, labs and admins: consultations, pharmacy orders and payouts.",
    period: "Oct – Dec 2026",
    employer: "Soft Valley",
    role: "Primary frontend engineer, backend contributor, system designer",
    ownership:
      "Frontend lead across all five apps; built the medicine-order lifecycle, goods finance and hospital catalogue in the NestJS backend; authored the design pack.",
    live: "https://bookingglobaldr.com",
    privateRepo: true,
    metrics: [
      { value: "~213", label: "routes across 5 apps" },
      { value: "439", label: "Playwright tests" },
      { value: "15", label: "order lifecycle states" },
      { value: "1,734", label: "line PRD, architecture and ERD" },
    ],
    context:
      "A healthcare platform connecting patients with doctors, hospitals, labs and a pharmacy, with video consultations, orders, wallets and payouts, in English and Bangla.",
    decisions: [
      {
        title: "Medicine orders with stock holds and refunds",
        problem:
          "Pharmacy stock must never be oversold, unpaid orders must not lock inventory forever, and prescriptions are reviewed after payment.",
        decision:
          "A 15-state order lifecycle with a 30-minute unpaid stock hold (extendable), earliest-expiry-first allocation using ordered row locks to avoid deadlocks, a BullMQ expiry worker and compensating partial refunds.",
        result: "Reserve, release and sell are all-or-nothing in PostgreSQL.",
      },
      {
        title: "Auth that survives rotation, tabs and re-login",
        problem:
          "Rotating refresh tokens break when two tabs refresh at once, and sensitive actions need recent proof of identity.",
        decision:
          "An httpOnly refresh cookie behind a route handler with a short response memo, a cross-tab Web Locks mutex and step-up re-authentication.",
        result: "One auth design across five apps, documented in an ADR.",
      },
      {
        title: "Idempotent payments",
        problem: "Retries and double clicks must never charge or pay out twice.",
        decision:
          "Idempotency keys across consult, lab, pharmacy and payout payments.",
        result: "Safe retries on every money flow.",
      },
      {
        title: "Design written before the backend existed",
        problem: "A big product needed shared understanding before code.",
        decision:
          "A PRD, architecture and ERD pack: 106 requirements, 32 use cases, ~91 entities and 22 diagrams. Its decisions are cited in production migrations.",
        result: "Backend and frontend teams worked from one written source.",
      },
    ],
    diagram: {
      title: "Medicine order lifecycle (simplified)",
      caption:
        "The real flow has 15 states; this is the happy path with its two safety nets: stock-hold expiry and refunds.",
      type: "states",
      steps: [
        { label: "Cart", note: "stock reserved (FEFO)" },
        { label: "Awaiting payment", note: "30-min hold, +15" },
        { label: "Paid", note: "stock confirmed" },
        { label: "Prescription review", note: "approve or reject" },
        { label: "Delivered", note: "payout to wallet" },
        { label: "Expired / refunded", note: "stock released" },
      ],
    },
    stack: [
      "Next.js",
      "React",
      "NestJS",
      "Fastify",
      "PostgreSQL",
      "BullMQ",
      "LiveKit",
      "SSE",
      "Playwright",
      "Vitest",
      "Docker + Caddy",
    ],
    gallery: [
      img("global-doctors", "patient-dashboard", "Patient portal dashboard (contact details blurred)"),
      img("global-doctors", "patient-specialists", "Find a specialist and book a scheduled consultation"),
      img("global-doctors", "patient-diagnostics", "Diagnostic test booking with lab price comparison"),
      img("global-doctors", "patient-orders", "Pharmacy order tracking through the order lifecycle"),
      img("global-doctors", "patient-appointments", "All bookings: lab, immediate and specialist"),
      img("global-doctors", "patient-hospitals", "International hospital directory"),
      img("global-doctors", "hospital-dashboard", "Hospital portal: dashboard"),
      img("global-doctors", "hospital-icu", "Hospital portal: live ICU bed capacity"),
      img("global-doctors", "hospital-packages", "Hospital portal: surgical packages and pricing"),
      img("global-doctors", "hospital-inquiries", "Hospital portal: patient inquiry inbox (names blurred)"),
      img("global-doctors", "hospital-surgeons", "Hospital portal: categories and surgeon directory"),
      img("global-doctors", "doctor-schedule", "Doctor portal: availability and schedule"),
      img("global-doctors", "doctor-earnings", "Doctor portal: earnings and payouts"),
      img("global-doctors", "patient-payments", "Payments and invoices with receipts and refunds"),
      img("global-doctors", "doctors", "Public site: verified doctors and specialists"),
    ],
    cover: "cover",
    mobile: "cover-mobile",
    video: "/videos/global-doctors-demo.mp4",
    videoPoster: "/images/projects/global-doctors/video-poster.jpg",
    videoCaption:
      "30-second tour of the patient portal: dashboard, instant doctor, scheduling, health vault, pharmacy checkout. Demo data only.",
  },

  {
    slug: "mchauffeur",
    title: "mChauffeur",
    kind: "Chauffeur booking platform, Australia",
    tagline:
      "A fast, SEO-heavy booking site with an 8-step wizard and five ways to pay, serving airport transfers across Australia.",
    period: "2023 – 2026",
    employer: "Eutropia IT, then freelance",
    role: "Sole frontend developer",
    ownership: "Owned 100% of the frontend (40 pages, ~55.5k lines).",
    live: "https://mchauffeur.com.au",
    privateRepo: true,
    metrics: [
      { value: "242k", label: "visits" },
      { value: "133k", label: "unique visitors" },
      { value: "8", label: "step booking wizard" },
      { value: "5", label: "payment methods" },
    ],
    context:
      "A premium chauffeur company needed a booking engine plus hundreds of searchable service and city pages to win organic traffic across Australian cities.",
    decisions: [
      {
        title: "An 8-step booking wizard that does not lose state",
        problem:
          "Address autocomplete, vehicle choice, extras, pricing and payment span many screens.",
        decision:
          "A Zustand-based wizard with Google Places and Maps, server-driven pricing via TanStack Query and persistence across steps.",
        result: "A guided flow people actually finish.",
      },
      {
        title: "Five payment methods",
        problem: "Customers expect cards, wallets and loyalty points.",
        decision:
          "Stripe, PayPal, points and, in 2026, CyberSource (with a Flutter bridge) behind one payment step.",
        result: "One checkout, several processors.",
      },
      {
        title: "SEO at scale and agent-readable pages",
        problem: "Rankings depend on many city and service pages staying fast and fresh.",
        decision:
          "ISR with structured metadata, plus llms.txt, markdown-for-agents middleware and navigator.modelContext tools in 2026.",
        result: "242k visits and a site readable by AI agents.",
      },
    ],
    diagram: {
      title: "Booking wizard",
      caption: "Eight steps, one source of state.",
      type: "flow",
      steps: [
        { label: "Trip", note: "Google Places" },
        { label: "Date & time" },
        { label: "Vehicle" },
        { label: "Extras" },
        { label: "Passenger" },
        { label: "Review", note: "server price" },
        { label: "Pay", note: "Stripe / PayPal / points / CyberSource" },
        { label: "Confirm" },
      ],
    },
    stack: [
      "Next.js",
      "React",
      "Zustand",
      "TanStack Query",
      "Google Maps / Places",
      "Stripe",
      "PayPal",
      "CyberSource",
      "ISR / SEO",
    ],
    gallery: [
      img("mchauffeur", "booking", "Booking wizard"),
      img("mchauffeur", "fleet", "Fleet"),
      img("mchauffeur", "airport-transfer", "Airport transfer page"),
      img("mchauffeur", "tours", "Tours"),
    ],
    cover: "cover",
    mobile: "cover-mobile",
  },

  {
    slug: "eduinfinite-crm-drive",
    title: "EduInfinite CRM and Drive",
    kind: "Education-agency SaaS, student portal and desktop sync",
    tagline:
      "A declarative table framework that replaced thousands of duplicated lines, a student application portal and a Drive with in-browser editing and an Electron sync client.",
    period: "Jun – Nov 2026",
    employer: "Soft Valley",
    role: "Primary frontend engineer (web); sole author of the desktop client",
    ownership:
      "DataTable framework and setup modules in the CRM, the student website, the Drive web module (major contributor) and the Electron sync client (sole).",
    live: "https://eduinfinite.net",
    privateRepo: true,
    metrics: [
      { value: "49", label: "modules on the DataTable framework" },
      { value: "~13k", label: "duplicated lines targeted" },
      { value: "~1,780", label: "desktop client tests" },
      { value: "50+", label: "companies on the CRM platform" },
    ],
    context:
      "A CRM for education agencies had grown 100 near-identical table files, and agencies needed their own files editable in the browser and synced to desktops.",
    decisions: [
      {
        title: "A declarative DataTable framework",
        problem:
          "About 13,000 lines were duplicated across 100 files; every table had slightly different behaviour.",
        decision:
          "A 2,009-line framework with 12 cell variants driven by column definitions, with a migration playbook for the team.",
        result: "49 modules migrated; 54 files use the shared hook.",
      },
      {
        title: "Three-way sync planner",
        problem:
          "A desktop folder and the cloud can both change; naive sync deletes or overwrites data.",
        decision:
          "A pure planner comparing base, local and remote, a mass-delete guard, conflict copies and atomic downloads, covered by 37 sync scenarios (built with an AI agent from Atik's spec).",
        result: "Predictable, testable sync with ~1,780 test cases.",
      },
      {
        title: "Editing DOCX and XLSX in the browser safely",
        problem: "Two people can edit the same file.",
        decision:
          "Autosave, retry and optimistic concurrency (a version check before overwrite), with sharing and quota admin.",
        result: "Safe collaborative editing without file locks.",
      },
      {
        title: "Student application wizard with payment gating",
        problem: "Applications need many steps, real-time updates and paid gates.",
        decision:
          "A multi-step Formik wizard, SSLCommerz payment gating and Pusher notifications.",
        result: "A guided portal for students applying abroad.",
      },
    ],
    diagram: {
      title: "Three-way sync planner",
      caption: "Compare base, local and remote, then plan. Nothing is deleted without a guard.",
      type: "flow",
      steps: [
        { label: "Scan local", note: "chokidar + SQLite state" },
        { label: "Fetch remote", note: "changes since base" },
        { label: "Plan", note: "pure function" },
        { label: "Guards", note: "mass-delete, conflicts" },
        { label: "Apply", note: "atomic downloads" },
      ],
    },
    stack: [
      "React",
      "Vite",
      "MUI",
      "Redux",
      "Next.js 16",
      "Formik",
      "Pusher",
      "Electron",
      "SQLite",
      "TipTap",
      "Univer",
    ],
    gallery: [
      img("eduinfinite-crm-drive", "crm-applications", "CRM applications table on the DataTable framework (people columns blurred)"),
      img("eduinfinite-crm-drive", "crm-students", "Students with lead status, assignees and follow-ups (blurred)"),
      img("eduinfinite-crm-drive", "crm-programs", "Search across 10,000+ programs"),
      img("eduinfinite-crm-drive", "crm-payments", "SSLCommerz fee payments and status"),
      img("eduinfinite-crm-drive", "crm-institutes", "Institutes directory"),
      img("eduinfinite-crm-drive", "universities", "Student-facing portal: universities explorer"),
    ],
    cover: "crm-dashboard",
    mobile: "cover-mobile",
  },

  {
    slug: "paper-extractor",
    title: "Paper Extractor",
    kind: "Agentic LLM data-extraction pipeline",
    tagline:
      "Uses an AI agent to extract data from research papers, then proves every value against the source PDF before a human approves it.",
    period: "Nov 2026",
    employer: "Personal project",
    role: "Sole developer",
    ownership: "Designed and built end to end.",
    live: "",
    privateRepo: true,
    metrics: [
      { value: "125", label: "papers processed" },
      { value: "4,716", label: "approved cell writes" },
      { value: "219", label: "tests" },
      { value: "13", label: "CLI commands" },
    ],
    context:
      "A systematic review needed structured data pulled from 125 papers. LLMs make confident mistakes, so the pipeline treats the model as an unreliable junior and verifies everything.",
    decisions: [
      {
        title: "Constrain the agent",
        problem: "An agent with broad tools can wander or hallucinate.",
        decision:
          "Headless Claude Code with read-only tools, a strict schema and a single validation-error retry; runs stop cleanly at usage limits and resume.",
        result: "Repeatable runs and structured output every time.",
      },
      {
        title: "Verify in code, not by trusting the model",
        problem: "A plausible value with no source is worse than a blank.",
        decision:
          "Every value must come with a quoted evidence string; deterministic PDF text matching checks the quote exists before a human reviews it.",
        result: "4,716 approved cells, each traceable to a source quote.",
      },
      {
        title: "Human approval last",
        problem: "Automation should not write to the final sheet unreviewed.",
        decision: "A Streamlit review UI; approved writes are logged to a change CSV.",
        result: "An audit trail for the whole review.",
      },
    ],
    diagram: {
      title: "Pipeline",
      caption: "The model proposes; code and a human dispose.",
      type: "flow",
      steps: [
        { label: "PDF", note: "one paper" },
        { label: "Agent", note: "read-only tools" },
        { label: "Schema check", note: "retry once" },
        { label: "Quote verify", note: "match in PDF text" },
        { label: "Human review", note: "Streamlit" },
        { label: "Approved write", note: "change log" },
      ],
    },
    stack: ["Python", "Claude Code CLI", "Pydantic", "Streamlit", "pytest"],
    gallery: [],
  },
];

// Compact list of further work shown under the featured case studies.
export const moreProjects = [
  {
    title: "Subflix Digital Product Marketplace",
    meta: "Freelance · FastAPI, PostgreSQL, Next.js",
    summary:
      "Sole-built backend: 95 endpoints, 95 tests, row-locked wallet ledger, mobile-banking SMS payment auto-verification.",
  },
  {
    title: "One Direction Kuwait",
    meta: "Freelance · Next.js, Django",
    summary:
      "Arabic-first RTL storefront with a product configurator, variant pricing and admin.",
  },
  {
    title: "Creative Education Backend",
    meta: "Soft Valley · Express, Prisma, MySQL",
    summary:
      "MongoDB to MySQL migration with ID-preserving upserts and record-count verification, zero frontend changes.",
  },
  {
    title: "Monir Home Textile",
    meta: "Eutropia IT · Next.js 15, TypeScript",
    summary: "Storefront with bKash payments, coupons, delivery zones and a Meta Pixel funnel.",
  },
  {
    title: "Prioritizer Board",
    meta: "Eutropia IT · React, AG Grid",
    summary:
      "Prioritization SaaS with KPI scoring, guest QR access and Stripe subscriptions.",
  },
  {
    title: "FastAPI Backend Template",
    meta: "Personal · FastAPI, PostgreSQL",
    summary:
      "Layered template: JWT/RBAC, Alembic, rate limiting, non-root Docker, 31 tests.",
  },
];
