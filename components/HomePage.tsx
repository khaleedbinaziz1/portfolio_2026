import Image from 'next/image';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import AppMock from '@/components/AppMock';
import HaulMock from '@/components/HaulMock';
import { Progress, Tilt } from '@/components/motion';
import { FadeUp, ScrollText } from '@/components/site/Reveal';
import { apps } from '@/data/apps';
import { personalInfo } from '@/data/personal';

const notify = (name: string) =>
  `mailto:${personalInfo.email}?subject=${encodeURIComponent(`Email me about ${name}`)}`;

const FAQ = [
  ['What does it cost?', 'The apps are free while they are in beta. A one-time purchase, not a subscription, is planned for later.'],
  ['macOS says it can’t check the app. What do I do?', 'The apps are not yet notarized by Apple. Open the app once, then go to System Settings, Privacy & Security, and click Open Anyway. The steps are also inside each download.'],
  ['What happens to my data?', 'The apps need no account and send your files, calendar and clipboard nowhere. Shelf saves clipboard history on your Mac, not yet encrypted.'],
  ['Which Macs are supported?', 'macOS 14 or later, on Apple silicon and Intel.'],
];

const built = apps.filter((a) => a.status === 'built');
const next = apps.filter((a) => a.status === 'next');

function AppIcon({ id, name, size }: { id: string; name: string; size: number }) {
  return ['haul', 'knock', 'shelf'].includes(id) ? (
    <Image src={`/apps/${id}.png`} alt="" width={size} height={size} />
  ) : (
    <span className={`h-icon h-icon--${id}`} style={{ width: size, height: size }} aria-hidden>
      {name[0]}
    </span>
  );
}

export default function HomePage() {
  return (
    <div className="v2">
      <Progress />
      <Navigation />
      <MotionConfig reducedMotion="user">
        <main>
          <section className="h-wrap h-hero">
            <p className="h-kicker h-in">Mac apps by Khaled Bin Aziz</p>
            <h1 className="h-in">
              Mac apps that fix <span>everyday annoyances.</span>
            </h1>
            <p className="h-lede h-in">
              Free up disk space. Stop joining calls late. Find what you copied earlier. No account and no tracking
              in the apps. Haul, Knock and Shelf are free to download while in beta.
            </p>
            <div className="h-ctas h-in">
              <a href="#apps" className="h-btn h-btn--solid">Download free ↓</a>
            </div>
            <ul className="h-dock h-in">
              {apps.filter((a) => a.status !== 'hidden').map((a) => (
                <li key={a.id}>
                  <a href={`#${a.id}`}>
                    <AppIcon id={a.id} name={a.name} size={64} />
                    <span>{a.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <div id="apps" className="h-wrap h-features">
            {built.map((a) => (
              <section key={a.id} id={a.id} className={`h-feature h-feature--${a.id}`}>
                <FadeUp className="h-feature__text" y={40}>
                  <div className="h-feature__name">
                    <AppIcon id={a.id} name={a.name} size={56} />
                    <div>
                      <h2>{a.name}</h2>
                      <p>{a.kind}</p>
                    </div>
                  </div>
                  <h3>{a.title}</h3>
                  <p className="h-lede">{a.text}</p>
                  <ul className="h-points">
                    {a.points.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <div className="h-ctas">
                    <a href={`/downloads/${a.name}.zip`} download className="h-btn h-btn--light">Download {a.name}</a>
                    <Link href={`/apps/${a.id}`} className="h-tag">How {a.name} works →</Link>
                  </div>
                </FadeUp>
                <Tilt className="h-feature__visual">
                  {a.id === 'haul' ? (
                    <HaulMock />
                  ) : a.id === 'shelf' ? (
                    <Image
                      className="h-feature__shot"
                      src="/apps/shelf-screen.png"
                      alt="Shelf’s row of clipboard cards with search and filters"
                      width={2080}
                      height={660}
                    />
                  ) : (
                    <Image
                      className="h-feature__shot"
                      src="/apps/knock-alert.png"
                      alt="Knock’s full-screen alert with Join call, Snooze and Dismiss buttons"
                      width={1200}
                      height={750}
                    />
                  )}
                </Tilt>
              </section>
            ))}
          </div>

          {next.length > 0 && <section className="h-wrap h-next">
            <h2>Next on the bench</h2>
            <p className="h-lede">Planned, not built yet. Tell me which one you want first.</p>
            <div className="h-next__grid">
              {next.map((a) => (
                <FadeUp key={a.id} className={`h-next__card h-next__card--${a.id}`} y={40}>
                  <article id={a.id}>
                    <AppMock id={a.id} />
                    <h3>{a.name}: {a.title}</h3>
                    <p>{a.text}</p>
                    <a href={notify(a.name)}>I want this →</a>
                  </article>
                </FadeUp>
              ))}
            </div>
          </section>}

          <section className="h-wrap h-statement">
            <ScrollText text="macOS does a lot. These apps handle the small jobs it leaves to you, one job each." />
          </section>

          <section className="h-wrap h-block h-faq">
            <h2>Before you buy</h2>
            {FAQ.map(([q, answer]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </section>

          <section className="h-wrap">
            <FadeUp className="h-hire" y={60}>
              <h2>Hear about new versions</h2>
              <p>One email when there is something new. Nothing else.</p>
              <a href={notify('the apps')} className="h-btn h-btn--solid">Email me →</a>
            </FadeUp>
          </section>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
