'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import Clock from '@/components/site/Clock';
import { SECTIONS, EASE_IO, EASE } from '@/components/site/store';
import { personalInfo } from '@/data/personal';

type NavigationProps = {
  /** kept for backwards compatibility with older pages */
  contentVisible?: boolean;
};

const KEYS: Record<string, string> = { w: 'work', a: 'about', e: 'experience', s: 'stack', c: 'contact' };

export function Roll({ children }: { children: string }) {
  return (
    <span className="k-roll" data-text={children}>
      <span>{children}</span>
    </span>
  );
}

export default function Navigation({}: NavigationProps) {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const href = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  useEffect(() => {
    if (!isHome) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ['hero', ...SECTIONS.map((s) => s.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [isHome]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y > 300 && y > last + 4) setHidden(true);
      else if (y < last - 4 || y <= 300) setHidden(false);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Quiet power-user detail: single-key navigation (w a e s c)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || t.closest('input, textarea, [contenteditable]')) return;
      const id = KEYS[e.key];
      if (!id) return;
      if (isHome) document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      else router.push(`/#${id}`);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isHome, router]);

  useEffect(() => {
    window.dispatchEvent(new Event(open ? 'k:lock' : 'k:unlock'));
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const current = SECTIONS.find((s) => s.id === active);

  return (
    <>
      <header className="k-nav" data-hidden={hidden && !open} data-scrolled={scrolled}>
        <Link href="/" className="k-nav__brand" aria-label="Khaled Bin Aziz — home">
          <span className="k-nav__mark" aria-hidden>
            K<i>b</i>A
          </span>
          <span className="k-nav__name">
            <Roll>Khaled Bin Aziz</Roll>
          </span>
        </Link>

        <div className="k-nav__meta" aria-hidden>
          <span className="k-dot" />
          <span>Chattogram, BD</span>
          <span className="k-nav__sep">/</span>
          <Clock />
        </div>

        <div className="k-nav__section" aria-hidden>
          <AnimatePresence mode="wait">
            {current && (
              <motion.span
                key={current.id}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                ({current.n}) {current.label}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <nav className="k-nav__links" aria-label="Primary">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={href(s.id)}
              className="k-nav__link"
              aria-current={active === s.id ? 'true' : undefined}
              title={`Press “${s.label[0].toLowerCase()}”`}
            >
              <Roll>{s.label}</Roll>
            </a>
          ))}
          <Link href="/resources" className="k-nav__link" aria-current={pathname?.startsWith('/resources') ? 'page' : undefined}>
            <Roll>Resources</Roll>
          </Link>
        </nav>

        <div className="k-nav__actions">
          <button
            type="button"
            className="k-nav__kbd"
            onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
            aria-label="Open command menu"
          >
            <kbd>⌘</kbd>
            <kbd>K</kbd>
          </button>
          <button
            type="button"
            className="k-nav__burger"
            aria-expanded={open}
            aria-controls="k-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="k-nav__burger-label">{open ? 'Close' : 'Menu'}</span>
            <span className="k-nav__burger-icon" data-open={open} aria-hidden>
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="k-menu"
            className="k-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: EASE_IO }}
          >
            <nav className="k-menu__links">
              {[...SECTIONS.map((s) => ({ ...s, to: href(s.id) })), { id: 'resources', label: 'Resources', n: '06', to: '/resources' }].map(
                (s, i) => (
                  <div key={s.id} className="k-menu__row">
                    <motion.a
                      href={s.to}
                      onClick={() => setOpen(false)}
                      initial={{ y: '110%' }}
                      animate={{ y: '0%' }}
                      exit={{ y: '110%' }}
                      transition={{ duration: 0.7, delay: 0.15 + i * 0.05, ease: EASE }}
                    >
                      <span className="k-menu__n">{s.n}</span>
                      {s.label}
                    </motion.a>
                  </div>
                )
              )}
            </nav>
            <motion.div
              className="k-menu__foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              exit={{ opacity: 0 }}
            >
              <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
              <span>
                <Clock /> · Chattogram
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
