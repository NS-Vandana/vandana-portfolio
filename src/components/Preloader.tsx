import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "../hooks";

/** Full-screen phoenix bird video (desktop + mobile) -> direct cyan-glow crossfade into 3D avatar walk-in. */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const birdVid = useRef<HTMLVideoElement>(null);
  const completed = useRef(false);
  const reduced = useReducedMotion();
  const [needsTap, setNeedsTap] = useState(false);
  const [vidPlaying, setVidPlaying] = useState(false);

  const revealWalkIn = (instant = false) => {
    if (completed.current) return;
    completed.current = true;
    onDone();

    if (instant || reduced) {
      if (root.current) root.current.style.display = "none";
      return;
    }

    gsap.to(root.current, {
      opacity: 0,
      duration: 0.9,
      ease: "power2.inOut",
      onComplete: () => {
        if (root.current) root.current.style.display = "none";
      },
    });
  };

  useEffect(() => {
    if (reduced) {
      revealWalkIn(true);
      return;
    }

    const img = new Image();
    img.src = "assets/hero.png";

    const v = birdVid.current;
    if (v) {
      v.muted = true;
      v.defaultMuted = true;
      v.setAttribute("playsinline", "");
      v.setAttribute("webkit-playsinline", "");
      v.currentTime = 0;
      const p = v.play();
      if (p !== undefined) {
        p.catch(() => {
          // Mobile Low-Power / Data-Saver blocked autoplay: show tap prompt instead of silently skipping
          setNeedsTap(true);
        });
      }
    }

    const hardFallback = window.setTimeout(() => revealWalkIn(false), 10000);
    return () => window.clearTimeout(hardFallback);
  }, [reduced]);

  const handleTimeUpdate = () => {
    const v = birdVid.current;
    if (!v || !Number.isFinite(v.duration) || v.duration <= 0 || completed.current) return;
    if (v.duration - v.currentTime <= 0.95) {
      revealWalkIn(false);
    }
  };

  const handleContainerClick = () => {
    const v = birdVid.current;
    if (needsTap && v) {
      setNeedsTap(false);
      void v.play().catch(() => revealWalkIn(true));
      return;
    }
    revealWalkIn(true);
  };

  if (reduced) return null;

  return (
    <div
      ref={root}
      onClick={handleContainerClick}
      className="fixed inset-0 z-50 h-[100dvh] w-screen overflow-hidden bg-[#000911]"
    >
      <video
        ref={birdVid}
        src="assets/intro-bird.mp4"
        
        autoPlay
        muted
        playsInline
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => revealWalkIn(false)}
        onError={() => revealWalkIn(true)}
        className={`h-full w-full object-cover opacity-100`}
      />
      {needsTap && (
        <div className="pointer-events-none fixed inset-0 flex items-center justify-center bg-black/40">
          <span className="rounded-full border border-cyan-400/60 bg-black/75 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-cyan-200">
            Tap to launch intro
          </span>
        </div>
      )}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          revealWalkIn(true);
        }}
        className="tag fixed bottom-6 right-5 z-30 rounded-full border border-slate-700/70 bg-black/70 px-4 py-2 !text-slate-200 hover:border-cyan-400 hover:!text-cyan-200 sm:bottom-8 sm:right-8"
      >
        Skip intro ?
      </button>
    </div>
  );
}
