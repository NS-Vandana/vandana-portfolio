import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import MobilePreloader from "./MobilePreloader";
import MobileLanding from "./MobileLanding";
import MobileStage from "./MobileStage";
import ScrollProgress from "./ScrollProgress";
import AskVandana from "./AskVandana";
import { About, Contact, Exit, Experience, Hero, Impact, Toolkit, Work } from "./Sections";
import { useReducedMotion } from "../hooks";
import { RoleProvider } from "../role";
import "../mobile.css";

function StagePose({
  src,
  videoSrc,
  active = true,
  replayKey = 0,
}: {
  src: string;
  videoSrc?: string;
  active?: boolean;
  replayKey?: number;
}) {
  const [vidError, setVidError] = useState(false);
  const [inView, setInView] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const vRef = useRef<HTMLVideoElement>(null);

  const playVid = useCallback(() => {
    const v = vRef.current;
    if (!v || !videoSrc || vidError || !active) return;
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    if (v.readyState === 0) {
      v.load();
    }
    if (v.paused) {
      void v.play().catch(() => {});
    }
  }, [videoSrc, vidError, active]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box || !videoSrc || vidError || !active) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setInView(visible);
        const v = vRef.current;
        if (!v) return;
        if (visible) {
          playVid();
        } else if (!v.paused) {
          v.pause();
        }
      },
      { rootMargin: "220px 0px", threshold: 0.05 }
    );
    io.observe(box);
    return () => io.disconnect();
  }, [videoSrc, vidError, active, replayKey, playVid]);

  useEffect(() => {
    if (inView && active) playVid();
  }, [inView, active, replayKey, playVid]);

  const softMask = "linear-gradient(180deg, #000 64%, rgba(0,0,0,0.82) 82%, transparent 100%)";

  return (
    <div ref={boxRef} className="pointer-events-none relative mx-auto -mb-2 mt-3 flex w-full justify-center overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 bottom-0 top-6 rounded-full opacity-75 blur-2xl"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(56, 189, 248, 0.22), rgba(255, 42, 133, 0.08) 55%, transparent 75%)",
        }}
      />
      {active && videoSrc && !vidError ? (
        <video
          key={`${videoSrc}-${replayKey}`}
          ref={vRef}
          src={videoSrc}
          poster={src}
          loop
          muted
          playsInline
          preload={inView ? "auto" : "metadata"}
          onLoadedData={playVid}
          onCanPlay={playVid}
          onError={() => setVidError(true)}
          style={{ WebkitMaskImage: softMask, maskImage: softMask }}
          className="relative z-10 h-[42dvh] max-h-[360px] w-auto object-contain object-bottom drop-shadow-[0_12px_28px_rgba(56,189,248,0.24)]"
        />
      ) : (
        <img
          src={src}
          alt=""
          loading="eager"
          style={{ WebkitMaskImage: softMask, maskImage: softMask }}
          className="relative z-10 h-[42dvh] max-h-[360px] w-auto object-contain object-bottom drop-shadow-[0_12px_28px_rgba(56,189,248,0.22)]"
        />
      )}
    </div>
  );
}

export default function MobileApp() {
  // SAFETY_UNLOCK_MS: guarantee mobile intro/preloader clears even if video streams stall over tunnel
  useEffect(() => {
    const t = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>("[data-mobile-curtain], .mobile-curtain").forEach((el) => {
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
      });
    }, 2200);
    return () => clearTimeout(t);
  }, []);
  const [ready, setReady] = useState(false);
  const [hidePreloader, setHidePreloader] = useState(false);
  const [heroReplayKey, setHeroReplayKey] = useState(0);
  const main = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const done = useCallback(() => {
    try { sessionStorage.setItem("intro", "1"); } catch { /* storage blocked */ }
    document.body.classList.add("app-ready"); setReady(true);
    window.setTimeout(() => setHidePreloader(true), 600);
  }, []);

  useEffect(() => {
    const resumeVisible = () => {
      document.querySelectorAll("video").forEach((v) => {
        const rect = v.getBoundingClientRect();
        const nearScreen = rect.bottom > -150 && rect.top < window.innerHeight + 150;
        if (nearScreen && v.paused) {
          v.muted = true;
          v.defaultMuted = true;
          v.playsInline = true;
          void v.play().catch(() => {});
        }
      });
    };
    window.addEventListener("touchstart", resumeVisible, { passive: true });
    window.addEventListener("scroll", resumeVisible, { passive: true });
    return () => {
      window.removeEventListener("touchstart", resumeVisible);
      window.removeEventListener("scroll", resumeVisible);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) =>
          gsap.from(el, {
            y: 16,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 92%" },
          })
        );
      }
    }, main);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <RoleProvider>
      <div className="mobile-shell relative min-h-screen w-full overflow-x-hidden bg-[#050912] text-slate-100">
        <ScrollProgress />
        {!hidePreloader && <MobilePreloader onDone={done} />}
        <MobileStage />

        <header className="fixed inset-x-0 top-0 z-40 px-3 pt-2.5">
          <nav
            aria-label="Mobile Primary"
            className="mx-auto flex items-center justify-between rounded-full border border-sky-400/25 bg-[#060c18]/90 px-4 py-2 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.65)]"
          >
            <a href="#intro" className="font-display text-lg font-bold tracking-wide text-white">
              VANDANA<span className="text-sky-400">.</span>NS
            </a>
            <a
              href="#contact"
              className="btn-aurora-glass rounded-full px-3.5 py-1 text-xs font-semibold"
            >
              Hire Me
            </a>
          </nav>
        </header>

        <MobileLanding
          ready={ready}
          onEnterMain={() => setHeroReplayKey((k) => k + 1)}
        />

        <main ref={main} className="relative z-10 pt-14">
          <StagePose src="assets/hero.png" videoSrc="video/present-full.webm" active={ready} replayKey={heroReplayKey} />
          <Hero />

          <StagePose src="assets/about.png" />
          <About />

          <StagePose src="assets/work.png" />
          <Work />

          <StagePose src="assets/toolkit.png" />
          <Toolkit />

          <StagePose src="assets/achievements.png" />
          <Impact />

          <StagePose src="assets/experience.png" />
          <Experience />

          <StagePose src="assets/contact.png" />
          <Contact />
          <Exit />

          <footer className="px-4 py-7 text-center text-[11px] text-slate-400">
            {"Â©"} 2026 Vandana N.S {"Â·"} build 21-Nov-2026 {"Â·"} glitch-free
          </footer>
        </main>

        {ready && <AskVandana />}
      </div>
    </RoleProvider>
  );
}

