import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/public/PageIntro";
import { departments } from "@/data/public-content";

export const metadata: Metadata = { title: "Departments", description: "Explore SmartCare hospital departments and specialties." };

export default function DepartmentsPage() {
  return <main><PageIntro eyebrow="HERE FOR ALL OF IT" title="Good care in every" accent="department." description="Explore the teams and specialties that can help you take your next step." /><section className="content-section"><div className="directory-grid department-grid">{departments.map((item, index) => <article className="department-card" key={item.name}><div className={`department-art ${item.color}`}><span>0{index + 1} / 0{departments.length}</span><strong>{item.icon}</strong></div><div className="department-copy"><h2>{item.name}</h2><p>{item.description}</p><ul>{item.services.map((service) => <li key={service}>{service}</li>)}</ul><Link className="under-link" href={`/departments/${item.slug}`}>Explore department <ArrowUpRight size={15} /></Link></div></article>)}</div></section></main>;
}
