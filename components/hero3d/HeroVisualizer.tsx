'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';

/* ─────────────────────────────────────────────
   Animated code lines for the terminal card
───────────────────────────────────────────── */
const CODE_LINES = [
  { tokens: [{ t: 'const ', c: 'kw' }, { t: 'stack', c: 'var' }, { t: ' = [', c: 'punct' }], delay: 0 },
  { tokens: [{ t: '  ', c: '' }, { t: '"Next.js"', c: 'str' }, { t: ',', c: 'punct' }], delay: 0.08 },
  { tokens: [{ t: '  ', c: '' }, { t: '"TypeScript"', c: 'str' }, { t: ',', c: 'punct' }], delay: 0.16 },
  { tokens: [{ t: '  ', c: '' }, { t: '"Node.js"', c: 'str' }], delay: 0.24 },
  { tokens: [{ t: '];', c: 'punct' }], delay: 0.32 },
  { tokens: [{ t: '', c: '' }], delay: 0.38 },
  { tokens: [{ t: 'export default ', c: 'kw' }, { t: 'Khaled', c: 'fn' }], delay: 0.42 },
  { tokens: [{ t: '// building at scale', c: 'comment' }], delay: 0.5 },
];

/* ─────────────────────────────────────────────
   Main export
───────────────────────────────────────────── */
export default function HeroVisualizer() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="hv-root">
      <style>{`
        /* ── Root container ── */
        .hv-root {
          position: relative;
          width: 100%;
          max-width: 480px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          user-select: none;
        }

        /* ── Aurora halo scene ── */
        .hv-scene {
          position: relative;
          width: 100%;
          max-width: 400px;
          height: 350px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        /* Outer blurred aurora blob */
        .hv-aurora-blob {
          position: absolute;
          inset: -20px;
          border-radius: 50%;
          background: conic-gradient(
            from 0deg,
            rgba(167, 139, 250, 0.28) 0deg,
            rgba(125, 211, 252, 0.22) 90deg,
            rgba(94, 234, 212, 0.18) 180deg,
            rgba(167, 139, 250, 0.28) 360deg
          );
          filter: blur(52px);
          animation: hv-aurora-spin 14s linear infinite;
        }

        @keyframes hv-aurora-spin {
          from { transform: rotate(0deg) scale(1); }
          50%  { transform: rotate(180deg) scale(1.06); }
          to   { transform: rotate(360deg) scale(1); }
        }

        /* Photo frame */
        .hv-photo-frame {
          position: relative;
          z-index: 4;
          width: 310px;
          height: 310px;
          border-radius: 50%;
          overflow: hidden;
          border: 2px solid rgba(255, 255, 255, 0.12);
          box-shadow:
            0 0 0 6px rgba(167, 139, 250, 0.06),
            0 0 0 12px rgba(125, 211, 252, 0.04),
            0 24px 60px -12px rgba(0, 0, 0, 0.8),
            inset 0 0 40px rgba(0, 0, 0, 0.4);
          background: var(--surface-solid);
        }

        @media (min-width: 640px) {
          .hv-scene {
            height: 390px;
          }
          .hv-photo-frame {
            width: 340px;
            height: 340px;
          }
        }

        @media (max-width: 380px) {
          .hv-scene {
            height: 300px;
          }
          .hv-photo-frame {
            width: 270px;
            height: 270px;
          }
        }

        .hv-photo-img {
          object-fit: cover;
          object-position: center top;
          filter: contrast(1.05) brightness(0.95);
          transition: transform 0.6s ease;
        }

        .hv-photo-frame:hover .hv-photo-img {
          transform: scale(1.04);
        }

        /* Shimmer overlay on photo */
        .hv-photo-shimmer {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            rgba(167, 139, 250, 0.08) 0%,
            transparent 50%,
            rgba(125, 211, 252, 0.06) 100%
          );
          border-radius: 50%;
          pointer-events: none;
        }

        /* ── Terminal card ── */
        .hv-terminal {
          width: 100%;
          max-width: 360px;
          background: rgba(10, 12, 18, 0.82);
          backdrop-filter: blur(24px) saturate(1.3);
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 20px 48px -12px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255,255,255,0.03) inset;
        }

        .hv-term-top {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
          background: rgba(255, 255, 255, 0.02);
        }

        .hv-term-dots {
          display: flex;
          gap: 6px;
        }

        .hv-term-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }

        .hv-term-title {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.1em;
          color: var(--ivory-dim);
          flex: 1;
          text-align: center;
          text-transform: uppercase;
        }

        .hv-term-body {
          padding: 14px 16px;
          font-family: var(--font-mono);
          font-size: 11.5px;
          line-height: 1.7;
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .hv-code-line {
          display: flex;
          gap: 0;
        }

        .hv-token-kw      { color: #c084fc; }
        .hv-token-var     { color: #7dd3fc; }
        .hv-token-str     { color: #86efac; }
        .hv-token-fn      { color: #fde68a; }
        .hv-token-comment { color: var(--ivory-dim); font-style: italic; }
        .hv-token-punct   { color: var(--ivory-muted); }
        .hv-token-        { color: var(--ivory-muted); }

        .hv-cursor {
          display: inline-block;
          width: 7px;
          height: 13px;
          background: var(--opal-cyan);
          border-radius: 1px;
          margin-left: 2px;
          vertical-align: middle;
          animation: hv-blink 1.1s step-end infinite;
        }

        @keyframes hv-blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }

        /* Metrics strip */
        .hv-term-metrics {
          display: flex;
          gap: 0;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .hv-metric {
          flex: 1;
          padding: 8px 12px;
          display: flex;
          flex-direction: column;
          gap: 2px;
          border-right: 1px solid rgba(255, 255, 255, 0.05);
        }

        .hv-metric:last-child {
          border-right: none;
        }

        .hv-metric-val {
          font-family: var(--font-display);
          font-size: 15px;
          font-weight: 600;
          color: var(--ivory);
          letter-spacing: -0.02em;
        }

        .hv-metric-lbl {
          font-family: var(--font-mono);
          font-size: 8.5px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--ivory-dim);
        }
      `}</style>

      {/* ── Aurora / Photo Scene ── */}
      <motion.div
        className="hv-scene"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Blurred aurora blob behind everything */}
        {!prefersReducedMotion && <div className="hv-aurora-blob" />}

        {/* Profile photo */}
        <div className="hv-photo-frame">
          <Image
            src="/khaled_bin_aziz.png"
            alt="Khaled Bin Aziz — Full-Stack Engineer"
            fill
            className="hv-photo-img"
            priority
            sizes="(max-width: 380px) 270px, (max-width: 640px) 310px, 340px"
          />
          <div className="hv-photo-shimmer" />
        </div>
      </motion.div>

      {/* ── Terminal Code Card ── */}
      <motion.div
        className="hv-terminal"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Window chrome */}
        <div className="hv-term-top">
          <div className="hv-term-dots">
            <div className="hv-term-dot" style={{ background: '#ff5f57' }} />
            <div className="hv-term-dot" style={{ background: '#febc2e' }} />
            <div className="hv-term-dot" style={{ background: '#28c840' }} />
          </div>
          <span className="hv-term-title">khaled.config.ts</span>
        </div>

        {/* Code body */}
        <div className="hv-term-body">
          {CODE_LINES.map((line, li) => (
            <motion.div
              key={li}
              className="hv-code-line"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: 0.5 + line.delay }}
            >
              {line.tokens.map((tok, ti) => (
                <span key={ti} className={`hv-token-${tok.c}`}>
                  {tok.t}
                </span>
              ))}
              {li === CODE_LINES.length - 1 && (
                <span className="hv-cursor" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Metrics strip */}
        <div className="hv-term-metrics">
          {[
            { val: '2+', lbl: 'Yrs Exp' },
            { val: '5K+', lbl: 'Users' },
            { val: '70%', lbl: 'Perf ↑' },
            { val: '50K', lbl: 'Req/Day' },
          ].map((m) => (
            <div key={m.lbl} className="hv-metric">
              <span className="hv-metric-val">{m.val}</span>
              <span className="hv-metric-lbl">{m.lbl}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
