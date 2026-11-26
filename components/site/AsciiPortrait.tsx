'use client';

import { useEffect, useRef, useState } from 'react';

const RAMP = ' .,:-=+*cox%#&@';
const NOISE = '01<>/\\|=+*#%@$&?!;:';
const EDGE = { h: '_', v: '|', d1: '/', d2: '\\' };

type Cell = { x: number; y: number; gx: number; gy: number; ch: string; b: number; edge: boolean; delay: number; th: number };

const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * Renders a cut-out photo as live ASCII on a canvas.
 * - Luminance → character ramp (gamma-spread so facial features separate), silhouette → directional glyphs.
 * - Boots in with a top-down decode sweep.
 * - Idle: a slow, looping scan that reveals the real photo, holds, then dissolves back to ASCII.
 * - Pointer: an "x-ray" lens that reveals the photo under the cursor (pauses the idle loop).
 */
export default function AsciiPortrait({
  src,
  play = true,
  className,
  crop = 1.3,
}: {
  src: string;
  play?: boolean;
  className?: string;
  /** image height relative to the canvas height (>1 crops the torso off the bottom) */
  crop?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const playRef = useRef(play);
  const [ready, setReady] = useState(false);
  playRef.current = play;

  useEffect(() => {
    const wrap = wrapRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const img = new Image();
    img.src = src;

    let cells: Cell[] = [];
    let W = 0,
      H = 0,
      cw = 0,
      ch = 0,
      rows = 0,
      fontSize = 10,
      dpr = 1;
    let fit = { x: 0, y: 0, w: 0, h: 0 };
    let raf = 0;
    let visible = true;
    let bootStart = -1;
    let last = 0;
    const pointer = { x: -999, y: -999, tx: -999, ty: -999, r: 0, tr: 0, active: false };
    // idle reveal cycle
    const CYCLE = { hold: 3800, sweep: 2000, show: 2600 };
    let idleT0 = -1;
    let phaseKey = -1;
    let cols = 0;

    /**
     * Ripple from a random point. Called at each phase boundary (when the portrait is fully
     * ascii or fully photo), so every reveal — and every return to ascii — starts somewhere new.
     * Threshold = distance from the origin, with a gentle angular wobble so the wave front
     * feels organic rather than a perfect circle.
     */
    const reseed = () => {
      if (!cells.length) return;
      // origin somewhere on the face / upper chest
      const ox = cols * (0.36 + Math.random() * 0.28);
      const oy = rows * (0.14 + Math.random() * 0.38);
      const seed = Math.random() * Math.PI * 2;
      const lobes = 3 + ((Math.random() * 3) | 0);
      let maxD = 0;
      const d = new Float32Array(cells.length);
      for (let k = 0; k < cells.length; k++) {
        const c = cells[k];
        const dx = c.gx - ox;
        const dy = (c.gy - oy) * 1.72; // cells are taller than wide
        const ang = Math.atan2(dy, dx);
        const r = Math.hypot(dx, dy) * (1 + 0.07 * Math.sin(ang * lobes + seed)) + Math.random() * 1.2;
        d[k] = r;
        if (r > maxD) maxD = r;
      }
      for (let k = 0; k < cells.length; k++) cells[k].th = Math.min(0.999, d[k] / (maxD + 0.001));
    };
    let reveal = 0; // 0..1 sweep progress (0 = all ascii)
    let idleWeight = 1; // fades out while the pointer is active
    const family = getComputedStyle(wrap).fontFamily;

    const build = () => {
      const rect = wrap.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      if (!W || !H || !img.naturalWidth) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;

      cols = Math.round(Math.min(160, Math.max(64, W / 4.6)));
      cw = W / cols;
      ch = cw * 1.72;
      fontSize = ch * 0.92;
      rows = Math.floor(H / ch);

      const ar = img.naturalWidth / img.naturalHeight;
      const fh = H * crop;
      const fw = fh * ar;
      fit = { x: (W - fw) / 2, y: H * 0.02, w: fw, h: fh };

      const off = document.createElement('canvas');
      off.width = cols;
      off.height = rows;
      const o = off.getContext('2d', { willReadFrequently: true })!;
      o.drawImage(img, fit.x / cw, fit.y / ch, fit.w / cw, fit.h / ch);
      const data = o.getImageData(0, 0, cols, rows).data;

      const lum = new Float32Array(cols * rows);
      const alpha = new Float32Array(cols * rows);
      const vals: number[] = [];
      for (let i = 0; i < cols * rows; i++) {
        const l = (0.2126 * data[i * 4] + 0.7152 * data[i * 4 + 1] + 0.0722 * data[i * 4 + 2]) / 255;
        const a = data[i * 4 + 3] / 255;
        lum[i] = l;
        alpha[i] = a;
        if (a > 0.5) vals.push(l);
      }
      vals.sort((p, q) => p - q);
      const lo = vals[Math.floor(vals.length * 0.04)] ?? 0;
      const hi = vals[Math.floor(vals.length * 0.985)] ?? 1;
      const span = Math.max(0.05, hi - lo);
      const at = (x: number, y: number) =>
        y < 0 ? 0 : alpha[Math.min(rows - 1, y) * cols + Math.min(cols - 1, Math.max(0, x))];

      cells = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          if (alpha[i] < 0.35) continue;
          const n = Math.pow(Math.min(1, Math.max(0, (lum[i] - lo) / span)), 1.9);
          const gx = -at(x - 1, y - 1) - 2 * at(x - 1, y) - at(x - 1, y + 1) + at(x + 1, y - 1) + 2 * at(x + 1, y) + at(x + 1, y + 1);
          const gy = -at(x - 1, y - 1) - 2 * at(x, y - 1) - at(x + 1, y - 1) + at(x - 1, y + 1) + 2 * at(x, y + 1) + at(x + 1, y + 1);
          const mag = Math.hypot(gx, gy);
          let c = RAMP[Math.min(RAMP.length - 1, Math.max(1, Math.round(n * (RAMP.length - 1))))];
          if (n < 0.035) c = (x + 2 * y) % 3 ? ' ' : '.';
          let edge = false;
          if (mag > 1.4) {
            edge = true;
            const ang = ((Math.atan2(gy, gx) * 180) / Math.PI + 180) % 180;
            c = ang < 22.5 || ang >= 157.5 ? EDGE.v : ang < 67.5 ? EDGE.d2 : ang < 112.5 ? EDGE.h : EDGE.d1;
          }
          if (!edge && y > rows - 3) continue;
          const fade = y > rows * 0.72 ? Math.max(0, 1 - (y - rows * 0.72) / (rows * 0.28)) : 1;
          cells.push({
            x: x * cw,
            y: y * ch,
            gx: x,
            gy: y,
            ch: c,
            b: Math.max(n, edge ? 0.6 : 0) * fade,
            edge,
            delay: (y / rows) * 900 + Math.random() * 500,
            th: 0,
          });
        }
      }
      reseed();
      setReady(true);
    };

    const photoMask = (pred: (c: Cell) => boolean) => {
      ctx.beginPath();
      for (let k = 0; k < cells.length; k++) {
        const c = cells[k];
        if (pred(c)) ctx.rect(c.x - 0.5, c.y - 0.5, cw + 1, ch + 1);
      }
    };

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible || !cells.length) return;
      if (now - last < 33) return;
      last = now;
      if (playRef.current && bootStart < 0) bootStart = now;
      const t = bootStart < 0 ? -1 : reduce ? 1e9 : now - bootStart;

      // pointer easing
      pointer.x += (pointer.tx - pointer.x) * 0.22;
      pointer.y += (pointer.ty - pointer.y) * 0.22;
      pointer.r += (pointer.tr - pointer.r) * 0.16;

      // idle cycle (starts after the boot sweep finishes)
      idleWeight += ((pointer.active ? 0 : 1) - idleWeight) * 0.08;
      if (!reduce && t > 1800) {
        if (idleT0 < 0) idleT0 = now;
        const total = CYCLE.hold + CYCLE.sweep + CYCLE.show + CYCLE.sweep;
        const p = (now - idleT0) % total;
        const phase = Math.floor((now - idleT0) / total) * 2 + (p < CYCLE.hold + CYCLE.sweep ? 0 : 1);
        if (phase !== phaseKey) {
          phaseKey = phase;
          reseed();
        }
        let target: number;
        if (p < CYCLE.hold) target = 0;
        else if (p < CYCLE.hold + CYCLE.sweep) target = smooth((p - CYCLE.hold) / CYCLE.sweep);
        else if (p < CYCLE.hold + CYCLE.sweep + CYCLE.show) target = 1;
        else target = 1 - smooth((p - CYCLE.hold - CYCLE.sweep - CYCLE.show) / CYCLE.sweep);
        reveal = target * idleWeight;
      } else reveal = 0;
      // scale progress so the ragged edge fully clears both ends
      const rp = reveal * 1.16 - 0.08;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // 1) revealed photo (idle sweep)
      if (rp > -0.05) {
        ctx.save();
        photoMask((c) => c.th < rp);
        ctx.clip();
        ctx.drawImage(img, fit.x, fit.y, fit.w, fit.h);
        // soft bottom fade to match the ascii
        const g = ctx.createLinearGradient(0, H * 0.7, 0, H);
        g.addColorStop(0, 'rgba(11,11,10,0)');
        g.addColorStop(1, 'rgba(11,11,10,1)');
        ctx.fillStyle = g;
        ctx.fillRect(0, H * 0.7, W, H * 0.3);
        ctx.restore();
      }

      // 2) ascii glyphs
      ctx.font = `500 ${fontSize}px ${family}`;
      ctx.textBaseline = 'top';
      const R = pointer.r;
      const ring = R + 30;
      for (let k = 0; k < cells.length; k++) {
        const c = cells[k];
        const age = t - c.delay;
        if (age < 0) continue;
        const d0 = c.th - rp; // >0: still ascii, <0: revealed
        if (d0 < 0) continue;
        let glyph = c.ch;
        let alpha = 0.26 + Math.sqrt(c.b) * 0.74;
        let color = c.edge ? '237,234,227' : '205,201,191';
        if (age < 260) {
          glyph = NOISE[(Math.random() * NOISE.length) | 0];
          color = '255,91,36';
          alpha = 0.9;
        } else if (d0 < 0.05 && rp > 0) {
          // the sweep's leading edge glitches in the accent colour
          if (Math.random() < 0.6) glyph = NOISE[(Math.random() * NOISE.length) | 0];
          color = '255,91,36';
          alpha = 0.55 + (1 - d0 / 0.05) * 0.45;
        }
        if (R > 1) {
          const dx = c.x + cw / 2 - pointer.x;
          const dy = c.y + ch / 2 - pointer.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < R) continue;
          if (d < ring) {
            const f = 1 - (d - R) / (ring - R);
            if (Math.random() < f * 0.7) glyph = NOISE[(Math.random() * NOISE.length) | 0];
            color = '255,91,36';
            alpha = Math.max(alpha, 0.35 + f * 0.65);
          }
        } else if (Math.random() < 0.0012) {
          glyph = NOISE[(Math.random() * NOISE.length) | 0];
        }
        ctx.fillStyle = `rgba(${color},${alpha})`;
        ctx.fillText(glyph, c.x, c.y);
      }

      // 3) x-ray lens
      if (R > 1) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, R, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(img, fit.x, fit.y, fit.w, fit.h);
        ctx.fillStyle = 'rgba(11,11,10,0.18)';
        for (let y = pointer.y - R; y < pointer.y + R; y += 3) ctx.fillRect(pointer.x - R, y, R * 2, 1);
        ctx.restore();
        ctx.strokeStyle = 'rgba(255,91,36,0.9)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, R, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        for (const [ax, ay] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ]) {
          ctx.moveTo(pointer.x + ax * (R + 4), pointer.y + ay * (R + 4));
          ctx.lineTo(pointer.x + ax * (R + 11), pointer.y + ay * (R + 11));
        }
        ctx.stroke();
      }
    };

    const ro = new ResizeObserver(() => build());
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    img.onload = () => {
      build();
      ro.observe(wrap);
      io.observe(wrap);
      raf = requestAnimationFrame(draw);
    };

    const lensR = () => Math.max(48, Math.min(96, W * 0.15));
    const move = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      pointer.tx = e.clientX - r.left;
      pointer.ty = e.clientY - r.top;
      if (pointer.x < -500) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.tr = lensR();
      pointer.active = true;
    };
    const leave = () => {
      pointer.tr = 0;
      pointer.active = false;
    };
    const up = (e: PointerEvent) => e.pointerType !== 'mouse' && leave();
    wrap.addEventListener('pointermove', move);
    wrap.addEventListener('pointerdown', move);
    wrap.addEventListener('pointerleave', leave);
    wrap.addEventListener('pointerup', up);
    wrap.addEventListener('pointercancel', leave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', move);
      wrap.removeEventListener('pointerdown', move);
      wrap.removeEventListener('pointerleave', leave);
      wrap.removeEventListener('pointerup', up);
      wrap.removeEventListener('pointercancel', leave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, crop]);

  return (
    <div ref={wrapRef} className={`k-ascii ${className ?? ''}`} data-ready={ready}>
      <canvas ref={canvasRef} role="img" aria-label="Portrait of Khaled Bin Aziz rendered in ASCII characters" />
    </div>
  );
}
