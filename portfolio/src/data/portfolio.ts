export type ProjectLink = {
  label: string;
  url: string;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  categories: string[];
  technologies: string[];
  image?: string;
  links: ProjectLink[];
};

export type Service = {
  title: string;
  description: string;
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  employmentType: string;
  description: string;
  technologies: string[];
  achievements: string[];
  featured?: boolean;
};

export const profile = {
  name: "Sparsh Jain",
  headline: "Full Stack Engineer",
  heroTitle: "Full Stack Engineer Building AI Products",
  heroSubtitle:
    "I architect full-stack and AI systems — from zero-to-one platforms to RAG pipelines and real-time collaboration.",
  email: "sparshj2003@gmail.com",
  yearsOfExperience: 1.5,
  about: [
    "I got into programming because I loved games and computers as a kid, so when school let me pick subjects, I chose computer science. In my final year, my best friend and I built a visual novel game for our class project. It was so much fun that I started wondering what else I could make, and that's when I fell in love with coding.",
    "Now I build full-stack and AI systems: I architected ElevIQ from a blank repo and led it to a three-engineer team, and at Medicoed I own three products — including a 35+ screen clinical simulation scored with LLMs and RAG over 100+ page medical PDFs. Still chasing the same feeling of making something people actually use.",
  ],
  links: [
    { label: "LinkedIn", url: "https://linkedin.com/in/sparsh-jain2003" },
    { label: "GitHub", url: "https://github.com/SplinterSword" },
    { label: "YouTube", url: "https://youtube.com/@sparshjain3724" },
  ],
  education: {
    degree: "B.Tech",
    field: "Electronics and Communication",
    institution: "Jaypee Institute of Information Technology",
    year: "2026",
    cgpa: "7.74",
  },
};

export const skillGroups: { title: string; items: string[] }[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Go", "Lua", "Shell Scripting"],
  },
  {
    title: "Frameworks & Libraries",
    items: [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "FastAPI",
      "Flask",
      "tRPC",
      "Prisma",
      "Streamlit",
      "GSAP",
      "Capacitor",
    ],
  },
  {
    title: "Databases",
    items: ["MongoDB", "PostgreSQL", "pgvector", "SQLite", "Firebase"],
  },
  {
    title: "Cloud & DevOps",
    items: ["Docker", "GCP", "Microsoft Azure", "Vercel", "Git", "GitHub Actions CI/CD"],
  },
  {
    title: "AI & Machine Learning",
    items: [
      "RAG",
      "LLM Integration (Gemini, Groq)",
      "AI Agents & Tool Calling",
      "Google Agent Development Kit",
      "Vector Embeddings & Semantic Search",
      "XGBoost",
      "Computer Vision (OpenCV, YOLOv8)",
    ],
  },
  {
    title: "Backend & Architecture",
    items: [
      "REST APIs",
      "WebSockets",
      "Server-Sent Events",
      "LiveKit",
      "OAuth & Session Auth",
      "Multi-Tenant Systems",
      "Role-Based Access Control",
      "SMTP",
      "Stripe & PayU",
    ],
  },
  {
    title: "Other",
    items: [
      "Chrome/Firefox Extensions (MV3)",
      "Neovim Plugin Development",
      "Web Crypto API",
      "Data Structures and Algorithms",
    ],
  },
];

export const services: Service[] = [
  {
    title: "Full-Stack Development",
    description: "React, Next.js, Node.js and TypeScript products built from zero to one.",
  },
  {
    title: "AI Engineering",
    description: "RAG pipelines, tool-calling agents, LLM evaluation and semantic retrieval.",
  },
  {
    title: "Real-Time Systems",
    description: "WebSockets, Server-Sent Events and LiveKit SFU collaboration.",
  },
  {
    title: "Cloud & Mobile",
    description: "Docker, GCP/Azure CI/CD and Capacitor cross-platform apps.",
  },
];

export const highlights: string[] = [
  "Shipped a 10+ screen participant portal and admin console ahead of a 1-week deadline, demoing live to investors and clients; led a team of 2 engineers via PR review and branch protection, later delegating report-rendering and responsive-UI work.",
  "Independently delivered the platform's entire backend and remaining product surface (cohorts, memberships, roles, live dashboards, reports) from scratch to meet a hard deadline - architected, implemented, and tested solo in a week.",
  "Built a 35+ screen outpatient department (OPD) clinical simulation (history taking, examination, labs, diagnosis, prescription, and handover) with a scoring engine using semantic similarity and Large Language Model (LLM) evaluation over keyword heuristics.",
  "Designed a Retrieval-Augmented Generation (RAG) pipeline for DBMCI (India's largest NEET prep platform) - parsed 100+ page medical PDFs to markdown, applied semantic chunking, and stored typed, metadata-rich chunks for hallucination-free retrieval.",
];

export const experiences: Experience[] = [
  {
    id: "cognitive-sprints",
    company: "Cognitive Sprints",
    role: "Full Stack Engineer",
    period: "May 2026 - Present",
    location: "Remote, US",
    employmentType: "Full-time",
    featured: true,
    description:
      "Architected ElevIQ from scratch, owning the full stack (React, TypeScript, Node.js, Express) and leading the team as it grew from one to three engineers. Built session-based HTTPS cookie auth with OAuth, a 10+ screen participant portal and admin console, a multi-tenant model with scoped roles, and an AI agent with tool-calling access to live org data.",
    technologies: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "OAuth",
      "MongoDB",
      "PostgreSQL",
      "Docker",
      "Microsoft Azure",
    ],
    achievements: [
      "Architected ElevIQ from scratch - selected the full stack (React, TypeScript, Node.js, Express), structured a scalable folder layout, and authored onboarding documentation as the team grew from 1 to 3 engineers.",
      "Designed and implemented session-based HTTPS cookie authentication with OAuth - produced an architectural diagram, iterated through a supervisor review cycle, and delivered a fully typed, scalable implementation.",
      "Shipped a 10+ screen participant portal and admin console ahead of a 1-week deadline, demoing live to investors and clients; led a team of 2 engineers via PR review and branch protection, later delegating report-rendering and responsive-UI work.",
      "Engineered a multi-tenant organization model with scoped roles, SMTP-based admin invite/delete workflows, and a security middleware layer blocking privilege escalation via direct API calls; owned deployment migration to Microsoft Azure.",
      "Replaced a suggested web-scraping approach with a CIP/O*NET data pipeline - integrated official CIP datasets with fuzzy-matched O*NET codes to auto-assign roles and capability signals for new CTT programs, pre-building the integration ahead of API approval so only minor fixes remained once the key arrived.",
      "Independently delivered the platform's entire backend and remaining product surface (cohorts, memberships, roles, live dashboards, reports) from scratch to meet a hard deadline - architected, implemented, and tested solo in a week.",
      "Developed an AI agent chatbot with tool-calling access to live org data (cohort membership, role filters, knowledge-base search) for real-time participant and admin queries.",
    ],
  },
  {
    id: "medicoed",
    company: "Medicoed",
    role: "Full Stack Engineer",
    period: "Feb 2026 - Present",
    location: "Remote, US",
    employmentType: "Full-time",
    featured: true,
    description:
      "Own three products at Medicoed: a 35+ screen outpatient clinical simulation scored with LLM and semantic evaluation, a RAG pipeline over 100+ page medical PDFs for DBMCI, and Prasha's enrollment, chat, and LiveKit video platform. Work spans full-stack delivery, DevOps (4 services on GCP with GitHub Actions CI/CD), and mobile via Capacitor.",
    technologies: [
      "TypeScript",
      "JavaScript",
      "Python",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Capacitor",
      "Node.js",
      "Express",
      "FastAPI",
      "LiveKit",
      "MongoDB",
      "PostgreSQL",
      "pgvector",
      "Docker",
      "Google Cloud Platform (GCP)",
      "GitHub Actions CI/CD",
      "Vercel",
    ],
    achievements: [
      "Built a 35+ screen outpatient department (OPD) clinical simulation (history taking, examination, labs, diagnosis, prescription, and handover) with a scoring engine using semantic similarity and Large Language Model (LLM) evaluation over keyword heuristics.",
      "Diagnosed AI-generated clinical cases converging on common diagnoses; without a training database, devised a randomized diagnosis-sampling strategy to steer generation toward varied, realistic cases.",
      "Designed a Retrieval-Augmented Generation (RAG) pipeline for DBMCI (India's largest NEET prep platform) - parsed 100+ page medical PDFs to markdown, applied semantic chunking, and stored typed, metadata-rich chunks for hallucination-free retrieval.",
      "Developed an end-to-end AI chat feature with persistent sessions, tool calling, LLM reranking, and source-cited RAG retrieval; hardened document ingestion with content-hash deduplication and DOM/markdown parsing safeguards.",
      "Engineered a multi-step course enrollment pipeline for Prasha (application, admin verification, and professor acceptance) with automatic certificate generation supporting per-institution branding.",
      "Rebuilt the Prasha research chat room UI from scratch - real-time messaging, file transfer - then re-architected video conferencing on LiveKit's Selective Forwarding Unit (SFU) model for 10+ concurrent participants without peer-to-peer mesh overhead.",
      "Integrated PayU payment gateway (migrated from Stripe) and added an encrypted coupon system with plan expiries, API/frontend gating, and an admin panel for influencer-attributed coupon codes; resolved spam-flagged one-time password (OTP) emails via a DomainKeys Identified Mail (DKIM) fix.",
      "Dockerized and deployed 4 services to Google Cloud Platform (GCP) with GitHub Actions CI/CD pipelines for both Medicoed and Prasha; ported both apps to Android and iOS via Capacitor.",
    ],
  },
  {
    id: "afterquery",
    company: "AfterQuery",
    role: "Software Engineer",
    period: "Aug 2025 - Jan 2026",
    location: "Remote, US",
    employmentType: "Part-time",
    description:
      "Built automated shell-scripting pipelines to test LLMs and surface performance insights at AfterQuery, a YC-backed startup supplying training data for leading AI models. Designed real-world tasks that LLMs fail on and authored their solutions, covering difficulties from data structures and algorithms to web scraping and race-condition fixes.",
    technologies: ["Shell Scripting", "Python"],
    achievements: [
      "Automated LLM testing by writing shell-scripting pipelines, resulting in hands-off evaluation and clear per-model performance insights.",
      "Created training data by designing real-world tasks that LLMs fail on and authoring their solutions, resulting in examples the models could be trained on.",
      "Broadened problem coverage by ranging from data structures and algorithms to web scraping and race-condition fixes, resulting in training tasks across difficulty levels.",
    ],
  },
  {
    id: "outlier",
    company: "Outlier",
    role: "Data Annotator",
    period: "Jun 2025 - Jan 2026",
    location: "Remote, US",
    employmentType: "Part-time",
    description:
      "Generated 30+ unique, challenging question-and-answer pairs every week to strengthen the reasoning and problem-solving capabilities of leading AI models. Annotated and reviewed 10+ complex software engineering problems and performed 20+ quality checks to maintain annotation accuracy, data integrity, and high coverage.",
    technologies: ["Data Annotation", "Quality Assurance"],
    achievements: [
      "Produced 30+ unique QA pairs per week by designing challenging reasoning problems, resulting in stronger problem-solving data for leading AI models.",
      "Annotated and reviewed 10+ complex software engineering problems by applying consistent labeling standards, resulting in high-quality inputs for model training.",
      "Ran 20+ quality checks by auditing annotations across problems, resulting in maintained accuracy, data integrity, and coverage.",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "octogen",
    name: "Octogen",
    description:
      "AI-powered GitHub repo Q&A platform with a RAG pipeline using 768-dim vector embeddings stored in pgvector, tiered model routing, Stripe credits, team collaboration and meeting transcription.",
    categories: ["fullstack", "developer-tools", "ai"],
    technologies: ["Next.js", "TypeScript", "tRPC", "Prisma", "pgvector", "Gemini", "Groq"],
    image: "/images/octogen.jpg",
    links: [
      { label: "Live Demo", url: "https://octogen-rouge.vercel.app/create" },
      { label: "Demo Video", url: "https://youtu.be/i9nKra_EvrE" },
      { label: "GitHub", url: "https://github.com/SplinterSword/octogen" },
    ],
  },
  {
    id: "passwuts",
    name: "Passwuts",
    description:
      "Zero-knowledge password manager with client-side AES-GCM encryption and PBKDF2 key derivation, shipped as a Next.js web app and a Chrome/Firefox Manifest V3 extension.",
    categories: ["fullstack", "security", "browser-extension"],
    technologies: ["Next.js", "TypeScript", "Web Crypto API", "Firebase", "Vite", "MV3"],
    image: "/images/passwuts.jpg",
    links: [
      { label: "Live Demo", url: "https://passwuts-web.vercel.app/accounts" },
      { label: "Demo Video", url: "https://youtu.be/G1m7K7ZG1M0" },
      { label: "GitHub", url: "https://github.com/SplinterSword/Passwuts" },
    ],
  },
  {
    id: "gitmarks",
    name: "GitMarks",
    description:
      "Neovim plugin with a Go + MongoDB backend that pins files to keys 1-9 and syncs them across every clone of a repo, shipped as a ~22MB distroless Docker image.",
    categories: ["developer-tools", "backend"],
    technologies: ["Go", "Lua", "Neovim", "MongoDB", "Docker"],
    image: "/images/gitmarks.jpg",
    links: [
      { label: "Demo Video", url: "https://youtu.be/_5GOnO6ZNrY" },
      { label: "GitHub", url: "https://github.com/SplinterSword/gitmarks" },
    ],
  },
  {
    id: "eyenet",
    name: "EyeNet",
    description:
      "Real-time campus incident detection with YOLOv8 hazard detection, face-recognition alerts, ByteTrack tracking and live MJPEG/SSE streaming to a Flask dashboard.",
    categories: ["ai", "computer-vision", "real-time"],
    technologies: ["Python", "OpenCV", "YOLOv8", "Flask", "SQLite"],
    image: "/images/eyenet.jpg",
    links: [
      { label: "Demo Video", url: "https://youtu.be/iarosznhHE8" },
      { label: "GitHub", url: "https://github.com/SplinterSword/EyeNet" },
    ],
  },
  {
    id: "rag-search-engine",
    name: "RAG Search Engine",
    description:
      "Movie search combining BM25 and semantic retrieval with Reciprocal Rank Fusion, Gemini reranking, CLIP multimodal queries and retrieval-augmented generation.",
    categories: ["ai", "search", "rag"],
    technologies: ["Python", "BM25", "Gemini", "CLIP", "Cross-Encoder"],
    image: "/images/rag-search-engine.jpg",
    links: [
      { label: "Demo Video", url: "https://youtu.be/HEx0A5R-_Tc" },
      { label: "GitHub", url: "https://github.com/SplinterSword/RAG-Search-Engine" },
    ],
  },
  {
    id: "noise-margin-detector",
    name: "Noise Margin Detector",
    description:
      "XGBoost tool predicting circuit noise levels with 95% accuracy and a Streamlit interface with real-time parameter tuning. Presented at Vidyut 25.",
    categories: ["ai", "machine-learning", "hardware"],
    technologies: ["Python", "XGBoost", "Streamlit"],
    image: "/images/noise-margin-detector.jpg",
    links: [
      { label: "Live Demo", url: "https://noisemargindetectorsplintersword.streamlit.app/" },
      { label: "GitHub", url: "https://github.com/SplinterSword/Noise_Margin_Detector" },
    ],
  },
];
