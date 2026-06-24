export function CardSkeleton() {
  const bar = "rounded-md bg-[linear-gradient(90deg,var(--sf2),var(--bd),var(--sf2))] bg-[length:800px_100%] animate-shimmer";
  return (
    <div className="bg-surface border border-brd rounded-xl p-5 overflow-hidden">
      <div className={`h-5 w-3/5 mb-3 ${bar}`} />
      <div className={`h-3.5 w-2/5 mb-5 ${bar}`} />
      <div className={`h-14 mb-4 ${bar}`} />
      <div className={`h-10 ${bar}`} />
    </div>
  );
}

export function EmptyState({ title, body, action }: { title: string; body: string; action?: React.ReactNode }) {
  return (
    <div className="bg-surface border border-brd rounded-xl py-14 px-7 text-center">
      <div className="w-14 h-14 rounded-[14px] bg-brand-soft flex items-center justify-center mx-auto mb-[18px]">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
      </div>
      <h3 className="font-display font-bold text-[20px] text-txt-strong mb-2">{title}</h3>
      <p className="text-[14.5px] text-txt-muted2 max-w-[400px] mx-auto mb-[22px]">{body}</p>
      {action}
    </div>
  );
}

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="bg-surface border border-rose-200 rounded-xl py-14 px-7 text-center">
      <div className="w-14 h-14 rounded-[14px] bg-rose-50 flex items-center justify-center mx-auto mb-[18px]">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><path d="M12 9v4" /><path d="M12 17h.01" /></svg>
      </div>
      <h3 className="font-display font-bold text-[20px] text-txt-strong mb-2">Something went wrong</h3>
      <p className="text-[14.5px] text-txt-muted2 max-w-[380px] mx-auto mb-[22px]">We couldn&apos;t load colleges right now. Check your connection and try again.</p>
      <button onClick={onRetry} className="h-11 px-[22px] rounded-[11px] bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 transition-colors">Try again</button>
    </div>
  );
}
