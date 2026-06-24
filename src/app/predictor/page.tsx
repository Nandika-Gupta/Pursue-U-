"use client";

import { useState } from "react";
import Link from "next/link";
import { PREDICTOR_EXAMS } from "@/lib/predictor";
import { lpa, inum, accentFor, accentSoftFor } from "@/lib/format";
import type { PredictMatch } from "@/lib/types";

type Result = { safe: PredictMatch[]; target: PredictMatch[]; reach: PredictMatch[]; total: number };

const BUCKETS = [
  { key: "safe", label: "Safe bets", dot: "#10B981", border: "#D1FAE5", bg: "#ECFDF5", text: "#047857" },
  { key: "target", label: "Target schools", dot: "#F59E0B", border: "#FDE68A", bg: "#FFFBEB", text: "#B45309" },
  { key: "reach", label: "Reach (ambitious)", dot: "#3B82F6", border: "#BFDBFE", bg: "#EFF6FF", text: "#1D4ED8" },
] as const;

export default function PredictorPage() {
  const [exam, setExam] = useState<string>("JEE Advanced");
  const [rank, setRank] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);

  const run = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rank) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/predict?exam=${encodeURIComponent(exam)}&rank=${rank}`);
      setResult(await res.json());
    } finally { setLoading(false); }
  };

  return (
    <main className="max-w-[1100px] mx-auto px-6 pt-7 pb-[72px]">
      <div className="text-center mb-6">
        <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-indigo-600 mb-2">Predictor · Rank to college</div>
        <h1 className="font-display font-bold text-[clamp(28px,4vw,40px)] tracking-tight text-txt-strong mb-2.5">Where can your rank take you?</h1>
        <p className="text-[15.5px] text-txt-muted max-w-[560px] mx-auto">Pick your exam and enter your rank. We&apos;ll sort matching colleges into safe, target and reach buckets.</p>
      </div>

      <form onSubmit={run} className="bg-surface border border-brd rounded-2xl p-[22px] shadow-md2 flex gap-3.5 flex-wrap items-end justify-center max-w-[760px] mx-auto mb-3.5">
        <div className="flex-1 min-w-[200px]">
          <label className="block font-mono text-[10.5px] tracking-[0.1em] uppercase text-txt-muted2 mb-2">Entrance exam</label>
          <select value={exam} onChange={(e) => { setExam(e.target.value); setResult(null); }} className="w-full h-[50px] px-4 rounded-xl border border-brd-input bg-surface text-[15px] font-semibold text-txt-strong cursor-pointer">
            {PREDICTOR_EXAMS.map((x) => <option key={x} value={x}>{x}</option>)}
          </select>
        </div>
        <div className="flex-1 min-w-[200px]">
          <label className="block font-mono text-[10.5px] tracking-[0.1em] uppercase text-txt-muted2 mb-2">Your rank</label>
          <input value={rank} onChange={(e) => { setRank(e.target.value.replace(/[^0-9]/g, "")); setResult(null); }} inputMode="numeric" placeholder="e.g. 5000" className="w-full h-[50px] px-4 rounded-xl border border-brd-input bg-surface text-[15px] font-semibold text-txt-strong outline-none" />
        </div>
        <button type="submit" className="h-[50px] px-[26px] rounded-xl bg-indigo-600 text-white text-[15px] font-bold hover:bg-indigo-700 transition-colors shadow-brand-sm flex-none">Predict colleges</button>
      </form>

      {!result && (
        <div className="text-center py-11 text-txt-subtle">
          <div className="flex items-center justify-center gap-[18px] flex-wrap mb-[18px]">
            {BUCKETS.map((b) => <span key={b.key} className="flex items-center gap-1.5 text-[13px] font-bold" style={{ color: b.text }}><span className="w-2.5 h-2.5 rounded-full" style={{ background: b.dot }} />{b.label.split(" ")[0]}</span>)}
          </div>
          <p className="text-[14px]">Your matches will appear here once you predict.</p>
        </div>
      )}

      {result && result.total === 0 && (
        <div className="bg-surface border border-brd rounded-xl py-11 px-7 text-center max-w-[520px] mx-auto mt-[18px]">
          <h3 className="font-display font-bold text-[19px] text-txt-strong mb-2">No close matches for rank {inum(Number(rank))}</h3>
          <p className="text-[14px] text-txt-muted2">For {exam}, this rank falls outside the colleges we track. Try a different rank or exam.</p>
        </div>
      )}

      {result && result.total > 0 && (
        <>
          <div className="text-center font-mono text-[12px] tracking-[0.06em] uppercase text-txt-muted2 my-5">{result.total} matches for {exam} · rank {inum(Number(rank))}{loading ? " …" : ""}</div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-[18px] items-start">
            {BUCKETS.map((b) => {
              const items = result[b.key as "safe" | "target" | "reach"];
              if (!items.length) return null;
              return (
                <div key={b.key} className="bg-surface rounded-xl overflow-hidden border" style={{ borderColor: b.border }}>
                  <div className="px-[18px] py-3 flex items-center gap-2 border-b" style={{ background: b.bg, borderColor: b.border }}>
                    <span className="w-[9px] h-[9px] rounded-full" style={{ background: b.dot }} />
                    <span className="font-display font-bold text-[14px]" style={{ color: b.text }}>{b.label}</span>
                  </div>
                  <div className="p-3 flex flex-col gap-2.5">
                    {items.map((c) => (
                      <Link key={c.id} href={`/colleges/${c.id}`} className="border border-brd rounded-xl p-3.5 hover:bg-page transition-colors block">
                        <div className="flex items-start gap-2 justify-between">
                          <div className="font-display font-bold text-[15px] text-txt-strong leading-tight">{c.name}</div>
                          <span className="font-mono text-[9px] tracking-[0.06em] uppercase font-bold px-1.5 py-1 rounded flex-none" style={{ color: accentFor(c.type), background: accentSoftFor(c.type) }}>{c.type}</span>
                        </div>
                        <div className="text-[12px] text-txt-muted2 mt-1">{c.city}, {c.state}</div>
                        <div className="font-mono text-[11px] mt-2" style={{ color: b.text }}>Closing rank ≈ {inum(c.closingRank)}</div>
                        <div className="text-[12.5px] text-txt-muted font-semibold mt-2.5">Avg {c.avgPkg ? lpa(c.avgPkg) : "—"}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-center text-[12px] text-txt-subtle mt-6 max-w-[560px] mx-auto">Predictions are indicative, based on representative closing ranks. Always verify with official counselling data before deciding.</p>
        </>
      )}
    </main>
  );
}
