import Image from 'next/image';
import { MotionConfig } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import AppMock from '@/components/AppMock';
import AppGrid from '@/components/AppGrid';
import { Progress } from '@/components/motion';
import { FadeUp, ScrollText } from '@/components/site/Reveal';
import { apps } from '@/data/apps';
import { personalInfo } from '@/data/personal';

const notify = (name: string) =>
  `mailto:${personalInfo.email}?subject=${encodeURIComponent(`Email me about ${name}`)}`;

const FAQ = [
  ['What does it cost?', 'Haul, Knock, Shelf, Pause, Thock and Ringlog are free in beta. The others have a free trial and a one-time price, no subscription.'],
  ['macOS says it can’t check the app. What do I do?', 'The apps are not yet notarized by Apple. Open the app once, then go to System Settings, Privacy & Security, and click Open Anyway. The steps are also inside each download.'],
  ['What happens to my data?', 'The apps need no account and send your files, calendar and clipboard nowhere. Unlocking a paid app sends its license key to Polar, the payment provider. Shelf saves clipboard history on your Mac, not yet encrypted.'],
  ['Which Macs are supported?', 'macOS 14 or later (Closeup needs macOS 15), on Apple silicon and Intel.'],
];

const next = apps.filter((a) => a.status === 'next');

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
              Shrink files, dictate offline, record demos, free up disk space and more. No account and no tracking in
              the apps. Some are free, the others come with a free trial.
            </p>
            <div className="h-ctas h-in">
              <a href="#apps" className="h-btn h-btn--solid">See all 12 apps ↓</a>
            </div>
          </section>

          <AppGrid />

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
