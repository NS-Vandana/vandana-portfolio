import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { loopScenes, scenes, type Scene } from "../data";
import { useReducedMotion } from "../hooks";
import PresentClip from "./PresentClip";
import { canPlayAlphaVideo } from "./Landing";

/** Per-scene transparent clips. `once` clips play from the start each time their section is entered, then hold the last frame. */
const clips: Record<string, { src: string; poster: string; h: string; once?: boolean; rest?: number; dip?: boolean }> = {
  hero: { src: "video/present-full.webm", poster: "video/present-poster.png", h: "h-[40vh] opacity-95 md:opacity-100 md:h-[64vh]", once: true, rest: 3, dip: true },
  work: { src: "video/present-full.webm", poster: "video/present-poster.png", h: "h-[42vh] opacity-25 md:opacity-100 md:h-[66vh]", once: true, rest: 3, dip: true },
  achievements: { src: "video/present-full.webm", poster: "video/present-poster.png", h: "h-[42vh] opacity-25 md:opacity-100 md:h-[66vh]", once: true, rest: 3, dip: true },
  exit: { src: "video/signoff-full.webm", poster: "video/signoff-poster.png", h: "h-[44vh] md:h-[68vh]", once: true, rest: 1, dip: false },
};
const edgeFade = "linear-gradient(to right,#000 88%,transparent),linear-gradient(to bottom,#000 82%,transparent)";

/** Floating glass icon tiles around the hero character (decorative). */
function HeroFloaters({ active }: { active: boolean }) {
  const tile = "holo absolute flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-indigo-200 shadow-[0_0_24px_rgba(56,189,248,.25)] backdrop-blur-md";
  const svg = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <div aria-hidden className="absolute inset-0 hidden transition-opacity duration-700 md:block" style={{ opacity: active ? 1 : 0 }}>
      <div className={tile} style={{ left: "63%", top: "18%" }}><svg {...svg}><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg></div>
      <div className={tile} style={{ left: "91%", top: "17%", animationDelay: "1s" }}><svg {...svg}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg></div>
      <div className={tile} style={{ left: "93.5%", top: "33%", animationDelay: "2s" }}><svg {...svg}><path d="M21 12A9 9 0 1 1 12 3v9z" /><path d="M16 3.5A9 9 0 0 1 21 8h-5z" /></svg></div>
      <div className={tile} style={{ left: "90%", top: "49%", animationDelay: "3s" }}><svg {...svg}><polyline points="3 17 9 11 13 15 21 7" /><polyline points="15 7 21 7 21 13" /></svg></div>
      <div className={tile} style={{ left: "62%", top: "66%", animationDelay: "1.6s" }}><svg {...svg}><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></svg></div>
    </div>
  );
}

/** Lightweight drifting-node constellation. Skipped for reduced motion. */
function NeuralField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, g = c.getContext("2d")!; let w = 0, h = 0, id = 0;
    const N = innerWidth < 768 ? 28 : 56;
    const pts = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 2e-4, vy: (Math.random() - 0.5) * 2e-4 }));
    const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; };
    const draw = () => {
      g.clearRect(0, 0, w, h);
      pts.forEach((p) => { p.x = (p.x + p.vx + 1) % 1; p.y = (p.y + p.vy + 1) % 1; });
      for (let i = 0; i < N; i++) { const a = pts[i];
        g.fillStyle = "rgba(56,189,248,.55)"; g.beginPath(); g.arc(a.x * w, a.y * h, 1.6, 0, 7); g.fill();
        for (let j = i + 1; j < N; j++) { const b = pts[j], d = Math.hypot((a.x - b.x) * w, (a.y - b.y) * h);
          if (d < 150) { g.strokeStyle = `rgba(56,189,248,${(1 - d / 150) * 0.18})`; g.beginPath(); g.moveTo(a.x * w, a.y * h); g.lineTo(b.x * w, b.y * h); g.stroke(); } } }
      id = requestAnimationFrame(draw);
    };
    size(); addEventListener("resize", size); draw();
    return () => { cancelAnimationFrame(id); removeEventListener("resize", size); };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 opacity-60" />;
}

export default function Stage({ scene }: { scene: Scene }) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [videoOn, setVideoOn] = useState(true);

  useEffect(() => {
    if (reduced || !matchMedia("(hover:hover)").matches) return;
    const move = (e: MouseEvent) => {
      const px = e.clientX / innerWidth - 0.5, py = e.clientY / innerHeight - 0.5;
      gsap.to(".scene-img", { x: px * 16, y: py * 10, duration: 1.2, ease: "power2.out", overwrite: "auto" });
      gsap.to(".bgl", { x: px * -24, y: py * -14, scale: 1.06, duration: 1.6, ease: "power2.out", overwrite: "auto" });
    };
    addEventListener("mousemove", move);
    return () => removeEventListener("mousemove", move);
  }, [reduced]);

  // only the active scene's clip plays; "once" clips restart from the first frame when their section is entered
  useEffect(() => {
    if (!videoOn || reduced) return;
    root.current?.querySelectorAll<HTMLVideoElement>("video[data-scene]").forEach((v) => {
      if (v.dataset.scene === scene) { if (v.dataset.once === "1") v.currentTime = 0; void v.play().catch(() => {}); } else v.pause();
    });
  }, [scene, videoOn, reduced]);

  return (
    <div ref={root} className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="bgl absolute inset-0 bg-cover bg-center opacity-55 md:hidden" style={{ backgroundImage: "url(assets/bg-mobile.jpg)" }} />
      <div className="bgl absolute inset-0 hidden bg-cover bg-center opacity-60 md:block" style={{ backgroundImage: "url(assets/bg-desktop.jpg)" }} />
      <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(56,189,248,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(56,189,248,.05) 1px,transparent 1px)", backgroundSize: "56px 56px", maskImage: "radial-gradient(ellipse at 70% 50%,#000 20%,transparent 75%)", WebkitMaskImage: "radial-gradient(ellipse at 70% 50%,#000 20%,transparent 75%)" }} />
      {!reduced && typeof window !== "undefined" && window.innerWidth >= 768 && <NeuralField />}
      {/* soft backlight behind the character so the navy blazer separates from the dark background */}
      <div aria-hidden className="absolute right-[0%] top-[4%] hidden h-[92vh] w-[52vw] md:block" style={{ background: "radial-gradient(ellipse at 52% 46%, rgba(120,235,225,.30), rgba(99,102,241,.15) 42%, transparent 70%)" }} />
      <div className="scan absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-sky-400 to-transparent opacity-30" style={{ animation: "scan 7s linear infinite" }} />
      <div className="absolute inset-0 flex items-start justify-center pt-14 md:items-center md:justify-end md:pt-0 md:pr-[6vw]">
        {scenes.map((s) => (
          <div key={s} className="absolute inset-0 flex items-start justify-center pt-14 transition-[opacity,transform] duration-700 md:items-center md:justify-end md:pt-0 md:pr-[6vw]" style={{ opacity: scene === s ? 1 : 0, transform: scene === s ? "scale(1)" : "scale(.98)" }}>
            {clips[s] && videoOn && !reduced ? (
              clips[s].once ? <PresentClip active={scene === s} src={clips[s].src} poster={clips[s].poster} h={clips[s].h} rest={clips[s].rest} dip={clips[s].dip} mask={edgeFade} onError={() => setVideoOn(false)} /> : <video data-scene={s} data-once={clips[s].once ? "1" : undefined} className={`scene-img ${clips[s].h} w-auto object-contain drop-shadow-[0_0_40px_rgba(56,189,248,.25)]`} style={{ WebkitMaskImage: edgeFade, maskImage: edgeFade, WebkitMaskComposite: "source-in", maskComposite: "intersect" }}
                src={clips[s].src} poster={clips[s].once ? undefined : `assets/${s}.png`} muted loop={!clips[s].once} playsInline preload="auto" onError={() => setVideoOn(false)} />
            ) : (
              <img className={`breathe scene-img h-[44vh] max-h-[880px] w-auto object-contain drop-shadow-[0_0_40px_rgba(56,189,248,.25)] md:h-[82vh] md:opacity-100 opacity-85 md:opacity-95`}
                src={`assets/${s}.png`} alt=""
                style={s === "toolkit" ? { WebkitMaskImage: edgeFade, maskImage: edgeFade } : undefined} />
            )}
          </div>
        ))}
      </div>
      <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-ink/85 via-ink/45 to-transparent md:w-2/3 md:from-ink md:via-ink/75 md:to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
      <HeroFloaters active={scene === "hero"} />
    </div>
  );
}
