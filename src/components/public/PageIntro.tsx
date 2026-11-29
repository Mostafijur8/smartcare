import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function PageIntro({ eyebrow, title, accent, description, action }: { eyebrow: string; title: string; accent?: string; description: string; action?: { label: string; href: string } }) {
  return (
    <section className="page-intro">
      <div className="page-intro-inner">
        <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
        <h1>{title} {accent && <em>{accent}</em>}</h1>
        <p>{description}</p>
        {action && <Link className="button button-dark" href={action.href}>{action.label}<ArrowUpRight size={16} /></Link>}
      </div>
    </section>
  );
}
