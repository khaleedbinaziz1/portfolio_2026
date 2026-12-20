import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import AppGrid from '@/components/AppGrid';
import Maker from '@/components/Maker';
import HeroStage from '@/components/HeroStage';
import { apps } from '@/data/apps';
import { personalInfo } from '@/data/personal';

const FAQ = [
  ['What does it cost?', 'Haul, Knock, Shelf, Pause, Thock and Ringlog are free in beta. Squeeze, Murmur, Closeup, Snapmark, Filed and Belegfach have a free trial and a one-time price.'],
  ['Is it a subscription?', 'No. A paid app is bought once.'],
  ['Can I try before I pay?', 'Yes. Every paid app has a free trial that works without an account or a card.'],
  ['macOS says it can’t check the app. What do I do?', 'The apps are not yet notarized by Apple. Open the app once, then go to System Settings, Privacy & Security, and click Open Anyway. The steps are also inside each download.'],
  ['What happens to my data?', 'The apps need no account and send your files, audio, calendar and clipboard nowhere. Unlocking a paid app sends its license key to Polar, the payment provider. Shelf saves clipboard history on your Mac, not yet encrypted.'],
  ['Which Macs are supported?', 'macOS 14 or later (Closeup needs macOS 15), on Apple silicon and Intel.'],
];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: apps.filter((a) => a.status === 'built').map((a, i) => ({
      '@type': 'ListItem', position: i + 1, name: a.name, url: `${personalInfo.siteUrl}/apps/${a.id}`,
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
  },
];

export default function HomePage() {
  return (
    <div className="v2">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navigation />
      <main>
        <section className="h-wrap h-hero">
          <p className="h-kicker h-in">Mac apps by Khaled Bin Aziz</p>
          <h1 className="h-in">
            Mac apps you <span>buy once.</span>
          </h1>
          <p className="h-lede h-in">
            Compress files to a size limit, dictate offline, record demos that zoom, file German e-invoices and more.
            Your files stay on your Mac.
          </p>
          <div className="h-ctas h-in">
            <a href="#apps" className="h-btn h-btn--solid">Find your app ↓</a>
            <Link href="/pricing" className="h-btn">See prices</Link>
          </div>
          <ul className="h-trust h-in">
            <li>No subscription</li>
            <li>No account</li>
            <li>Free trial on paid apps</li>
            <li>Apple silicon and Intel</li>
          </ul>
        </section>

        <HeroStage />

        <AppGrid />

        <Maker />

        <section className="h-wrap h-block h-faq">
          <h2>Before you buy</h2>
          {FAQ.map(([q, answer]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
