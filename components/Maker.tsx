import Image from 'next/image';
import Link from 'next/link';
import { personalInfo } from '@/data/personal';

/** Only things a visitor can check. Add testimonials when real buyers send them, never before. */
const WORK = [
  ['Inertia AI', 'https://inertiaai.vercel.app/', 'An open-source AI software engineer I founded.', 'Ein Open-Source-KI-Softwareentwickler, den ich gegründet habe.'],
  ['CrimesBD', 'https://crimesbd.com/bn', 'A public safety and crime-data platform for Bangladesh.', 'Eine Plattform für öffentliche Sicherheit in Bangladesch.'],
  ['Open Stack JS', 'https://opentackjs.vercel.app/', 'A free, visual way to learn full-stack web development.', 'Full-Stack-Webentwicklung visuell lernen, kostenlos.'],
  ['TakaSphere', 'https://www.takasphere.com/', 'A game-like platform for learning about money.', 'Eine spielerische Lernplattform rund ums Geld.'],
] as const;

export default function Maker({ de }: { de?: boolean }) {
  const t = (en: string, german: string) => (de ? german : en);
  return (
    <section id="maker" className="h-wrap h-section">
      <div className="h-maker">
        <div className="h-maker__photo">
          <Image src="/khaled_bin_aziz.png" alt="Khaled Bin Aziz" width={1208} height={1302} sizes="(max-width: 900px) 70vw, 380px" />
        </div>
        <div>
          <p className="h-kicker">{t('Who makes these apps', 'Wer die Apps macht')}</p>
          <h2 className="h-title">Khaled Bin Aziz</h2>
          <p className="h-lede">
            {t(
              'I am a software engineer in Chattogram, Bangladesh, at Pixentix since 2023, where I build online shops, booking and retail systems. I make these apps myself, so when you write, you reach the person who can fix it.',
              'Ich bin Softwareentwickler in Chattogram, Bangladesch, seit 2023 bei Pixentix, wo ich Shops, Buchungs- und Kassensysteme baue. Die Apps mache ich selbst: Wenn du schreibst, erreichst du die Person, die den Fehler beheben kann.',
            )}
          </p>
          <ul className="h-creds">
            <li>{t('BSc in Computer Science, now studying for an MSc', 'BSc in Informatik, aktuell im Masterstudium')}</li>
            <li>{t('I teach Cambridge O Level Computer Science', 'Ich unterrichte Informatik (Cambridge O Level)')}</li>
          </ul>
          <div className="h-ctas">
            <a href={`mailto:${personalInfo.email}`} className="h-btn h-btn--solid">{t('Email me', 'Schreib mir')}</a>
            <a href={personalInfo.github} className="h-btn" target="_blank" rel="noreferrer">GitHub</a>
            <a href={personalInfo.linkedin} className="h-btn" target="_blank" rel="noreferrer">LinkedIn</a>
            <Link href="/about" className="h-app__more">{t('More about me →', 'Mehr über mich →')}</Link>
          </div>
        </div>
      </div>
      <h3 className="h-work__title">{t('Other things I have built', 'Was ich sonst gebaut habe')}</h3>
      <div className="h-more">
        {WORK.map(([name, url, en, german]) => (
          <a key={name} href={url} target="_blank" rel="noreferrer">
            <b>{name} ↗</b>
            <span>{t(en, german)}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
