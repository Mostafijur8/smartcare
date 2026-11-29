import Link from "next/link";
import { ArrowUpRight, HeartPulse } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand"><Link className="brand brand-light" href="/"><span className="brand-mark"><HeartPulse size={21} /></span><span>smart<span>care</span><small>HEALTH, WITH HEART</small></span></Link><p>Thoughtful care, trusted expertise, and a healthier tomorrow — all closer to home.</p></div>
        <div><h3>Explore</h3><Link href="/doctors">Find a doctor</Link><Link href="/departments">Departments</Link><Link href="/services">Our services</Link></div>
        <div><h3>Helpful links</h3><Link href="/about">About SmartCare</Link><Link href="/faq">FAQs</Link><Link href="/privacy-policy">Privacy policy</Link><Link href="/terms">Terms &amp; conditions</Link></div>
        <div><h3>Get in touch</h3><a href="tel:+15550142200">(555) 014-2200</a><a href="mailto:hello@smartcare.health">hello@smartcare.health</a><Link href="/contact">Visit our contact page <ArrowUpRight size={14} /></Link></div>
      </div>
      <div className="footer-bottom"><span>© 2026 SmartCare Health. Care that feels closer.</span><span>Here for you, every step of the way <span className="footer-heart">♥</span></span></div>
    </footer>
  );
}
