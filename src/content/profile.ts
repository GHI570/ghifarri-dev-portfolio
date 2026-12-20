export const PROFILE = {
  brandPrimary: "GHIFARRI",
  brandSuffix: "DEV",
  brandFull: "GHIFARRI DEV",
  name: "Ghifarri",
  role: "Full-Stack & Product Engineer",
  email: "ghifarrifadyan09@gmail.com",
  location: "Indonesia",
  siteUrl: "https://ghifarridev.vercel.app",
  headline: "Products built from PRD to production",
  lead: "Designing and shipping multi-tenant SaaS, lean web platforms, and 3D motion pipelines for founders and teams.",
  proofMetrics: [
    { value: "4", label: "Shipped projects", accent: true },
    { value: "44+", label: "Automated tests", accent: false },
    { value: "5", label: "3D films rendered", accent: true },
  ],
  processSteps: [
    {
      title: "Scope & PRD",
      description:
        "Clarify users, business rules, data contracts, and honest MVP boundaries before writing code.",
    },
    {
      title: "UI & Architecture",
      description:
        "System tokens in FigCraft paired with modular schema design and clean API boundaries.",
    },
    {
      title: "Build & Integrate",
      description:
        "Typed full-stack delivery with secure authentication, payment webhooks, and core workflows.",
    },
    {
      title: "Audit & Deploy",
      description:
        "Automated tests, CI checks, Docker or Vercel shipping, and clear handoff documentation.",
    },
  ],
  services: [
    "Multi-tenant SaaS & Dashboards",
    "MVP Web Apps & Payment Flows",
    "Product Discovery, PRD & Prototypes",
    "Interactive 3D & Motion Pipelines",
  ],
  aboutShortHeading: "Product clarity meets clean code",
  aboutShortCopy:
    "I bridge product specification, interface design, and production code so small teams ship faster with fewer rewrites.",
  aboutStory: [
    "My work starts before the first line of code. Whether building a financial intelligence SaaS for Indonesian F&B MSMEs or an event platform with payment webhooks, I define the business rules, edge cases, and data boundaries in a clear PRD first.",
    "From there I design clean, accessible interfaces anchored in strict token systems, then implement the backend and frontend together with automated verification so every release holds up in real use.",
    "Alongside web and product engineering, I build reusable 3D and motion pipelines using Three.js, React Three Fiber, Remotion, and Blender to turn complex technical stories into sharp visual media.",
  ],
  principles: [
    {
      title: "Clarity before complexity",
      description:
        "Start with a modular monolith, explicit contracts, and clear user flows instead of premature infrastructure.",
    },
    {
      title: "Honest scope and status",
      description:
        "Clearly separate production features, verified MVPs, interactive prototypes, and roadmap items.",
    },
    {
      title: "Verification as part of delivery",
      description:
        "Financial precision, tenant isolation, and core user paths are backed by repeatable automated tests.",
    },
  ],
  toolkit: [
    {
      group: "Frontend",
      items: ["Next.js", "TypeScript", "Tailwind", "React"],
    },
    {
      group: "Backend & Data",
      items: ["FastAPI", "Node.js", "PostgreSQL", "OR-Tools"],
    },
    {
      group: "Infra & 3D",
      items: ["Docker", "Vercel", "Three.js", "Remotion", "FigCraft"],
    },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/GHI570", external: true },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ghifarri-fadyan-6b635342a",
      external: true,
    },
    {
      label: "ghifarrifadyan09@gmail.com",
      href: "mailto:ghifarrifadyan09@gmail.com",
      external: false,
    },
  ],
  engagements: [
    {
      title: "MVP Web App Sprint",
      description:
        "From product brief and UI system to a deployed full-stack app with authentication, database, and payment integration.",
    },
    {
      title: "SaaS Dashboard & Backend Architecture",
      description:
        "Multi-tenant workspace modeling, deterministic analytics, data import pipelines, and automated test coverage.",
    },
    {
      title: "Product Discovery, PRD & Prototype",
      description:
        "Structured business rules, data models, Figma or FigCraft handoff, and interactive prototypes for stakeholder validation.",
    },
    {
      title: "3D & Motion Pipeline",
      description:
        "Programmatic vertical video engines and interactive 3D web showcases built with Three.js, React Three Fiber, and Remotion.",
    },
  ],
} as const;
