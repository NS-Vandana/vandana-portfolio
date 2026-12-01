import { github } from "../data";
import { useRepos } from "../useRepos";

const dot: Record<string, string> = { Python: "#3572A5", TypeScript: "#3178c6", JavaScript: "#f1e05a", "Jupyter Notebook": "#DA5B0B", HTML: "#e34c26" };
const ago = (iso: string) => {
  const d = Math.round((+new Date(iso) - Date.now()) / 864e5), f = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  return Math.abs(d) >= 60 ? f.format(Math.round(d / 30), "month") : f.format(d, "day");
};

/** Auto-updating project cards from GitHub. Renders nothing until at least one repo carries the portfolio topic. */
export default function GitHubRepos() {
  const repos = useRepos();
  if (!repos.length) return null;
  return (
    <div className="mt-6">
      <p className="tag mb-1">Live from GitHub</p>
      <p className="mb-3 text-xs text-slate-500">Updates automatically — repositories tagged “{github.topic}” on github.com/{github.user}.</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {repos.map((r) => (
          <li key={r.name} className="hud flex flex-col p-4">
            <a href={r.url} className="font-display text-base font-bold text-white hover:text-sky-300">{r.name.replace(/[-_]/g, " ")}</a>
            <p className="mt-1 flex-1 text-sm text-slate-400">{r.description || "No description yet."}</p>
            <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-400">
              {r.language && <span className="flex items-center gap-1"><i className="h-2.5 w-2.5 rounded-full" style={{ background: dot[r.language] || "#38BDF8" }} />{r.language}</span>}
              {r.stars > 0 && <span>★ {r.stars}</span>}<span>updated {ago(r.pushed)}</span>
              {r.homepage && <a href={r.homepage} className="text-sky-300 hover:underline">Live demo →</a>}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
