"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function HomeSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); router.push(`/colleges?q=${encodeURIComponent(q)}`); }}
      className="flex items-center gap-2 max-w-[680px] mx-auto bg-surface border border-brd rounded-full py-2 pl-5 pr-2 shadow-lg2"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ts)" strokeWidth="2" strokeLinecap="round" className="flex-none"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by college, city, or exam — e.g. IIT, Bengaluru, NEET" className="flex-1 border-none outline-none text-[15px] font-medium text-txt-strong bg-transparent min-w-0" />
      <button type="submit" className="flex items-center gap-2 h-12 px-[22px] rounded-full bg-indigo-600 text-white text-[15px] font-bold flex-none hover:bg-indigo-700 transition-colors shadow-brand-sm">Search</button>
    </form>
  );
}
