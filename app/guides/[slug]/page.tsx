import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { apps } from '@/data/apps';
import { guides } from '@/data/guides';
import { personalInfo } from '@/data/personal';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = guides.find((x) => x.slug === slug);
  if (!g) return {};
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: `/guides/${slug}` },
    openGraph: { type: 'article', title: g.title, description: g.description, url: `/guides/${slug}`, images: ['/opengraph-image'] },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const g = guides.find((x) => x.slug === slug);
  if (!g) notFound();
  const app = apps.find((a) => a.id === g.app)!;
  const de = g.lang === 'de';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: g.title,
    description: g.description,
    inLanguage: g.lang ?? 'en',
    author: { '@type': 'Person', name: personalInfo.name, url: `${personalInfo.siteUrl}/about` },
    mainEntityOfPage: `${personalInfo.siteUrl}/guides/${slug}`,
  };

  return (
    <div className="v2" lang={g.lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navigation de={de} />
      <main className="h-wrap h-block h-legal h-article">
        <h1>{g.title}</h1>
        <p className="h-lede">{g.intro}</p>
        {g.sections.map(([title, text]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p className="h-lede">{text}</p>
          </section>
        ))}
        <aside className="h-offerbox">
          <Image src={`/apps/${app.id}.png`} alt="" width={64} height={64} />
          <div>
            <b>{app.name}</b>
            <p>{app.price ? (de ? `Testversion, dann einmalig ${app.price}` : `Free trial, then ${app.price} once`) : de ? 'Kostenlos' : 'Free'} · macOS {app.mac ?? 14}+</p>
          </div>
          <Link href={`/apps/${app.id}`} className="h-btn h-btn--solid">{de ? `${app.name} ansehen` : `Get ${app.name}`}</Link>
        </aside>
      </main>
      <Footer de={de} />
    </div>
  );
}
