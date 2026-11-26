'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useInView, useScroll, useTransform } from 'framer-motion';
import { FadeUp, MaskLines } from './Reveal';
import { EASE } from './store';

const LIVE = 'https://inertiaai.vercel.app/';

/* Build-log replays, modelled on Inertia's own quick-start example. */
const RUNS = [
  {
    prompt: 'Build a landing page for my coffee shop with a menu and opening hours',
    steps: [
      ['plan', 'read project → write page → add menu → check → preview'],
      ['skill', 'following “nextjs-app”'],
      ['write', 'src/app/page.tsx, src/components/Menu.tsx'],
      ['check', 'check_app → no problems'],
    ],
    done: 'running in the Live Preview · 2 files changed',
  },
  {
    prompt: 'A SaaS dashboard with Supabase sign-in and per-user data',
    steps: [
      ['plan', 'auth → protected route → dashboard → row-level security → check'],
      ['write', 'src/app/login/page.tsx, src/app/dashboard/page.tsx'],
      ['ask', 'apply database policy? → approved by you'],
      ['check', 'check_app → no problems'],
    ],
    done: 'running in the Live Preview · 5 files changed',
  },
  {
    prompt: 'A kanban board with drag-and-drop that survives a refresh',
    steps: [
      ['plan', 'board → columns → drag & drop → persist → check'],
      ['write', 'src/App.tsx, src/components/Column.tsx, src/lib/store.ts'],
      ['check', 'check_app → no problems'],
      ['ask', 'push to GitHub? → approved by you'],
    ],
    done: 'pushed to GitHub · 3 files changed',
  },
];

const SPIN = '⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏';

function BuildLog() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-15% 0px' });
  const [run, setRun] = useState(0);
  const [typed, setTyped] = useState(0);
  const [step, setStep] = useState(-1); // index of the step currently resolving
  const [spin, setSpin] = useState(0);
  const [done, setDone] = useState(false);

  // spinner frame
  useEffect(() => {
    const id = setInterval(() => setSpin((s) => (s + 1) % SPIN.length), 80);
    return () => clearInterval(id);
  }, []);

  // sequencer
  useEffect(() => {
    if (!inView) return;
    const r = RUNS[run];
    let t: ReturnType<typeof setTimeout>;
    if (typed < r.prompt.length) t = setTimeout(() => setTyped(typed + 1), 24);
    else if (step < r.steps.length) t = setTimeout(() => setStep(step + 1), step < 0 ? 350 : 650);
    else if (!done) t = setTimeout(() => setDone(true), 200);
    else
      t = setTimeout(() => {
        setRun((run + 1) % RUNS.length);
        setTyped(0);
        setStep(-1);
        setDone(false);
      }, 2800);
    return () => clearTimeout(t);
  }, [inView, run, typed, step, done]);

  const r = RUNS[run];

  return (
    <div ref={ref} className="k-blog" aria-label="Animated replay of Inertia building an app">
      <div className="k-blog__bar">
        <span className="k-blog__tabs" aria-hidden>
          <b>Build</b>
          <span>Chat</span>
          <span>Workspace</span>
        </span>
        <span className="k-blog__run">run #{String(run + 1).padStart(2, '0')}</span>
      </div>
      <div className="k-blog__body" aria-hidden>
        <p className="k-blog__prompt">
          <span className="k-blog__chev">›</span> {r.prompt.slice(0, typed)}
          {typed < r.prompt.length && <span className="k-caret" />}
        </p>
        {r.steps.map(([k, v], i) =>
          i <= step ? (
            <motion.p
              key={`${run}-${i}`}
              className="k-blog__line"
              data-kind={k}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <span className="k-blog__state">{i === step && !done && step < r.steps.length ? SPIN[spin] : '✓'}</span>
              <span className="k-blog__k">{k}</span>
              <span className="k-blog__v">{v}</span>
            </motion.p>
          ) : null
        )}
        <AnimatePresence>
          {done && (
            <motion.p
              key={`done-${run}`}
              className="k-blog__done"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              ✓ {r.done}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const FEATURES = [
  { t: 'Builds real apps', d: 'Next.js and Vite projects with real files, running in a live in-browser preview.' },
  { t: 'Shows every step', d: 'A live plan and a feed of every file it reads or writes. Stop it any time.' },
  { t: 'Asks before risky moves', d: 'Pushes, deletes, deploys and database changes wait for your approval.' },
  { t: 'Remembers your project', d: 'Chats, files and preferences carry over, so each request builds on the last.' },
  { t: 'Skills that grow', d: 'Follows tested SKILL.md playbooks — and writes new ones itself.' },
  { t: 'Your keys, your code', d: 'Free models by default or any provider’s key. Push to GitHub or export a ZIP.' },
];

const STACK = ['Next.js', 'TypeScript', 'Supabase', 'Vite', 'Tailwind', 'GitHub API', 'OpenRouter', 'Claude', 'GPT', 'DeepSeek', 'SKILL.md', 'Vercel'];

export default function InertiaSpotlight() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const shotY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);
  const logY = useTransform(scrollYProgress, [0, 1], ['18%', '-12%']);

  return (
    <motion.article
      ref={ref}
      className="k-spot"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1.1, ease: EASE }}
      aria-labelledby="k-spot-title"
    >
      <div className="k-spot__glow" aria-hidden />

      <header className="k-spot__top">
        <span className="k-spot__badge">
          <span className="k-spot__star" aria-hidden>
            ✦
          </span>
          Flagship project
        </span>
        <span className="k-label">Founder &amp; lead engineer · Open source · Apache-2.0</span>
      </header>

      <div className="k-spot__grid">
        <div className="k-spot__copy">
          <p className="k-spot__name">Inertia AI</p>
          <MaskLines
            as="h3"
            className="k-spot__title"
            lines={[
              <span key="a" id="k-spot-title">
                The AI engineer
              </span>,
              <>
                that <em>actually ships.</em>
              </>,
            ]}
          />
          <FadeUp delay={0.1}>
            <p className="k-spot__lede">
              I founded and lead Inertia — an open-source AI software engineer. Describe an app in plain
              words: it plans the work, writes the code, checks its own output, runs it in a live preview
              and pushes to GitHub when you&apos;re happy.
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <p className="k-spot__note">
              Built in the open with a team of contributors, it brings together ideas from the best open
              agents — a guarded runtime, a learning loop and prompt-to-app building — in one product anyone
              can use, with no lock-in.
            </p>
          </FadeUp>
          <FadeUp delay={0.2} className="k-spot__ctas">
            <a href={LIVE} target="_blank" rel="noreferrer" className="k-btn k-btn--light" data-cursor="Try it">
              <span>Try Inertia live</span>
              <span aria-hidden>↗</span>
            </a>
            <span className="k-spot__url">inertiaai.vercel.app</span>
          </FadeUp>
        </div>

        <div className="k-spot__visual">
          <motion.a
            href={LIVE}
            target="_blank"
            rel="noreferrer"
            className="k-spot__shot"
            style={{ y: shotY }}
            data-cursor="Visit"
            aria-label="Open Inertia AI"
          >
            <div className="k-spot__bar" aria-hidden>
              <i />
              <i />
              <i />
              <span>inertiaai.vercel.app</span>
            </div>
            <div className="k-spot__img">
              <Image
                src="/images/inertia.jpg"
                alt="Inertia AI — ASCII workspace with the prompt composer"
                fill
                sizes="(max-width: 1000px) 92vw, 50vw"
                style={{ objectFit: 'cover', objectPosition: 'top center' }}
              />
            </div>
          </motion.a>
          <motion.div className="k-spot__log" style={{ y: logY }}>
            <BuildLog />
          </motion.div>
        </div>
      </div>

      <ul className="k-spot__features">
        {FEATURES.map((f, i) => (
          <FadeUp key={f.t} delay={i * 0.05}>
            <li>
              <span className="k-spot__fn">0{i + 1}</span>
              <h4>{f.t}</h4>
              <p>{f.d}</p>
            </li>
          </FadeUp>
        ))}
      </ul>

      <div className="k-spot__stack">
        <span className="k-label">Built with &amp; works with</span>
        <ul>
          {STACK.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
