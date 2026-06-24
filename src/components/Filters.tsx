"use client";

import { useState } from "react";
import { rupeeShort, lpa } from "@/lib/format";

export type FilterState = {
  types: string[]; states: string[]; exams: string[]; courses: string[];
  feeMax: number; ratingMin: number; pkgMin: number;
};
export const emptyFilters: FilterState = { types: [], states: [], exams: [], courses: [], feeMax: 2500000, ratingMin: 0, pkgMin: 0 };

const TYPES = ["IIT", "NIT", "IIIT", "Private", "Government", "Medical"];
const STATES = ["Delhi", "Maharashtra", "Tamil Nadu", "Karnataka", "Telangana", "Uttar Pradesh", "Rajasthan"];
const COURSES = ["Computer Science", "AI", "Data Science", "Electronics", "Mechanical", "MBBS"];
const EXAMS = ["JEE Advanced", "JEE Main", "KCET", "COMEDK", "NEET", "BITSAT", "VITEEE"];

export function Filters({ value, onChange }: { value: FilterState; onChange: (f: FilterState) => void }) {
  const [open, setOpen] = useState(false);
  const toggle = (key: "types" | "states" | "exams" | "courses", v: string) => {
    const arr = value[key];
    onChange({ ...value, [key]: arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v] });
  };
  const active = value.types.length + value.states.length + value.exams.length + value.courses.length + (value.ratingMin > 0 ? 1 : 0) + (value.feeMax < 2500000 ? 1 : 0) + (value.pkgMin > 0 ? 1 : 0);

  const chip = (on: boolean) =>
    `px-3 py-[7px] rounded-full border text-[12.5px] font-semibold cursor-pointer transition-colors ${on ? "border-indigo-600 bg-brand-soft text-indigo-600" : "border-brd bg-surface text-txt-muted hover:border-indigo-300"}`;

  return (
    <aside className="w-full md:w-[268px] md:flex-none md:sticky md:top-[84px]">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-[16px] text-txt-strong">Filters</span>
          {active > 0 && <span className="min-w-[20px] h-5 px-1.5 rounded-[10px] bg-indigo-600 text-white text-[11px] font-bold inline-flex items-center justify-center">{active}</span>}
        </div>
        {active > 0 && <button onClick={() => onChange(emptyFilters)} className="text-[13px] font-bold text-indigo-600">Clear all</button>}
      </div>
      <button onClick={() => setOpen((o) => !o)} className="md:hidden w-full h-11 rounded-[11px] border border-brd bg-surface text-sm font-bold text-txt-strong mb-3">{open ? "Hide filters" : "Show filters"}</button>

      <div className={`${open ? "block" : "hidden"} md:block bg-surface border border-brd rounded-xl px-[18px] pt-1.5 pb-3.5 shadow-card`}>
        <Group label="College type">
          <div className="flex flex-col gap-0.5 -mx-2">
            {TYPES.map((t) => {
              const on = value.types.includes(t);
              return (
                <label key={t} onClick={() => toggle("types", t)} className="flex items-center gap-2.5 px-2 py-[7px] rounded-lg cursor-pointer hover:bg-page">
                  <span className={`w-[18px] h-[18px] rounded-[5px] flex items-center justify-center flex-none ${on ? "bg-indigo-600" : "border-[1.5px] border-brd-input"}`}>{on && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>}</span>
                  <span className="flex-1 text-sm font-semibold text-txt-body">{t}</span>
                </label>
              );
            })}
          </div>
        </Group>
        <Group label="State">
          <div className="flex flex-col gap-0.5 -mx-2">
            {STATES.map((t) => {
              const on = value.states.includes(t);
              return (
                <label key={t} onClick={() => toggle("states", t)} className="flex items-center gap-2.5 px-2 py-[7px] rounded-lg cursor-pointer hover:bg-page">
                  <span className={`w-[18px] h-[18px] rounded-[5px] flex items-center justify-center flex-none ${on ? "bg-indigo-600" : "border-[1.5px] border-brd-input"}`}>{on && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>}</span>
                  <span className="flex-1 text-sm font-semibold text-txt-body">{t}</span>
                </label>
              );
            })}
          </div>
        </Group>
        <Group label="Course">
          <div className="flex flex-wrap gap-[7px] mb-3.5">{COURSES.map((c) => <button key={c} onClick={() => toggle("courses", c)} className={chip(value.courses.includes(c))}>{c}</button>)}</div>
        </Group>
        <Group label="Entrance exam">
          <div className="flex flex-wrap gap-[7px] mb-3.5">{EXAMS.map((c) => <button key={c} onClick={() => toggle("exams", c)} className={chip(value.exams.includes(c))}>{c}</button>)}</div>
        </Group>
        <Group label="Minimum rating">
          <div className="flex gap-[7px] mb-3.5">
            {[[0, "Any"], [4, "4.0+"], [4.5, "4.5+"]].map(([v, l]) => {
              const on = value.ratingMin === v;
              return <button key={l} onClick={() => onChange({ ...value, ratingMin: v as number })} className={`flex-1 py-2 rounded-[9px] border text-[13px] font-bold transition-colors ${on ? "border-indigo-600 bg-brand-soft text-indigo-600" : "border-brd bg-surface text-txt-muted hover:border-indigo-300"}`}>{l}</button>;
            })}
          </div>
        </Group>
        <Group label="Max total fees" hint={rupeeShort(value.feeMax)}>
          <input type="range" min={100000} max={2500000} step={100000} value={value.feeMax} onChange={(e) => onChange({ ...value, feeMax: +e.target.value })} className="w-full accent-indigo-600 mb-3.5 cursor-pointer" />
        </Group>
        <Group label="Min avg package" hint={value.pkgMin ? lpa(value.pkgMin) + "+" : "Any"} last>
          <input type="range" min={0} max={2500000} step={100000} value={value.pkgMin} onChange={(e) => onChange({ ...value, pkgMin: +e.target.value })} className="w-full accent-indigo-600 cursor-pointer" />
        </Group>
      </div>
    </aside>
  );
}

function Group({ label, hint, children, last }: { label: string; hint?: string; children: React.ReactNode; last?: boolean }) {
  return (
    <div className={`pt-3.5 ${last ? "pb-1.5" : "border-b border-brd-hair"}`}>
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-txt-muted2">{label}</span>
        {hint && <span className="font-display text-[13px] font-bold text-indigo-600">{hint}</span>}
      </div>
      {children}
    </div>
  );
}
