import { PrismaClient } from "@prisma/client";
import fs from "node:fs";
import path from "node:path";

const prisma = new PrismaClient();

function parseCSV(content: string) {
  const lines = content.trim().split(/\r?\n/);
  const headers = lines.shift()!.split(",");
  return lines.map(line => {
    const cols = line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/);
    const row: Record<string, string> = {};
    headers.forEach((h, i) => row[h.trim()] = (cols[i] || "").replace(/^"|"$/g, ""));
    return row;
  });
}

async function main() {
  const csvPath = path.join(process.cwd(), "seeds", "seu_cse_courses_seed.csv");
  if (!fs.existsSync(csvPath)) {
    console.warn("Seed CSV not found at", csvPath);
    return;
  }
  const csv = fs.readFileSync(csvPath, "utf-8");
  const rows = parseCSV(csv);

  // Create semesters 1..12
  const semNumbers = Array.from(new Set(rows.map(r => Number(r.semester))));
  for (const num of semNumbers) {
    await prisma.semester.upsert({
      where: { number: num },
      update: {},
      create: { number: num, title: `Semester ${num}` }
    });
  }

  for (const r of rows) {
    const number = Number(r.semester);
    const sem = await prisma.semester.findFirst({ where: { number } });
    if (!sem) continue;
    await prisma.course.upsert({
      where: { code: r.course_code },
      update: {
        title: r.title,
        type: r.type,
        credits: Number(r.credits || 0),
      },
      create: {
        code: r.course_code,
        title: r.title,
        type: r.type,
        credits: Number(r.credits || 0),
        semesterId: sem.id
      }
    });
  }

  console.log("Seed complete.");
}

main().then(() => prisma.$disconnect()).catch(async (e) => {
  console.error(e);
  await prisma.$disconnect();
  process.exit(1);
});
