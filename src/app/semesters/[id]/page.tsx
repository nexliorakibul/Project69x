import { prisma } from "@/src/lib/prisma";

interface Params { params: { id: string } }

export default async function SemesterPage({ params }: Params) {
  const num = Number(params.id);
  const semester = await prisma.semester.findFirst({ where: { number: num }, include: { courses: true } });
  return (
    <div className="grid" style={{gap:12}}>
      <h2>Semester {params.id}</h2>
      {!semester && <p>No data yet. Seed the DB with <code>pnpm seed</code>.</p>}
      <div className="grid cols-3">
        {semester?.courses.map(c => (
          <a key={c.id} href={`/courses/${c.code}`} className="card">
            <b>{c.code}</b><br/>{c.title}<br/>
            <span className="badge">{c.type}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
