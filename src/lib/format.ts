// Indian-format money + display helpers and category accent colors.
export const L = 100_000;
export const CR = 10_000_000;

function trim(x: number): string {
  const r = Math.round(x * 10) / 10;
  return Number.isInteger(r) ? String(r) : r.toFixed(1);
}

export function rupeeShort(n: number | null | undefined): string {
  if (n == null) return "—";
  if (n >= CR) return "₹" + trim(n / CR) + " Cr";
  if (n >= L) return "₹" + trim(n / L) + " L";
  if (n >= 1000) return "₹" + trim(n / 1000) + "K";
  return "₹" + n;
}

export function lpa(n: number | null | undefined): string {
  if (n == null) return "—";
  return "₹" + trim(n / L) + " LPA";
}

export function inum(n: number | null | undefined): string {
  return n == null ? "—" : n.toLocaleString("en-IN");
}

export type CollegeType = "IIT" | "NIT" | "IIIT" | "Private" | "Government" | "Medical";

const ACCENT: Record<string, string> = {
  IIT: "#4F46E5", NIT: "#2563EB", IIIT: "#8B5CF6",
  Private: "#059669", Government: "#0EA5E9", Medical: "#E11D48",
};
const ACCENT_SOFT: Record<string, string> = {
  IIT: "#EEF2FF", NIT: "#EFF6FF", IIIT: "#F3F0FF",
  Private: "#ECFDF5", Government: "#F0F9FF", Medical: "#FFF1F2",
};

export const accentFor = (t: string) => ACCENT[t] ?? "#4F46E5";
export const accentSoftFor = (t: string) => ACCENT_SOFT[t] ?? "#EEF2FF";

export const nirfLabel = (type: string, nirf: number) =>
  type === "Medical" ? `#${nirf} Medical` : `NIRF #${nirf}`;
