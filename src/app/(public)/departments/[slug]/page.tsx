import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, HeartPulse } from "lucide-react";
import { PageIntro } from "@/components/public/PageIntro";
import { departments } from "@/data/public-content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return departments.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const department = departments.find((item) => item.slug === slug);
  return { title: department?.name ?? "Department not found", description: department?.description ?? "Explore SmartCare departments." };
}

export default async function DepartmentDetailsPage({ params }: Props) {
  const { slug } = await params;
  const department = departments.find((item) => item.slug === slug);
  if (!department) notFound();
  const teamHref = `/doctors?department=${encodeURIComponent(department.name)}`;
  return <main><PageIntro eyebrow="SMARTCARE DEPARTMENT" title="Care for" accent={`${department.name}.`} description={department.description} action={{ label: "Meet this care team", href: teamHref }} /><section className="content-section department-detail"><div className={`department-detail-art ${department.color}`}><HeartPulse size={76} strokeWidth={1.1} /><span>PERSONAL CARE · CLEAR NEXT STEPS</span></div><div className="department-detail-copy"><span className="eyebrow"><span className="eyebrow-dot" />WHAT WE OFFER</span><h2>Support shaped around your needs.</h2><p>{department.description} Our care team can help you understand your options and plan a visit.</p><ul>{department.services.map((service) => <li key={service}><Check size={16} />{service}</li>)}</ul><div className="department-detail-actions"><Link className="button button-dark" href={teamHref}>Meet the care team <ArrowUpRight size={16} /></Link><Link className="text-link" href="/appointment">Request a visit</Link></div><p className="form-note">Department and service information is sample project content.</p></div></section></main>;
}
