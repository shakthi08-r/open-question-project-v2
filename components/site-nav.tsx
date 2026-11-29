import Link from "next/link";
export default function SiteNav() {
  return (<header className="nav"><nav aria-label="Main">
    <Link href="/" className="logo">OPEN QUESTION<b>?</b></Link>
    <ul><li><Link href="/projects">Discover</Link></li><li><Link href="/dashboard">Researchers</Link></li><li><Link href="/admin">Admin</Link></li></ul>
  </nav></header>);
}
