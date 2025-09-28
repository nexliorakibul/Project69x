"use client";
import { useState } from "react";

export default function ContributePage() {
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [type, setType] = useState("pastpaper");
  const [year, setYear] = useState("");
  const [term, setTerm] = useState("None");
  const [link, setLink] = useState("");

  const submit = async () => {
    const res = await fetch("/api/resources", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, code, type, examYear: year ? Number(year) : null, term, linkUrl: link })
    });
    if (res.ok) alert("Submitted for review!"); else alert("Error: " + (await res.text()));
  };

  return (
    <div className="grid" style={{gap:12}}>
      <h2>Contribute a Resource</h2>
      <div className="card">
        <label>Title</label>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g., CSE241 Mid-2023 Question Set"/>
        <label>Course code</label>
        <input value={code} onChange={e=>setCode(e.target.value)} placeholder="e.g., CSE241"/>
        <label>Type</label>
        <select value={type} onChange={e=>setType(e.target.value)}>
          <option>pastpaper</option><option>assignment</option><option>lab</option>
          <option>slide</option><option>link</option><option>code</option>
        </select>
        <label>Exam Year (optional)</label>
        <input value={year} onChange={e=>setYear(e.target.value)} placeholder="e.g., 2023"/>
        <label>Term</label>
        <select value={term} onChange={e=>setTerm(e.target.value)}>
          <option>None</option><option>CT</option><option>Mid</option><option>Final</option>
        </select>
        <label>Link URL (or leave blank if file upload later)</label>
        <input value={link} onChange={e=>setLink(e.target.value)} placeholder="https://..."/>
        <button className="btn" onClick={submit}>Submit</button>
        <p><small className="muted">Uploads are reviewed by TA/Faculty before publishing.</small></p>
      </div>
    </div>
  );
}
