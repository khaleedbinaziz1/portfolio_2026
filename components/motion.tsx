'use client';

import { ReactNode, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

/** Leans back below the fold and stands up flat as it scrolls into view. */
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const rotateX = useTransform(p, [0, 1], [28, 0]);
  const scale = useTransform(p, [0, 1], [0.86, 1]);
  return (
    <div ref={ref} className={className} style={{ perspective: 1400 }}>
      <motion.div style={still ? undefined : { rotateX, scale }}>{children}</motion.div>
    </div>
  );
}

/** Thin reading-progress bar. */
export function Progress() {
  const { scrollYProgress } = useScroll();
  return <motion.div className="h-progress" style={{ scaleX: scrollYProgress }} aria-hidden />;
}
