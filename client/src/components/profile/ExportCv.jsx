import { useState } from "react";
import { createPortal } from "react-dom";

const FORMATS = { classic: "Classic", sidebar: "Sidebar", compact: "Compact" };

function Cv({ format, data, languages }) {
  const { user, stats, repos, ai } = data;
  const side = format === "sidebar";
  const small = format === "compact";
  const Section = ({ title, children }) => (
    <section className="mt-5">
      <h2 className="mb-2 border-b border-gray-300 pb-1 text-sm font-bold text-emerald-800">{title}</h2>
      {children}
    </section>
  );
  const facts = (
    <>
      <Section title="Activity">
        <p>{stats.total_commits} contributions in the past year</p>
        <p>{stats.current_streak}-day current streak</p>
        <p>{stats.longest_streak}-day longest streak</p>
      </Section>
      <Section title="Languages">{languages.map((l) => <p key={l.name}>{l.name} {l.pct}%</p>)}</Section>
    </>
  );
  const main = (
    <>
      <Section title="Profile"><p className="line-clamp-6">{ai?.summary_text || ai?.summary || user.bio || "GitHub developer."}</p></Section>
      {ai?.strengths?.length > 0 && <Section title="Strengths"><ul className="list-disc pl-4">{ai.strengths.slice(0, 4).map((s, i) => <li key={i}>{s}</li>)}</ul></Section>}
      <Section title="Selected projects">
        {(repos || []).filter((r) => !r.is_fork).slice(0, 4).map((r) => (
          <div key={r.id} className="mb-2">
            <p className="font-semibold">{r.repo_name}{r.language ? `, ${r.language}` : ""}</p>
            <p className="line-clamp-2 text-gray-600">{r.description}</p>
          </div>
        ))}
      </Section>
    </>
  );
  return (
    <div className={`h-[296mm] w-[210mm] overflow-hidden bg-white p-[16mm] leading-relaxed text-gray-900 ${small ? "text-[11px]" : "text-[13px]"} ${format === "classic" ? "font-serif" : "font-sans"}`}>
      <header className={side ? "-m-[16mm] mb-0 bg-emerald-900 p-[16mm] text-white" : format === "classic" ? "text-center" : ""}>
        <h1 className="text-3xl font-bold">{user.display_name || user.github_username}</h1>
        <p>github.com/{user.github_username}{user.location ? ` | ${user.location}` : ""}</p>
      </header>
      {format === "classic" ? <>{main}{facts}</> : <div className="grid grid-cols-3 gap-8"><aside>{facts}</aside><div className="col-span-2">{main}</div></div>}
    </div>
  );
}

export default function ExportCv({ data, languages }) {
  const [open, setOpen] = useState(false);
  const [format, setFormat] = useState("classic");
  return (
    <>
      <button onClick={() => setOpen(true)} className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-canvas hover:bg-emerald-400">Export PDF</button>
      {open && createPortal(
        <div className="fixed inset-0 z-50 flex flex-col items-center gap-4 overflow-auto bg-black/80 p-4 print:hidden">
          <div className="flex flex-wrap justify-center gap-2 text-sm">
            {Object.entries(FORMATS).map(([k, v]) => (
              <button key={k} onClick={() => setFormat(k)} className={`rounded-full border px-4 py-1 ${format === k ? "border-emerald-500 bg-emerald-500 text-canvas" : "border-line bg-surface text-white"}`}>{v}</button>
            ))}
            <button onClick={() => window.print()} className="rounded-full bg-white px-4 py-1 font-semibold text-black">Print or save PDF</button>
            <button onClick={() => setOpen(false)} className="px-3 text-white">Close</button>
          </div>
          <div className="shrink-0 [zoom:0.45] md:[zoom:0.8]"><Cv format={format} data={data} languages={languages} /></div>
        </div>, document.body)}
      {open && createPortal(<div className="cv-print"><Cv format={format} data={data} languages={languages} /></div>, document.body)}
    </>
  );
}
