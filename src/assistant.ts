import { links } from "./data";
import { VANDANA_KNOWLEDGE, KnowledgeChunk } from "./knowledge/vandanaKnowledge";

type ChatMsg = { role: "user" | "assistant"; content: string };

const STOP_WORDS = new Set(
  "the a an and or of to in on for with is are was were what which who how do does did can could would should about her his vandana tell me you your please project projects work works working these those this that it they them explain more details share give".split(" ")
);

function cleanFormatting(text: string): string {
  return text.replace(/\*\*(.*?)\*\*/g, "$1").trim();
}

function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9+#.-]{2,}/g) ?? [])
    .filter((w) => !STOP_WORDS.has(w))
    .map((w) => (w.endsWith("s") && w.length > 3 ? w.slice(0, -1) : w));
}

function retrieveChunks(query: string, contextHint = "", topK = 5): KnowledgeChunk[] {
  const qTokens = tokenize(query);
  const hintTokens = tokenize(contextHint);
  const effectiveTokens = qTokens.length > 0 ? [...qTokens, ...hintTokens.slice(0, 4)] : hintTokens;

  if (effectiveTokens.length === 0) {
    return [VANDANA_KNOWLEDGE[6], VANDANA_KNOWLEDGE[0], VANDANA_KNOWLEDGE[5]];
  }

  const lowCombined = `${query} ${contextHint}`.toLowerCase();
  const isAskingHow = /\b(how|mechanism|under the hood|architecture|works|explain)\b/i.test(query);

  const scored = VANDANA_KNOWLEDGE.map((chunk) => {
    const tagSet = new Set(chunk.tags.flatMap((t) => tokenize(t)));
    const titleSet = new Set(tokenize(chunk.title));
    const factSet = new Set(tokenize(chunk.fact));

    let rawScore = 0;
    for (const tok of qTokens) {
      if (tagSet.has(tok)) rawScore += 4.5;
      if (titleSet.has(tok)) rawScore += 3.0;
      if (factSet.has(tok)) rawScore += 1.0;
    }

    const hintWeight = qTokens.length === 0 ? 1.0 : 0.4;
    for (const tok of hintTokens) {
      if (tagSet.has(tok)) rawScore += 4.0 * hintWeight;
      if (titleSet.has(tok)) rawScore += 2.5 * hintWeight;
    }

    for (const tag of chunk.tags) {
      if (tag.length > 4 && lowCombined.includes(tag)) {
        rawScore += 3.5;
      }
    }

    if (isAskingHow && chunk.id === "guardrails-how-it-works" && rawScore > 0) {
      rawScore += 6.0;
    }

    return { chunk, score: rawScore * chunk.priority };
  });

  return scored
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((item) => item.chunk);
}

export function answerLocally(input: string | ChatMsg[]): string {
  const history = typeof input === "string" ? [{ role: "user" as const, content: input }] : input;
  const clean = (history[history.length - 1]?.content ?? "").trim();
  const priorContext = history
    .slice(-3, -1)
    .map((m) => m.content)
    .join(" ");

  const matches = retrieveChunks(clean, priorContext, 2);

  if (matches.length === 0) {
    return cleanFormatting(
      [
        "I'd love to help! You can ask me anything about Vandana's resume, GitHub, LinkedIn, or UAE availability — for example:",
        "• Deterministic AI Guardrails: BoundaryCheck, sentinel-agents & her 9-tool governance suite",
        "• Amazon GenAI & RLHF: 40% accuracy lift across 250,000+ evaluation data points",
        "• Power BI, SQL & UAE n8n Automations: Dubai Property Dashboard, Ejari & FTA VAT workflows",
        `• UAE Relocation & Contact: Immediate relocation to Dubai/Abu Dhabi (${links.email})`,
      ].join("\n")
    );
  }

  const primary = matches[0];
  const secondary = matches[1];
  const wantsRepo = /\b(github|repo|repository|link|code|source)\b/i.test(clean);

  let reply = primary.humanResponse;

  // If the user asked a multi-part question (e.g. "LinkedIn and UAE availability"), blend the 2nd match
  if (secondary && secondary.category !== primary.category && clean.split(/\s+/).length >= 5) {
    reply += `\n\n${secondary.humanResponse}`;
  } else if (wantsRepo && primary.category !== "contact" && primary.category !== "github-repos" && !reply.includes(links.github)) {
    reply += `\n\nYou can check out the source code directly on her GitHub: ${links.github}.`;
  } else if (primary.followUp) {
    reply += `\n\n${primary.followUp}`;
  }

  return cleanFormatting(reply);
}

export async function ask(
  input: string | ChatMsg[],
  onStatus?: (s: string) => void
): Promise<string> {
  const history = typeof input === "string" ? [{ role: "user" as const, content: input }] : input;
  const q = history[history.length - 1]?.content ?? "";
  const priorContext = history
    .slice(-3, -1)
    .map((m) => m.content)
    .join(" ");

  onStatus?.("Thinking...");

  const retrieved = retrieveChunks(q, priorContext, 5);
  const contextText = (retrieved.length > 0 ? retrieved : VANDANA_KNOWLEDGE.slice(0, 6))
    .map((c) => `[${c.title}]\n${c.fact}`)
    .join("\n\n");

  const systemPrompt = `You are Ask Vandana AI, a warm, articulate, human-sounding portfolio assistant representing Vandana N.S to recruiters, hiring managers, and collaborators.

How to respond:
- Answer any natural question about Vandana's resume, Amazon/PwC/BCG X/HGS experience, GitHub repositories, LinkedIn profile, technical skills, or UAE relocation/visa/role availability using the verified facts below.
- Sound like a sharp, helpful colleague having a real conversation—adapt naturally to follow-ups, comparisons, and multi-part recruiter questions.
- Keep answers concise (2–4 sentences or clean • bullet points). Do NOT use ** markdown asterisks because the chat UI renders plain text.
- Never invent employers, dates, or metrics not in the verified facts. If a recruiter asks for something specific not covered (like a custom salary figure or reference), respond warmly and invite them to email ${links.email}.

VERIFIED PORTFOLIO KNOWLEDGE:
${contextText}`;

  const apiKey = ((import.meta as unknown as { env?: Record<string, string> }).env?.VITE_GEMINI_API_KEY)?.trim();
  if (apiKey) {
    try {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), 8000);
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
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents,
            generationConfig: { temperature: 0.45, maxOutputTokens: 380 },
          }),
          signal: ctl.signal,
        }
      );
      clearTimeout(t);
      if (r.ok) {
        const j = await r.json();
        const text = j?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) return cleanFormatting(text);
      }
    } catch {
      /* fall through cleanly to local RAG synthesizer */
    }
  }

  return answerLocally(history);
}