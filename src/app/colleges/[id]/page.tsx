import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { DetailClient } from "@/components/DetailClient";
import { accentFor, accentSoftFor, lpa, rupeeShort, inum, nirfLabel } from "@/lib/format";
import type { CollegeDetail } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function CollegeDetailPage({ params }: { params: { id: string } }) {
  const college = (await prisma.college.findUnique({
    where: { id: params.id },
    include: { courses: true, reviews: { orderBy: { year: "desc" } }, cutoffs: true },
  })) as unknown as CollegeDetail | null;

  if (!college) notFound();
  const accent = accentFor(college.type);

  const facts: [string, string][] = [
    ["Location", `${college.city}, ${college.state}`],
    ["Established", String(college.est)],
    ["Campus size", college.campus],
    ["Students", inum(college.students)],
    ["Faculty", inum(college.faculty)],
    ["Entrance exam", college.exams.join(" · ")],
    ["Accreditation", college.accreditation],
    ["Type", college.type],
  ];

  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden text-white" style={{ background: `linear-gradient(135deg,${accent},#0F172A 130%)` }}>
        <div className="max-w-[1200px] mx-auto px-6 pt-10 pb-12">
          <Link href="/colleges" className="inline-flex items-center gap-1.5 text-[13px] font-bold text-white/80 hover:text-white mb-6">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></svg>All colleges
          </Link>
          <div className="flex items-start justify-between gap-6 flex-col md:flex-row">
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-3">
                {college.tags.map((t) => <span key={t} className="font-mono text-[10px] tracking-[0.08em] uppercase font-bold px-2.5 py-1 rounded-md bg-white/15 text-white">{t}</span>)}
              </div>
              <h1 className="font-display font-bold text-[clamp(28px,5vw,44px)] tracking-tight leading-[1.08] mb-2.5 text-balance">{college.name}</h1>
              <div className="flex items-center gap-4 flex-wrap text-[15px] text-white/85 font-medium">
                <span className="flex items-center gap-1.5"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>{college.city}, {college.state}</span>
                <span className="flex items-center gap-1.5"><svg width="15" height="15" viewBox="0 0 24 24" fill="#F59E0B"><path d="m12 2 3 6.5 7 .9-5 4.8 1.3 7L12 18l-6.6 3.2 1.3-7-5-4.8 7-.9z" /></svg>{college.rating.toFixed(1)} · {inum(college.reviewsCount)} reviews</span>
                <span>{nirfLabel(college.type, college.nirf)}</span>
              </div>
            </div>
            <DetailClient id={college.id} />
          </div>
        </div>
      </section>

      <DetailTabs
        college={college}
        accent={accent}
        facts={facts}
        stats={{
          avg: college.avgPkg ? lpa(college.avgPkg) : "—",
          high: rupeeShort(college.highPkg),
          rate: college.placementRate ? `${college.placementRate}%` : "—",
          nirf: `#${college.nirf}`,
        }}
        courseRows={college.courses.map((c) => ({ ...c, feesLabel: rupeeShort(c.fees) }))}
        accentSoft={accentSoftFor(college.type)}
      />

      <QuickFacts facts={facts} />
    </main>
  );
}

function QuickFacts({ facts }: { facts: [string, string][] }) {
  return (
    <section className="max-w-[1200px] mx-auto px-6 pb-20">
      <h2 className="font-display font-bold text-[22px] text-txt-strong mb-4">Quick facts</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-brd rounded-xl overflow-hidden border border-brd">
        {facts.map(([k, v]) => (
          <div key={k} className="bg-surface p-[18px]">
            <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-txt-subtle mb-1.5">{k}</div>
            <div className="text-[15px] font-bold text-txt-strong">{v}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Server-rendered tab content; the tab switcher itself is client (below in DetailClient bundle).
import { DetailSections } from "@/components/DetailClient";
function DetailTabs(props: React.ComponentProps<typeof DetailSections>) {
  return <DetailSections {...props} />;
}
