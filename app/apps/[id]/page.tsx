import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { apps, buyHref } from '@/data/apps';
import { appPages } from '@/data/appPages';
import { guides } from '@/data/guides';
import { personalInfo } from '@/data/personal';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(appPages).map((id) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const page = appPages[id];
  if (!page) return {};
  const images = [page.shot?.src ?? `/apps/${id}.png`];
  return {
    title: { absolute: page.seoTitle },
    description: page.description,
    alternates: { canonical: `/apps/${id}` },
    openGraph: { title: page.seoTitle, description: page.description, url: `/apps/${id}`, images },
    twitter: { card: page.shot ? 'summary_large_image' : 'summary', title: page.seoTitle, description: page.description, images },
  };
}

export default async function AppPage({ params }: Props) {
  const { id } = await params;
  const page = appPages[id];
  const app = apps.find((a) => a.id === id);
  if (!page || !app) notFound();

  const url = `${personalInfo.siteUrl}/apps/${id}`;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: app.name,
      description: page.description,
      url,
      image: `${personalInfo.siteUrl}/apps/${id}.png`,
      operatingSystem: `macOS ${app.mac ?? 14} or later`,
      applicationCategory: 'UtilitiesApplication',
      downloadUrl: `${personalInfo.siteUrl}/downloads/${app.name}.zip`,
      offers: { '@type': 'Offer', price: app.price?.slice(1) ?? '0', priceCurrency: app.price?.startsWith('$') ? 'USD' : 'EUR' },
      author: { '@type': 'Person', name: personalInfo.name, url: personalInfo.siteUrl },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Mac apps', item: personalInfo.siteUrl },
        { '@type': 'ListItem', position: 2, name: app.name, item: url },
      ],
    },
  ];

  return (
    <div className="v2">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navigation />
      <main>
        <section className="h-wrap h-hero">
          <Image src={`/apps/${id}.png`} alt={`${app.name} app icon`} width={96} height={96} priority />
          <p className="h-kicker">{app.name} · {app.kind}</p>
          <h1>{page.heading}</h1>
          <p className="h-lede">{app.text}</p>
          <div className="h-ctas">
            <a href={`/downloads/${app.name}.zip`} download className="h-btn h-btn--solid">
              {app.price ? `Try ${app.name} free` : `Download ${app.name} free`}
            </a>
            {app.price && (
              <a href={buyHref(app)} className="h-btn h-btn--light">
                {app.buy ? `Buy for ${app.price}` : 'Email me when buying opens'}
              </a>
            )}
          </div>
          <p className="h-lede">{app.price ? `Beta · ${app.price} once` : 'Free beta'} · macOS {app.mac ?? 14} or later · Apple silicon and Intel</p>
        </section>

        {page.shot && (
          <div className="h-wrap h-block">
            <Image className="h-feature__shot" style={page.shot.width < 700 ? { maxWidth: 320, margin: '0 auto', display: 'block' } : undefined} src={page.shot.src} alt={page.shot.alt} width={page.shot.width} height={page.shot.height} />
          </div>
        )}

        <section className="h-wrap h-block h-legal">
          <h2>How {app.name} works</h2>
          <ul className="h-points">
            {app.points.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {page.steps.map(([title, text]) => (
            <section key={title}>
              <h3>{title}</h3>
              <p className="h-lede">{text}</p>
            </section>
          ))}
          <h3>First time you open it</h3>
          <p className="h-lede">
            {app.name} is not yet notarized by Apple. Open it once, then go to System Settings, Privacy &amp; Security, and click
            Open Anyway. The steps are also inside the download.
          </p>
        </section>

        <div className="h-wrap">
          <aside className="h-offerbox">
            <Image src={`/apps/${id}.png`} alt="" width={64} height={64} />
            <div>
              <b>{app.price ? `${app.name}, ${app.price} once` : `${app.name} is free`}</b>
              <p>{app.price ? 'Try it first. No subscription, no account.' : 'No account needed.'}</p>
            </div>
            <a href={`/downloads/${app.name}.zip`} download className="h-btn h-btn--solid">{app.price ? 'Try free' : 'Download'}</a>
          </aside>
          {guides.filter((g) => g.app === id).map((g) => (
            <p key={g.slug} className="h-lede h-guide">
              Guide: <Link href={`/guides/${g.slug}`} lang={g.lang}>{g.title}</Link>
            </p>
          ))}
        </div>

        <section className="h-wrap h-block h-faq">
          <h2>Questions</h2>
          {page.faq.map(([q, answer]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{answer}</p>
            </details>
          ))}
          <p className="h-lede">
            More apps:{' '}
            {apps.filter((a) => a.status === 'built' && a.id !== id).map((a) => (
              <Link key={a.id} href={`/apps/${a.id}`} style={{ marginRight: 16, textDecoration: 'underline' }}>{a.name}: {a.kind}</Link>
            ))}
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
