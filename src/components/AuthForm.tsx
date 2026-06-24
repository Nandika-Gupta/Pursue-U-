"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useApp } from "./providers";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const { login, signup } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const isSignup = mode === "signup";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    if (isSignup && !name.trim()) return setErr("Please enter your name");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return setErr("Enter a valid email address");
    if (password.length < 6) return setErr("Password must be at least 6 characters");
    setBusy(true);
    const error = isSignup ? await signup(name.trim(), email, password) : await login(email, password);
    setBusy(false);
    if (error) return setErr(error);
    router.push("/saved");
  };

  const inputCls = "w-full h-[50px] px-[15px] rounded-[11px] border border-brd-input bg-surface text-[15px] text-txt-strong outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/20 transition";
  const labelCls = "block font-mono text-[10.5px] tracking-[0.1em] uppercase text-txt-muted2 mb-2";

  return (
    <main className="min-h-screen flex">
      <div className="hidden md:flex flex-1 relative overflow-hidden flex-col justify-between p-[52px] text-white" style={{ background: "linear-gradient(160deg,#4338CA,#4F46E5 55%,#6366F1)" }}>
        <div className="absolute -top-[120px] -right-[80px] w-[380px] h-[380px] rounded-full" style={{ background: "radial-gradient(circle,rgba(255,255,255,.14),transparent 68%)" }} />
        <Link href="/" className="relative flex items-center gap-3">
          <span className="w-9 h-9 rounded-[11px] bg-white/15 flex items-center justify-center"><svg width="21" height="21" viewBox="0 0 24 24" fill="none"><path d="M5 17.5 L11 11 L14.5 14 L19 7" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /><circle cx="19" cy="7" r="2.6" fill="#F59E0B" stroke="#fff" strokeWidth="1.4" /></svg></span>
          <span className="font-display font-bold text-[22px]">PursueU</span>
        </Link>
        <div className="relative">
          <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-indigo-200 mb-3.5">Discover · Compare · Decide</div>
          <h2 className="font-display font-bold text-[34px] leading-[1.15] tracking-tight mb-7 max-w-[380px] text-balance">Your college shortlist, in one calm place.</h2>
          <div className="flex flex-col gap-3.5 max-w-[360px]">
            {["Save colleges as you browse", "Store side-by-side comparisons", "Everything syncs to your account"].map((t) => (
              <div key={t} className="flex items-center gap-2.5 text-[14.5px] text-indigo-100"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A5B4FC" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>{t}</div>
            ))}
          </div>
        </div>
        <div className="relative text-[13px] text-indigo-200">© 2026 PursueU · Made in India</div>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-8 bg-page">
        <div className="w-full max-w-[404px]">
          <Link href="/" className="inline-flex items-center gap-1.5 h-[34px] pl-2 pr-3 rounded-[9px] text-[13px] font-bold text-txt-muted hover:text-indigo-600 mb-6 transition-colors"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></svg>Back to home</Link>
          <h1 className="font-display font-bold text-[30px] tracking-tight text-txt-strong mb-2">{isSignup ? "Create your account" : "Welcome back"}</h1>
          <p className="text-[15px] text-txt-muted mb-6 leading-snug">{isSignup ? "Save colleges, store comparisons, and pick up right where you left off." : "Log in to reach your saved colleges and comparisons."}</p>

          {err && <div className="flex items-center gap-2.5 bg-rose-50 border border-rose-200 rounded-[11px] px-3.5 py-3 mb-[18px]"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-none"><circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" /></svg><span className="text-[13.5px] font-semibold text-rose-700">{err}</span></div>}

          <form onSubmit={submit} className="flex flex-col gap-4">
            {isSignup && <div><label className={labelCls}>Full name</label><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Aarav Sharma" autoComplete="name" className={inputCls} /></div>}
            <div><label className={labelCls}>Email address</label><input value={email} onChange={(e) => setEmail(e.target.value)} type="email" inputMode="email" placeholder="you@example.com" autoComplete="email" className={inputCls} /></div>
            <div>
              <label className={labelCls}>Password</label>
              <div className="relative">
                <input value={password} onChange={(e) => setPassword(e.target.value)} type={show ? "text" : "password"} placeholder="At least 6 characters" className={`${inputCls} pr-16`} />
                <button type="button" onClick={() => setShow((s) => !s)} className="absolute top-0 right-0 h-[50px] px-3.5 text-[12.5px] font-bold text-txt-muted2">{show ? "Hide" : "Show"}</button>
              </div>
            </div>
            <button type="submit" disabled={busy} className="h-[50px] rounded-xl bg-indigo-600 text-white text-[15px] font-bold hover:bg-indigo-700 transition-colors shadow-brand-sm mt-1 disabled:opacity-60">{busy ? "Please wait…" : isSignup ? "Create account" : "Log in"}</button>
          </form>

          <p className="text-center text-sm text-txt-muted mt-[22px]">{isSignup ? "Already have an account?" : "New to PursueU?"} <Link href={isSignup ? "/login" : "/signup"} className="text-indigo-600 font-bold">{isSignup ? "Log in" : "Create an account"}</Link></p>
          <p className="text-center text-[12px] text-txt-subtle mt-[18px]">Demo · try <span className="font-semibold">demo@pursueu.app</span> / <span className="font-semibold">password123</span></p>
        </div>
      </div>
    </main>
  );
}
