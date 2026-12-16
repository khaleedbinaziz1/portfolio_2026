import Link from 'next/link';
import { apps } from '@/data/apps';
import { personalInfo } from '@/data/personal';

export default function Footer({ de }: { de?: boolean }) {
  const t = (en: string, german: string) => (de ? german : en);
  const home = de ? '/de' : '/';
  return (
    <footer className="h-footer">
      <div className="h-wrap h-footer__grid">
        <div className="h-footer__brand">
          <b>Khaled Bin Aziz</b>
          <p>{t('Mac apps that do one job well. Made by an independent developer.', 'Mac-Apps, die eine Sache richtig gut machen. Von einem unabhängigen Entwickler.')}</p>
          <a href={`${home}#apps`} className="h-btn h-btn--light h-btn--sm">
            {t('Download free', 'Kostenlos laden')}
          </a>
        </div>
        <div>
          <h4>Apps</h4>
          <ul>
            {apps.filter((a) => a.status !== 'hidden' && (!de || a.status === 'built')).map((a) => (
              <li key={a.id}><Link href={!de && a.status === 'built' ? `/apps/${a.id}` : `${home}#${a.id}`}>{a.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>{t('More', 'Mehr')}</h4>
          <ul>
            <li><Link href="/about">{t('About', 'Über mich')}</Link></li>
            <li><Link href="/hire">{t('Hire me', 'Zusammenarbeiten')}</Link></li>
            <li><Link href="/resources">{t('Student resources', 'Lernmaterial')}</Link></li>
          </ul>
        </div>
        <div>
          <h4>{t('Contact', 'Kontakt')}</h4>
          <ul>
            <li><a href={`mailto:${personalInfo.email}`}>{t('Email', 'E-Mail')}</a></li>
            <li><a href={personalInfo.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href={personalInfo.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className="h-wrap h-footer__base">
        <span>© {new Date().getFullYear()} Khaled Bin Aziz · Chattogram, Bangladesh</span>
        <Link href="/privacy">{t('Privacy', 'Datenschutz')}</Link>
        <Link href={de ? '/' : '/de'} hrefLang={de ? 'en' : 'de'}>{de ? 'English' : 'Deutsch'}</Link>
      </div>
    </footer>
  );
}
