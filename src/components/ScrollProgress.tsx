import { useEffect, useRef } from "react";
export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const f = () => { const h = document.documentElement; const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight); if (bar.current) bar.current.style.transform = `scaleX(${p})`; };
    addEventListener("scroll", f, { passive: true }); f();
    return () => removeEventListener("scroll", f);
  }, []);
  return <div className="fixed inset-x-0 top-0 z-[60] h-0.5"><div ref={bar} className="h-full origin-left scale-x-0 bg-gradient-to-r from-sky-400 to-violet-500" /></div>;
}
