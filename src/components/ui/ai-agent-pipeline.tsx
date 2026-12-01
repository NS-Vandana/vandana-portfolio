"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface WorkflowConfig {
  id: string;
  image: string;
  metrics: { runs: number; tokens: string; latency: string; stack: string };
  trigger: { tag: string; label: string; sub: string };
  middle: { tag: string; label: string; sub: string };
  agent: { tag: string; label: string; model: string };
  outputs: [
    { label: string; status: "ok" | "pulse" },
    { label: string; status: "ok" | "pulse" },
    { label: string; status: "ok" | "pulse" }
  ];
  messages: string[];
}

const WORKFLOW_MAP: Record<string, WorkflowConfig> = {
  ejari: {
    id: "ejari",
    image: "assets/n8n/uae-real-estate-ejari.png",
    metrics: { runs: 1428, tokens: "3.8M", latency: "318ms", stack: "n8n · Gemini Vision · Postgres" },
    trigger: { tag: "WEBHOOK", label: "Lead Intake", sub: "node-01" },
    middle: { tag: "PRIVACY", label: "Sanitize PII", sub: "mask-phone" },
    agent: { tag: "GEMINI FLASH", label: "Intent + Ejari", model: "vision-ocr" },
    outputs: [
      { label: "Score Lead (0-100)", status: "ok" },
      { label: "Postgres JSONB", status: "ok" },
      { label: "#dubai-hot-leads", status: "pulse" },
    ],
    messages: [
      "Webhook received: Bilingual AR/EN inquiry + Ejari PDF attachment...",
      "Sanitize PII Data → phone masked (+971-50-***-**84) before LLM call",
      "Gemini Flash: Buyer intent = READY_TO_LEASE · Budget AED 145K/yr",
      "Gemini Vision OCR: Ejari #012026-DXB verified · Premise & dates valid",
      "Score Lead engine → 92/100 (HOT) · Saved to PostgreSQL JSONB",
      "Slack alert dispatched to #dubai-hot-leads in 318ms.",
    ],
  },
  vat: {
    id: "vat",
    image: "assets/n8n/uae-fta-vat-auditor.png",
    metrics: { runs: 1864, tokens: "4.6M", latency: "342ms", stack: "n8n · Gemini Flash · Postgres" },
    trigger: { tag: "WEBHOOK", label: "Invoice Intake", sub: "webhook-01" },
    middle: { tag: "DETERMINISTIC", label: "TRN + 5% Math", sub: "aed-check" },
    agent: { tag: "GEMINI FLASH", label: "Tax Deduction", model: "json-parser" },
    outputs: [
      { label: "Insert Audited DB", status: "ok" },
      { label: "Alert Finance Dir", status: "pulse" },
      { label: "Audit Webhook", status: "ok" },
    ],
    messages: [
      "Invoice Webhook: Parsing supplier tax invoice (AED 48,500 + 5% VAT)...",
      "Validate Supplier TRN → 15-digit UAE Federal Tax Authority format passed",
      "VAT Math & Currency Check → AED 2,425.00 exact match verified",
      "Gemini Flash + Compliance Output Parser: Deductible expense classified",
      "Compliant invoice committed to PostgreSQL · Audit returned in 342ms.",
    ],
  },
  mohre: {
    id: "mohre",
    image: "assets/n8n/uae-mohre-visa-tracker.png",
    metrics: { runs: 912, tokens: "2.1M", latency: "284ms", stack: "n8n · Gemini Flash · Slack/Gmail" },
    trigger: { tag: "CRON 08:00", label: "Daily GST", sub: "schedule-01" },
    middle: { tag: "DELTA ENGINE", label: "Active Staff", sub: "postgres-db" },
    agent: { tag: "GEMINI FLASH", label: "MOHRE Rules", model: "jurisdiction" },
    outputs: [
      { label: "Urgent Slack Alert", status: "pulse" },
      { label: "Reminder Email", status: "ok" },
      { label: "Append Audit Log", status: "ok" },
    ],
    messages: [
      "Cron 08:00 GST triggered: Fetching active mainland & freezone staff...",
      "Deadline Delta Engine: 3 Emirates IDs & 2 work permits within 30-day window",
      "Gemini Flash: Applied DMCC & MOHRE grace-period document rules",
      "Critical fine-risk flag raised for 2 expiring residency permits",
      "Urgent Slack alert + HR Gmail checklist sent; audit log appended.",
    ],
  },
};

export function matchWorkflowKey(title: string): string | null {
  const t = title.toLowerCase();
  if (t.includes("ejari") || t.includes("real estate lead")) return "ejari";
  if (t.includes("fta vat") || t.includes("tax invoice")) return "vat";
  if (t.includes("mohre") || t.includes("visa")) return "mohre";
  return null;
}

function AnimatedDot({ path, duration, delay, size, opacity }: { path: string; duration: number; delay: number; size: number; opacity: number }) {
  return (
    <circle r={size} fill="#00F0FF" opacity={opacity}>
      <animateMotion dur={`${duration}s`} repeatCount="indefinite" begin={`${delay}s`} path={path} />
    </circle>
  );
}

function PulsingDot({ cx, cy, color, duration, delay = 0 }: { cx: number; cy: number; color: string; duration: number; delay?: number }) {
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={2.8}
      fill={color}
      animate={{ opacity: [0.15, 1, 0.15] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function StatusIndicator({ cx, cy, color, pulsing = false, duration = 1.9, delay = 0 }: { cx: number; cy: number; color: string; pulsing?: boolean; duration?: number; delay?: number }) {
  if (pulsing) {
    return (
      <motion.circle
        cx={cx}
        cy={cy}
        r={3}
        fill={color}
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
      />
    );
  }
  return <circle cx={cx} cy={cy} r={3} fill={color} opacity={0.95} />;
}

export default function WorkflowLiveEmbed({ workflowKey }: { workflowKey: string }) {
  const wf = WORKFLOW_MAP[workflowKey];
  const [messageIndex, setMessageIndex] = useState(0);
  const [tickOffset, setTickOffset] = useState(0);

  useEffect(() => {
    if (!wf) return;
    const msgTimer = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % wf.messages.length);
    }, 2600);
    const runTimer = setInterval(() => {
      setTickOffset((prev) => prev + 1);
    }, 6800);
    return () => {
      clearInterval(msgTimer);
      clearInterval(runTimer);
    };
  }, [wf]);

  if (!wf) return null;

  const paths = {
    p1: "M116,88 L158,88",
    p2: "M268,88 L306,88",
    p3: "M411,88 C425,88 435,50 448,50",
    p4: "M411,88 L448,88",
    p5: "M411,88 C425,88 435,126 448,126",
  };
  const markerId = `ma-cyan-${wf.id}`;

  return (
    <div className="mt-4 w-full overflow-hidden rounded-xl border border-[#00F0FF]/25 bg-[#050811]/90 shadow-[0_0_24px_rgba(0,240,255,0.06)]">
      {/* Live Status Header */}
      <div className="flex items-center justify-between border-b border-white/[0.07] px-3.5 py-2">
        <div className="flex items-center gap-2">
          <motion.span
            className="inline-block h-1.5 w-1.5 rounded-full bg-[#00F0FF]"
            animate={{ opacity: [1, 0.25, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="font-mono text-[10px] tracking-[0.1em] text-[#00F0FF]">
            LIVE AGENT PIPELINE
          </span>
        </div>
        <span className="font-mono text-[10px] text-slate-400">
          n8n {"·"} Gemini Flash
        </span>
      </div>

      {/* Animated SVG Node Graph */}
      <svg width="100%" viewBox="0 0 580 172" className="block">
        <defs>
          <marker id={markerId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M2 1.5L7.5 5L2 8.5" fill="none" stroke="rgba(0,240,255,0.55)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        </defs>

        <path d={paths.p1} fill="none" stroke="rgba(0,240,255,0.25)" strokeWidth="1.5" strokeDasharray="3 5" markerEnd={`url(#${markerId})`} />
        <path d={paths.p2} fill="none" stroke="rgba(0,240,255,0.25)" strokeWidth="1.5" strokeDasharray="3 5" markerEnd={`url(#${markerId})`} />
        <path d={paths.p3} fill="none" stroke="rgba(0,240,255,0.18)" strokeWidth="1.5" strokeDasharray="3 5" />
        <path d={paths.p4} fill="none" stroke="rgba(0,240,255,0.18)" strokeWidth="1.5" strokeDasharray="3 5" />
        <path d={paths.p5} fill="none" stroke="rgba(0,240,255,0.18)" strokeWidth="1.5" strokeDasharray="3 5" />

        <AnimatedDot path={paths.p1} duration={1.05} delay={0} size={2.5} opacity={1} />
        <AnimatedDot path={paths.p1} duration={1.05} delay={0.35} size={1.8} opacity={0.65} />
        <AnimatedDot path={paths.p2} duration={0.88} delay={0.18} size={2.5} opacity={1} />
        <AnimatedDot path={paths.p2} duration={0.88} delay={0.62} size={1.8} opacity={0.65} />
        <AnimatedDot path={paths.p3} duration={1.3} delay={0.08} size={2.2} opacity={0.9} />
        <AnimatedDot path={paths.p4} duration={1.15} delay={0.28} size={2.2} opacity={0.9} />
        <AnimatedDot path={paths.p5} duration={1.4} delay={0.45} size={2.2} opacity={0.9} />

        <rect x="16" y="66" width="100" height="44" rx="8" fill="#0F1626" stroke="rgba(255,255,255,0.12)" strokeWidth="0.7" />
        <text x="66" y="83" textAnchor="middle" fontSize="9" fill="rgba(148,163,184,0.75)" fontFamily="monospace" letterSpacing=".06em">{wf.trigger.tag}</text>
        <text x="66" y="100" textAnchor="middle" fontSize="11.5" fill="#F8FAFC" fontFamily="system-ui" fontWeight="500">{wf.trigger.label}</text>
        <text x="66" y="122" textAnchor="middle" fontSize="8.5" fill="rgba(148,163,184,0.45)" fontFamily="monospace">{wf.trigger.sub}</text>

        <rect x="158" y="66" width="110" height="44" rx="8" fill="#0F1626" stroke="rgba(255,255,255,0.12)" strokeWidth="0.7" />
        <text x="213" y="83" textAnchor="middle" fontSize="9" fill="rgba(148,163,184,0.75)" fontFamily="monospace" letterSpacing=".06em">{wf.middle.tag}</text>
        <text x="213" y="100" textAnchor="middle" fontSize="11.5" fill="#F8FAFC" fontFamily="system-ui" fontWeight="500">{wf.middle.label}</text>
        <text x="213" y="122" textAnchor="middle" fontSize="8.5" fill="rgba(148,163,184,0.45)" fontFamily="monospace">{wf.middle.sub}</text>

        <rect x="306" y="53" width="105" height="70" rx="10" fill="#061826" stroke="#00F0FF" strokeWidth="1.1" />
        <rect x="318" y="53.5" width="80" height="1" rx="0.5" fill="rgba(0,240,255,0.6)" />
        <text x="358" y="77" textAnchor="middle" fontSize="8.8" fill="#00F0FF" fontFamily="monospace" letterSpacing=".06em">{wf.agent.tag}</text>
        <text x="358" y="96" textAnchor="middle" fontSize="12" fill="#FFFFFF" fontFamily="system-ui" fontWeight="600">{wf.agent.label}</text>
        <PulsingDot cx={346} cy={113} color="#00F0FF" duration={1.2} delay={0} />
        <PulsingDot cx={358} cy={113} color="#00F0FF" duration={1.2} delay={0.4} />
        <PulsingDot cx={370} cy={113} color="#00F0FF" duration={1.2} delay={0.8} />
        <text x="358" y="139" textAnchor="middle" fontSize="8.5" fill="rgba(0,240,255,0.65)" fontFamily="monospace">{wf.agent.model}</text>

        {[35, 73, 111].map((yPos, i) => {
          const out = wf.outputs[i];
          return (
            <g key={out.label}>
              <rect x="448" y={yPos} width="118" height="30" rx="7" fill="#0D1320" stroke="rgba(255,255,255,0.1)" strokeWidth="0.6" />
              <text x="498" y={yPos + 18.5} textAnchor="middle" fontSize="10.2" fill="rgba(226,232,240,0.85)" fontFamily="system-ui">{out.label}</text>
              <StatusIndicator cx={554} cy={yPos + 8} color={out.status === "ok" ? "#6366f1" : "#f59e0b"} pulsing={out.status === "pulse"} duration={1.9 + i * 0.2} delay={i * 0.25} />
            </g>
          );
        })}
      </svg>

      {/* Actual n8n Canvas Screenshot */}
      <div className="border-t border-white/[0.07] bg-black/50 px-3.5 py-2.5">
        <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-slate-400">
          <span>N8N NODE GRAPH</span>
          <a href={wf.image} target="_blank" rel="noreferrer" className="text-[#00F0FF] hover:underline">
            Expand {"↗"}
          </a>
        </div>
        <img
          src={wf.image}
          alt={`${wf.id} n8n workflow canvas`}
          className="w-full rounded-lg border border-white/10 object-cover"
          loading="lazy"
        />
      </div>

      {/* Live Execution Log Ticker */}
      <div className="h-[46px] border-t border-white/[0.07] bg-black/30 px-3.5 py-2">
        <div className="flex h-full items-start gap-2">
          <span className="shrink-0 font-mono text-[13px] leading-[1.4] text-[#00F0FF]">{"›"}</span>
          <div className="relative h-full flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${wf.id}-${messageIndex}`}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.22 }}
                className="absolute inset-0 font-mono text-[11px] leading-[1.45] text-slate-300"
              >
                {wf.messages[messageIndex]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Compact Telemetry Footer */}
      <div className="flex flex-wrap items-center gap-4 border-t border-white/[0.07] px-3.5 py-2">
        <div>
          <div className="font-mono text-[9px] tracking-[0.08em] text-slate-400">RUNS</div>
          <div className="font-mono text-xs font-semibold text-white">
            {(wf.metrics.runs + tickOffset).toLocaleString()}
          </div>
        </div>
        <div>
          <div className="font-mono text-[9px] tracking-[0.08em] text-slate-400">TOKENS</div>
          <div className="font-mono text-xs font-semibold text-white">{wf.metrics.tokens}</div>
        </div>
        <div>
          <div className="font-mono text-[9px] tracking-[0.08em] text-slate-400">LATENCY</div>
          <div className="font-mono text-xs font-semibold text-white">{wf.metrics.latency}</div>
        </div>
        <div className="ml-auto text-right">
          <div className="font-mono text-[9px] tracking-[0.08em] text-slate-400">STACK</div>
          <div className="font-mono text-[10px] text-[#00F0FF]">{wf.metrics.stack}</div>
        </div>
      </div>
    </div>
  );
}
