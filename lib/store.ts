"use client";
import { useEffect, useState } from "react";
export type Sub = { id: string; title: string; goal: number; status: "pending" | "approved" | "rejected" };
const KEY = "oq-subs";
const seed: Sub[] = [
  { id: "s1", title: "Do short audio lessons help adults revise English vocabulary?", goal: 80000, status: "pending" },
  { id: "s2", title: "Can a low-cost sensor flag leaks in household water tanks?", goal: 120000, status: "pending" },
];
// Demo storage: this browser only. Swap for a real database later.
export function useSubs() {
  const [subs, set] = useState<Sub[]>(seed);
  useEffect(() => { try { const v = localStorage.getItem(KEY); if (v) set(JSON.parse(v)); } catch {} }, []);
  const save = (n: Sub[]) => { set(n); try { localStorage.setItem(KEY, JSON.stringify(n)); } catch {} };
  return [subs, save] as const;
}
