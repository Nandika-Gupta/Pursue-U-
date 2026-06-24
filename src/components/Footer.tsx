import Link from "next/link";

export function Footer() {
  const col = (title: string, links: [string, string][]) => (
    <div>
      <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-slate-500 mb-3.5">{title}</div>
      <div className="flex flex-col gap-2.5">
        {links.map(([href, label]) => (
          <Link key={label} href={href} className="text-sm text-slate-300 hover:text-white transition-colors">{label}</Link>
        ))}
      </div>
    </div>
  );
  return (
    <footer className="bg-[#0F172A] text-slate-300 px-6 pt-14 pb-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex justify-between gap-10 flex-wrap pb-10 border-b border-slate-800">
          <div className="max-w-[300px]">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-[34px] h-[34px] rounded-[10px] bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M5 17.5 L11 11 L14.5 14 L19 7" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /><circle cx="19" cy="7" r="2.6" fill="#F59E0B" stroke="#0F172A" strokeWidth="1.4" /></svg>
              </span>
              <span className="font-display font-bold text-[20px] text-white">Pursue<span className="text-indigo-300">U</span></span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 mb-3.5">Discover. Compare. Decide. The calm way to choose your college across India.</p>
            <div className="font-mono text-[11px] tracking-[0.1em] uppercase text-slate-500">Data sources · NIRF · NAAC · official reports</div>
          </div>
          <div className="flex gap-14 flex-wrap">
            {col("Product", [["/colleges", "Explore colleges"], ["/compare", "Compare"], ["/predictor", "Rank predictor"]])}
            {col("Exams", [["/colleges", "JEE Main & Advanced"], ["/colleges", "KCET & COMEDK"], ["/colleges", "NEET"]])}
            {col("Company", [["/", "About"], ["/", "How we verify data"], ["/", "Contact"]])}
          </div>
        </div>
        <div className="flex justify-between items-center gap-4 flex-wrap pt-6 text-[13px] text-slate-500">
          <span>© 2026 PursueU. A student-first college discovery platform.</span>
          <span>Made in India · Figures are representative</span>
        </div>
      </div>
    </footer>
  );
}
