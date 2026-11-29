import type { Metadata } from "next";
import { PageIntro } from "@/components/public/PageIntro";

export const metadata: Metadata = { title: "Privacy policy", description: "Learn how the SmartCare project handles information." };

export default function PrivacyPolicyPage() {
  return <main><PageIntro eyebrow="YOUR INFORMATION MATTERS" title="Privacy, in plain" accent="language." description="This project demo does not collect or store the information entered into its sample forms." /><article className="content-section legal-copy"><p className="legal-updated">Demo policy · Last updated November 2026</p><h2>About this demo</h2><p>SmartCare is an educational hospital-management project. Public pages, doctor profiles, addresses, reviews, and contact details may be sample content and do not describe a real healthcare provider.</p><h2>Information entered in forms</h2><p>Appointment, contact, login, and registration screens are interface demonstrations. Their current submit actions only show an on-screen confirmation. They do not send form data to a server or save it to a database.</p><h2>Medical information</h2><p>Do not enter real patient details or sensitive health information into this demo. Real patient information requires an approved privacy, security, and clinical review before use.</p><h2>Questions</h2><p>For project questions, use the contact details in the repository documentation. The sample contact information shown on the website is not a real support channel.</p></article></main>;
}
