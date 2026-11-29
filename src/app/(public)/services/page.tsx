import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageIntro } from "@/components/public/PageIntro";
import { services } from "@/data/public-content";

export const metadata: Metadata = { title: "Services", description: "Explore the care and services available through SmartCare." };

export default function ServicesPage() {
  return <main><PageIntro eyebrow="SUPPORT FOR EVERY STEP" title="Care made around" accent="your life." description="From routine checkups to specialist visits, find care that meets you where you are." /><section className="content-section"><div className="service-grid">{services.map((service) => <article className="service-card" key={service.title}><span className="service-number">{service.icon}</span><div className="service-mark"><Check size={17} /></div><h2>{service.title}</h2><p>{service.description}</p><Link className="text-link" href="/appointment">Ask about this service <ArrowUpRight size={15} /></Link></article>)}</div></section><section className="service-cta"><div><span className="eyebrow"><span className="eyebrow-dot" />HERE TO HELP</span><h2>Not sure where to start?</h2><p>Tell us what you need and our team can help you find the right department.</p></div><Link className="button button-dark" href="/contact">Talk to our team <ArrowUpRight size={16} /></Link></section></main>;
}
