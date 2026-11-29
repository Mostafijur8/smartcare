import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { PageIntro } from "@/components/public/PageIntro";
import { PublicForm } from "@/components/public/PublicForm";

export const metadata: Metadata = { title: "Contact", description: "Contact the SmartCare team or send a message." };

export default function ContactPage() {
  return <main><PageIntro eyebrow="WE’RE HERE TO HELP" title="Let’s talk about" accent="your care." description="Questions about a visit or finding the right department? Send our team a note." /><section className="content-section form-layout"><div className="form-aside"><span className="eyebrow"><span className="eyebrow-dot" />GET IN TOUCH</span><h2>A real person is ready to help.</h2><p>Reach out with general questions. For urgent medical needs, contact local emergency services.</p><div className="contact-detail"><Phone /><div><strong>Call our team</strong><a href="tel:+15550142200">(555) 014-2200</a></div></div><div className="contact-detail"><Mail /><div><strong>Email</strong><a href="mailto:hello@smartcare.health">hello@smartcare.health</a></div></div><div className="contact-detail"><MapPin /><div><strong>Find us</strong><small>120 Greenway Avenue<br />Riverton, NY 10018</small></div></div><div className="contact-detail"><Clock3 /><div><strong>Hours</strong><small>Mon–Fri · 8:00 am–6:00 pm</small></div></div><Link className="under-link" href="/faq">Browse common questions <ArrowUpRight size={15} /></Link></div><div className="form-panel"><h2>Send us a message</h2><p>We’ll get back to you as soon as we can.</p><PublicForm kind="contact" /></div></section></main>;
}
