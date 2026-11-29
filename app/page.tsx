import Link from "next/link";
import ProjectCard from "@/components/project-card";
import { projects, CATEGORIES } from "@/lib/data";
export default function Home() {
  const t = projects.map(p => p.title).join("  ?  ");
  return (<>
    <section className="hero"><h1>Fund the<br />next step.</h1><p className="lead">See what we learn. Back one clearly defined next step of a research question, then follow the evidence.</p>
      <Link className="btn" href="/projects">Browse questions</Link> <Link className="btn alt" href="/dashboard">Submit a question</Link></section>
    <div className="ticker" aria-hidden="true"><div>{t}  ?  {t}</div></div>
    <section><h2>How it works</h2><div className="three"><div><h3>1 Ask</h3><p>Researchers post a question and a next step.</p></div><div><h3>2 Fund</h3><p>Supporters explore a clearly labelled demo.</p></div><div><h3>3 Follow</h3><p>Updates and evidence appear in the ledger.</p></div></div></section>
    <section><h2>Categories</h2>{CATEGORIES.map(c => <Link key={c} className="chip" href="/projects">{c}</Link>)}</section>
    <section><h2>Featured (sample)</h2><div className="grid">{projects.slice(0, 3).map(p => <ProjectCard key={p.id} p={p} />)}</div></section>
    <section><h2>Three separate checks</h2><div className="three"><div><h3>Admin approval</h3><p>Platform publication checks. Not scientific endorsement.</p></div><div><h3>Researcher verification</h3><p>Identity and affiliation, when completed.</p></div><div><h3>Peer review</h3><p>Shown only if it actually happened.</p></div></div></section>
  </>);
}
