import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { personalInfo } from '@/data/personal';
import { projects } from '@/data/projects';
import type { Project } from '@/types';
import { Progress, Tilt } from '@/components/motion';
import { FadeUp } from '@/components/site/Reveal';

const project = (name: string) => projects.find((p) => p.name === name)!;

/** Each service is shown next to a real project that proves it. */
const OFFERS = [
  {
    kicker: 'Web app & SaaS development',
    title: 'Run your business from one dashboard',
    text: 'Sales, stock, customers and staff in one place, built around the way you already work.',
    points: ['Sign-in and user roles', 'Reports you can read at a glance', 'Works on desktop and mobile'],
    proof: 'Autopilot POS',
  },
  {
    kicker: 'AI chatbots & AI agents',
    title: 'Put AI to work inside your product',
    text: 'A chatbot that answers customers, or an agent that does real tasks, connected to your own data.',
    points: ['ChatGPT or Claude integration', 'You approve risky actions', 'Built into your site or app'],
    proof: 'Inertia AI',
  },
  {
    kicker: 'E-commerce development',
    title: 'Sell online without the headache',
    text: 'A fast store your customers can search and buy from, with orders you manage yourself.',
    points: ['Product search and filters', 'Order management', 'Sales analytics'],
    proof: 'Better-e-mart',
  },
  {
    kicker: 'Booking systems & payments',
    title: 'Take bookings and get paid',
    text: 'Online booking with live availability and payment, so your staff stop doing it by hand.',
    points: ['Real-time availability', 'Online payment', 'Admin and counter staff views'],
    proof: 'Kumira',
  },
];

const MORE = ['CrimesBD', 'TakaSphere', 'Open Stack JS', 'Ferry Analytics'];

const STEPS = [
  { t: 'Tell me the idea', d: 'Email a few lines: what you need, who it is for and when.' },
  { t: 'Get a clear plan', d: 'You get the scope, price and timeline before any work starts.' },
  { t: 'Build and launch', d: 'You see previews as it grows. Then it goes live and the code is yours.' },
];

const FAQ = [
  { q: 'How much does a project cost?', a: 'It depends on the scope. Send me what you need and you get a price before any work starts.' },
  { q: 'Can you fix or finish an app someone else started?', a: 'Yes, including Cursor, Claude and Lovable projects. Send the code or describe the problem.' },
  {
    q: 'Can you work with clients in Europe or the US?',
    a: 'Yes. I am in Chattogram, Bangladesh (GMT+6) and work remotely. My day overlaps with European mornings and afternoons, and US calls can be arranged.',
  },
  { q: 'Who owns the code?', a: 'You do, once the project is paid for.' },
];

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const mail = `mailto:${personalInfo.email}?subject=Project%20enquiry`;
const whatsapp = `https://wa.me/${personalInfo.phone.replace(/\D/g, '')}`;

function Shot({ p, priority }: { p: Project; priority?: boolean }) {
  return (
    <div className="h-shot">
      <div className="h-shot__bar" aria-hidden>
        <i />
        <i />
        <i />
      </div>
      <div className="h-shot__img">
        <Image src={p.image!} alt={`${p.name} screenshot`} fill priority={priority} sizes="(max-width: 900px) 92vw, 560px" />
      </div>
    </div>
  );
}

function ProjectLinks({ p }: { p: Project }) {
  return (
    <>
      {p.caseStudy && <Link href={p.caseStudy}>Case study →</Link>}
      {p.live && (
        <a href={p.live} target="_blank" rel="noreferrer">
          Live site ↗
        </a>
      )}
    </>
  );
}

export const metadata: Metadata = {
  title: 'Hire a Web App & AI Developer',
  description:
    'Hire a developer for web apps, SaaS MVPs, AI chatbots and agents, e-commerce and payments. Built end to end and launched.',
};

export default function HirePage() {
  return (
    <div className="v2">
      <Progress />
      <Navigation />
      <main>
        <section className="h-wrap h-split h-intro">
          <div className="h-in">
            <p className="h-kicker">Freelance web & AI developer</p>
            <h1>
              I build web apps and AI products, from idea to launch<i>.</i>
            </h1>
            <p className="h-lede">
              For founders and businesses who need a website, dashboard, online store or AI chatbot built and put online.
            </p>
            <div className="h-ctas">
              <a href={mail} className="h-btn h-btn--solid">Get a quote →</a>
              <a href="#work" className="h-btn">See my work</a>
            </div>
          </div>
          <Tilt>
            <Shot p={project('Autopilot POS')} priority />
          </Tilt>
        </section>

        <div id="services">
          <div id="work">
            {OFFERS.map((o, i) => {
              const p = project(o.proof);
              return (
                <section key={o.proof} className="h-wrap h-split h-offer">
                  <FadeUp y={48}>
                    <p className="h-kicker">
                      0{i + 1} / 0{OFFERS.length} · {o.kicker}
                    </p>
                    <h2>{o.title}</h2>
                    <p className="h-lede">{o.text}</p>
                    <ul className="h-points">
                      {o.points.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    <div className="h-ctas">
                      <a href={mail} className="h-btn">I need this →</a>
                    </div>
                    <p className="h-proof">
                      Built: <b>{p.name}</b> <ProjectLinks p={p} />
                    </p>
                  </FadeUp>
                  <Tilt>
                    <Shot p={p} />
                  </Tilt>
                </section>
              );
            })}
          </div>
        </div>

        <section className="h-wrap h-block">
          <h2>More work</h2>
          <div className="h-grid">
            {MORE.map(project).map((p) => (
              <FadeUp key={p.id} className="h-card">
                <Shot p={p} />
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <p className="h-proof">
                  <ProjectLinks p={p} />
                </p>
              </FadeUp>
            ))}
          </div>
        </section>

        <section className="h-wrap h-block">
          <h2>How it works</h2>
          <ol className="h-steps">
            {STEPS.map((s, i) => (
              <li key={s.t}>
                <span className="h-kicker">Step {i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="faq" className="h-wrap h-block h-faq">
          <h2>Questions</h2>
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
        </section>

        <section id="contact" className="h-wrap h-block h-cta">
          <h2>Tell me what you are building</h2>
          <p className="h-lede">
            New product, AI feature or a broken app to fix. Send what you need, when you need it and a rough budget.
          </p>
          <div className="h-ctas">
            <a href={mail} className="h-btn h-btn--solid">Email me →</a>
            <a href={whatsapp} target="_blank" rel="noreferrer" className="h-btn">WhatsApp</a>
          </div>
          <p className="h-proof">{personalInfo.email}</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
