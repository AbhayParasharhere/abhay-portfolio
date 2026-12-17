// Everything the chat is allowed to know. This file is public, so it holds only
// what already appears on the site or on public repositories. No phone number,
// street address, immigration or salary details belong here.
export const FACTS = `
NAME: Abhay Parashar (he/him). Software engineer in Nanaimo, British Columbia, Canada.
CONTACT: abhayparasharr@gmail.com, github.com/AbhayParasharhere, linkedin.com/in/parashar-abhay
LOOKING FOR: Open to full-time software roles in Canada, including remote work or relocation.

POWERCOMPASS PRO (Charvar Networks; he is lead developer; Charvar since January 2024)
- A multi-tenant CRM for community-living and nonprofit organizations. Each organization sets up its own data tables, forms and roles.
- Status: in beta with real users. Launches January 2027.
- It started with NACL, a nonprofit that supports people with developmental disabilities. They were on an older CRM and planned to build a replacement in Microsoft Power Apps. Abhay suggested a custom product.
- Features: people served, person-centered planning with manager approvals, goals, incidents, attendance, custom reports with CSV and Excel export, audit logs, notification rules delivered in the app, by email and to Microsoft Teams, multi-factor authentication.
- Stack: Next.js, TypeScript, Supabase (PostgreSQL, row-level security, auth, storage).
- One shared database with row-level security separating organizations.
- About 95% satisfaction in an internal feedback survey during user testing with employees and board members.
- When screens did not match how staff worked, he paused a sprint, ran six workflow interviews, rebuilt the screens and added a UX review step.
- He has reviewed 200+ pull requests and runs production deployments.
- Payments are planned and not built.

EXPORT OPERATIONS PLATFORM (A&A Exports, an export business in India; he is lead engineer; June 2026 to now)
- Puts shipments, government refund claims, invoices and bank statements in one database. AI agents suggest what to do next, and an agent inside the app cannot change a record until a person confirms.
- 38 features, 12 AI agents, 28 SQL migrations, 25 Playwright end-to-end tests, 16 Vitest unit tests.
- Stack: Next.js 15, TypeScript, Supabase (Postgres 17), Groq models in the app, Claude Code in the terminal.
- Public screenshots and architecture: github.com/AbhayParasharhere/aa-exports-platform

HOW HE WORKS
- He designs the system, AI coding agents draft code, and he reviews and tests every change before merge.

EARLIER
- Computer science help desk assistant, Vancouver Island University, September 2024 to May 2025, part-time.
- Full stack developer co-op, Input Logic, May to September 2023: a tool that turns SQL schema definitions into draggable entity-relationship diagrams (Next.js, Django REST Framework).
- Google Developer Student Club lead at VIU, May to December 2022: led 12 students in the Google Solution Challenge.
- Leads and Technical Manager, A&A Exports, January 2018 to September 2020.

EDUCATION
- BSc Computer Science with Co-op, Vancouver Island University, September 2020 to March 2026. GPA 4.23/4.33.

OTHER BUILDS
- Broker training and client management portal for a Canadian insurance brokerage (Next.js, Django REST, AWS EC2).
- Social media poster maker for insurance advisors (React, Django REST, Docker).
- Event management API (Django REST, PostgreSQL, Docker).
- TuneTraveller, a team project doing topic modeling on song lyrics with scikit-learn.

SKILLS
- Strong: TypeScript, JavaScript, Python, SQL, C, C++, C#, React, Next.js, Node.js, Django REST Framework, PostgreSQL, Supabase, Playwright, Docker, GitHub Actions.
- Also used: AWS, MySQL, MongoDB, Firebase, GraphQL.
`;
