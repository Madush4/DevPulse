import { Card } from "../charts/Charts";

export default function AiSummaryCard({ ai }) {
  if (!ai) return <Card title="AI developer summary"><p className="text-sm text-gray-400">No summary yet. Refresh the profile to generate one.</p></Card>;
  return (
    <Card title="AI developer summary">
      <p className="text-sm leading-relaxed text-gray-300">{ai.summary_text || ai.summary || "The summary couldn’t be generated."}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {[["Strengths", ai.strengths], ["To improve", ai.improvements]].map(([title, list]) => (
          <div key={title} className="rounded-xl border border-line bg-canvas p-4">
            <h3 className="text-sm font-semibold text-emerald-400">{title}</h3>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-gray-300">
              {list?.length ? list.map((x, i) => <li key={i}>{x}</li>) : <li>None listed</li>}
            </ul>
          </div>
        ))}
      </div>
    </Card>
  );
}
