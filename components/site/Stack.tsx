'use client';

import { SectionHead, FadeUp } from './Reveal';

const SERVICES = [
  {
    t: 'Product engineering',
    d: 'End-to-end web products — from data model and API to the last pixel of the interface.',
    tools: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express', 'Tailwind CSS'],
  },
  {
    t: 'Platforms & dashboards',
    d: 'Admin consoles, ERPs and analytics with role-based access, payments and real-time data.',
    tools: ['MongoDB', 'PostgreSQL', 'Prisma', 'Firebase', 'Stripe', 'AamarPay'],
  },
  {
    t: 'AI & automation',
    d: 'Agentic tooling, LLM integrations and applied ML — built to be useful, observable and safe.',
    tools: ['LLM agents', 'Python', 'PyTorch', 'Supabase', 'FastAPI', 'Computer vision'],
  },
  {
    t: 'Delivery & mentoring',
    d: 'Testing, CI/CD and cloud deploys — plus teaching teams and students how it all fits.',
    tools: ['Docker', 'AWS', 'Vercel', 'Jest', 'Cypress', 'CI/CD'],
  },
];

const TOOLBOX = [
  'TypeScript', 'JavaScript', 'Python', 'C++', 'PHP', 'React', 'Next.js', 'React Native', 'Expo',
  'Redux Toolkit', 'Framer Motion', 'Tailwind CSS', 'Node.js', 'Express', 'Laravel', 'GraphQL',
  'Socket.io', 'FastAPI', 'Prisma', 'PostgreSQL', 'MongoDB', 'MySQL', 'Firestore', 'Supabase',
  'Docker', 'AWS', 'Nginx', 'Vercel', 'Jest', 'Cypress', 'Testing Library', 'Figma', 'Git',
];

export default function Stack() {
  return (
    <section id="stack" className="k-section k-stack">
      <SectionHead
        n="04"
        label="Capabilities"
        title={[
          <>What I bring</>,
          <>
            to the <em>table.</em>
          </>,
        ]}
        aside={<p>Comfortable across the whole stack — and happiest where product, data and interface meet.</p>}
      />

      <div className="k-services">
        {SERVICES.map((s, i) => (
          <FadeUp key={s.t} delay={i * 0.07} className="k-service">
            <span className="k-service__n">0{i + 1}</span>
            <h3 className="k-service__t">{s.t}</h3>
            <p className="k-service__d">{s.d}</p>
            <ul className="k-service__tools">
              {s.tools.map((t, j) => (
                <li key={t}>
                  <span className="k-service__branch" aria-hidden>
                    {j === s.tools.length - 1 ? '└─' : '├─'}
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </FadeUp>
        ))}
      </div>

      <FadeUp className="k-toolbox">
        <span className="k-label">Toolbox</span>
        <p>
          {TOOLBOX.map((t, i) => (
            <span key={t} className="k-toolbox__item">
              {t}
              {i < TOOLBOX.length - 1 && <span className="k-toolbox__sep">/</span>}{' '}
            </span>
          ))}
        </p>
      </FadeUp>
    </section>
  );
}
