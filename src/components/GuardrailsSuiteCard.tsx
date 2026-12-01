import { useState } from "react";

type Tier = "all" | "cicd" | "runtime";

interface ToolItem {
  id: string;
  name: string;
  tier: "cicd" | "runtime";
  badge: string;
  status: string;
  summary: string;
  command: string;
  telemetry: string;
  repoUrl?: string;
}

const TOOLS: ToolItem[] = [
  {
    id: "agent-boundary-gate",
    name: "agent-boundary-gate",
    tier: "cicd",
    badge: "AST ARCHITECTURE GATE",
    status: "EXIT 0 - VERIFIED",
    summary: "Enforces deterministic module import contracts via Python AST analysis and computes repository agent-readiness scores.",
    command: "boundarycheck audit src/ --strict",
    telemetry: "[PASS] 0 forbidden cross-layer imports | Readiness: 98/100",
    repoUrl: "https://github.com/NS-Vandana/agent-boundary-gate",
  },
  {
    id: "sql-shield",
    name: "sql-shield",
    tier: "cicd",
    badge: "READ-ONLY DB GUARDRAIL",
    status: "DML/DDL BLOCKED",
    summary: "Parses agent-generated SQL queries before execution to block DROP, DELETE, UPDATE, and schema mutations.",
    command: "sql-shield verify --dialect postgres --read-only",
    telemetry: "[BLOCKED] Mutating AST node (DropStmt) intercepted in 1.4ms",
    repoUrl: "https://github.com/NS-Vandana/sql-shield",
  },
  {
    id: "n8n-audit-lint",
    name: "n8n-audit-lint",
    tier: "cicd",
    badge: "WORKFLOW SECURITY LINTER",
    status: "ZERO-LEAKAGE PASS",
    summary: "Audits n8n JSON workflow graphs for hardcoded secrets, unmasked PII nodes, and missing error-handling branches.",
    command: "n8n-audit-lint workflows/*.json",
    telemetry: "[PASS] 14 nodes scanned | 0 exposed credentials ? PII masking active",
    repoUrl: "https://github.com/NS-Vandana/n8n-audit-lint",
  },
  {
    id: "prompt-diff-eval",
    name: "prompt-diff-eval",
    tier: "cicd",
    badge: "REGRESSION HARNESS",
    status: "0 DRIFT - DETERMINISTIC",
    summary: "Runs deterministic golden-dataset regression diffs across prompt and schema revisions before production rollout.",
    command: "prompt-diff-eval --baseline v1.4 --candidate v1.5",
    telemetry: "[PASS] 120/120 assertions matched | Schema compliance: 100%",
    repoUrl: "https://github.com/NS-Vandana/prompt-diff-eval",
  },
  {
    id: "agent-cost-breaker",
    name: "agent-cost-breaker",
    tier: "cicd",
    badge: "TOKEN & LOOP BREAKER",
    status: "BUDGET ENFORCED",
    summary: "Deterministic circuit breaker halting runaway tool loops, token spikes, and recursive retry storms.",
    command: "agent-cost-breaker --max-tokens 12000 --max-loops 5",
    telemetry: "[TRIPPED] Loop #6 halted | Saved ~$1.84 runaway inference spend",
    repoUrl: "https://github.com/NS-Vandana/agent-cost-breaker",
  },
  {
    id: "ambiguity-gate",
    name: "ambiguity-gate",
    tier: "runtime",
    badge: "Z3 CONSTRAINT ROUTER",
    status: "UNSAT -> CLARIFY",
    summary: "Formal Z3 SMT solver gate verifying intent completeness and action reversibility before high-impact tool calls.",
    command: "ambiguity-gate check --solver z3 --irreversible",
    telemetry: "[HOLD] Missing tenant_id constraint -> Routed to human confirmation",
  },
  {
    id: "drip-guard",
    name: "drip-guard",
    tier: "runtime",
    badge: "PII LINKAGE & TOKEN VAULT",
    status: "ZERO-LEAKAGE VAULT",
    summary: "Tracks multi-turn entity linkage graphs across tool outputs and tokenizes sensitive identifiers in flight.",
    command: "drip-guard inspect --session-graph --redact",
    telemetry: "[REDACTED] 3 quasi-identifiers vaulted | Linkage risk: 0.00",
  },
  {
    id: "undo-graph",
    name: "undo-graph",
    tier: "runtime",
    badge: "CAUSAL DAG ROLLBACK",
    status: "SNAPSHOT READY",
    summary: "Records causal dependencies across multi-step agent mutations to execute deterministic compensating rollbacks.",
    command: "undo-graph rollback --node tx_089 --cascade",
    telemetry: "[REVERTED] 4 downstream state mutations rolled back cleanly",
  },
  {
    id: "chrono-state",
    name: "chrono-state",
    tier: "runtime",
    badge: "BITEMPORAL MEMORY",
    status: "CAUSAL QUARANTINE",
    summary: "Separates valid-time vs. transaction-time agent memory with causal quarantine for poisoned or stale facts.",
    command: "chrono-state query --as-of 2026-11-29T12:00Z",
    telemetry: "[VERIFIED] Temporal consistency valid | 0 quarantined edges",
  },
];

export default function GuardrailsSuiteCard() {
  const [tier, setTier] = useState<Tier>("all");
  const [selectedId, setSelectedId] = useState<string>(TOOLS[0].id);

  const visible = tier === "all" ? TOOLS : TOOLS.filter((t) => t.tier === tier);
  const active = TOOLS.find((t) => t.id === selectedId) ?? visible[0];

  return (
    <article className="hud reveal mb-6 border-[#00F0FF]/30 bg-[#070A12]/85 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="tag !text-[#00F0FF]">DETERMINISTIC AI GOVERNANCE SUITE // 9 TOOLS</span>
        <span className="rounded-full border border-[#00F0FF]/30 bg-[#00F0FF]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#00F0FF]">
          AST / Z3 / BITEMPORAL
        </span>
      </div>

      <h3 className="mt-2 text-xl font-bold text-white">
        Deterministic AI Agent Guardrails &amp; Runtime Safety Suite
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
        Nine modular engineering controls eliminating unconstrained LLM failure modes — combining 5 open-source CI/CD static gates with 4 runtime safety and state-verification engines.
      </p>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter guardrail suite">
        {([
          ["all", "All Tools (9)"],
          ["cicd", "CI/CD Static Gates (5)"],
          ["runtime", "Runtime Safety Engines (4)"],
        ] as const).map(([k, label]) => (
          <button
            key={k}
            type="button"
            aria-pressed={tier === k}
            onClick={() => {
              setTier(k);
              const nextList = k === "all" ? TOOLS : TOOLS.filter((t) => t.tier === k);
              if (!nextList.some((t) => t.id === selectedId)) setSelectedId(nextList[0].id);
            }}
            className={`chip transition ${
              tier === k ? "chip-aurora-active !rounded-full font-semibold" : "hover:border-[#00F0FF]/60"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {visible.map((tool) => {
          const isSelected = tool.id === active.id;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => setSelectedId(tool.id)}
              className={`rounded-xl border p-3 text-left transition ${
                isSelected
                  ? "border-[#00F0FF]/80 bg-[#00F0FF]/10 shadow-[0_0_20px_rgba(0,240,255,0.14)]"
                  : "border-white/10 bg-white/[0.03] hover:border-[#00F0FF]/40"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-white">{tool.name}</span>
                <span className="rounded bg-black/50 px-1.5 py-0.5 font-mono text-[10px] text-[#00F0FF]">
                  {tool.tier === "cicd" ? "CI/CD" : "RUNTIME"}
                </span>
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-sky-300/90">
                {tool.badge}
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-white/10 bg-[#050810]/90 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold text-[#00F0FF]">{active.name}</span>
          <span className="font-mono text-[11px] text-emerald-300">{active.status}</span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{active.summary}</p>
        <div className="mt-2.5 overflow-x-auto rounded-lg border border-white/10 bg-black/70 px-3 py-2 font-mono text-[11px] text-slate-200">
          <div className="text-slate-400">$ {active.command}</div>
          <div className="mt-1 text-[#00F0FF]">{active.telemetry}</div>
        </div>
        {active.repoUrl && (
          <a
            href={active.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2.5 inline-block font-mono text-xs text-[#00F0FF] hover:underline"
          >
            View GitHub Repository ?
          </a>
        )}
      </div>
    </article>
  );
}
