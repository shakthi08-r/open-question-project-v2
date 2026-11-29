"use client";
import { useSubs } from "@/lib/store";
import { inr } from "@/lib/data";
export default function Admin() {
  const [subs, save] = useSubs();
  const set = (id: string, status: "approved" | "rejected") => save(subs.map(s => s.id === id ? { ...s, status } : s));
  return (<section><h1>Admin review</h1><p className="demo">Demo — saved in this browser only</p>
    <p className="mono">Approval is not scientific peer review or researcher verification.</p>
    {subs.map(s => <div className="card" key={s.id}><h3>{s.title}</h3><p>{inr(s.goal)} · <span className="tag">{s.status}</span></p>
      <p><button className="btn sm" onClick={() => set(s.id, "approved")}>Approve</button> <button className="btn sm alt" onClick={() => set(s.id, "rejected")}>Reject</button></p></div>)}</section>);
}
