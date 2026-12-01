"use client";
// 3-ring orbiting tech stack (17 skills). Icons are simplified vector marks. Responsive: scales to its container, pauses on hover/off-screen/reduced motion.
import React, { memo, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../hooks";

type IconType = "python" | "sql" | "excel" | "duckdb" | "fastapi" | "rag" | "langgraph" | "cursor" | "antigravity" | "n8n" | "docker" | "powerbi" | "tableau" | "gcp" | "aws" | "streamlit" | "canva";
type Glow = "cyan" | "purple" | "amber";
const sv = "w-full h-full";

const icons: Record<IconType, { color: string; el: () => React.JSX.Element }> = {
  python: { color: "#3776AB", el: () => <svg viewBox="0 0 24 24" className={sv}><path fill="#3776AB" d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.006 2.752h5.814v.826H3.898s-3.898.442-3.898 6.37c0 5.93 3.4 5.738 3.4 5.738h2.03v-2.857s-.11-3.4 3.344-3.4h5.753s3.24.053 3.24-3.13V2.656S18.258 0 11.914 0zm-1.74 1.701a1.006 1.006 0 1 1 0 2.012 1.006 1.006 0 0 1 0-2.012zM12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.006-2.752H11.98v-.826h8.122s3.898-.442 3.898-6.37c0-5.93-3.4-5.738-3.4-5.738h-2.03v2.857s.11 3.4-3.344 3.4H9.473s-3.24-.053-3.24 3.13v6.284S5.742 24 12.086 24zm1.74-1.701a1.006 1.006 0 1 1 0-2.012 1.006 1.006 0 0 1 0 2.012z" /></svg> },
  sql: { color: "#00758F", el: () => <svg viewBox="0 0 24 24" className={sv} fill="none" stroke="#00758F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /></svg> },
  excel: { color: "#107C41", el: () => <svg viewBox="0 0 24 24" className={sv} fill="none"><rect x="2" y="2" width="20" height="20" rx="3" fill="#107C41" /><path d="M7 6.5h4v11H7z" fill="#185C37" opacity=".3" /><path d="M8 8l3.2 4L8 16h2.2l2-2.7 2 2.7h2.2l-3.2-4 3.2-4h-2.2l-2 2.7-2-2.7H8z" fill="#fff" /></svg> },
  duckdb: { color: "#FFF000", el: () => <svg viewBox="0 0 24 24" className={sv} fill="none"><circle cx="12" cy="12" r="10.5" fill="#FFF000" /><path d="M6.5 13.5c1.8 2.2 5 2.5 7.2 1.2 1.2-.7 2.8-2 3.8-1.5" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" /><circle cx="9" cy="9.5" r="1.6" fill="#111827" /></svg> },
  fastapi: { color: "#059669", el: () => <svg viewBox="0 0 24 24" className={sv} fill="none"><circle cx="12" cy="12" r="11" fill="#059669" /><path d="M12.8 3L6.5 13.5h5L10.2 21 17.5 10.5h-5.2l.5-7.5z" fill="#fff" /></svg> },
  rag: { color: "#EC4899", el: () => <svg viewBox="0 0 24 24" className={sv} fill="none" stroke="#EC4899" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /><circle cx="13" cy="9.5" r="2.8" /><path d="M15 11.5L18 14.5" /></svg> },
  langgraph: { color: "#A855F7", el: () => <svg viewBox="0 0 24 24" className={sv} fill="none" stroke="#A855F7" strokeWidth="2"><circle cx="6" cy="6" r="3" fill="#A855F7" fillOpacity=".3" /><circle cx="18" cy="8" r="3" fill="#A855F7" fillOpacity=".3" /><circle cx="12" cy="18" r="3" fill="#A855F7" fillOpacity=".3" /><path d="M8.5 7.5L15.5 7M7.5 8.5L10.5 15.5M16.5 10L13.5 15.5" strokeLinecap="round" /></svg> },
  cursor: { color: "#818CF8", el: () => <svg viewBox="0 0 24 24" className={sv} fill="none"><path d="M5.5 2l12 11.5-6.5.8 4 7.2-2.8 1.5-4-7.2-4.2 4.2V2z" fill="#818CF8" stroke="#312E81" strokeWidth="1.2" strokeLinejoin="round" /></svg> },
  antigravity: { color: "#38BDF8", el: () => <svg viewBox="0 0 24 24" className={sv} fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v14M7 7l5-5 5 5" /><circle cx="12" cy="20" r="1.5" fill="#38BDF8" /><path d="M5 21a7 7 0 0 1 14 0" strokeDasharray="2 2" strokeWidth="1.5" /></svg> },
  n8n: { color: "#FF6D5A", el: () => <svg viewBox="0 0 24 24" className={sv} fill="none" stroke="#FF6D5A" strokeWidth="2"><circle cx="6" cy="12" r="2.5" fill="#FF6D5A" /><circle cx="12" cy="7" r="2.5" fill="#FF6D5A" /><circle cx="12" cy="17" r="2.5" fill="#FF6D5A" /><circle cx="18" cy="12" r="2.5" fill="#FF6D5A" /><path d="M8.5 12h7M12 9.5v5" /></svg> },
  docker: { color: "#2496ED", el: () => <svg viewBox="0 0 24 24" className={sv} fill="#2496ED"><path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186H8.1a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H5.136a.186.186 0 00-.186.185v1.888c0 .102.084.185.186.185m-2.928 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H2.208a.186.186 0 00-.186.185v1.888c0 .102.084.185.186.185m21.737.545c-.274-.16-.927-.373-1.808-.24-1.02.155-1.99.782-2.524 1.488-.13.173-.245.362-.338.567-.406-.062-.83-.092-1.267-.092H.993c-.496 0-.899.403-.899.898 0 3.708 2.083 6.914 5.378 8.01 4.793 1.594 10.155.105 14.15-3.327 2.05-1.763 3.012-4.17 2.37-7.24z" /></svg> },
  powerbi: { color: "#F2C811", el: () => <svg viewBox="0 0 24 24" className={sv} fill="#F2C811"><rect x="2.5" y="12" width="4.5" height="10" rx="1" /><rect x="9.5" y="7" width="4.5" height="15" rx="1" /><rect x="16.5" y="2" width="4.5" height="20" rx="1" /></svg> },
  tableau: { color: "#E8762D", el: () => <svg viewBox="0 0 24 24" className={sv} fill="none"><path d="M12 2.5v19M2.5 12h19" stroke="#E8762D" strokeWidth="2.8" strokeLinecap="round" /><path d="M5.5 5.5v5M3 8h5" stroke="#1F77B4" strokeWidth="1.8" strokeLinecap="round" /><path d="M18.5 5.5v5M16 8h5" stroke="#2CA02C" strokeWidth="1.8" strokeLinecap="round" /><path d="M5.5 13.5v5M3 16h5" stroke="#D62728" strokeWidth="1.8" strokeLinecap="round" /><path d="M18.5 13.5v5M16 16h5" stroke="#9467BD" strokeWidth="1.8" strokeLinecap="round" /></svg> },
  gcp: { color: "#4285F4", el: () => <svg viewBox="0 0 24 24" className={sv} fill="none"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" fill="#4285F4" /><circle cx="12" cy="13" r="3.2" fill="#fff" /></svg> },
  aws: { color: "#FF9900", el: () => <svg viewBox="0 0 24 24" className={sv} fill="none"><path d="M4 16.5c4.5 3 11.5 3 16 0" stroke="#FF9900" strokeWidth="2.2" strokeLinecap="round" /><path d="M17.5 15.2l2.5 1.8-1.8 2.5" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /><path d="M7 8l2 5h1.5l2-5h-1.5l-1.2 3.5L8.5 8H7zm7.5 0v5H16V8h-1.5z" fill="#fff" /></svg> },
  streamlit: { color: "#FF4B4B", el: () => <svg viewBox="0 0 24 24" className={sv} fill="none"><path d="M2 17.5L8.5 6l4.5 7.5L18 3.5l4 14H2z" fill="#FF4B4B" /></svg> },
  canva: { color: "#00C4CC", el: () => <svg viewBox="0 0 24 24" className={sv} fill="none"><circle cx="12" cy="12" r="11" fill="#00C4CC" /><path d="M15.5 8.5c-1-1-2.5-1.5-4-1.2-2.5.5-4 2.8-4 5.5 0 2.8 2 4.7 4.8 4.7 1.5 0 2.8-.6 3.5-1.5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" /></svg> },
};

type Item = [IconType, number, string];
const rings: { r: number; speed: number; glow: Glow; items: Item[] }[] = [
  { r: 105, speed: 0.7, glow: "cyan", items: [["python", 42, "Python"], ["sql", 40, "SQL"], ["excel", 40, "Microsoft Excel"], ["duckdb", 40, "DuckDB"], ["fastapi", 40, "FastAPI"]] },
  { r: 180, speed: -0.45, glow: "purple", items: [["rag", 42, "RAG Architecture"], ["langgraph", 44, "LangGraph"], ["cursor", 42, "Cursor"], ["antigravity", 42, "Anti-Gravity"], ["n8n", 40, "n8n Automations"], ["docker", 40, "Docker"]] },
  { r: 255, speed: 0.3, glow: "amber", items: [["powerbi", 44, "Microsoft Power BI"], ["tableau", 42, "Tableau"], ["gcp", 42, "Google Cloud"], ["aws", 42, "Amazon Web Services"], ["streamlit", 42, "Streamlit"], ["canva", 42, "Canva"]] },
];
const glows: Record<Glow, [string, string, string]> = { cyan: ["rgba(6,182,212,.25)", "rgba(6,182,212,.08)", "rgba(6,182,212,.25)"], purple: ["rgba(168,85,247,.25)", "rgba(168,85,247,.08)", "rgba(168,85,247,.25)"], amber: ["rgba(245,158,11,.25)", "rgba(245,158,11,.08)", "rgba(245,158,11,.25)"] };
const SIZE = 560;

const Ring = memo(({ r, glow, delay }: { r: number; glow: Glow; delay: number }) => {
  const [p, s, b] = glows[glow];
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ width: r * 2, height: r * 2 }}>
      <div className="absolute inset-0 animate-pulse rounded-full" style={{ background: `radial-gradient(circle, transparent 65%, ${s} 85%, ${p} 100%)`, boxShadow: `0 0 40px ${s}`, animationDuration: "6s", animationDelay: `${delay}s` }} />
      <div className="absolute inset-0 rounded-full" style={{ border: `1px dashed ${b}` }} />
    </div>
  );
});
Ring.displayName = "Ring";

const Skill = memo(({ item, radius, angle }: { item: Item; radius: number; angle: number }) => {
  const [hover, setHover] = useState(false);
  const [type, size, label] = item;
  const Icon = icons[type].el, color = icons[type].color;
  return (
    <div className="absolute left-1/2 top-1/2" style={{ width: size, height: size, transform: `translate(calc(${Math.cos(angle) * radius}px - 50%), calc(${Math.sin(angle) * radius}px - 50%))`, zIndex: hover ? 40 : 10 }}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className={`relative flex h-full w-full cursor-pointer items-center justify-center rounded-full border bg-gray-900/90 p-2.5 backdrop-blur-md transition-all duration-300 ${hover ? "scale-125 border-cyan-400" : "border-gray-700/60"}`}
        style={{ boxShadow: hover ? `0 0 25px ${color}80, 0 0 50px ${color}30` : "0 0 10px rgba(0,0,0,.5)" }}>
        <Icon />
        {hover && <div className="pointer-events-none absolute -bottom-9 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded border border-gray-700 bg-gray-950/95 px-2.5 py-1 text-xs font-medium text-gray-200 shadow-xl">{label}</div>}
      </div>
    </div>
  );
});
Skill.displayName = "Skill";

export default function OrbitingSkills() {
  const wrap = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [time, setTime] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = wrap.current; if (!el) return;
    const ro = new ResizeObserver(() => setScale(Math.min(1, el.clientWidth / SIZE)));
    ro.observe(el);
    const io = new IntersectionObserver((e) => setVisible(e[0].isIntersecting));
    io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);
  useEffect(() => {
    if (paused || !visible || reduced) return;
    let id = 0, last = performance.now();
    const tick = (now: number) => { setTime((t) => t + (now - last) / 1000); last = now; id = requestAnimationFrame(tick); };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [paused, visible, reduced]);

  return (
    <div ref={wrap} className="relative w-full" style={{ height: SIZE * scale }} role="img" aria-label="Tech stack: Python, SQL, Excel, DuckDB, FastAPI, RAG, LangGraph, Cursor, Antigravity, n8n, Docker, Power BI, Tableau, Google Cloud, AWS, Streamlit, Canva">
      <div className="absolute left-1/2 top-0 flex items-center justify-center" style={{ width: SIZE, height: SIZE, marginLeft: -SIZE / 2, transform: `scale(${scale})`, transformOrigin: "top center" }}
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="relative z-20 flex h-20 w-20 items-center justify-center rounded-full border border-gray-700/80 bg-gradient-to-br from-gray-800 to-gray-950 shadow-2xl">
          <div className="absolute inset-0 animate-pulse rounded-full bg-cyan-500/20 blur-xl" />
          <svg className="relative z-10" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="url(#orbit-grad)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <defs><linearGradient id="orbit-grad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#06B6D4" /><stop offset="100%" stopColor="#A855F7" /></linearGradient></defs>
            <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
          </svg>
        </div>
        {rings.map((g, i) => <Ring key={g.r} r={g.r} glow={g.glow} delay={i * 1.5} />)}
        {rings.flatMap((g) => g.items.map((it, i) => <Skill key={it[0]} item={it} radius={g.r} angle={time * g.speed + (2 * Math.PI * i) / g.items.length} />))}
      </div>
    </div>
  );
}
