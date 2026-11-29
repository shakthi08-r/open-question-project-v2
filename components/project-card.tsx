import Link from "next/link";
import { Project, pct, inr } from "@/lib/data";
export default function ProjectCard({ p }: { p: Project }) {
  return (<Link href={`/projects/${p.id}`} className="card"><span className="tag">{p.category}</span><h3>{p.title}</h3>
    <div className="bar" role="progressbar" aria-valuenow={pct(p)} aria-valuemin={0} aria-valuemax={100} aria-label="Sample progress"><i style={{ width: pct(p) + "%" }} /></div>
    <small>{inr(p.raised)} sample of {inr(p.goal)}</small></Link>);
}
