'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { personalInfo } from '@/data/personal';
import { SECTIONS } from '@/components/site/store';
import AsciiField from '@/components/site/AsciiField';
import Clock from '@/components/site/Clock';

export default function Footer() {
  const isHome = usePathname() === '/';
  const year = new Date().getFullYear();

  return (
    <footer className="k-footer">
      <AsciiField />

      <div className="k-footer__inner">
        <div className="k-footer__top">
          <nav className="k-footer__nav" aria-label="Footer">
            {SECTIONS.map((s) => (
              <a key={s.id} href={isHome ? `#${s.id}` : `/#${s.id}`} className="k-underline">
                {s.label}
              </a>
            ))}
            <Link href="/resources" className="k-underline">
              Resources
            </Link>
          </nav>
          <nav className="k-footer__nav" aria-label="Social">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="k-underline">
              GitHub
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="k-underline">
              LinkedIn
            </a>
            <a href={`mailto:${personalInfo.email}`} className="k-underline">
              Email
            </a>
          </nav>
          <button type="button" className="k-footer__top-btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to top <span aria-hidden>↑</span>
          </button>
        </div>

        <div className="k-footer__word" aria-hidden>
          <span>Khaled</span>
          <em>Bin Aziz</em>
        </div>

        <div className="k-footer__bottom">
          <span>© {year} Khaled Bin Aziz</span>
          <span>
            Chattogram, BD · <Clock />
          </span>
          <span>Designed &amp; engineered by hand</span>
        </div>
      </div>
    </footer>
  );
}
