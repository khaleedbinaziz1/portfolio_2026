'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionHead } from './Reveal';
import { EASE } from './store';

const ROWS = [
  {
    period: '2023 — Now',
    role: 'Software Engineer',
    org: 'Pixentix Web Agency',
    place: 'Remote',
    summary: 'Engineering production web apps, SaaS dashboards and commerce systems used by thousands of customers.',
    points: [
      'Architected Kumira (boat ticketing), Better-e-mart (e-commerce) and Autopilot POS (retail ERP).',
      'Built secure auth flows with multi-factor login, RBAC and hardened sessions.',
      'Integrated payments (AamarPay, Stripe) and real-time inventory.',
      'Mentored junior developers on React, TypeScript and performance — up to 70% faster page loads.',
    ],
  },
  {
    period: '2025 — Now',
    role: 'MSc, Computer Science & Engineering',
    org: 'East Delta University',
    place: 'Chattogram',
    summary: 'Postgraduate research in AI, machine learning and deep learning for healthcare and web systems.',
    points: ['Researching diagnostic pipelines and medical-image classification.', 'Studying distributed architectures and scalable ML model serving.'],
  },
  {
    period: 'Ongoing',
    role: 'Computer Science Educator',
    org: 'Independent',
    place: 'Online',
    summary: 'Teaching Cambridge O Level Computer Science (2210) and publishing free topical notes and solved papers.',
    points: ['Chapter-by-chapter notes written for clarity, not memorisation.', 'Fully worked past-paper solutions, free for every student.'],
    link: { href: '/resources', label: 'Browse the free resources' },
  },
  {
    period: '2021 — 2024',
    role: 'BSc, Computer Science & Engineering',
    org: 'East Delta University',
    place: 'Chattogram',
    summary: 'Foundations in algorithms, systems and software engineering. Thesis on chest X-ray classification.',
    points: [
      'Thesis: “Chest X-ray Classification Using a Hybrid MobileNet-DenseNet Model”.',
      'Led student study groups and full-stack capstone projects.',
    ],
  },
];

export default function Experience() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="experience" className="k-section k-exp">
      <SectionHead
        n="03"
        label="Experience & education"
        title={[
          <>
            Where I&apos;ve <em>been</em>
          </>,
          <>building &amp; learning.</>,
        ]}
      />

      <ul className="k-exp__list">
        {ROWS.map((r, i) => {
          const isOpen = open === i;
          return (
            <motion.li
              key={r.role}
              className="k-exp__item"
              data-open={isOpen}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5% 0px' }}
              transition={{ duration: 0.9, delay: i * 0.06, ease: EASE }}
            >
              <button type="button" className="k-exp__row" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
                <span className="k-exp__period">{r.period}</span>
                <span className="k-exp__role">{r.role}</span>
                <span className="k-exp__org">{r.org}</span>
                <span className="k-exp__place">{r.place}</span>
                <span className="k-exp__toggle" aria-hidden>
                  <i />
                  <i />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className="k-exp__detail"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                  >
                    <div className="k-exp__detail-inner">
                      <p className="k-exp__summary">{r.summary}</p>
                      <ul className="k-exp__points">
                        {r.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                      {r.link && (
                        <Link href={r.link.href} className="k-chip-link k-chip-link--accent">
                          {r.link.label} →
                        </Link>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
