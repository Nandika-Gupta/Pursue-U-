"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

type User = { id: string; name: string; email: string } | null;
type Comparison = { id: string; title: string; collegeIds: string[]; createdAt: string };

type Ctx = {
  theme: "light" | "dark";
  toggleTheme: () => void;
  user: User;
  authReady: boolean;
  login: (email: string, password: string) => Promise<string | null>;
  signup: (name: string, email: string, password: string) => Promise<string | null>;
  logout: () => Promise<void>;
  savedIds: string[];
  compareIds: string[];
  comparisons: Comparison[];
  toggleSave: (id: string) => void;
  toggleCompare: (id: string) => string | null;
  clearCompare: () => void;
  saveComparison: (title: string) => Promise<string | null>;
  removeComparison: (id: string) => void;
};

const C = createContext<Ctx>(null as unknown as Ctx);
export const useApp = () => useContext(C);

const ls = {
  get<T>(k: string, fb: T): T {
    try { return JSON.parse(localStorage.getItem(k) || "null") ?? fb; } catch { return fb; }
  },
  set(k: string, v: unknown) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

export function Providers({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [user, setUser] = useState<User>(null);
  const [authReady, setAuthReady] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [comparisons, setComparisons] = useState<Comparison[]>([]);

  // theme
  useEffect(() => {
    const t = (localStorage.getItem("pursueu.theme") as "light" | "dark") || "light";
    setTheme(t);
    document.documentElement.setAttribute("data-theme", t);
  }, []);
  const toggleTheme = useCallback(() => {
    setTheme((p) => {
      const n = p === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", n);
      localStorage.setItem("pursueu.theme", n);
      return n;
    });
  }, []);

  // hydrate local state
  useEffect(() => {
    setCompareIds(ls.get("pursueu.compare", []));
  }, []);

  // pull server state when logged in, else local
  const syncFromServer = useCallback(async () => {
    const [s, c] = await Promise.all([
      fetch("/api/saved").then((r) => r.json()),
      fetch("/api/comparisons").then((r) => r.json()),
    ]);
    setSavedIds(s.ids ?? []);
    setComparisons(c.comparisons ?? []);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const me = await fetch("/api/auth/me").then((r) => r.json());
        if (me.user) {
          setUser(me.user);
          await syncFromServer();
        } else {
          setSavedIds(ls.get("pursueu.saved", []));
          setComparisons(ls.get("pursueu.cmp", []));
        }
      } finally {
        setAuthReady(true);
      }
    })();
  }, [syncFromServer]);

  const persistLocal = (saved: string[], cmp: Comparison[]) => {
    if (!user) { ls.set("pursueu.saved", saved); ls.set("pursueu.cmp", cmp); }
  };

  const toggleSave = useCallback((id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev];
      if (user) fetch("/api/saved", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ collegeId: id }) });
      else ls.set("pursueu.saved", next);
      return next;
    });
  }, [user]);

  const toggleCompare = useCallback((id: string): string | null => {
    let msg: string | null = null;
    setCompareIds((prev) => {
      if (prev.includes(id)) { const n = prev.filter((x) => x !== id); ls.set("pursueu.compare", n); return n; }
      if (prev.length >= 3) { msg = "Compare holds up to 3 colleges"; return prev; }
      const n = [...prev, id]; ls.set("pursueu.compare", n); return n;
    });
    return msg;
  }, []);

  const clearCompare = useCallback(() => { setCompareIds([]); ls.set("pursueu.compare", []); }, []);

  const saveComparison = useCallback(async (title: string): Promise<string | null> => {
    if (compareIds.length < 2) return "Add at least 2 colleges to save";
    if (user) {
      const res = await fetch("/api/comparisons", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, collegeIds: compareIds }) });
      if (!res.ok) return (await res.json()).error ?? "Could not save";
      const { comparison } = await res.json();
      setComparisons((p) => [comparison, ...p]);
    } else {
      const snap: Comparison = { id: "cmp" + Date.now(), title, collegeIds: [...compareIds], createdAt: new Date().toISOString() };
      setComparisons((p) => { const n = [snap, ...p]; ls.set("pursueu.cmp", n); return n; });
    }
    return null;
  }, [compareIds, user]);

  const removeComparison = useCallback((id: string) => {
    setComparisons((p) => { const n = p.filter((x) => x.id !== id); persistLocal(savedIds, n); return n; });
    if (user) fetch(`/api/comparisons?id=${id}`, { method: "DELETE" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, savedIds]);

  const login: Ctx["login"] = async (email, password) => {
    const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    const data = await res.json();
    if (!res.ok) return data.error ?? "Login failed";
    setUser(data.user); await syncFromServer(); return null;
  };
  const signup: Ctx["signup"] = async (name, email, password) => {
    const res = await fetch("/api/auth/signup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, password }) });
    const data = await res.json();
    if (!res.ok) return data.error ?? "Sign up failed";
    setUser(data.user); await syncFromServer(); return null;
  };
  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setSavedIds(ls.get("pursueu.saved", []));
    setComparisons(ls.get("pursueu.cmp", []));
  };

  return (
    <C.Provider value={{ theme, toggleTheme, user, authReady, login, signup, logout, savedIds, compareIds, comparisons, toggleSave, toggleCompare, clearCompare, saveComparison, removeComparison }}>
      {children}
    </C.Provider>
  );
}
