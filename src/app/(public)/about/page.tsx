import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, HeartPulse, ShieldCheck, UsersRound } from 'lucide-react';
import { PageIntro } from '@/components/public/PageIntro';

export const metadata: Metadata = {
  title: 'About us',
  description: 'Get to know the people and values behind SmartCare.',
};

export default function AboutPage() {
  return (
    <main>
      <PageIntro
        eyebrow="A DIFFERENT KIND OF CARE"
        title="Good care starts"
        accent="with listening."
        description="SmartCare brings people and care teams closer with thoughtful visits, clear communication, and support that feels personal."
        action={{ label: 'Meet our doctors', href: '/doctors' }}
      />
      <section className="content-section about-story [max-width:1196px] [margin:auto] [padding:76px_0] [padding-top:84px] [padding-bottom:84px] max-[1200px]:[margin-left:30px] max-[1200px]:[margin-right:30px] max-[760px]:[margin-left:20px] max-[760px]:[margin-right:20px] max-[760px]:[padding:53px_0] max-[760px]:[padding-top:60px] max-[760px]:[padding-bottom:60px] [display:grid] [grid-template-columns:.95fr_1.05fr] [gap:80px] [align-items:center] max-[760px]:[grid-template-columns:1fr] max-[760px]:[gap:32px]">
        <div className="story-art [min-height:390px] [position:relative] [overflow:hidden] [border-radius:12px] [display:grid] [place-items:center] [background:#dceee8] [color:#3c897b] max-[760px]:[min-height:275px] [&::before]:[position:absolute] [&::before]:[width:340px] [&::before]:[height:340px] [&::before]:[border:1px_solid_#7cb9a8] [&::before]:[border-radius:50%] [&::before]:[opacity:.5] [&::after]:[position:absolute] [&::after]:[width:430px] [&::after]:[height:430px] [&::after]:[border:1px_solid_#7cb9a8] [&::after]:[border-radius:50%] [&::after]:[opacity:.3] [&_>_span]:[position:absolute] [&_>_span]:[bottom:22px] [&_>_span]:[left:25px] [&_>_span]:[font-size:9px] [&_>_span]:[letter-spacing:1.5px] [&_>_span]:[font-weight:700]">
          <div className="story-orbit [width:190px] [height:190px] [border-radius:50%] [display:grid] [place-items:center] [background:#eaf5f0] [box-shadow:0_0_0_20px_#e4f1ec,0_0_0_21px_#acd3c6] [z-index:1]">
            <HeartPulse size={74} strokeWidth={1.2} />
          </div>
          <span>CARE, WITH HEART · SINCE DAY ONE</span>
        </div>
        <div className="story-copy [&_h2]:[color:#1b403b] [&_h2]:[font-size:clamp(34px,4vw,48px)] [&_h2]:[line-height:1.1] [&_h2]:[letter-spacing:-2px] [&_h2]:[font-weight:550] [&_h2]:[margin:20px_0] [&_>_p]:[color:#6d827e] [&_>_p]:[font-size:13px] [&_>_p]:[line-height:1.85] [&_.under-link]:[margin-top:11px] max-[760px]:[&_h2]:[font-size:36px]">
          <span className="eyebrow [display:flex] [align-items:center] [gap:9px] [color:#67817c] [font-size:10px] [letter-spacing:1.55px] [font-weight:750]">
            <span className="eyebrow-dot [width:7px] [height:7px] [border-radius:50%] [background:#17a99a] [box-shadow:0_0_0_4px_#d7efea]" />
            OUR PROMISE
          </span>
          <h2>Healthcare should feel like a conversation.</h2>
          <p>
            We believe better health begins with a relationship built on trust. That means making
            time for questions, explaining the next step, and seeing the whole person—not just the
            appointment.
          </p>
          <p>
            SmartCare is a project concept for a connected hospital experience. The people, reviews,
            and service details shown here are sample content for demonstration.
          </p>
          <Link className="under-link [display:inline-flex] [align-items:center] [gap:8px] [color:#31544f] [text-decoration:none] [font-weight:650] [font-size:12px] [border-bottom:1px_solid_#b9d6cf] [padding-bottom:7px] hover:[color:#07867c]" href="/departments">
            Explore our departments <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
      <section className="content-section values-section [max-width:1196px] [margin:auto] [padding:76px_0] [padding-top:84px] [padding-bottom:84px] max-[1200px]:[margin-left:30px] max-[1200px]:[margin-right:30px] max-[760px]:[margin-left:20px] max-[760px]:[margin-right:20px] max-[760px]:[padding:53px_0] max-[760px]:[padding-top:60px] max-[760px]:[padding-bottom:60px] [padding-top:14px] max-[760px]:[padding-top:8px]">
        <div className="section-title [text-align:center] [&_h2_em]:[color:#168f83] [&_h2_em]:[font-family:Georgia,serif] [&_h2_em]:[font-weight:400] [&_h2]:[color:#1b403b] [&_h2]:[font-size:clamp(34px,4vw,48px)] [&_h2]:[line-height:1.1] [&_h2]:[letter-spacing:-2px] [&_h2]:[font-weight:550] [&_h2]:[margin:20px_0] [&_h2]:[margin-top:17px] [&_.eyebrow]:[justify-content:center] max-[760px]:[&_h2]:[font-size:36px]">
          <span className="eyebrow [display:flex] [align-items:center] [gap:9px] [color:#67817c] [font-size:10px] [letter-spacing:1.55px] [font-weight:750]">
            <span className="eyebrow-dot [width:7px] [height:7px] [border-radius:50%] [background:#17a99a] [box-shadow:0_0_0_4px_#d7efea]" />
            WHAT GUIDES US
          </span>
          <h2>
            Care that feels <em>more human.</em>
          </h2>
        </div>
        <div className="value-card-grid [display:grid] [grid-template-columns:repeat(3,1fr)] [gap:18px] [margin-top:37px] max-[760px]:[grid-template-columns:1fr] max-[760px]:[gap:10px] max-[760px]:[margin-top:25px] [&_article]:[padding:26px] [&_article]:[border:1px_solid_#e3ece8] [&_article]:[border-radius:15px] [&_article]:[background:#fff] [&_article]:[border-color:#e2ebe6] [&_article]:[box-shadow:0_8px_26px_#183e3707] [&_article]:[transition:transform_.22s_ease,border-color_.22s_ease,box-shadow_.22s_ease] [&_article_>_svg]:[color:#168f83] [&_article_>_svg]:[width:22px] [&_article_>_svg]:[height:22px] [&_h3]:[color:#294d46] [&_h3]:[font-size:15px] [&_h3]:[margin:19px_0_7px] [&_p]:[margin:0] [&_p]:[color:#738781] [&_p]:[font-size:12px] [&_p]:[line-height:1.7] max-[760px]:[&_article]:[padding:20px] [&_article:hover]:[transform:translateY(-4px)] [&_article:hover]:[border-color:#c8ded4] [&_article:hover]:[box-shadow:0_16px_34px_#173e3910]">
          <article>
            <HeartPulse />
            <h3>Listen first</h3>
            <p>Your questions and goals are part of every care decision.</p>
          </article>
          <article>
            <ShieldCheck />
            <h3>Earn trust</h3>
            <p>Clear information helps you feel confident about your next step.</p>
          </article>
          <article>
            <UsersRound />
            <h3>Stay connected</h3>
            <p>Care works better when your team works together.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
