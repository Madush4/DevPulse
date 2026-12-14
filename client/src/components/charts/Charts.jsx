export function Card({ title, note, className = "", children }) {
  return (
    <section className={`rounded-2xl border border-line bg-surface p-5 ${className}`}>
      <h2 className="font-semibold text-white">{title}</h2>
      {note && <p className="mt-1 text-xs text-gray-400">{note}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

const LEVELS = { NONE: "#21262d", FIRST_QUARTILE: "#0e4429", SECOND_QUARTILE: "#006d32", THIRD_QUARTILE: "#26a641", FOURTH_QUARTILE: "#39d353" };
const month = (d) => new Date(d).toLocaleString("en", { month: "short", timeZone: "UTC" });

export function Heatmap({ weeks, total }) {
  return (
    <Card title={`${total} contributions in the past year`} note="From GitHub’s contribution calendar">
      <div className="overflow-x-auto pb-2">
        <div className="flex w-max gap-[3px] pt-5">
          {weeks.map((w, i) => (
            <div key={w[0].date} className="relative flex flex-col gap-[3px]">
              {i > 0 && month(w[0].date) !== month(weeks[i - 1][0].date) && <span className="absolute -top-5 text-[11px] text-gray-400">{month(w[0].date)}</span>}
              {w.map((d) => <div key={d.date} title={`${d.contributionCount} on ${d.date}`} className="h-[14px] w-[14px] rounded-[3px]" style={{ background: LEVELS[d.contributionLevel] }} />)}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 flex items-center justify-end gap-1 text-xs text-gray-400">
        Less {Object.values(LEVELS).map((c) => <span key={c} className="h-3 w-3 rounded-sm" style={{ background: c }} />)} More
      </div>
    </Card>
  );
}

export function Languages({ items }) {
  return (
    <Card title="Languages" note="Share of code by size in public, non-fork repos">
      <ul className="space-y-3 text-sm text-gray-300">
        {items.map((l) => (
          <li key={l.name}>
            <div className="flex justify-between">
              <span>{l.name} <span className="text-gray-500">in {l.projects} {l.projects === 1 ? "project" : "projects"}</span></span>
              <span>{l.pct}%</span>
            </div>
            <div className="mt-1 h-2 rounded-full bg-canvas">
              <div className="h-2 rounded-full" style={{ width: `${l.pct}%`, background: l.color || "#10b981" }} />
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
