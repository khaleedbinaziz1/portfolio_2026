import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import HaulMock from '@/components/HaulMock';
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
  const built = apps.filter((a) => a.status === 'built');
  const at = built.findIndex((a) => a.id === id);
  const related = [1, 2, 3, 4].map((n) => built[(at + n) % built.length]);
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
        <section className={`h-wrap h-product h-tone--${id}`}>
          <div className="h-in">
            <div className="h-product__name">
              <Image src={`/apps/${id}.png`} alt={`${app.name} app icon`} width={64} height={64} priority />
              <p><b>{app.name}</b><span>{app.kind}</span></p>
            </div>
            <h1>{page.heading}</h1>
            <p className="h-lede">{app.text}</p>
            <div className="h-ctas">
              <a href={`/downloads/${app.name}.zip`} download className="h-btn h-btn--solid">
                {app.price ? `Try ${app.name} free` : `Download ${app.name} free`}
              </a>
              {app.price && (
                <a href={buyHref(app)} className="h-btn">
                  {app.buy ? `Buy for ${app.price} · 20% off` : 'Email me when buying opens'}
                </a>
              )}
            </div>
            {app.price && app.buy && <p className="h-meta">Launch offer: 20% off is applied at checkout. One payment, license key by email, no subscription.</p>}
            <p className="h-meta">{app.price ? `Beta · ${app.price} once` : 'Free beta'} · macOS {app.mac ?? 14} or later · Apple silicon and Intel</p>
          </div>
          <div className="h-product__stage h-in">
            {page.shot ? (
              <Image
                className={page.shot.width < 700 ? 'h-product__panel' : 'h-product__window'}
                {...page.shot}
                alt={page.shot.alt}
                sizes="(max-width: 900px) 90vw, 600px"
                priority
              />
            ) : (
              <HaulMock />
            )}
          </div>
        </section>

        <section className="h-wrap h-section">
          <h2 className="h-title">How {app.name} works</h2>
          <ol className="h-steps">
            {page.steps.map(([title, text], i) => (
              <li key={title}>
                <span className="h-steps__n">{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <ul className="h-features">
            {app.points.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="h-note">
            <b>First time you open it:</b> {app.name} is not yet notarized by Apple. Open it once, then go to System Settings,
            Privacy &amp; Security, and click Open Anyway. The steps are also inside the download.
          </p>
        </section>

        <section className="h-wrap h-section h-faq h-faq--split">
          <div>
            <h2 className="h-title">Questions</h2>
            {guides.filter((g) => g.app === id).map((g) => (
              <p key={g.slug} className="h-guide">
                Guide: <Link href={`/guides/${g.slug}`} lang={g.lang}>{g.title}</Link>
              </p>
            ))}
          </div>
          <div>
            {page.faq.map(([q, answer]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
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
          <p className="h-byline">
            <Image src="/khaled_bin_aziz.png" alt="" width={44} height={47} />
            <span>Made by <Link href="/#maker">Khaled Bin Aziz</Link>, software engineer. Questions or bugs: <a href={`mailto:${personalInfo.email}`}>email me</a>.</span>
          </p>
        </div>

        <section className="h-wrap h-section">
          <h2 className="h-title h-title--sm">More apps</h2>
          <div className="h-more">
            {related.map((a) => (
              <Link key={a.id} href={`/apps/${a.id}`}>
                <Image src={`/apps/${a.id}.png`} alt="" width={48} height={48} />
                <b>{a.name}</b>
                <span>{a.kind}</span>
                <i>{a.price ?? 'Free'}</i>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
