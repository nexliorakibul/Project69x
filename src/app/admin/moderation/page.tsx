import { prisma } from "@/src/lib/prisma";

export default async function ModerationPage() {
  const items = await prisma.resource.findMany({ where: { status: "pending" }, orderBy: { createdAt: "desc" } });
  return (
    <div className="grid" style={{gap:12}}>
      <h2>Moderation Queue</h2>
      <div className="card">
        {items.length === 0 && <p>No pending items.</p>}
        {items.map((r) => (
          <div key={r.id} className="card" style={{marginBottom:12}}>
            <b>{r.title}</b> — <span className="badge">{r.type}</span> {r.examYear ? `• ${r.examYear}` : ""} {r.term ? `• ${r.term}` : ""}
            <div style={{marginTop:8}}>
              <form action={`/api/moderation/${r.id}`} method="post" style={{display:'inline'}}>
                <input type="hidden" name="decision" value="approved" />
                <button className="btn" style={{marginRight:8}} formMethod="post">Approve</button>
              </form>
              <form action={`/api/moderation/${r.id}`} method="post" style={{display:'inline'}}>
                <input type="hidden" name="decision" value="rejected" />
                <button className="btn secondary" formMethod="post">Reject</button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
