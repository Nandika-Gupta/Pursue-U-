"use client";

import { useState } from "react";
import { useApp } from "./providers";
import { lpa, inum } from "@/lib/format";
import type { CollegeDetail, Course } from "@/lib/types";

/** Save + Compare buttons in the detail hero. */
export function DetailClient({ id }: { id: string }) {
  const { savedIds, compareIds, toggleSave, toggleCompare } = useApp();
  const saved = savedIds.includes(id);
  const compared = compareIds.includes(id);
  return (
    <div className="flex gap-2.5 flex-none w-full md:w-auto">
      <button onClick={() => toggleSave(id)} className="flex items-center gap-1.5 h-11 px-4 rounded-[11px] border border-white/25 bg-white/10 text-white text-sm font-bold hover:bg-white/20 transition-colors">
        <svg width="16" height="16" viewBox="0 0 24 24" fill={saved ? "#F59E0B" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>
        {saved ? "Saved" : "Save"}
      </button>
      <button onClick={() => toggleCompare(id)} className="flex items-center gap-1.5 h-11 px-4 rounded-[11px] bg-white text-indigo-700 text-sm font-bold hover:bg-slate-100 transition-colors">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5" /><path d="M8 21H3v-5" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" /></svg>
        {compared ? "Added to compare" : "Compare"}
      </button>
    </div>
  );
}

type SectionProps = {
  college: CollegeDetail;
  accent: string;
  accentSoft: string;
  facts: [string, string][];
  stats: { avg: string; high: string; rate: string; nirf: string };
  courseRows: (Course & { feesLabel: string })[];
};

const TABS = [["overview", "Overview"], ["courses", "Courses"], ["placements", "Placements"], ["reviews", "Reviews"]] as const;

export function DetailSections({ college, accent, accentSoft, stats, courseRows }: SectionProps) {
  const [tab, setTab] = useState<string>("overview");
  return (
    <section className="max-w-[1200px] mx-auto px-6 pt-10">
      <div className="flex gap-1 border-b border-brd mb-7 overflow-x-auto">
        {TABS.map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} className={`px-4 py-3 text-sm font-bold whitespace-nowrap border-b-2 -mb-px transition-colors ${tab === id ? "border-indigo-600 text-indigo-600" : "border-transparent text-txt-muted2 hover:text-txt-body"}`}>{label}</button>
        ))}
      </div>

      {tab === "overview" && (
        <div className="grid md:grid-cols-3 gap-6 mb-2">
          <div className="md:col-span-2">
            <h2 className="font-display font-bold text-[22px] text-txt-strong mb-3">About {college.short}</h2>
            <p className="text-[15.5px] leading-relaxed text-txt-muted">{college.about}</p>
            <h3 className="font-display font-bold text-[17px] text-txt-strong mt-7 mb-3">Top recruiters</h3>
            <div className="flex flex-wrap gap-2">
              {college.recruiters.map((r) => <span key={r} className="text-[13px] font-semibold px-3 py-1.5 rounded-lg bg-surface-sunken text-txt-body">{r}</span>)}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 content-start">
            {[["Avg package", stats.avg], ["Highest", stats.high], ["Placement", stats.rate], ["NIRF rank", stats.nirf]].map(([k, v]) => (
              <div key={k} className="bg-surface border border-brd rounded-xl p-4 shadow-card">
                <div className="font-mono text-[9.5px] tracking-[0.06em] uppercase text-txt-subtle mb-1">{k}</div>
                <div className="font-display font-bold text-[20px] text-txt-strong">{v}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "courses" && (
        <div className="bg-surface border border-brd rounded-xl overflow-hidden shadow-card overflow-x-auto">
          <table className="w-full min-w-[460px] text-left">
            <thead><tr className="bg-page">
              {["Course", "Duration", "Total fees", "Seats"].map((h) => <th key={h} className="font-mono text-[10px] tracking-[0.08em] uppercase text-txt-subtle px-4 py-3 font-medium">{h}</th>)}
            </tr></thead>
            <tbody>
              {courseRows.map((c) => (
                <tr key={c.id} className="border-t border-brd-hair">
                  <td className="px-4 py-3.5 text-[14px] font-bold text-txt-strong">{c.name}</td>
                  <td className="px-4 py-3.5 text-[14px] text-txt-muted">{c.duration}</td>
                  <td className="px-4 py-3.5 text-[14px] font-semibold text-txt-body">{c.feesLabel}</td>
                  <td className="px-4 py-3.5 text-[14px] text-txt-muted">{c.seats}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "placements" && (
        <div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {[["Average package", stats.avg], ["Highest package", stats.high], ["Placement rate", stats.rate], ["Students", inum(college.students)]].map(([k, v]) => (
              <div key={k} className="bg-surface border border-brd rounded-xl p-5 shadow-card">
                <div className="font-mono text-[10px] tracking-[0.06em] uppercase text-txt-subtle mb-1.5">{k}</div>
                <div className="font-display font-bold text-[26px] text-txt-strong" style={{ color: accent }}>{v}</div>
              </div>
            ))}
          </div>
          <h3 className="font-display font-bold text-[17px] text-txt-strong mb-3">Recruiters on campus</h3>
          <div className="flex flex-wrap gap-2">
            {college.recruiters.map((r) => <span key={r} className="text-[13px] font-semibold px-3 py-1.5 rounded-lg" style={{ background: accentSoft, color: accent }}>{r}</span>)}
          </div>
        </div>
      )}

      {tab === "reviews" && (
        <div className="grid md:grid-cols-2 gap-4">
          {college.reviews.map((r) => (
            <div key={r.id} className="bg-surface border border-brd rounded-xl p-5 shadow-card">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center flex-none">{r.author.charAt(0).toUpperCase()}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-[14px] text-txt-strong">{r.author}</div>
                  <div className="text-[12.5px] text-txt-muted2">{r.role}</div>
                </div>
                <span className="flex items-center gap-1 font-mono text-[11px] font-bold px-2 py-1 rounded-md text-amber-700 bg-amber-50"><svg width="11" height="11" viewBox="0 0 24 24" fill="#F59E0B"><path d="m12 2 3 6.5 7 .9-5 4.8 1.3 7L12 18l-6.6 3.2 1.3-7-5-4.8 7-.9z" /></svg>{r.rating.toFixed(1)}</span>
              </div>
              <p className="text-[14px] leading-relaxed text-txt-muted">{r.text}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
