import Link from "next/link";
import { notFound } from "next/navigation";
import FundDemo from "@/components/fund-demo";
import { projects, pct, inr } from "@/lib/data";
const admin: Record<string, string> = { approved: "Admin approved (sample)", pending: "Admin review pending" };
const peer: Record<string, string> = { none: "No peer review", requested: "Peer review requested (sample)" };
export function generateStaticParams() { return projects.map(p => ({ id: p.id })); }
export default async function Project({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const p = projects.find(x => x.id === id); if (!p) return notFound();
  const total = p.budget.reduce((a, b) => a + b[1], 0);
  return (<section className="cols"><div>
    <Link href="/projects" className="mono">← All projects</Link><br /><span className="tag">{p.category}</span>
    <h1 style={{ fontSize: "clamp(32px,5vw,64px)" }}>{p.title}</h1>
    <p className="demo">Sample project — fictional people, figures and funding</p>
    <p style={{ fontSize: 20 }}>{p.simple}</p>
    <h3>Researcher</h3><p>{p.who} — {p.role}. Stage: <b>{p.stage}</b></p>
    <h3>Objectives</h3><ul>{p.obj.map(o => <li key={o}>{o}</li>)}</ul>
    <h3>Proposed next step</h3><p>{p.next}</p>
    <h3>Itemised budget</h3><table><tbody>{p.budget.map(b => <tr key={b[0]}><td>{b[0]}</td><td>{inr(b[1])}</td></tr>)}<tr><th>Total</th><th>{inr(total)}</th></tr></tbody></table>
    <h3>Timeline</h3><ul>{p.tl.map(t => <li key={t[0]}><b>{t[0]}</b> — {t[1]}</li>)}</ul>
    <h3>Expected deliverables</h3><ul>{p.del.map(d => <li key={d}>{d}</li>)}</ul>
    <h3>Limitations</h3><p>{p.lim}</p>
    <h3>Review status</h3><p><span className="tag">{admin[p.st[0]]}</span> <span className="tag">Researcher not verified</span> <span className="tag">{peer[p.st[2]] ?? peer.none}</span></p>
    <h3>Progress updates</h3>{p.upd.length ? p.upd.map(u => <p key={u[1]}><b>{u[0]}:</b> {u[1]}</p>) : <p>No updates yet.</p>}
    <h3>Evidence Ledger (sample)</h3><table><tbody><tr><th>Original request</th><td>{inr(p.goal)}</td></tr><tr><th>Funding received</th><td>{inr(p.raised)} — illustrative, not real donations</td></tr><tr><th>Confirmed recipient</th><td>Not confirmed (sample)</td></tr><tr><th>Spending evidence</th><td>None uploaded</td></tr><tr><th>Outcomes</th><td>None yet</td></tr></tbody></table>
  </div><aside className="side"><b style={{ fontSize: 48 }}>{pct(p)}%</b><div className="bar"><i style={{ width: pct(p) + "%" }} /></div><p>{inr(p.raised)} sample of {inr(p.goal)}</p><FundDemo title={p.title} /></aside></section>);
}
