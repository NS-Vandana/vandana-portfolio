// All content comes from Vandana's CVs. Edit here — components render from this file.
export const links = {
  email: "vandanans301@gmail.com",
  linkedin: "https://www.linkedin.com/in/vandana-ns",
  github: "https://github.com/NS-Vandana",
  rag: "https://github.com/NS-Vandana/Enterprise-RAG-Chatbot",
  bi: "https://github.com/NS-Vandana/Agentic-Bi-Engine",
};
export const roles = ["AI & Automation Analyst", "AI/ML Data Analyst", "Power BI Developer", "Business Analyst", "AI Engineer"];
export const heroStats = [["Experience", "4+ yrs"], ["Data points", "250K+"], ["Model accuracy", "+40%"]];
export type Filter = "all" | "ai" | "bi" | "ba" | "auto";
export const work = [
  { tag: "Automation · n8n + Gemini Vision", title: "UAE Real Estate Lead Qualifier & Ejari Validator", r: ["auto", "ai", "ba"],
    body: "Webhook-triggered intake that sanitizes inquiries, masks phone numbers for privacy and classifies buyer intent with Gemini. A Gemini Vision branch extracts the Ejari contract number, annual rent, premises number and dates from attached documents. A 0–100 lead-scoring engine (HOT/WARM/COLD) uses budget thresholds, document verification and contact completeness, saves to Supabase (JSONB) and routes HOT leads to Slack.",
    stack: ["n8n", "Gemini (text + vision)", "Supabase", "Slack"],
    flow: ["Webhook intake", "Sanitize + mask phone", "Gemini intent", "Ejari extraction (Vision)", "Lead score 0–100", "Supabase + Slack (HOT)"], note: "" },
  { tag: "Automation · Compliance", title: "FTA VAT Tax Invoice Compliance Auditor", r: ["auto", "ai", "ba"],
    body: "Audit workflow that extracts supplier name, 15-digit TRN, line items, VAT and totals from PDFs and images. Coded checks cover TRN format, line-item and subtotal reconciliation, and 5% VAT recalculation within a 1-fils rounding tolerance. Every audit is logged to PostgreSQL with flags (math_valid, trn_valid) and discrepancies trigger Slack alerts to the finance team.",
    stack: ["n8n", "Gemini Vision", "PostgreSQL", "Slack"],
    flow: ["Invoice PDF / image", "Gemini Vision extract", "TRN + math + VAT checks", "PostgreSQL audit log", "Slack alert"], note: "" },
  { tag: "Automation · HR compliance", title: "MoHRE Visa & Labor Card Compliance Tracker", r: ["auto", "ba"],
    body: "Daily scheduled workflow that finds visa, Emirates ID, labor contract and insurance expiries within 90 days, classifies them into 90, 60, 30-day and expired tiers, sends batched Slack digests to HR, and updates notice flags to prevent duplicate alerts.",
    stack: ["n8n", "Supabase", "Slack", "Cron"],
    flow: ["Daily cron", "Expiries ≤ 90 days", "Urgency tiers", "Batched Slack digest", "Update notice flags"], note: "" },
  { tag: "AI/ML · Analytics app", title: "Agentic BI Engine", r: ["ai", "bi"],
    body: "LLM-powered analytics app for port SLA data built with DuckDB, FastAPI and Streamlit, returning structured JSON outputs.",
    stack: ["Python", "DuckDB", "FastAPI", "Streamlit", "Groq"], href: "https://github.com/NS-Vandana/Agentic-Bi-Engine" },
  { tag: "AI developer · Key project", title: "Enterprise RAG Chatbot", r: ["ai", "ba"],
    body: "Internal company chatbot using retrieval-augmented generation, with JWT role-based access restricting HR, finance, marketing and executive collections; Presidio PII and out-of-scope guardrails; RAGAS evaluation with a golden test set as a CI quality gate; LangSmith tracing and token-cost monitoring; Docker, Kubernetes manifests, Bicep and GitHub Actions.",
    stack: ["Python", "FastAPI", "LangChain", "Qdrant", "RAGAS", "Docker", "Azure"], href: links.rag,
    flow: ["User query", "JWT role check", "PII guardrail (Presidio)", "Qdrant · role-scoped collections", "LLM answer (LangChain)", "Output guardrail"],
    note: "Around it: RAGAS golden-set CI gate · LangSmith tracing · Docker · Azure Bicep · GitHub Actions" },
  { tag: "AI/ML · Amazon", title: "GenAI & RLHF Data Pipeline", r: ["ai", "ba"],
    body: "250,000+ training data points for RLHF and fine-tuning (+40% accuracy), Human-in-the-Loop workflows across 10 languages and 18 regions (−22% rework), 100+ monthly pipeline refreshes at 99.9% uptime, 100% compliance in secure red-data workflows.",
    flow: ["Multi-source data", "HITL curation · 10 languages · 18 regions", "250K+ RLHF / fine-tuning points", "GenAI accuracy +40%"],
    note: "Run at 99.9% uptime across 100+ monthly refreshes" },
  { tag: "Power BI · PwC Switzerland virtual programme", title: "Executive-style Power BI Dashboards", r: ["bi", "ba"],
    body: "Analysis and Power BI dashboards (with Advanced Excel) built as tasks in the programme, turning complex datasets into clear narratives for senior stakeholders." },
  { tag: "Business analysis · Amazon", title: "Launch Evaluation & Process Improvement", r: ["ba"],
    body: "30+ metric evaluations and root-cause analyses (95% defect traceability), 50+ pre-launch tests (−35% post-release defects), and SOP redesign with Change Management (−30% analyst onboarding time)." },
  { tag: "Data science · AWS · Big Data", title: "Recipe Recommender System", r: ["ai"],
    body: "Built a recommender from the ground up: explored the data, engineered features and used AWS, Big Data technologies, Hadoop and Spark to construct the recommendation solution.",
    stack: ["AWS", "Hadoop", "Spark"], href: "https://github.com/NS-Vandana/Recipe-Recommender-System-Development" },
  { tag: "Data analysis · SQL", title: "RSVP Movies Data Analysis", r: ["ba", "bi"],
    body: "Assessed the provided data and generated actionable recommendations for RSVP Movies from insights derived with SQL.",
    stack: ["SQL"], href: "https://github.com/NS-Vandana/RSVP-Movies-Data-Analysis" },
  { tag: "Capstone project · Retail analytics", title: "Marketing & Retail Analytics", r: ["ba", "bi"],
    body: "Identified the top products contributing to revenue and used market basket analysis to understand the purchase behaviour of individual customers.",
    stack: ["Market basket analysis"], href: "https://github.com/NS-Vandana/Marketing-and-Retail-Analytics" },
] as const;
export const toolkit = [
  ["AI / GenAI", "RAG · RLHF · LLM evaluation · Prompt engineering · HITL · NLP · Fine-tuning · A/B testing", ["ai"]],
  ["BI & Data", "Power BI · Tableau · Advanced Excel · SQL (MySQL) · Python · R · ETL · Data modelling", ["bi"]],
  ["Agent & Cloud", "n8n · Gemini API & Vision · Supabase · PostgreSQL · Claude · Cursor · Antigravity · LangChain · FastAPI · Docker · Azure · AWS", ["ai", "auto"]],
  ["Practice", "Agile · Requirements analysis · Stakeholder management · Root-cause analysis · Lean Six Sigma · HIPAA", ["ba"]],
] as const;
export const impact = [
  [250000, "+", "data points for RLHF & fine-tuning"], [40, "%", "GenAI accuracy gain, 5+ verticals"],
  [99.9, "%", "pipeline uptime, 100+ refreshes/month"], [95, "%", "defect traceability, 30+ evaluations"],
  [35, "%", "fewer post-release defects"], [22, "%", "less rework, 10 languages / 18 regions"],
] as const;
export const experience = [
  ["2026 – Present", "AI Engineering & Upskilling — Independent", "Built the Enterprise RAG Chatbot and UAE-focused n8n automations (lead qualification, VAT invoice audit, visa compliance tracking); Prompt Engineering for AI Systems (Dubai Future Foundation), Agile Project Management (HP LIFE)."],
  ["Apr 2024 – Dec 2025", "AI/ML Data Analyst, GenAI & RLHF — Amazon, Bengaluru", ""],
  ["Dec 2023 – Feb 2024", "Virtual job-simulation programme, Data Analytics — PwC Switzerland", "Power BI dashboard and analysis tasks completed as part of the programme."],
  ["Jul – Aug 2023", "Virtual job-simulation programme, Data & Consulting — BCG X", "Python-based data analysis tasks completed as part of the programme."],
  ["May 2019 – Oct 2021", "Senior Analyst, Healthcare Data & Claims — HGS", "98% accuracy under HIPAA; +20% processing efficiency; 95% payment follow-up success."],
  ["Education", "Executive PG in Data Science — IIIT Bangalore (2022–23)", "B.Com, Accounting & Finance — Bangalore University (2013–17)"],
] as const;
export const certs = ["Prompt Engineering — Dubai Future Foundation", "Google AI Professional", "Google AI Fundamentals", "Power BI — Microsoft", "AWS Cloud Practitioner Essentials", "Agile PM — HP LIFE", "Lean Six Sigma AI Yellow Belt"];
export const cvs = [
  ["AI Engineer", "Vandana_NS_AI_Engineer_CV_2026.pdf"],["AI & Automation", "Vandana_NS_AI_Automation_Data_CV.pdf"], ["AI/ML Data Analyst", "Vandana_NS_AI_ML_Data_Analyst_CV.pdf"], ["Power BI Specialist", "Vandana_NS_Power_BI_Specialist_CV.pdf"],
  ["Business Analyst", "Vandana_NS_Business_Analyst_Technology_CV.pdf"]] as const;
export const scenes = ["hero", "about", "experience", "work", "toolkit", "achievements", "contact", "exit"] as const;
export type Scene = (typeof scenes)[number];
export const roleCv: Record<Filter, string> = { all: "", auto: "Vandana_NS_AI_Automation_Data_CV.pdf", ai: "Vandana_NS_AI_Engineer_CV_2026.pdf", bi: "Vandana_NS_Power_BI_Specialist_CV.pdf", ba: "Vandana_NS_Business_Analyst_Technology_CV.pdf" };
export const roleLabels: [Filter, string][] = [["all", "All"], ["ai", "AI"], ["auto", "Automation"], ["bi", "Power BI"], ["ba", "Business analyst"]];

/** Scenes whose looping video is switched on. Empty = calm stills (the hero walk-in video is separate).
 *  Add "contact" and/or "exit" here once you have regenerated those clips with Audio OFF and a closed mouth. */
export const loopScenes: readonly string[] = ["hero", "exit", "work", "achievements"];

export const coreExpertise = ["GenAI & RLHF", "n8n Automation", "LLM Evaluation", "Power BI & SQL", "Python & RAG"];
/** Dashboard screenshots (public/assets/shots). Edit titles/notes freely; the Ping images have client, user and email details pixelated. */
export const shots = [
  { src: "assets/shots/ping-dashboard.jpg", tag: "Compliance workflow dashboard", title: "Execution Control Dashboard", desc: "Overdue statutory and internal tasks, ageing buckets, approval queue and top overdue tasks in one view.", note: "Client and user details blurred." },
  { src: "assets/shots/ping-workload.jpg", tag: "Compliance workflow dashboard", title: "Department × Employee workload", desc: "Open tasks per department and team member, with totals.", note: "Client and user details blurred." },
  { src: "assets/shots/ping-access.jpg", tag: "Compliance workflow dashboard", title: "Role & access control", desc: "User management, live sessions and permissions.", note: "Client and user details blurred." },
  { src: "assets/shots/credshield.jpg", tag: "AI risk monitoring", title: "CredShield AI — Real-time risk monitor", desc: "Ingestion stream, feature store, AI decision agent and risk-score distribution.", note: "" },
  { src: "assets/shots/sales-1.jpg", tag: "Sales analytics", title: "Sales Overview dashboard", desc: "KPI cards, revenue trend and payment-method split.", note: "" },
  { src: "assets/shots/sales-2.jpg", tag: "Sales analytics", title: "Sales — products & transactions", desc: "Top-selling products, revenue by payment method and recent transactions.", note: "" },
] as const;

/** GitHub sync. Repos you tag with the `topic` on GitHub (repo page → About ⚙ → Topics) appear automatically in Projects.
 *  `curated` repos already have a full case-study card, so they are skipped here; `hide` removes any repo by name. */
export const github = {
  user: "NS-Vandana",
  topic: "portfolio",
  curated: ["Enterprise-RAG-Chatbot", "Agentic-Bi-Engine"],
  hide: ["N-S-Vandana"],
  max: 6,
};

/** The presenting clip normally skips its arms-crossed → palm-up transition (the in-between frames look awkward) and just loops the held pose.
 *  Set to true to play the transition once before the loop. */
export const presentIntro = false;
