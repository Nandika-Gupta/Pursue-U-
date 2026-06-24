"use client";

import Link from "next/link";
import { useState } from "react";
import { useApp } from "./providers";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3 flex-none">
      <span className="relative w-[34px] h-[34px] rounded-[10px] bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-brand-sm">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M5 17.5 L11 11 L14.5 14 L19 7" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /><circle cx="19" cy="7" r="2.6" fill="#F59E0B" stroke="#fff" strokeWidth="1.4" /></svg>
      </span>
      <span className="font-display font-bold text-[21px] tracking-tight text-txt-strong">Pursue<span className="text-indigo-600">U</span></span>
    </Link>
  );
}

export function Navbar() {
  const { theme, toggleTheme, user, logout, savedIds, compareIds } = useApp();
  const [open, setOpen] = useState(false);

  const navLink = "px-3.5 py-2 rounded-[9px] text-sm font-semibold text-txt-body hover:bg-surface-sunken hover:text-indigo-600 transition-colors";

  return (
    <header className="sticky top-0 z-50 bg-[var(--navbg)] backdrop-blur-xl border-b border-brd">
      <div className="max-w-[1200px] mx-auto px-6 h-[68px] flex items-center gap-7">
        <Logo />
        <nav className="hidden md:flex items-center gap-1 ml-1">
          <Link href="/colleges" className={navLink}>Explore colleges</Link>
          <Link href="/compare" className={navLink}>Compare</Link>
          <Link href="/predictor" className={navLink}>Predictor</Link>
        </nav>
        <div className="flex-1" />

        <Link href="/compare" title="Compare" className="hidden md:flex relative items-center gap-2 h-10 px-3 rounded-[10px] border border-brd bg-surface text-txt-body text-[13px] font-semibold hover:border-indigo-300 hover:text-indigo-600 transition-colors">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5" /><path d="M8 21H3v-5" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" /></svg>
          <span className="hidden sm:inline">Compare</span>
          {compareIds.length > 0 && <span className="min-w-[18px] h-[18px] px-1.5 rounded-[9px] bg-indigo-600 text-white text-[11px] font-bold inline-flex items-center justify-center">{compareIds.length}</span>}
        </Link>

        <Link href="/predictor" className="hidden md:flex items-center gap-2 h-10 px-[18px] rounded-[10px] bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 transition-colors shadow-brand-sm whitespace-nowrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" /></svg>
          Predict my rank
        </Link>

        <button onClick={toggleTheme} title="Toggle dark mode" aria-label="Toggle dark mode" className="flex-none w-10 h-10 rounded-[10px] border border-brd bg-surface text-txt-body hover:border-indigo-300 hover:text-indigo-600 flex items-center justify-center transition-colors">
          {theme === "dark" ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
          )}
        </button>

        {user ? (
          <div className="hidden md:flex items-center gap-2">
            <Link href="/saved" title="Saved" className="relative flex items-center gap-2 h-10 px-3 rounded-[10px] border border-brd bg-surface text-txt-body text-[13px] font-semibold hover:border-indigo-300 hover:text-indigo-600 transition-colors">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>
              <span className="hidden sm:inline">Saved</span>
              {savedIds.length > 0 && <span className="min-w-[18px] h-[18px] px-1.5 rounded-[9px] bg-amber-500 text-white text-[11px] font-bold inline-flex items-center justify-center">{savedIds.length}</span>}
            </Link>
            <div className="flex items-center gap-2 pl-2 border-l border-brd">
              <Link href="/saved" title={user.email} className="w-[34px] h-[34px] rounded-full bg-indigo-600 text-white font-bold text-sm flex items-center justify-center flex-none">{user.name.charAt(0).toUpperCase()}</Link>
              <button onClick={logout} className="h-10 px-3 rounded-[10px] text-[13px] font-bold text-txt-muted hover:text-rose-600 transition-colors">Logout</button>
            </div>
          </div>
        ) : (
          <div className="hidden md:flex items-center gap-2">
            <Link href="/login" className="h-10 px-3.5 rounded-[10px] border border-brd bg-surface text-txt-body text-sm font-bold flex items-center hover:border-indigo-600 hover:text-indigo-600 transition-colors">Log in</Link>
            <Link href="/signup" className="h-10 px-[18px] rounded-[10px] bg-indigo-600 text-white text-sm font-bold flex items-center hover:bg-indigo-700 transition-colors shadow-brand-sm">Sign up</Link>
          </div>
        )}

        <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="md:hidden flex-none w-10 h-10 rounded-[10px] border border-brd bg-surface text-txt-strong flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden flex flex-col border-t border-brd bg-surface animate-fade">
          <div className="px-[18px] py-2.5 flex flex-col gap-0.5">
            {[["/colleges", "Explore colleges"], ["/compare", "Compare colleges"], ["/predictor", "Rank predictor"], ...(user ? [["/saved", "Saved colleges"]] : [])].map(([href, label]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="px-2.5 py-3 rounded-[9px] text-[15px] font-semibold text-txt-body">{label}</Link>
            ))}
            <div className="h-px bg-brd my-2" />
            {user ? (
              <div className="flex items-center justify-between gap-2.5 px-2.5">
                <span className="text-sm text-txt-muted font-semibold">Signed in as {user.name}</span>
                <button onClick={() => { logout(); setOpen(false); }} className="h-10 px-4 rounded-[10px] border border-brd bg-surface text-rose-600 text-sm font-bold">Logout</button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Link href="/login" onClick={() => setOpen(false)} className="flex-1 h-[46px] rounded-[11px] border border-brd bg-surface text-txt-body text-[15px] font-bold flex items-center justify-center">Log in</Link>
                <Link href="/signup" onClick={() => setOpen(false)} className="flex-1 h-[46px] rounded-[11px] bg-indigo-600 text-white text-[15px] font-bold flex items-center justify-center">Sign up</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
