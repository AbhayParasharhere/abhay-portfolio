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
  intro: "At Charvar Networks, I led the build of a CRM for a local nonprofit. Its board can now pull up reports that staff used to compile by hand.",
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
  headline: "The screens made sense to me. Then I watched staff use them.",
  lede: "I proposed PowerCompass Pro at Charvar Networks and led development through beta. I designed the database, built the reporting dashboard and ran testing sessions with the people who would use it.",
  problem: {
    label: "The reporting bottleneck",
    body: [
      "NACL supports people with developmental disabilities. Its board needed a way to see what was happening across the organization without asking staff to prepare a report every time.",
      "The plan was to rebuild the old CRM in Microsoft Power Apps. I proposed a custom application where staff could configure their own forms and the board could check the numbers directly.",
    ],
  },
  decision: {
    label: "What six interviews changed",
    body: [
      "When we tested the first screens, I realized I’d misunderstood how staff did some of their day-to-day work.",
      "I paused feature development for a sprint and asked six employees to walk me through those tasks. I rebuilt the affected screens around their routines. The new versions passed the next round of testing, and I made workflow reviews a regular part of development.",
    ],
  },
  built: {
    label: "Who gets to see the records?",
    body: [
      "The board needed a summary. Access to the individual records behind it was a separate decision.",
      "I built the dashboard in Next.js and put the access rules in PostgreSQL using Supabase row-level security. Each organization could configure its own roles and forms. The database still enforced those rules if a request came from outside the interface.",
      "I wrote Playwright tests for critical workflows and set up GitHub Actions to run them on code changes.",
    ],
  },
  outcome: {
    label: "PowerCompass in beta",
    body: [
      "I led four full product reviews, onboarded clients and answered technical questions directly from users. Those conversations also helped me gather new requirements.",
      "NACL’s board now uses the dashboard to make operational decisions. An internal survey of employees and board members during user testing put satisfaction at about 95%.",
    ],
  },
  screens: {
    dashboard: { title: "Core dashboard", note: "Next.js & Supabase (design screen)", src: "/concepts/pc-dashboard.webp" },
    analytics: { title: "Reporting & analytics", note: "Board view (design screen)", src: "/concepts/pc-analytics.webp" },
  },
  pitch: "Why did fixing a sign-in bug break live updates?",
  ask: "A debugging story from my A&A Exports project.",
} as const;

export const CONTACT = {
  eyebrow: "Full-time engineering roles · Canada",
  title: "Get In Touch",
  body: "I’m based in Nanaimo, BC, and open to remote work or relocation within Canada. If you’re hiring a junior engineer, I’d love to hear about the team and the first problem you’d want me to tackle.",
  sayHello: "Email Abhay",
  footer: "Designed & built by Abhay Parashar",
} as const;

export const ABOUT = [
  "I used a CRM long before I built one. At my family’s export business in India, I’d go through client notes to figure out exactly what a buyer wanted before I could put a price and timeline in a proposal.",
  "I went on to study computer science at Vancouver Island University. I joined Charvar while I was still in school and graduated in March 2026 with a BSc, three co-op terms and a 4.23/4.33 GPA.",
  "I like being able to ask someone how a feature worked out for them a few weeks after I built it. I’m looking for a team where I can stay that close to users and work alongside engineers who know the product inside out.",
] as const;

export const EXPERIENCE = [
  {
    company: "Charvar Networks", role: "Lead Software Engineer · Full-time", period: "Jan 2024 – Present",
    bullets: [
      "Led PowerCompass Pro from proposal through beta. Designed the database, built configurable forms and implemented role-based access across organizations.",
      "Reviewed 200+ pull requests and handled deployments. During review, I checked database changes against the schema and the access policies for each role.",
      "Built scheduled alerts for the app, email and Microsoft Teams. Administrators can preview who will receive a notification before enabling a rule.",
    ],
  },
  {
    company: "Input Logic", role: "Full Stack Developer (Co-op)", period: "May – Sep 2023",
    bullets: [
      "Built a tool that turns SQL schemas into interactive diagrams, from the Python parser to the Next.js interface. Delivered it in one co-op term.",
      "Django REST Framework was new to me. I used the documentation and open-source examples to build a small prototype before touching client code.",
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
    description: "A client wanted to see how tables fit together as they wrote SQL. Parsing the schema gave me the relationships. I worked out how to redraw the connections as you drag a table across the screen.",
    href: "",
  },
  {
    title: "Broker training portal", employer: "Canadian insurance brokerage",
    stack: ["Next.js", "Django REST", "PostgreSQL", "AWS EC2"],
    label: "Insurance · Production",
    description: "I built a portal where insurance brokers can take a course, check their progress and manage client records. A Django REST API serves the Next.js interface, with training and client data stored in PostgreSQL.",
    href: "https://training-portal-pi.vercel.app",
  },
  {
    title: "Poster generator", employer: "Canadian insurance brokerage",
    stack: ["React", "Vite", "Django REST", "Docker", "nginx"],
    label: "Insurance · API integration",
    description: "Insurance advisors needed to put their own details on branded posters. I connected a React editor to the brokerage’s existing backend through a proxy so advisors could sign in and customize a poster in their browser.",
    href: "",
  },
] as const;

export const TECH = ["TypeScript", "React", "Next.js", "Python", "Django", "PostgreSQL", "Playwright"] as const;
export const NOTEWORTHY = {
  title: "Two smaller projects",
  note: "One for the Linux terminal, one for the web.",
  items: [
    { title: "ASCII Adventure", description: "Used geometry and trigonometry to calculate movement and collisions in a Linux terminal game.", stack: ["C++", "Linux"] },
    { title: "Event management API", description: "Built a REST API with a custom user model and token authentication. Packaged it with Docker and set up continuous integration.", stack: ["Django REST", "PostgreSQL", "GitHub Actions"] },
  ],
} as const;

export const TAKES = [
  { title: "One fix exposed another bug", body: "On an operations tool for A&A Exports, I switched to a shared Supabase client to stop competing requests from refreshing the same sign-in token. Then a live subscription started throwing an error. React Strict Mode ran the effect twice in development, which made the failure easy to reproduce." },
  { title: "Two listeners, one channel", body: "Both runs asked for a channel named after the same table. The shared client handed back the same channel twice. The first run had already subscribed by the time the second tried to add a listener. Supabase rejects listeners added after subscription." },
  { title: "What I changed", body: "I kept the shared client and gave each run of the effect a unique channel name. Each listener could now attach before its channel subscribed, and the token refresh fix stayed in place." },
] as const;

export const SECTIONS = {
  about: "About", work: "Projects", experience: "Experience", think: "Debugging", contact: "Contact", caseStudy: "CRM case study",
} as const;

export const CHAT = { name: "Experience Bank AI", prompt: "Ask AI about my experience" } as const;
