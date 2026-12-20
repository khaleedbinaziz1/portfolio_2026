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
            {t('Get the apps', 'Apps laden')}
          </a>
        </div>
        <div>
          <p className="h-footer__h">Apps</p>
          <ul>
            {apps.filter((a) => a.status !== 'hidden' && (!de || a.status === 'built')).map((a) => (
              <li key={a.id}><Link href={!de && a.status === 'built' ? `/apps/${a.id}` : `${home}#${a.id}`}>{a.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="h-footer__h">{t('More', 'Mehr')}</p>
          <ul>
            <li><Link href="/about">{t('About', 'Über mich')}</Link></li>
            <li><Link href="/pricing">{t('Pricing', 'Preise')}</Link></li>
            <li><Link href="/guides">{t('Guides', 'Anleitungen')}</Link></li>
          </ul>
        </div>
        <div>
          <p className="h-footer__h">{t('Contact', 'Kontakt')}</p>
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
