// Tailored one-page ATS resume — CENSUS SA, Junior AI Engineer.
// Compile: ~/.typst/bin/typst compile applications/resumes/census-junior-ai.typ applications/resumes/census-junior-ai.pdf

#let name = "Sparsh Jain"
#let phone = "+91 9717791297"
#let email = "sparshj2003@gmail.com"
#let linkedin = "linkedin.com/in/sparsh-jain2003"
#let github = "github.com/SplinterSword"
#let youtube = "youtube.com/@sparshjain3724"
#let portfolio = "job-search-repo-psi.vercel.app"

#let skills = (
  "Languages & Frameworks: Python, TypeScript, JavaScript, FastAPI, Flask, Streamlit, React, Next.js, Node.js",
  "AI & Machine Learning: Retrieval-Augmented Generation (RAG), LLM integration (Gemini, Groq), AI agents and tool calling, Google Agent Development Kit, vector embeddings and semantic search, XGBoost, computer vision (OpenCV, YOLOv8)",
  "Data & Infrastructure: PostgreSQL, MongoDB, pgvector, SQLite, Docker, Google Cloud Platform, Microsoft Azure, GitHub Actions CI/CD, REST APIs, Git and PR-based review",
)

#let experiences = (
  (
    company: "Medicoed",
    role: "Full Stack Engineer",
    location: "Remote, US",
    period: "Feb 2026 - Present",
    bullets: (
      "Designed DBMCI's revision engine by parsing 100+ page PDFs into markdown and applying semantic chunking with typed metadata, resulting in source-cited, hallucination-free retrieval.",
      "Fixed unfair scoring by replacing keyword heuristics with semantic similarity and LLM evaluation, resulting in fair assessment when final diagnoses used different wording.",
      "Built the OPD clinical simulation by implementing the full flow from history taking through handover, resulting in a 35+ screen product with metadata-tagged actions ready for scoring.",
      "Solved AI case convergence by sampling random diagnoses from the available options as prompts, resulting in varied, realistic cases without a training database.",
    ),
  ),
  (
    company: "Cognitive Sprints",
    role: "Full Stack Engineer",
    location: "Remote, US",
    period: "May 2026 - Present",
    bullets: (
      "Built an AI chat agent by wiring tool-calling access to live organization data and a knowledge base, resulting in real-time answers about participants, cohorts and roles alongside AI-generated alignment pathways.",
      "Replaced a proposed web-scraping approach by integrating official CIP CSV datasets, fuzzy matching and the O*NET API during the approval wait, resulting in automatic role and capability assignment with only minor fixes once the key arrived.",
    ),
  ),
)

#let projects = (
  (
    name: "RAG Search Engine",
    stack: "Python, BM25, Gemini, CLIP, Cross-Encoder",
    links: "GitHub: github.com/SplinterSword/RAG-Search-Engine",
    bullets: (
      "Built a hybrid retrieval pipeline combining BM25, semantic embeddings, reciprocal-rank fusion and a cross-encoder reranker, resulting in relevant results with optional retrieval-augmented answers.",
    ),
  ),
  (
    name: "EyeNet",
    stack: "Python, OpenCV, YOLOv8, Flask, SQLite, SSE",
    links: "GitHub: github.com/SplinterSword/EyeNet",
    bullets: (
      "Built a real-time computer-vision pipeline with YOLOv8 hazard detection and a Flask dashboard that streams live alerts over Server-Sent Events, resulting in severity-sorted alerts in the browser.",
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
