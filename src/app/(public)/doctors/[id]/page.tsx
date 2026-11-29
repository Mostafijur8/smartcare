import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, Check, Clock3, MapPin } from "lucide-react";
import { PageIntro } from "@/components/public/PageIntro";
import { doctors } from "@/data/public-content";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return doctors.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const doctor = doctors.find((item) => item.id === id);
  return { title: doctor?.name ?? "Doctor not found", description: doctor?.bio ?? "Browse SmartCare doctors." };
}

export default async function DoctorDetailsPage({ params }: Props) {
  const { id } = await params;
  const doctor = doctors.find((item) => item.id === id);
  if (!doctor) notFound();
  return <main><PageIntro eyebrow={doctor.department.toUpperCase()} title="Care that starts" accent="with you." description="Get to know your doctor and find a time that works for your visit." /><section className="content-section doctor-profile"><div className="profile-photo" style={{ backgroundImage: `url(https://images.unsplash.com/${doctor.image}?auto=format&fit=crop&w=900&q=85)` }} /><div className="profile-copy"><Link className="back-link" href="/doctors"><ArrowLeft size={16} /> All doctors</Link><span className="eyebrow"><span className="eyebrow-dot" />{doctor.department}</span><h2>{doctor.name}</h2><p className="profile-specialty">{doctor.specialty} · {doctor.experience} experience</p><p>{doctor.bio}</p><div className="profile-facts"><span><Check size={16} /> Sample doctor profile</span><span><Clock3 size={16} /> Schedule arranged by request</span><span><MapPin size={16} /> Sample hospital location</span><span><CalendarDays size={16} /> Request a visit</span></div><div className="profile-book"><div><small>Sample consultation fee</small><strong>{doctor.fee}</strong></div><Link className="button button-dark" href="/appointment">Request a visit <ArrowUpRight size={16} /></Link></div><p className="form-note">All doctor details, fees, and availability are sample project content.</p></div><aside className="availability-card"><CalendarDays size={22} /><h3>Plan your visit</h3><p>Share your preferred date and our demo scheduling team can show a request confirmation.</p><Link className="under-link" href="/appointment">Request appointment <ArrowUpRight size={15} /></Link></aside></section></main>;
}
