"use client";
import { useState } from "react";
// Replace the final step with a server-side checkout from an approved provider later.
export default function FundDemo({ title }: { title: string }) {
  const [open, setOpen] = useState(false); const [step, setStep] = useState(1); const [amt, setAmt] = useState(1000);
  const close = () => { setOpen(false); setStep(1); };
  return (<>
    <button className="btn" onClick={() => setOpen(true)}>Fund</button>
    <p className="mono">Simulation only. No money is collected.</p>
    {open && <div className="modal" role="dialog" aria-modal="true" aria-label="Fund demo" onKeyDown={e => e.key === "Escape" && close()}><div>
      <p className="demo">Simulated — no payment is made</p>
      {step === 1 && <><h3>Choose an amount</h3>{[500, 1000, 2500, 5000].map(a => <button key={a} className="chip" aria-pressed={amt === a} onClick={() => setAmt(a)}>₹{a}</button>)}</>}
      {step === 2 && <><h3>Summary</h3><p>{title}</p><p>Contribution: ₹{amt} (simulated)</p></>}
      {step === 3 && <><h3>Simulation complete</h3><p>Nothing was charged or recorded as a donation.</p></>}
      <p>{step < 3 ? <button className="btn" onClick={() => setStep(step + 1)}>Continue</button> : <button className="btn" onClick={close}>Close</button>}</p>
    </div></div>}
  </>);
}
