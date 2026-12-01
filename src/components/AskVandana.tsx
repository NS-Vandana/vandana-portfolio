import { useEffect, useRef, useState } from "react";
import { ask } from "../assistant";

const starterPrompts = [
  "Amazon GenAI & RLHF impact",
  "GitHub AI guardrails & repos",
  "Power BI & SQL experience",
  "Contact & UAE availability",
];

type Msg = { role: "user" | "bot"; text: string };
const WELCOME: Msg = {
  role: "bot",
  text: "Hi! Ask me anything about Vandana's CV, Amazon GenAI & RLHF impact, GitHub AI guardrails (BoundaryCheck, sentinel-agents), Power BI dashboards, or UAE availability.",
};

export default function AskVandana() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [msgs, open, busy]);

  const send = async (raw?: string) => {
    const q = (raw ?? input).trim();
    if (!q || busy) return;
    setInput("");
    setMsgs((m) => [...m, { role: "user", text: q }]);
    setBusy(true);
    try {
      const reply = await ask(q, (s) => setStatus(s));
      setMsgs((m) => [...m, { role: "bot", text: reply }]);
    } catch {
      setMsgs((m) => [
        ...m,
        {
          role: "bot",
          text: "I hit a quick snag answering that \u2014 try tapping one of the suggested prompts below or ask about Vandana's experience, GitHub repos, or contact details.",
        },
      ]);
    } finally {
      setBusy(false);
      setStatus("");
    }
  };

  return (
    <div className="fixed bottom-4 right-5 z-50 flex max-w-[calc(100vw-2rem)] flex-col items-end">
      {open && (
        <div className="mb-2.5 flex max-h-[70dvh] w-[min(92vw,360px)] flex-col overflow-hidden rounded-2xl border border-cyan-400/35 bg-[#050a14] text-slate-100 shadow-[0_20px_60px_rgba(0,0,0,0.95)]">
          <div className="flex items-center justify-between border-b border-slate-800 bg-[#081020] px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white">
                Ask Vandana AI
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setBusy(false);
                  setStatus("");
                  setMsgs([WELCOME]);
                }}
                className="rounded-md border border-slate-700 px-2 py-0.5 text-[11px] text-slate-300 hover:border-cyan-400 hover:text-cyan-200"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="rounded-md px-1.5 py-0.5 text-sm text-slate-400 hover:text-white"
              >
                {"✕"}
              </button>
            </div>
          </div>

          <div ref={listRef} className="flex-1 space-y-2.5 overflow-y-auto bg-[#050a14] p-3 text-xs leading-relaxed">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`whitespace-pre-line rounded-xl px-3 py-2 ${
                  m.role === "user"
                    ? "ml-8 bg-cyan-500/20 text-cyan-50 border border-cyan-400/30"
                    : "mr-4 bg-[#0c1526] text-slate-200 border border-slate-800"
                }`}
              >
                {m.text}
              </div>
            ))}
            {busy && (
              <div className="mr-8 rounded-xl border border-slate-800 bg-[#0c1526] px-3 py-2 text-[11px] text-cyan-300">
                {status || "Thinking..."}
              </div>
            )}
          </div>

          <div className="flex gap-1.5 overflow-x-auto border-t border-slate-800/80 bg-[#070d19] px-3 py-2">
            {starterPrompts.map((p) => (
              <button
                key={p}
                type="button"
                disabled={busy}
                onClick={() => void send(p)}
                className="shrink-0 rounded-full border border-cyan-400/30 bg-[#0b1629] px-2.5 py-1 text-[11px] text-cyan-200 transition hover:border-cyan-300 disabled:opacity-40"
              >
                {p}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void send();
            }}
            className="flex items-center gap-2 border-t border-slate-800 bg-[#081020] p-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about CV, GitHub, UAE..."
              className="flex-1 rounded-xl border border-slate-700 bg-[#040811] px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="rounded-xl bg-cyan-400 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-40"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/50 bg-[#050b16] px-3.5 py-2 text-[11px] font-semibold tracking-wider text-white shadow-[0_0_20px_rgba(0,245,255,0.28)] transition hover:border-cyan-300 sm:px-4 sm:py-2.5 sm:text-xs"
      >
        <span className="h-2 w-2 rounded-full bg-cyan-400" />
        <span>ASK VANDANA AI</span>
        <span className="text-cyan-300">{"✦"}</span>
      </button>
    </div>
  );
}
