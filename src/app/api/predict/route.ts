import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { bucketFor, type Bucket } from "@/lib/predictor";

export const dynamic = "force-dynamic";

// GET ?exam=JEE%20Advanced&rank=5000
export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const exam = sp.get("exam") ?? "";
  const rank = Number(sp.get("rank") ?? 0);

  if (!exam || !rank || rank <= 0) {
    return NextResponse.json({ safe: [], target: [], reach: [], total: 0 });
  }

  const cutoffs = await prisma.cutoff.findMany({
    where: { exam },
    include: { college: true },
    orderBy: { closingRank: "asc" },
  });

  const groups: Record<Bucket, unknown[]> = { safe: [], target: [], reach: [] };
  for (const c of cutoffs) {
    const bucket = bucketFor(rank, c.closingRank);
    if (!bucket) continue;
    groups[bucket].push({
      id: c.college.id,
      name: c.college.name,
      city: c.college.city,
      state: c.college.state,
      type: c.college.type,
      rating: c.college.rating,
      avgPkg: c.college.avgPkg,
      closingRank: c.closingRank,
    });
  }

  const total = groups.safe.length + groups.target.length + groups.reach.length;
  return NextResponse.json({ ...groups, total, exam, rank });
}
