// Tailored one-page ATS resume — Affirm, Software Engineer II, Fullstack (Repayment UX).
// Compile: ~/.typst/bin/typst compile applications/resumes/affirm-full-stack.typ applications/resumes/affirm-full-stack.pdf

#let name = "Sparsh Jain"
#let phone = "+91 9717791297"
#let email = "sparshj2003@gmail.com"
#let linkedin = "linkedin.com/in/sparsh-jain2003"
#let github = "github.com/SplinterSword"
#let youtube = "youtube.com/@sparshjain3724"
#let portfolio = "job-search-repo-psi.vercel.app"

#let skills = (
  "Languages & Frameworks: TypeScript, JavaScript, Python, Go, React, Next.js, Node.js, Express, FastAPI",
  "Product & APIs: REST APIs, WebSockets, Server-Sent Events, OAuth and session-based authentication, role-based access control, multi-tenant systems, payment gateway integration (Stripe, PayU)",
  "Data, Testing & Infrastructure: PostgreSQL, MongoDB, pgvector, Docker, Google Cloud Platform, Microsoft Azure, GitHub Actions CI/CD, reusable components and documented test workflows",
)

#let experiences = (
  (
    company: "Cognitive Sprints",
    role: "Full Stack Engineer",
    location: "Remote, US",
    period: "May 2026 - Present",
    bullets: (
      "Architected ElevIQ from a blank repository by selecting React/TypeScript and Node.js/Express and designing a scalable folder structure, resulting in a three-engineer team that onboarded quickly from the docs and AI-agent rules.",
      "Shipped the 10+ screen participant portal in a day and the full platform solo by reusing components and building cohorts, memberships, roles, dashboards and reports end to end, resulting in delivery ahead of the hard deadline.",
      "Hardened invitations and role management by adding 72-hour expiry, revocation, owner-only controls and read-only modes, resulting in closed privilege-escalation paths and revivable dead organizations.",
    ),
  ),
  (
    company: "Medicoed",
    role: "Full Stack Engineer",
    location: "Remote, US",
    period: "Feb 2026 - Present",
    bullets: (
      "Took end-to-end ownership across three products by carrying Medicoed, Prasha and DBMCI's revision engine from frontend through backend and deployment, resulting in continuous production releases on web and mobile.",
      "Migrated payments from Stripe to PayU by building checkout and payment pages to the verification requirements, resulting in an approved end-to-end payment flow.",
      "Added an encrypted coupon system by implementing expiries, plan gating and influencer attribution with admin panels, resulting in controlled discounts and partner collaboration.",
      "Containerized and deployed both products by writing optimized 24MB Dockerfiles and least-privilege GCP CI/CD pipelines, resulting in cleanly separated test and production environments.",
    ),
  ),
)

#let projects = (
  (
    name: "Octogen",
    stack: "Next.js, TypeScript, tRPC, Prisma, pgvector, Gemini, Groq",
    links: "GitHub: github.com/SplinterSword/octogen",
    bullets: (
      "Built a full-stack application with typed tRPC APIs, Prisma and pgvector, resulting in vector search over per-file embeddings with grounded answers.",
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
