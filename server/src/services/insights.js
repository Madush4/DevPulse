const QUERY = `query($login:String!){ user(login:$login){
  contributionsCollection{ contributionCalendar{ totalContributions weeks{ contributionDays{ date contributionCount contributionLevel } } } }
  repositories(first:100, ownerAffiliations:OWNER, isFork:false, privacy:PUBLIC, orderBy:{field:PUSHED_AT,direction:DESC}){ nodes{
    id name description url stargazerCount forkCount pushedAt primaryLanguage{ name color }
    languages(first:20){ edges{ size node{ name color } } } } } } }`;

const cache = new Map();

export function summarize(user, login) {
  const calendar = user.contributionsCollection.contributionCalendar;
  const days = calendar.weeks.flatMap((w) => w.contributionDays);
  let run = 0, longest = 0;
  for (const d of days) {
    run = d.contributionCount ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  // A streak is still alive if today has no contribution yet.
  let i = days.length - 1;
  if (i >= 0 && !days[i].contributionCount) i--;
  let current = 0;
  while (i >= 0 && days[i--].contributionCount) current++;

  const repos = user.repositories.nodes.filter((r) => r.name.toLowerCase() !== login.toLowerCase());
  const langs = {};
  let bytes = 0;
  for (const r of repos)
    for (const { size, node } of r.languages.edges) {
      langs[node.name] ??= { name: node.name, color: node.color, bytes: 0, projects: 0 };
      langs[node.name].bytes += size;
      langs[node.name].projects++;
      bytes += size;
    }

  return {
    weeks: calendar.weeks.map((w) => w.contributionDays),
    stats: {
      total: calendar.totalContributions,
      activeDays: days.filter((d) => d.contributionCount).length,
      current,
      longest,
      lastActive: days.findLast((d) => d.contributionCount)?.date ?? null,
    },
    languages: Object.values(langs)
      .sort((a, b) => b.bytes - a.bytes)
      .slice(0, 5)
      .map((l) => ({ ...l, pct: Math.round((l.bytes / bytes) * 1000) / 10 })),
    projectCount: repos.length,
    repos: [...repos]
      .sort((a, b) => b.stargazerCount - a.stargazerCount || !!b.description - !!a.description || b.pushedAt.localeCompare(a.pushedAt))
      .slice(0, 4)
      .map((r) => ({
        id: r.id, repo_name: r.name, url: r.url, description: r.description,
        language: r.primaryLanguage?.name, color: r.primaryLanguage?.color,
        stars: r.stargazerCount, forks: r.forkCount, pushed_at: r.pushedAt,
        tech: r.languages.edges.slice(0, 3).map((e) => e.node.name),
      })),
  };
}

export async function fetchInsights(login) {
  const hit = cache.get(login.toLowerCase());
  if (hit && Date.now() - hit.at < 5 * 60 * 1000) return hit.data;
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` },
    body: JSON.stringify({ query: QUERY, variables: { login } }),
  });
  const json = await res.json();
  if (!res.ok || json.errors || !json.data?.user) {
    const error = new Error(json.errors?.[0]?.message || json.message || "GitHub request failed");
    error.status = json.data && !json.data.user ? 404 : res.status === 200 ? 502 : res.status;
    throw error;
  }
  const data = summarize(json.data.user, login);
  cache.set(login.toLowerCase(), { at: Date.now(), data });
  return data;
}
