import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getUserId } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const userId = await getUserId();
  if (!userId) return NextResponse.json({ comparisons: [] });
  const comparisons = await prisma.savedComparison.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ comparisons });
}

export async function POST(req: Request) {
  const userId = await getUserId();
  if (!userId) return NextResponse.json({ error: "Sign in to save comparisons" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = z
    .object({ title: z.string().min(1), collegeIds: z.array(z.string()).min(2).max(3) })
    .safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Add at least 2 colleges" }, { status: 400 });

  const comparison = await prisma.savedComparison.create({
    data: { userId, title: parsed.data.title, collegeIds: parsed.data.collegeIds },
  });
  return NextResponse.json({ comparison });
}

export async function DELETE(req: Request) {
  const userId = await getUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await prisma.savedComparison.deleteMany({ where: { id, userId } });
  return NextResponse.json({ ok: true });
}
