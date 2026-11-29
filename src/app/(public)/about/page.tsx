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
      <section className="content-section about-story">
        <div className="story-art">
          <div className="story-orbit">
            <HeartPulse size={74} strokeWidth={1.2} />
          </div>
          <span>CARE, WITH HEART · SINCE DAY ONE</span>
        </div>
        <div className="story-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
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
          <Link className="under-link" href="/departments">
            Explore our departments <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
      <section className="content-section values-section">
        <div className="section-title">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            WHAT GUIDES US
          </span>
          <h2>
            Care that feels <em>more human.</em>
          </h2>
        </div>
        <div className="value-card-grid">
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
