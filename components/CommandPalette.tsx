'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { personalInfo } from '@/data/personal';
import { projects } from '@/data/projects';
import { SECTIONS, EASE } from '@/components/site/store';

type Cmd = { id: string; title: string; group: string; hint?: string; run: () => void };

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const isHome = usePathname() === '/';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-command-palette', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-command-palette', onOpen);
    };
  }, []);

  useEffect(() => {
    window.dispatchEvent(new Event(open ? 'k:lock' : 'k:unlock'));
    if (open) {
      setQ('');
      setSel(0);
      setTimeout(() => input.current?.focus(), 30);
    }
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    if (!isHome) return router.push(`/#${id}`);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const cmds: Cmd[] = useMemo(
    () => [
      ...SECTIONS.map((s) => ({ id: s.id, title: s.label, group: 'Go to', hint: s.n, run: () => go(s.id) })),
      { id: 'resources', title: 'O Level CS resources', group: 'Go to', hint: '06', run: () => router.push('/resources') },
      ...projects.map((p) => ({
        id: `p-${p.id}`,
        title: p.name ?? p.title,
        group: 'Projects',
        hint: p.caseStudy ? 'Case study' : 'Live ↗',
        run: () => {
          setOpen(false);
          if (p.caseStudy) router.push(p.caseStudy);
          else if (p.live) window.open(p.live, '_blank', 'noopener');
        },
      })),
      {
        id: 'copy',
        title: 'Copy email address',
        group: 'Actions',
        hint: personalInfo.email,
        run: () => {
          navigator.clipboard.writeText(personalInfo.email);
          setToast('Email copied');
          setTimeout(() => setToast(null), 1600);
          setOpen(false);
        },
      },
      { id: 'gh', title: 'GitHub', group: 'Actions', hint: '↗', run: () => window.open(personalInfo.github, '_blank', 'noopener') },
      { id: 'li', title: 'LinkedIn', group: 'Actions', hint: '↗', run: () => window.open(personalInfo.linkedin, '_blank', 'noopener') },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isHome]
  );

  const list = cmds.filter((c) => (c.title + c.group).toLowerCase().includes(q.toLowerCase()));

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSel((s) => Math.min(list.length - 1, s + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSel((s) => Math.max(0, s - 1));
    } else if (e.key === 'Enter') {
      list[sel]?.run();
    }
  };

  let lastGroup = '';

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="k-cmd"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="k-cmd__panel"
              role="dialog"
              aria-modal="true"
              aria-label="Command menu"
              initial={{ y: 16, scale: 0.98, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 8, scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="k-cmd__search">
                <span aria-hidden>⌕</span>
                <input
                  ref={input}
                  value={q}
                  onChange={(e) => {
                    setQ(e.target.value);
                    setSel(0);
                  }}
                  onKeyDown={onKeyDown}
                  placeholder="Jump to a section, project or action…"
                  aria-label="Search commands"
                />
                <kbd>esc</kbd>
              </div>
              <ul className="k-cmd__list" data-lenis-prevent role="listbox">
                {list.length === 0 && <li className="k-cmd__empty">No results for “{q}”</li>}
                {list.map((c, i) => {
                  const head = c.group !== lastGroup ? c.group : null;
                  lastGroup = c.group;
                  return (
                    <li key={c.id}>
                      {head && <div className="k-cmd__group">{head}</div>}
                      <button
                        type="button"
                        role="option"
                        aria-selected={i === sel}
                        className="k-cmd__item"
                        onMouseEnter={() => setSel(i)}
                        onClick={c.run}
                      >
                        <span>{c.title}</span>
                        <span className="k-cmd__hint">{c.hint}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="k-cmd__foot">
                <span>
                  <kbd>↑</kbd>
                  <kbd>↓</kbd> navigate
                </span>
                <span>
                  <kbd>↵</kbd> select
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div
            className="k-toast"
            role="status"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
