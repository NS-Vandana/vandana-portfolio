import { useEffect, useRef, useState } from "react";

export default function MobilePreloader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [morphing, setMorphing] = useState(false);
  const doneRef = useRef(false);
  const vidRef = useRef<HTMLVideoElement>(null);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setPct(100);
    setMorphing(true);
    onDone();
  };

  const ensurePlay = () => {
    const v = vidRef.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    if (v.paused) {
      void v.play().catch(() => {});
    }
  };

  useEffect(() => {
    ensurePlay();
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const el = vidRef.current;
      if (el && el.duration && isFinite(el.duration) && el.duration > 0) {
        const p = Math.min(99, Math.round((el.currentTime / el.duration) * 100));
        setPct((prev) => Math.max(prev, p));
      } else {
        const p = Math.min(95, Math.round(((now - start) / 3800) * 95));
        setPct((prev) => Math.max(prev, p));
      }
      if (!doneRef.current) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);

    const safety = window.setTimeout(finish, 5000);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(safety);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      role="status"
      aria-label="Loading Vandana N.S portfolio"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-[#03060e] px-6 pb-12 pt-14 text-center transition-all duration-600 ease-out ${
        morphing ? "pointer-events-none scale-105 opacity-0" : "scale-100 opacity-100"
      }`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(255, 42, 133, 0.16), rgba(56, 189, 248, 0.08) 45%, #03060e 78%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.36em] text-sky-300/80">
          INITIALIZING PORTFOLIO
        </span>
        <h2
          style={{ textShadow: "0 0 18px rgba(56, 189, 248, 0.45)" }}
          className="mt-1.5 font-display text-3xl font-bold tracking-wider text-white"
        >
          VANDANA<span className="text-sky-400">.</span>NS
        </h2>
        <div className="mt-3 h-1 w-44 overflow-hidden rounded-full bg-slate-800/90">
          <div
            style={{ width: `${pct}%` }}
            className="h-full rounded-full bg-gradient-to-r from-sky-400 via-pink-400 to-violet-400 transition-all duration-75"
          />
        </div>
        <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.26em] text-slate-400">
          Loading {pct}%
        </p>
      </div>

      <div className="relative z-10 my-auto flex w-full items-center justify-center">
        <div
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 68% 68% at 50% 50%, #000 52%, transparent 96%)",
            maskImage:
              "radial-gradient(ellipse 68% 68% at 50% 50%, #000 52%, transparent 96%)",
          }}
          className="relative flex w-full max-w-[320px] items-center justify-center overflow-hidden"
        >
          <video
            ref={vidRef}
            src="assets/intro-bird.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            onLoadedData={ensurePlay}
            onCanPlay={ensurePlay}
            onEnded={finish}
            onError={finish}
            className="h-auto w-full object-contain mix-blend-screen"
          />
        </div>
      </div>

      <div className="relative z-10">
        <button
          type="button"
          onClick={finish}
          className="rounded-full border border-slate-700/80 bg-[#070d1a]/85 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-slate-300 transition hover:border-sky-400 hover:text-white"
        >
          Skip intro {"→"}
        </button>
      </div>
    </div>
  );
}
