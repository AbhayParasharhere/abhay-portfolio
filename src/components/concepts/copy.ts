export const LINKS = {
  email: "abhayparasharr@gmail.com",
  github: "https://github.com/AbhayParasharhere",
  linkedin: "https://linkedin.com/in/parashar-abhay",
} as const;

export const HERO = {
  /** Two short status pills: who he is, and what he wants. */
  badge: "2026 CS graduate · Nanaimo, BC",
  available: "Open to junior roles · Canada",
  hello: "Hi, I’m",
  name: "Abhay Parashar.",
  headline: "Full-stack software engineer",
  intro: "At Charvar Networks, I proposed and led development of PowerCompass Pro, a multi-tenant CRM now in beta. I work directly with the people who use it, from gathering requirements to rolling out new features.",
  looking: "I’m looking for a full-time junior software engineering role in Canada.",
  seeWork: "Read the case study",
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
  headline: "Building a nonprofit’s core CRM from the ground up",
  lede: "When the board at NACL needed an operational report, someone on staff had to compile it by hand. Today, board members can pull up the numbers themselves.",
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
    label: "The proposal",
    body: [
      "NACL is a nonprofit that supports people with developmental disabilities. The original plan was to rebuild its existing CRM in Microsoft Power Apps.",
      "I proposed a custom application that would let staff configure their own forms and give the board a reporting dashboard. Once the proposal was approved, I led the build at Charvar.",
    ],
  },
  decision: {
    label: "Testing with staff",
    body: [
      "During testing, I found that some of the screens I’d designed didn’t fit the way staff worked. I paused feature development for a sprint and asked six employees to walk me through their routines.",
      "I rebuilt those screens using what they showed me. The changes passed the next round of testing, and we added a workflow review to the development process.",
    ],
  },
  built: {
    label: "Data access and reporting",
    body: [
      "A board member needs to see trends across the organization. Whether they can open an individual record is a separate question.",
      "I built the dashboard in Next.js and used PostgreSQL row-level security in Supabase to control which records each person can access. The database enforces those rules even when a request comes from outside the app.",
      "I wrote Playwright tests for the critical workflows.",
    ],
  },
  outcome: {
    label: "The beta",
    body: [
      "I led four full product reviews, onboarded clients and answered users’ technical questions. I also gathered new requirements directly from clients as they tried the software.",
      "An internal survey of NACL employees and board members during user testing put satisfaction at about 95%.",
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
  pitch: "A bug in live updates at A&A Exports",
  ask: "I could reproduce it every time React ran the same effect twice.",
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
export const SHOTS: readonly Shot[] = [
  {
    chapter: "problem",
    kind: "product",
    title: "Forms staff define themselves",
    note: "The Data Forms admin screen. Sample account; organization name and logo removed.",
    src: "/concepts/pc-forms.webp",
    w: 1413,
    h: 778,
    alt: "PowerCompass Pro Data Forms admin screen listing forms such as Allergies, Daily Journal and Daily Personal Care, each with its fields",
  },
  {
    chapter: "built",
    kind: "product",
    title: "Data access, set per role",
    note: "Create, read, update and delete rights for each table. Sample account; organization name and logo removed.",
    src: "/concepts/pc-access.webp",
    w: 1413,
    h: 800,
    alt: "PowerCompass Pro role editor with a Data Access table that sets create, read, update and delete permissions for each table",
  },
];

export const CONTACT = {
  eyebrow: "Nanaimo, BC · Canada",
  title: "Get In Touch",
  body: "I’m looking for a full-time software engineering role in Canada. I’m based in Nanaimo, BC, and open to relocation or remote work. The easiest way to reach me is by email.",
  sayHello: "Email Abhay",
  footer: "Designed & built by Abhay Parashar",
} as const;

export const ABOUT = [
  "My mother runs a manufacturing business in India. Before studying computer science, I spent two years helping her manage customer inquiries, prepare proposals and troubleshoot software for the team.",
  "A few years later, I found myself building the kind of software I used to work with.",
  "I graduated from Vancouver Island University in March 2026 with a BSc in Computer Science, a 4.23/4.33 GPA and three co-op terms. Outside of work, I enjoy boxing, learning languages and building small side projects.",
] as const;

export const EXPERIENCE = [
  {
    company: "Charvar Networks", role: "Lead Software Engineer", type: "Full-time", period: "Jan 2024 – Present", primary: true,
    scope: "Lead developer on PowerCompass Pro, from database design and code review to production deployments and client onboarding.",
    bullets: [
      "Led PowerCompass Pro from the initial proposal through beta. Designed the database and built configurable forms, role-based access and reporting for a multi-tenant CRM designed to support multiple organizations.",
      "As the main code reviewer, I reviewed 200+ pull requests before they merged, and I handle production deployments.",
      "Built scheduled alerts for the app, email and Microsoft Teams. Administrators can preview and test an alert before turning it on.",
    ],
  },
  {
    company: "Input Logic", role: "Full Stack Developer", type: "Co-op", period: "May – Sep 2023", primary: true,
    scope: "Co-op placement at a software company of 30+ people.",
    bullets: [
      "Built an interactive database diagramming tool with Next.js and Django REST Framework. Wrote the SQL parser and the rendering logic that keeps relationships visible as users move tables around.",
      "Delivered the tool in one co-op term while contributing to other client projects with the development team.",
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
    problem: "A client wanted to visualize a database while writing SQL.",
    contribution: "I built the parser in Python and the interactive diagram in Next.js, in one co-op term.",
    challenge: "Keeping the diagram readable as tables moved. I worked out how to recalculate the connecting lines as the user drags each table.",
    outcome: "An estimated 20% faster project setup, with about 90% user satisfaction (both estimates).",
    links: [],
    note: "Client work. The code is private.",
    href: "",
  },
  {
    title: "Broker training portal", employer: "Canadian insurance brokerage",
    stack: ["Next.js", "Django REST", "PostgreSQL", "AWS EC2"],
    label: "Insurance · Production",
    problem: "Brokers needed to take their training and manage client records in one place.",
    contribution: "I built the portal in Next.js, with a Django REST API and PostgreSQL behind it.",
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
    problem: "Insurance advisors needed to personalize branded posters with their own details.",
    contribution: "I built a React editor that lets advisors personalize posters in their browser, and connected it to the brokerage’s existing backend through a proxy so they could sign in with their accounts.",
    challenge: "The editor had to work with a backend that already existed, so I routed requests through a proxy and set up the Docker and nginx deployment.",
    outcome: "Delivered as paid client work.",
    links: [{ label: "Source on GitHub", url: "https://github.com/AbhayParasharhere/Poster-maker-frontend" }],
    note: "",
    href: "",
  },
] as const;

export const TECH = ["TypeScript", "React", "Next.js", "Python", "Django", "PostgreSQL", "Playwright"] as const;
export const NOTEWORTHY = {
  title: "Other projects",
  note: "A terminal game and a REST API.",
  items: [
    { title: "ASCII Adventure", description: "Used geometry and trigonometry to calculate movement and collisions in a Linux terminal game.", stack: ["C++", "Linux"], url: "" },
    { title: "Event management API", description: "Built a REST API with a custom user model and token authentication. Packaged it with Docker and set up continuous integration.", stack: ["Django REST", "PostgreSQL", "GitHub Actions"], url: "https://github.com/AbhayParasharhere/Event-Management-API" },
  ],
} as const;

export const TAKES = [
  { title: "The first fix", body: "I switched to a shared Supabase client in an operations tool I built for A&A Exports. That stopped two requests from trying to refresh the same token at once. Then a live subscription started throwing an error." },
  { title: "How I reproduced it", body: "React Strict Mode ran the effect twice in development. Both runs requested a channel named after the same table, so the shared client returned the same channel twice. The second run tried to add a listener after the first had already subscribed. Supabase rejects that." },
  { title: "The change that worked", body: "I kept the shared client and gave each run of the effect a unique channel name. Each listener could attach before its own channel subscribed, and the token refresh fix stayed in place." },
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
