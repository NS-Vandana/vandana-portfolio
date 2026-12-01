/** Responsive step flow: numbered nodes joined by arrows. Pure HTML so it wraps cleanly on phones. */
export default function FlowDiagram({ nodes, note }: { nodes: readonly string[]; note?: string }) {
  return (
    <figure className="mt-4" aria-label={`Flow: ${nodes.join(", then ")}`}>
      <ol className="flex flex-wrap items-center gap-y-2 text-[0.800rem]">
        {nodes.map((n, i) => (
          <li key={n} className="flex items-center">
            <span className="rounded-md border border-sky-400/40 bg-sky-400/10 px-2 py-1 text-teal-100"><b className="mr-1 font-mono text-sky-400">{i + 1}</b>{n}</span>
            {i < nodes.length - 1 && <span className="px-1.5 text-sky-400/70" aria-hidden>→</span>}
          </li>
        ))}
      </ol>
      {note && <figcaption className="mt-2 text-[0.800rem] text-slate-500">{note}</figcaption>}
    </figure>
  );
}
