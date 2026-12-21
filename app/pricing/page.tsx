import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { apps, buyHref } from '@/data/apps';

const title = 'Pricing: Mac apps with a one-time price';
const description = 'Prices for every app: pay once, no subscription. Six apps are free, six have a free trial.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/pricing' },
  openGraph: { title, description, url: '/pricing', images: ['/opengraph-image'] },
};

const built = apps.filter((a) => a.status === 'built');
const TABLES = [
  ['Pay once', built.filter((a) => a.price)],
  ['Free', built.filter((a) => !a.price)],
] as const;

export default function PricingPage() {
  return (
    <div className="v2">
      <Navigation />
      <main className="h-wrap h-block h-legal">
        <h1 className="h-title">Pay once. No subscription.</h1>
        <p className="h-lede">Try a paid app before you decide. Squeeze is free for 15 files, the others for 7 days. All need macOS 14 or later unless noted.</p>
        <p className="h-lede">Launch offer: 20% off every paid app, applied automatically when you press Buy.</p>
        {TABLES.map(([heading, list]) => (
          <section key={heading}>
            <h2 className="h-title h-title--sm">{heading}</h2>
            <ul className="h-list h-list--price">
              {list.map((a) => (
                <li key={a.id}>
                  <Image src={`/apps/${a.id}.png`} alt="" width={48} height={48} />
                  <Link href={`/apps/${a.id}`}>
                    <b>{a.name}</b>
                    <span>{a.kind}{a.mac ? ` · macOS ${a.mac}+` : ''}</span>
                  </Link>
                  <strong>{a.price ?? 'Free'}</strong>
                  <a href={`/downloads/${a.name}.zip`} download className="h-btn h-btn--sm h-btn--solid">{a.price ? 'Try free' : 'Download'}</a>
                  {a.price && <a href={buyHref(a)} className="h-btn h-btn--sm">{a.buy ? 'Buy' : 'Notify me'}</a>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
