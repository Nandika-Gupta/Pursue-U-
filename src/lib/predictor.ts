// Rank-predictor matching logic, shared by the API route and any client preview.
export type Bucket = "safe" | "target" | "reach";

export const PREDICTOR_EXAMS = [
  "JEE Advanced",
  "JEE Main",
  "KCET",
  "COMEDK",
  "NEET",
] as const;
export type PredictorExam = (typeof PREDICTOR_EXAMS)[number];

/**
 * Given a candidate rank and a college's closing rank, classify the chance.
 * Returns null when the rank is too far past the cutoff to be realistic.
 */
export function bucketFor(rank: number, closingRank: number): Bucket | null {
  if (closingRank <= 0) return null;
  const ratio = rank / closingRank;
  if (ratio <= 0.7) return "safe";
  if (ratio <= 1.0) return "target";
  if (ratio <= 1.6) return "reach";
  return null;
}

export const BUCKET_META: Record<Bucket, { label: string; tone: string }> = {
  safe: { label: "Safe bet", tone: "emerald" },
  target: { label: "Target", tone: "amber" },
  reach: { label: "Reach", tone: "blue" },
};
