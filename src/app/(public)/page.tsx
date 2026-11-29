import Link from 'next/link';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Clock3,
  Heart,
  HeartPulse,
  Hospital,
  MoveUpRight,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UsersRound,
} from 'lucide-react';
import { doctors } from '@/data/public-content';

const specialties = [
  {
    icon: HeartPulse,
    name: 'Heart & vascular',
    slug: 'heart-vascular',
    note: 'Care for every heartbeat',
    color: 'mint',
  },
  {
    icon: Stethoscope,
    name: 'Primary care',
    slug: 'primary-care',
    note: 'Your health, in good hands',
    color: 'peach',
  },
  {
    icon: Sparkles,
    name: 'Women’s health',
    slug: 'womens-health',
    note: 'Care through every chapter',
    color: 'lavender',
  },
  {
    icon: UsersRound,
    name: 'Family medicine',
    slug: 'family-medicine',
    note: 'For every generation',
    color: 'blue',
  },
];

export default function HomePage() {
  return (
    <main>
      <section className="hero-section bg-[url('/images/SmartCare%20Hospital%20at%20Dusk.png')]! [background:radial-gradient(ellipse_at_72%_22%,#e7f2ec_0,transparent_38%),linear-gradient(135deg,#f6f9f7,#f0f6f3)] [padding:58px_max(42px,calc((100vw_-_1280px)/2))_20px] [overflow:hidden] [min-height:650px] [display:flex] [flex-direction:column] [justify-content:flex-end] [position:relative] [isolation:isolate] [background-color:#123d39] [background-image:none] [background-size:cover] [background-position:center_54%] [background-repeat:no-repeat] max-[1050px]:[padding-left:30px] max-[1050px]:[padding-right:30px] max-[760px]:[padding:clamp(170px,52vw,395px)_16px_14px] max-[760px]:[min-height:0] max-[760px]:[background-color:#123d39] max-[760px]:[background-size:100%_auto] max-[760px]:[background-position:center_top] [&::before]:[position:absolute] [&::before]:[inset:0] [&::before]:[z-index:1] [&::before]:[pointer-events:none] [&::before]:[background:linear-gradient(90deg,#0a28300a_0%,#0a28301a_43%,#09282f5c_100%),linear-gradient(0deg,#0a292e5c_0%,transparent_38%)] max-[760px]:[&::before]:[background:linear-gradient(180deg,#102c3212_0%,#102c3200_32%,#123d39_100%)]">
        <div className="hero-grid [display:flex] [grid-template-columns:.91fr_1.09fr] [align-items:center] [gap:30px] [max-width:1280px] [min-height:490px] [margin:0_auto] [position:relative] [z-index:2] [width:100%] [justify-content:flex-end] max-[1050px]:[grid-template-columns:.95fr_1.05fr] max-[760px]:[display:flex] max-[760px]:[flex-direction:column] max-[760px]:[align-items:stretch] max-[760px]:[gap:26px] max-[760px]:[min-height:0]">
        
        </div>
        <div className="hero-bottom [max-width:1196px] [margin:27px_auto_0] [height:49px] [border-top:1px_solid_#e4ebe7] [display:flex] [align-items:center] [justify-content:space-between] [color:#e1eee8] [font-size:8px] [letter-spacing:1.45px] [font-weight:700] [position:relative] [z-index:2] [border-top-color:#ffffff42] max-[760px]:[margin-top:10px] max-[760px]:[height:auto] max-[760px]:[min-height:43px] max-[760px]:[justify-content:center] max-[760px]:[border-top-color:#ffffff27] [&_a]:[display:flex] [&_a]:[align-items:center] [&_a]:[gap:8px] [&_a]:[text-decoration:none] [&_a]:[color:#fff] max-[760px]:[font-size:7px] max-[760px]:[&_a]:[font-size:8px] max-[760px]:[&_>_span]:[display:none]">
          <span>THOUGHTFUL CARE. REAL PEOPLE.</span>
          <Link href="#care">
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </Link>
          <span className="hero-bottom-right max-[760px]:[display:none] max-[760px]:[display:none]">GOOD HEALTH IS A JOURNEY. WE’RE HERE FOR IT.</span>
        </div>
      </section>

      <section className="intro-section [max-width:1196px] [margin:auto] [padding:91px_0] max-[1050px]:[margin:0_30px] max-[760px]:[margin:0] max-[760px]:[padding:65px_20px]" id="care">
        <div className="intro-label [color:#8a9a96] [letter-spacing:1.6px] [font-size:9px] [font-weight:700] [&_span]:[color:#168f83] [&_span]:[margin-right:11px]">
          <span>01</span> A DIFFERENT KIND OF CARE
        </div>
        <div className="intro-main [display:grid] [grid-template-columns:1.1fr_.9fr] [align-items:end] [margin-top:24px] [gap:50px] max-[760px]:[display:block] max-[760px]:[margin-top:20px] [&_h2_span]:[color:#168f83] [&_h2_span]:[font-family:Georgia,serif] [&_h2_span]:[font-weight:400] [&_h2_span]:[font-style:italic] [&_h2_span]:[letter-spacing:-3.2px] [&_h2]:[font-size:clamp(38px,_4.1vw,_54px)] [&_h2]:[letter-spacing:-2.5px] [&_h2]:[line-height:1.1] [&_h2]:[font-weight:550] [&_h2]:[color:#1b403b] [&_h2]:[margin:0] max-[760px]:[&_h2]:[font-size:39px] max-[760px]:[&_h2]:[letter-spacing:-2px]">
          <h2>
            Medicine is personal.
            <br />
            <span>Your care should be, too.</span>
          </h2>
          <div className="intro-right max-[760px]:[margin-top:22px] [&_p]:[max-width:410px] [&_p]:[margin:0_0_17px] [&_p]:[color:#6d827e] [&_p]:[line-height:1.8] [&_p]:[font-size:13px] max-[760px]:[&_p]:[font-size:12px]">
            <p>
              We believe better health begins with better relationships. So we listen a little
              longer, explain a little more, and make space for the things that matter to you.
            </p>
            <Link className="under-link [display:inline-flex] [align-items:center] [gap:8px] [color:#31544f] [text-decoration:none] [font-weight:650] [font-size:12px] [border-bottom:1px_solid_#b9d6cf] [padding-bottom:7px] hover:[color:#07867c]" href="/about">
              The SmartCare difference <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="values-row [border-top:1px_solid_#e0eae5] [margin-top:58px] [padding-top:24px] [display:grid] [grid-template-columns:repeat(4,1fr)] [gap:20px] max-[760px]:[grid-template-columns:1fr_1fr] max-[760px]:[gap:19px_12px] max-[760px]:[margin-top:36px] [&_>_div]:[display:grid] [&_>_div]:[grid-template-columns:39px_1fr] [&_>_div]:[align-items:center] [&_>_div]:[column-gap:11px] [&_strong]:[font-size:11px] [&_strong]:[color:#31534d] [&_small]:[font-size:9px] [&_small]:[color:#849590] [&_small]:[margin-top:4px] max-[760px]:[&_strong]:[font-size:10px] max-[760px]:[&_small]:[font-size:8px]">
          <div>
            <span className="value-icon [grid-row:span_2] [width:39px] [height:39px] [display:grid] [place-items:center] [border-radius:12px] [background:#e6f3ef] [color:#158d81]">
              <HeartPulse size={19} />
            </span>
            <strong>Care that listens</strong>
            <small>You’re a person, not a chart.</small>
          </div>
          <div>
            <span className="value-icon [grid-row:span_2] [width:39px] [height:39px] [display:grid] [place-items:center] [border-radius:12px] [background:#e6f3ef] [color:#158d81]">
              <BadgeCheck size={19} />
            </span>
            <strong>Expertise you can trust</strong>
            <small>Skilled hands. Open hearts.</small>
          </div>
          <div>
            <span className="value-icon [grid-row:span_2] [width:39px] [height:39px] [display:grid] [place-items:center] [border-radius:12px] [background:#e6f3ef] [color:#158d81]">
              <Clock3 size={19} />
            </span>
            <strong>Time that’s yours</strong>
            <small>Appointments on your terms.</small>
          </div>
          <div>
            <span className="value-icon [grid-row:span_2] [width:39px] [height:39px] [display:grid] [place-items:center] [border-radius:12px] [background:#e6f3ef] [color:#158d81]">
              <ShieldCheck size={19} />
            </span>
            <strong>Here for the long run</strong>
            <small>Your health, through every chapter.</small>
          </div>
        </div>
      </section>

      <section className="specialty-section [max-width:none] [margin:auto] [padding:79px_max(42px,calc((100vw_-_1196px)/2))_66px] [background:#f0f6f3] max-[1050px]:[padding-left:30px] max-[1050px]:[padding-right:30px] max-[760px]:[padding:64px_20px_45px]">
        <div className="section-heading [display:flex] [align-items:end] [justify-content:space-between] [max-width:1196px] [margin:auto] max-[760px]:[display:block] [&_h2_span]:[color:#168f83] [&_h2_span]:[font-family:Georgia,serif] [&_h2_span]:[font-weight:400] [&_h2_span]:[font-style:italic] [&_h2_span]:[letter-spacing:-3.2px] [&_h2]:[font-size:clamp(38px,_4.1vw,_54px)] [&_h2]:[letter-spacing:-2.5px] [&_h2]:[line-height:1.1] [&_h2]:[font-weight:550] [&_h2]:[color:#1b403b] [&_h2]:[margin:0] [&_h2]:[margin-top:23px] max-[760px]:[&_h2]:[font-size:39px] max-[760px]:[&_h2]:[letter-spacing:-2px] max-[760px]:[&_.button]:[margin-top:22px]">
          <div>
            <div className="eyebrow [display:flex] [align-items:center] [gap:9px] [color:#67817c] [font-size:10px] [letter-spacing:1.55px] [font-weight:750]">
              <span className="eyebrow-dot [width:7px] [height:7px] [border-radius:50%] [background:#17a99a] [box-shadow:0_0_0_4px_#d7efea]" /> HERE FOR ALL OF IT
            </div>
            <h2>
              Good care, in every
              <br />
              <span>corner of your life.</span>
            </h2>
          </div>
          <Link className="button button-outline [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:46px] [border-radius:11px] [padding:0_20px] [font-size:13px] [font-weight:650] [text-decoration:none] [transition:transform_.2s_ease,box-shadow_.2s_ease,background_.2s_ease,color_.2s_ease] [box-shadow:0_5px_14px_#143e380d] hover:[transform:translateY(-2px)] hover:[box-shadow:0_10px_24px_#143e381c] [border:1px_solid_#c6d8d3] [color:#31534d] [min-height:43px] [background:rgba(255,255,255,.55)] [border-color:#c9ddd5] hover:[background:#fff]" href="/departments">
            Explore all departments <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="specialty-grid [max-width:1196px] [margin:43px_auto_0] [display:grid] [grid-template-columns:repeat(4,1fr)] [gap:17px] max-[760px]:[grid-template-columns:1fr_1fr] max-[760px]:[gap:20px_12px] max-[760px]:[margin-top:28px]">
          {specialties.map(({ icon: Icon, name, slug, note, color }, i) => (
            <Link className="specialty-card [text-decoration:none] [color:inherit] [padding:9px] [border:1px_solid_transparent] [border-radius:16px] [transition:transform_.22s_ease,border-color_.22s_ease,background_.22s_ease,box-shadow_.22s_ease] hover:[transform:translateY(-4px)] hover:[border-color:#e0ebe5] hover:[background:white] hover:[box-shadow:0_14px_30px_#183e370d] [&:hover_.specialty-art_>_svg]:[transform:scale(1.12)_rotate(-7deg)] [&:hover_.round-arrow]:[background:#153e39] [&:hover_.round-arrow]:[color:white] [&:hover_.round-arrow]:[border-color:#153e39]" href={`/departments/${slug}`} key={name}>
              <div className={`specialty-art  [height:200px] [border-radius:14px] [position:relative] [overflow:hidden] [display:grid] [place-items:center] [color:#3d8980] max-[760px]:[height:155px] [&.mint]:[background:#dceee8] [&.peach]:[background:#f0e4d9] [&.peach]:[color:#a56e52] [&.lavender]:[background:#e8e5ef] [&.lavender]:[color:#7a759a] [&.blue]:[background:#dce8eb] [&.blue]:[color:#5e8790] [&_>_svg]:[z-index:1] [&_>_svg]:[transition:transform_.3s]${color}`}>
                <span className="specialty-number [position:absolute] [top:15px] [left:15px] [font-size:8px] [letter-spacing:1px] [opacity:.7]">0{i + 1} / 04</span>
                <Icon size={45} strokeWidth={1.15} />
                <span className="art-orbit [width:140px] [height:140px] [border-radius:50%] [border:1px_solid_currentColor] [position:absolute] [opacity:.15] [transform:translate(35px,35px)]" />
              </div>
              <div className="specialty-info [padding-top:15px] [display:flex] [align-items:center] [justify-content:space-between] [&_h3]:[margin:0] [&_h3]:[font-size:14px] [&_h3]:[color:#254640] [&_h3]:[font-weight:650] [&_p]:[margin:5px_0_0] [&_p]:[color:#82938f] [&_p]:[font-size:10px] max-[760px]:[&_h3]:[font-size:11px] max-[760px]:[&_p]:[font-size:8px] max-[760px]:[&_.round-arrow]:[width:27px] max-[760px]:[&_.round-arrow]:[height:27px]">
                <div>
                  <h3>{name}</h3>
                  <p>{note}</p>
                </div>
                <span className="round-arrow [width:31px] [height:31px] [border:1px_solid_#dce8e4] [color:#548078] [border-radius:50%] [display:grid] [place-items:center] [transition:.2s]">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="specialty-foot [max-width:1196px] [margin:36px_auto_0] [display:flex] [justify-content:space-between] [color:#879993] [font-size:8px] [letter-spacing:1.4px] max-[760px]:[margin-top:28px] max-[760px]:[font-size:7px]">
          <span>THE RIGHT SUPPORT, RIGHT WHEN YOU NEED IT.</span>
          <span>01 — 04</span>
        </div>
      </section>

      <section className="doctor-section [max-width:1196px] [margin:auto] [padding:91px_0] [padding-top:93px] [padding-bottom:103px] max-[1050px]:[margin:0_30px] max-[760px]:[margin:0] max-[760px]:[padding:65px_20px]">
        <div className="doctor-heading [display:flex] [align-items:end] [justify-content:space-between] [max-width:1196px] [margin:auto] max-[760px]:[display:block] [&_h2_span]:[color:#168f83] [&_h2_span]:[font-family:Georgia,serif] [&_h2_span]:[font-weight:400] [&_h2_span]:[font-style:italic] [&_h2_span]:[letter-spacing:-3.2px] [&_h2]:[font-size:clamp(38px,_4.1vw,_54px)] [&_h2]:[letter-spacing:-2.5px] [&_h2]:[line-height:1.1] [&_h2]:[font-weight:550] [&_h2]:[color:#1b403b] [&_h2]:[margin:0] [&_h2]:[margin-top:23px] max-[760px]:[&_h2]:[font-size:39px] max-[760px]:[&_h2]:[letter-spacing:-2px]">
          <div>
            <div className="eyebrow [display:flex] [align-items:center] [gap:9px] [color:#67817c] [font-size:10px] [letter-spacing:1.55px] [font-weight:750]">
              <span className="eyebrow-dot [width:7px] [height:7px] [border-radius:50%] [background:#17a99a] [box-shadow:0_0_0_4px_#d7efea]" /> GOOD PEOPLE. GREAT DOCTORS.
            </div>
            <h2>
              Meet the people
              <br />
              who <span>care for you.</span>
            </h2>
          </div>
          <div className="doctor-heading-right [max-width:395px] max-[760px]:[margin-top:20px] [&_p]:[max-width:410px] [&_p]:[margin:0_0_17px] [&_p]:[color:#6d827e] [&_p]:[line-height:1.8] [&_p]:[font-size:13px] max-[760px]:[&_p]:[font-size:12px]">
            <p>
              Big expertise is a given. What makes our doctors different is how much they care about
              the person behind the appointment.
            </p>
            <Link className="under-link [display:inline-flex] [align-items:center] [gap:8px] [color:#31544f] [text-decoration:none] [font-weight:650] [font-size:12px] [border-bottom:1px_solid_#b9d6cf] [padding-bottom:7px] hover:[color:#07867c]" href="/doctors">
              Meet the whole team <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="doctor-grid [display:grid] [grid-template-columns:repeat(3,1fr)] [gap:19px] [margin-top:41px] max-[760px]:[grid-template-columns:1fr] max-[760px]:[gap:24px] max-[760px]:[margin-top:28px]">
          {doctors.slice(0, 3).map((doctor) => (
            <Link href={`/doctors/${doctor.id}`} className="doctor-card [text-decoration:none] [color:inherit] [padding:9px] [border:1px_solid_transparent] [border-radius:16px] [transition:transform_.22s_ease,border-color_.22s_ease,background_.22s_ease,box-shadow_.22s_ease] hover:[transform:translateY(-4px)] hover:[border-color:#e0ebe5] hover:[background:white] hover:[box-shadow:0_14px_30px_#183e370d] [&:hover_.round-arrow]:[background:#153e39] [&:hover_.round-arrow]:[color:white] [&:hover_.round-arrow]:[border-color:#153e39] [&:hover_.doctor-image]:[filter:saturate(1.06)]" key={doctor.id}>
              <div
                className="doctor-image [height:297px] [border-radius:12px] [background-position:center_24%] [background-size:cover] [position:relative] [overflow:hidden] [transition:filter_.25s_ease] max-[760px]:[height:330px] [&::after]:[position:absolute] [&::after]:[inset:55%_0_0] [&::after]:[background:linear-gradient(transparent,#18393444)]"
                style={{
                  backgroundImage: `url(https://images.unsplash.com/${doctor.image}?auto=format&fit=crop&w=700&q=85)`,
                }}
              >
                <span className="doctor-tag [position:absolute] [z-index:1] [top:14px] [padding:7px_10px] [border-radius:20px] [font-size:9px] [font-weight:650] [left:14px] [background:#fff] [color:#40615a] [backdrop-filter:blur(10px)]">{doctor.specialty}</span>
                <span className="doctor-rating [position:absolute] [z-index:1] [top:14px] [padding:7px_10px] [border-radius:20px] [font-size:9px] [font-weight:650] [right:14px] [background:#173e39cc] [color:white] [backdrop-filter:blur(10px)]">Sample profile</span>
              </div>
              <div className="doctor-info [padding-top:15px] [display:flex] [align-items:center] [justify-content:space-between] [padding:15px_3px_4px] [&_h3]:[margin:0] [&_h3]:[font-size:14px] [&_h3]:[color:#254640] [&_h3]:[font-weight:650] [&_p]:[margin:5px_0_0] [&_p]:[color:#82938f] [&_p]:[font-size:10px]">
                <div>
                  <h3>{doctor.name}</h3>
                  <p>
                    {doctor.specialty} · {doctor.experience} experience
                  </p>
                </div>
                <span className="round-arrow [width:31px] [height:31px] [border:1px_solid_#dce8e4] [color:#548078] [border-radius:50%] [display:grid] [place-items:center] [transition:.2s]">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="journey-section [max-width:1196px] [margin:0_auto_75px] [padding:46px] [border-radius:12px] [background:#f0f6f3] [display:grid] [grid-template-columns:1fr_1fr] [gap:33px_60px] [align-items:center] [border:1px_solid_#e3eee8] [box-shadow:0_12px_36px_#173e3908] max-[760px]:[margin:0_20px_48px] max-[760px]:[padding:25px_21px] max-[760px]:[grid-template-columns:1fr] max-[760px]:[gap:18px]">
        <div className="journey-copy [&_h2]:[margin:18px_0_12px] [&_h2]:[color:#20443d] [&_h2]:[font-size:42px] [&_h2]:[line-height:1.08] [&_h2]:[letter-spacing:-2px] [&_h2]:[font-weight:550] [&_h2_span]:[color:#168f83] [&_h2_span]:[font-family:Georgia,serif] [&_h2_span]:[font-weight:400] [&_h2_span]:[font-style:italic] [&_>_p]:[max-width:410px] [&_>_p]:[color:#6d827c] [&_>_p]:[font-size:12px] [&_>_p]:[line-height:1.8] max-[760px]:[&_h2]:[font-size:36px]">
          <div className="eyebrow [display:flex] [align-items:center] [gap:9px] [color:#67817c] [font-size:10px] [letter-spacing:1.55px] [font-weight:750]">
            <span className="eyebrow-dot [width:7px] [height:7px] [border-radius:50%] [background:#17a99a] [box-shadow:0_0_0_4px_#d7efea]" /> YOUR FIRST VISIT
          </div>
          <h2>
            A few steps.
            <br />
            <span>A lot more clarity.</span>
          </h2>
          <p>
            Getting started should feel simple. We’ll help you find the right team and understand
            what comes next.
          </p>
          <Link className="under-link [display:inline-flex] [align-items:center] [gap:8px] [color:#31544f] [text-decoration:none] [font-weight:650] [font-size:12px] [border-bottom:1px_solid_#b9d6cf] [padding-bottom:7px] hover:[color:#07867c]" href="/faq">
            Read visit FAQs <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="journey-steps [display:grid] [gap:0] [&_article]:[display:flex] [&_article]:[align-items:flex-start] [&_article]:[gap:15px] [&_article]:[padding:15px_0] [&_article]:[border-bottom:1px_solid_#dce9e3] [&_article:last-child]:[border:0] [&_article_>_span]:[color:#168f83] [&_article_>_span]:[font-family:Georgia,serif] [&_article_>_span]:[font-size:17px] [&_h3]:[margin:0] [&_h3]:[color:#31544d] [&_h3]:[font-size:12px] [&_p]:[margin:5px_0_0] [&_p]:[color:#7d9089] [&_p]:[font-size:10px] [&_p]:[line-height:1.6]">
          <article>
            <span>01</span>
            <div>
              <h3>Choose your care</h3>
              <p>Browse departments and meet the team.</p>
            </div>
          </article>
          <article>
            <span>02</span>
            <div>
              <h3>Request a visit</h3>
              <p>Share a date and time that work for you.</p>
            </div>
          </article>
          <article>
            <span>03</span>
            <div>
              <h3>We’ll confirm together</h3>
              <p>Our scheduling team helps with the next step.</p>
            </div>
          </article>
        </div>
        <aside className="journey-quote [grid-column:1/-1] [padding:17px_20px] [border-left:2px_solid_#168f83] [background:#fff] [border-radius:0_8px_8px_0] max-[760px]:[grid-column:auto] [&_.eyebrow]:[font-size:8px] [&_>_p]:[margin:10px_0_6px] [&_>_p]:[color:#31544d] [&_>_p]:[font-family:Georgia,serif] [&_>_p]:[font-size:17px] [&_>_p]:[font-style:italic] [&_>_small]:[color:#879791] [&_>_small]:[font-size:9px]">
          <span className="eyebrow [display:flex] [align-items:center] [gap:9px] [color:#67817c] [font-size:10px] [letter-spacing:1.55px] [font-weight:750]">SAMPLE PATIENT STORY</span>
          <p>“I felt listened to and knew what my next step would be.”</p>
          <small>Illustrative quote · Demo content only</small>
        </aside>
      </section>

      <section className="visit-section [background:#f1f7f4] [display:grid] [grid-template-columns:1fr_1fr] [min-height:415px] max-[760px]:[grid-template-columns:1fr]">
        <div className="visit-art [position:relative] [display:grid] [place-items:center] [min-height:415px] [background:#deeee8] [overflow:hidden] max-[760px]:[min-height:320px]">
          <div className="visit-art-circle [width:256px] [height:256px] [border:1px_solid_#9cc9bd] [border-radius:50%] [color:#4e9384] [display:grid] [place-items:center] [background:#e9f4f0] [box-shadow:0_0_0_24px_#e4f1ec,0_0_0_25px_#bad9d0] max-[760px]:[width:200px] max-[760px]:[height:200px] [&::after]:[position:absolute] [&::after]:[width:185px] [&::after]:[height:185px] [&::after]:[border:1px_dashed_#a4cbbf] [&::after]:[border-radius:50%] max-[760px]:[&::after]:[width:145px] max-[760px]:[&::after]:[height:145px]">
            <Hospital size={62} strokeWidth={1} />
          </div>
          <span className="visit-stamp [position:absolute] [top:55px] [left:15%] [transform:rotate(-12deg)] [border:1px_solid_#6a9d8f] [border-radius:50%] [padding:17px_12px] [font-size:8px] [text-align:center] [line-height:1.6] [letter-spacing:1px] [color:#477d70] max-[760px]:[top:25px] max-[760px]:[left:10%] [&_span]:[font-size:18px]">
            GOOD HEALTH
            <br />
            STARTS HERE
            <br />
            <span>✳</span>
          </span>
          <div className="visit-note [position:absolute] [right:8%] [bottom:53px] [background:white] [border-radius:10px] [padding:12px] [display:flex] [align-items:center] [gap:10px] [box-shadow:0_8px_20px_#31584c17] max-[760px]:[bottom:28px] max-[760px]:[right:5%] [&_strong]:[display:block] [&_strong]:[font-size:10px] [&_strong]:[color:#35554f] [&_small]:[display:block] [&_small]:[font-size:9px] [&_small]:[margin-top:4px] [&_small]:[color:#899a95]">
            <div className="note-icon [width:38px] [height:38px] [border-radius:10px] [display:grid] [place-items:center] [background:#e3f4f0] [color:#128a7f]">
              <Clock3 size={18} />
            </div>
            <div>
              <strong>Flexible visit requests</strong>
              <small>Choose a time that works for you.</small>
            </div>
          </div>
        </div>
        <div className="visit-copy [align-self:center] [max-width:530px] [padding:55px_50px_55px_80px] max-[1050px]:[padding-left:55px] max-[760px]:[padding:49px_22px_55px] [&_h2_span]:[color:#168f83] [&_h2_span]:[font-family:Georgia,serif] [&_h2_span]:[font-weight:400] [&_h2_span]:[font-style:italic] [&_h2_span]:[letter-spacing:-3.2px] [&_h2]:[font-size:clamp(38px,_4.1vw,_54px)] [&_h2]:[letter-spacing:-2.5px] [&_h2]:[line-height:1.1] [&_h2]:[font-weight:550] [&_h2]:[color:#1b403b] [&_h2]:[margin:22px_0_17px] [&_>_p]:[max-width:390px] [&_>_p]:[margin:0_0_17px] [&_>_p]:[color:#6d827e] [&_>_p]:[line-height:1.8] [&_>_p]:[font-size:13px] max-[760px]:[&_h2]:[font-size:39px] max-[760px]:[&_h2]:[letter-spacing:-2px] max-[760px]:[&_h2]:[margin:20px_0_15px] max-[760px]:[&_>_p]:[font-size:12px]">
          <div className="eyebrow [display:flex] [align-items:center] [gap:9px] [color:#67817c] [font-size:10px] [letter-spacing:1.55px] [font-weight:750]">
            <span className="eyebrow-dot [width:7px] [height:7px] [border-radius:50%] [background:#17a99a] [box-shadow:0_0_0_4px_#d7efea]" /> A GOOD FIRST STEP
          </div>
          <h2>
            Let’s make your
            <br />
            <span>next visit easy.</span>
          </h2>
          <p>
            Whether you’re new around here or just ready for a change, we’ll help you find a time, a
            doctor, and a kind of care that feels right.
          </p>
          <div className="visit-actions [display:flex] [align-items:center] [gap:18px] [margin-top:23px] max-[760px]:[align-items:flex-start] max-[760px]:[flex-direction:column] max-[760px]:[gap:17px]">
            <Link className="button button-dark [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:46px] [border-radius:11px] [padding:0_20px] [font-size:13px] [font-weight:650] [text-decoration:none] [transition:transform_.2s_ease,box-shadow_.2s_ease,background_.2s_ease,color_.2s_ease] [box-shadow:0_5px_14px_#143e380d] hover:[transform:translateY(-2px)] hover:[box-shadow:0_10px_24px_#143e381c] [background:linear-gradient(135deg,#174a42,#0c746a)] [color:white] hover:[background:linear-gradient(135deg,#0f6259,#088f80)]" href="/appointment">
              Book an appointment <ArrowUpRight size={16} />
            </Link>
            <Link className="text-link [display:inline-flex] [align-items:center] [gap:8px] [color:#31544f] [text-decoration:none] [font-weight:650] [font-size:12px] hover:[color:#07867c]" href="/contact">
              Have a question? <ArrowRight size={16} />
            </Link>
          </div>
          <div className="trust-line [display:flex] [align-items:center] [gap:8px] [font-size:9px] [color:#7b908b] [margin-top:26px] [&_svg]:[color:#17887d]">
            <ShieldCheck size={18} />
            <span>Demo UI only. Don’t enter real patient details.</span>
          </div>
        </div>
      </section>

      <section className="closing-section [min-height:380px] [background:radial-gradient(ellipse_at_50%_130%,#1b665a,#123d39_67%)] [color:#fff] [text-align:center] [display:grid] [place-items:center] [position:relative] [overflow:hidden] max-[760px]:[min-height:340px]">
        <div className="closing-orbit orbit-one [border:1px_solid_#ffffff17] [position:absolute] [border-radius:50%] [width:560px] [height:560px] [left:-220px] [top:-310px] [box-shadow:0_0_0_40px_#ffffff08,0_0_0_80px_#ffffff06]" />
        <div className="closing-orbit orbit-two [border:1px_solid_#ffffff17] [position:absolute] [border-radius:50%] [width:560px] [height:560px] [right:-240px] [bottom:-370px] [box-shadow:0_0_0_40px_#ffffff08,0_0_0_80px_#ffffff06]" />
        <div className="closing-content [position:relative] [z-index:2] [padding:55px_20px] [&_h2]:[font-size:clamp(43px,5vw,62px)] [&_h2]:[line-height:1] [&_h2]:[letter-spacing:-3px] [&_h2]:[margin:20px_0_12px] [&_h2]:[font-weight:500] [&_h2_span]:[color:#a7d3c3] [&_h2_span]:[font-family:Georgia,serif] [&_h2_span]:[font-style:italic] [&_h2_span]:[font-weight:400] [&_p]:[color:#c2d6d0] [&_p]:[font-size:12px] max-[760px]:[&_h2]:[font-size:48px]">
          <span className="closing-kicker [color:#b9d8cf] [display:flex] [align-items:center] [justify-content:center] [gap:8px] [font-size:8px] [letter-spacing:1.6px] [font-weight:700]">
            <Heart size={14} fill="currentColor" /> A HEALTHIER YOU STARTS HERE
          </span>
          <h2>
            Let’s take good care
            <br />
            of <span>you.</span>
          </h2>
          <p>Small steps. Good people. A healthier tomorrow.</p>
          <Link className="button button-cream [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:46px] [border-radius:11px] [padding:0_20px] [font-size:13px] [font-weight:650] [text-decoration:none] [transition:transform_.2s_ease,box-shadow_.2s_ease,background_.2s_ease,color_.2s_ease] [box-shadow:0_5px_14px_#143e380d] hover:[transform:translateY(-2px)] hover:[box-shadow:0_10px_24px_#143e381c] [margin-top:14px] [background:#f0f4e8] [color:#17443e] hover:[background:white]" href="/appointment">
            Find your care team <MoveUpRight size={17} />
          </Link>
        </div>
        <span className="closing-side [position:absolute] [right:26px] [top:50%] [writing-mode:vertical-rl] [color:#a7c9bf] [font-size:8px] [letter-spacing:2px] max-[760px]:[right:9px] max-[760px]:[font-size:6px]">
          SMARTCARE · HEALTH, WITH HEART · SMARTCARE · HEALTH, WITH HEART
        </span>
      </section>
    </main>
  );
}
