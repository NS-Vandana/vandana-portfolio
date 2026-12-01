// Adapted from the 21st.dev "ProfileCard" component (dhileepkumargm): 3D tilt, sliding glass panel, cycling status.
import { useEffect, useState } from "react";

export interface ProfileData { name: string; bio: string; status: string[]; imageUrl: string; actionLabel: string; actionHref: string }

function useCycle(items: string[], ms = 2500) {
  const [i, setI] = useState(0);
  const [fade, setFade] = useState(false);
  useEffect(() => {
    if (items.length < 2) return;
    let inner = 0;
    const t = setInterval(() => { setFade(true); inner = window.setTimeout(() => { setI((x) => (x + 1) % items.length); setFade(false); }, 400); }, ms);
    return () => { clearInterval(t); clearTimeout(inner); };
  }, [items, ms]);
  return <span className={`transition-opacity duration-300 ${fade ? "opacity-0" : "opacity-100"}`}>{items[i]}</span>;
}

export default function ProfileCard({ data }: { data: ProfileData }) {
  const [hover, setHover] = useState(false);
  const status = useCycle(data.status);
  return (
    <div className="relative mx-auto h-[500px] w-full max-w-[340px] cursor-pointer transition-all duration-500" style={{ transformStyle: "preserve-3d", transform: hover ? "rotateY(5deg) rotateX(-8deg) scale(1.04)" : "scale(1)" }}
      onMouseEnter={() => { if (typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches) setHover(true); }} onMouseLeave={() => setHover(false)} onFocus={() => { if (typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches) setHover(true); }} onBlur={() => setHover(false)} tabIndex={0}>
      <div className="absolute inset-0 overflow-hidden rounded-2xl border border-sky-400/30 bg-[#0a1020]/85 shadow-[0_0_60px_rgba(56,189,248,.15)] backdrop-blur-sm">
        <div className="flex h-full flex-col justify-center p-6 pt-28 text-center">
          <h2 className="text-3xl font-bold text-white">{data.name}</h2>
          <p className="mx-auto mt-4 max-w-xs text-sm text-slate-300">{data.bio}</p>
          <div className="absolute bottom-5 right-6 font-mono text-sm font-bold tracking-widest text-sky-300">{status}</div>
        </div>
      </div>
      <div className="absolute left-0 top-0 h-[45%] w-full transition-transform duration-500 ease-in-out" style={{ transform: hover ? "translateY(-62%)" : "translateY(0)" }}>
        <div className="absolute inset-0 rounded-2xl border border-white/10 bg-black/25 shadow-lg backdrop-blur-md" />
        <div className="absolute right-0 top-0 h-full w-1.5 rounded-r-2xl bg-gradient-to-b from-amber-300 via-emerald-400 to-cyan-400" style={{ boxShadow: "0 0 20px 3px rgba(56,189,248,.5)" }} />
        <div className="absolute left-1/2 top-1/2 h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-gradient-to-b from-slate-800 to-slate-950 p-1 ring-2 ring-sky-400/60">
          <img src={data.imageUrl} alt={data.name} className="h-full w-full rounded-full object-cover object-top scale-110" />
        </div>
      </div>
      <a href={data.actionHref} className="absolute -bottom-14 left-1/2 w-48 -translate-x-1/2 rounded-lg btn-champagne-gold py-3 text-center text-sm font-bold text-[#070A12] shadow-lg transition hover:scale-105 hover:bg-sky-300">{data.actionLabel}</a>
    </div>
  );
}
