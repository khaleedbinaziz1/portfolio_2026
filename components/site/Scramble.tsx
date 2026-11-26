'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

const GLYPHS = '!<>-_\\/[]{}—=+*^?#░▒▓$%&01';

function useScramble(text: string, speed = 1) {
  const [out, setOut] = useState(text);
  const raf = useRef(0);

  const run = useCallback(() => {
    cancelAnimationFrame(raf.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOut(text);
      return;
    }
    const queue = text.split('').map((ch, i) => ({
      ch,
      start: Math.floor((i * 0.9 + Math.random() * 8) / speed),
      end: Math.floor((i * 0.9 + 8 + Math.random() * 14) / speed),
    }));
    let frame = 0;
    const tick = () => {
      let done = 0;
      let s = '';
      for (const q of queue) {
        if (q.ch === ' ' || frame >= q.end) {
          s += q.ch;
          done++;
        } else if (frame >= q.start) {
          s += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        } else {
          s += ' ';
        }
      }
      setOut(s);
      frame++;
      if (done < queue.length) raf.current = requestAnimationFrame(tick);
    };
    tick();
  }, [text, speed]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  return { out, run, setOut };
}

/** Text that decodes from random glyphs when it enters the viewport (or when `play` flips true). */
export function ScrambleText({
  text,
  className,
  play,
  as: Tag = 'span',
}: {
  text: string;
  className?: string;
  play?: boolean;
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p';
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const { out, run, setOut } = useScramble(text);
  const started = useRef(false);

  useEffect(() => {
    setOut(text.replace(/[^ ]/g, ' '));
  }, [text, setOut]);

  useEffect(() => {
    const go = play === undefined ? inView : play && inView;
    if (go && !started.current) {
      started.current = true;
      run();
    }
  }, [inView, play, run]);

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={className} aria-label={text}>
      <span aria-hidden>{out}</span>
    </Tag>
  );
}

/** Inline text that re-scrambles on hover of its closest link/button. */
export function HoverScramble({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { out, run } = useScramble(text, 2.2);

  useEffect(() => {
    const host = ref.current?.closest('a, button');
    if (!host) return;
    const on = () => run();
    host.addEventListener('pointerenter', on);
    return () => host.removeEventListener('pointerenter', on);
  }, [run]);

  return (
    <span ref={ref} className="k-hs" aria-label={text}>
      <span aria-hidden>{out}</span>
    </span>
  );
}
