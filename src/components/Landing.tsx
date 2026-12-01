import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks";

type Theme = "wood" | "brick" | "glass" | "rooftop";
const NEON = [
  { name: "Amber Glow", core: "#FFF4E6", mid: "#FF9E44", outer: "#FF5500", ambient: "rgba(255,110,30,.25)" },
  { name: "Electric Cyan", core: "#E0FFFF", mid: "#00F5FF", outer: "#0088FF", ambient: "rgba(0,245,255,.22)" },
  { name: "Cyber Magenta", core: "#FFE6F2", mid: "#FF2A85", outer: "#B8005C", ambient: "rgba(255,42,133,.22)" },
  { name: "Neural Violet", core: "#F3E8FF", mid: "#A855F7", outer: "#6B21A8", ambient: "rgba(168,85,247,.22)" },
] as const;
// she finishes at 78% of the walk clip's width, 70vh tall frame → centre her on screen
const END_X = 0.78, FRAME_VH = 64, ASPECT = 16 / 9;

export function canPlayAlphaVideo() {
  if (typeof document === "undefined" || (typeof window !== "undefined" && window.innerWidth < 768)) return false;
  const ua = navigator.userAgent;
  const safari = /^((?!chrome|android|crios|fxios).)*safari/i.test(ua) || /iPad|iPhone|iPod/.test(ua);
  return !safari && !!document.createElement("video").canPlayType('video/webm; codecs="vp9"');
}

const backdrop = (t: Theme, ambient: string): React.CSSProperties => {
  const glow = `radial-gradient(circle at 50% 40%, ${ambient}, transparent 62%)`;
  if (t === "brick") return { backgroundColor: "#0c0d12", backgroundImage: `${glow}, repeating-linear-gradient(0deg, rgba(0,0,0,.65) 0 2px, transparent 2px 28px), repeating-linear-gradient(90deg, rgba(0,0,0,.5) 0 2px, transparent 2px 58px)` };
  if (t === "glass") return { backgroundColor: "#000911", backgroundImage: `${glow}, radial-gradient(ellipse 75% 28% at 50% 96%, rgba(0,245,255,.16), transparent 72%), linear-gradient(rgba(0,245,255,.065) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,.065) 1px, transparent 1px)`, backgroundSize: "100% 100%, 100% 100%, 64px 64px, 64px 64px" };
  if (t === "rooftop") return { backgroundColor: "#05070d", backgroundImage: `${glow}, linear-gradient(180deg, #04060b 0%, #0b1120 75%, #07090f 100%)` };
  return { backgroundColor: "#0d0f14", backgroundImage: `${glow}, repeating-linear-gradient(180deg, #13161e 0 24px, #07080b 25px 28px)` };
};

/** Full-screen neon-sign landing with the walk-in. Adapted from the Gemini intro; uses the pre-keyed WebM (no per-frame canvas work). */
export default function Landing({ ready }: { ready: boolean }) {
  const [color, setColor] = useState<(typeof NEON)[number]>(NEON[1]);
  const [theme, setTheme] = useState<Theme>("glass");
  const [flicker, setFlicker] = useState(true);
  const [t, setT] = useState(0);
  const [videoOn, setVideoOn] = useState(() => canPlayAlphaVideo());
  const vid = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();

  const replay = () => { setT(0); const v = vid.current; if (v) { v.currentTime = 0; void v.play().catch(() => setVideoOn(false)); } };
  useEffect(() => { if (ready && videoOn && !reduced) void vid.current?.play().catch(() => setVideoOn(false)); }, [ready, videoOn, reduced]);
  // the walk-in replays every time the visitor scrolls back up to the intro, and pauses while it is off-screen
  useEffect(() => {
    if (!videoOn || reduced) return;
    const el = document.getElementById("intro"); if (!el) return;
    let away = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio < 0.15) { away = true; vid.current?.pause(); }
      else if (e.intersectionRatio > 0.6 && away) { away = false; setT(0); const v = vid.current; if (v) { v.currentTime = 0; void v.play().catch(() => setVideoOn(false)); } }
    }, { threshold: [0, 0.15, 0.6] });
    io.observe(el);
    return () => io.disconnect();
  }, [videoOn, reduced]);
  // image fallback (Safari / phones / reduced motion): advance the same timeline with a timer
  useEffect(() => {
    if (!ready || (videoOn && !reduced)) return;
    if (reduced) { setT(8); return; }
    const id = setInterval(() => setT((x) => Math.min(8, x + 0.25)), 250);
    return () => clearInterval(id);
  }, [ready, videoOn, reduced]);

  const go = () => document.getElementById("hero")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  const pill = (at: number) => `rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs font-medium text-slate-200 backdrop-blur-md transition-all duration-700 ${t > at ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`;

  return (
    <section id="intro" aria-label="Introduction" className="relative z-10 flex h-screen min-h-[640px] w-full select-none flex-col items-center justify-between overflow-hidden text-white" style={backdrop(theme, color.ambient)}>
      <style>{`@keyframes neonFlicker{0%,19%,21%,23%,25%,54%,56%,100%{opacity:1}20%,24%,55%{opacity:.78}22%{opacity:.92}} .neon-flicker{animation:neonFlicker 5.5s infinite} `}</style>
      <div className="pointer-events-none absolute inset-0 opacity-45" style={{ background: `radial-gradient(ellipse at 50% 38%, ${color.ambient} 0%, transparent 68%)` }} />
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(circle at 50% 45%, transparent 35%, rgba(3,5,10,.88) 100%)" }} />
      {/* Etched-circuit obsidian-slate corner traces */}
      <svg className="pointer-events-none absolute left-0 top-12 h-80 w-80 opacity-45" viewBox="0 0 320 320" fill="none" aria-hidden>
        <path d="M0 48 H92 L136 92 H235 M0 112 H62 L108 158 H195 M36 0 V74 L82 120 H155 M0 185 H42 L74 217 H125" stroke="#00F5FF" strokeWidth="1.15" />
        <circle cx="235" cy="92" r="3.5" fill="#00F5FF" /><circle cx="195" cy="158" r="3" fill="#00F5FF" /><circle cx="155" cy="120" r="2.5" fill="#00F5FF" /><circle cx="125" cy="217" r="2.5" fill="#00F5FF" />
      </svg>
      <svg className="pointer-events-none absolute bottom-8 right-0 h-80 w-80 rotate-180 opacity-45" viewBox="0 0 320 320" fill="none" aria-hidden>
        <path d="M0 48 H92 L136 92 H235 M0 112 H62 L108 158 H195 M36 0 V74 L82 120 H155 M0 185 H42 L74 217 H125" stroke="#00F5FF" strokeWidth="1.15" />
        <circle cx="235" cy="92" r="3.5" fill="#00F5FF" /><circle cx="195" cy="158" r="3" fill="#00F5FF" /><circle cx="155" cy="120" r="2.5" fill="#00F5FF" /><circle cx="125" cy="217" r="2.5" fill="#00F5FF" />
      </svg>

      <div className="relative z-30 flex w-full items-center justify-between px-6 pt-20">
        <div className="hidden items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-400 sm:flex"><span className="inline-block h-2 w-2 animate-ping rounded-full" style={{ backgroundColor: color.mid }} /><span>NS-Vandana // Neon rig</span></div>
        <div className="ml-auto flex items-center gap-1 rounded-full border border-white/10 bg-black/50 p-1 backdrop-blur-md" role="group" aria-label="Backdrop">
          {(["wood", "brick", "glass", "rooftop"] as Theme[]).map((x) => <button key={x} aria-pressed={theme === x} onClick={() => setTheme(x)} className={`rounded-full px-3 py-1 text-xs uppercase tracking-wider transition ${theme === x ? "bg-white/15 font-semibold text-white" : "text-slate-400 hover:text-white"}`}>{x}</button>)}
        </div>
      </div>

      <div className="relative z-20 mt-2 sm:mt-4 flex flex-col items-center px-4">
        <p className="mb-2 pl-[.55em] text-sm font-medium uppercase tracking-[.55em] text-slate-200/90 sm:text-base md:text-lg" style={{ fontFamily: "Montserrat, sans-serif", textShadow: `0 2px 14px rgba(0,0,0,.9), 0 0 18px ${color.ambient}` }}>Hi, I'm</p>
        <h1 className={`whitespace-nowrap text-[clamp(3.25rem,13vw,4.75rem)] font-normal leading-none sm:text-[7.25rem] lg:text-[9.25rem] ${flicker ? "neon-flicker" : ""}`} style={{ fontFamily: "'Alex Brush', 'Great Vibes', cursive", letterSpacing: "0.02em", color: color.core, textShadow: `0 0 3px ${color.core}, 0 0 10px ${color.mid}, 0 0 22px ${color.mid}, 0 0 42px ${color.outer}` }}>Vandana. N.S</h1>
        <svg className="pointer-events-none -mt-2 h-10 w-64 overflow-visible sm:w-80" viewBox="0 0 320 60" fill="none" aria-hidden><path d="M 92 4 C 102 46, 155 52, 178 26 C 194 8, 210 38, 224 58" stroke="#08090c" strokeWidth="3.5" strokeLinecap="round" /><path d="M 92 4 C 102 46, 155 52, 178 26 C 194 8, 210 38, 224 58" stroke="rgba(255,255,255,.12)" strokeWidth="1" strokeLinecap="round" /></svg>
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-x-8 lg:gap-x-14">
          <span className={pill(1.2)}>AI &amp; BI Engineer · Ex-Amazon</span>
          <span className={pill(2.8)}>9-Tool AI Guardrails · Power BI &amp; SQL</span>
          <span className={pill(4.4)}>+40% GenAI Lift · 250K+ RLHF</span>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[64vh] overflow-hidden">
        {videoOn && !reduced ? (
          <video ref={vid} src="video/hero-walk.webm" muted playsInline preload="auto" onTimeUpdate={(e) => setT(e.currentTarget.currentTime)} onError={() => setVideoOn(false)}
            className="absolute bottom-0 h-full w-auto max-w-none" style={{ left: `calc(50% - ${(END_X * FRAME_VH * ASPECT).toFixed(2)}vh)`, filter: "drop-shadow(0 0 6px rgba(0, 245, 255, 0.08))" }} />
        ) : (
          <img src="assets/hero.png" alt="" className="absolute bottom-44 left-1/2 h-[34%] w-auto -translate-x-1/2 transition-opacity duration-700 sm:bottom-36 sm:h-[40%] md:bottom-0 md:h-[88%]" style={{ opacity: ready ? 1 : 0, filter: "drop-shadow(0 0 6px rgba(0, 245, 255, 0.08))" }} />
        )}
      </div>

      <div className={`absolute bottom-32 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap transition-all duration-700 md:bottom-[30%] md:left-auto md:right-[10%] md:translate-x-0 ${t >= 5 ? "translate-y-0 opacity-100" : "translate-y-1 opacity-95"}`}>
        <button onClick={go} className="group flex items-center gap-3 rounded-full border border-white/20 bg-black/65 px-7 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-xl transition hover:bg-black/85 sm:text-base " style={{ boxShadow: `0 0 28px ${color.ambient}` }}>
          <span>Step into my portfolio</span><span className="transition-transform group-hover:translate-y-1" aria-hidden>↓</span>
        </button>
      </div>

      <div className="relative z-30 mt-auto flex w-full items-center justify-start gap-2 px-4 pb-3 pr-40 sm:px-6 sm:pb-8 md:justify-between md:pr-6">
        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-black/55 px-3 py-1.5 backdrop-blur-md sm:flex">
          {NEON.map((p) => <button key={p.name} title={p.name} aria-label={p.name} onClick={() => setColor(p)} className={`h-5 w-5 rounded-full transition-transform ${color.name === p.name ? "scale-125 ring-2 ring-white" : "opacity-75 hover:opacity-100"}`} style={{ backgroundColor: p.mid }} />)}
          <span className="mx-1 h-4 w-px bg-white/15" />
          <button onClick={() => setFlicker((f) => !f)} className="px-2 text-xs text-slate-300 hover:text-white">Flicker: {flicker ? "ON" : "OFF"}</button>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button onClick={replay} className="rounded-full border border-white/10 bg-black/55 px-3.5 py-1.5 text-xs text-slate-300 backdrop-blur-md transition hover:bg-white/10 hover:text-white">↻ Replay walk</button>
          <button onClick={go} className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white/20">Skip intro →</button>
        </div>
      </div>
    </section>
  );
}
