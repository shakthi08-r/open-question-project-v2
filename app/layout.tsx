import "./globals.css";
import type { Metadata } from "next";
import SiteNav from "@/components/site-nav";
export const metadata: Metadata = { title: "OPEN QUESTION", description: "Fund the next step. See what we learn." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en-IN"><body><SiteNav /><main>{children}</main>
    <footer><p className="mono">Student prototype. Sample data is fictional. No payments are collected.</p></footer></body></html>);
}
