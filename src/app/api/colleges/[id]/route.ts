import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const college = await prisma.college.findUnique({
    where: { id: params.id },
    include: {
      courses: true,
      reviews: { orderBy: { year: "desc" } },
      cutoffs: true,
    },
  });
  if (!college) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ college });
}
