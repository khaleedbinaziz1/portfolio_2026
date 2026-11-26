'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { markLoaded, EASE_IO } from './store';

const WORDS = ['Engineer', 'Educator', 'Builder'];
const GLYPHS = '.:-=+*#%@';

export default function Preloader() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);
  const [word, setWord] = useState(0);

  useEffect(() => {
    const seen = sessionStorage.getItem('k_intro') === '1';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduce) {
      setShow(false);
      markLoaded();
      return;
    }
    window.dispatchEvent(new Event('k:lock'));
    document.documentElement.style.overflow = 'hidden';

    const duration = 1900;
    const start = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setCount(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      setWord(Math.min(WORDS.length - 1, Math.floor(t * WORDS.length)));
      if (t < 1) raf = requestAnimationFrame(loop);
      else
        setTimeout(() => {
          sessionStorage.setItem('k_intro', '1');
          setShow(false);
          document.documentElement.style.overflow = '';
          window.dispatchEvent(new Event('k:unlock'));
          setTimeout(markLoaded, 250);
        }, 220);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // a 32-cell ascii progress strip that "fills" with denser glyphs
  const cells = 32;
  const strip = Array.from({ length: cells }, (_, i) => {
    const f = count / 100 - i / cells;
    if (f <= 0) return '·';
    return GLYPHS[Math.min(GLYPHS.length - 1, Math.floor(f * cells * 1.6))];
  }).join('');

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="k-preloader"
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.9, ease: EASE_IO }}
          aria-hidden
        >
          <div className="k-preloader__top">
            <span>Khaled Bin Aziz</span>
            <span>Portfolio — ’26</span>
          </div>

          <div className="k-preloader__word">
            <AnimatePresence mode="wait">
              <motion.span
                key={WORDS[word]}
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.38, ease: EASE_IO }}
              >
                <em>{WORDS[word]}</em>
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="k-preloader__bottom">
            <span className="k-preloader__strip">{strip}</span>
            <span className="k-preloader__count">{String(count).padStart(3, '0')}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
