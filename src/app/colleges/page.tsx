"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CollegeCard } from "@/components/CollegeCard";
import { Filters, type FilterState, emptyFilters } from "@/components/Filters";
import { CardSkeleton, EmptyState, ErrorState } from "@/components/States";
import type { College } from "@/lib/types";

const PER_PAGE = 6;

function ListingInner() {
  const sp = useSearchParams();
  const [q, setQ] = useState("");
  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  const [sort, setSort] = useState("nirf");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<{ items: College[]; total: number; pageCount: number } | null>(null);
  const [phase, setPhase] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => { setQ(sp.get("q") ?? ""); }, [sp]);

  const load = useCallback(async () => {
    setPhase("loading");
    try {
      const p = new URLSearchParams();
      if (q) p.set("q", q);
      filters.types.forEach((t) => p.append("type", t));
      filters.states.forEach((t) => p.append("state", t));
      filters.exams.forEach((t) => p.append("exam", t));
      filters.courses.forEach((t) => p.append("course", t));
      if (filters.feeMax < 2500000) p.set("feeMax", String(filters.feeMax));
      if (filters.ratingMin > 0) p.set("ratingMin", String(filters.ratingMin));
      if (filters.pkgMin > 0) p.set("pkgMin", String(filters.pkgMin));
      p.set("sort", sort); p.set("page", String(page)); p.set("perPage", String(PER_PAGE));
      const res = await fetch(`/api/colleges?${p}`);
      if (!res.ok) throw new Error();
      setData(await res.json());
      setPhase("ready");
    } catch { setPhase("error"); }
  }, [q, filters, sort, page]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setPage(1); }, [q, filters, sort]);

  const total = data?.total ?? 0;
  const pageCount = data?.pageCount ?? 1;

  return (
    <main className="max-w-[1200px] mx-auto px-6 pt-7 pb-[72px]">
      <div className="mb-5">
        <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-indigo-600 mb-2">Browse · The shortlist</div>
        <h1 className="font-display font-bold text-[clamp(28px,4vw,40px)] tracking-tight text-txt-strong mb-[18px]">Every college, one library</h1>
        <form onSubmit={(e) => { e.preventDefault(); load(); }} className="flex items-center gap-2 max-w-[640px] bg-surface border border-brd rounded-full py-1.5 pl-[18px] pr-1.5 shadow-card">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ts)" strokeWidth="2" strokeLinecap="round" className="flex-none"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by college, city, or exam" className="flex-1 border-none outline-none text-[15px] font-medium text-txt-strong bg-transparent min-w-0" />
          <button type="submit" className="h-[42px] px-5 rounded-full bg-indigo-600 text-white text-sm font-bold flex-none hover:bg-indigo-700 transition-colors">Search</button>
        </form>
      </div>

      <div className="flex items-start gap-7 flex-col md:flex-row">
        <Filters value={filters} onChange={setFilters} />
        <section className="flex-1 min-w-0 w-full">
          <div className="flex items-center justify-between gap-3 flex-wrap mb-[18px]">
            <div className="font-mono text-[12px] tracking-[0.06em] uppercase text-txt-muted2">
              {phase === "ready" && total > 0 && `Showing ${(page - 1) * PER_PAGE + 1}–${Math.min(page * PER_PAGE, total)} of ${total} colleges`}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-semibold text-txt-muted2">Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-[38px] pl-[13px] pr-8 rounded-[9px] border border-brd bg-surface text-[13px] font-semibold text-txt-strong cursor-pointer">
                <option value="nirf">NIRF rank</option>
                <option value="rating">Highest rated</option>
                <option value="pkgHigh">Highest package</option>
                <option value="feesLow">Lowest fees</option>
              </select>
            </div>
          </div>

          {phase === "loading" && <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-[18px]">{Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}</div>}
          {phase === "error" && <ErrorState onRetry={load} />}
          {phase === "ready" && total === 0 && <EmptyState title="No colleges match those filters" body="Try widening your fees range, removing a state, or clearing the search to see more results." action={<button onClick={() => { setFilters(emptyFilters); setQ(""); }} className="h-11 px-[22px] rounded-[11px] bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 transition-colors">Clear all filters</button>} />}
          {phase === "ready" && total > 0 && (
            <>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-[18px]">
                {data!.items.map((c) => <CollegeCard key={c.id} c={c} />)}
              </div>
              {pageCount > 1 && (
                <div className="flex items-center justify-center gap-1.5 mt-[34px]">
                  {Array.from({ length: pageCount }).map((_, i) => {
                    const n = i + 1, active = n === page;
                    return <button key={n} onClick={() => setPage(n)} className={`min-w-[40px] h-10 px-3 rounded-[10px] border font-display text-sm font-bold transition-colors ${active ? "bg-indigo-600 border-indigo-600 text-white" : "bg-surface border-brd text-txt-body hover:border-indigo-300"}`}>{n}</button>;
                  })}
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}

export default function CollegesPage() {
  return <Suspense fallback={<div className="max-w-[1200px] mx-auto px-6 py-20" />}><ListingInner /></Suspense>;
}
