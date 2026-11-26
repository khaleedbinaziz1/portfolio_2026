'use client';

import { ReactNode, useRef } from 'react';
import { motion, MotionValue, useScroll, useTransform } from 'framer-motion';
import { ScrambleText } from './Scramble';
import { EASE } from './store';

/** Lines that slide up from a mask when scrolled into view. */
export function MaskLines({
  lines,
  className,
  as: Tag = 'h2',
  delay = 0,
}: {
  lines: ReactNode[];
  className?: string;
  as?: 'h2' | 'h3' | 'p' | 'div';
  delay?: number;
}) {
  // The in-view trigger lives on the (unclipped) heading itself: the line spans start fully
  // clipped inside their masks, so observing them directly can report "never visible".
  const MTag = motion[Tag];
  return (
    <MTag className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-8% 0px' }}>
      {lines.map((l, i) => (
        <span className="k-mask k-mask--line" key={i}>
          <motion.span
            variants={{
              hidden: { y: '110%' },
              show: { y: '0%', transition: { duration: 1.05, delay: delay + i * 0.08, ease: EASE } },
            }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </MTag>
  );
}

export function FadeUp({
  children,
  delay = 0,
  className,
  y = 24,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.95, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Section rule: (01)  SELECTED WORK ──────────  aside */
export function SectionRule({ n, label, meta }: { n: string; label: string; meta?: string }) {
  return (
    <div className="k-head__rule">
      <span className="k-label k-label--accent">({n})</span>
      <ScrambleText className="k-label" text={label} />
      <motion.span
        className="k-head__line"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: EASE }}
      />
      {meta && <span className="k-label k-head__meta">{meta}</span>}
    </div>
  );
}

export function SectionHead({
  n,
  label,
  meta,
  title,
  aside,
}: {
  n: string;
  label: string;
  meta?: string;
  title: ReactNode[];
  aside?: ReactNode;
}) {
  return (
    <div className="k-head">
      <SectionRule n={n} label={label} meta={meta} />
      <div className="k-head__body">
        <MaskLines lines={title} className="k-head__title" />
        {aside && (
          <FadeUp className="k-head__aside" delay={0.2}>
            {aside}
          </FadeUp>
        )}
      </div>
    </div>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const isAccent = children.startsWith('*');
  const text = children.replace(/\*/g, '');
  return (
    <motion.span style={{ opacity }} className={isAccent ? 'k-accent-word' : undefined}>
      {text}{' '}
    </motion.span>
  );
}

/** Paragraph whose words light up as it scrolls through the viewport. Prefix a word with * to italicise it. */
export function ScrollText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text.replace(/\*/g, '')}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </Word>
        ))}
      </span>
    </p>
  );
}
