import { certs, experience, impact, links, toolkit, work } from "./data";

const chunks: string[] = [
  "Vandana N.S is an AI/ML Data Analyst, Power BI Developer, Business Analyst and AI Engineer with 4+ years across analytics, ML and GenAI, based in Bengaluru and ready to relocate immediately to Dubai or Abu Dhabi, UAE.",
  ...experience.map(([d, t, x]) => `${d}: ${t}. ${x}`),
  ...work.map((w) => `${w.title} (${w.tag}): ${w.body}`),
  "GitHub & LinkedIn Showcase — Deterministic AI Guardrails (github.com/NS-Vandana): BoundaryCheck (deterministic Python AST architectural boundary auditor for AI coding agents), sentinel-agents (local-first cross-editor runtime and skill compiler for Claude Code & VS Code), plus CI/CD static gates and runtime safety engines (ambiguity-gate, drip-guard, undo-graph).",
  "GitHub & LinkedIn Showcase — UAE & BI Analytics: Dubai Property Dashboard (Power BI rental yield analysis & GradientBoosting price prediction model), Customer Churn & RFM Analytics, Agentic BI Engine (DuckDB + FastAPI + Streamlit), and n8n UAE compliance workflows (Ejari lead qualifier, FTA VAT invoice auditor, MoHRE visa tracker).",
  ...toolkit.map(([k, v]) => `${k} skills: ${v}`),
  ...impact.map(([n, s, l]) => `${n.toLocaleString("en-US")}${s} ${l}`),
  `Certifications: ${certs.join("; ")}.`,
  `Contact (Email, LinkedIn & GitHub): email ${links.email}; LinkedIn ${links.linkedin}; GitHub ${links.github}.`,
];

const SYSTEM_PROMPT = `You are Ask Vandana AI, the official portfolio assistant for Vandana N.S.
Answer recruiters and visitors concisely, warmly, and accurately using ONLY the verified facts below. Never invent metrics, employers, or dates. If asked something outside her profile, politely redirect to her verified work or contact email (${links.email}).

VERIFIED PROFILE FACTS:
${chunks.join("\n")}`;

const stop = new Set("the a an and or of to in on for with is are was what which who how do does did can about her his vandana tell me you your".split(" "));
const words = (s: string) => s.toLowerCase().match(/[a-z0-9+#.-]{2,}/g)?.filter((w) => !stop.has(w)) ?? [];

export function answerLocally(q: string): string {
  const low = (q || "").toLowerCase().trim();

  // 1. Contact, Availability, Relocation & Hiring
  if (
    /(contact|email|mail|phone|reach|linkedin|github|hire|hiring|availab|relocat|notice|visa|dubai|abu dhabi|uae|salary|compensation)/.test(low) &&
    !/(real estate|ejari|vat|fta|mohre|property|churn|dashboard|n8n|workflow)/.test(low)
  ) {
    return [
      "Vandana N.S is based in Bengaluru and available to relocate immediately to Dubai or Abu Dhabi, UAE for full-time AI/ML Data Analyst, Power BI Developer, Business Analyst, or AI Engineer roles.",
      `• Email: ${links.email}`,
      `• LinkedIn: ${links.linkedin}`,
      `• GitHub: ${links.github}`,
    ].join("\n");
  }

  // 2. Amazon & Work Experience
  if (/(amazon|experience|work history|background|career|pwc|bcg|hgs|rlhf|years)/.test(low)) {
    return [
      "Vandana brings 4+ years of production analytics, GenAI, and BI experience:",
      "• Amazon (2024–2025) — AI/ML Data Analyst (GenAI & RLHF): Engineered 250,000+ RLHF and fine-tuning data points across 18 global regions and 10 languages, lifting GenAI model accuracy by 40% and cutting post-release defects by 35%.",
      "• PwC Switzerland & BCG X — Client Advisory & Consulting Data Analytics: Built executive Power BI suites, churn models, and automated reporting pipelines.",
      "• HGS — Senior Healthcare Data & Claims Analyst: Achieved 98% claims processing accuracy under strict HIPAA compliance.",
    ].join("\n");
  }

  // 3. Deterministic AI Guardrails & Open-Source GitHub Tools
  if (/(guardrail|boundary|sentinel|ast|z3|safety|open.?source|repo|ambiguity|drip|undo|sql.?shield)/.test(low)) {
    return [
      "Vandana builds zero-dependency, local-first deterministic AI guardrails (github.com/NS-Vandana):",
      "• BoundaryCheck (agent-boundary-gate): Python AST architectural boundary gate enforcing module rules before AI coding agents commit changes.",
      "• sentinel-agents: Local-first cross-editor runtime and skill compiler for Claude Code & VS Code.",
      "• 9-Tool Governance Suite: Includes sql-shield, n8n-audit-lint, ambiguity-gate, drip-guard, and undo-graph.",
    ].join("\n");
  }

  // 4. Power BI, SQL, Python & BI Analytics
  if (/(power ?bi|sql|dashboard|dax|python|analytics|duckdb|tableau|excel|churn|rfm|property)/.test(low)) {
    return [
      "Vandana specializes in end-to-end BI engineering and predictive analytics:",
      "• Core BI & Data Stack: Power BI (DAX, Power Query, frosted glassmorphism executive dashboards), SQL (MySQL, PostgreSQL, DuckDB), Python (Pandas, Scikit-learn, FastAPI, Streamlit), and Advanced Excel.",
      "• Featured BI Systems: Dubai Property Dashboard (rental yield + GradientBoosting price predictor), Customer Churn & RFM Analytics, and Agentic BI Engine (natural-language to SQL via DuckDB + Groq).",
    ].join("\n");
  }

  // 5. n8n & UAE Automation Workflows
  if (/(n8n|automation|workflow|ejari|vat|fta|visa|mohre|rag|chatbot)/.test(low)) {
    return [
      "Vandana architects production n8n + LLM automations tailored for UAE operations:",
      "• UAE Real Estate Lead Qualifier & Ejari Validator: Bilingual intake + Gemini Vision document extraction + 0–100 lead scoring.",
      "• FTA 5% VAT Invoice Auditor & MoHRE Visa-Compliance Tracker: Automated tax validation and expiry alerting.",
      "• Enterprise RAG Assistant: Grounded document Q&A with deterministic guardrails and zero data leakage.",
    ].join("\n");
  }

  // 6. Certifications & Education
  if (/(cert|education|degree|iiitb|google|dubai future|prompt|agile|six sigma|aws)/.test(low)) {
    return [
      "Education & Verified Certifications:",
      "• Executive Post Graduate Programme in Data Science (EPGDS) — IIIT Bangalore",
      "• B.Com in Accounting & Finance — Bangalore University",
      `• Certifications: ${certs.join(" • ")}`,
    ].join("\n");
  }

  // 7. General Keyword Fallback
  const qw = new Set(words(low));
  const scored = chunks
    .map((c) => ({ c, s: words(c).filter((w) => qw.has(w)).length }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 2);

  return scored.length
    ? scored.map((x) => x.c).join("\n\n")
    : [
        "Ask me anything about Vandana N.S — for example:",
        "• Amazon GenAI & RLHF impact (40% accuracy lift across 250k+ data points)",
        "• Deterministic AI guardrails (BoundaryCheck & 9-tool governance suite)",
        "• Power BI, SQL & UAE n8n automations (Ejari, FTA VAT, Dubai Property)",
        `• Direct contact & Dubai/Abu Dhabi availability (${links.email})`,
      ].join("\n");
}

export async function ask(
  input: string | { role: "user" | "assistant"; content: string }[],
  onStatus?: (s: string) => void
): Promise<string> {
  const history = typeof input === "string" ? [{ role: "user" as const, content: input }] : input;
  const q = history[history.length - 1]?.content ?? "";
  onStatus?.("Thinking...");

  const apiKey = ((import.meta as unknown as { env?: Record<string, string> }).env?.VITE_GEMINI_API_KEY)?.trim();
  if (apiKey) {
    try {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), 7000);
      const contents = history.slice(-6).map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      }));
      const r = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents,
            generationConfig: { temperature: 0.3, maxOutputTokens: 320 },
          }),
          signal: ctl.signal,
        }
      );
      clearTimeout(t);
      if (r.ok) {
        const j = await r.json();
        const text = j?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) return text;
      }
    } catch {
      /* fall through cleanly to verified local CV/GitHub knowledge base */
    }
  }

  return answerLocally(q);
}
