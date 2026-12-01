import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollProgress from "./components/ScrollProgress";
import AskVandana from "./components/AskVandana";
import { About, Contact, Exit, Experience, Hero, Impact, Toolkit, Work } from "./components/Sections";
import { type Scene } from "./data";
import { useReducedMotion } from "./hooks";
import { RoleProvider } from "./role";

import MobileApp from "./components/MobileApp";
import Preloader from "./components/Preloader";
const Landing = lazy(() => import("./components/Landing"));
const Stage = lazy(() => import("./components/Stage"));

gsap.registerPlugin(ScrollTrigger);
const nav = [["about", "About"], ["work", "Projects"], ["toolkit", "Toolkit"], ["impact", "Achievements"], ["experience", "Experience"], ["contact", "Contact"]];

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return isMobile;
}

export default function App() {
  const isMobile = useIsMobile();
  const [ready, setReady] = useState(false);
  const [hidePreloader, setHidePreloader] = useState(false);
  const [scene, setScene] = useState<Scene>("about");
  const [active, setActive] = useState("");
  const main = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const done = useCallback(() => {
    try { sessionStorage.setItem("intro", "1"); } catch { /* storage blocked */ }
    document.body.classList.add("app-ready"); setReady(true); window.setTimeout(() => setHidePreloader(true), 950);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("main section[data-scene]").forEach((s) =>
        ScrollTrigger.create({
          trigger: s,
          start: s.id === "exit" ? "top 88%" : "top 55%",
          end: "bottom 40%",
          onEnter: () => setScene(s.dataset.scene as Scene),
          onEnterBack: () => setScene(s.dataset.scene as Scene),
        })
      );
      gsap.utils.toArray<HTMLElement>("main section[id]").forEach((s) =>
        ScrollTrigger.create({
          trigger: s,
          start: "top 50%",
          end: "bottom 50%",
          onToggle: (t) => { if (t.isActive) setActive(s.id); },
        })
      );
      if (!reduced) {
        gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) =>
          gsap.from(el, {
            y: 32,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          })
        );
      }
    }, main);
    const onBottom = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 140) {
        setScene("exit");
      }
    };
    window.addEventListener("scroll", onBottom, { passive: true });
    return () => { window.removeEventListener("scroll", onBottom); ctx.revert(); };
  }, [reduced, isMobile]);

  if (isMobile) {
    return (
      <Suspense fallback={<div className="min-h-screen w-full bg-[#03060e]" />}>
        <MobileApp />
      </Suspense>
    );
  }

  return (
    <RoleProvider>
      <ScrollProgress />
      <Suspense fallback={null}>
        {!hidePreloader && <Preloader onDone={done} />}
        <Stage scene={scene} />
      </Suspense>
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3">
        <nav className="glass mx-auto flex max-w-6xl items-center justify-between !rounded-full px-6 py-2.5" aria-label="Primary">
          <a href="#intro" className="font-display text-2xl font-bold tracking-wide text-white sm:text-3xl">VANDANA<span className="text-sky-400">.</span>NS</a>
          <ul className="hidden gap-2 text-sm text-slate-400 md:flex">
            {nav.map(([id, l]) => (
              <li key={id}>
                <a className={`rounded-full px-3 py-1.5 transition ${active === id ? "bg-sky-400/20 text-indigo-200 ring-1 ring-sky-300/50" : "hover:text-sky-300"}`} href={`#${id}`}>{l}</a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="inline-flex items-center rounded-full btn-aurora-glass rounded-full px-4 py-1.5 text-xs font-semibold md:px-4 md:py-1.5 md:text-sm">Hire Me</a>
        </nav>
      </header>
      <Suspense fallback={null}>
        <Landing ready={ready} />
      </Suspense>
      <main ref={main} className={`relative z-10 transition-opacity duration-500 ${ready ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <Hero /><About /><Work /><Toolkit /><Impact /><Experience /><Contact /><Exit />
        <footer className="px-6 py-8 text-center text-xs text-slate-600">{"©"} 2026 Vandana N.S {"·"} build 21-Nov-2026 {"·"} glitch-free</footer>
      </main>
      <AskVandana />
    </RoleProvider>
  );
}
