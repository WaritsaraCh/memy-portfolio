import lineoaQr from "@/assets/lineoa-qr.png";
import aliceGif from "@/assets/cover/alice.gif";
import type { Lang } from "@/context/LanguageContext";

export type ProjectCategory = "all" | "fullstack" | "backend" | "ai" | "cv";

export type ProjectStatusKey = "live" | "active" | "completed" | "feature";

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface RunStep {
  label: string;
  shell: "bash" | "powershell" | "sql";
  code: string;
}

export interface ProjectRunGuide {
  prerequisites: string[];
  steps: RunStep[];
  note?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  category: Exclude<ProjectCategory, "all">;
  statusKey: ProjectStatusKey;
  statusLabel: string;
  architectureFlow: string[];
  summary: string;
  problem: string;
  solution: string[];
  impact: string[];
  howToRun: ProjectRunGuide;
  metrics: ProjectMetric[];
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  previewGif?: string;
  qrImage?: string;
  qrCaption?: string;
  isInternal?: boolean;
}

export interface PublicDemoItem {
  id: string;
  title: string;
  description: string;
  stack: string[];
  previewGif?: string;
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

export interface PortfolioContent {
  ui: {
    nav: {
      about: string;
      projects: string;
      experience: string;
      skills: string;
      education: string;
      contact: string;
    };
    hero: {
      greeting: string;
      viewCaseStudies: string;
      saveResume: string;
      copyEmail: string;
      emailCopied: string;
      portraitSubtitle: string;
      coreStackLabel: string;
    };
    about: {
      eyebrow: string;
      heading: string;
    };
    projects: {
      eyebrow: string;
      heading: string;
      description: string;
      flagshipBadge: string;
      enterpriseOverview: string;
      viewFullCaseStudy: string;
      viewCaseStudy: string;
      runGuideBtn: string;
      tryBot: string;
      live: string;
      scanQr: string;
      demo: string;
      code: string;
      tabs: {
        all: string;
        fullstack: string;
        backend: string;
        ai: string;
        cv: string;
      };
      publicProof: {
        eyebrow: string;
        heading: string;
        subtitle: string;
      };
      privacyNote: string;
      modal: {
        problemHeading: string;
        solutionHeading: string;
        impactHeading: string;
        howToRunHeading: string;
        prerequisitesLabel: string;
        copyCommands: string;
        copiedCommands: string;
        tryLiveLine: string;
        techHeading: string;
        viewSource: string;
        openLiveDemo: string;
      };
    };
    experience: {
      eyebrow: string;
      heading: string;
    };
    skills: {
      eyebrow: string;
      heading: string;
      description: string;
    };
    education: {
      eyebrow: string;
      heading: string;
    };
    contact: {
      eyebrow: string;
      heading: string;
      description: string;
      copyEmail: string;
      copied: string;
      saveResumePdf: string;
    };
    footer: {
      builtWith: string;
      backToTop: string;
    };
  };
  profile: {
    name: string;
    brand: string;
    lastName: string;
    role: string;
    tagline: string;
    availability: string;
    email: string;
    location: string;
    github: string;
    linkedin: string;
    liveDemo: string;
    quickFacts: { label: string; value: string }[];
    coreStack: string[];
  };
  about: {
    paragraphs: string[];
    stats: { value: string; label: string }[];
  };
  featuredProject: ProjectItem;
  projects: ProjectItem[];
  publicDemos: PublicDemoItem[];
  experiences: ExperienceItem[];
  skillGroups: SkillGroup[];
  education: {
    degree: string;
    institution: string;
    location: string;
    period: string;
    focus: string;
  };
}

const EN_CONTENT: PortfolioContent = {
  ui: {
    nav: {
      about: "About",
      projects: "Projects",
      experience: "Experience",
      skills: "Skills",
      education: "Education",
      contact: "Contact",
    },
    hero: {
      greeting: "Hi, I'm",
      viewCaseStudies: "View Projects",
      saveResume: "Save / Print Resume",
      copyEmail: "Copy Email",
      emailCopied: "Email Copied",
      portraitSubtitle: "Thailand · CS Graduate (2025)",
      coreStackLabel: "Core Stack",
    },
    about: {
      eyebrow: "About",
      heading: "Engineering Summary",
    },
    projects: {
      eyebrow: "Projects",
      heading: "Featured Projects",
      description:
        "Curated full-stack, backend API, and AI engineering projects focused on business outcomes, clean architecture, and automated verification.",
      flagshipBadge: "Featured Project",
      enterpriseOverview: "Enterprise Overview",
      viewFullCaseStudy: "Details & How to Run",
      viewCaseStudy: "Details & How to Run",
      runGuideBtn: "How to Run",
      tryBot: "Try Bot",
      live: "Live",
      scanQr: "Scan QR",
      demo: "Demo",
      code: "Code",
      tabs: {
        all: "All",
        fullstack: "Full-Stack",
        backend: "Backend & API",
        ai: "AI & RAG",
        cv: "Computer Vision",
      },
      publicProof: {
        eyebrow: "Public Proof",
        heading: "Live Deployed Demos & Open-Source Code",
        subtitle:
          "Click to inspect live deployments and public GitHub repositories",
      },
      privacyNote:
        "Note: Company projects are presented at an architectural overview level only — no proprietary source code, credentials, or client data is disclosed.",
      modal: {
        problemHeading: "Problem Context",
        solutionHeading: "Architecture & Implementation",
        impactHeading: "Key Results & Impact",
        howToRunHeading: "How to Run (Quick Start)",
        prerequisitesLabel: "Prerequisites",
        copyCommands: "Copy Commands",
        copiedCommands: "Copied!",
        tryLiveLine: "Try Live on LINE OA",
        techHeading: "Technologies Used",
        viewSource: "View Source on GitHub",
        openLiveDemo: "Open Live Demo",
      },
    },
    experience: {
      eyebrow: "Experience",
      heading: "Work Experience",
    },
    skills: {
      eyebrow: "Skills",
      heading: "Technical Skills",
      description:
        "Core full-stack, API, database, testing, and applied AI technologies used in production and open-source projects.",
    },
    education: {
      eyebrow: "Education",
      heading: "Academic Background",
    },
    contact: {
      eyebrow: "Contact",
      heading: "Let's Discuss How I Can Contribute to Your Team",
      description:
        "I'm actively seeking Junior Full-Stack Developer and Backend Engineer roles. Reach out directly via email or LinkedIn — I respond promptly.",
      copyEmail: "Copy Email",
      copied: "Copied!",
      saveResumePdf: "Save Resume PDF",
    },
    footer: {
      builtWith: "Built with React, TypeScript, Tailwind CSS & shadcn/ui.",
      backToTop: "Back to top",
    },
  },
  profile: {
    name: "Waritsara Chaiyamong",
    brand: "Waritsara",
    lastName: "Chaiyamong.",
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
  },
  about: {
    paragraphs: [
      "I deliver end-to-end web software — from PostgreSQL schemas, REST/SSE APIs, and authentication to responsive React and Next.js interfaces. My experience spans enterprise chat platforms, webhook automation, and containerized AI services.",
      "Beyond shipping features, I focus on production readiness: writing automated unit, integration, and contract tests (Jest, Vitest, pytest, Bruno), hardening Docker deployments with SSO and backup/restore drills, and measuring outcomes with transparent benchmarks.",
    ],
    stats: [
      {
        value: "8",
        label: "Full-stack, backend API & AI engineering projects",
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
  },
  featuredProject: {
    id: "enterprise-ai-platform",
    title: "Enterprise AI Chat & Multi-Agent Platform",
    subtitle: "Full-Stack & Platform Engineering Project",
    role: "Full-Stack & Platform Developer",
    category: "fullstack",
    statusKey: "live",
    statusLabel: "Live Demo",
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
    howToRun: {
      prerequisites: [
        "Docker & Docker Compose v2",
        "OpenAI-compatible LLM endpoint",
        "Google OAuth (optional for SSO)",
      ],
      steps: [
        {
          label: "Configure .env and start containers (with RAG profile)",
          shell: "bash",
          code: "cp .env.example .env\ndocker compose --profile rag up -d --build",
        },
        {
          label: "Sync 6 managed agents, roles & run 150/150 checks",
          shell: "bash",
          code: "make librechat-bootstrap\nmake validate",
        },
      ],
      note: "Internal enterprise repository — commands show the container bootstrap workflow without exposing private infrastructure.",
    },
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
    liveUrl: "https://ai-demo.softacular.net/",
    isInternal: true,
  },
  projects: [
    {
      id: "ai-health-assistant",
      title: "AI Health Assistant",
      subtitle: "Full-Stack Streaming RAG Multi-Agent Web App",
      role: "Full-Stack Developer (Next.js + FastAPI)",
      category: "fullstack",
      statusKey: "active",
      statusLabel: "Active",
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
      howToRun: {
        prerequisites: [
          "Docker & Docker Compose",
          "Python 3.10+ & Node.js 20+",
          "Ollama or Cloud LLM API key",
        ],
        steps: [
          {
            label: "Start pgvector DB, FastAPI backend & Next.js frontend",
            shell: "bash",
            code: "cp .env.example .env\ndocker compose up -d --build",
          },
          {
            label: "Run backend (196 pytest) & frontend (12 Vitest) tests",
            shell: "bash",
            code: "pytest\ncd web && npm test",
          },
        ],
        note: "Swagger docs: http://localhost:8000/docs · Web UI: http://localhost:3000",
      },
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
      statusKey: "live",
      statusLabel: "Live Demo · Open Source",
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
      howToRun: {
        prerequisites: [
          "Node.js 20+ & Docker Compose",
          "LINE Channel Secret & Access Token",
        ],
        steps: [
          {
            label: "Clone repository & create .env",
            shell: "bash",
            code: "git clone https://github.com/WaritsaraCh/lineoa-system.git\ncd lineoa-system && cp .env.example .env",
          },
          {
            label: "Start PostgreSQL, MinIO & Bot API",
            shell: "bash",
            code: "docker compose up -d --build",
          },
          {
            label: "Run 166/166 Jest, Supertest & E2E tests",
            shell: "bash",
            code: "npm test",
          },
        ],
        note: "Or scan the LINE OA QR code below to try the live bot right away without local setup.",
      },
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
      title: "SOS Incident Classifier API & VLM Fine-Tuning",
      subtitle: "End-to-End LoRA Fine-Tuning (Qwen3.5-2B) + Containerized FastAPI Serving",
      role: "Backend & AI Engineer",
      category: "backend",
      statusKey: "completed",
      statusLabel: "Completed",
      architectureFlow: [
        "LoRA Fine-Tuning",
        "GGUF Export",
        "FastAPI Validator",
        "Abstain Guard",
      ],
      summary:
        "End-to-end emergency image classification system combining custom Qwen3.5-2B/SigLIP2 LoRA fine-tuning with a containerized FastAPI GGUF serving API and safety abstain rules across 28 SOS categories.",
      problem:
        "Off-the-shelf vision models misclassified localized Thai emergency photos, and downstream SOS dispatch systems (ASP.NET Core) needed a deterministic, containerized HTTP contract that flags uncertain images for human review.",
      solution: [
        "Curated a 29-class emergency image dataset (1,857 images) with a locked 238-image test split, fine-tuning Qwen3.5-2B (PEFT LoRA) and benchmarking SigLIP2-SO400M backbones before exporting quantized GGUF weights.",
        "Built FastAPI endpoints (Health, Labels, Classify) with image validation, 512px preprocessing, llama-server serving via Docker Compose, and abstain rules setting needs_review flags on low-confidence predictions.",
        "Maintained strict API contract alignment with Bruno collections, automated docs-sync checks, and locked SHA-256 test fixtures.",
      ],
      impact: [
        "Boosted production VLM accuracy from 68.5% to 79.7% across 783 human-verified images, expanding coverage from 12 to 28 incident types and cutting missed real incidents from 16 down to 6.",
        "Achieved 77.1% Top-1 / 88.0% Top-3 accuracy (1.7% missed rate) on the locked 238-image SigLIP2-SO400M benchmark.",
        "Verified API reliability with 517 pytest tests, 26 live API tests, and 12/12 Bruno contract tests.",
      ],
      howToRun: {
        prerequisites: [
          "Docker Compose or Python 3.10+",
          "GGUF weights in models/gguf/",
          "Bruno CLI (optional)",
        ],
        steps: [
          {
            label: "Run with Docker Compose (llama-server + FastAPI)",
            shell: "bash",
            code: "docker compose up -d --build",
          },
          {
            label: "Or run locally on Windows",
            shell: "powershell",
            code: ".venv\\Scripts\\python.exe -m api.run_local",
          },
          {
            label: "Run 517 pytest & 12/12 Bruno contract tests",
            shell: "bash",
            code: "pytest\nbru run bruno/",
          },
        ],
        note: "Exposes GET /health, GET /labels, and POST /classify with Swagger docs. Training data & weights are kept private.",
      },
      metrics: [
        { value: "517", label: "pytest passed" },
        { value: "79.7%", label: "Accuracy (↑11.2%)" },
      ],
      tags: [
        "Python",
        "FastAPI",
        "PEFT (LoRA)",
        "Qwen3.5-2B",
        "GGUF",
        "Docker Compose",
        "pytest",
        "Bruno",
      ],
      isInternal: true,
    },
    {
      id: "mini-rag-evaluation",
      title: "Mini RAG Evaluation",
      subtitle: "Open-Source RAG Benchmark & Live Dashboard",
      role: "Creator & Full-Stack AI Engineer",
      category: "ai",
      statusKey: "live",
      statusLabel: "Live Demo · Open Source",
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
      howToRun: {
        prerequisites: ["Python 3.10+", "Google Gemini API Key"],
        steps: [
          {
            label: "Clone & install dependencies",
            shell: "bash",
            code: "git clone https://github.com/WaritsaraCh/mini-rag-evaluation.git\ncd mini-rag-evaluation && pip install -r requirements.txt",
          },
          {
            label: "Launch Streamlit Demo & Results UI",
            shell: "bash",
            code: "streamlit run app.py",
          },
        ],
        note: "Or click 'Open Live Demo' to explore the hosted Streamlit app immediately.",
      },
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
    {
      id: "simple-rag-chatbot",
      title: "RAG Chatbot & Document Management System",
      subtitle: "Full-Stack Flask + PostgreSQL/pgvector Knowledge Base",
      role: "Full-Stack Developer",
      category: "fullstack",
      statusKey: "completed",
      statusLabel: "Open Source",
      architectureFlow: [
        "HTML / CSS / JS UI",
        "Flask API",
        "Sentence Transformers",
        "PostgreSQL + pgvector",
      ],
      summary:
        "Full-stack RAG web application combining semantic Q&A chat with a complete Document Management CRUD interface backed by PostgreSQL and pgvector.",
      problem:
        "Teams needed a lightweight, self-hostable knowledge base where non-technical staff could add, search, edit, and delete reference documents while users queried them via natural-language chat.",
      solution: [
        "Built a Flask backend with HTML/CSS/JavaScript web views supporting both real-time RAG chat and full Document Management CRUD (title, type, category, version, and source URL).",
        "Integrated Sentence Transformers embeddings with PostgreSQL + pgvector (psycopg2) to enable semantic similarity search alongside keyword filtering.",
      ],
      impact: [
        "Delivered an end-to-end semantic search and document lifecycle workflow in a single lightweight Python/PostgreSQL stack.",
        "Published publicly on GitHub with clear setup instructions and PostgreSQL vector extension initialization scripts.",
      ],
      howToRun: {
        prerequisites: ["Python 3.10+", "PostgreSQL + pgvector"],
        steps: [
          {
            label: "Clone & install dependencies",
            shell: "bash",
            code: "git clone https://github.com/WaritsaraCh/simple-rag-project.git\ncd simple-rag-project && pip install -r requirements.txt",
          },
          {
            label: "Enable pgvector in PostgreSQL",
            shell: "sql",
            code: "CREATE EXTENSION IF NOT EXISTS vector;",
          },
          {
            label: "Start Flask web app (http://127.0.0.1:5000)",
            shell: "bash",
            code: "flask run",
          },
        ],
      },
      metrics: [
        { value: "CRUD + RAG", label: "Full-stack knowledge app" },
        { value: "pgvector", label: "Semantic vector search" },
      ],
      tags: [
        "Python",
        "Flask",
        "PostgreSQL",
        "pgvector",
        "Sentence Transformers",
        "HTML/CSS/JS",
      ],
      githubUrl: "https://github.com/WaritsaraCh/simple-rag-project",
      isInternal: false,
    },
    {
      id: "thai-id-ocr-api",
      title: "Thai ID Card OCR & Data Extraction API",
      subtitle: "YOLO Field Detection + Google Vision OCR + Validation API",
      role: "Backend & Computer Vision Intern",
      category: "cv",
      statusKey: "completed",
      statusLabel: "Completed",
      architectureFlow: [
        "Flask REST API",
        "YOLO (11 Fields)",
        "Google Vision OCR",
        "Check-Digit Validator",
      ],
      summary:
        "Automated OCR API detecting 11 Thai National ID card fields with a custom YOLO model, extracting structured JSON via Google Cloud Vision, and validating 13-digit ID checksums and expiry dates.",
      problem:
        "Manual data entry from Thai National ID cards is slow and error-prone. Systems required an automated API that crops individual fields accurately, extracts face portraits, and validates card integrity before saving.",
      solution: [
        "Built a Flask API integrating a custom-trained Ultralytics YOLO detector (11 card fields) with OpenCV cropping and Google Cloud Vision text detection to output clean structured JSON.",
        "Implemented domain validation logic: 13-digit Thai ID Mod-11 check-digit verification, automated expiry-date parsing, portrait face extraction, and thread-safe usage counters (threading.Lock).",
      ],
      impact: [
        "Automated extraction of 11 structured ID fields plus cropped portrait images into a single JSON payload for downstream onboarding workflows.",
        "Eliminated invalid ID submissions at the API layer via built-in Mod-11 checksum and card-expiration validation.",
      ],
      howToRun: {
        prerequisites: [
          "Python 3.10+",
          "YOLO weights (id_card_detect_model.pt)",
          "Google Cloud Vision JSON key",
        ],
        steps: [
          {
            label: "Install dependencies",
            shell: "bash",
            code: "pip install -r requirements.txt",
          },
          {
            label: "Set Google Vision key & run locally (Windows)",
            shell: "powershell",
            code: '$env:GOOGLE_APPLICATION_CREDENTIALS="service-account.json"\npython main.py',
          },
        ],
        note: "Internship project overview — model weights and cloud credentials are kept private.",
      },
      metrics: [
        { value: "11 Fields", label: "YOLO auto-cropped" },
        { value: "Mod-11", label: "Thai ID & expiry check" },
      ],
      tags: [
        "Python",
        "Flask",
        "YOLO",
        "Google Cloud Vision",
        "OpenCV",
        "PyTorch",
        "REST API",
      ],
      isInternal: true,
    },
    {
      id: "face-recognition-web",
      title: "Real-Time Facial Recognition Web App",
      subtitle: "FastAPI WebSocket Streaming + InsightFace ONNX Pipeline",
      role: "Full-Stack & Computer Vision Developer",
      category: "cv",
      statusKey: "completed",
      statusLabel: "Open Source",
      architectureFlow: [
        "Webcam (WebSocket)",
        "FastAPI + Uvicorn",
        "InsightFace (ONNX)",
        "Live Bounding Box UI",
      ],
      summary:
        "Real-time browser-based face detection and identity recognition web app streaming webcam frames over FastAPI WebSockets with drag-and-drop profile registration.",
      problem:
        "Demonstrating low-latency biometric verification in the browser requires streaming live video frames to a Python inference backend while allowing instant profile registration and database reloads without restarting the server.",
      solution: [
        "Engineered a FastAPI + Uvicorn backend using InsightFace and ONNX Runtime (with optional CUDA 12 acceleration) to process live webcam frames over WebSockets.",
        "Built a Glassmorphism web UI in HTML5/CSS3/Vanilla JS displaying live bounding boxes, recognized names, confidence scores, drag-and-drop face registration, and one-click database reload.",
      ],
      impact: [
        "Delivered real-time multi-face detection and recognition with live confidence overlays directly inside a standard web browser.",
        "Published open-source on GitHub with modern Python 3.11+ uv/pip packaging.",
      ],
      howToRun: {
        prerequisites: ["Python 3.11+", "Working webcam (CUDA 12 optional)"],
        steps: [
          {
            label: "Clone & install dependencies",
            shell: "bash",
            code: "git clone https://github.com/WaritsaraCh/face-recognition-web.git\ncd face-recognition-web && pip install -r requirements.txt",
          },
          {
            label: "Run FastAPI server (http://127.0.0.1:8000)",
            shell: "bash",
            code: "uvicorn main:app --reload",
          },
        ],
      },
      metrics: [
        { value: "WebSocket", label: "Real-time video stream" },
        { value: "ONNX", label: "InsightFace inference" },
      ],
      tags: [
        "Python",
        "FastAPI",
        "WebSocket",
        "InsightFace",
        "ONNX Runtime",
        "HTML/CSS/JS",
      ],
      githubUrl: "https://github.com/WaritsaraCh/face-recognition-web",
      isInternal: false,
    },
  ],
  publicDemos: [
    {
      id: "demo-lineoa",
      title: "LINE OA Complaint & SOS Bot",
      description:
        "Live LINE Official Account webhook backend with AI categorization.",
      stack: ["Node.js", "Express 5", "PostgreSQL"],
      qrImage: lineoaQr,
      qrCaption:
        "Scan this QR code with the LINE app to add the bot and test live complaint & SOS workflows.",
      githubUrl: "https://github.com/WaritsaraCh/lineoa-system",
    },
    {
      id: "demo-mini-rag",
      title: "Mini RAG Evaluation",
      description:
        "Live retrieval benchmark dashboard & top-k chunk inspector.",
      stack: ["Python", "ChromaDB", "Streamlit"],
      liveUrl: "https://mini-rag-evaluation.streamlit.app",
      githubUrl: "https://github.com/WaritsaraCh/mini-rag-evaluation",
    },
    {
      id: "demo-daily-tasks",
      title: "Daily Task Manager",
      description:
        "Interactive task organization app built with React & TypeScript.",
      stack: ["React", "TypeScript", "Tailwind CSS"],
      liveUrl: "https://react-daily-tasks.vercel.app/",
      githubUrl: "https://github.com/WaritsaraCh/React-Daily-tasks",
    },
    {
      id: "demo-ecommerce",
      title: "Alice Furniture E-Commerce",
      description:
        "Responsive online store with product catalog and cart flows.",
      stack: ["Next.js", "Tailwind CSS"],
      liveUrl: "https://alice-furniture-web.vercel.app/",
      previewGif: aliceGif,
      githubUrl: "https://github.com/WaritsaraCh/alice-furniture-web",
    },
  ],
  experiences: [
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
  ],
  skillGroups: [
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
      id: "cv",
      title: "Computer Vision & OCR",
      skills: [
        "YOLO (Ultralytics)",
        "OpenCV",
        "InsightFace",
        "ONNX Runtime",
        "Google Cloud Vision",
        "EasyOCR / Tesseract",
        "PyTorch",
        "Real-time WebSocket CV",
      ],
    },
    {
      id: "devops",
      title: "Testing, DevOps & Security",
      skills: [
        "Jest / Vitest / Supertest",
        "pytest & Bruno API Testing",
        "Docker & Docker Compose",
        "Git / GitHub Actions CI",
        "Backup & Restore Automation",
        "Cloudflare Tunnel / Access",
        "Vercel & Streamlit Cloud",
      ],
    },
  ],
  education: {
    degree: "Bachelor of Science in Computer Science",
    institution: "Mahasarakham University",
    location: "Mahasarakham, Thailand",
    period: "Graduated 2025",
    focus:
      "Focused on Software Engineering, Web Application Development, Database Systems, Data Structures & Algorithms, and Artificial Intelligence.",
  },
};

const TH_CONTENT: PortfolioContent = {
  ui: {
    nav: {
      about: "เกี่ยวกับฉัน",
      projects: "ผลงาน",
      experience: "ประสบการณ์",
      skills: "ทักษะ",
      education: "การศึกษา",
      contact: "ติดต่อ",
    },
    hero: {
      greeting: "สวัสดี ฉันชื่อ",
      viewCaseStudies: "ดูผลงานทั้งหมด",
      saveResume: "บันทึก / พิมพ์เรซูเม่",
      copyEmail: "คัดลอกอีเมล",
      emailCopied: "คัดลอกอีเมลแล้ว",
      portraitSubtitle: "ประเทศไทย · ป.ตรี วิทยาการคอมพิวเตอร์ (2025)",
      coreStackLabel: "เทคโนโลยีหลัก",
    },
    about: {
      eyebrow: "เกี่ยวกับฉัน",
      heading: "สรุปความเชี่ยวชาญด้านวิศวกรรมซอฟต์แวร์",
    },
    projects: {
      eyebrow: "ผลงานเด่น",
      heading: "ผลงานและโปรเจกต์เด่น",
      description:
        "รวมโปรเจกต์ Full-Stack, Backend API และ AI Engineering ที่เน้นผลลัพธ์ทางธุรกิจ สถาปัตยกรรมที่ดูแลต่อได้จริง และมีชุดทดสอบอัตโนมัติรองรับครบถ้วน",
      flagshipBadge: "โปรเจกต์เด่น",
      enterpriseOverview: "ภาพรวมระดับองค์กร",
      viewFullCaseStudy: "ดูรายละเอียดและวิธีรัน",
      viewCaseStudy: "รายละเอียดและวิธีรัน",
      runGuideBtn: "วิธีรันโปรเจกต์",
      tryBot: "ลองบอท",
      live: "ทดลองใช้",
      scanQr: "สแกน QR",
      demo: "เดโม",
      code: "โค้ด",
      tabs: {
        all: "ทั้งหมด",
        fullstack: "Full-Stack",
        backend: "Backend & API",
        ai: "AI & RAG",
        cv: "Computer Vision",
      },
      publicProof: {
        eyebrow: "ผลงานที่เปิดให้ทดลองได้จริง",
        heading: "Live Demo และซอร์สโค้ดสาธารณะ",
        subtitle: "คลิกเพื่อทดลองใช้งานจริงหรือตรวจสอบโค้ดบน GitHub",
      },
      privacyNote:
        "หมายเหตุ: โปรเจกต์ที่พัฒนาให้องค์กรแสดงเฉพาะภาพรวมด้านสถาปัตยกรรมและผลลัพธ์เชิงเทคนิค ไม่เปิดเผยซอร์สโค้ดภายใน ข้อมูลลับ หรือข้อมูลลูกค้า",
      modal: {
        problemHeading: "โจทย์และปัญหาที่แก้ (Problem Context)",
        solutionHeading: "สถาปัตยกรรมและการพัฒนา (Architecture & Implementation)",
        impactHeading: "ผลลัพธ์ที่วัดได้ (Key Results & Impact)",
        howToRunHeading: "วิธีการรันโปรเจกต์ (How to Run)",
        prerequisitesLabel: "สิ่งที่ต้องเตรียมก่อนรัน",
        copyCommands: "คัดลอกคำสั่ง",
        copiedCommands: "คัดลอกแล้ว!",
        tryLiveLine: "ทดลองใช้งานจริงผ่าน LINE OA",
        techHeading: "เทคโนโลยีที่ใช้",
        viewSource: "ดูซอร์สโค้ดบน GitHub",
        openLiveDemo: "เปิดหน้า Live Demo",
      },
    },
    experience: {
      eyebrow: "ประสบการณ์",
      heading: "ประสบการณ์การทำงาน",
    },
    skills: {
      eyebrow: "ทักษะ",
      heading: "ทักษะทางเทคนิค",
      description:
        "เทคโนโลยีหลักด้าน Full-Stack, Backend API, ฐานข้อมูล, การทดสอบอัตโนมัติ และระบบ AI ที่ใช้งานจริงทั้งในงานองค์กรและโปรเจกต์ Open-Source",
    },
    education: {
      eyebrow: "การศึกษา",
      heading: "ประวัติการศึกษา",
    },
    contact: {
      eyebrow: "ติดต่อฉัน",
      heading: "มาร่วมสร้างระบบที่แข็งแรงและใช้งานได้จริงไปด้วยกัน",
      description:
        "เปิดรับโอกาสงานตำแหน่ง Junior Full-Stack Developer และ Backend Engineer สามารถทักมาทางอีเมลหรือ LinkedIn ได้เลย ยินดีตอบกลับอย่างรวดเร็วครับ",
      copyEmail: "คัดลอกอีเมล",
      copied: "คัดลอกแล้ว!",
      saveResumePdf: "บันทึกเรซูเม่ PDF",
    },
    footer: {
      builtWith: "พัฒนาด้วย React, TypeScript, Tailwind CSS และ shadcn/ui",
      backToTop: "กลับด้านบน",
    },
  },
  profile: {
    name: "วริศรา ไชยมงค์ (Waritsara Chaiyamong)",
    brand: "วริศรา",
    lastName: "ไชยมงค์",
    role: "Junior Full-Stack Developer",
    tagline:
      "นักพัฒนาซอฟต์แวร์ Full-Stack ที่สร้างเว็บแอปพลิเคชัน, REST/SSE API และระบบ AI ด้วย React, Next.js, TypeScript, Node.js, FastAPI และ PostgreSQL พร้อมชุดทดสอบอัตโนมัติและตัวเลขวัดผลจริง",
    availability: "เปิดรับโอกาสงาน Junior Full-Stack & Backend Developer",
    email: "waritsara.wch@gmail.com",
    location: "ประเทศไทย · กรุงเทพฯ / Hybrid / Remote",
    github: "https://github.com/WaritsaraCh",
    linkedin: "https://www.linkedin.com/in/waritsara-chaiyamong-277101373/",
    liveDemo: "https://mini-rag-evaluation.streamlit.app",
    quickFacts: [
      { label: "ตำแหน่งที่สนใจ", value: "Junior Full-Stack / Backend" },
      { label: "รูปแบบการทำงาน", value: "On-site · Hybrid · Remote" },
      { label: "ภาษา", value: "ไทย (เจ้าของภาษา) · อังกฤษ (ใช้งานได้)" },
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
  },
  about: {
    paragraphs: [
      "ฉันพัฒนาซอฟต์แวร์แบบครบวงจรตั้งแต่การออกแบบฐานข้อมูล PostgreSQL, พัฒนา REST/SSE API และระบบยืนยันตัวตน ไปจนถึงหน้าเว็บ Responsive ด้วย React และ Next.js โดยครอบคลุมทั้งแพลตฟอร์มแชตระดับองค์กร ระบบ Webhook อัตโนมัติ และบริการ AI แบบ Container",
      "นอกจากการสร้างฟีเจอร์ให้ใช้งานได้ ฉันให้ความสำคัญกับความพร้อมขึ้น Production เช่น การเขียนชุดทดสอบอัตโนมัติ (Jest, Vitest, pytest, Bruno), การตั้งค่า Docker และ Google SSO ให้ปลอดภัย, การซ้อม Backup/Restore และการวัดผลด้วย Benchmark ตามจริง",
    ],
    stats: [
      {
        value: "8",
        label: "โปรเจกต์ด้าน Full-Stack, Backend API และ AI Engineering",
      },
      {
        value: "1,100+",
        label: "ชุดทดสอบอัตโนมัติที่ผ่านครบทุกตัว (pytest, Jest, Vitest, Bruno)",
      },
      {
        value: "100%",
        label: "อัตราผ่านการซ้อม Backup & Restore บนระบบองค์กร",
      },
    ],
  },
  featuredProject: {
    id: "enterprise-ai-platform",
    title: "Enterprise AI Chat & Multi-Agent Platform",
    subtitle: "แพลตฟอร์มแชต AI และ Multi-Agent ระดับองค์กร (Full-Stack & Platform)",
    role: "Full-Stack & Platform Developer",
    category: "fullstack",
    statusKey: "live",
    statusLabel: "มี Live Demo",
    architectureFlow: [
      "React / TS UI",
      "Node.js + Google SSO",
      "6 MCP Agents",
      "PostgreSQL + pgvector",
      "Docker Compose",
    ],
    summary:
      "แพลตฟอร์มเว็บแชต AI ภายในองค์กรที่ช่วยร่างเอกสารขาย PDF ขนาด A4, ค้นหาข้อมูล ERP แบบ read-only และค้นหาคลังความรู้ข้ามแผนก ภายใต้ Google SSO และ Docker Infrastructure ที่ปลอดภัย",
    problem:
      "ทีมขาย, HR และฝ่ายปฏิบัติการต้องการพื้นที่ใช้งาน AI ภาษาไทยภายในองค์กรที่เชื่อมต่อข้อมูลสต็อก/ยอดขายจาก ERP และออกเอกสาร A4 ได้ทันที โดยไม่ส่งข้อมูลความลับของบริษัทออกไปภายนอก",
    solution: [
      "ปรับแต่งเว็บแอป React/TypeScript/Node.js (LibreChat v0.8.9) แปลภาษาไทย 100%, เพิ่ม Sidebar ปรับขนาดได้, Smart Interactive Table ค้นหา/เรียงคอลัมน์, ส่งออก Excel/CSV และหน้า Admin จัดการผู้ใช้",
      "พัฒนา Custom MCP Servers ได้แก่ quote-mcp (สร้างใบเสนอราคา/ใบแจ้งหนี้/ใบเสร็จ/PO ขนาด A4 ด้วย pdfkit) และเชื่อมต่อ DBHub MCP สำหรับคิวรี PostgreSQL ERP แบบ read-only ผ่าน 6 Managed Agents",
      "ยกระดับความปลอดภัย Docker Compose ด้วย Google SSO, แยก Network ข้อมูล, ตั้งค่า Preset RAM 4GB และทำสคริปต์ Backup/Restore อัตโนมัติ",
    ],
    impact: [
      "ช่วยร่างและดาวน์โหลดเอกสารขาย PDF ขนาด A4 ครบ 4 ประเภทได้โดยตรงจากข้อมูล ERP ภายในหน้าแชต",
      "ตรวจสอบความพร้อมระบบผ่าน 150/150 validation checks, 48/48 Jest UI tests, 15/15 routing tests และซ้อมกู้คืนข้อมูล (Restore Drill) ผ่าน 100%",
      "รองรับการใช้งานหลายแผนกอย่างปลอดภัยด้วยการคุมสิทธิ์ตาม Role, ซ่อนรายละเอียด MCP Tool จากผู้ใช้ทั่วไป และปิดการลงทะเบียนที่ไม่พึงประสงค์",
    ],
    howToRun: {
      prerequisites: [
        "Docker & Docker Compose v2",
        "OpenAI-compatible LLM endpoint",
        "Google OAuth (สำหรับเปิด SSO)",
      ],
      steps: [
        {
          label: "ตั้งค่า .env และรัน Container (พร้อม RAG profile)",
          shell: "bash",
          code: "cp .env.example .env\ndocker compose --profile rag up -d --build",
        },
        {
          label: "ซิงก์ 6 Agents และรันชุดตรวจสอบ 150/150 รายการ",
          shell: "bash",
          code: "make librechat-bootstrap\nmake validate",
        },
      ],
      note: "เป็น Repository ภายในองค์กร — แสดงขั้นตอนการรันและ Bootstrap แบบ Container โดยไม่เปิดเผยข้อมูลภายใน",
    },
    metrics: [
      { value: "150 / 150", label: "Validation ผ่านครบ" },
      { value: "48 / 48", label: "Jest UI tests" },
      { value: "6 Agents", label: "ERP · HR · เอกสารขาย" },
      { value: "100%", label: "ซ้อม Restore ผ่าน" },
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
    liveUrl: "https://ai-demo.softacular.net/",
    isInternal: true,
  },
  projects: [
    {
      id: "ai-health-assistant",
      title: "AI Health Assistant",
      subtitle: "เว็บแอปผู้ช่วยสุขภาพและข้อมูลชุมชนแบบ Streaming RAG Multi-Agent",
      role: "Full-Stack Developer (Next.js + FastAPI)",
      category: "fullstack",
      statusKey: "active",
      statusLabel: "กำลังพัฒนา",
      architectureFlow: [
        "Next.js 16 (SSE)",
        "FastAPI",
        "LangGraph (5 Agents)",
        "pgvector + FTS",
      ],
      summary:
        "เว็บแอปผู้ช่วยด้านสุขภาพและระเบียบชุมชนแบบเรียลไทม์ ตอบคำถามพร้อมอ้างอิงเอกสารต้นทางแบบ Token-by-Token Streaming และมีระบบดักเหตุฉุกเฉินส่งต่อสายด่วน 1669",
      problem:
        "ประชาชนที่ค้นหาข้อมูลคู่มือสุขภาพและสิทธิสวัสดิการชุมชนต้องค้นจากไฟล์ PDF จำนวนมาก และแชตบอททั่วไปเสี่ยงต่อการตอบมั่ว (Hallucination) โดยเฉพาะในกรณีฉุกเฉินทางการแพทย์",
      solution: [
        "พัฒนาหน้าเว็บด้วย Next.js 16 (App Router), React 19, TypeScript และ Tailwind CSS รองรับ SSE Streaming ทีละโทเคน, Thinking Accordion และลิงก์อ้างอิงเอกสารที่คลิกดูได้",
        "ออกแบบ Backend 5 Agents ด้วย LangGraph (Supervisor, Medical, SAO, General, Verifier) ใช้ Hybrid Search (pgvector + Thai FTS), ระบบค้นเว็บเสริมเมื่อความเชื่อมั่นต่ำ และตัวดักเหตุฉุกเฉิน 1669",
      ],
      impact: [
        "ผ่านชุดทดสอบอัตโนมัติฝั่ง Backend 196/196 pytest และฝั่ง Frontend 12/12 Vitest โดยไม่มี Regression",
        "ทำคะแนนผ่านเกณฑ์เข้ม (Strict RAG Evaluation) 88.2% (15/17 เคส) พร้อมป้องกันการสร้างคำตอบที่ไม่มีแหล่งอ้างอิง",
      ],
      howToRun: {
        prerequisites: [
          "Docker & Docker Compose",
          "Python 3.10+ และ Node.js 20+",
          "Ollama หรือ API Key ของ Cloud LLM",
        ],
        steps: [
          {
            label: "รันฐานข้อมูล pgvector, FastAPI และหน้าเว็บ Next.js",
            shell: "bash",
            code: "cp .env.example .env\ndocker compose up -d --build",
          },
          {
            label: "รันชุดทดสอบ Backend (196 pytest) และ Frontend (12 Vitest)",
            shell: "bash",
            code: "pytest\ncd web && npm test",
          },
        ],
        note: "Swagger API: http://localhost:8000/docs · หน้าเว็บ: http://localhost:3000",
      },
      metrics: [
        { value: "196 / 196", label: "pytest ผ่านครบ" },
        { value: "88.2%", label: "ผ่าน Strict RAG" },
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
      subtitle: "ระบบ Webhook Backend รับเรื่องร้องเรียนและแจ้งเหตุฉุกเฉินผ่าน LINE OA",
      role: "Backend & Automation Developer",
      category: "backend",
      statusKey: "live",
      statusLabel: "ใช้งานจริง · Open Source",
      architectureFlow: [
        "LINE Webhook",
        "Express 5 Queue",
        "PostgreSQL 16",
        "Signed Media API",
      ],
      summary:
        "ระบบ Backend Node.js ที่เปิดใช้งานจริงบน LINE OA รับเรื่องร้องเรียน ข้อเสนอแนะ และแจ้งเหตุ SOS เร่งด่วน พร้อมจัดหมวดหมู่ด้วย AI และส่งลิงก์สื่อแบบปลอดภัย",
      problem:
        "หน่วยงานบริการประชาชนต้องการช่องทางรับเรื่องร้องเรียนและแจ้งเหตุฉุกเฉินพร้อมภาพ/วิดีโอผ่าน LINE ที่รองรับการส่งข้อความสลับลำดับได้ ไม่ทำข้อมูลซ้ำ และไม่เปิดไฟล์สื่อเป็นสาธารณะ",
      solution: [
        "พัฒนา State Machine แบบ Out-of-order Slot Filling พร้อมคิวรายผู้ใช้, Auto-Migration บน PostgreSQL 16, ระบบกัน Webhook ซ้ำ (processed_events) และ SOS Retry Worker ทุก 30 วินาที",
        "พัฒนาการสตรีมไฟล์ภาพ/วิดีโอจาก Private MinIO/S3 ผ่าน HS256 JWT Signed URL (อายุ 7 วัน) และเชื่อมต่อ LLM เพื่อสรุปชื่อเรื่องและจัดหมวดหมู่เคสอัตโนมัติ",
      ],
      impact: [
        "Deploy ใช้งานจริงบน LINE OA พร้อมเปิดซอร์สโค้ดสาธารณะบน GitHub ให้ตรวจสอบได้ครบทุกส่วน",
        "ผ่านชุดทดสอบอัตโนมัติ 166/166 เคส (11 suites: Jest, Supertest, E2E) ครอบคลุมการกันเคสซ้ำ การเซ็นลิงก์สื่อ และโฟลว์แจ้งเหตุ SOS",
        "AI จำแนกหมวดหมู่เรื่องร้องเรียนแม่นยำ 92–98% ช่วยลดงานคัดแยกของเจ้าหน้าที่",
      ],
      howToRun: {
        prerequisites: [
          "Node.js 20+ และ Docker Compose",
          "LINE Channel Secret & Access Token",
        ],
        steps: [
          {
            label: "โคลนโปรเจกต์และสร้างไฟล์ .env",
            shell: "bash",
            code: "git clone https://github.com/WaritsaraCh/lineoa-system.git\ncd lineoa-system && cp .env.example .env",
          },
          {
            label: "รัน PostgreSQL, MinIO และ Bot API ด้วย Docker",
            shell: "bash",
            code: "docker compose up -d --build",
          },
          {
            label: "รันชุดทดสอบอัตโนมัติ 166/166 เคส",
            shell: "bash",
            code: "npm test",
          },
        ],
        note: "หรือสแกน QR Code ด้านล่างด้วยแอป LINE เพื่อทดลองคุยกับบอทจริงได้ทันที",
      },
      metrics: [
        { value: "166 / 166", label: "Jest & E2E ผ่าน" },
        { value: "92–98%", label: "ความแม่นยำ AI" },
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
        "สแกนด้วยแอป LINE เพื่อเพิ่มเพื่อนและทดลองแจ้งเรื่องร้องเรียน แจ้งเหตุ SOS และการจัดหมวดหมู่ด้วย AI ได้ทันที",
      isInternal: false,
    },
    {
      id: "sos-incident-classifier-api",
      title: "SOS Incident Classifier API & VLM Fine-Tuning",
      subtitle: "Fine-tune โมเดล Qwen3.5-2B (LoRA) + REST API แบบ Container สำหรับจำแนกภาพเหตุฉุกเฉิน",
      role: "Backend & AI Engineer",
      category: "backend",
      statusKey: "completed",
      statusLabel: "เสร็จสมบูรณ์",
      architectureFlow: [
        "LoRA Fine-Tuning",
        "GGUF Export",
        "FastAPI Validator",
        "Abstain Guard",
      ],
      summary:
        "ระบบจำแนกภาพเหตุฉุกเฉินแบบ End-to-End ตั้งแต่การ Fine-tune โมเดล Qwen3.5-2B / SigLIP2 ด้วย LoRA แปลงเป็น GGUF ไปจนถึง FastAPI REST API รองรับ 28 ประเภทเหตุพร้อมกติกาติดธง needs_review",
      problem:
        "โมเดลสำเร็จรูปยังแยกภาพเหตุฉุกเฉินบริบทไทยได้ไม่แม่นยำ และระบบรับแจ้งเหตุ SOS (ASP.NET Core) ต้องการ API ที่มี Contract ชัดเจนและส่งต่อเคสคลุมเครือให้คนตรวจได้โดยไม่ฟันธงผิด",
      solution: [
        "คัดกรองชุดข้อมูลภาพเหตุฉุกเฉิน 29 คลาส (1,857 ภาพ) พร้อมล็อกชุดทดสอบ 238 ภาพ, Fine-tune โมเดล Qwen3.5-2B ด้วย PEFT LoRA และทดลองเทียบกับ SigLIP2-SO400M ก่อนแปลงเป็นไฟล์ GGUF",
        "สร้าง FastAPI Endpoints (Health, Labels, Classify) พร้อมตรวจสอบและย่อภาพ 512px เชื่อมต่อ llama-server ผ่าน Docker Compose และเพิ่มกติกา abstain ติดธง needs_review",
        "คุมคุณภาพ API Contract ด้วย Bruno Collections, ระบบตรวจ Docs Sync อัตโนมัติ และชุด Fixture ที่ยืนยันด้วย SHA-256",
      ],
      impact: [
        "เพิ่มความแม่นยำ VLM รุ่นใช้งานจริงจาก 68.5% เป็น 79.7% บนภาพตรวจจริง 783 ภาพ ขยายการรองรับจาก 12 เป็น 28 ประเภทเหตุ และลดการพลาดเหตุจริงจาก 16 เหลือ 6 ภาพ",
        "ผลทดลอง SigLIP2-SO400M + LoRA บนชุดล็อก 238 ภาพทำได้ Top-1 77.1% / Top-3 88.0% (พลาดเหตุเพียง 1.7%)",
        "ยืนยันความเสถียรของ API ด้วยชุดทดสอบ 517 pytest tests, 26 live API tests และ 12/12 Bruno contract tests",
      ],
      howToRun: {
        prerequisites: [
          "Docker Compose หรือ Python 3.10+",
          "ไฟล์โมเดล GGUF ใน models/gguf/",
          "Bruno CLI (ถ้าต้องการรัน contract test)",
        ],
        steps: [
          {
            label: "รันผ่าน Docker Compose (llama-server + FastAPI)",
            shell: "bash",
            code: "docker compose up -d --build",
          },
          {
            label: "ถ้ารันบนเครื่อง Windows (local)",
            shell: "powershell",
            code: ".venv\\Scripts\\python.exe -m api.run_local",
          },
          {
            label: "รันชุดทดสอบ 517 pytest และ 12/12 Bruno",
            shell: "bash",
            code: "pytest\nbru run bruno/",
          },
        ],
        note: "ให้บริการ GET /health, GET /labels และ POST /classify พร้อม Swagger Docs (ชุดข้อมูลและไฟล์โมเดลเก็บเป็น Private)",
      },
      metrics: [
        { value: "517", label: "pytest ผ่านครบ" },
        { value: "79.7%", label: "ความแม่นยำ (↑11.2%)" },
      ],
      tags: [
        "Python",
        "FastAPI",
        "PEFT (LoRA)",
        "Qwen3.5-2B",
        "GGUF",
        "Docker Compose",
        "pytest",
        "Bruno",
      ],
      isInternal: true,
    },
    {
      id: "mini-rag-evaluation",
      title: "Mini RAG Evaluation",
      subtitle: "เว็บแดชบอร์ด Open-Source สำหรับวัดผลและ Benchmark ระบบ RAG",
      role: "ผู้พัฒนาหลัก (Full-Stack AI Engineer)",
      category: "ai",
      statusKey: "live",
      statusLabel: "ใช้งานจริง · Open Source",
      architectureFlow: [
        "LlamaParse",
        "bge-m3 + ChromaDB",
        "Hit@k / MRR Eval",
        "Streamlit Cloud",
      ],
      summary:
        "โปรเจกต์ Open-Source สำหรับวัดประสิทธิภาพการค้นคืนเอกสาร (Hit@k, MRR), เทียบขนาด Chunk 256 vs 512 และเทียบคำตอบแบบมี/ไม่มี RAG ด้วย LLM-as-judge บนเอกสารสาธารณะ",
      problem:
        "เดโมระบบ RAG จำนวนมากไม่มีการวัดผลที่ทำซ้ำได้ ฉันจึงสร้างชุดประเมินผลแบบเปิดเผยเพื่อวัดความแม่นยำการค้นคืนและรายงานข้อจำกัดตามจริงทั้งกรณีที่ RAG ช่วยได้และกรณีที่พลาด",
      solution: [
        "สร้างชุดทดสอบมาตรฐาน 30 ข้อพร้อมเฉลย chunk จริง และเขียนสคริปต์ประเมินผลเปรียบเทียบ Chunk 256 vs 512 รวมถึงให้คะแนน No-RAG vs RAG ด้วย Gemini judge",
        "Deploy เว็บแอป Streamlit ที่มีทั้งแท็บ Live RAG Demo (เลือก top-k และดูแหล่งที่มา) และแท็บ Evaluation Results ที่อ่านจากไฟล์ผลรันจริง",
      ],
      impact: [
        "ได้ค่า Hit@5 90% (MRR 0.761) บน chunk 512 และ Hit@5 93.3% บน chunk 256 พร้อมวิเคราะห์สาเหตุข้อที่ retrieval หาเอกสารไม่เจออย่างโปร่งใส",
        "เปิดซอร์สโค้ดบน GitHub และ Deploy บน Streamlit Community Cloud พร้อมชุดทดสอบ 30 pytest tests",
      ],
      howToRun: {
        prerequisites: ["Python 3.10+", "Google Gemini API Key"],
        steps: [
          {
            label: "โคลนโปรเจกต์และติดตั้งไลบรารี",
            shell: "bash",
            code: "git clone https://github.com/WaritsaraCh/mini-rag-evaluation.git\ncd mini-rag-evaluation && pip install -r requirements.txt",
          },
          {
            label: "เปิดหน้าเว็บ Streamlit (Demo & ผล Benchmark)",
            shell: "bash",
            code: "streamlit run app.py",
          },
        ],
        note: "หรือคลิก 'เปิดหน้า Live Demo' เพื่อทดลองใช้งานบน Streamlit Cloud ได้ทันที",
      },
      metrics: [
        { value: "90%", label: "Hit@5 (chunk 512)" },
        { value: "0.761", label: "ค่า MRR" },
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
    {
      id: "simple-rag-chatbot",
      title: "RAG Chatbot & Document Management System",
      subtitle: "ระบบแชตบอท RAG พร้อมจัดการเอกสาร CRUD ด้วย Flask + pgvector",
      role: "Full-Stack Developer",
      category: "fullstack",
      statusKey: "completed",
      statusLabel: "Open Source",
      architectureFlow: [
        "HTML / CSS / JS UI",
        "Flask API",
        "Sentence Transformers",
        "PostgreSQL + pgvector",
      ],
      summary:
        "เว็บแอป Full-Stack ที่รวมระบบแชตตอบคำถามจากคลังเอกสาร (RAG) เข้ากับหน้าจัดการเอกสาร CRUD ครบวงจร บนฐานข้อมูล PostgreSQL + pgvector",
      problem:
        "ทีมงานต้องการระบบคลังความรู้ขนาดเบาที่ติดตั้งเองได้ ให้ผู้ดูแลเพิ่ม ค้นหา แก้ไข และลบเอกสารอ้างอิงผ่านหน้าเว็บได้สะดวก พร้อมให้ผู้ใช้ถาม-ตอบด้วยภาษาธรรมชาติ",
      solution: [
        "พัฒนา Backend ด้วย Flask คู่กับหน้าเว็บ HTML/CSS/JavaScript รองรับทั้งหน้า Chat System และหน้า Document Management CRUD (ชื่อเรื่อง, ประเภท, หมวดหมู่, เวอร์ชัน, URL)",
        "เชื่อมต่อ Sentence Transformers กับ PostgreSQL + pgvector (psycopg2) เพื่อทำ Semantic Search ค้นหาเนื้อหาที่ใกล้เคียงร่วมกับการกรองตามคำสำคัญ",
      ],
      impact: [
        "รวมระบบจัดการเอกสารและการค้นหาเชิงความหมาย (Semantic Search) ไว้ครบจบใน Stack เดียวที่ดูแลง่าย",
        "เปิดซอร์สโค้ดบน GitHub พร้อมคู่มือติดตั้งและคำสั่งเปิดใช้งาน pgvector extension ชัดเจน",
      ],
      howToRun: {
        prerequisites: ["Python 3.10+", "PostgreSQL + pgvector"],
        steps: [
          {
            label: "โคลนโปรเจกต์และติดตั้งไลบรารี",
            shell: "bash",
            code: "git clone https://github.com/WaritsaraCh/simple-rag-project.git\ncd simple-rag-project && pip install -r requirements.txt",
          },
          {
            label: "เปิดใช้งาน pgvector ใน PostgreSQL",
            shell: "sql",
            code: "CREATE EXTENSION IF NOT EXISTS vector;",
          },
          {
            label: "รันเว็บ Flask (http://127.0.0.1:5000)",
            shell: "bash",
            code: "flask run",
          },
        ],
      },
      metrics: [
        { value: "CRUD + RAG", label: "ระบบคลังความรู้ครบวงจร" },
        { value: "pgvector", label: "ค้นหาเชิงความหมาย" },
      ],
      tags: [
        "Python",
        "Flask",
        "PostgreSQL",
        "pgvector",
        "Sentence Transformers",
        "HTML/CSS/JS",
      ],
      githubUrl: "https://github.com/WaritsaraCh/simple-rag-project",
      isInternal: false,
    },
    {
      id: "thai-id-ocr-api",
      title: "Thai ID Card OCR & Data Extraction API",
      subtitle: "API อ่านและตรวจสอบข้อมูลบัตรประชาชนไทยด้วย YOLO + Google Vision",
      role: "Backend & Computer Vision Intern",
      category: "cv",
      statusKey: "completed",
      statusLabel: "เสร็จสมบูรณ์",
      architectureFlow: [
        "Flask REST API",
        "YOLO (11 ฟิลด์)",
        "Google Vision OCR",
        "ตรวจเลขบัตร & วันหมดอายุ",
      ],
      summary:
        "REST API อ่านบัตรประชาชนไทยอัตโนมัติ ใช้โมเดล YOLO ตรวจจับ 11 ฟิลด์ ส่งอ่านด้วย Google Cloud Vision คืนค่า JSON พร้อมตรวจสอบเลขบัตร 13 หลัก (Mod-11) และวันหมดอายุ",
      problem:
        "การกรอกข้อมูลจากบัตรประชาชนด้วยมือใช้เวลานานและผิดพลาดง่าย ระบบจึงต้องการ API ที่ตัดภาพแต่ละช่องได้แม่นยำ แยกรูปถ่ายหน้าตรง และตรวจสอบความถูกต้องของบัตรก่อนบันทึก",
      solution: [
        "พัฒนา Flask API เชื่อมต่อโมเดล Ultralytics YOLO ที่เทรนเฉพาะสำหรับจับ 11 ฟิลด์บนบัตรประชาชนไทย ร่วมกับ OpenCV และ Google Cloud Vision API เพื่อส่งออก JSON ที่มีโครงสร้างชัดเจน",
        "เขียน Business Logic ตรวจสอบความถูกต้อง: อัลกอริทึมตรวจ Check Digit เลขบัตร 13 หลัก (Mod-11), ตรวจวันหมดอายุบัตรอัตโนมัติ, แยกเก็บรูปหน้าตรง และตัวนับการใช้งานแบบ Thread-Safe (threading.Lock)",
      ],
      impact: [
        "สกัดข้อมูลบัตรประชาชน 11 ฟิลด์พร้อมรูปหน้าตรงออกมาเป็น JSON เดียว ช่วยลดขั้นตอนการกรอกข้อมูลในระบบ Onboarding",
        "คัดกรองบัตรที่เลขไม่ถูกต้องหรือหมดอายุได้ตั้งแต่ระดับ API ก่อนส่งเข้าสู่ฐานข้อมูล",
      ],
      howToRun: {
        prerequisites: [
          "Python 3.10+",
          "ไฟล์โมเดล YOLO (id_card_detect_model.pt)",
          "ไฟล์ Key ของ Google Cloud Vision",
        ],
        steps: [
          {
            label: "ติดตั้งไลบรารีที่ต้องใช้",
            shell: "bash",
            code: "pip install -r requirements.txt",
          },
          {
            label: "ตั้งค่า Key และรัน Flask API บน Windows (local)",
            shell: "powershell",
            code: '$env:GOOGLE_APPLICATION_CREDENTIALS="service-account.json"\npython main.py',
          },
        ],
        note: "โปรเจกต์ช่วงฝึกงาน — ไม่เปิดเผยไฟล์โมเดลและคีย์ Cloud Credential สู่สาธารณะ",
      },
      metrics: [
        { value: "11 ฟิลด์", label: "YOLO ตัดช่องอัตโนมัติ" },
        { value: "Mod-11", label: "ตรวจเลขบัตร & วันหมดอายุ" },
      ],
      tags: [
        "Python",
        "Flask",
        "YOLO",
        "Google Cloud Vision",
        "OpenCV",
        "PyTorch",
        "REST API",
      ],
      isInternal: true,
    },
    {
      id: "face-recognition-web",
      title: "Real-Time Facial Recognition Web App",
      subtitle: "เว็บแอปจดจำใบหน้าแบบเรียลไทม์ด้วย FastAPI WebSocket + InsightFace",
      role: "Full-Stack & Computer Vision Developer",
      category: "cv",
      statusKey: "completed",
      statusLabel: "Open Source",
      architectureFlow: [
        "Webcam (WebSocket)",
        "FastAPI + Uvicorn",
        "InsightFace (ONNX)",
        "Live Bounding Box UI",
      ],
      summary:
        "เว็บแอปตรวจจับและยืนยันตัวตนใบหน้าแบบเรียลไทม์ผ่านเว็บแคม สตรีมภาพด้วย FastAPI WebSocket พร้อมหน้าลงทะเบียนใบหน้าแบบ Drag-and-Drop และรีโหลดฐานข้อมูลได้ทันที",
      problem:
        "การทำระบบยืนยันตัวตนด้วยใบหน้าบนเว็บต้องการความหน่วงต่ำในการส่งเฟรมวิดีโอไปยัง Python Inference Backend และต้องเพิ่มรายชื่อใบหน้าใหม่พร้อมรีโหลดฐานข้อมูลได้โดยไม่ต้องรีสตาร์ตเซิร์ฟเวอร์",
      solution: [
        "พัฒนา Backend ด้วย FastAPI + Uvicorn เชื่อมต่อ InsightFace และ ONNX Runtime (รองรับ CUDA 12 GPU acceleration) เพื่อประมวลผลภาพจากเว็บแคมผ่าน WebSocket แบบเรียลไทม์",
        "ออกแบบหน้าเว็บสไตล์ Glassmorphism ด้วย HTML5/CSS3/Vanilla JS แสดงกรอบ Bounding Box, ชื่อบุคคล, ค่าความมั่นใจ และฟอร์มอัปโหลดลงทะเบียนใบหน้าใหม่",
      ],
      impact: [
        "ตรวจจับและระบุตัวตนใบหน้าพร้อมแสดงค่า Confidence Score บนวิดีโอสตรีมได้ทันทีผ่านเบราว์เซอร์มาตรฐาน",
        "เปิดซอร์สโค้ดบน GitHub พร้อมโครงสร้าง Python 3.11+ รองรับทั้ง uv และ pip",
      ],
      howToRun: {
        prerequisites: ["Python 3.11+", "กล้อง Webcam (รองรับ CUDA 12)"],
        steps: [
          {
            label: "โคลนโปรเจกต์และติดตั้งไลบรารี",
            shell: "bash",
            code: "git clone https://github.com/WaritsaraCh/face-recognition-web.git\ncd face-recognition-web && pip install -r requirements.txt",
          },
          {
            label: "รัน FastAPI Server (http://127.0.0.1:8000)",
            shell: "bash",
            code: "uvicorn main:app --reload",
          },
        ],
      },
      metrics: [
        { value: "WebSocket", label: "สตรีมวิดีโอเรียลไทม์" },
        { value: "ONNX", label: "ประมวลผล InsightFace" },
      ],
      tags: [
        "Python",
        "FastAPI",
        "WebSocket",
        "InsightFace",
        "ONNX Runtime",
        "HTML/CSS/JS",
      ],
      githubUrl: "https://github.com/WaritsaraCh/face-recognition-web",
      isInternal: false,
    },
  ],
  publicDemos: [
    {
      id: "demo-lineoa",
      title: "LINE OA Complaint & SOS Bot",
      description:
        "บอท LINE OA ใช้งานจริงพร้อม Webhook Backend และ AI จัดหมวดหมู่",
      stack: ["Node.js", "Express 5", "PostgreSQL"],
      qrImage: lineoaQr,
      qrCaption:
        "สแกน QR Code นี้ด้วยแอป LINE เพื่อเพิ่มเพื่อนและทดลองระบบร้องเรียนและแจ้งเหตุ SOS จริง",
      githubUrl: "https://github.com/WaritsaraCh/lineoa-system",
    },
    {
      id: "demo-mini-rag",
      title: "Mini RAG Evaluation",
      description: "แดชบอร์ดวัดผล RAG และตรวจสอบ top-k chunks แบบเรียลไทม์",
      stack: ["Python", "ChromaDB", "Streamlit"],
      liveUrl: "https://mini-rag-evaluation.streamlit.app",
      githubUrl: "https://github.com/WaritsaraCh/mini-rag-evaluation",
    },
    {
      id: "demo-daily-tasks",
      title: "Daily Task Manager",
      description: "เว็บแอปจัดการงานประจำวันพัฒนาด้วย React และ TypeScript",
      stack: ["React", "TypeScript", "Tailwind CSS"],
      liveUrl: "https://react-daily-tasks.vercel.app/",
      githubUrl: "https://github.com/WaritsaraCh/React-Daily-tasks",
    },
    {
      id: "demo-ecommerce",
      title: "Alice Furniture E-Commerce",
      description: "เว็บร้านค้าออนไลน์พร้อมระบบแคตตาล็อกและตะกร้าสินค้า",
      stack: ["Next.js", "Tailwind CSS"],
      liveUrl: "https://alice-furniture-web.vercel.app/",
      previewGif: aliceGif,
      githubUrl: "https://github.com/WaritsaraCh/alice-furniture-web",
    },
  ],
  experiences: [
    {
      id: "softacular-fullstack-ai",
      role: "Junior Full-Stack & AI Developer",
      company: "Softacular Co., Ltd.",
      location: "นครปฐม, ประเทศไทย",
      period: "พ.ย. 2025 – ปัจจุบัน",
      highlights: [
        "พัฒนาระบบร่างเอกสารขายอัตโนมัติ (ใบเสนอราคา, ใบแจ้งหนี้, ใบเสร็จ, PO) และคิวรีข้อมูล ERP ผ่านแพลตฟอร์ม AI Chat ขององค์กร (React, TypeScript, Node.js, PostgreSQL/pgvector, 6 MCP Agents, Google SSO) ผ่านการตรวจสอบ 150/150 รายการ",
        "พัฒนาเว็บแอป Full-Stack ผู้ช่วยสุขภาพและข้อมูลชุมชนด้วย Next.js 16 + FastAPI รองรับ SSE Streaming, ดักเหตุฉุกเฉิน 1669 และผ่านชุดทดสอบ 196/196 pytest + 12/12 Vitest",
        "พัฒนา Backend Service ระดับ Production (ระบบรับเรื่องร้องเรียน LINE OA ด้วย Node.js/Express 5 + MinIO JWT และ API จำแนกภาพเหตุฉุกเฉินด้วย FastAPI + GGUF) ผ่าน 166/166 Jest/E2E และ 517 pytest + 12/12 Bruno",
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
      location: "นครปฐม, ประเทศไทย",
      period: "ก.ค. 2025 – ต.ค. 2025",
      highlights: [
        "พัฒนาระบบ OCR อ่านบัตรประชาชนไทยอัตโนมัติด้วย YOLO, OpenCV และ Flask ส่งออกข้อมูลเป็น JSON สำหรับเชื่อมต่อระบบต่อยอด",
        "พัฒนาต้นแบบ Enterprise RAG Chatbot ด้วย Vector Database และ Prompt Engineering",
        "พัฒนาฟีเจอร์เว็บจัดการคลังความรู้ภายในแบบ Full-Stack ด้วย Next.js, Flask และ PostgreSQL",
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
  ],
  skillGroups: [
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
      title: "ฐานข้อมูลและพื้นที่จัดเก็บ",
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
      id: "cv",
      title: "Computer Vision & OCR",
      skills: [
        "YOLO (Ultralytics)",
        "OpenCV",
        "InsightFace",
        "ONNX Runtime",
        "Google Cloud Vision",
        "EasyOCR / Tesseract",
        "PyTorch",
        "Real-time WebSocket CV",
      ],
    },
    {
      id: "devops",
      title: "Testing, DevOps & Security",
      skills: [
        "Jest / Vitest / Supertest",
        "pytest & Bruno API Testing",
        "Docker & Docker Compose",
        "Git / GitHub Actions CI",
        "Backup & Restore Automation",
        "Cloudflare Tunnel / Access",
        "Vercel & Streamlit Cloud",
      ],
    },
  ],
  education: {
    degree: "วิทยาศาสตรบัณฑิต สาขาวิทยาการคอมพิวเตอร์ (B.Sc. Computer Science)",
    institution: "มหาวิทยาลัยมหาสารคาม (Mahasarakham University)",
    location: "มหาสารคาม, ประเทศไทย",
    period: "สำเร็จการศึกษา 2025",
    focus:
      "เน้นด้านวิศวกรรมซอฟต์แวร์, การพัฒนาเว็บแอปพลิเคชัน, ระบบฐานข้อมูล, โครงสร้างข้อมูลและอัลกอริทึม และปัญญาประดิษฐ์ (AI)",
  },
};

export function getPortfolioContent(lang: Lang): PortfolioContent {
  return lang === "th" ? TH_CONTENT : EN_CONTENT;
}

// Backward-compatible default exports (EN)
export const PROFILE = EN_CONTENT.profile;
export const ABOUT = EN_CONTENT.about;
export const FEATURED_PROJECT = EN_CONTENT.featuredProject;
export const PROJECTS = EN_CONTENT.projects;
export const PUBLIC_DEMOS = EN_CONTENT.publicDemos;
export const EXPERIENCES = EN_CONTENT.experiences;
export const SKILL_GROUPS = EN_CONTENT.skillGroups;
export const EDUCATION = EN_CONTENT.education;
