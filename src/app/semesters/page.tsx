export default function SemestersPage() {
  const semesters = Array.from({ length: 12 }).map((_, i) => i + 1);
  return (
    <div className="grid" style={{gap:12}}>
      <h2>Semesters</h2>
      <div className="grid cols-3">
        {semesters.map((s) => (
          <a key={s} href={`/semesters/${s}`} className="card">Semester {s}</a>
        ))}
      </div>
    </div>
  );
}
