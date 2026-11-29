import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, CalendarDays, Clock3, Heart, HeartPulse, Hospital, MoveUpRight, ShieldCheck, Sparkles, Stethoscope, UsersRound } from "lucide-react";

const specialties = [
  { icon: HeartPulse, name: "Heart & vascular", note: "Care for every heartbeat", color: "mint" },
  { icon: Stethoscope, name: "Primary care", note: "Your health, in good hands", color: "peach" },
  { icon: Sparkles, name: "Women’s health", note: "Care through every chapter", color: "lavender" },
  { icon: UsersRound, name: "Family medicine", note: "For every generation", color: "blue" },
];

const doctors = [
  { name: "Dr. Amelia Chen", title: "Cardiology · 12 years experience", image: "photo-1559839734-2b71ea197ec2", tag: "Cardiology", rating: "4.98" },
  { name: "Dr. Marcus Williams", title: "Family medicine · 9 years experience", image: "photo-1612349317150-e413f6a5b16d", tag: "Family medicine", rating: "4.96" },
  { name: "Dr. Sofia Patel", title: "Neurology · 14 years experience", image: "photo-1594824476967-48c8b964273f", tag: "Neurology", rating: "4.99" },
];

export default function HomePage() {
  return <main>
    <section className="hero-section">
      <div className="hero-grid"><div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot" /> YOUR HEALTH, OUR HEART</div>
        <h1>Care that feels<br />closer to <span>home.</span></h1>
        <p className="hero-description">Good health starts with feeling heard. Meet a team that takes the time to know you, care for you, and help you feel your best.</p>
        <div className="hero-buttons"><Link className="button button-dark" href="/appointment">Find your doctor <ArrowUpRight size={17} /></Link><Link className="text-link" href="/about">Get to know us <ArrowRight size={17} /></Link></div>
        <div className="hero-proof"><div className="avatar-stack"><span>A</span><span>M</span><span>J</span><span>+</span></div><div><strong>Loved by our community</strong><small>4.9/5 from 2,400+ patient reviews</small></div><div className="proof-stars" aria-label="Five stars">★★★★★</div></div>
      </div>
      <div className="hero-visual">
        <div className="hero-photo"><div className="photo-shade" /><div className="photo-caption"><span className="caption-dot" /> HERE WHEN YOU NEED US</div></div>
        <div className="floating-note"><div className="note-icon"><CalendarDays size={19} /></div><div><strong>Appointments that work for you</strong><small>Easy, flexible scheduling</small></div><ArrowUpRight size={16} /></div>
        <div className="hero-side-label">A LITTLE MORE HUMAN <span>·</span> A LOT MORE YOU</div>
        <div className="decor-circle"><Heart size={17} fill="currentColor" /></div>
      </div></div>
      <div className="hero-bottom"><span>THOUGHTFUL CARE. REAL PEOPLE.</span><Link href="#care">SCROLL TO EXPLORE <ArrowDown size={14} /></Link><span className="hero-bottom-right">GOOD HEALTH IS A JOURNEY. WE’RE HERE FOR IT.</span></div>
    </section>

    <section className="intro-section" id="care"><div className="intro-label"><span>01</span> A DIFFERENT KIND OF CARE</div><div className="intro-main"><h2>Medicine is personal.<br /><span>Your care should be, too.</span></h2><div className="intro-right"><p>We believe better health begins with better relationships. So we listen a little longer, explain a little more, and make space for the things that matter to you.</p><Link className="under-link" href="/about">The SmartCare difference <ArrowUpRight size={15} /></Link></div></div><div className="values-row"><div><span className="value-icon"><HeartPulse size={19} /></span><strong>Care that listens</strong><small>You’re a person, not a chart.</small></div><div><span className="value-icon"><BadgeCheck size={19} /></span><strong>Expertise you can trust</strong><small>Skilled hands. Open hearts.</small></div><div><span className="value-icon"><Clock3 size={19} /></span><strong>Time that’s yours</strong><small>Appointments on your terms.</small></div><div><span className="value-icon"><ShieldCheck size={19} /></span><strong>Here for the long run</strong><small>Your health, through every chapter.</small></div></div></section>

    <section className="specialty-section"><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> HERE FOR ALL OF IT</div><h2>Good care, in every<br /><span>corner of your life.</span></h2></div><Link className="button button-outline" href="/departments">Explore all departments <ArrowUpRight size={16} /></Link></div><div className="specialty-grid">{specialties.map(({icon: Icon, name, note, color}, i) => <Link className="specialty-card" href="/departments" key={name}><div className={`specialty-art ${color}`}><span className="specialty-number">0{i+1} / 04</span><Icon size={45} strokeWidth={1.15} /><span className="art-orbit" /></div><div className="specialty-info"><div><h3>{name}</h3><p>{note}</p></div><span className="round-arrow"><ArrowUpRight size={17} /></span></div></Link>)}</div><div className="specialty-foot"><span>THE RIGHT SUPPORT, RIGHT WHEN YOU NEED IT.</span><span>01 — 04</span></div></section>

    <section className="doctor-section"><div className="doctor-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> GOOD PEOPLE. GREAT DOCTORS.</div><h2>Meet the people<br />who <span>care for you.</span></h2></div><div className="doctor-heading-right"><p>Big expertise is a given. What makes our doctors different is how much they care about the person behind the appointment.</p><Link className="under-link" href="/doctors">Meet the whole team <ArrowUpRight size={15} /></Link></div></div><div className="doctor-grid">{doctors.map((doctor) => <Link href="/doctors" className="doctor-card" key={doctor.name}><div className="doctor-image" style={{backgroundImage: `url(https://images.unsplash.com/${doctor.image}?auto=format&fit=crop&w=700&q=85)`}}><span className="doctor-tag">{doctor.tag}</span><span className="doctor-rating">★ {doctor.rating}</span></div><div className="doctor-info"><div><h3>{doctor.name}</h3><p>{doctor.title}</p></div><span className="round-arrow"><ArrowUpRight size={17} /></span></div></Link>)}</div></section>

    <section className="visit-section"><div className="visit-art"><div className="visit-art-circle"><Hospital size={62} strokeWidth={1} /></div><span className="visit-stamp">GOOD HEALTH<br />STARTS HERE<br /><span>✳</span></span><div className="visit-note"><div className="note-icon"><Clock3 size={18} /></div><div><strong>Same-week visits</strong><small>Because life doesn’t wait.</small></div></div></div><div className="visit-copy"><div className="eyebrow"><span className="eyebrow-dot" /> A GOOD FIRST STEP</div><h2>Let’s make your<br /><span>next visit easy.</span></h2><p>Whether you’re new around here or just ready for a change, we’ll help you find a time, a doctor, and a kind of care that feels right.</p><div className="visit-actions"><Link className="button button-dark" href="/appointment">Book an appointment <ArrowUpRight size={16} /></Link><Link className="text-link" href="/contact">Have a question? <ArrowRight size={16} /></Link></div><div className="trust-line"><ShieldCheck size={18} /><span>Your information is private, always.</span></div></div></section>

    <section className="closing-section"><div className="closing-orbit orbit-one"/><div className="closing-orbit orbit-two"/><div className="closing-content"><span className="closing-kicker"><Heart size={14} fill="currentColor" /> A HEALTHIER YOU STARTS HERE</span><h2>Let’s take good care<br />of <span>you.</span></h2><p>Small steps. Good people. A healthier tomorrow.</p><Link className="button button-cream" href="/appointment">Find your care team <MoveUpRight size={17} /></Link></div><span className="closing-side">SMARTCARE · HEALTH, WITH HEART · SMARTCARE · HEALTH, WITH HEART</span></section>
  </main>;
}
