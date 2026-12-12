import { Card } from "../charts/Charts";

export function headline(insights) {
  const names = insights.languages.slice(0, 3).map((l) => l.name);
  const stack = names.length ? `Works mainly with ${new Intl.ListFormat("en").format(names)}. ` : "";
  return `${stack}${insights.projectCount} public projects and ${insights.stats.total} contributions on ${insights.stats.activeDays} days in the past year.`;
}

export default function Overview({ insights, ai }) {
  return (
    <Card title="At a glance">
      <p className="text-lg leading-relaxed text-white">{headline(insights)}</p>
      {ai?.strengths?.length > 0 && (
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {ai.strengths.slice(0, 3).map((s, i) => <p key={i} className="rounded-xl border border-line bg-canvas p-3 text-sm text-gray-300">{s}</p>)}
        </div>
      )}
      {ai && (
        <details className="mt-4 text-sm text-gray-300">
          <summary className="cursor-pointer text-emerald-400">Full AI summary and areas to grow</summary>
          <p className="mt-3 leading-relaxed">{ai.summary_text || ai.summary}</p>
          <ul className="mt-2 list-disc pl-5">{ai.improvements?.map((s, i) => <li key={i}>{s}</li>)}</ul>
        </details>
      )}
    </Card>
  );
}
