'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: { offset: 0 },
      autoRaf: true,
    });

    const stop = () => lenis.stop();
    const start = () => lenis.start();
    window.addEventListener('k:lock', stop);
    window.addEventListener('k:unlock', start);

    return () => {
      window.removeEventListener('k:lock', stop);
      window.removeEventListener('k:unlock', start);
      lenis.destroy();
    };
  }, []);

  return null;
}
