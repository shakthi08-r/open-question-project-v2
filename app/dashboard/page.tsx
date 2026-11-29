"use client";
import { useState } from "react";
import { useSubs } from "@/lib/store";
import { inr } from "@/lib/data";
export default function Dashboard() {
  const [subs, save] = useSubs(); const [msg, setMsg] = useState("");
  const submit = (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const f = new FormData(e.currentTarget);
    save([...subs, { id: "s" + Date.now(), title: String(f.get("title")), goal: Number(f.get("goal")), status: "pending" }]);
    e.currentTarget.reset(); setMsg("Submitted for review (pending)."); };
  return (<section><h1>Researcher dashboard</h1><p className="demo">Demo — saved in this browser only</p>
    <h3>My submissions</h3><ul>{subs.map(s => <li key={s.id}>{s.title} — {inr(s.goal)} — <span className="tag">{s.status}</span></li>)}</ul>
    <h3>Submit a project</h3><form onSubmit={submit}><label htmlFor="t">Research question</label><input id="t" name="title" required maxLength={140} />
      <label htmlFor="g">Funding target (₹)</label><input id="g" name="goal" type="number" min={10000} required /><button className="btn">Submit for review</button></form><p aria-live="polite">{msg}</p></section>);
}
