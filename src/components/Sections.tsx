import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { certs, coreExpertise, cvs, experience, impact, links, roleCv, roleLabels, roles, shots, toolkit, work } from "../data";
import { useRole } from "../role";
import FlowDiagram from "./FlowDiagram";
import Gallery from "./Gallery";
import GitHubRepos from "./GitHubRepos";
import GuardrailsSuiteCard from "./GuardrailsSuiteCard";
import { useReducedMotion } from "../hooks";
import OrbitingSkills from "./ui/orbiting-skills";
import WorkflowLiveEmbed, { matchWorkflowKey } from "./ui/ai-agent-pipeline";
import ProfileCard from "./ui/profile-card";

const sec = "mx-auto flex min-h-[76vh] max-w-7xl items-center px-6 py-16 lg:px-20";

function RoleLine() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    let i = 0;
    const t = setInterval(() => {
      i = (i + 1) % roles.length;
      gsap.to(ref.current, { opacity: 0, y: -10, duration: 0.25, onComplete: () => { if (ref.current) ref.current.textContent = roles[i]; gsap.fromTo(ref.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35 }); } });
    }, 2600);
    return () => clearInterval(t);
  }, [reduced]);
  return <p ref={ref} className="mt-3 h-12 font-display text-2xl font-bold uppercase text-white sm:text-4xl">{reduced ? roles.join(" · ") : roles[0]}</p>;
}

function CountUp({ n, s }: { n: number; s: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const dec = n % 1 ? 1 : 0;
    const fmt = (v: number) => v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + s;
    const el = ref.current!; if (reduced) { el.textContent = fmt(n); return; }
    const o = { v: 0 };
    const tw = gsap.to(o, { v: n, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", once: true }, onUpdate: () => { el.textContent = fmt(o.v); } });
    return () => { tw.scrollTrigger?.kill(); tw.kill(); };
  }, [n, s, reduced]);
  return <p ref={ref} className="grad text-[clamp(1.35rem,5.5vw,1.875rem)] font-bold">0</p>;
}

export function Hero() {
  const thumbs = [shots[0], shots[3], shots[4]];
  return (
    <section id="hero" data-scene="hero" className="mx-auto flex min-h-[90vh] max-w-7xl items-center px-6 pt-24 pb-12 lg:px-20">
      <div className="hero-copy max-w-2xl">
        <p className="mb-3 font-display text-2xl font-bold uppercase tracking-wide text-sky-300 sm:text-3xl">About me</p>
        <h1 className="font-display text-5xl font-bold uppercase leading-[1.05] tracking-tight text-white sm:text-6xl xl:text-7xl">Hi, I’m <span className="grad" style={{ filter: "drop-shadow(0 0 22px rgba(56,189,248,.38))" }}>Vandana N.S</span></h1>
        <RoleLine />
        <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">4+ years in data analytics, GenAI and workflow automation. Building AI-powered n8n workflows, RAG chatbots and Power BI solutions — improving GenAI model accuracy by 40% at Amazon.</p>
        <div className="mt-7 flex flex-wrap items-center gap-6">
          <a href="#contact" className="rounded-full btn-champagne-gold rounded-full px-8 py-4 font-display text-lg font-bold uppercase tracking-wider transition hover:scale-105">Get in touch</a>
          <a href="#work" className="font-display text-lg font-bold uppercase text-sky-300 transition hover:text-white">View my work <span aria-hidden>→</span></a>
        </div>
        <p className="mt-8 font-display text-lg font-bold uppercase text-white">Core expertise</p>
        <ul className="mt-3 flex max-w-xl flex-wrap gap-2">{coreExpertise.map((c) => <li key={c} className="glass-btn rounded-full px-4 py-2 text-sm text-slate-100">{c}</li>)}</ul>
        <p className="mt-8 font-mono text-[0.800rem] font-semibold uppercase tracking-[.18em] text-slate-400">Featured work</p>
        <ul className="mt-2 grid max-w-xl grid-cols-4 gap-2">
          {thumbs.map((t) => (
            <li key={t.src}><a href="#work" aria-label={t.title} className="glass-btn group block overflow-hidden !rounded-lg"><img src={t.src} alt="" loading="eager" className="aspect-[16/10] w-full object-cover object-top transition duration-300 group-hover:scale-105" /><span className="block truncate px-2 py-1 text-[0.800rem] text-slate-300">{t.title.split(" — ")[0]}</span></a></li>
          ))}
          <li><a href="#work" className="glass-btn flex aspect-[16/10] h-full w-full flex-col items-center justify-center !rounded-lg text-center"><span className="font-display text-xl font-bold text-sky-300">3</span><span className="px-1 text-[0.800rem] leading-tight text-slate-300">UAE n8n automations</span></a></li>
        </ul>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" data-scene="about" className={sec}>
      <div className="hud reveal max-w-xl p-8 sm:p-10">
        <p className="tag mb-2">01 / About</p>
        <h2 className="mb-4 text-3xl font-bold text-white">Data that holds up — from model to dashboard.</h2>
        <p className="leading-relaxed text-slate-400">I engineer production AI systems, deterministic agent guardrails, and executive BI pipelines built to hold up under real business constraints. At Amazon, I architected RLHF and fine-tuning datasets across 250,000+ data points and 18 global regions—lifting GenAI accuracy by 40% and cutting post-release defects by 35%.</p>
        <p className="mt-3 leading-relaxed text-slate-400">Today, I combine Python, SQL, Power BI, and n8n with AST/Z3 verification gates to automate high-stakes workflows—from UAE real-estate Ejari validation and FTA 5% VAT auditing to enterprise RAG assistants. IIITB Data Science alumna & Dubai Future Foundation certified; relocating to Dubai / Abu Dhabi.</p>
        <ul className="mt-5 flex flex-wrap gap-2">{roles.map((r) => <li key={r} className="chip">{r}</li>)}</ul>
      </div>
    </section>
  );
}

export function Work() {
  const { role: f, setRole: setF } = useRole();
  const opts = roleLabels;
  useEffect(() => { const t = setTimeout(() => ScrollTrigger.refresh(), 50); return () => clearTimeout(t); }, [f]);
  return (
    <section id="work" data-scene="work" className={sec}>
      <div className="w-full max-w-xl">
        <p className="tag reveal mb-2">02 / Selected work</p>
        <h2 className="reveal mb-4 text-3xl font-bold text-white">Systems with real constraints.</h2>
        <div className="reveal mb-5 flex flex-wrap gap-2" role="group" aria-label="Filter work">
          {opts.map(([k, l]) => <button key={k} aria-pressed={f === k} onClick={() => setF(k)} className={`chip transition ${f === k ? "chip-aurora-active !rounded-full" : "hover:border-sky-400"}`}>{l}</button>)}
        </div>
        <Gallery />
        <GuardrailsSuiteCard />
        <div className="space-y-4">
          {work.filter((w) => f === "all" || (w.r as readonly string[]).includes(f)).map((w) => (
            <article key={w.title} className="hud reveal p-6">
              <span className="tag">{w.tag}</span>
              <h3 className="mt-2 text-lg font-bold text-white">{w.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{w.body}</p>
              {(() => {
                  const wfKey = matchWorkflowKey(w.title);
                  if (wfKey) return <WorkflowLiveEmbed workflowKey={wfKey} />;
                  return "flow" in w ? <FlowDiagram nodes={w.flow} note={w.note} /> : null;
                })()}
              {"stack" in w && <ul className="mt-3 flex flex-wrap gap-2">{w.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>}
              {"href" in w && <a href={w.href} className="mt-3 inline-block text-sm text-sky-300 hover:underline">Repository →</a>}
            </article>
          ))}
        </div>
        <GitHubRepos />
      </div>
    </section>
  );
}

export function Toolkit() {
  const { role } = useRole();
  return (
    <section id="toolkit" data-scene="toolkit" className={sec}>
      <div className="reveal w-full max-w-xl">
        <p className="tag mb-2">03 / Toolkit</p>
        <h2 className="text-3xl font-bold text-white">Skills in orbit</h2>
        <p className="mt-1 text-xs text-slate-500">Hover to pause.</p>
        <div className="mt-2"><OrbitingSkills /></div>
        <dl className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
          {[...toolkit].sort((a, b) => Number((b[2] as readonly string[]).includes(role)) - Number((a[2] as readonly string[]).includes(role))).map(([k, v]) => <div key={k} className="hud p-4"><dt className="tag mb-2">{k}</dt><dd className="text-slate-300">{v}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}

export function Impact() {
  return (
    <section id="impact" data-scene="achievements" className={sec}>
      <div className="w-full max-w-xl">
        <p className="tag reveal mb-2">04 / Achievements</p>
        <h2 className="reveal mb-5 text-3xl font-bold text-white">Numbers from the work.</h2>
        <div className="grid grid-cols-2 gap-3">
          {impact.map(([n, s, l]) => <div key={l} className="hud reveal p-4"><CountUp n={n} s={s} /><p className="mt-1 text-xs text-slate-400">{l}</p></div>)}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" data-scene="experience" className={sec}>
      <div className="w-full max-w-xl">
        <p className="tag reveal mb-5">05 / Experience &amp; education</p>
        <ol className="space-y-5 border-l border-sky-400/30 pl-6">
          {experience.map(([d, t, x]) => <li key={t} className="reveal relative"><span className="step-dot" aria-hidden /><p className="tag !text-slate-500">{d}</p><h3 className="font-semibold text-white">{t}</h3>{x && <p className="text-xs text-slate-400">{x}</p>}</li>)}
        </ol>
        <p className="tag reveal mb-2 mt-8">Certifications</p>
        <ul className="reveal flex flex-wrap gap-2">{certs.map((c) => <li key={c} className="chip">{c}</li>)}</ul>
      </div>
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = () => navigator.clipboard?.writeText(links.email).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }).catch(() => {});
  const b = "rounded-lg border border-slate-700 px-5 py-2.5 hover:border-sky-400";
  return (
    <section id="contact" data-scene="contact" className={sec}>
      <div className="hud reveal max-w-xl p-8 sm:p-10">
        <p className="tag mb-2">06 / Contact</p>
        <h2 className="mb-4 text-3xl font-bold text-white">Let's build something worth explaining.</h2>
        <p className="mb-5 text-slate-400">Open to AI/ML analytics, Power BI and business analysis roles — and ready to relocate to Dubai, UAE.</p>
        <p className="break-all font-mono text-sm text-sky-300">{links.email}</p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <button onClick={copy} className="btn-champagne-gold rounded-lg px-5 py-2.5 font-semibold">{copied ? "Copied ✓" : "Copy email"}</button>
          <a className={b} href={`mailto:${links.email}`}>Send message</a><a className={b} href={links.linkedin}>LinkedIn</a><a className={b} href={links.github}>GitHub</a>
        </div>
      </div>
    </section>
  );
}

export function RoleSwitch() {
  const { role, setRole } = useRole();
  return (
    <div className="mt-8" role="group" aria-label="View portfolio as">
      <p className="tag mb-2 !text-slate-500">View as</p>
      <div className="flex flex-wrap gap-2">{roleLabels.map(([k, l]) => <button key={k} aria-pressed={role === k} onClick={() => setRole(k)} className={`chip transition ${role === k ? "chip-aurora-active !rounded-full" : "hover:border-sky-400"}`}>{l}</button>)}</div>
    </div>
  );
}

export function Exit() {
  const { role } = useRole();
  return (
    <section id="exit" data-scene="exit" className="mx-auto flex min-h-[84vh] max-w-7xl flex-col items-center justify-center gap-8 px-6 py-16 md:flex-row md:items-center md:justify-start lg:gap-10 lg:px-20" style={{ perspective: 1000 }}>
      {/* Mobile-only dedicated Namaste greeting stage at top of closing sequence (zero overlap with ProfileCard) */}
      <div className="flex w-full justify-center md:hidden">
        <video
          src="video/signoff-full.webm"
          poster="video/signoff-poster.png"
          autoPlay
          loop
          muted
          playsInline
          className="h-[34vh] w-auto object-contain drop-shadow-[0_0_28px_rgba(56,189,248,.25)]"
        />
      </div>
      <div className="mb-16 w-full max-w-[340px] md:mb-0">
        <ProfileCard data={{ name: "Vandana N.S", bio: "AI/ML Data Analyst · Bengaluru → Dubai. GenAI, RLHF, LLM evaluation and Power BI.", status: ["AI/ML DATA ANALYST", "POWER BI DEVELOPER", "AI ENGINEER", "BUSINESS ANALYST"], imageUrl: "assets/exit.png", actionLabel: "Connect on LinkedIn", actionHref: links.linkedin }} />
      </div>
      <div className="hud reveal max-w-sm p-6">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-400">07 / Sign-off</p>
        <p className="mt-2 text-sm text-slate-300">Thank you for visiting. Choose the CV that fits the role:</p>
        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">{cvs.map(([l, f]) => <a key={f} className={`chip text-center hover:border-sky-400 ${roleCv[role] === f ? "!border-amber-400/70 !bg-amber-400/15 !text-amber-200" : ""}`} href={`assets/cv/${f}`}>{l}{roleCv[role] === f ? <> &#9733;</> : null}</a>)}</div>
        <a href="#hero" className="mt-5 inline-block text-xs text-slate-500 hover:text-sky-300">↑ Back to top</a>
      </div>
    </section>
  );
}
