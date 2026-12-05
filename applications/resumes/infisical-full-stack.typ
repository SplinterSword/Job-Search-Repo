// Tailored one-page ATS resume — Infisical, Full Stack Engineer.
// Compile: ~/.typst/bin/typst compile applications/resumes/infisical-full-stack.typ applications/resumes/infisical-full-stack.pdf

#let name = "Sparsh Jain"
#let phone = "+91 9717791297"
#let email = "sparshj2003@gmail.com"
#let linkedin = "linkedin.com/in/sparsh-jain2003"
#let github = "github.com/SplinterSword"
#let youtube = "youtube.com/@sparshjain3724"
#let portfolio = "job-search-repo-psi.vercel.app"

#let skills = (
  "Languages & Frameworks: TypeScript, JavaScript, Python, Go, React, Next.js, Node.js, Express, FastAPI",
  "Security & Architecture: OAuth and session-based authentication, RBAC, multi-tenant systems, Web Crypto API, REST APIs, WebSockets, SSE",
  "Data & Infrastructure: PostgreSQL, MongoDB, pgvector, Docker, Google Cloud Platform, Microsoft Azure, GitHub Actions CI/CD",
)

#let experiences = (
  (
    company: "Cognitive Sprints",
    role: "Full Stack Engineer",
    location: "Remote, US",
    period: "May 2026 - Present",
    bullets: (
      "Architected ElevIQ from a blank repository by selecting React/TypeScript and Node.js/Express and designing a scalable folder structure, resulting in a three-engineer team that onboarded quickly from the docs and AI-agent rules.",
      "Hardened invitations and role management by adding 72-hour expiry, revocation, owner-only controls and read-only modes, resulting in closed privilege-escalation paths and revivable dead organizations.",
      "Built an AI chat agent by wiring tool-calling access to live organization data and a knowledge base, resulting in real-time answers about participants, cohorts and roles.",
    ),
  ),
  (
    company: "Medicoed",
    role: "Full Stack Engineer",
    location: "Remote, US",
    period: "Feb 2026 - Present",
    bullets: (
      "Took end-to-end ownership across three products by carrying Medicoed, Prasha and DBMCI's revision engine from frontend through backend and deployment, resulting in continuous production releases on web and mobile.",
      "Added an encrypted coupon system by implementing expiries, plan gating and influencer attribution with admin panels, resulting in controlled discounts and partner collaboration.",
      "Containerized and deployed both products by writing optimized 24MB Dockerfiles and least-privilege GCP CI/CD pipelines, resulting in cleanly separated test and production environments.",
    ),
  ),
  (
    company: "AfterQuery",
    role: "Software Engineer",
    location: "Remote, US",
    period: "Aug 2025 - Jan 2026",
    bullets: (
      "Automated LLM testing by writing shell-scripting pipelines, resulting in hands-off evaluation and clear per-model performance insights.",
    ),
  ),
)

#let projects = (
  (
    name: "Passwuts",
    stack: "Next.js, TypeScript, Web Crypto API, Firebase, Manifest V3",
    links: "GitHub: github.com/SplinterSword/Passwuts",
    bullets: (
      "Built a browser extension that keeps credentials encrypted client-side using the Web Crypto API, resulting in secrets that never leave the device in plaintext.",
    ),
  ),
  (
    name: "GitMarks",
    stack: "Go, Lua, Neovim, MongoDB, Docker",
    links: "GitHub: github.com/SplinterSword/gitmarks",
    bullets: (
      "Built a Go-backed developer tool with a Neovim plugin and MongoDB persistence, resulting in a containerized workflow for bookmarking technical references.",
    ),
  ),
)

#let education = (
  degree: "B.Tech",
  field: "Electronics and Communication",
  school: "Jaypee Institute of Information Technology",
  year: "2026",
  cgpa: "7.74",
)

#set page(paper: "us-letter", margin: (x: 0.45in, y: 0.45in))
#set text(size: 9pt, font: "Libertinus Serif")
#set par(leading: 0.5em, spacing: 0pt)

#let section(title, body) = {
  v(0.5em)
  text(size: 9.5pt, weight: "bold")[#upper(title)]
  linebreak()
  line(length: 100%, stroke: 0.4pt)
  v(0.2em)
  body
}

#align(center)[
  #text(size: 16pt, weight: "bold")[#name] \
  #text(size: 8.5pt)[#phone | #email | #linkedin | #github | #youtube | #portfolio]
]

#section("Technical Skills")[
  #for s in skills [
    #s \
  ]
]

#section("Experience")[
  #for e in experiences [
    #text(weight: "bold")[#e.company] | #e.role | #e.location \
    #text(size: 8pt, style: "italic")[#e.period] \
    #for b in e.bullets [
      - #b
    ]
    #v(0.3em)
  ]
]

#section("Projects")[
  #for p in projects [
    #text(weight: "bold")[#p.name] | #p.stack \
    #text(size: 8pt)[#p.links] \
    #for b in p.bullets [
      - #b
    ]
    #v(0.3em)
  ]
]

#section("Education")[
  #text(weight: "bold")[#education.degree], #education.field | #education.school \
  #education.year | CGPA: #education.cgpa
]
