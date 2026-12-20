import Image from 'next/image';
import Link from 'next/link';
import HaulMock from '@/components/HaulMock';
import { apps, buyHref } from '@/data/apps';
import { appPages } from '@/data/appPages';

type Words = { id: string; title: string; text: string; price?: string };

const GROUPS = [
  { id: 'files', ids: ['squeeze', 'filed', 'belegfach', 'haul'], wide: 'squeeze', en: ['Files and documents', 'Shrink, name, file and move them.'], de: ['Dateien und Dokumente', 'Verkleinern, benennen, ablegen, verschieben.'] },
  { id: 'create', ids: ['closeup', 'snapmark', 'murmur'], wide: '', en: ['Record and write', 'Show it on screen, or just say it.'], de: ['Aufnehmen und schreiben', 'Am Bildschirm zeigen oder einfach sagen.'] },
  { id: 'everyday', ids: ['shelf', 'knock', 'pause', 'thock', 'ringlog'], wide: 'shelf', en: ['Every day', 'Small helpers in your menu bar.'], de: ['Jeden Tag', 'Kleine Helfer in der Menüleiste.'] },
];

function Visual({ id, name }: { id: string; name: string }) {
  const shot = appPages[id]?.shot;
  if (!shot) return <HaulMock />;
  return <Image {...shot} alt={name} className={shot.width < 700 ? 'h-app__panel' : 'h-app__window'} sizes="(max-width: 700px) 90vw, 700px" />;
}

/** The catalogue, grouped by what the apps are for. Pass German texts to `de`. */
export default function AppGrid({ de }: { de?: Words[] }) {
  const t = (en: string, german: string) => (de ? german : en);
  return (
    <div id="apps" className="h-wrap h-catalog">
      <nav className="h-jump" aria-label={t('App categories', 'Kategorien')}>
        {GROUPS.map((g) => (
          <a key={g.id} href={`#${g.id}`}>{(de ? g.de : g.en)[0]}<span>{g.ids.length}</span></a>
        ))}
      </nav>
      {GROUPS.map((g) => {
        const [heading, line] = de ? g.de : g.en;
        return (
          <section key={g.id} id={g.id} className="h-group">
            <header>
              <h2>{heading}</h2>
              <p>{line}</p>
            </header>
            <div className="h-apps">
              {g.ids.map((id) => {
                const app = apps.find((a) => a.id === id)!;
                const words = de?.find((w) => w.id === id);
                const price = de ? words?.price : app.price;
                return (
                  <article key={id} id={id} className={`h-app h-app--${id} h-tone--${id}${g.wide === id ? ' h-app--wide' : ''}`}>
                    <div className="h-app__visual">
                      <Visual id={id} name={app.name} />
                    </div>
                    <div className="h-app__body">
                      <div className="h-app__name">
                        <Image src={`/apps/${id}.png`} alt="" width={44} height={44} />
                        <h3>{app.name}</h3>
                        <span className={price ? 'h-price' : 'h-price h-price--free'}>{price ?? t('Free', 'Gratis')}</span>
                      </div>
                      <p className="h-app__title">{words?.title ?? app.title}</p>
                      <p>{words?.text ?? app.text}</p>
                      <div className="h-app__actions">
                        <a href={`/downloads/${app.name}.zip`} download className="h-btn h-btn--sm h-btn--solid">
                          {price ? t('Try free', 'Testen') : t('Download', 'Laden')}
                        </a>
                        {price && app.buy && <a href={buyHref(app)} className="h-btn h-btn--sm">{t('Buy', 'Kaufen')}</a>}
                        {!de && <Link href={`/apps/${id}`} className="h-app__more">Details →</Link>}
                      </div>
                      {price && !app.buy && <small>{t('Free trial. Buying opens soon.', 'Testversion. Verkauf startet bald.')}</small>}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
