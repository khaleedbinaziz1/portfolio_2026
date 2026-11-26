'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { animate, motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ScrollText, FadeUp, SectionRule } from './Reveal';
import { EASE } from './store';

const STATS = [
  { value: 2, suffix: '+', label: 'Years shipping production software', fill: 0.4 },
  { value: 5, suffix: 'K+', label: 'Users served across platforms', fill: 0.62 },
  { value: 50, suffix: 'K+', label: 'API requests handled daily', fill: 0.86 },
  { value: 70, suffix: '%', label: 'Faster page loads after optimisation', fill: 0.7 },
];

const PRINCIPLES = [
  { t: 'Systems that hold up', d: 'Typed end to end, observable and boring in the best way — so it keeps working at 3 a.m.' },
  { t: 'Craft you can feel', d: 'Interfaces that are fast, accessible and considered down to the hover state.' },
  { t: 'Explained clearly', d: 'I teach what I build. Good engineering should be legible to the next person.' },
];

function Stat({ s, i }: { s: (typeof STATS)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const [p, setP] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, 1, { duration: 1.8, delay: i * 0.08, ease: EASE, onUpdate: setP });
    return () => c.stop();
  }, [inView, i]);
  const SEG = 20;
  return (
    <div ref={ref} className="k-stat">
      <div className="k-stat__value">
        {Math.round(s.value * p)}
        <span className="k-stat__suffix">{s.suffix}</span>
      </div>
      <div className="k-stat__meter" aria-hidden>
        {Array.from({ length: SEG }, (_, j) => (
          <i key={j} data-on={j < Math.round(s.fill * p * SEG)} />
        ))}
      </div>
      <p className="k-stat__label">{s.label}</p>
    </div>
  );
}

export default function About() {
  const imgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ['start end', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.16, 1]);

  return (
    <section id="about" className="k-section k-about">
      <SectionRule n="02" label="About" />

      <ScrollText
        className="k-about__statement"
        text="I'm Khaled — a software engineer and educator from Chattogram, Bangladesh. I build products that hold up under *real traffic, and I teach the craft so others can build them *too."
      />

      <div className="k-about__grid">
        <FadeUp className="k-about__figure">
          <div ref={imgRef} className="k-about__img" data-cursor="Hi there">
            <motion.div style={{ scale }} className="k-about__img-inner">
              <Image
                src="/images/me.jpg"
                alt="Pixel-art illustration of Khaled at his desk"
                fill
                sizes="(max-width: 900px) 90vw, 30vw"
                style={{ objectFit: 'cover' }}
              />
            </motion.div>
          </div>
          <figcaption className="k-label">
            <span>Fig. 01 — 8-bit me, at the desk</span>
            <span>22.3569° N, 91.7832° E</span>
          </figcaption>
        </FadeUp>

        <div className="k-about__text">
          <FadeUp>
            <p className="k-about__p">
              Over the last few years I&apos;ve engineered e-commerce platforms, ferry ticketing systems, a
              retail ERP, a civic crime-data platform and an AI software engineer — most of them used daily
              by real customers and staff.
            </p>
          </FadeUp>
          <FadeUp delay={0.08}>
            <p className="k-about__p k-muted">
              I&apos;m currently pursuing an MSc in Computer Science with a research focus on deep learning
              for medical imaging, and I publish free Cambridge O Level Computer Science notes and solved
              papers for students.
            </p>
          </FadeUp>

          <ol className="k-principles">
            {PRINCIPLES.map((p, i) => (
              <FadeUp key={p.t} delay={0.1 + i * 0.06}>
                <li>
                  <span className="k-principles__n">0{i + 1}</span>
                  <div>
                    <h3>{p.t}</h3>
                    <p>{p.d}</p>
                  </div>
                </li>
              </FadeUp>
            ))}
          </ol>
        </div>
      </div>

      <div className="k-stats">
        {STATS.map((s, i) => (
          <FadeUp key={s.label} delay={i * 0.06}>
            <Stat s={s} i={i} />
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
