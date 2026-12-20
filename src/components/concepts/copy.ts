export const LINKS = {
  email: "abhayparasharr@gmail.com",
  github: "https://github.com/AbhayParasharhere",
  linkedin: "https://linkedin.com/in/parashar-abhay",
} as const;

export const HERO = {
  /** Two short status pills: who he is, and what he wants. */
  badge: "2026 CS graduate · VIU",
  available: "Open to junior roles · Canada",
  hello: "Hi, I’m",
  name: "Abhay Parashar.",
  headline: "Full-stack software engineer",
  intro: "At Charvar Networks, I’m building a CRM for a local nonprofit. I write database access rules, onboard clients and work directly with staff during beta testing.",
  looking: "I’m looking for a full-time junior software engineering role in Canada. Based in Nanaimo, BC. Open to relocating or remote.",
  seeWork: "Read the CRM story",
  getInTouch: "Email me",
  resume: "Résumé (PDF)",
} as const;

/** The top navigation. Order matters: it is what an employer scans first. */
export const NAV = [
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#work" },
  { name: "CRM case study", href: "#story" },
  { name: "Contact", href: "#contact" },
] as const;

export const RESUME = {
  name: "Résumé",
  aria: "Download Abhay Parashar’s résumé as a PDF",
  file: "Abhay_Parashar_Resume.pdf",
} as const;

export const BUILDING = {
  title: "Project notes",
  items: [
    { name: "PowerCompass Pro", status: "Beta · Charvar Networks" },
    { name: "Export operations", status: "A&A Exports · Engineering project" },
  ],
} as const;

export const STORY = {
  section: "PowerCompass",
  tag: "Charvar Networks · CRM in beta",
  headline: "The screens made sense to me. Then I watched staff use them.",
  lede: "At Charvar, I proposed PowerCompass Pro, designed its database and led user testing. Six conversations with nonprofit staff changed how I built it.",
  /** A quiet row under the heading. Keep every number backed by the experience bank. */
  evidence: {
    label: "From the build",
    items: [
      { value: "6", label: "employee workflow interviews" },
      { value: "4", label: "full product reviews" },
      { value: "200+", label: "pull requests reviewed" },
      { value: "Beta", label: "with real users" },
    ],
  },
  problem: {
    label: "Why replace the old CRM?",
    body: [
      "NACL supports people with developmental disabilities. When its board needed an operational report, someone on staff had to compile it by hand.",
      "The original plan was to rebuild the CRM in Microsoft Power Apps. I proposed a custom application where board members could pull up reports themselves and staff could configure their own forms.",
    ],
  },
  decision: {
    label: "What I missed",
    body: [
      "In testing, employees showed me where the screens didn’t match the way they worked. I paused the sprint and interviewed six employees about how they actually did those tasks.",
      "I rebuilt the screens around those workflows and added a UX review to our process. I wanted staff to catch the next mismatch while it was still easy to change.",
    ],
  },
  built: {
    label: "Who can see what?",
    body: [
      "A board member needs a useful overview. That doesn’t mean they should see every record behind it.",
      "I built the reporting dashboard in Next.js and used PostgreSQL row-level security in Supabase to enforce access rules in the database. That way, the rules still apply when a request bypasses the interface.",
      "I wrote Playwright tests for the critical workflows.",
    ],
  },
  outcome: {
    label: "Where it stands",
    body: [
      "I led four full product reviews to gather feedback on PowerCompass Pro. During the beta, I worked directly with users, gathered new requirements from clients and answered their technical questions.",
      "The rebuilt screens passed the next round of testing. What started as a one-week pause became a regular step in my process. I now review the workflow with staff before building the next screen.",
    ],
  },
  /**
   * kind "mockup" = a design screen, kind "product" = a real screenshot of the running product
   * (sample data only). The page labels each one so nobody mistakes a mockup for the product.
   */
  screens: {
    dashboard: { kind: "mockup", title: "Core dashboard", note: "Next.js & Supabase", src: "/concepts/pc-dashboard.webp" },
    analytics: { kind: "mockup", title: "Reporting & analytics", note: "Board view", src: "/concepts/pc-analytics.webp" },
  },
  pitch: "Why did fixing a login bug break live updates?",
  ask: "React Strict Mode gave me a way to reproduce it.",
} as const;

/** Screens shown beside the chapter they illustrate. `product` = real screenshot (sample data only), `mockup` = design screen. */
export type Shot = {
  chapter: "problem" | "decision" | "built" | "outcome";
  kind: "product" | "mockup";
  title: string;
  note: string;
  src: string;
  w: number;
  h: number;
  alt: string;
};
export const SHOTS: readonly Shot[] = [];

export const CONTACT = {
  eyebrow: "Full-time engineering roles · Canada",
  title: "Get In Touch",
  body: "I’m looking to join an engineering team in Canada. I’m based in Nanaimo, BC, and open to relocating or working remotely. If you’re hiring a junior developer, I’d love to hear what they’d work on first.",
  sayHello: "Email Abhay",
  footer: "Designed & built by Abhay Parashar",
} as const;

export const ABOUT = [
  "I graduated from Vancouver Island University in March 2026 with a BSc in Computer Science, three co-op terms and a 4.23/4.33 GPA.",
  "Before university, I managed client leads at A&A Exports in India. I’ve been on the other side of a CRM, trying to piece together what a customer asked for before writing a proposal.",
  "I’ve had the chance to start a product from scratch. Now I want to learn my way around a team’s existing codebase, get feedback on my pull requests and follow the features I work on into production.",
] as const;

export const EXPERIENCE = [
  {
    company: "Charvar Networks", role: "Lead Software Engineer", type: "Full-time", period: "Jan 2024 – Present", primary: true,
    scope: "Lead developer on PowerCompass Pro, from database design and code review to production deployments and client onboarding.",
    bullets: [
      "Joined Charvar during my degree and led development of PowerCompass Pro through beta. As the main code reviewer, I reviewed 200+ pull requests before they merged.",
      "Built configurable forms and role-based access for a CRM designed to serve multiple organizations.",
      "Onboarded clients and worked directly with beta users. I also built scheduled alerts for the app, email and Microsoft Teams.",
    ],
  },
  {
    company: "Input Logic", role: "Full Stack Developer", type: "Co-op", period: "May – Sep 2023", primary: true,
    scope: "Co-op placement at a software company of 30+ people.",
    bullets: [
      "Built a SQL diagramming tool during one co-op term, from the parser in Python to the interactive view in Next.js.",
      "My teammates reviewed my pull requests. When I needed to learn Django REST Framework, I built a small prototype before changing client code.",
    ],
  },
  {
    company: "VIU Help Desk", role: "Computer Science Help Desk Assistant", type: "Part-time", period: "Sep 2024 – May 2025", primary: false,
    scope: "",
    bullets: ["Helped students debug programs and reason through data structures, algorithms and object-oriented design.", "Wrote reference material that the department adopted."],
  },
  {
    company: "GDSC VIU", role: "Google Developer Student Club Lead", type: "Student leadership", period: "May – Dec 2022", primary: false,
    scope: "",
    bullets: ["Led a 12-person student team in the Google Solution Challenge and taught Git workshops on campus."],
  },
] as const;

/**
 * Featured projects. Each one answers the same five questions in the same order,
 * so a reader can compare them quickly. `links` only ever holds a project-specific URL.
 */
export const WORK = [
  {
    title: "SQL diagram editor", employer: "Input Logic",
    stack: ["Next.js", "Python", "Django REST Framework"],
    label: "Input Logic · Co-op",
    problem: "A client needed to see how tables fit together from SQL schema definitions.",
    contribution: "I built the parser in Python and the interactive diagram in Next.js, in one co-op term.",
    challenge: "No existing tool fit, so I wrote the layout rules myself, including the geometry that redraws connecting lines as you drag a table.",
    outcome: "An estimated 20% faster project setup, with about 90% user satisfaction (both estimates).",
    links: [],
    note: "Client work. The code is private.",
    href: "",
  },
  {
    title: "Broker training portal", employer: "Canadian insurance brokerage",
    stack: ["Next.js", "Django REST", "PostgreSQL", "AWS EC2"],
    label: "Insurance · Production",
    problem: "Brokers needed to track training alongside their client work.",
    contribution: "I built the training modules, client records and sign-in in one portal, with a Django API serving the Next.js interface.",
    challenge: "Two separately deployed apps, Next.js on Vercel and Django on AWS EC2, had to work together behind JWT sign-in.",
    outcome: "Live in production for a Canadian insurance brokerage.",
    links: [
      { label: "Open the live portal", url: "https://training-portal-pi.vercel.app" },
      { label: "Source on GitHub", url: "https://github.com/AbhayParasharhere/Training_Portal_PI" },
    ],
    note: "",
    href: "https://training-portal-pi.vercel.app",
  },
  {
    title: "Poster generator", employer: "Canadian insurance brokerage",
    stack: ["React", "Vite", "Django REST", "Docker", "nginx"],
    label: "Insurance · API integration",
    problem: "Advisors needed a way to put their own details on branded posters.",
    contribution: "I connected the React editor to the brokerage’s existing backend through a proxy, so advisors could sign in and customize a poster in their browser.",
    challenge: "The editor had to work with a backend that already existed, so I routed it through a proxy and shipped the Docker and nginx setup with CI.",
    outcome: "Delivered as paid client work.",
    links: [{ label: "Source on GitHub", url: "https://github.com/AbhayParasharhere/Poster-maker-frontend" }],
    note: "",
    href: "",
  },
] as const;

export const TECH = ["TypeScript", "React", "Next.js", "Python", "Django", "PostgreSQL", "Playwright"] as const;
export const NOTEWORTHY = {
  title: "Two smaller projects",
  note: "A closer look at the work behind the interface.",
  items: [
    { title: "ASCII Adventure", description: "Used geometry and trigonometry to calculate movement and collisions in a Linux terminal game.", stack: ["C++", "Linux"], url: "" },
    { title: "Event management API", description: "Built a REST API with a custom user model and token authentication. Packaged it with Docker and set up continuous integration.", stack: ["Django REST", "PostgreSQL", "GitHub Actions"], url: "https://github.com/AbhayParasharhere/Event-Management-API" },
  ],
} as const;

export const TAKES = [
  { title: "One fix exposed another bug", body: "On an operations tool for A&A Exports, I switched to a shared Supabase client to fix a race during token refresh. Then a live subscription started throwing an error. React Strict Mode gave me a reliable way to reproduce it by running the effect twice in development." },
  { title: "Two listeners, one channel", body: "Both runs asked for a channel named after the same table. The shared client returned the same channel twice. By the time the second run tried to add a listener, the first had already subscribed. Supabase rejects listeners added after subscription." },
  { title: "What I changed", body: "I kept the shared client and gave each run of the effect a unique channel name. That let each listener attach before its own subscription started, while keeping the token refresh fix in place." },
] as const;

export const SECTIONS = {
  about: "About", work: "Projects", experience: "Experience", think: "Debugging", contact: "Contact", caseStudy: "CRM case study",
} as const;

export const CHAT = { name: "Experience Bank AI", prompt: "Ask AI about my experience" } as const;

/** The optional 3D room. Plain words, one clear way in. */
export const ROOM_UI = {
  directory: "Explore projects",
  firstStop: "dashboard",
} as const;
