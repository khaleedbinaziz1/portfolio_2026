import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { apps } from '@/data/apps';
import { personalInfo } from '@/data/personal';

export const metadata: Metadata = {
  title: 'Thank you',
  robots: { index: false, follow: false },
};

type Props = { searchParams: Promise<{ app?: string }> };

export default async function ThanksPage({ searchParams }: Props) {
  const { app: id } = await searchParams;
  const app = apps.find((a) => a.id === id && a.status === 'built' && a.price);
  const name = app?.name ?? 'your app';
  return (
    <div className="v2">
      <Navigation />
      <main className="h-wrap h-block h-legal">
        <h1 className="h-title">Thank you for buying {name}</h1>
        <p className="h-lede">Your license key is on its way by e-mail from Polar. It usually arrives within a minute; check spam if it does not.</p>
        <ol className="h-steps">
          <li><span className="h-steps__n">1</span><h3>Get the app</h3><p>{app ? <a href={`/downloads/${app.name}.zip`} download>Download {app.name}</a> : <a href="/pricing">Pick your app on the pricing page</a>} if you have not already. Your trial copy is the full app.</p></li>
          <li><span className="h-steps__n">2</span><h3>Open it and press Unlock</h3><p>Paste the key from the e-mail. The app unlocks at once and keeps working offline.</p></li>
          <li><span className="h-steps__n">3</span><h3>Lost the key?</h3><p>Write to <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a> with the e-mail you bought with and I will resend it.</p></li>
        </ol>
      </main>
      <Footer />
    </div>
  );
}
