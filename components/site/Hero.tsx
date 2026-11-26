'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AsciiPortrait from './AsciiPortrait';
import { useLoaded, EASE } from './store';

const NAME = ['Khaled', 'Bin', 'Aziz'];

function Letters({ word, delay, play }: { word: string; delay: number; play: boolean }) {
  return (
    <span className="k-hero__word" aria-hidden>
      {word.split('').map((c, i) => (
        <span className="k-mask" key={i}>
          <motion.span
            initial={{ y: '105%' }}
            animate={play ? { y: '0%' } : undefined}
            transition={{ duration: 1.1, delay: delay + i * 0.035, ease: EASE }}
          >
            {c}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function Badge() {
  return (
    <a href="#contact" className="k-badge" data-cursor="Say hi" aria-label="Open to new projects — get in touch">
      <svg viewBox="0 0 120 120" aria-hidden>
        <defs>
          <path id="k-badge-circle" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
        </defs>
        <text>
          <textPath href="#k-badge-circle" textLength="293" lengthAdjust="spacing">
            Open to new projects • Let’s talk •
          </textPath>
        </text>
      </svg>
      <span className="k-badge__core" aria-hidden>
        ↘
      </span>
    </a>
  );
}

export default function Hero() {
  const play = useLoaded();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', '-35%']);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const fadeUp = (d: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: play ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, delay: d, ease: EASE },
  });

  return (
    <section id="hero" ref={ref} className="k-hero" aria-label="Introduction">
      <h1 className="sr-only">Khaled Bin Aziz — Software Engineer & Educator</h1>

      <div className="k-hero__glow" aria-hidden />

      <motion.div className="k-hero__portrait" style={{ y: portraitY }} data-cursor-hide>
        <motion.div
          className="k-hero__portrait-inner"
          initial={{ opacity: 0 }}
          animate={play ? { opacity: 1 } : undefined}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <AsciiPortrait src="/khaled_bin_aziz.png" play={play} crop={1.32} />
        </motion.div>
        <motion.span className="k-hero__hint" {...fadeUp(1.6)}>
          <span className="k-hero__hint-dot" />
          <span className="k-only-fine">Hover to reveal</span>
          <span className="k-only-touch">Touch to reveal</span>
        </motion.span>
      </motion.div>

      <motion.div className="k-hero__content" style={{ opacity: fade }}>
        <div className="k-hero__left">
          <motion.p className="k-label" {...fadeUp(0.5)}>
            (Portfolio ’26)
          </motion.p>
          <motion.p className="k-hero__lede" {...fadeUp(0.6)}>
            Software engineer &amp; educator building <em>considered</em>, high-performing products for
            the web — from AI agents to civic platforms.
          </motion.p>
          <motion.div className="k-hero__ctas" {...fadeUp(0.7)}>
            <a href="#work" className="k-btn k-btn--solid">
              <span>See selected work</span>
              <span className="k-btn__arrow" aria-hidden>
                ↓
              </span>
            </a>
            <a href="#contact" className="k-btn">
              <span>Get in touch</span>
            </a>
          </motion.div>
        </div>

        <motion.dl className="k-hero__meta" {...fadeUp(0.75)}>
          <div>
            <dt>Currently</dt>
            <dd>
              Founder, <a href="#work" className="k-underline k-hero__inertia">Inertia AI</a>
              <br />
              Software Engineer, Pixentix
              <br />
              MSc CSE, East Delta University
            </dd>
          </div>
          <div>
            <dt>Focus</dt>
            <dd>
              Full-stack product engineering
              <br />
              AI tooling · Data platforms
            </dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd className="k-hero__status">
              <span className="k-dot" /> Open to new projects
            </dd>
          </div>
        </motion.dl>
      </motion.div>

      <motion.div className="k-hero__badge-wrap" {...fadeUp(1)}>
        <Badge />
      </motion.div>

      <motion.div className="k-hero__name" style={{ y: nameY }} aria-hidden>
        <Letters word={NAME[0]} delay={0.15} play={play} />
        <Letters word={NAME[1]} delay={0.3} play={play} />
        <Letters word={NAME[2]} delay={0.4} play={play} />
      </motion.div>

      <motion.div className="k-hero__foot" {...fadeUp(0.9)} aria-hidden>
        <span>Scroll</span>
        <span className="k-hero__line" />
        <span>©2026</span>
      </motion.div>
    </section>
  );
}
