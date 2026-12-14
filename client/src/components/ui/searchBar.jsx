import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    if (name.trim()) navigate(`/u/${encodeURIComponent(name.trim())}`);
  };
  return (
    <form onSubmit={submit} className="flex w-full gap-2">
      <input value={name} onChange={(e) => setName(e.target.value)} aria-label="GitHub username" placeholder="Enter GitHub username"
        className="min-w-0 flex-1 rounded-xl border border-line bg-canvas px-5 py-3 text-sm outline-none focus:border-emerald-500" />
      <button className="cursor-pointer rounded-xl bg-emerald-500 px-6 font-semibold text-canvas hover:bg-emerald-400">Sync</button>
    </form>
  );
}
