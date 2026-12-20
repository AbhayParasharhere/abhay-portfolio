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
  intro: "At Charvar Networks, I’m building a CRM for a local nonprofit. I write database access rules, onboard clients and work directly with staff during beta testing.",
  looking: "I’m looking for a full-time junior software engineering role in Canada.",
  seeWork: "Read the CRM story",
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
  headline: "The screens made sense to me. Then I watched staff use them.",
  lede: "At Charvar, I proposed PowerCompass Pro, designed its database and led user testing. Six conversations with nonprofit staff changed how I built it.",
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
      "I added Playwright tests for critical workflows and set up GitHub Actions to run them.",
    ],
  },
  outcome: {
    label: "Where it stands",
    body: [
      "I led four full product reviews to gather feedback on PowerCompass Pro. During the beta, I worked directly with users, gathered new requirements from clients and answered their technical questions.",
      "The rebuilt screens passed the next round of testing. What started as a one-week pause became a regular step in my process. I now review the workflow with staff before building the next screen.",
    ],
  },
  screens: {
    dashboard: { title: "Core dashboard", note: "Next.js & Supabase (design screen)", src: "/concepts/pc-dashboard.webp" },
    analytics: { title: "Reporting & analytics", note: "Board view (design screen)", src: "/concepts/pc-analytics.webp" },
  },
  pitch: "Why did fixing a login bug break live updates?",
  ask: "React Strict Mode gave me a way to reproduce it.",
} as const;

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
    company: "Charvar Networks", role: "Lead Software Engineer · Full-time", period: "Jan 2024 – Present",
    bullets: [
      "Joined Charvar during my degree and led development of PowerCompass Pro through beta. I reviewed 200+ pull requests, checking changes against the database schema and checked the access policies before merging.",
      "Built configurable forms and role-based access for a CRM designed to serve multiple organizations.",
      "Onboarded clients and worked directly with beta users. I also built scheduled alerts for the app, email and Microsoft Teams.",
    ],
  },
  {
    company: "Input Logic", role: "Full Stack Developer (Co-op)", period: "May – Sep 2023",
    bullets: [
      "Built a SQL diagramming tool during one co-op term, from the parser in Python to the interactive view in Next.js.",
      "My teammates reviewed my pull requests. When I needed to learn Django REST Framework, I built a small prototype before changing client code.",
    ],
  },
  {
    company: "VIU Help Desk", role: "Computer Science Help Desk Assistant", period: "Sep 2024 – May 2025",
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
    description: "A client wanted to see how tables fit together as they wrote SQL. I built a parser that turns schema definitions into a diagram. Drag a table and the connecting lines follow it. I worked out the geometry for redrawing those lines as the layout changes.",
    href: "",
  },
  {
    title: "Broker training portal", employer: "Canadian insurance brokerage",
    stack: ["Next.js", "Django REST", "PostgreSQL", "AWS EC2"],
    label: "Insurance · Production",
    description: "Brokers needed to track training alongside their client work. I built a course player, progress tracking and client records in one portal, with a Django API serving the Next.js interface.",
    href: "https://training-portal-pi.vercel.app",
  },
  {
    title: "Poster generator", employer: "Canadian insurance brokerage",
    stack: ["React", "Vite", "Django REST", "Docker", "nginx"],
    label: "Insurance · API integration",
    description: "Advisors needed a way to put their own details on branded posters. I connected the React editor to the brokerage’s existing backend through a proxy so advisors could sign in and customize a poster in their browser.",
    href: "",
  },
] as const;

export const TECH = ["TypeScript", "React", "Next.js", "Python", "Django", "PostgreSQL", "Playwright"] as const;
export const NOTEWORTHY = {
  title: "Two smaller projects",
  note: "A closer look at the work behind the interface.",
  items: [
    { title: "ASCII Adventure", description: "Used geometry and trigonometry to calculate movement and collisions in a Linux terminal game.", stack: ["C++", "Linux"] },
    { title: "Event management API", description: "Built a REST API with a custom user model and token authentication. Packaged it with Docker and set up continuous integration.", stack: ["Django REST", "PostgreSQL", "GitHub Actions"] },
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
