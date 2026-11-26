'use client';

import { KeyboardEvent, ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { personalInfo } from '@/data/personal';
import { projects } from '@/data/projects';
import { MaskLines, FadeUp, SectionRule } from './Reveal';
import Clock from './Clock';

const whatsapp = `https://wa.me/${personalInfo.phone.replace(/\D/g, '')}`;
const COMMANDS = ['help', 'whoami', 'projects', 'stack', 'email', 'socials', 'date', 'clear', 'sudo hire-me'];

type Line = { kind: 'in' | 'out' | 'err'; body: ReactNode };

function run(raw: string): Line[] | 'clear' {
  const cmd = raw.trim().toLowerCase();
  const a = (href: string, label: string) => (
    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="k-term__a">
      {label}
    </a>
  );
  switch (cmd) {
    case '':
      return [];
    case 'help':
      return [
        { kind: 'out', body: 'available commands:' },
        ...COMMANDS.map((c) => ({ kind: 'out' as const, body: <span className="k-term__cmd">  {c}</span> })),
      ];
    case 'whoami':
      return [{ kind: 'out', body: 'khaled bin aziz — software engineer & educator, chattogram, bd.' }];
    case 'ls':
    case 'projects':
      return projects.map((p) => ({
        kind: 'out' as const,
        body: (
          <>
            {'  '}
            {p.live ? a(p.live, (p.name ?? p.title).toLowerCase()) : (p.name ?? p.title).toLowerCase()}
            <span className="k-term__dim"> — {p.category?.toLowerCase()}</span>
          </>
        ),
      }));
    case 'stack':
      return [{ kind: 'out', body: 'typescript · next.js · react · node.js · python · postgres · mongodb · docker · aws' }];
    case 'email':
    case 'mail':
      navigator.clipboard?.writeText(personalInfo.email).catch(() => {});
      return [
        { kind: 'out', body: <>{a(`mailto:${personalInfo.email}`, personalInfo.email)}</> },
        { kind: 'out', body: <span className="k-term__ok">✓ copied to clipboard</span> },
      ];
    case 'socials':
      return [
        { kind: 'out', body: <>github    {a(personalInfo.github, personalInfo.github.replace('https://', ''))}</> },
        { kind: 'out', body: <>linkedin  {a(personalInfo.linkedin, 'linkedin.com/in/khaledbinaziz')}</> },
        { kind: 'out', body: <>whatsapp  {a(whatsapp, personalInfo.phone)}</> },
      ];
    case 'date':
      return [{ kind: 'out', body: new Date().toLocaleString('en-GB', { timeZone: 'Asia/Dhaka' }) + ' (GMT+6)' }];
    case 'clear':
      return 'clear';
    case 'sudo hire-me':
    case 'sudo hire khaled':
    case 'hire':
      setTimeout(() => (window.location.href = `mailto:${personalInfo.email}?subject=Let%27s%20work%20together`), 900);
      return [
        { kind: 'out', body: '[sudo] password for recruiter: ********' },
        { kind: 'out', body: <span className="k-term__ok">✓ permission granted. opening mail client…</span> },
      ];
    case 'sudo rm -rf /':
      return [{ kind: 'err', body: 'nice try. this portfolio is load-bearing.' }];
    default:
      return [{ kind: 'err', body: `command not found: ${cmd.split(' ')[0]} — try “help”` }];
  }
}

function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { kind: 'out', body: 'kba-shell 2.6 — type “help” to list commands.' },
  ]);
  const [value, setValue] = useState('');
  const [hist, setHist] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [lines]);

  const submit = (v: string) => {
    const res = run(v);
    if (res === 'clear') return setLines([]);
    setLines((l) => [...l, { kind: 'in', body: v }, ...res]);
    if (v.trim()) setHist((h) => [v, ...h].slice(0, 30));
    setHi(-1);
    setValue('');
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') submit(value);
    else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const n = Math.min(hist.length - 1, hi + 1);
      if (hist[n] !== undefined) {
        setHi(n);
        setValue(hist[n]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const n = hi - 1;
      setHi(Math.max(-1, n));
      setValue(n >= 0 ? hist[n] : '');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const m = COMMANDS.find((c) => c.startsWith(value.toLowerCase()));
      if (m && value) setValue(m);
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div className="k-win k-term" onClick={() => input.current?.focus()}>
      <div className="k-win__bar">
        <span className="k-win__dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className="k-win__title">Prefer the command line?</span>
        <span className="k-win__meta">kba-shell</span>
      </div>
      <div className="k-term__body" ref={body} data-lenis-prevent aria-live="polite">
        {lines.map((l, i) => (
          <div key={i} className={`k-term__line k-term__line--${l.kind}`}>
            {l.kind === 'in' && <span className="k-term__ps">guest@kba:~$ </span>}
            {l.body}
          </div>
        ))}
        <label className="k-term__input">
          <span className="k-term__ps">guest@kba:~$</span>
          <input
            ref={input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKey}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            placeholder="type “help”…"
            aria-label="Terminal input. Type help for commands."
          />
        </label>
      </div>
      <div className="k-term__chips">
        {['help', 'projects', 'email', 'sudo hire-me'].map((c) => (
          <button key={c} type="button" onClick={(e) => (e.stopPropagation(), submit(c))}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}

function Magnetic({ children, className, href, cursor }: { children: ReactNode; className: string; href: string; cursor?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 14, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 180, damping: 14, mass: 0.4 });
  return (
    <motion.a
      ref={ref}
      href={href}
      className={className}
      data-cursor={cursor}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.35);
        y.set((e.clientY - r.top - r.height / 2) * 0.35);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.a>
  );
}

const LINKS = [
  { label: 'LinkedIn', href: personalInfo.linkedin },
  { label: 'GitHub', href: personalInfo.github },
  { label: 'WhatsApp', href: whatsapp },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  return (
    <section id="contact" className="k-section k-contact">
      <SectionRule n="05" label="Contact" />

      <div className="k-contact__top">
        <MaskLines
          className="k-contact__title"
          lines={[
            <>Have an idea</>,
            <>
              worth <em>building?</em>
            </>,
          ]}
        />
        <FadeUp delay={0.2} className="k-contact__cta">
          <Magnetic href={`mailto:${personalInfo.email}?subject=Hello%20Khaled`} className="k-orb" cursor="Write">
            <span>Let&apos;s talk</span>
            <span aria-hidden>↗</span>
          </Magnetic>
        </FadeUp>
      </div>

      <FadeUp className="k-contact__mail">
        <a href={`mailto:${personalInfo.email}`} className="k-contact__email">
          {personalInfo.email}
        </a>
        <button type="button" className="k-chip-link" onClick={copy} aria-live="polite">
          {copied ? 'Copied ✓' : 'Copy email'}
        </button>
      </FadeUp>

      <div className="k-contact__grid">
        <div className="k-contact__cols">
          <FadeUp className="k-contact__col">
            <span className="k-label">Elsewhere</span>
            <ul>
              {LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer" className="k-underline">
                    {l.label} <span aria-hidden>↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </FadeUp>
          <FadeUp className="k-contact__col" delay={0.06}>
            <span className="k-label">Good fit for</span>
            <ul className="k-muted-list">
              <li>Product &amp; platform builds</li>
              <li>Dashboards, ERPs &amp; internal tools</li>
              <li>AI features &amp; agent tooling</li>
              <li>Mentoring &amp; CS tutoring</li>
            </ul>
          </FadeUp>
          <FadeUp className="k-contact__col" delay={0.12}>
            <span className="k-label">Local time</span>
            <p className="k-contact__time">
              <Clock />
            </p>
            <p className="k-muted">Chattogram, Bangladesh. Typically replies within 24 hours.</p>
          </FadeUp>
        </div>
        <FadeUp delay={0.15}>
          <Terminal />
        </FadeUp>
      </div>
    </section>
  );
}
