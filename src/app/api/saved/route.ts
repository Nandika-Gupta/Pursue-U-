import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getUserId } from "@/lib/auth";

export const dynamic = "force-dynamic";

// GET -> ["iit-bombay", ...] ids the user has saved
export async function GET() {
  const userId = await getUserId();
  if (!userId) return NextResponse.json({ ids: [] });
  const rows = await prisma.savedCollege.findMany({
    where: { userId },
    select: { collegeId: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ ids: rows.map((r) => r.collegeId) });
}

// POST { collegeId } -> toggles saved state, returns { saved: boolean }
export async function POST(req: Request) {
  const userId = await getUserId();
  if (!userId) return NextResponse.json({ error: "Sign in to save colleges" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = z.object({ collegeId: z.string() }).safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  const { collegeId } = parsed.data;

  const existing = await prisma.savedCollege.findUnique({
    where: { userId_collegeId: { userId, collegeId } },
  });
  if (existing) {
    await prisma.savedCollege.delete({ where: { id: existing.id } });
    return NextResponse.json({ saved: false });
  }
  await prisma.savedCollege.create({ data: { userId, collegeId } });
  return NextResponse.json({ saved: true });
}
