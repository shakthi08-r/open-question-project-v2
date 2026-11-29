"use client";
import { useState } from "react";
import ProjectCard from "@/components/project-card";
import { projects, CATEGORIES } from "@/lib/data";
export default function Projects() {
  const [q, setQ] = useState(""); const [c, setC] = useState("All");
  const L = projects.filter(p => (c === "All" || p.category === c) && (p.title + p.summary).toLowerCase().includes(q.toLowerCase()));
  return (<section><h1>Discover</h1><p className="demo">Sample data — fictional</p>
    <label htmlFor="s">Search</label><input id="s" type="search" value={q} onChange={e => setQ(e.target.value)} />
    <div>{["All", ...CATEGORIES].map(x => <button key={x} className="chip" aria-pressed={c === x} onClick={() => setC(x)}>{x}</button>)}</div>
    <p aria-live="polite">{L.length} projects</p><div className="grid">{L.map(p => <ProjectCard key={p.id} p={p} />)}</div></section>);
}
