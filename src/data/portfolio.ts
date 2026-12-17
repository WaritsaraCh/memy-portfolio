import lineoaQr from "@/assets/lineoa-qr.png";

export type ProjectCategory = "all" | "fullstack" | "backend" | "ai";

export type ProjectStatus =
  | "Live Demo · Open Source"
  | "Active"
  | "Completed"
  | "Feature Complete";

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  category: Exclude<ProjectCategory, "all">;
  status: ProjectStatus;
  architectureFlow: string[];
  summary: string;
  problem: string;
  solution: string[];
  impact: string[];
  metrics: ProjectMetric[];
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  qrImage?: string;
  qrCaption?: string;
  isInternal?: boolean;
}

export interface PublicDemoItem {
  id: string;
  title: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  qrImage?: string;
  qrCaption?: string;
  githubUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  technologies: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export const PROFILE = {
  name: "Waritsara Chaiyamong",
  brand: "Waritsara",
  role: "Junior Full-Stack Developer",
  tagline:
    "Full-stack software engineer building production React, Next.js, Node.js, and FastAPI web applications with PostgreSQL, Docker, and automated test suites — turning complex business workflows and AI capabilities into reliable products.",
  availability: "Open to Junior Full-Stack & Backend Roles",
  email: "waritsara.wch@gmail.com",
  location: "Thailand · Bangkok / Hybrid / Remote",
  github: "https://github.com/WaritsaraCh",
  linkedin: "https://www.linkedin.com/in/waritsara-chaiyamong-277101373/",
  liveDemo: "https://mini-rag-evaluation.streamlit.app",
  quickFacts: [
    { label: "Target Role", value: "Junior Full-Stack / Backend" },
    { label: "Work Mode", value: "On-site · Hybrid · Remote" },
    { label: "Languages", value: "Thai (Native) · English (Working)" },
  ],
  coreStack: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "FastAPI",
    "PostgreSQL",
    "Docker",
  ],
};

export const ABOUT = {
  paragraphs: [
    "I deliver end-to-end web software — from PostgreSQL schemas, REST/SSE APIs, and authentication to responsive React and Next.js interfaces. My experience spans enterprise chat platforms, webhook automation, and containerized AI services.",
    "Beyond shipping features, I focus on production readiness: writing automated unit, integration, and contract tests (Jest, Vitest, pytest, Bruno), hardening Docker deployments with SSO and backup/restore drills, and measuring outcomes with transparent benchmarks.",
  ],
  stats: [
    {
      value: "5",
      label: "Core full-stack, API & AI production case studies",
    },
    {
      value: "1,100+",
      label: "Automated tests passing across pytest, Jest, Vitest & Bruno",
    },
    {
      value: "100%",
      label: "Backup & restore drill pass rate on enterprise deployment",
    },
  ],
};

export const FEATURED_PROJECT: ProjectItem = {
  id: "enterprise-ai-platform",
  title: "Enterprise AI Chat & Multi-Agent Platform",
  subtitle: "Flagship Full-Stack & Platform Engineering Case Study",
  role: "Full-Stack & Platform Developer",
  category: "fullstack",
  status: "Active",
  architectureFlow: [
    "React / TS UI",
    "Node.js + Google SSO",
    "6 MCP Agents",
    "PostgreSQL + pgvector",
    "Docker Compose",
  ],
  summary:
    "Unified internal enterprise AI workspace automating sales document drafting (PDF A4), read-only ERP queries, and cross-team knowledge search under Google SSO and hardened Docker infrastructure.",
  problem:
    "Internal sales, HR, and operations teams needed a secure, Thai-localized AI workspace capable of querying ERP inventory/sales data and generating formatted A4 business documents without exposing proprietary data to public third-party tools.",
  solution: [
    "Customized a React/TypeScript/Node.js web application (LibreChat v0.8.9) with 100% Thai localization, resizable sidebar, Smart Interactive Tables (search/sort), Excel/CSV export, and an Admin User Management UI.",
    "Engineered custom MCP servers — quote-mcp (pdfkit A4 Quotations, Invoices, Receipts, POs) and DBHub MCP for safe read-only PostgreSQL ERP queries — orchestrated across 6 managed agents.",
    "Hardened production Docker Compose stacks with Google SSO, isolated data networks, 4GB memory presets, and automated backup/restore scripts.",
  ],
  impact: [
    "Automated A4 sales document generation (4 document types) directly from live ERP queries inside the chat UI.",
    "Verified deployment reliability with 150/150 validation checks, 48/48 Jest UI tests, 15/15 routing tests, and a 100% backup/restore drill pass rate.",
    "Enabled secure multi-department adoption by enforcing role-based UI controls, hiding raw MCP tool payloads from non-admin users, and blocking unauthorized registration.",
  ],
  metrics: [
    { value: "150 / 150", label: "Validation checks" },
    { value: "48 / 48", label: "Jest UI tests" },
    { value: "6 Agents", label: "ERP · HR · Sales" },
    { value: "100%", label: "Restore drill pass" },
  ],
  tags: [
    "React",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "pgvector",
    "MongoDB",
    "Docker Compose",
    "Google SSO",
    "MCP",
    "Jest",
  ],
  isInternal: true,
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "ai-health-assistant",
    title: "AI Health Assistant",
    subtitle: "Full-Stack Streaming RAG Multi-Agent Web App",
    role: "Full-Stack Developer (Next.js + FastAPI)",
    category: "fullstack",
    status: "Active",
    architectureFlow: [
      "Next.js 16 (SSE)",
      "FastAPI",
      "LangGraph (5 Agents)",
      "pgvector + FTS",
    ],
    summary:
      "Real-time healthcare & public-service web assistant delivering cited, safety-guarded answers with token-by-token streaming and emergency 1669 routing.",
    problem:
      "Citizens searching public health manuals and local welfare regulations faced fragmented PDFs and high hallucination risk from standard LLM chatbots, especially during medical emergencies.",
    solution: [
      "Built a responsive Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS interface with token-by-token SSE streaming, Thinking Accordion, and clickable inline source citations.",
      "Engineered a 5-agent LangGraph backend (Supervisor, Medical, SAO, General, Verifier) using hybrid pgvector + Thai Full-Text Search, low-confidence web fallback, and an entry-point 1669 emergency safety interceptor.",
    ],
    impact: [
      "Achieved 196/196 passing backend pytest tests and 12/12 passing frontend Vitest tests with zero regressions.",
      "Reached 88.2% (15/17) pass rate on strict ground-truth RAG evaluation cases while preventing low-confidence hallucinations.",
    ],
    metrics: [
      { value: "196 / 196", label: "pytest passed" },
      { value: "88.2%", label: "Strict RAG pass" },
    ],
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "FastAPI",
      "LangGraph",
      "pgvector",
      "Docker",
    ],
    isInternal: true,
  },
  {
    id: "lineoa-complaint-sos",
    title: "LINE OA Complaint & SOS Backend",
    subtitle: "Live Event-Driven Webhook Service & Media API",
    role: "Backend & Automation Developer",
    category: "backend",
    status: "Live Demo · Open Source",
    architectureFlow: [
      "LINE Webhook",
      "Express 5 Queue",
      "PostgreSQL 16",
      "Signed Media API",
    ],
    summary:
      "Live, fault-tolerant Node.js backend automating citizen complaint intake, fast-track SOS alerts, and secure media streaming via LINE Official Account.",
    problem:
      "Public service teams needed a reliable way to capture citizen complaints and urgent SOS reports with photo/video evidence without losing messages sent out of order or exposing private media files publicly.",
    solution: [
      "Implemented out-of-order slot-filling state machines with per-user queues, PostgreSQL 16 auto-migrations, webhook idempotency (processed_events), and a 30-second SOS retry worker.",
      "Built private S3/MinIO media streaming secured via HS256 JWT signed URLs (7-day expiry) and integrated LLM auto-categorization for incoming tickets.",
    ],
    impact: [
      "Deployed live on LINE Official Account with public source code on GitHub for end-to-end inspection.",
      "Passed 166/166 automated tests across 11 Jest, Supertest, and E2E suites covering webhook deduplication, media signing, and SOS workflows.",
      "Automated issue classification at 92–98% accuracy while preventing duplicate case creation under concurrent webhook deliveries.",
    ],
    metrics: [
      { value: "166 / 166", label: "Jest & E2E tests" },
      { value: "92–98%", label: "Auto-categorization" },
    ],
    tags: [
      "Node.js",
      "Express 5",
      "PostgreSQL",
      "MinIO",
      "JWT",
      "LINE Bot SDK",
      "Jest",
      "Docker",
    ],
    githubUrl: "https://github.com/WaritsaraCh/lineoa-system",
    qrImage: lineoaQr,
    qrCaption:
      "Scan with the LINE app to test live complaint reporting, SOS fast-track, and AI auto-categorization.",
    isInternal: false,
  },
  {
    id: "sos-incident-classifier-api",
    title: "SOS Incident Classifier API",
    subtitle: "Containerized REST API & Model Serving",
    role: "Backend API Developer",
    category: "backend",
    status: "Completed",
    architectureFlow: [
      "HTTP Image Upload",
      "FastAPI Validator",
      "llama-server (GGUF)",
      "Abstain Guard",
    ],
    summary:
      "Production REST API classifying emergency incident photos into 28 structured SOS categories with automated human-review flagging for uncertain cases.",
    problem:
      "Downstream SOS dispatch systems (ASP.NET Core) required a deterministic, containerized HTTP contract to triage citizen-submitted incident photos safely without silently misclassifying ambiguous images.",
    solution: [
      "Built FastAPI endpoints (Health, Labels, Classify) with image validation, 512px preprocessing, GGUF model serving via Docker Compose, and abstain rules setting needs_review flags on low-confidence predictions.",
      "Maintained API contract alignment with Bruno collections, automated docs-sync checks, and locked SHA-256 test fixtures.",
    ],
    impact: [
      "Improved incident classification accuracy from 68.5% to 79.7% across 783 human-verified images and reduced missed real incidents from 16 down to 6.",
      "Verified production stability with 517 pytest tests, 26 live API tests, and 12/12 Bruno contract tests.",
    ],
    metrics: [
      { value: "517", label: "pytest passed" },
      { value: "79.7%", label: "Accuracy (↑11.2%)" },
    ],
    tags: [
      "Python",
      "FastAPI",
      "Docker Compose",
      "GGUF",
      "pytest",
      "Bruno",
      "REST API",
    ],
    isInternal: true,
  },
  {
    id: "mini-rag-evaluation",
    title: "Mini RAG Evaluation",
    subtitle: "Open-Source RAG Benchmark & Live Dashboard",
    role: "Creator & Full-Stack AI Engineer",
    category: "ai",
    status: "Live Demo · Open Source",
    architectureFlow: [
      "LlamaParse",
      "bge-m3 + ChromaDB",
      "Hit@k / MRR Eval",
      "Streamlit Cloud",
    ],
    summary:
      "Public benchmarking dashboard evaluating retrieval recall (Hit@k, MRR), chunk-size trade-offs, and LLM-as-judge answer quality on open public documents.",
    problem:
      "Many RAG demos lack reproducible measurement. I built an open-source evaluation suite to quantify retrieval precision and transparently report when RAG helps — and when it fails.",
    solution: [
      "Built a 30-question ground-truth evaluation dataset and automated scripts comparing chunk sizes (256 vs. 512) and No-RAG vs. RAG responses with Gemini LLM-as-judge.",
      "Deployed an interactive Streamlit web app featuring live top-k chunk inspection and reproducible JSON/CSV benchmark tables.",
    ],
    impact: [
      "Achieved 90% Hit@5 (MRR 0.761) on chunk 512 and 93.3% Hit@5 on chunk 256, documenting exact failure modes where retrieval missed target chunks.",
      "Published openly on GitHub and Streamlit Community Cloud with 30 passing pytest tests for full reproducibility.",
    ],
    metrics: [
      { value: "90%", label: "Hit@5 (chunk 512)" },
      { value: "0.761", label: "MRR score" },
    ],
    tags: [
      "Python",
      "ChromaDB",
      "bge-m3",
      "LlamaParse",
      "Gemini",
      "Streamlit",
      "pytest",
    ],
    liveUrl: "https://mini-rag-evaluation.streamlit.app",
    githubUrl: "https://github.com/WaritsaraCh/mini-rag-evaluation",
  },
];

export const PUBLIC_DEMOS: PublicDemoItem[] = [
  {
    id: "demo-lineoa",
    title: "LINE OA Complaint & SOS Bot",
    description: "Live LINE Official Account webhook backend with AI categorization.",
    stack: ["Node.js", "Express 5", "PostgreSQL"],
    qrImage: lineoaQr,
    qrCaption:
      "Scan this QR code with the LINE app to add the bot and test live complaint & SOS workflows.",
    githubUrl: "https://github.com/WaritsaraCh/lineoa-system",
  },
  {
    id: "demo-mini-rag",
    title: "Mini RAG Evaluation",
    description: "Live retrieval benchmark dashboard & top-k chunk inspector.",
    stack: ["Python", "ChromaDB", "Streamlit"],
    liveUrl: "https://mini-rag-evaluation.streamlit.app",
    githubUrl: "https://github.com/WaritsaraCh/mini-rag-evaluation",
  },
  {
    id: "demo-daily-tasks",
    title: "Daily Task Manager",
    description: "Interactive task organization app built with React & TypeScript.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://react-daily-tasks.vercel.app/",
    githubUrl: "https://github.com/WaritsaraCh/React-Daily-tasks",
  },
  {
    id: "demo-ecommerce",
    title: "Alice Furniture E-Commerce",
    description: "Responsive online store with product catalog and cart flows.",
    stack: ["Next.js", "Tailwind CSS"],
    liveUrl: "https://alice-furniture-web.vercel.app/",
    githubUrl: "https://github.com/WaritsaraCh/alice-furniture-web",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "softacular-fullstack-ai",
    role: "Junior Full-Stack & AI Developer",
    company: "Softacular Co., Ltd.",
    location: "Nakhon Pathom, Thailand",
    period: "Nov 2025 – Present",
    highlights: [
      "Automated internal sales document drafting (Quotations, Invoices, Receipts, POs) and ERP data queries by customizing a React/TypeScript/Node.js enterprise AI platform with 6 MCP agents, Google SSO, and 150/150 passing validation checks.",
      "Delivered a full-stack Next.js 16 + FastAPI healthcare & public-service RAG application with token-by-token SSE streaming, emergency 1669 safety routing, and 196/196 passing pytest + 12/12 Vitest tests.",
      "Engineered fault-tolerant backend services (Node.js/Express 5 LINE OA webhook + MinIO JWT media streaming; FastAPI GGUF incident classifier API) verified with 166/166 Jest/E2E tests and 517 pytest + 12/12 Bruno contract tests.",
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express 5",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "Jest",
      "pytest",
    ],
  },
  {
    id: "softacular-intern",
    role: "AI Developer Intern",
    company: "Softacular Co., Ltd.",
    location: "Nakhon Pathom, Thailand",
    period: "Jul 2025 – Oct 2025",
    highlights: [
      "Automated Thai National ID card data extraction by building a YOLO + OpenCV + Flask OCR pipeline returning structured JSON payloads for downstream systems.",
      "Built an enterprise RAG chatbot proof-of-concept using vector database indexing and structured prompt engineering.",
      "Implemented full-stack internal knowledge management features with Next.js, Flask, and PostgreSQL.",
    ],
    technologies: [
      "Next.js",
      "Python",
      "Flask",
      "PostgreSQL",
      "LangChain",
      "YOLO",
      "OpenCV",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    skills: [
      "React",
      "Next.js (App Router)",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "shadcn/ui",
      "HTML5 / CSS3",
      "SSE Streaming UI",
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    skills: [
      "Node.js",
      "Express 5",
      "Python",
      "FastAPI",
      "Flask",
      "RESTful APIs",
      "Webhooks (LINE OA)",
      "JWT & Google SSO",
      "MCP Servers",
    ],
  },
  {
    id: "databases",
    title: "Databases & Storage",
    skills: [
      "PostgreSQL",
      "pgvector",
      "MongoDB",
      "ChromaDB",
      "MinIO (S3-compatible)",
      "Schema Migrations",
      "Hybrid Search (FTS + Vector)",
    ],
  },
  {
    id: "testing",
    title: "Testing & Quality Assurance",
    skills: [
      "Jest",
      "Vitest",
      "Supertest",
      "pytest",
      "Bruno API Testing",
      "E2E & Regression Testing",
      "RAG Benchmarking (Hit@k, MRR)",
    ],
  },
  {
    id: "ai",
    title: "Applied AI & RAG Systems",
    skills: [
      "RAG Architecture",
      "LangGraph",
      "LangChain",
      "Multi-Agent Routing",
      "LoRA Fine-Tuning (PEFT)",
      "vLLM / llama.cpp (GGUF)",
      "LlamaParse",
      "PyThaiNLP",
    ],
  },
  {
    id: "devops",
    title: "DevOps, Security & Tools",
    skills: [
      "Docker & Docker Compose",
      "Git / GitHub Actions CI",
      "Backup & Restore Automation",
      "Cloudflare Tunnel / Access",
      "Vercel",
      "Streamlit Cloud",
      "Linux / Bash / Makefile",
    ],
  },
];

export const EDUCATION = {
  degree: "Bachelor of Science in Computer Science",
  institution: "Mahasarakham University",
  location: "Mahasarakham, Thailand",
  period: "Graduated 2025",
  focus:
    "Focused on Software Engineering, Web Application Development, Database Systems, Data Structures & Algorithms, and Artificial Intelligence.",
};
