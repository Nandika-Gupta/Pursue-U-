"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "@/components/providers";
import { rupeeShort, lpa, accentFor } from "@/lib/format";
import type { CollegeDetail } from "@/lib/types";

type Row = { label: string; get: (c: CollegeDetail) => string; num?: (c: CollegeDetail) => number; dir?: "min" | "max" };

const ROWS: Row[] = [
  { label: "Location", get: (c) => `${c.city}, ${c.state}` },
  { label: "Type", get: (c) => c.type },
  { label: "Rating", get: (c) => c.rating.toFixed(1), num: (c) => c.rating, dir: "max" },
  { label: "NIRF rank", get: (c) => `#${c.nirf}`, num: (c) => c.nirf, dir: "min" },
  { label: "Annual fees", get: (c) => rupeeShort(c.feesYear), num: (c) => c.feesYear, dir: "min" },
  { label: "Total fees", get: (c) => rupeeShort(c.feesTotal), num: (c) => c.feesTotal, dir: "min" },
  { label: "Avg package", get: (c) => (c.avgPkg ? lpa(c.avgPkg) : "—"), num: (c) => c.avgPkg ?? 0, dir: "max" },
  { label: "Highest package", get: (c) => rupeeShort(c.highPkg), num: (c) => c.highPkg ?? 0, dir: "max" },
  { label: "Placement rate", get: (c) => (c.placementRate ? `${c.placementRate}%` : "—"), num: (c) => c.placementRate ?? 0, dir: "max" },
  { label: "Top recruiters", get: (c) => c.recruiters.slice(0, 4).join(", ") },
  { label: "Popular courses", get: (c) => c.courses.slice(0, 3).map((x) => x.name.replace(/^B\.Tech |^B\.E\. |^Dual Degree |^M\.Sc\. /, "")).join(", ") },
];

export default function ComparePage() {
  const { compareIds, toggleCompare, clearCompare, saveComparison } = useApp();
  const [cols, setCols] = useState<CollegeDetail[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    Promise.all(compareIds.map((id) => fetch(`/api/colleges/${id}`).then((r) => r.json()).then((d) => d.college)))
      .then((list) => setCols(list.filter(Boolean)));
  }, [compareIds]);

  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(null), 2400); };
  const bestIdx = (row: Row) => {
    if (!row.num || cols.length < 2) return -1;
    const vals = cols.map(row.num);
    if (row.dir === "min") { const pos = vals.filter((x) => x > 0); if (!pos.length) return -1; return vals.indexOf(Math.min(...pos)); }
    const m = Math.max(...vals); return m > 0 ? vals.indexOf(m) : -1;
  };
  const grid = { gridTemplateColumns: `minmax(116px,150px) repeat(${cols.length},minmax(0,1fr))` };

  return (
    <main className="max-w-[1200px] mx-auto px-6 pt-7 pb-[72px]">
      <div className="flex items-end justify-between gap-3.5 mb-6 flex-col md:flex-row">
        <div>
          <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-indigo-600 mb-2">Compare · Side by side</div>
          <h1 className="font-display font-bold text-[clamp(28px,4vw,40px)] tracking-tight text-txt-strong">Put colleges head to head</h1>
          <p className="text-[15px] text-txt-muted mt-2.5 max-w-[560px]">Line up to three colleges. The best value in each row is highlighted in green.</p>
        </div>
        {cols.length > 0 && (
          <div className="flex gap-2.5 flex-none">
            <button onClick={async () => flash((await saveComparison(cols.map((c) => c.short).join("  vs  "))) ?? "Comparison saved")} className="flex items-center gap-1.5 h-10 px-4 rounded-[10px] bg-indigo-600 text-white text-[13.5px] font-bold hover:bg-indigo-700 transition-colors shadow-brand-sm whitespace-nowrap">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>Save comparison
            </button>
            <button onClick={clearCompare} className="h-10 px-4 rounded-[10px] border border-brd bg-surface text-txt-muted text-[13.5px] font-bold hover:border-rose-400 hover:text-rose-600 transition-colors">Clear all</button>
          </div>
        )}
      </div>

      {cols.length === 0 ? (
        <div className="bg-surface border border-brd rounded-2xl py-12 px-7 text-center">
          <div className="w-[58px] h-[58px] rounded-[15px] bg-brand-soft flex items-center justify-center mx-auto mb-[18px]"><svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5" /><path d="M8 21H3v-5" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" /></svg></div>
          <h3 className="font-display font-bold text-[21px] text-txt-strong mb-2">No colleges to compare yet</h3>
          <p className="text-[14.5px] text-txt-muted2 max-w-[420px] mx-auto mb-6">Add colleges from any listing or detail page to start a comparison.</p>
          <Link href="/colleges" className="inline-flex h-11 px-[22px] rounded-[11px] bg-indigo-600 text-white text-sm font-bold items-center hover:bg-indigo-700 transition-colors">Browse colleges</Link>
        </div>
      ) : (
        <div className="bg-surface border border-brd rounded-2xl overflow-x-auto shadow-md2">
          <div className="min-w-[520px]">
            <div className="grid bg-page border-b border-brd" style={grid}>
              <div className="px-4 py-[18px] flex items-end"><span className="font-mono text-[10px] tracking-[0.12em] uppercase text-txt-subtle">Attribute</span></div>
              {cols.map((c) => (
                <div key={c.id} className="px-4 py-4 border-l border-brd relative">
                  <div className="h-[3px] w-[34px] rounded-sm mb-2.5" style={{ background: accentFor(c.type) }} />
                  <Link href={`/colleges/${c.id}`} className="font-display font-bold text-[16px] text-txt-strong leading-tight pr-6 hover:text-indigo-600 transition-colors block">{c.name}</Link>
                  <div className="text-[12px] text-txt-muted2 mt-0.5">{c.city}, {c.state}</div>
                  <button onClick={() => toggleCompare(c.id)} title="Remove" className="absolute top-3 right-3 w-6 h-6 rounded-[7px] bg-surface-sunken text-txt-muted2 flex items-center justify-center hover:bg-rose-100 hover:text-rose-600 transition-colors"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg></button>
                </div>
              ))}
            </div>
            {ROWS.map((row) => {
              const best = bestIdx(row);
              return (
                <div key={row.label} className="grid border-b border-brd-hair" style={grid}>
                  <div className="px-4 py-3.5 flex items-center bg-page"><span className="font-mono text-[10.5px] tracking-[0.08em] uppercase text-txt-muted2">{row.label}</span></div>
                  {cols.map((c, i) => (
                    <div key={c.id} className="px-4 py-3.5 border-l border-brd-hair flex items-center gap-1.5" style={{ background: i === best ? "#ECFDF5" : "var(--sf)" }}>
                      <span className="text-[14px] font-semibold leading-snug" style={{ color: i === best ? "#047857" : "var(--tx)" }}>{row.get(c)}</span>
                      {i === best && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="flex-none"><path d="M20 6 9 17l-5-5" /></svg>}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {toast && <div className="fixed left-1/2 bottom-7 -translate-x-1/2 z-[80] flex items-center gap-2.5 bg-[#0F172A] text-white px-[18px] py-3 rounded-xl text-sm font-semibold shadow-lg2 animate-up"><span className="w-2 h-2 rounded-full bg-emerald-400" />{toast}</div>}
    </main>
  );
}
