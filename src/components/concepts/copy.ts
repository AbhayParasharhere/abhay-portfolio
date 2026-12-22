export const LINKS = {
  email: "abhayparasharr@gmail.com",
  github: "https://github.com/AbhayParasharhere",
  portalSource: "https://github.com/AbhayParasharhere/Training_Portal_PI",
  linkedin: "https://linkedin.com/in/parashar-abhay",
} as const;

export const HERO = {
  /** Two short status pills: who he is, and what he wants. */
  badge: "Nanaimo, BC",
  available: "Open to junior roles",
  hello: "Hi, I’m",
  name: "Abhay Parashar.",
  headline: "Full-stack software engineer",
  intro: "I graduated in 2026. I’ve been building software for clients since 2023.",
  current: "At Charvar Networks, I work directly with users. I’ve reviewed over 200 pull requests and handle production releases.",
  ai: "AI project in progress · Gemini and TypeScript",
  looking: "I’m looking for a full-time junior software engineering role in Canada.",
  seeWork: "View experience",
  getInTouch: "Email me",
  examples: [
    { title: "Broker training portal", detail: "Next.js and Django · Source on GitHub", href: LINKS.portalSource },
    { title: "Forms staff can edit themselves", detail: "PowerCompass Pro · Design decisions", href: "#form-editor" },
    { title: "Why live updates stopped working", detail: "React and Supabase · Debugging notes", href: "#think" },
  ],
  resume: "Résumé (PDF)",
} as const;

/** The top navigation. Order matters: it is what an employer scans first. */
export const NAV = [
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#work" },
  { name: "About", href: "#about" },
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
  headline: "Why I paused the build",
  lede: "The screens I’d designed made sense to me. Then I watched staff try to use them.",
  context: "I’d given NACL staff too much to read while they were setting goals with the people they support.",
  pause: "I paused feature work for a sprint. Six staff members walked me through their day.",
  redesign: "I replaced blocks of text with visual cues so staff could spot the next step.",
  review: "NACL staff wanted more time with the people they support and less time in the CRM. I kept bringing designs back to them, and together we cut features they didn’t need.",
  guide: "When I wrote the user guide, I started with the tasks they’d shown me. Someone setting a goal could go straight to that task without learning the whole CRM first.",
  retest: "The revised screens passed the next round of testing. We made workflow reviews a regular part of development.",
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
    label: "Staff",
    title: "Staff can change the forms themselves.",
    body: [
      "NACL had planned to replace its old CRM with Microsoft Power Apps. I proposed a custom system that would let staff decide what information to collect.",
      "A daily journal needs different fields from an allergy record. I built a form editor so staff could change those fields themselves without waiting for me to ship an update.",
    ],
  },
  decision: {
    label: "The board",
    title: "What was the board trying to decide?",
    body: [
      "Staff prepared reports by hand for NACL’s board. Before designing the dashboard, I asked board members to show me how they used those reports.",
      "We worked through actual decisions together. I built a Next.js dashboard around the questions that came up. Board members now look up the figures themselves.",
    ],
  },
  built: {
    label: "Permissions",
    title: "Seeing a trend shouldn’t mean seeing every record.",
    body: [
      "The board needed a view across NACL. Access to an individual’s records was a separate decision.",
      "I built a role editor and used PostgreSQL row-level security in Supabase to enforce access rules in the database. That way, the same restrictions apply even when a request skips the interface.",
    ],
  },
  outcome: {
    label: "Beta feedback",
    title: "What the board noticed",
    body: [
      "Several board members singled out the dashboard as the biggest improvement over their old system.",
      "Across the whole CRM, an internal survey of NACL staff and board members during testing put satisfaction at about 95%.",
    ],
  },
  /**
   * kind "mockup" = a design screen, kind "product" = a real screenshot of the running product
   * (sample data only). The page labels each one so nobody mistakes a mockup for the product.
   */
  screens: {
    dashboard: { kind: "mockup", title: "Core dashboard", note: "Design mockup", src: "/concepts/pc-dashboard.webp" },
    analytics: { kind: "mockup", title: "Reporting & analytics", note: "Board view", src: "/concepts/pc-analytics.webp" },
  },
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
    note: "Compare the Allergies and Daily Journal rows. Each lists the fields staff chose for that form.",
    src: "/concepts/pc-forms.webp",
    w: 1413,
    h: 778,
    alt: "PowerCompass Pro Data Forms admin screen listing forms such as Allergies, Daily Journal and Daily Personal Care, each with its fields",
  },
  {
    chapter: "decision",
    kind: "mockup",
    title: "Board dashboard",
    note: "The board view brings operational figures together in one place.",
    src: STORY.screens.analytics.src,
    w: 1600,
    h: 1040,
    alt: "Design mockup of the PowerCompass reporting dashboard for board members",
  },
  {
    chapter: "built",
    kind: "product",
    title: "Data access, set per role",
    note: "An administrator can let a role read a table without letting it change or delete records.",
    src: "/concepts/pc-access.webp",
    w: 1413,
    h: 800,
    alt: "PowerCompass Pro role editor with a Data Access table that sets create, read, update and delete permissions for each table",
  },
];

export const CONTACT = {
  eyebrow: "Nanaimo, BC · Canada",
  title: "Get In Touch",
  body: "I’m looking for a full-time junior software engineering role in Canada. I’m open to remote work or relocation.",
  sayHello: "Email Abhay",
  footer: "Designed & built by Abhay Parashar",
} as const;

export const AI_WORK = {
  title: "What I’m learning in AI engineering",
  now: "I’m building a portfolio assistant with TypeScript, Next.js and the Gemini API. When someone asks “What did you build yourself?” I want it to distinguish my work from the team’s and say when my notes don’t cover it.",
  next: "I’m practising tool calling in TypeScript. Next, I plan to give the assistant a tool to look up individual projects and test its answers against my notes.",
} as const;

export const ABOUT = [
  "At A&A Exports, I spent two years handling customer inquiries, preparing proposals and troubleshooting software. I later built an operations tool for the same team.",
  "I graduated from Vancouver Island University in March 2026 with a BSc in Computer Science, a 4.23/4.33 GPA and three co-op terms. Outside of work, I enjoy boxing, learning languages and building small side projects.",
] as const;

export const EXPERIENCE = [
  {
    company: "Charvar Networks", role: "Lead Software Engineer", type: "Full-time", period: "Jan 2024 – Present", primary: true,
    scope: "I proposed PowerCompass Pro, a CRM for a nonprofit, and led development through beta. I designed the database and built the tools staff use to manage forms, permissions and reports.",
    bullets: [
      "Led PowerCompass Pro from the initial proposal through beta. Designed the database and built configurable forms, role-based access and reporting for a multi-tenant CRM designed to support multiple organizations.",
      "As the main code reviewer, I reviewed 200+ pull requests before they merged, and I handle production deployments.",
      "Built scheduled alerts for the app, email and Microsoft Teams. Administrators can preview and test an alert before turning it on.",
    ],
  },
  {
    company: "Input Logic", role: "Full Stack Developer", type: "Co-op", period: "May – Sep 2023", primary: true,
    scope: "I wrote a Python parser that turns SQL into an interactive diagram. In Next.js, I built the logic that keeps tables connected as you drag them.",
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
    id: "sql-editor", title: "SQL diagram editor", employer: "Input Logic",
    stack: ["Next.js", "Python", "Django REST Framework"],
    label: "Input Logic · Co-op",
    problem: "A client wanted to visualize a database while writing SQL.",
    contribution: "I built the parser in Python and the interactive diagram in Next.js, in one co-op term.",
    challenge: "Keeping the diagram readable as tables moved. I worked out how to recalculate the connecting lines as the user drags each table.",
    outcome: "Delivered in one co-op term alongside other client work.",
    links: [],
    note: "Client work. The code is private.",
    href: "",
  },
  {
    id: "training-portal", title: "Broker training portal", employer: "Canadian insurance brokerage",
    stack: ["Next.js", "Django REST", "PostgreSQL", "AWS EC2"],
    label: "Insurance · Production",
    problem: "Brokers needed to take their training and manage client records in one place.",
    contribution: "I built the portal in Next.js, with a Django REST API and PostgreSQL behind it.",
    challenge: "Two separately deployed apps, Next.js on Vercel and Django on AWS EC2, had to work together behind JWT sign-in.",
    outcome: "Live in production for a Canadian insurance brokerage.",
    links: [
      { label: "Open the live portal", url: "https://training-portal-pi.vercel.app" },
      { label: "Source on GitHub", url: LINKS.portalSource },
    ],
    note: "",
    href: "https://training-portal-pi.vercel.app",
  },
  {
    id: "poster-generator", title: "Poster generator", employer: "Canadian insurance brokerage",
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
