import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { shots } from "../data";

/** Dashboard thumbnails with an accessible lightbox (Esc closes, arrow keys navigate). */
export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % shots.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i + shots.length - 1) % shots.length));
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [open]);
  const s = open === null ? null : shots[open];
  return (
    <div className="reveal mb-5">
      <p className="tag mb-2 !text-slate-400">Dashboards &amp; apps — click to enlarge</p>
      <ul className="grid grid-cols-3 gap-2">
        {shots.map((x, i) => (
          <li key={x.src}>
            <button onClick={() => setOpen(i)} aria-label={`Open ${x.title}`} className="glass-btn group block w-full overflow-hidden !rounded-lg p-0 text-left">
              <img src={x.src} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover object-top transition duration-300 group-hover:scale-105" />
              <span className="block truncate px-2 py-1 text-[0.800rem] text-slate-300">{x.title}</span>
            </button>
          </li>
        ))}
      </ul>
      {s && createPortal(
        <div role="dialog" aria-modal="true" aria-label={s.title} className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm" onClick={() => setOpen(null)}>
          <div className="glass relative max-h-[92vh] w-full max-w-4xl overflow-auto p-4" onClick={(e) => e.stopPropagation()}>
            <button autoFocus onClick={() => setOpen(null)} aria-label="Close" className="glass-btn absolute right-3 top-3 z-10 rounded-full px-3 py-1 text-sm">✕</button>
            <img src={s.src} alt={s.title} className="mx-auto max-h-[68vh] w-auto rounded-lg" />
            <p className="tag mt-3">{s.tag}</p>
            <h3 className="mt-1 text-lg font-bold text-white">{s.title}</h3>
            <p className="mt-1 text-sm text-slate-300">{s.desc}</p>
            {s.note && <p className="mt-1 text-xs text-slate-500">{s.note}</p>}
            <div className="mt-3 flex gap-2 text-xs"><button className="glass-btn rounded-full px-3 py-1" onClick={() => setOpen((open! + shots.length - 1) % shots.length)}>← Prev</button><button className="glass-btn rounded-full px-3 py-1" onClick={() => setOpen((open! + 1) % shots.length)}>Next →</button></div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
