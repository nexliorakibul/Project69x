import { prisma } from "@/src/lib/prisma";

interface Params { params: { code: string } }

export default async function CoursePage({ params }: Params) {
  const course = await prisma.course.findUnique({
    where: { code: params.code },
    include: { resources: { where: { status: "approved" }, orderBy: { createdAt: "desc" } } }
  });
  if (!course) return <div className="card">Course not found.</div>;

  return (
    <div className="grid" style={{gap:12}}>
      <div className="card">
        <h2>{course.code} — {course.title}</h2>
        <p><span className="badge">{course.type}</span> • {course.credits} credits</p>
        {course.description && <p>{course.description}</p>}
      </div>

      <div className="card">
        <h3>Resources</h3>
        {course.resources.length === 0 && <p>No approved resources yet.</p>}
        <table className="table">
          <thead><tr><th>Title</th><th>Type</th><th>Year</th><th>Term</th><th>Link</th></tr></thead>
          <tbody>
            {course.resources.map(r => (
              <tr key={r.id}>
                <td>{r.title}</td>
                <td>{r.type}</td>
                <td>{r.examYear ?? "-"}</td>
                <td>{r.term ?? "-"}</td>
                <td>{r.linkUrl ? <a href={r.linkUrl} target="_blank">Open</a> : (r.fileUrl ? <a href={r.fileUrl} target="_blank">Download</a> : "-")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <a className="btn" href="/contribute">Contribute a resource</a>
    </div>
  );
}
