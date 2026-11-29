import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/public/PageIntro";
import { faqs } from "@/data/public-content";

export const metadata: Metadata = { title: "Frequently asked questions", description: "Answers to common SmartCare visit and appointment questions." };

export default function FAQPage() {
  return <main><PageIntro eyebrow="A LITTLE MORE CLARITY" title="Questions, meet" accent="answers." description="A few helpful details before your first visit." /><section className="content-section faq-layout"><div className="faq-list">{faqs.map((faq, index) => <details className="faq-item" key={faq.question} open={index === 0}><summary><span>{faq.question}</span><span className="faq-plus" aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div><aside className="faq-contact"><span className="eyebrow"><span className="eyebrow-dot" />NEED A HAND?</span><h2>We’re happy to help.</h2><p>Our front desk can point you in the right direction.</p><Link className="button button-dark" href="/contact">Contact our team <ArrowUpRight size={16} /></Link></aside></section></main>;
}
