import type { Project, ProjectFilterKey } from "@/types/project";

export const PROJECT_FILTERS: ProjectFilterKey[] = [
  "All",
  "SaaS",
  "Web App",
  "Product",
  "3D Engine",
];

export const PROJECTS: Project[] = [
  {
    slug: "usahalens",
    title: "UsahaLens",
    category: "SaaS",
    filterKey: "SaaS",
    status: "Production",
    logoKind: "usahalens",
    shortDescription:
      "Multi-tenant financial analytics and OR-Tools CP-SAT production optimizer for Indonesian F&B MSMEs.",
    subtitle:
      "POS-agnostic financial analytics and constraint-aware production optimization layer for Indonesian F&B MSMEs.",
    role: "Full-Stack & Product Engineer",
    stackSummary: "FastAPI, Next.js, PostgreSQL, OR-Tools",
    verificationSummary: "34 Backend and 10 Frontend suites",
    tags: ["FastAPI", "Next.js", "OR-Tools"],
    visualKind: "image",
    coverImage: "/images/projects/usahalens/overview.png",
    coverAlt: "UsahaLens workspace overview dashboard showing cash flow metrics and category breakdown",
    heroCaption:
      "Workspace overview with cash flow tracking, category composition, and IQR anomaly flags.",
    problemTitle: "Spreadsheets break and planning is guesswork",
    problemPoints: [
      "Fragmented sales notebooks and inconsistent POS exports with multi-line headers or summary Total rows break standard importers.",
      "Daily production quantities for F&B menus are decided by intuition instead of capital, demand, and kitchen capacity limits.",
      "Conventional BI dashboards overwhelm micro-business owners with flat technical menus instead of a guided decision flow.",
    ],
    solutionTitle: "Deterministic analytics plus integer optimization",
    solutionPoints: [
      "Bounded CSV and XLSX ingestion pipeline with header mapping, formula sanitization, and SHA-256 idempotent commits across 3 ledgers.",
      "Exact Python Decimal and PostgreSQL NUMERIC(18, 2) financial metrics plus IQR statistical anomaly detection.",
      "CADO V1 optimizer built on Google OR-Tools CP-SAT with integer-scaled cents, immutable run snapshots, and human-approved actions.",
    ],
    architectureTitle: "Eight isolated domain modules",
    architectureSubtitle: "Modular Monolith",
    architectureDescription:
      "Every database query enforces strict row-level tenant scoping by authenticated business_id. Non-members receive 404 to prevent workspace enumeration.",
    modules: [
      "auth",
      "tenants",
      "imports",
      "analytics",
      "monitoring",
      "advisor",
      "actions",
      "decisions",
    ],
    metrics: [
      { value: "8", label: "Domain modules" },
      { value: "10", label: "Alembic migrations" },
      { value: "44", label: "Automated test files" },
    ],
    gallery: [
      {
        src: "/images/projects/usahalens/keputusan.png",
        alt: "UsahaLens CADO V1 production planning optimizer interface",
        caption:
          "Constraint-Aware Decision Optimizer (CADO V1) planning menu quantities under capital and capacity limits.",
      },
      {
        src: "/images/projects/usahalens/impor.png",
        alt: "UsahaLens tolerant data import and column mapping screen",
        caption:
          "Data import workspace supporting CSV, XLSX, and XLS uploads with separated financial and sales ledgers.",
      },
      {
        src: "/images/projects/usahalens/analitik.png",
        alt: "UsahaLens analytics view with cash flow chart and anomaly flags",
        caption:
          "Period-scoped analytics view combining daily cash flow curves, expense composition, and statistical anomaly detection.",
      },
    ],
    nextSlug: "acara-in",
  },
  {
    slug: "acara-in",
    title: "Acara.in",
    category: "Web App",
    filterKey: "Web App",
    status: "MVP",
    logoKind: "acara",
    shortDescription:
      "Zero-dependency Node.js event website builder with RSVP management, guest check-in, and Midtrans payments.",
    subtitle:
      "Full-stack event website, digital invitation, RSVP management, and monetization platform built with zero external runtime dependencies.",
    role: "Full-Stack & Security Engineer",
    stackSummary: "Node.js 22, SQLite, Vanilla JS, Midtrans",
    verificationSummary: "End-to-end smoke suite and GitHub CI",
    tags: ["Node.js", "SQLite", "Midtrans"],
    visualKind: "image",
    coverImage: "/images/projects/acara-in/landing.png",
    coverAlt: "Acara.in landing page featuring live template preview switcher",
    heroCaption:
      "Public landing page with an interactive template switcher showcasing real event invitation styles.",
    problemTitle: "Event planning stays scattered across chats",
    problemPoints: [
      "Building an attractive digital invitation usually demands design tools or expensive one-off vendors.",
      "Guest RSVPs, companion counts, and last-minute schedule updates end up buried in manual WhatsApp threads.",
      "Hosts lack a simple dashboard to monitor attendance composition, check-ins, and event status in real time.",
    ],
    solutionTitle: "Self-serve builder with production security",
    solutionPoints: [
      "Four-step event wizard with live preview, unique URL slugs, Open Graph metadata injection, and distinct editorial templates.",
      "Public RSVP workflow with rate limiting and strict privacy so guest WhatsApp numbers are never exposed publicly.",
      "Server-side Midtrans Snap checkout with SHA-512 verified idempotent webhooks unlocking per-event Premium entitlements.",
    ],
    architectureTitle: "Zero-dependency hardened core",
    architectureSubtitle: "Lean Architecture",
    architectureDescription:
      "Runs on native Node.js 22+ and built-in node:sqlite with strict CSP headers, X-Frame-Options DENY, Origin/Content-Type CSRF protection, scrypt password hashing, and token rotation.",
    modules: [
      "auth",
      "wizard",
      "templates",
      "rsvp",
      "guests",
      "analytics",
      "midtrans",
      "security",
    ],
    metrics: [
      { value: "0", label: "Runtime dependencies" },
      { value: "3", label: "Distinct core templates" },
      { value: "22+", label: "Node.js engine version" },
    ],
    gallery: [
      {
        src: "/images/projects/acara-in/dashboard.png",
        alt: "Acara.in organizer dashboard with guest metrics and event list",
        caption:
          "Organizer dashboard aggregating published events, guest totals, and confirmed attendance counts.",
      },
      {
        src: "/images/projects/acara-in/event-elegant.png",
        alt: "Acara.in Elegant wedding invitation template preview",
        caption:
          "Elegant editorial template featuring Playfair Display typography and arched photography framing.",
      },
      {
        src: "/images/projects/acara-in/event-modern.png",
        alt: "Acara.in Modern birthday event template preview",
        caption:
          "Modern dark event template with bold hierarchy, RSVP action, and live countdown timer.",
      },
    ],
    nextSlug: "kantin-kampus",
  },
  {
    slug: "kantin-kampus",
    title: "Kantin Kampus",
    category: "Product Design",
    filterKey: "Product",
    status: "Prototype",
    logoKind: "kantin",
    shortDescription:
      "Cross-canteen campus ordering PRD, Figma admin handoff, and interactive 3-role prototype for student, courier, and admin.",
    subtitle:
      "Product discovery specification, admin web handoff design, and interactive multi-role web prototype for campus canteen ordering.",
    role: "Product Manager & UX Prototyper",
    stackSummary: "PRD, Figma, HTML/CSS/JS Prototype",
    verificationSummary: "Interactive 3-role flow validation",
    tags: ["PRD", "Figma", "Prototype"],
    visualKind: "image",
    coverImage: "/images/projects/kantin-kampus/desktop-preview.png",
    coverAlt: "Kantin Kampus interactive customer prototype browsing campus canteen menus",
    heroCaption:
      "Customer ordering prototype supporting combined multi-canteen carts with transparent service and delivery fee breakdowns.",
    problemTitle: "Multi-canteen ordering lacks coordination",
    problemPoints: [
      "Students ordering from different campus canteens must walk to multiple stalls or manage separate manual payments.",
      "Couriers need clear grouped shopping lists, timed offer dispatch, and a way to separate food funds from delivery earnings.",
      "Operations admins need manual student ID verification, live order tracking, and clean reconciliation exports.",
    ],
    solutionTitle: "Validated rules before mobile engineering",
    solutionPoints: [
      "Comprehensive PRD locking architecture (Android Compose, Next.js admin, NestJS, PostgreSQL, Redis/BullMQ, S3/MinIO) and business rules.",
      "Defined exact integer IDR pricing: 20-item cart cap, 2% rounded-up service fee, tiered delivery fees, and append-only courier ledger.",
      "Built a zero-dependency interactive prototype demonstrating Student, Courier (60s offer + PIN 2841), and Admin verification flows.",
    ],
    architectureTitle: "Documented domain blueprint",
    architectureSubtitle: "Target Architecture",
    architectureDescription:
      "Designed as a modular monolith with explicit domain boundaries, transactional outbox dispatch, idempotent payment webhooks, and private signed URL storage for student ID cards.",
    modules: [
      "students",
      "kantins",
      "orders",
      "payments",
      "dispatch",
      "deliveries",
      "ledger",
      "reports",
    ],
    metrics: [
      { value: "3", label: "Interactive user roles" },
      { value: "20", label: "Max items per order" },
      { value: "60s", label: "Courier offer window" },
    ],
    gallery: [
      {
        src: "/images/projects/kantin-kampus/ringkasan.png",
        alt: "Kantin Kampus admin dashboard summary screen design handoff",
        caption:
          "Admin summary handoff highlighting daily orders, service revenue, late deliveries, and courier readiness.",
      },
      {
        src: "/images/projects/kantin-kampus/pesanan.png",
        alt: "Kantin Kampus admin orders table screen design handoff",
        caption:
          "Filterable order operations table tracking canteen groupings, order state, and simulated payment status.",
      },
      {
        src: "/images/projects/kantin-kampus/verifikasi.png",
        alt: "Kantin Kampus student ID verification queue screen design handoff",
        caption:
          "Split-pane verification queue designed for reviewing synthetic student cards with audit trail decisions.",
      },
    ],
    nextSlug: "comic-ink-engine",
    links: {
      figma: "https://www.figma.com/design/8EcinlxvBtHTsCKNPoTPgA",
    },
  },
  {
    slug: "comic-ink-engine",
    title: "Comic-Ink 3D Engine",
    category: "Creative Tech",
    filterKey: "3D Engine",
    status: "5 Films",
    logoKind: "none",
    shortDescription:
      "Reusable 9:16 Three.js and Remotion 2.5D comic-ink animation pipeline producing 5 motorsport documentaries.",
    subtitle:
      "Deterministic 3D rendering engine and audio-first documentary pipeline built with Three.js, React Three Fiber, Remotion, Blender, and Python.",
    role: "Creative Technologist & Engine Builder",
    stackSummary: "Three.js, R3F, Remotion, Blender, Python",
    verificationSummary: "5 vertical MP4 films rendered",
    tags: ["Three.js", "Remotion", "Blender"],
    visualKind: "comic",
    coverImage: "/images/projects/comic-ink/lusail.png",
    coverAlt: "Comic-Ink 3D Engine vertical documentary frame featuring Sapuangin ITS prototype vehicle",
    heroCaption:
      "Custom 4-pass WebGL post-processing pipeline combining depth-based Sobel comic outlines, alpha-cutout normals, and bokeh depth of field.",
    problemTitle: "Hand-animating technical stories is slow",
    problemPoints: [
      "Producing vertical engineering documentaries for university racing teams manually requires weeks of repetitive scene assembly.",
      "Standard 3D renders look flat or generic without cohesive cel-shaded outlines, lighting moods, and safe-zone framing.",
      "Frame-by-frame parallel rendering breaks when animations rely on non-deterministic randomness or loose audio timing.",
    ],
    solutionTitle: "Reusable code-driven documentary engine",
    solutionPoints: [
      "Built a modular TypeScript engine with seeded PRNG, eased glide cameras without hard cuts, and daylight-to-night lighting crossfades.",
      "Authored a 4-pass WebGL comic-ink pipeline separating color bokeh blur from crisp depth/normal Sobel outlines plus paper grain.",
      "Paired Remotion compositions with Python TTS and audio mastering manifests to render 5 vertical 1080x1920 films at 30 and 60 fps.",
    ],
    architectureTitle: "Core engine subsystems",
    architectureSubtitle: "Rendering Pipeline",
    architectureDescription:
      "All story modules plug into a single StoryModule contract and render deterministically across parallel workers inside strict Reels, Shorts, and TikTok safe zones.",
    modules: [
      "camera",
      "lighting",
      "postprocess",
      "prng",
      "actors",
      "textures",
      "audio",
      "safezone",
    ],
    metrics: [
      { value: "5", label: "Films rendered to MP4" },
      { value: "4", label: "WebGL render passes" },
      { value: "60", label: "Max target FPS" },
    ],
    gallery: [
      {
        src: "/images/projects/comic-ink/lusail.png",
        alt: "Sapuangin ITS documentary frame at Lusail rendered by Comic-Ink 3D Engine",
        caption:
          "Vertical documentary frame from Sapuangin ITS Team Episode 01 rendered with custom Sobel ink outlines.",
      },
      {
        src: "/images/projects/comic-ink/evo5.png",
        alt: "Sapuangin ITS Evo 5 efficiency comparison frame rendered by Comic-Ink 3D Engine",
        caption:
          "Animated telemetry comparison beat synced directly to the mastered narration envelope.",
      },
    ],
    nextSlug: "usahalens",
  },
];

export function getAllProjects(): Project[] {
  return PROJECTS;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const current = getProjectBySlug(slug);
  if (!current) return PROJECTS[0];
  return getProjectBySlug(current.nextSlug) ?? PROJECTS[0];
}
