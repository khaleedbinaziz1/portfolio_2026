'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Site cursor: a small difference-blended dot that lags with inertia.
 * - Grows into a ring over links & buttons.
 * - Becomes a labelled accent disc over elements with [data-cursor="Label"].
 * - Steps aside over [data-cursor-hide] (e.g. the hero portrait, which has its own lens).
 */
export default function RetroCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [mode, setMode] = useState<'idle' | 'link' | 'label' | 'hide'>('idle');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.documentElement.classList.add('has-k-cursor');

    let tx = -100,
      ty = -100,
      x = -100,
      y = -100,
      raf = 0;

    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      setVisible(true);
      const t = e.target as HTMLElement | null;
      const labelled = t?.closest<HTMLElement>('[data-cursor]');
      if (labelled) {
        setMode('label');
        setLabel(labelled.dataset.cursor || null);
        return;
      }
      setLabel(null);
      if (t?.closest('a, button, input, textarea, select, label, [role="button"]')) return setMode('link');
      if (t?.closest('[data-cursor-hide]')) return setMode('hide');
      setMode('idle');
    };
    const leave = () => setVisible(false);
    const loop = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('has-k-cursor');
    };
  }, []);

  return (
    <div ref={dotRef} className="k-cursor" data-mode={mode} data-visible={visible} aria-hidden>
      <div className="k-cursor__disc">
        <span className="k-cursor__label">{label}</span>
      </div>
    </div>
  );
}
