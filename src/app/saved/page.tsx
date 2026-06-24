"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "@/components/providers";
import { CollegeCard } from "@/components/CollegeCard";
import type { College } from "@/lib/types";

export default function SavedPage() {
  const { user, savedIds, comparisons, removeComparison } = useApp();
  const [colleges, setColleges] = useState<College[]>([]);

  useEffect(() => {
    Promise.all(savedIds.map((id) => fetch(`/api/colleges/${id}`).then((r) => r.json()).then((d) => d.college)))
      .then((list) => setColleges(list.filter(Boolean)));
  }, [savedIds]);

  return (
    <main className="max-w-[1200px] mx-auto px-6 pt-7 pb-[72px]">
      <div className="flex items-end justify-between gap-3.5 mb-2 flex-col md:flex-row">
        <div>
          <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-indigo-600 mb-2">Dashboard</div>
          <h1 className="font-display font-bold text-[clamp(28px,4vw,40px)] tracking-tight text-txt-strong">Your saved items</h1>
        </div>
        {user && <span className="text-sm text-txt-muted font-semibold">Signed in as {user.name}</span>}
      </div>

      {!user && (
        <div className="flex items-center gap-3.5 flex-wrap bg-brand-soft border border-brd rounded-2xl px-[18px] py-3.5 my-3.5 mb-6">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-none"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></svg>
          <span className="flex-1 min-w-[200px] text-sm text-txt-body font-semibold">You&apos;re browsing as a guest. Sign in to sync these items across your devices.</span>
          <Link href="/login" className="h-10 px-[18px] rounded-[10px] bg-indigo-600 text-white text-sm font-bold flex items-center hover:bg-indigo-700 transition-colors">Sign in</Link>
        </div>
      )}

      <div className="flex items-center gap-2.5 mb-4 mt-6">
        <h2 className="font-display font-bold text-[20px] text-txt-strong">Saved colleges</h2>
        <span className="min-w-[24px] h-6 px-2 rounded-xl bg-surface-sunken text-txt-muted font-mono text-[12px] font-bold inline-flex items-center justify-center">{savedIds.length}</span>
      </div>
      {savedIds.length === 0 ? (
        <Empty icon="bookmark" title="No saved colleges yet" body="Tap the bookmark on any college to keep it here for later." cta={<Link href="/colleges" className="inline-flex h-11 px-[22px] rounded-[11px] bg-indigo-600 text-white text-sm font-bold items-center hover:bg-indigo-700 transition-colors">Explore colleges</Link>} />
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-[18px] mb-11">{colleges.map((c) => <CollegeCard key={c.id} c={c} />)}</div>
      )}

      <div className="flex items-center gap-2.5 mb-4 mt-2">
        <h2 className="font-display font-bold text-[20px] text-txt-strong">Saved comparisons</h2>
        <span className="min-w-[24px] h-6 px-2 rounded-xl bg-surface-sunken text-txt-muted font-mono text-[12px] font-bold inline-flex items-center justify-center">{comparisons.length}</span>
      </div>
      {comparisons.length === 0 ? (
        <Empty icon="compare" title="No saved comparisons yet" body="Build a comparison and tap “Save comparison” to keep the set here." cta={<Link href="/compare" className="inline-flex h-11 px-[22px] rounded-[11px] bg-indigo-600 text-white text-sm font-bold items-center hover:bg-indigo-700 transition-colors">Start comparing</Link>} />
      ) : (
        <div className="flex flex-col gap-3">
          {comparisons.map((cmp) => (
            <div key={cmp.id} className="flex items-center gap-3.5 bg-surface border border-brd rounded-2xl px-[18px] py-4 shadow-card hover:border-indigo-300 transition-colors">
              <Link href="/compare" className="flex items-center gap-3.5 flex-1 min-w-0">
                <span className="w-11 h-11 rounded-[11px] bg-brand-soft flex items-center justify-center flex-none"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5" /><path d="M8 21H3v-5" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" /></svg></span>
                <div className="flex-1 min-w-0">
                  <div className="font-display font-bold text-[16px] text-txt-strong leading-tight">{cmp.title}</div>
                  <div className="text-[12.5px] text-txt-muted2 mt-0.5">{cmp.collegeIds.length} colleges · saved {new Date(cmp.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</div>
                </div>
              </Link>
              <button onClick={() => removeComparison(cmp.id)} title="Remove" className="flex-none w-[34px] h-[34px] rounded-[9px] border border-brd bg-surface text-txt-muted2 flex items-center justify-center hover:border-rose-400 hover:text-rose-600 transition-colors"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg></button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

function Empty({ title, body, cta, icon }: { title: string; body: string; cta: React.ReactNode; icon: "bookmark" | "compare" }) {
  return (
    <div className="bg-surface border border-dashed border-brd rounded-xl py-11 px-7 text-center mb-11">
      <div className="w-[54px] h-[54px] rounded-[14px] bg-brand-soft flex items-center justify-center mx-auto mb-4">
        {icon === "bookmark" ? (
          <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>
        ) : (
          <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5" /><path d="M8 21H3v-5" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" /></svg>
        )}
      </div>
      <h3 className="font-display font-bold text-[19px] text-txt-strong mb-2">{title}</h3>
      <p className="text-[14px] text-txt-muted2 max-w-[400px] mx-auto mb-[22px]">{body}</p>
      {cta}
    </div>
  );
}
