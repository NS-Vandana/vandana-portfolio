import { useEffect, useState } from "react";
import { github } from "./data";

export interface Repo { name: string; description: string | null; url: string; homepage: string | null; language: string | null; topics: string[]; stars: number; pushed: string }
const KEY = "gh-repos-v1";

async function load(): Promise<Repo[]> {
  try { const c = JSON.parse(sessionStorage.getItem(KEY) || "null"); if (c && Date.now() - c.t < 30 * 60_000) return c.d as Repo[]; } catch { /* no cache */ }
  let data: Repo[] | null = null;
  try { const r = await fetch("/api/repos"); if (r.ok) data = await r.json(); } catch { /* no backend (local dev) */ }
  if (!data) { // direct, unauthenticated GitHub call (60 requests/hour per visitor) — used locally or if the function is unavailable
    const r = await fetch(`https://api.github.com/users/${github.user}/repos?per_page=100&sort=pushed`);
    if (!r.ok) throw new Error("github");
    data = (await r.json()).filter((x: { fork: boolean; archived: boolean }) => !x.fork && !x.archived).map((x: Record<string, unknown>) => ({
      name: x.name, description: x.description, url: x.html_url, homepage: x.homepage, language: x.language, topics: x.topics || [], stars: x.stargazers_count, pushed: x.pushed_at })) as Repo[];
  }
  try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d: data })); } catch { /* storage blocked */ }
  return data;
}

/** Repos to show: tagged with github.topic, minus curated/hidden ones, newest push first. Add ?gh=all to the page URL to preview every repo. */
export function useRepos() {
  const [repos, setRepos] = useState<Repo[]>([]);
  useEffect(() => {
    let dead = false;
    load().then((all) => {
      if (dead) return;
      const preview = new URLSearchParams(location.search).get("gh") === "all";
      const skip = new Set([...github.curated, ...github.hide].map((n) => n.toLowerCase()));
      setRepos(all.filter((r) => !skip.has(r.name.toLowerCase()) && (preview || r.topics.includes(github.topic))).sort((a, b) => +new Date(b.pushed) - +new Date(a.pushed)).slice(0, preview ? 12 : github.max));
    }).catch(() => { /* fail quietly: curated projects still show */ });
    return () => { dead = true; };
  }, []);
  return repos;
}
