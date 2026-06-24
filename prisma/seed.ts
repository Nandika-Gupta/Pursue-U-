import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { COLLEGES } from "../src/data/colleges";

const prisma = new PrismaClient();

// Representative closing ranks that drive the rank predictor.
// Keyed by college id -> { exam: closingRank }.
const CLOSING: Record<string, Record<string, number>> = {
  "iit-madras": { "JEE Advanced": 16000 },
  "iit-bombay": { "JEE Advanced": 17000 },
  "iit-delhi": { "JEE Advanced": 16500 },
  "iit-kanpur": { "JEE Advanced": 18500 },
  "nit-trichy": { "JEE Main": 27000 },
  "nit-surathkal": { "JEE Main": 42000 },
  "iiit-hyderabad": { "JEE Main": 4000 },
  "dtu-delhi": { "JEE Main": 26000 },
  "vit-vellore": { "JEE Main": 120000 },
  "manipal-mit": { "JEE Main": 150000 },
  "rvce-bengaluru": { KCET: 3500, COMEDK: 7000 },
  "pes-bengaluru": { KCET: 6000, COMEDK: 12000 },
  "aiims-delhi": { NEET: 60 },
};

async function main() {
  console.log("Seeding PursueU database…");

  // Clean slate (order matters because of FKs)
  await prisma.savedComparison.deleteMany();
  await prisma.savedCollege.deleteMany();
  await prisma.cutoff.deleteMany();
  await prisma.review.deleteMany();
  await prisma.course.deleteMany();
  await prisma.college.deleteMany();

  for (const c of COLLEGES) {
    await prisma.college.create({
      data: {
        id: c.id,
        name: c.name,
        short: c.short,
        city: c.city,
        state: c.state,
        type: c.type,
        est: c.est,
        nirf: c.nirf,
        rating: c.rating,
        reviewsCount: c.reviews,
        placementRate: c.placementRate ?? null,
        feesYear: Math.round(c.feesYear),
        feesTotal: Math.round(c.feesTotal),
        avgPkg: c.avgPkg != null ? Math.round(c.avgPkg) : null,
        highPkg: c.highPkg != null ? Math.round(c.highPkg) : null,
        featured: c.featured,
        about: c.about,
        campus: c.campus,
        students: c.students,
        faculty: c.faculty,
        accreditation: c.accreditation,
        exams: c.exams,
        tags: c.tags,
        recruiters: c.recruiters,
        courses: {
          create: c.courses.map((x) => ({
            name: x.name,
            duration: x.dur,
            fees: Math.round(x.fees),
            seats: x.seats,
          })),
        },
        reviews: {
          create: c.reviewList.map((r) => ({
            author: r.author,
            role: r.role,
            year: r.year,
            rating: r.rating,
            text: r.text,
          })),
        },
        cutoffs: {
          create: Object.entries(CLOSING[c.id] ?? {}).map(([exam, closingRank]) => ({
            exam,
            closingRank,
          })),
        },
      },
    });
  }
  console.log(`  ✓ ${COLLEGES.length} colleges`);

  // Demo account so reviewers can log in immediately.
  const passwordHash = await bcrypt.hash("password123", 10);
  await prisma.user.upsert({
    where: { email: "demo@pursueu.app" },
    update: {},
    create: { email: "demo@pursueu.app", name: "Demo Student", passwordHash },
  });
  console.log("  ✓ demo user (demo@pursueu.app / password123)");

  console.log("Done.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
