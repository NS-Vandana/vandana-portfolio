// Vercel serverless function: lists a GitHub user's public repos, cached at the edge (refreshes about every 15 minutes).
// Optional env vars: GITHUB_USER (default NS-Vandana), GITHUB_TOKEN (read-only token; raises the rate limit, never exposed to the browser).
export default async function handler(req, res) {
  const user = process.env.GITHUB_USER || "NS-Vandana";
  const headers = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-sync" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  try {
    const r = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?per_page=100&sort=pushed`, { headers });
    if (!r.ok) return res.status(502).json({ error: "github" });
    const repos = (await r.json()).filter((x) => !x.fork && !x.archived && !x.private).map((x) => ({
      name: x.name, description: x.description, url: x.html_url, homepage: x.homepage, language: x.language, topics: x.topics || [], stars: x.stargazers_count, pushed: x.pushed_at,
    }));
    res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate=3600");
    return res.status(200).json(repos);
  } catch { return res.status(502).json({ error: "github" }); }
}
