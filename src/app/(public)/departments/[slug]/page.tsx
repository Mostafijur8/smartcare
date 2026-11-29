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
  return <main><PageIntro eyebrow="SMARTCARE DEPARTMENT" title="Care for" accent={`${department.name}.`} description={department.description} action={{ label: "Meet this care team", href: teamHref }} /><section className="content-section department-detail [max-width:1196px] [margin:auto] [padding:76px_0] [padding-top:84px] [padding-bottom:84px] max-[1200px]:[margin-left:30px] max-[1200px]:[margin-right:30px] max-[760px]:[margin-left:20px] max-[760px]:[margin-right:20px] max-[760px]:[padding:53px_0] max-[760px]:[padding-top:60px] max-[760px]:[padding-bottom:60px] [display:grid] [grid-template-columns:.9fr_1.1fr] [gap:65px] [align-items:center] max-[760px]:[grid-template-columns:1fr] max-[760px]:[gap:28px]"><div className={`department-detail-art  [min-height:365px] [position:relative] [display:grid] [place-items:center] [border-radius:12px] [color:#3d8980] [background:#dceee8] max-[760px]:[min-height:260px] [&.peach]:[background:#f0e4d9] [&.peach]:[color:#a56e52] [&.lavender]:[background:#e8e5ef] [&.lavender]:[color:#7a759a] [&.blue]:[background:#dce8eb] [&.blue]:[color:#5e8790] [&::after]:[position:absolute] [&::after]:[width:220px] [&::after]:[height:220px] [&::after]:[border:1px_solid_currentColor] [&::after]:[border-radius:50%] [&::after]:[opacity:.3] [&_>_span]:[position:absolute] [&_>_span]:[bottom:22px] [&_>_span]:[left:22px] [&_>_span]:[font-size:8px] [&_>_span]:[letter-spacing:1.5px] [&_>_span]:[font-weight:700]${department.color}`}><HeartPulse size={76} strokeWidth={1.1} /><span>PERSONAL CARE · CLEAR NEXT STEPS</span></div><div className="department-detail-copy [&_h2]:[margin:18px_0_10px] [&_h2]:[color:#20443d] [&_h2]:[font-size:36px] [&_h2]:[line-height:1.12] [&_h2]:[letter-spacing:-1.5px] [&_>_p:not(.form-note)]:[color:#6f837d] [&_>_p:not(.form-note)]:[font-size:12px] [&_>_p:not(.form-note)]:[line-height:1.8] [&_ul]:[display:grid] [&_ul]:[gap:12px] [&_ul]:[margin:23px_0] [&_ul]:[padding:0] [&_ul]:[list-style:none] [&_li]:[display:flex] [&_li]:[align-items:center] [&_li]:[gap:9px] [&_li]:[color:#49675f] [&_li]:[font-size:11px] [&_li_svg]:[color:#168f83] max-[760px]:[&_h2]:[font-size:31px]"><span className="eyebrow [display:flex] [align-items:center] [gap:9px] [color:#67817c] [font-size:10px] [letter-spacing:1.55px] [font-weight:750]"><span className="eyebrow-dot [width:7px] [height:7px] [border-radius:50%] [background:#17a99a] [box-shadow:0_0_0_4px_#d7efea]" />WHAT WE OFFER</span><h2>Support shaped around your needs.</h2><p>{department.description} Our care team can help you understand your options and plan a visit.</p><ul>{department.services.map((service) => <li key={service}><Check size={16} />{service}</li>)}</ul><div className="department-detail-actions [display:flex] [align-items:center] [gap:19px] max-[760px]:[align-items:flex-start] max-[760px]:[flex-direction:column] max-[760px]:[gap:14px] [&_.button]:[min-height:43px] [&_.button]:[font-size:11px]"><Link className="button button-dark [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:46px] [border-radius:11px] [padding:0_20px] [font-size:13px] [font-weight:650] [text-decoration:none] [transition:transform_.2s_ease,box-shadow_.2s_ease,background_.2s_ease,color_.2s_ease] [box-shadow:0_5px_14px_#143e380d] hover:[transform:translateY(-2px)] hover:[box-shadow:0_10px_24px_#143e381c] [background:linear-gradient(135deg,#174a42,#0c746a)] [color:white] hover:[background:linear-gradient(135deg,#0f6259,#088f80)]" href={teamHref}>Meet the care team <ArrowUpRight size={16} /></Link><Link className="text-link [display:inline-flex] [align-items:center] [gap:8px] [color:#31544f] [text-decoration:none] [font-weight:650] [font-size:12px] hover:[color:#07867c]" href="/appointment">Request a visit</Link></div><p className="form-note [color:#899994] [font-size:10px] [line-height:1.6]">Department and service information is sample project content.</p></div></section></main>;
}
