'use client';

import { useEffect, useRef } from 'react';

const RAMP = ' .·:-=+*%#';

/** A slow, animated ASCII interference field. Pointer creates a ripple. */
export default function AsciiField({ className }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = wrap.current!;
    const c = cvs.current!;
    const ctx = c.getContext('2d')!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const family = getComputedStyle(el).fontFamily;
    let W = 0,
      H = 0,
      cols = 0,
      rows = 0,
      cw = 0,
      ch = 0,
      dpr = 1,
      raf = 0,
      last = 0,
      visible = false;
    const m = { x: -1e4, y: -1e4 };

    const size = () => {
      const r = el.getBoundingClientRect();
      W = r.width;
      H = r.height;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = W * dpr;
      c.height = H * dpr;
      c.style.width = `${W}px`;
      c.style.height = `${H}px`;
      cw = W < 600 ? 9 : 11;
      ch = cw * 1.7;
      cols = Math.ceil(W / cw);
      rows = Math.ceil(H / ch);
    };

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible || now - last < 50) return;
      last = now;
      const t = reduce ? 0 : now / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.font = `${cw * 1.45}px ${family}`;
      ctx.textBaseline = 'top';
      for (let y = 0; y < rows; y++) {
        const fadeY = y / rows; // denser toward the bottom
        for (let x = 0; x < cols; x++) {
          const px = x * cw,
            py = y * ch;
          let v =
            Math.sin(x * 0.09 + t * 0.7) * 0.5 +
            Math.sin(y * 0.22 - t * 0.9 + x * 0.03) * 0.5 +
            Math.sin((x + y) * 0.05 + t * 0.4) * 0.4;
          const d = Math.hypot(px - m.x, py - m.y);
          if (d < 160) v += Math.sin(d * 0.08 - t * 6) * (1 - d / 160) * 1.2;
          v = ((v + 1.4) / 2.8) * (0.3 + fadeY * 0.85);
          const i = Math.max(0, Math.min(RAMP.length - 1, Math.floor(v * RAMP.length)));
          if (i === 0) continue;
          const hot = d < 160 && i > 5;
          ctx.fillStyle = hot ? `rgba(255,91,36,${0.35 + v * 0.5})` : `rgba(237,234,227,${0.05 + v * 0.27})`;
          ctx.fillText(RAMP[i], px, py);
        }
      }
    };

    size();
    const ro = new ResizeObserver(size);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      m.x = e.clientX - r.left;
      m.y = e.clientY - r.top;
    };
    const leave = () => {
      m.x = m.y = -1e4;
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div ref={wrap} className={`k-field ${className ?? ''}`} aria-hidden>
      <canvas ref={cvs} />
    </div>
  );
}
