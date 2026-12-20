export const LINKS = {
  email: "abhayparasharr@gmail.com",
  github: "https://github.com/AbhayParasharhere",
  linkedin: "https://linkedin.com/in/parashar-abhay",
} as const;

export const HERO = {
  badge: "2026 CS graduate · Nanaimo, BC",
  hello: "Hi, I’m",
  name: "Abhay Parashar.",
  headline: "Full-stack software engineer",
  intro: "At Charvar Networks, I proposed and led development of PowerCompass Pro, a multi-tenant CRM now in beta. I work directly with the people who use it, from gathering requirements to rolling out new features.",
  looking: "I’m looking for a full-time junior software engineering role in Canada.",
  seeWork: "Read the case study",
  getInTouch: "Email me",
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
      "I wrote Playwright tests for critical workflows and set up GitHub Actions to run them.",
    ],
  },
  outcome: {
    label: "The beta",
    body: [
      "I led four full product reviews, onboarded clients and answered users’ technical questions. I also gathered new requirements directly from clients as they tried the software.",
      "An internal survey of NACL employees and board members during user testing put satisfaction at about 95%.",
    ],
  },
  screens: {
    dashboard: { title: "Core dashboard", note: "Next.js & Supabase (design screen)", src: "/concepts/pc-dashboard.webp" },
    analytics: { title: "Reporting & analytics", note: "Board view (design screen)", src: "/concepts/pc-analytics.webp" },
  },
  pitch: "A bug in live updates at A&A Exports",
  ask: "I could reproduce it every time React ran the same effect twice.",
} as const;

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
    company: "Charvar Networks", role: "Lead Software Engineer · Full-time", period: "Jan 2024 – Present",
    bullets: [
      "Led PowerCompass Pro from the initial proposal through beta. Designed the database and built configurable forms, role-based access and reporting for a CRM that supports multiple organizations.",
      "Reviewed 200+ pull requests and handled deployments. Checked changes to the database schema and access policies before merging.",
      "Built scheduled alerts for the app, email and Microsoft Teams. Administrators can preview who will receive an alert before enabling a rule.",
    ],
  },
  {
    company: "Input Logic", role: "Full Stack Developer (Co-op)", period: "May – Sep 2023",
    bullets: [
      "Built an interactive database diagramming tool with Next.js and Django REST Framework. Wrote the SQL parser and the rendering logic that keeps relationships visible as users move tables around.",
      "Delivered the tool in one co-op term while contributing to other client projects with the development team.",
    ],
  },
  {
    company: "VIU Help Desk", role: "Computer Science Help Desk Assistant · Part-time", period: "Sep 2024 – May 2025",
    bullets: ["Helped students debug programs and reason through data structures, algorithms and object-oriented design.", "Wrote reference material that the department adopted."],
  },
  {
    company: "GDSC VIU", role: "Google Developer Student Club Lead", period: "May – Dec 2022",
    bullets: ["Led a 12-person student team in the Google Solution Challenge and taught Git workshops on campus."],
  },
] as const;

export const WORK = [
  {
    title: "SQL diagram editor", employer: "Input Logic",
    stack: ["Next.js", "Python", "Django REST Framework"],
    label: "Input Logic · Co-op",
    description: "A client wanted to visualize a database while writing SQL. The tricky part was keeping the diagram readable as tables moved. I worked out how to recalculate the connecting lines as the user drags each table.",
    href: "",
  },
  {
    title: "Broker training portal", employer: "Canadian insurance brokerage",
    stack: ["Next.js", "Django REST", "PostgreSQL", "AWS EC2"],
    label: "Insurance · Production",
    description: "Brokers can take a course, check their progress and manage client records in one portal. I built the course player and progress tracking in Next.js, with a Django REST API and PostgreSQL behind them.",
    href: "https://training-portal-pi.vercel.app",
  },
  {
    title: "Poster generator", employer: "Canadian insurance brokerage",
    stack: ["React", "Vite", "Django REST", "Docker", "nginx"],
    label: "Insurance · API integration",
    description: "I built a React editor that lets insurance advisors personalize branded posters in their browser. I connected it to the brokerage’s existing backend through a proxy so advisors could sign in with their accounts.",
    href: "",
  },
] as const;

export const TECH = ["TypeScript", "React", "Next.js", "Python", "Django", "PostgreSQL", "Playwright"] as const;
export const NOTEWORTHY = {
  title: "Other projects",
  note: "A terminal game and a REST API.",
  items: [
    { title: "ASCII Adventure", description: "Used geometry and trigonometry to calculate movement and collisions in a Linux terminal game.", stack: ["C++", "Linux"] },
    { title: "Event management API", description: "Built a REST API with a custom user model and token authentication. Packaged it with Docker and set up continuous integration.", stack: ["Django REST", "PostgreSQL", "GitHub Actions"] },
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
