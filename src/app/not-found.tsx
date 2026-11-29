import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return <main className="not-found-page"><div><span className="not-found-code">404</span><h1>This page wandered off.</h1><p>The address may have changed, or the page may not be part of this SmartCare demo.</p><div className="not-found-actions"><Link className="button button-dark" href="/">Back to home <ArrowLeft size={15} /></Link><Link className="button button-outline" href="/doctors">Find a doctor <ArrowUpRight size={15} /></Link></div></div></main>;
}
