import Link from "next/link";

export default function NotFound() {
  return (
    <main className="max-w-[600px] mx-auto px-6 py-28 text-center">
      <div className="font-mono text-[12px] tracking-[0.14em] uppercase text-indigo-600 mb-3">404</div>
      <h1 className="font-display font-bold text-[34px] tracking-tight text-txt-strong mb-3">We couldn&apos;t find that page</h1>
      <p className="text-[15px] text-txt-muted mb-7">The college or page you&apos;re looking for may have moved.</p>
      <Link href="/" className="inline-flex h-11 px-[22px] rounded-[11px] bg-indigo-600 text-white text-sm font-bold items-center hover:bg-indigo-700 transition-colors">Back to home</Link>
    </main>
  );
}
