import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { CollegeCard } from "@/components/CollegeCard";
import { HomeSearch } from "@/components/HomeSearch";
import type { College } from "@/lib/types";

export const dynamic = "force-dynamic";

const STATS = [
  ["1,531", "Colleges listed"],
  ["12,400", "Courses mapped"],
  ["48,000", "Student reviews"],
  ["9.6 L", "Placement records"],
];

export default async function HomePage() {
  const featured = (await prisma.college.findMany({
    where: { featured: true },
    orderBy: { nirf: "asc" },
    take: 6,
  })) as unknown as College[];

  return (
    <main>
      {/* HERO */}
      <section className="relative bg-page-tint border-b border-brd overflow-hidden">
        <div className="absolute -top-[120px] -right-[80px] w-[420px] h-[420px] rounded-full" style={{ background: "radial-gradient(circle,rgba(99,102,241,.16),transparent 68%)" }} />
        <div className="relative max-w-[1000px] mx-auto px-6 pt-[84px] pb-[76px] text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-[7px] rounded-full bg-surface border border-indigo-100 shadow-card mb-6">
            <span className="w-[7px] h-[7px] rounded-full bg-emerald-500" />
            <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-txt-muted">1,500+ colleges · NIRF &amp; placement data</span>
          </div>
          <h1 className="font-display font-bold text-[clamp(34px,6vw,60px)] leading-[1.05] tracking-tight text-txt-strong mb-5 text-balance">Find the right college<br />for your future</h1>
          <p className="text-[clamp(16px,2.2vw,19px)] leading-relaxed text-txt-muted max-w-[620px] mx-auto mb-[34px]">Search, compare and evaluate colleges across India using fees, placements, ratings, and location data — all in one calm, trustworthy place.</p>
          <HomeSearch />
          <div className="flex items-center justify-center gap-3.5 flex-wrap mt-[26px]">
            <Link href="/colleges" className="flex items-center gap-2 h-[50px] px-6 rounded-xl bg-indigo-600 text-white text-[15px] font-bold hover:bg-indigo-700 transition-colors shadow-brand">Explore colleges
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
            </Link>
            <Link href="/compare" className="flex items-center gap-2 h-[50px] px-[22px] rounded-xl border border-brd-input bg-surface text-txt-strong text-[15px] font-bold hover:border-indigo-600 hover:text-indigo-600 transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5" /><path d="M8 21H3v-5" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" /></svg>
              Compare colleges
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 -mt-10 bg-surface border border-brd rounded-2xl shadow-lg2 overflow-hidden relative z-[5]">
          {STATS.map(([n, l], i) => (
            <div key={l} className={`px-[26px] py-[30px] ${i < 3 ? "border-r border-brd-hair" : ""}`}>
              <div className="font-display font-bold text-[38px] tracking-tight text-txt-strong tabular-nums">{n}</div>
              <div className="font-mono text-[11px] tracking-[0.12em] uppercase text-txt-muted2 mt-1">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="max-w-[1200px] mx-auto px-6 pt-[72px] pb-2">
        <div className="flex items-end justify-between gap-4 mb-7 flex-wrap">
          <div>
            <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-indigo-600 mb-2.5">Featured · Top ranked</div>
            <h2 className="font-display font-bold text-[clamp(26px,4vw,36px)] tracking-tight text-txt-strong">Colleges students shortlist most</h2>
          </div>
          <Link href="/colleges" className="flex items-center gap-1.5 h-[42px] px-4 rounded-[10px] border border-brd bg-surface text-txt-strong text-sm font-bold hover:border-indigo-600 hover:text-indigo-600 transition-colors whitespace-nowrap">View all 1,531 →</Link>
        </div>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5">
          {featured.map((c) => <CollegeCard key={c.id} c={c} />)}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="max-w-[1200px] mx-auto px-6 py-[72px]">
        <div className="text-center mb-11">
          <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-indigo-600 mb-2.5">Why PursueU</div>
          <h2 className="font-display font-bold text-[clamp(26px,4vw,36px)] tracking-tight text-txt-strong mb-3">Built for the decision, not the hype</h2>
          <p className="text-[16px] text-txt-muted max-w-[560px] mx-auto">Every figure is sourced and dated. No paid rankings, no clutter — just the data that actually decides an admission.</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
          {[
            ["Search that understands you", "Filter by state, course, fees, rating and package. Find colleges for JEE, KCET, COMEDK or NEET in seconds."],
            ["Compare side by side", "Line up to three colleges on fees, placements, recruiters and ratings. The best value in each row is highlighted for you."],
            ["Predict your chances", "Enter your exam rank and we sort matching colleges into safe, target and reach buckets instantly."],
          ].map(([t, b]) => (
            <div key={t} className="bg-surface border border-brd rounded-xl p-6 shadow-card">
              <div className="w-[46px] h-[46px] rounded-xl bg-brand-soft flex items-center justify-center mb-4">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
              </div>
              <h3 className="font-display font-bold text-[18px] text-txt-strong mb-2">{t}</h3>
              <p className="text-[14.5px] leading-relaxed text-txt-muted">{b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1200px] mx-auto mb-20 px-6">
        <div className="relative overflow-hidden rounded-3xl p-[clamp(36px,6vw,60px)] text-center shadow-brand" style={{ background: "linear-gradient(135deg,#4338CA,#4F46E5 55%,#6366F1)" }}>
          <h2 className="relative font-display font-bold text-[clamp(26px,4vw,40px)] tracking-tight text-white mb-3.5 text-balance">Not sure where you stand?</h2>
          <p className="relative text-[17px] text-indigo-100 max-w-[520px] mx-auto mb-7">Enter your exam rank and let the predictor sort colleges into safe, target and reach in one tap.</p>
          <div className="relative flex items-center justify-center gap-3 flex-wrap">
            <Link href="/predictor" className="h-[50px] px-[26px] rounded-xl bg-white text-indigo-700 text-[15px] font-bold flex items-center hover:bg-slate-50 transition-colors shadow-lg">Try the rank predictor</Link>
            <Link href="/colleges" className="h-[50px] px-6 rounded-xl border border-white/40 bg-white/10 text-white text-[15px] font-bold flex items-center hover:bg-white/20 transition-colors">Browse colleges first</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
