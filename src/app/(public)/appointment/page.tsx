import type { Metadata } from "next";
import { CalendarDays, Clock3, Phone } from "lucide-react";
import { PageIntro } from "@/components/public/PageIntro";
import { PublicForm } from "@/components/public/PublicForm";

export const metadata: Metadata = { title: "Request an appointment", description: "Tell SmartCare when and where you would like to visit." };

export default function AppointmentPage() {
  return <main><PageIntro eyebrow="A GOOD FIRST STEP" title="Let’s find a time" accent="for you." description="Share a few details and our scheduling team can help arrange your visit." /><section className="content-section form-layout"><div className="form-aside"><span className="eyebrow"><span className="eyebrow-dot" />VISIT SMARTCARE</span><h2>Care that fits into your day.</h2><p>Appointment requests on this page are for demonstration only. A real booking system will be connected in a later project phase.</p><div className="contact-detail"><CalendarDays /><div><strong>Flexible appointments</strong><small>Ask for a time that works for you</small></div></div><div className="contact-detail"><Clock3 /><div><strong>Scheduling hours</strong><small>Monday–Friday, 8:00 am–6:00 pm</small></div></div><div className="contact-detail"><Phone /><div><strong>Prefer to call?</strong><small>(555) 014-2200</small></div></div></div><div className="form-panel"><h2>Request a visit</h2><p>We’ll use these details to help with scheduling.</p><PublicForm kind="appointment" /></div></section></main>;
}
