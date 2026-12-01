import { useEffect, useRef, useState } from "react";

type Theme = "wood" | "brick" | "glass" | "rooftop";
const NEON = [
  { name: "Amber Glow", core: "#FFF4E6", mid: "#FF9E44", outer: "#FF5500", ambient: "rgba(255,110,30,.25)" },
  { name: "Electric Cyan", core: "#E0FFFF", mid: "#00F5FF", outer: "#0088FF", ambient: "rgba(0,245,255,.22)" },
  { name: "Cyber Magenta", core: "#FFE6F2", mid: "#FF2A85", outer: "#B8005C", ambient: "rgba(255,42,133,.22)" },
  { name: "Neural Violet", core: "#F3E8FF", mid: "#A855F7", outer: "#6B21A8", ambient: "rgba(168,85,247,.22)" },
] as const;

const END_X = 0.78;

const mobileBackdrop = (t: Theme, ambient: string): React.CSSProperties => {
  const glow = `radial-gradient(circle at 50% 42%, ${ambient}, transparent 65%)`;
  if (t === "brick")
    return {
      backgroundColor: "#0c0d12",
      backgroundImage: `${glow}, repeating-linear-gradient(0deg, rgba(0,0,0,.65) 0 2px, transparent 2px 28px), repeating-linear-gradient(90deg, rgba(0,0,0,.5) 0 2px, transparent 2px 58px)`,
    };
  if (t === "rooftop")
    return {
      backgroundColor: "#05070d",
      backgroundImage: `${glow}, linear-gradient(180deg, #04060b 0%, #0b1120 75%, #07090f 100%)`,
    };
  if (t === "wood")
    return {
      backgroundColor: "#0d0f14",
      backgroundImage: `${glow}, repeating-linear-gradient(180deg, #13161e 0 24px, #07080b 25px 28px)`,
    };
  return {
    backgroundColor: "#000911",
    backgroundImage: `${glow}, radial-gradient(ellipse 85% 30% at 50% 95%, rgba(0,245,255,.16), transparent 72%), linear-gradient(rgba(0,245,255,.065) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,.065) 1px, transparent 1px)`,
    backgroundSize: "100% 100%, 100% 100%, 48px 48px, 48px 48px",
  };
};

export default function MobileLanding({
  ready = true,
  onEnterMain,
}: {
  ready?: boolean;
  onEnterMain?: () => void;
}) {
  const [color, setColor] = useState<(typeof NEON)[number]>(NEON[2]);
  const [theme, setTheme] = useState<Theme>("glass");
  const [videoFailed, setVideoFailed] = useState(false);
  const [beat, setBeat] = useState(0);
  const [walkFinished, setWalkFinished] = useState(false);
  const walkRef = useRef<HTMLVideoElement>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  const revealProfileCta = () => {
    setBeat(3);
    setWalkFinished(true);
    if (fallbackTimerRef.current) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  };

  const playWalk = () => {
    setBeat(0);
    setWalkFinished(false);
    if (fallbackTimerRef.current) window.clearTimeout(fallbackTimerRef.current);

    const v = walkRef.current;
    if (v && !videoFailed) {
      v.muted = true;
      v.defaultMuted = true;
      v.playsInline = true;
      if (v.readyState < 2) v.load();
      v.currentTime = 0;
      void v.play().catch(() => {
        window.setTimeout(() => void v.play().catch(() => {}), 120);
      });
    }

    window.setTimeout(() => setBeat(1), 350);
    window.setTimeout(() => setBeat(2), 950);
    fallbackTimerRef.current = window.setTimeout(revealProfileCta, 3400);
  };

  useEffect(() => {
    if (ready) playWalk();
    return () => {
      if (fallbackTimerRef.current) window.clearTimeout(fallbackTimerRef.current);
    };
  }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const el = document.getElementById("intro");
    if (!el || videoFailed) return;
    let away = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio < 0.15) {
          away = true;
          walkRef.current?.pause();
        } else if (e.intersectionRatio > 0.6 && away) {
          away = false;
          playWalk();
        }
      },
      { threshold: [0, 0.15, 0.6] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [videoFailed]); // eslint-disable-line react-hooks/exhaustive-deps

  const signShadow = `0 0 8px ${color.core}, 0 0 22px ${color.mid}, 0 0 46px ${color.outer}`;

  return (
    <section
      id="intro"
      aria-label="Welcome"
      style={mobileBackdrop(theme, color.ambient)}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-4 pb-16 pt-24 text-center"
    >
      <div className="relative z-20 mt-1 flex items-center gap-1 rounded-full border border-slate-700/70 bg-black/60 p-1 text-[10px] font-semibold uppercase tracking-wider text-slate-300">
        {(["wood", "brick", "glass", "rooftop"] as Theme[]).map((th) => (
          <button
            key={th}
            type="button"
            onClick={() => setTheme(th)}
            className={`rounded-full px-2.5 py-1 transition ${
              theme === th ? "bg-slate-700/90 text-white" : "text-slate-400"
            }`}
          >
            {th}
          </button>
        ))}
      </div>

      <div className="relative z-20 flex flex-col items-center">
        <p className="mb-0.5 text-[10px] font-semibold uppercase tracking-[0.38em] text-slate-300">
          HI, I&apos;M
        </p>
        <h1
          style={{
            fontFamily: "'Great Vibes', 'Brush Script MT', cursive",
            color: color.core,
            textShadow: signShadow,
          }}
          className={`text-5xl font-normal leading-tight tracking-wide transition-opacity duration-500 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        >
          Vandana. N.S
        </h1>

        <div className="mt-1 flex items-center gap-2.5">
          {NEON.map((n) => (
            <button
              key={n.name}
              type="button"
              aria-label={n.name}
              onClick={() => setColor(n)}
              style={{ backgroundColor: n.mid, boxShadow: color.name === n.name ? `0 0 10px ${n.mid}` : "none" }}
              className={`h-3 w-3 rounded-full transition-transform ${
                color.name === n.name ? "scale-125 ring-2 ring-white" : "opacity-75"
              }`}
            />
          ))}
        </div>

        <div className="mt-2 flex flex-col items-center gap-1 text-[11px] font-medium text-slate-200">
          <span
            className={`rounded-full border border-cyan-400/25 bg-black/55 px-3 py-0.5 transition-all duration-400 ${
              beat >= 1 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
          >
            AI &amp; BI Engineer {"·"} Ex-Amazon
          </span>
          <span
            className={`rounded-full border border-cyan-400/25 bg-black/55 px-3 py-0.5 transition-all duration-400 ${
              beat >= 2 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
          >
            Deterministic AI Guardrails {"·"} Power BI &amp; SQL
          </span>
          <span
            className={`rounded-full border border-cyan-400/25 bg-black/55 px-3 py-0.5 transition-all duration-400 ${
              beat >= 3 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
          >
            +40% GenAI Lift {"·"} 250K+ RLHF {"·"} UAE Ready
          </span>
        </div>
      </div>

      {/* Larger zoomed-in walking avatar closing the middle gap */}
      <div className="relative z-10 -my-2 flex w-full flex-1 items-end justify-center overflow-hidden">
        {!videoFailed ? (
          <div
            style={{
              height: "47dvh",
              maxHeight: "420px",
              aspectRatio: "16 / 9",
              transform: `translateX(${(0.5 - END_X) * 100}%) scale(1.12)`,
              transformOrigin: "bottom center",
            }}
            className="shrink-0"
          >
            <video
              ref={walkRef}
              src="video/hero-walk.webm"
              poster="assets/hero.png"
              autoPlay
              muted
              playsInline
              preload="auto"
              onEnded={revealProfileCta}
              onError={() => {
                setVideoFailed(true);
                revealProfileCta();
              }}
              style={{
                WebkitMaskImage: "linear-gradient(180deg, #000 86%, transparent 100%)",
                maskImage: "linear-gradient(180deg, #000 86%, transparent 100%)",
              }}
              className="h-full w-full object-contain object-bottom drop-shadow-[0_10px_28px_rgba(0,240,255,0.32)]"
            />
          </div>
        ) : (
          <img
            src="assets/hero.png"
            alt="Vandana N.S"
            className="h-[45dvh] max-h-[400px] w-auto object-contain object-bottom drop-shadow-[0_10px_28px_rgba(0,240,255,0.32)]"
          />
        )}
      </div>

      <div className="relative z-30 flex min-h-[38px] w-full items-center justify-between px-1">
        <button
          type="button"
          onClick={playWalk}
          className={`text-[11px] font-medium text-slate-300 underline-offset-4 transition-opacity duration-500 hover:text-cyan-300 ${
            walkFinished ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          Replay walk
        </button>
        <a
          href="#hero"
          onClick={() => onEnterMain?.()}
          className={`inline-flex items-center gap-1.5 rounded-full border border-cyan-400/70 bg-[#050b16]/95 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_26px_rgba(0,245,255,0.45)] transition-all duration-500 ease-out active:scale-95 ${
            walkFinished
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none translate-y-4 scale-90 opacity-0"
          }`}
        >
          <span>Skip to profile</span>
          <span className="text-cyan-300">{"↓"}</span>
        </a>
        <span className="w-16" aria-hidden />
      </div>
    </section>
  );
}
