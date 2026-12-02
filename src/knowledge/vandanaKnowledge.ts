import { certs, experience, impact, links, toolkit, work } from "../data";

export interface KnowledgeChunk {
  id: string;
  category:
    | "guardrails"
    | "guardrails-how"
    | "projects"
    | "github-repos"
    | "experience"
    | "bi"
    | "n8n"
    | "skills"
    | "recruiter-faq"
    | "availability"
    | "contact";
  title: string;
  tags: string[];
  priority: number;
  fact: string;
  humanResponse: string;
  followUp?: string;
}

export const VANDANA_KNOWLEDGE: KnowledgeChunk[] = [
  {
    id: "guardrails-suite",
    category: "guardrails",
    title: "Deterministic AI Agent Guardrails & Runtime Safety Suite (9 Tools)",
    tags: [
      "guardrail", "guardrails", "boundarycheck", "boundary", "gate", "ast",
      "sentinel", "sentinel-agents", "z3", "safety", "open-source", "opensource",
      "ambiguity", "drip", "undo", "sql-shield", "n8n-audit-lint", "prompt-diff-eval",
      "agent-cost-breaker", "chrono-state", "governance", "deterministic", "zero-dependency"
    ],
    priority: 1.7,
    fact: `Deterministic AI Agent Guardrails & Runtime Safety Suite (9 open-source tools at ${links.github}): 5 CI/CD static gates (agent-boundary-gate for Python AST import contracts, sql-shield for read-only SQL verification, n8n-audit-lint for workflow secret/PII linting, prompt-diff-eval for deterministic prompt regression diffs, agent-cost-breaker for token/loop circuit breaking) plus 4 runtime safety engines (ambiguity-gate using Z3 constraint solving, drip-guard multi-turn PII linkage vault, undo-graph causal DAG rollback, and chrono-state bitemporal memory quarantine), alongside sentinel-agents.`,
    humanResponse: `Vandana built a 9-tool deterministic AI Guardrails & Runtime Safety Suite on GitHub (${links.github}) so AI coding agents can't break architecture, leak PII, or loop uncontrollably:\n\n• 5 CI/CD Static Gates: agent-boundary-gate (Python AST import contracts), sql-shield (read-only SQL verification), n8n-audit-lint (workflow secret/PII linting), prompt-diff-eval (prompt regression diffs), and agent-cost-breaker (token/loop circuit breaking).\n• 4 Runtime Safety Engines: ambiguity-gate (Z3 constraint solving), drip-guard (multi-turn PII linkage vault), undo-graph (causal DAG rollback), and chrono-state (bitemporal memory quarantine).`,
    followUp: "Want to know how the Python AST and Z3 runtime checks work under the hood, or see her full GitHub repo list?"
  },
  {
    id: "guardrails-how-it-works",
    category: "guardrails-how",
    title: "How BoundaryCheck AST, SQL-Shield & Z3 Runtime Guardrails Work",
    tags: [
      "under", "hood", "mechanism", "architecture", "ast", "parse", "parser",
      "contracts", "json", "z3", "sql-shield", "read-only", "select", "mutation",
      "explain", "rule", "rules", "enforce", "enforcement", "bitemporal", "dag"
    ],
    priority: 1.65,
    fact: `How the 9 guardrails work locally with zero data leakage: 1) agent-boundary-gate (BoundaryCheck) parses Python files via the built-in ast module against contracts.json to catch unauthorized static and dynamic imports in CI. 2) sql-shield verifies LLM-generated SQL is strictly read-only SELECT before touching databases. 3) ambiguity-gate uses Z3 constraint solving to catch underspecified prompts before execution, while drip-guard, undo-graph (causal DAG rollback), and chrono-state (bitemporal memory quarantine) protect multi-turn agent state.`,
    humanResponse: `Every guardrail runs locally and deterministically—zero source code or data is ever sent to external APIs:\n\n1. Static CI Gates: agent-boundary-gate parses Python files via AST against contracts.json to block unauthorized imports; sql-shield enforces strict read-only SQL; n8n-audit-lint scans workflows for leaked secrets/PII.\n2. Runtime Safety Engines: ambiguity-gate uses Z3 constraint solving to halt ambiguous actions before execution, drip-guard prevents multi-turn PII leakage, undo-graph enables causal DAG rollback, and chrono-state quarantines unverified agent memory.`,
    followUp: "Would you like to explore her Enterprise RAG Chatbot or UAE n8n compliance workflows next?"
  },
  {
    id: "github-repo-directory",
    category: "github-repos",
    title: "Complete GitHub Repository Directory (github.com/NS-Vandana)",
    tags: [
      "github", "repo", "repos", "repository", "repositories", "code", "source",
      "open", "library", "libraries", "commit", "commits"
    ],
    priority: 1.35,
    fact: `GitHub (${links.github}) repositories by Vandana N.S: agent-boundary-gate, sql-shield, n8n-audit-lint, prompt-diff-eval, agent-cost-breaker, ambiguity-gate, drip-guard, undo-graph, chrono-state, sentinel-agents, Enterprise-RAG-Chatbot (Python, FastAPI, LangChain, Qdrant, RAGAS, Docker, Azure), Agentic-Bi-Engine (Python, DuckDB, FastAPI, Streamlit, Groq), dubai-property-dashboard, and customer-churn-rfm-analytics.`,
    humanResponse: `On her GitHub (${links.github}), you can inspect her open-source repositories across three areas:\n\n• 9-Tool AI Guardrails Suite: agent-boundary-gate, sql-shield, n8n-audit-lint, prompt-diff-eval, agent-cost-breaker, ambiguity-gate, drip-guard, undo-graph, and chrono-state.\n• Enterprise RAG & Agentic BI: Enterprise-RAG-Chatbot (FastAPI, LangChain, Qdrant, RAGAS, Presidio PII guardrails) and Agentic-Bi-Engine (DuckDB, FastAPI, Streamlit, Groq).\n• Predictive Analytics: dubai-property-dashboard and customer-churn-rfm-analytics.`,
    followUp: "Which repository would you like a deeper walkthrough on?"
  },
  {
    id: "bi-analytics",
    category: "bi",
    title: "Power BI, SQL, Python & Predictive Analytics",
    tags: [
      "powerbi", "power-bi", "sql", "dashboard", "dax", "python", "analytics",
      "duckdb", "tableau", "excel", "churn", "rfm", "property", "dubai", "real-estate",
      "gradientboosting", "agentic", "bi"
    ],
    priority: 1.4,
    fact: `BI & Predictive Analytics: Power BI (DAX, Power Query, executive dashboards), Tableau, Advanced Excel, SQL (PostgreSQL, MySQL, DuckDB), Python (Pandas, Scikit-learn, FastAPI, Streamlit), and R. Featured builds: Dubai Property Dashboard (rental yield + GradientBoosting price predictor), Customer Churn & RFM Analytics, and Agentic BI Engine (LLM-powered SQL analytics for port SLA data via DuckDB + Groq).`,
    humanResponse: `Vandana specializes in end-to-end BI engineering and predictive modeling—combining Power BI (DAX, Power Query, glassmorphic executive dashboards), SQL (DuckDB, PostgreSQL, MySQL), and Python (Pandas, Scikit-learn, FastAPI, Streamlit).\n\nHer standout builds include the Dubai Property Dashboard (rental yield analysis + GradientBoosting price prediction), Customer Churn & RFM Analytics, and Agentic BI Engine (natural-language port SLA analytics over DuckDB).`,
    followUp: "Would you like details on the Dubai Property Dashboard or the Agentic BI Engine?"
  },
  {
    id: "n8n-uae-automation",
    category: "n8n",
    title: "n8n, Enterprise RAG & UAE Compliance Workflows",
    tags: [
      "n8n", "automation", "workflow", "workflows", "ejari", "vat", "fta",
      "visa", "mohre", "rag", "chatbot", "agent", "agents", "orchestrator", "ocr", "langchain", "qdrant", "ragas"
    ],
    priority: 1.4,
    fact: `n8n, RAG & UAE Compliance Automations: 1) UAE Real Estate Lead Qualifier & Ejari Validator (n8n, Gemini Vision, Supabase, Slack: webhook intake, phone masking, Ejari extraction, 0–100 HOT/WARM/COLD lead scoring). 2) FTA VAT Tax Invoice Compliance Auditor (extracts TRN/VAT, checks TRN format, subtotals & 5% VAT, PostgreSQL audit log + Slack alerts). 3) MoHRE Employee Visa & Labor Card Compliance Tracker (daily 90/60/30-day expiry digests). 4) Enterprise RAG Chatbot (FastAPI, LangChain, Qdrant, RAGAS quality gate, Presidio PII guardrails, Docker, Azure).`,
    humanResponse: `She architects production n8n and RAG workflows built specifically for UAE compliance and operations:\n\n• UAE Real Estate Lead Qualifier & Ejari Validator: Bilingual webhook intake, phone masking, Gemini Vision Ejari extraction, and 0–100 HOT/WARM/COLD lead scoring.\n• FTA 5% VAT Invoice Auditor & MoHRE Visa Tracker: Automated TRN/VAT math checks with PostgreSQL audit logs, plus 90/60/30-day visa expiry digests to Slack.\n• Enterprise RAG Chatbot: FastAPI, LangChain, Qdrant, RAGAS quality gates, and Presidio PII guardrails.`,
    followUp: "Happy to walk through the architecture of any of these workflows if you'd like!"
  },
  {
    id: "work-experience",
    category: "experience",
    title: "Work Experience (Amazon, HGS & Virtual Consulting Simulations)",
    tags: [
      "amazon", "experience", "history", "background", "career",
      "pwc", "bcg", "hgs", "rlhf", "genai", "years", "analyst", "resume", "cv", "leave", "left", "simulation"
    ],
    priority: 1.35,
    fact: `Work Experience & Simulations: Amazon (Apr 2024–Dec 2025) — AI/ML Data Analyst (GenAI & RLHF): 250,000+ data points for RLHF/fine-tuning, +40% GenAI accuracy across 5+ verticals; 30+ metric evaluations (95% defect traceability); HITL workflows in 10 languages / 18 regions (-22% rework); 50+ pre-launch tests (-35% post-release defects); 100+ monthly pipeline refreshes at 99.9% uptime; SOP redesign cut analyst onboarding 30%. HGS (May 2019–Oct 2021) — Senior Analyst, healthcare claims: 98% accuracy under HIPAA, +20% processing efficiency. PwC Switzerland (Dec 2023–Feb 2024) and BCG X (Jul–Aug 2023) were virtual job-simulation programmes (Power BI dashboard tasks and Python data analysis tasks respectively).`,
    humanResponse: `Vandana brings 4+ years of production experience across GenAI evaluation, healthcare analytics, and consulting simulations:\n\n• Amazon (Apr 2024 – Dec 2025) — AI/ML Data Analyst (GenAI & RLHF): Engineered 250,000+ RLHF data points across 10 languages and 18 regions, lifting GenAI accuracy by 40%, cutting post-release defects by 35%, and maintaining 99.9% uptime across 100+ monthly pipeline refreshes.\n• HGS (May 2019 – Oct 2021) — Senior Analyst (Healthcare Claims): Delivered 98% claims processing accuracy under HIPAA compliance with +20% efficiency.\n• PwC Switzerland & BCG X (2023–2024): Completed virtual job-simulation programmes in Power BI executive dashboards and Python churn/utility modeling.`,
    followUp: "Want to hear more about her RLHF evaluation pipelines at Amazon or her Power BI work?"
  },
  {
    id: "recruiter-faq-story-and-roles",
    category: "recruiter-faq",
    title: "Recruiter FAQ: Career Story, Role Fit, CVs & LinkedIn",
    tags: [
      "recruiter", "why", "transition", "fit", "strength", "strengths", "summary",
      "introduce", "introduction", "about", "who", "linkedin", "cv", "resume",
      "download", "tailored", "role", "roles", "internship", "contract", "full-time", "fulltime"
    ],
    priority: 1.25,
    fact: `Recruiter Overview: Vandana combines a B.Com in Accounting & Finance with an Executive PG in Data Science (IIIT Bangalore) and hands-on Amazon GenAI/RLHF engineering—giving her rare fluency in both business KPIs/finance and production AI/BI systems. Visitors can download role-tailored CVs (AI/ML Data Analyst, AI Engineer, Power BI Developer, Business Analyst) directly on this portfolio and connect on LinkedIn (${links.linkedin}).`,
    humanResponse: `What makes Vandana stand out to hiring teams is her blend of business/finance acumen (B.Com in Accounting & Finance) and hands-on AI/data engineering (IIIT Bangalore Data Science PG + Amazon GenAI/RLHF).\n\n• Role Fit: She targets AI/ML Data Analyst, AI Engineer / Automation, Power BI Developer, and Business Analyst roles—and you can switch or download role-tailored CVs right from the Resume section on this page.\n• LinkedIn: Connect with her and read her posts on AI governance and automation at ${links.linkedin}.`,
    followUp: "Would you like details on her UAE relocation timeline or specific technical skills?"
  },
  {
    id: "featured-portfolio-work",
    category: "projects",
    title: "Portfolio Case Studies & Impact Metrics",
    tags: ["case", "study", "studies", "portfolio", "impact", "metrics", "build", "builds"],
    priority: 1.1,
    fact: [
      ...work.map((w) => `${w.title} (${w.tag}): ${w.body}`),
      ...impact.map(([n, s, l]) => `${n.toLocaleString("en-US")}${s} ${l}`)
    ].join(" | "),
    humanResponse: `Across her portfolio, Vandana focuses on measurable production outcomes—from 250,000+ RLHF data points, +40% GenAI accuracy, and 99.9% pipeline uptime at Amazon to her 9-tool Python AST/Z3 AI guardrails suite and UAE-ready Power BI & n8n systems.\n\nYou can explore her featured case studies in the Projects section on this page, or ask me about any specific build!`,
  },
  {
    id: "skills-education-certs",
    category: "skills",
    title: "Education, Certifications & Technical Toolkit",
    tags: [
      "cert", "certs", "certification", "certifications", "education", "degree",
      "iiitb", "google", "dubai", "future", "prompt", "agile", "six", "sigma",
      "aws", "skill", "skills", "stack", "toolkit", "tech", "language", "languages"
    ],
    priority: 1.15,
    fact: `Education: Executive Post Graduate Programme in Data Science (EPGDS) from IIIT Bangalore (2022–2023); B.Com in Accounting & Finance from Bangalore University. Languages: English, Hindi, Telugu. Certifications: ${certs.join("; ")}. Toolkit: ${toolkit.map(([k, v]) => `${k}: ${v}`).join("; ")}.`,
    humanResponse: `Vandana holds an Executive Post Graduate Programme in Data Science (EPGDS) from IIIT Bangalore and a B.Com in Accounting & Finance from Bangalore University, and speaks English, Hindi, and Telugu.\n\nHer verified credentials include ${certs.slice(0, 4).join(", ")} (plus Lean Six Sigma AI Yellow Belt & Agile PM), backing a stack of Python, SQL, Power BI, Tableau, n8n, DuckDB, Qdrant, and deterministic AI governance.`,
  },
  {
    id: "availability-uae",
    category: "availability",
    title: "UAE Relocation, Visa Status, Notice Period & Compensation",
    tags: [
      "hire", "hiring", "available", "availability", "relocate", "relocating",
      "relocation", "notice", "period", "visa", "sponsorship", "dubai", "abu", "dhabi",
      "uae", "salary", "compensation", "aed", "package", "location", "where", "based"
    ],
    priority: 1.3,
    fact: `Availability & Relocation: Vandana N.S is based in Bengaluru, India with zero notice period—ready to relocate immediately to Dubai or Abu Dhabi, UAE (requires standard UAE employment visa sponsorship, or can start remotely immediately while visa processing completes). Compensation is flexible and aligned with UAE market standards based on role scope. Email: ${links.email}.`,
    humanResponse: `Vandana is currently based in Bengaluru with zero notice period—she can start remotely right away and relocate immediately to Dubai or Abu Dhabi, UAE (she requires standard UAE employment visa sponsorship).\n\nShe is flexible on compensation in line with UAE market benchmarks for the role's scope. To schedule an interview or request a tailored CV, email her directly at ${links.email}.`,
  },
  {
    id: "contact-links",
    category: "contact",
    title: "Direct Contact, Email, GitHub & LinkedIn",
    tags: [
      "contact", "email", "mail", "phone", "reach", "connect", "message", "social"
    ],
    priority: 0.75,
    fact: `Email: ${links.email} | LinkedIn: ${links.linkedin} | GitHub: ${links.github}`,
    humanResponse: `You can connect with Vandana directly through any of these channels:\n\n• Email: ${links.email}\n• LinkedIn: ${links.linkedin}\n• GitHub: ${links.github}`,
  }
];