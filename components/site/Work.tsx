'use client';

import { CSSProperties, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { projects } from '@/data/projects';
import type { Project } from '@/types';
import { SectionHead, FadeUp } from './Reveal';
import { EASE } from './store';
import InertiaSpotlight from './InertiaSpotlight';

// Inertia (projects[0]) gets its own flagship spotlight above the grid
const FEATURED = projects.slice(1, 5);
const ARCHIVE = projects.slice(5);
const pad = (n: number) => String(n).padStart(2, '0');

function primaryHref(p: Project) {
  return p.caseStudy ?? p.live ?? '#';
}

function FeaturedCard({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['7%', '-7%']);
  const external = !p.caseStudy;
  const href = primaryHref(p);

  return (
    <motion.article
      ref={ref}
      className={`k-card k-card--${i}`}
      style={{ '--tint': p.tint ?? '#444' } as CSSProperties}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1.1, ease: EASE }}
    >
      <div className="k-card__media">
        <motion.div className="k-card__frame" style={{ y }}>
          <div className="k-card__bar" aria-hidden>
            <i />
            <i />
            <i />
            <span>{p.domain}</span>
          </div>
          <div className="k-card__shot">
            {p.image && (
              <Image
                src={p.image}
                alt={`${p.name} — screenshot`}
                fill
                sizes="(max-width: 900px) 92vw, 56vw"
                style={{ objectFit: 'cover', objectPosition: 'top left' }}
              />
            )}
          </div>
        </motion.div>
        <span className="k-card__num" aria-hidden>
          {pad(i + 2)}
        </span>
      </div>

      <div className="k-card__info">
        <div className="k-card__row">
          <h3 className="k-card__title">
            <a
              href={href}
              className="k-card__link"
              data-cursor={external ? 'Visit' : 'Case study'}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              {p.name}
            </a>
          </h3>
          <span className="k-card__cat">{p.category}</span>
        </div>
        <p className="k-card__desc">{p.description}</p>
        <div className="k-card__foot">
          <ul className="k-tags">
            {p.tech.slice(0, 4).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="k-card__actions">
            {p.caseStudy && (
              <Link href={p.caseStudy} className="k-chip-link">
                Case study
              </Link>
            )}
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer" className="k-chip-link">
                Live site ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function ArchiveList() {
  const [hover, setHover] = useState<number | null>(null);
  const [fine, setFine] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 });
  const rotate = useTransform(useVelocity(sx), [-2500, 2500], [-10, 10]);

  useEffect(() => setFine(window.matchMedia('(hover: hover) and (pointer: fine)').matches), []);

  return (
    <div
      className="k-archive"
      onPointerMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
      onPointerLeave={() => setHover(null)}
    >
      <div className="k-archive__head k-label" aria-hidden>
        <span>No.</span>
        <span>Project</span>
        <span>Discipline</span>
        <span>Stack</span>
        <span />
      </div>
      <ul>
        {ARCHIVE.map((p, i) => {
          const external = !p.caseStudy;
          return (
            <li key={p.id}>
              <a
                href={primaryHref(p)}
                className="k-archive__row"
                data-dim={hover !== null && hover !== i}
                onPointerEnter={() => setHover(i)}
                {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                data-cursor={fine ? (external ? 'Visit' : 'Case study') : undefined}
              >
                <span className="k-archive__n">{pad(FEATURED.length + i + 2)}</span>
                <span className="k-archive__name">{p.name}</span>
                <span className="k-archive__cat">{p.category}</span>
                <span className="k-archive__stack">{p.tech.slice(0, 3).join(' · ')}</span>
                <span className="k-archive__arrow" aria-hidden>
                  {external ? '↗' : '→'}
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      {fine && (
        <motion.div className="k-preview" style={{ x: sx, y: sy, rotate }} aria-hidden>
          <AnimatePresence>
            {hover !== null && (
              <motion.div
                className="k-preview__inner"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                {ARCHIVE.map((p, i) => (
                  <div key={p.id} className="k-preview__img" style={{ transform: `translateY(${(i - hover) * -100}%)` }}>
                    {p.image && (
                      <Image src={p.image} alt="" fill sizes="360px" style={{ objectFit: 'cover', objectPosition: 'top left' }} />
                    )}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="k-section k-work">
      <SectionHead
        n="01"
        label="Selected work"
        meta={`${pad(projects.length)} projects`}
        title={[
          <>Products shipped</>,
          <>
            to <em>real</em> people.
          </>,
        ]}
        aside={
          <p>
            A selection of platforms I&apos;ve designed, engineered and launched — AI developer tools, civic
            data, retail ERP, bookings and commerce.
          </p>
        }
      />

      <InertiaSpotlight />

      <FadeUp className="k-subhead k-subhead--tight">
        <span className="k-label">More selected work</span>
        <span className="k-label k-muted">02 — 05</span>
      </FadeUp>

      <div className="k-featured">
        {FEATURED.map((p, i) => (
          <FeaturedCard key={p.id} p={p} i={i} />
        ))}
      </div>

      <FadeUp className="k-subhead">
        <span className="k-label">More projects</span>
        <span className="k-label k-muted">
          <span className="k-only-fine">Hover to preview</span>
        </span>
      </FadeUp>
      <ArchiveList />
    </section>
  );
}
