// Tailored one-page ATS resume — Maintouch (YC), Full-Stack Engineer (Remote).
// Compile: ~/.typst/bin/typst compile applications/resumes/maintouch-full-stack.typ applications/resumes/maintouch-full-stack.pdf

#let name = "Sparsh Jain"
#let phone = "+91 9717791297"
#let email = "sparshj2003@gmail.com"
#let linkedin = "linkedin.com/in/sparsh-jain2003"
#let github = "github.com/SplinterSword"
#let youtube = "youtube.com/@sparshjain3724"
#let portfolio = "job-search-repo-psi.vercel.app"

#let skills = (
  "Languages & Frameworks: TypeScript, JavaScript, Python, Go, React, Next.js, Node.js, Express, FastAPI",
  "AI & Agents: LLM integration (Gemini, Groq), AI agents and tool calling, Google Agent Development Kit, RAG, vector embeddings and semantic search, LLM evaluation",
  "Data & Infrastructure: PostgreSQL, MongoDB, pgvector, Docker, Google Cloud Platform, Microsoft Azure, GitHub Actions CI/CD, REST APIs, WebSockets, SSE",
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
      "Built an AI chat agent by wiring tool-calling access to live organization data and a knowledge base, resulting in real-time answers about participants, cohorts and roles alongside AI-generated alignment pathways.",
      "Demoed the completed portal and console to investors and clients by walking through live participant and admin flows, resulting in an enthusiastic response and a public launch on 19/08/26.",
    ),
  ),
  (
    company: "Medicoed",
    role: "Full Stack Engineer",
    location: "Remote, US",
    period: "Feb 2026 - Present",
    bullets: (
      "Took end-to-end ownership across three products by carrying Medicoed, Prasha and DBMCI's revision engine from frontend through backend and deployment, resulting in continuous production releases on web and mobile.",
      "Fixed unfair scoring by replacing keyword heuristics with semantic similarity and LLM evaluation, resulting in fair assessment when final diagnoses used different wording.",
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
      "Built a full-stack AI application with typed tRPC APIs, Prisma and pgvector, resulting in semantic retrieval over stored embeddings.",
    ),
  ),
  (
    name: "RAG Search Engine",
    stack: "Python, BM25, Gemini, CLIP, Cross-Encoder",
    links: "GitHub: github.com/SplinterSword/RAG-Search-Engine",
    bullets: (
      "Built a hybrid retrieval pipeline combining BM25, semantic embeddings and cross-encoder reranking, resulting in relevant results with optional retrieval-augmented answers.",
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
