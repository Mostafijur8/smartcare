import type { Metadata } from "next";
import { PageIntro } from "@/components/public/PageIntro";

export const metadata: Metadata = { title: "Terms and conditions", description: "Terms for using the SmartCare project demonstration." };

export default function TermsPage() {
  return <main><PageIntro eyebrow="A CLEAR EXPECTATION" title="Terms for this" accent="demo." description="SmartCare is a project demonstration, not a real hospital or healthcare service." /><article className="content-section legal-copy"><p className="legal-updated">Demo terms · Last updated November 2026</p><h2>Educational use</h2><p>This website demonstrates a proposed hospital-management experience. It does not provide medical advice, diagnosis, treatment, appointment confirmation, or emergency assistance.</p><h2>Sample content</h2><p>Doctor details, fees, reviews, contact information, and availability are illustrative. They should not be relied on to make healthcare or financial decisions.</p><h2>Forms and accounts</h2><p>Forms and account screens are visual demonstrations. Do not submit real personal, financial, or health information. Current forms do not create an account, message, appointment, or transaction.</p><h2>Urgent needs</h2><p>If you have a medical emergency, contact your local emergency service or go to the nearest emergency department.</p></article></main>;
}
