// One-page resume base template.
// Fill the variables below, then compile with: typst compile base.typ

#let name = "Your Name"
#let phone = "+91 00000 00000"
#let email = "you@example.com"
#let linkedin = "linkedin.com/in/your-handle"
#let github = "github.com/your-handle"
#let youtube = "youtube.com/@your-handle"
#let portfolio = "job-search-repo-psi.vercel.app"

#let skills = (
  "Languages & Frameworks: TypeScript, JavaScript, Python, React, Next.js",
  "Data & Infrastructure: MongoDB, PostgreSQL, Docker, GCP, GitHub Actions CI/CD",
  "Other: REST APIs, WebSockets, RAG / LLM Integration, Capacitor",
)

#let experiences = (
  (
    company: "Company Name",
    role: "Role",
    location: "Remote, US",
    period: "Mon YYYY - Present",
    bullets: (
      "Action verb + what you did + measurable result.",
      "Action verb + what you did + measurable result.",
    ),
  ),
  (
    company: "Company Name",
    role: "Role",
    location: "Remote, US",
    period: "Mon YYYY - Mon YYYY",
    bullets: (
      "Action verb + what you did + measurable result.",
      "Action verb + what you did + measurable result.",
    ),
  ),
)

#let projects = (
  (
    name: "Project Name",
    stack: "TypeScript, Next.js, Node.js",
    links: "Live Demo | Demo Video | GitHub",
    bullets: (
      "What you built and the key technical choice.",
      "Hard metric or outcome that made it successful.",
    ),
  ),
  (
    name: "Project Name",
    stack: "Python, OpenCV, Flask",
    links: "Demo Video | GitHub",
    bullets: (
      "What you built and the key technical choice.",
      "Hard metric or outcome that made it successful.",
    ),
  ),
)

#let education = (
  degree: "Degree",
  field: "Field of Study",
  school: "University Name",
  year: "YYYY",
  cgpa: "0.00",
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
