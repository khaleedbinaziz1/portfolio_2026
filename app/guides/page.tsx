import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { guides } from '@/data/guides';

export const metadata: Metadata = {
  title: 'Mac how-to guides',
  description: 'Short guides for compressing files, recording demos, offline dictation, freeing disk space and e-invoices on a Mac.',
  alternates: { canonical: '/guides' },
};

export default function GuidesPage() {
  return (
    <div className="v2">
      <Navigation />
      <main className="h-wrap h-block h-legal">
        <h1 className="h-title">Mac how-to guides</h1>
        <ul className="h-list">
          {guides.map((g) => (
            <li key={g.slug} lang={g.lang}>
              <Link href={`/guides/${g.slug}`}>
                <b>{g.title}</b>
                <span>{g.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  );
}
