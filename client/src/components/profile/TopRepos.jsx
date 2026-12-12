import { FaStar, FaCodeBranch } from "react-icons/fa";

export default function TopRepos({ repos }) {
  if (!repos.length) return null;
  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold text-white">Featured projects</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {repos.map((r) => (
          <a key={r.id} href={r.url} target="_blank" rel="noreferrer"
            className="flex flex-col rounded-2xl border border-line bg-surface p-5 transition hover:border-emerald-500">
            <h3 className="break-words font-semibold text-emerald-400">{r.repo_name}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-300">{r.description || `${r.language || "Code"} project`}</p>
            {r.tech.length > 0 && <p className="mt-3 text-xs text-gray-400">Built with {r.tech.join(", ")}</p>}
            <div className="mt-4 flex items-center gap-4 border-t border-line pt-3 text-xs text-gray-400">
              {r.language && <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: r.color }} />{r.language}</span>}
              {r.stars > 0 && <span className="flex items-center gap-1"><FaStar />{r.stars}</span>}
              {r.forks > 0 && <span className="flex items-center gap-1"><FaCodeBranch />{r.forks}</span>}
              <span className="ml-auto">Updated {new Date(r.pushed_at).toLocaleDateString("en", { month: "short", year: "numeric" })}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
