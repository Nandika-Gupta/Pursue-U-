"use client";

import Link from "next/link";
import { useApp } from "./providers";
import { accentFor, accentSoftFor, lpa, rupeeShort, nirfLabel } from "@/lib/format";
import type { College } from "@/lib/types";

export function CollegeCard({ c }: { c: College }) {
  const { savedIds, compareIds, toggleSave, toggleCompare } = useApp();
  const saved = savedIds.includes(c.id);
  const compared = compareIds.includes(c.id);
  const accent = accentFor(c.type);

  return (
    <article className="relative bg-surface border border-brd rounded-xl overflow-hidden shadow-card hover:shadow-lg2 hover:-translate-y-0.5 transition-all">
      <div className="h-[3px]" style={{ background: accent }} />
      <div className="p-[18px]">
        <div className="flex items-start justify-between gap-2.5">
          <Link href={`/colleges/${c.id}`} className="flex-1 min-w-0">
            <h3 className="font-display font-bold text-[18px] tracking-tight text-txt-strong mb-1 leading-tight">{c.name}</h3>
            <div className="flex items-center gap-1.5 text-[13px] text-txt-muted2 font-medium">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
              {c.city}, {c.state}
            </div>
          </Link>
          <button onClick={() => toggleSave(c.id)} title="Save" className="flex-none w-[34px] h-[34px] rounded-[9px] border border-brd bg-surface flex items-center justify-center hover:border-amber-300 hover:bg-amber-50 transition-colors" style={{ color: saved ? "#D97706" : "var(--tm2)" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill={saved ? "#F59E0B" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 mt-3">
          <span className="font-mono text-[10px] tracking-[0.08em] uppercase font-bold px-2 py-1 rounded-md" style={{ color: accent, background: accentSoftFor(c.type) }}>{c.type}</span>
          <span className="font-mono text-[10px] tracking-[0.08em] uppercase font-bold px-2 py-1 rounded-md text-txt-muted bg-surface-sunken">{nirfLabel(c.type, c.nirf)}</span>
          <span className="flex items-center gap-1 font-mono text-[10px] font-bold px-2 py-1 rounded-md text-amber-700 bg-amber-50">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="#F59E0B"><path d="m12 2 3 6.5 7 .9-5 4.8 1.3 7L12 18l-6.6 3.2 1.3-7-5-4.8 7-.9z" /></svg>{c.rating.toFixed(1)}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-px mt-3.5 bg-brd-hair rounded-[10px] overflow-hidden">
          <div className="bg-surface px-3 py-2.5">
            <div className="font-mono text-[9.5px] tracking-[0.06em] uppercase text-txt-subtle">Avg pkg</div>
            <div className="font-display font-bold text-[16px] text-txt-strong mt-0.5">{c.avgPkg ? lpa(c.avgPkg) : "—"}</div>
          </div>
          <div className="bg-surface px-3 py-2.5">
            <div className="font-mono text-[9.5px] tracking-[0.06em] uppercase text-txt-subtle">Total fees</div>
            <div className="font-display font-bold text-[16px] text-txt-strong mt-0.5">{rupeeShort(c.feesTotal)}</div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 mt-3.5">
          <Link href={`/colleges/${c.id}`} className="flex-1 h-[38px] rounded-[9px] bg-[#0F172A] text-white text-[13px] font-bold flex items-center justify-center hover:bg-slate-800 transition-colors">View details</Link>
          <button onClick={() => toggleCompare(c.id)} title="Compare" className="h-[38px] px-2.5 rounded-[9px] border text-[13px] font-bold flex items-center gap-1.5 transition-colors" style={{ borderColor: compared ? "#4F46E5" : "var(--bd)", background: compared ? "var(--brandSoft)" : "var(--sf)", color: compared ? "#4F46E5" : "var(--tb)" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5" /><path d="M8 21H3v-5" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" /></svg>{compared ? "Added" : "Compare"}
          </button>
        </div>
      </div>
    </article>
  );
}
