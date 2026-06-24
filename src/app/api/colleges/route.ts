import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const SORTS = {
  nirf: { nirf: "asc" },
  rating: { rating: "desc" },
  feesLow: { feesTotal: "asc" },
  pkgHigh: { avgPkg: "desc" },
} as const;

export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const q = (sp.get("q") ?? "").trim();
  const types = sp.getAll("type");
  const states = sp.getAll("state");
  const exams = sp.getAll("exam");
  const courses = sp.getAll("course");
  const feeMax = Number(sp.get("feeMax") ?? 0);
  const ratingMin = Number(sp.get("ratingMin") ?? 0);
  const pkgMin = Number(sp.get("pkgMin") ?? 0);
  const sort = (sp.get("sort") ?? "nirf") as keyof typeof SORTS;
  const page = Math.max(1, Number(sp.get("page") ?? 1));
  const perPage = Math.min(24, Math.max(3, Number(sp.get("perPage") ?? 6)));

  const where: Prisma.CollegeWhereInput = { AND: [] };
  const AND = where.AND as Prisma.CollegeWhereInput[];

  if (q) {
    AND.push({
      OR: [
        { name: { contains: q, mode: "insensitive" } },
        { city: { contains: q, mode: "insensitive" } },
        { state: { contains: q, mode: "insensitive" } },
        { short: { contains: q, mode: "insensitive" } },
        { type: { contains: q, mode: "insensitive" } },
      ],
    });
  }
  if (types.length) AND.push({ type: { in: types } });
  if (states.length) AND.push({ state: { in: states } });
  if (exams.length) AND.push({ exams: { hasSome: exams } });
  if (courses.length) {
    AND.push({
      OR: courses.map((c) => ({
        courses: { some: { name: { contains: c, mode: "insensitive" } } },
      })),
    });
  }
  if (feeMax > 0) AND.push({ feesTotal: { lte: feeMax } });
  if (ratingMin > 0) AND.push({ rating: { gte: ratingMin } });
  if (pkgMin > 0) AND.push({ avgPkg: { gte: pkgMin } });

  const [total, items] = await Promise.all([
    prisma.college.count({ where }),
    prisma.college.findMany({
      where,
      orderBy: SORTS[sort] ?? SORTS.nirf,
      skip: (page - 1) * perPage,
      take: perPage,
    }),
  ]);

  return NextResponse.json({
    items,
    total,
    page,
    perPage,
    pageCount: Math.max(1, Math.ceil(total / perPage)),
  });
}
