import {
  ABOUT,
  EDUCATION,
  EXPERIENCES,
  FEATURED_PROJECT,
  PROFILE,
  PROJECTS,
  PUBLIC_DEMOS,
  SKILL_GROUPS,
  type ProjectItem,
} from "@/data/portfolio";

export type BotAction =
  | { type: "link"; label: string; href: string }
  | { type: "scroll"; label: string; targetId: string }
  | { type: "copy"; label: string; value: string }
  | { type: "prompt"; label: string; prompt: string };

export interface BotReply {
  text: string;
  actions?: BotAction[];
  suggestions?: string[];
}

export const INITIAL_SUGGESTIONS = [
  "ดูโปรเจกต์เด่น",
  "ทักษะและ Tech Stack",
  "ประสบการณ์ทำงาน",
  "ช่องทางติดต่อ",
];

const ALL_PROJECTS: ProjectItem[] = [FEATURED_PROJECT, ...PROJECTS];

const hasThai = (text: string) => /[\u0E00-\u0E7F]/.test(text);

const includesAny = (text: string, keywords: string[]) =>
  keywords.some((kw) => text.includes(kw));

const buildProjectDetailReply = (
  project: ProjectItem,
  thai: boolean
): BotReply => {
  const metricsLine = project.metrics
    .map((m) => `${m.value} (${m.label})`)
    .join(" · ");
  const flowLine = project.architectureFlow.join(" → ");
  const topTags = project.tags.slice(0, 6).join(", ");

  const text = thai
    ? [
        `📌 **${project.title}**`,
        `${project.subtitle} (${project.status})`,
        "",
        project.summary,
        "",
        `🏗️ สถาปัตยกรรม: ${flowLine}`,
        `📊 ผลลัพธ์: ${metricsLine}`,
        `🛠️ เทคโนโลยี: ${topTags}`,
      ].join("\n")
    : [
        `📌 **${project.title}**`,
        `${project.subtitle} (${project.status})`,
        "",
        project.summary,
        "",
        `🏗️ Architecture: ${flowLine}`,
        `📊 Metrics: ${metricsLine}`,
        `🛠️ Stack: ${topTags}`,
      ].join("\n");

  const actions: BotAction[] = [];
  if (project.liveUrl) {
    actions.push({
      type: "link",
      label: thai ? "เปิด Live Demo" : "Open Live Demo",
      href: project.liveUrl,
    });
  }
  if (project.githubUrl) {
    actions.push({
      type: "link",
      label: "GitHub",
      href: project.githubUrl,
    });
  }
  actions.push({
    type: "scroll",
    label: thai ? "ไปดูในหน้า Projects" : "View in Projects",
    targetId: "projects",
  });

  const otherProjects = ALL_PROJECTS.filter((p) => p.id !== project.id)
    .slice(0, 2)
    .map((p) => p.title);

  return {
    text,
    actions,
    suggestions: [
      ...otherProjects,
      thai ? "ดูโปรเจกต์ทั้งหมด" : "All projects",
      thai ? "ช่องทางติดต่อ" : "Contact",
    ],
  };
};

const matchSpecificProject = (q: string): ProjectItem | undefined => {
  const projectKeywords: Array<{ id: string; keywords: string[] }> = [
    {
      id: "enterprise-ai-platform",
      keywords: [
        "enterprise",
        "librechat",
        "erp",
        "quote",
        "mcp",
        "sso",
        "pdf",
        "quotation",
        "ใบเสนอราคา",
        "องค์กร",
      ],
    },
    {
      id: "ai-health-assistant",
      keywords: [
        "health",
        "healthcare",
        "medical",
        "1669",
        "langgraph",
        "sse",
        "สุขภาพ",
        "แพทย์",
        "ฉุกเฉิน",
      ],
    },
    {
      id: "lineoa-complaint-sos",
      keywords: [
        "line",
        "lineoa",
        "line oa",
        "complaint",
        "webhook",
        "minio",
        "ร้องเรียน",
        "ไลน์",
      ],
    },
    {
      id: "sos-incident-classifier-api",
      keywords: [
        "classifier",
        "incident",
        "gguf",
        "llama-server",
        "bruno",
        "แยกประเภท",
        "รูปภาพ",
        "เหตุฉุกเฉิน",
      ],
    },
    {
      id: "mini-rag-evaluation",
      keywords: [
        "mini rag",
        "mini-rag",
        "evaluation",
        "benchmark",
        "hit@5",
        "mrr",
        "chroma",
        "streamlit",
        "llamaparse",
        "bge-m3",
      ],
    },
  ];

  // Exact or substring title/id match first
  const byTitle = ALL_PROJECTS.find(
    (p) => q.includes(p.title.toLowerCase()) || q.includes(p.id.toLowerCase())
  );
  if (byTitle) return byTitle;

  for (const entry of projectKeywords) {
    if (includesAny(q, entry.keywords)) {
      return ALL_PROJECTS.find((p) => p.id === entry.id);
    }
  }

  return undefined;
};

export function getWelcomeReply(): BotReply {
  return {
    text: `สวัสดีครับ! ผมคือบอทผู้ช่วยของ ${PROFILE.brand} (${PROFILE.role}) 🤖\nสามารถสอบถามเรื่องโปรเจกต์ ทักษะ ประสบการณ์ทำงาน หรือขอช่องทางติดต่อได้เลยครับ`,
    suggestions: INITIAL_SUGGESTIONS,
  };
}

export function generateBotReply(rawInput: string): BotReply {
  const trimmed = rawInput.trim();
  const q = trimmed.toLowerCase();
  const thai = hasThai(trimmed);

  // 1. Greeting
  if (
    /^(สวัสดี|หวัดดี|ดีครับ|ดีค่ะ|ทัก|hi|hello|hey|yo)\b/i.test(q) &&
    q.length <= 24
  ) {
    return {
      text: thai
        ? `สวัสดีครับ! ยินดีต้อนรับสู่ Portfolio ของ ${PROFILE.brand} 😊 อยากดูโปรเจกต์ไหน ถามเรื่องสกิล หรือติดต่อได้เลยครับ`
        : `Hi there! Welcome to ${PROFILE.brand}'s portfolio 😊 Ask me about projects, tech stack, experience, or contact details!`,
      suggestions: INITIAL_SUGGESTIONS,
    };
  }

  // 2. Contact / Hiring / Email / LinkedIn / GitHub
  if (
    includesAny(q, [
      "ติดต่อ",
      "contact",
      "email",
      "e-mail",
      "อีเมล",
      "เมล",
      "linkedin",
      "github",
      "hire",
      "จ้าง",
      "สมัครงาน",
      "รับงาน",
      "ช่องทาง",
      "โทร",
      "แชท",
      "คุยงาน",
      "นัดสัมภาษณ์",
      "interview",
      "available",
      "remote",
      "hybrid",
    ])
  ) {
    return {
      text: thai
        ? [
            `📬 **ช่องทางติดต่อ ${PROFILE.name}**`,
            `• สถานะ: ${PROFILE.availability}`,
            `• พื้นที่ทำงาน: ${PROFILE.location}`,
            `• อีเมล: ${PROFILE.email}`,
            "",
            "กดปุ่มด้านล่างเพื่อคัดลอกอีเมล ส่งเมล หรือเปิดโปรไฟล์ได้เลยครับ",
          ].join("\n")
        : [
            `📬 **Contact ${PROFILE.name}**`,
            `• Status: ${PROFILE.availability}`,
            `• Location: ${PROFILE.location}`,
            `• Email: ${PROFILE.email}`,
            "",
            "Use the quick buttons below to copy email, send a message, or visit profiles.",
          ].join("\n"),
      actions: [
        {
          type: "copy",
          label: thai ? "คัดลอกอีเมล" : "Copy Email",
          value: PROFILE.email,
        },
        {
          type: "link",
          label: thai ? "ส่งอีเมล" : "Send Email",
          href: `mailto:${PROFILE.email}?subject=Hello%20${encodeURIComponent(PROFILE.brand)}`,
        },
        {
          type: "link",
          label: "LinkedIn",
          href: PROFILE.linkedin,
        },
        {
          type: "link",
          label: "GitHub",
          href: PROFILE.github,
        },
        {
          type: "scroll",
          label: thai ? "ไปส่วน Contact" : "Go to Contact",
          targetId: "contact",
        },
      ],
      suggestions: [
        thai ? "ดูโปรเจกต์เด่น" : "Featured projects",
        thai ? "ประสบการณ์ทำงาน" : "Work experience",
      ],
    };
  }

  // 3. Specific Project
  const specificProject = matchSpecificProject(q);
  if (specificProject) {
    return buildProjectDetailReply(specificProject, thai);
  }

  // 4. Specific Public Demo (Daily Tasks / Alice Furniture)
  if (includesAny(q, ["daily", "task", "alice", "furniture", "ecommerce"])) {
    const demo = PUBLIC_DEMOS.find(
      (d) =>
        q.includes(d.title.toLowerCase()) ||
        (q.includes("daily") && d.id === "demo-daily-tasks") ||
        (q.includes("task") && d.id === "demo-daily-tasks") ||
        (q.includes("alice") && d.id === "demo-ecommerce") ||
        (q.includes("furniture") && d.id === "demo-ecommerce")
    );
    if (demo) {
      const actions: BotAction[] = [];
      if (demo.liveUrl) {
        actions.push({
          type: "link",
          label: thai ? "เปิด Live Demo" : "Open Live Demo",
          href: demo.liveUrl,
        });
      }
      actions.push({ type: "link", label: "GitHub", href: demo.githubUrl });
      return {
        text: `✨ **${demo.title}**\n${demo.description}\n🛠️ Stack: ${demo.stack.join(", ")}`,
        actions,
        suggestions: [
          thai ? "ดูโปรเจกต์เด่น" : "Featured projects",
          thai ? "ช่องทางติดต่อ" : "Contact",
        ],
      };
    }
  }

  // 5. General Projects / Case Studies / Demos
  if (
    includesAny(q, [
      "โปรเจกต์",
      "โปรเจค",
      "ผลงาน",
      "project",
      "demo",
      "ตัวอย่าง",
      "case study",
      "ทำอะไรมาบ้าง",
      "rag",
    ])
  ) {
    const projectLines = ALL_PROJECTS.map(
      (p, idx) => `${idx + 1}. **${p.title}** — ${p.subtitle}`
    ).join("\n");

    return {
      text: thai
        ? [
            `🚀 **โปรเจกต์หลักของ ${PROFILE.brand} (${ALL_PROJECTS.length} โปรเจกต์)**`,
            projectLines,
            "",
            "กดเลือกชื่อโปรเจกต์ด้านล่างเพื่อดูรายละเอียด สถาปัตยกรรม และลิงก์ Demo/GitHub ได้เลยครับ",
          ].join("\n")
        : [
            `🚀 **Core Projects by ${PROFILE.brand} (${ALL_PROJECTS.length} Case Studies)**`,
            projectLines,
            "",
            "Pick any project below to see its architecture, metrics, and links.",
          ].join("\n"),
      actions: [
        ...ALL_PROJECTS.slice(0, 4).map(
          (p): BotAction => ({
            type: "prompt",
            label: p.title,
            prompt: p.title,
          })
        ),
        {
          type: "prompt",
          label: ALL_PROJECTS[4].title,
          prompt: ALL_PROJECTS[4].title,
        },
        {
          type: "scroll",
          label: thai ? "เลื่อนไปดูส่วน Projects" : "Jump to Projects",
          targetId: "projects",
        },
      ],
      suggestions: [
        thai ? "ทักษะและ Tech Stack" : "Tech Stack",
        thai ? "ช่องทางติดต่อ" : "Contact",
      ],
    };
  }

  // 6. Experience / Work History
  if (
    includesAny(q, [
      "ประสบการณ์",
      "ทำงาน",
      "experience",
      "work",
      "company",
      "บริษัท",
      "softacular",
      "ฝึกงาน",
      "intern",
    ])
  ) {
    const expText = EXPERIENCES.map(
      (e) =>
        `• **${e.role}** @ ${e.company} (${e.period})\n  ${e.highlights[0]}`
    ).join("\n\n");

    return {
      text: thai
        ? `💼 **ประสบการณ์ทำงาน**\n${expText}`
        : `💼 **Work Experience**\n${expText}`,
      actions: [
        {
          type: "scroll",
          label: thai ? "ไปส่วน Experience" : "View Experience",
          targetId: "experience",
        },
        {
          type: "prompt",
          label: thai ? "ดูโปรเจกต์ที่ทำ" : "View Projects",
          prompt: thai ? "ดูโปรเจกต์เด่น" : "Show projects",
        },
      ],
      suggestions: [
        thai ? "ทักษะและ Tech Stack" : "Tech Stack",
        thai ? "ช่องทางติดต่อ" : "Contact",
      ],
    };
  }

  // 7. Education
  if (
    includesAny(q, [
      "การศึกษา",
      "เรียน",
      "มหาลัย",
      "มหาวิทยาลัย",
      "จบ",
      "education",
      "degree",
      "university",
      "mahasarakham",
      "มมส",
    ])
  ) {
    return {
      text: thai
        ? [
            `🎓 **การศึกษา**`,
            `• ${EDUCATION.degree}`,
            `• ${EDUCATION.institution} (${EDUCATION.period})`,
            `• ${EDUCATION.focus}`,
          ].join("\n")
        : [
            `🎓 **Education**`,
            `• ${EDUCATION.degree}`,
            `• ${EDUCATION.institution} (${EDUCATION.period})`,
            `• ${EDUCATION.focus}`,
          ].join("\n"),
      actions: [
        {
          type: "scroll",
          label: thai ? "ไปส่วน Education" : "View Education",
          targetId: "education",
        },
      ],
      suggestions: INITIAL_SUGGESTIONS,
    };
  }

  // 8. Skills / Tech Stack (including specific technology lookup)
  const techMatches = SKILL_GROUPS.flatMap((g) => g.skills).filter((skill) =>
    q.includes(skill.toLowerCase().split(" ")[0])
  );
  if (
    includesAny(q, [
      "สกิล",
      "ทักษะ",
      "skill",
      "stack",
      "tech",
      "ภาษา",
      "เครื่องมือ",
      "react",
      "next",
      "typescript",
      "node",
      "express",
      "python",
      "fastapi",
      "postgres",
      "docker",
      "jest",
      "pytest",
      "vitest",
      "ai",
      "llm",
    ]) ||
    techMatches.length > 0
  ) {
    const relatedProjects = ALL_PROJECTS.filter((p) =>
      p.tags.some((t) => q.includes(t.toLowerCase().split(" ")[0]))
    );

    if (relatedProjects.length > 0 && q.length < 40 && !includesAny(q, ["สกิล", "ทักษะ", "skill", "stack"])) {
      const list = relatedProjects
        .map((p) => `• **${p.title}** (${p.tags.slice(0, 4).join(", ")})`)
        .join("\n");
      return {
        text: thai
          ? `🛠️ มีประสบการณ์ใช้งานในโปรเจกต์เหล่านี้ครับ:\n${list}`
          : `🛠️ Used in these projects:\n${list}`,
        actions: relatedProjects.map(
          (p): BotAction => ({
            type: "prompt",
            label: p.title,
            prompt: p.title,
          })
        ),
        suggestions: [
          thai ? "ทักษะและ Tech Stack" : "All skills",
          thai ? "ช่องทางติดต่อ" : "Contact",
        ],
      };
    }

    const groupsSummary = SKILL_GROUPS.map(
      (g) => `• **${g.title}**: ${g.skills.slice(0, 5).join(", ")}`
    ).join("\n");

    return {
      text: thai
        ? [
            `🛠️ **Tech Stack หลัก**: ${PROFILE.coreStack.join(" · ")}`,
            "",
            groupsSummary,
          ].join("\n")
        : [
            `🛠️ **Core Stack**: ${PROFILE.coreStack.join(" · ")}`,
            "",
            groupsSummary,
          ].join("\n"),
      actions: [
        {
          type: "scroll",
          label: thai ? "ดูทักษะทั้งหมด" : "View All Skills",
          targetId: "skills",
        },
        {
          type: "prompt",
          label: thai ? "ดูโปรเจกต์เด่น" : "Featured Projects",
          prompt: thai ? "ดูโปรเจกต์เด่น" : "Show projects",
        },
      ],
      suggestions: [
        thai ? "ประสบการณ์ทำงาน" : "Experience",
        thai ? "ช่องทางติดต่อ" : "Contact",
      ],
    };
  }

  // 9. About / Bio / Stats
  if (
    includesAny(q, [
      "เกี่ยวกับ",
      "แนะนำตัว",
      "ใคร",
      "about",
      "who",
      "profile",
      "ประวัติ",
      "waritsara",
      "เมมี่",
      "memy",
      "สถิติ",
    ])
  ) {
    const statsText = ABOUT.stats
      .map((s) => `• **${s.value}** — ${s.label}`)
      .join("\n");

    return {
      text: thai
        ? [
            `👩‍💻 **${PROFILE.name}** (${PROFILE.role})`,
            PROFILE.tagline,
            "",
            statsText,
          ].join("\n")
        : [
            `👩‍💻 **${PROFILE.name}** (${PROFILE.role})`,
            PROFILE.tagline,
            "",
            statsText,
          ].join("\n"),
      actions: [
        {
          type: "scroll",
          label: thai ? "ไปส่วน About" : "View About",
          targetId: "about",
        },
        {
          type: "prompt",
          label: thai ? "ช่องทางติดต่อ" : "Contact",
          prompt: thai ? "ช่องทางติดต่อ" : "Contact",
        },
      ],
      suggestions: INITIAL_SUGGESTIONS,
    };
  }

  // 10. Friendly fallback
  return {
    text: thai
      ? "เรื่องนี้ผมยังไม่แน่ใจครับ 😅 แต่ผมช่วยตอบเรื่องโปรเจกต์ (เช่น Enterprise AI, AI Health Assistant, LINE OA SOS, Mini RAG), ทักษะ, ประสบการณ์ และช่องทางติดต่อได้ ลองกดหัวข้อด้านล่างดูนะครับ!"
      : "I'm not quite sure about that 😅 — I can help with projects (Enterprise AI, AI Health Assistant, LINE OA SOS, Mini RAG), skills, experience, and contact info. Try one of the topics below!",
    suggestions: INITIAL_SUGGESTIONS,
  };
}
