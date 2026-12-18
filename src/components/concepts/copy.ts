// Every sentence here is taken word for word from the current site
// (Hero, CaseStudy, About, Contact, SideRails). Change the wording there, not here.

export const LINKS = {
  email: "abhayparasharr@gmail.com",
  github: "https://github.com/AbhayParasharhere",
  linkedin: "https://linkedin.com/in/parashar-abhay",
} as const;

export const HERO = {
  badge: "Available for new opportunities — Nanaimo, BC",
  hello: "Hi, my name is",
  name: "Abhay Parashar.",
  headline: "I build software that ships to real users.",
  intro:
    "Full-stack engineer out of Nanaimo building production software in Canada since January 2024. Right now I'm finishing a multi-tenant CRM for a nonprofit and building an operations platform with AI agents for a live manufacturing business. I care about software that works for the people using it, not just the people reviewing the pull request.",
  looking: "Graduated March 2026 and looking for a full-time engineering role in Canada.",
  seeWork: "See my work",
  getInTouch: "Get in touch",
} as const;

export const BUILDING = {
  title: "Currently Building",
  items: [
    { name: "PowerCompass Pro", status: "Launching January 2027" },
    { name: "Operations Platform", status: "A&A Exports (active)" },
  ],
} as const;

export const STORY = {
  section: "PowerCompass",
  tag: "CASE STUDY · FLAGSHIP",
  headline:
    "About 95% satisfaction in user testing. A new core CRM for a nonprofit. Led the build from proposal to beta.",
  lede:
    "An organization was running on software that made everyone's job harder. I proposed a custom replacement, led the build, and shipped a system they actually wanted to use.",
  problem: {
    label: "The Problem",
    body: [
      "NACL is a nonprofit supporting individuals with developmental disabilities. Their employees used an older CRM every day. It worked in the way a spreadsheet works when you need a database: technically functional, practically painful. The plan was to rebuild it in Microsoft Power Apps.",
      "Board members couldn't pull operational data without asking someone to run a manual report. Employees fought the UI instead of doing their actual jobs. The analytics didn't exist. The limitations weren't edge cases. They were the daily reality for the people using it.",
    ],
  },
  decision: {
    label: "The Decision",
    body: [
      "Nobody asked me for another option. I sat in on enough workflows to see that a Power Apps rebuild was a dead end. So I wrote a proposal: build the entire thing from scratch, designed around how the organization actually operates. I made the case to leadership, got buy-in, and was brought on as the lead developer.",
      "I owned the architecture, the core implementation, user testing, and deployment. The team worked under my technical direction, but the design decisions and product calls were mine.",
    ],
  },
  built: {
    label: "What I Built",
    body: [
      "A multi-tenant SaaS CRM built to serve multiple organizations, each setting up its own data tables, forms and roles. The frontend is Next.js. The backend runs on Supabase with PostgreSQL, row-level security policies for full tenant data isolation, and role-based authentication.",
      "On top of that: a board-level analytics dashboard so leadership can make operational decisions without waiting for anyone to compile a report. Scheduled database jobs that send alerts in the app, by email and to Microsoft Teams. A migration system for schema evolution as the product grows.",
      "Testing isn't an afterthought. Playwright covers the critical backend flows, with a GitHub Actions workflow to run it.",
    ],
  },
  outcome: {
    label: "The Outcome",
    body: [
      "About 95% satisfaction in an internal feedback survey during user testing, across employees, management, and board. PowerCompass Pro is in beta with real users.",
      "PowerCompass Pro is designed as a multi-tenant platform. NACL is the first client. The architecture supports onboarding additional organizations without code changes. Launching January 2027 at powercompasspro.com.",
    ],
  },
  screens: {
    dashboard: { title: "Core Dashboard", note: "Next.js & Supabase (design screen)", src: "/concepts/pc-dashboard.webp" },
    analytics: { title: "Reporting & Analytics", note: "Operational KPIs (design screen)", src: "/concepts/pc-analytics.webp" },
  },
  pitch:
    "If your team is dealing with internal tools that aren't working, manual processes that should be automated, or software that users avoid — that's the kind of problem I solve.",
  ask: "Interested in how I approach projects like this?",
} as const;

export const CONTACT = {
  eyebrow: "What's Next?",
  title: "Get In Touch",
  body:
    "I finished my CS degree at VIU in March 2026 and I'm looking for a full-time engineering role in Canada, remote or relocating. If you're building something that matters to real users and you need someone who can own the full stack from architecture to deployment, I'd like to hear about it. No recruiters, no form letters. Just send me an email.",
  sayHello: "Say Hello",
  footer: "Designed & Built by Abhay Parashar",
} as const;

export const ABOUT = [
  "Before computer science, there was a manufacturing floor: an export business in India that has supplied companies like Disney and Lee Cooper for over twenty years. Starting at 17, running their CRM platform and writing client proposals taught me something most CS grads learn much later: software exists to solve a business problem or it doesn't need to exist.",
  "That realization is what pulled me into a CS degree at Vancouver Island University. Not because I wanted to learn syntax, but because I kept seeing manual processes that software could fix and I wanted to be the person who could actually build the fix. Three co-op placements and a near-perfect GPA later, the instinct hasn't changed. Every project I take on starts with the same question: what's broken and who is it broken for?",
  "These days, most of my hours go into PowerCompass Pro, a multi-tenant CRM I proposed and am shipping as the lead developer for a nonprofit. On the side, I'm building an operations platform with AI agents for that export business. Both are live projects with real stakeholders and real consequences. That's the part I like.",
] as const;

export const EXPERIENCE = [
  {
    company: "Charvar Networks",
    role: "Software Engineer",
    period: "Jan 2024 — Present",
    bullets: [
      "Proposed and led a custom CRM for NACL in place of a planned Microsoft Power Apps build; designed multi-tenant SaaS architecture for multiple organizations",
      "Built full-stack system in Next.js + Supabase: schema design, row-level security policies, role-based auth, board-level analytics dashboard",
      "Ran structured user testing rounds with employees and board; about 95% satisfaction in an internal feedback survey during user testing",
      "Built automated testing (Playwright) and CI/CD (GitHub Actions); built scheduled in-app, email and Microsoft Teams notifications",
    ],
  },
  {
    company: "Input Logic",
    role: "Full Stack Developer (Co-op)",
    period: "May 2023 — Sep 2023",
    bullets: [
      "Engineered solo R&D project: interactive ERD diagram tool that parses SQL schema definitions into draggable visual output using derived mathematical rules — Next.js + Django/DRF",
      "Reduced diagram setup time by an estimated 20%, with about 90% user satisfaction",
      "Collaborated with 30+ professionals across multiple client projects under tight deadlines",
    ],
  },
  {
    company: "VIU Help Desk",
    role: "CSCI Help Desk Assistant",
    period: "Sep 2024 — May 2025",
    bullets: [
      "Provided technical mentorship to undergraduate CS students on Data Structures, Algorithms, OOP, and debugging",
      "Created reference documentation adopted department-wide",
    ],
  },
  {
    company: "GDSC VIU",
    role: "Google Developer Student Club Lead",
    period: "May 2022 — Dec 2022",
    bullets: [
      "Led 12-person student team in Google Solution Challenge — managed scope, deadlines, and cross-functional coordination",
      "Hosted Git/Version Control workshops at VIU; collaborated with Google engineers for industry events",
      "Selected to attend Google's annual North America student leads summit for outstanding chapter performance",
    ],
  },
  {
    company: "A&A Exports",
    role: "Leads & Technical Manager",
    period: "Jan 2018 — Sep 2020",
    bullets: [
      "Managed leads platform and business development pipeline — drove 20% increase in new client acquisition in year one",
      "Wrote technical proposals (specs, timelines, cost estimates) with 70% win rate",
      "Contributed to strategic planning that produced 15% revenue growth over two years",
    ],
  },
] as const;

export const WORK = [
  {
    title: "Interactive ERD Diagram Tool",
    employer: "Input Logic",
    stack: ["Next.js", "Django/DRF", "Python", "REST API"],
    label: "Solo R&D · No Existing Solution · Client Deadline · Delivered",
    description:
      "The client needed a way to write SQL schema definitions and instantly visualize them. Existing ERD tools didn't fit their specific workflow, so I built the parser and rendering rules from scratch. The graph nodes are draggable — you can move them around with your cursor and the relationships between entities re-render in real time. Built end-to-end in Next.js and Django/DRF, and shipped solo within a single co-op term.",
    href: "https://github.com/AbhayParasharhere",
  },
  {
    title: "Broker Training & Client Management Platform",
    employer: "Canadian insurance brokerage",
    stack: ["Next.js", "Django REST", "JWT", "AWS EC2", "PostgreSQL", "Vercel"],
    label: "Sole Developer · Shipped · Live in Production",
    description:
      "A brokerage needed a platform where brokers could manage training progress and client workflows without juggling multiple tools. I built the system end-to-end with a Next.js frontend and Django REST backend. JWT authentication handles user sessions while PostgreSQL stores training and client data. The platform runs in production and supports day-to-day operations for the team.",
    href: "https://training-portal-pi.vercel.app",
  },
  {
    title: "Branded Social Media Poster Generator",
    employer: "Canadian insurance brokerage",
    stack: ["React", "Vite", "Django REST", "Docker", "nginx", "GitHub Actions"],
    label: "Sole Developer · Shipped · Live in Production",
    description:
      "Insurance advisors often needed branded visuals for social posts, but creating them manually slowed things down. This tool lets advisors generate compliant branded posters directly from the web interface. React handles the UI while Django powers the backend services. CI pipelines and containerized deployment keep the system stable in production.",
    href: "https://github.com/AbhayParasharhere",
  },
] as const;

export const TECH = ["Next.js", "Supabase (PostgreSQL)", "TypeScript", "Django/DRF", "Playwright", "GitHub Actions"] as const;

export const NOTEWORTHY = {
  title: "Other Noteworthy Projects",
  note: "Smaller apps, tools, and technical experiments.",
  items: [
    { title: "Study Buddy", description: "Student scheduling app with Firebase auth and real-time data. Led user testing; UI changes drove a 30% jump in satisfaction scores.", stack: ["JavaScript", "HTML", "CSS", "Bootstrap", "Firebase"] },
    { title: "Weather Gallery", description: "Desktop app for weather, climate, and pollutant monitoring by region. Custom image gallery built with PIL improved user ratings by 20%.", stack: ["Python", "Tkinter", "Open Weather API", "PIL"] },
    { title: "ASCII Adventure Game", description: "Text-based C++ game with ASCII animation. Geometry and trigonometry for movement and collision detection, optimized for Linux terminals.", stack: ["C++", "OOP", "Linux"] },
    { title: "A&A Exports Website", description: "Marketing site for a 20+ year fashion accessories exporter. Clients include Disney and Lee Cooper. Built to modernize their B2B web presence.", stack: ["Next.js", "Firebase", "Vercel"] },
    { title: "Event Management API", description: "Production-grade REST API. Custom user model, token auth, Docker, PostgreSQL, GitHub Actions CI. Backend only. No frontend. Just a clean API.", stack: ["Django REST", "PostgreSQL", "Docker", "GitHub Actions"] },
    { title: "TuneTraveller", description: "Collaborative ML project using NLP and topic modeling to classify music lyrics by theme.", stack: ["Python", "scikit-learn", "NLP", "Topic Modeling"] },
  ],
} as const;

export const TAKES = [
  { title: "User testing early saves a surprising amount of time.", body: "Watching someone actually use a system tends to reveal issues faster than design discussions ever do." },
  { title: "The quiet signals usually matter most.", body: "When people start exporting data or creating side spreadsheets, it usually means the system isn't doing its job yet." },
  { title: "Good internal tools remove small frustrations.", body: "Enterprise products rarely succeed because they look impressive. They succeed because people stop fighting the workflow." },
] as const;

export const SECTIONS = {
  about: "About",
  work: "Work",
  experience: "Experience",
  think: "How I Think",
  contact: "Contact",
  caseStudy: "CRM Case Study",
} as const;

export const CHAT = {
  name: "Experience Bank AI",
  prompt: "Ask AI about my experience",
} as const;
