import type { Metadata } from 'next';
import Image from 'next/image';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import HaulMock from '@/components/HaulMock';

const title = 'Mac-Apps für Speicherplatz und pünktliche Meetings';
const description = 'Kostenlose Mac-Apps: Haul schafft Speicherplatz, Knock erinnert an Meetings, Shelf merkt sich, was du kopiert hast. Ohne Konto.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/de', languages: { en: '/', de: '/de' } },
  openGraph: { title, description, locale: 'de_DE', url: '/de', images: ['/apps/shelf-screen.png'] },
};

const APPS = [
  {
    id: 'haul',
    name: 'Haul',
    title: 'Mehr Platz auf deinem Mac',
    text: 'Verschiebe große Apps, Entwicklerdaten und Ordner auf eine externe Festplatte und öffne sie weiter wie gewohnt.',
    points: ['Zeigt, was am meisten Platz belegt', 'Vergleicht jede Datei, bevor das Original in den Papierkorb wandert', 'Alles lässt sich zurückholen'],
  },
  {
    id: 'knock',
    name: 'Knock',
    title: 'Nie wieder zu spät im Call',
    text: 'Kurz vor jedem Meeting füllt Knock deinen Bildschirm, mit einem Knopf zum Beitreten.',
    points: ['Nutzt die Kalender aus der Kalender-App deines Macs', 'Für Zoom, Meet und Teams', 'Dein Kalender bleibt auf deinem Mac'],
  },
  {
    id: 'shelf',
    name: 'Shelf',
    title: 'Alles Kopierte griffbereit',
    text: 'Shelf merkt sich, was du kopierst, und zeigt es oben am Bildschirm zum erneuten Einfügen.',
    points: ['Text, Links, Farben, Bilder und Dateien', 'Die Suche findet Wörter in Screenshots', 'Bleibt auf deinem Mac, noch nicht verschlüsselt'],
  },
];

const FAQ = [
  ['Was kosten die Apps?', 'Während der Beta sind sie kostenlos. Später ist ein einmaliger Kauf geplant, kein Abo.'],
  ['macOS kann die App nicht überprüfen. Was tun?', 'Die Apps sind noch nicht von Apple notarisiert. Öffne die App einmal, gehe dann zu Systemeinstellungen, Datenschutz & Sicherheit und klicke auf „Dennoch öffnen“.'],
  ['Was passiert mit meinen Daten?', 'Die Apps brauchen kein Konto und übertragen weder Dateien noch Kalender oder Zwischenablage. Shelf speichert den Verlauf auf deinem Mac, noch nicht verschlüsselt.'],
  ['Welche Macs werden unterstützt?', 'macOS 14 oder neuer, auf Apple Silicon und Intel.'],
  ['In welcher Sprache sind die Apps?', 'Die Apps sind derzeit auf Englisch.'],
];

export default function GermanPage() {
  return (
    <div className="v2" lang="de">
      <Navigation de />
      <main>
        <section className="h-wrap h-hero">
          <p className="h-kicker h-in">Mac-Apps von Khaled Bin Aziz</p>
          <h1 className="h-in">
            Mac-Apps gegen <span>kleine Alltagsprobleme.</span>
          </h1>
          <p className="h-lede h-in">
            Speicherplatz freimachen. Pünktlich im Meeting sein. Ohne Konto, ohne Tracking in den Apps und mit
            einmaligem Kauf statt Abo (geplant).
          </p>
          <div className="h-ctas h-in">
            <a href="#apps" className="h-btn h-btn--solid">Kostenlos laden ↓</a>
          </div>
        </section>

        <div id="apps" className="h-wrap h-features">
          {APPS.map((a) => (
            <section key={a.id} id={a.id} className={`h-feature h-feature--${a.id}`}>
              <div>
                <div className="h-feature__name">
                  <Image src={`/apps/${a.id}.png`} alt="" width={56} height={56} />
                  <h2>{a.name}</h2>
                </div>
                <h3>{a.title}</h3>
                <p className="h-lede">{a.text}</p>
                <ul className="h-points">
                  {a.points.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="h-ctas">
                  <a href={`/downloads/${a.name}.zip`} download className="h-btn h-btn--light">{a.name} laden</a>
                  <span className="h-tag">Kostenlose Beta · macOS 14+</span>
                </div>
              </div>
              {a.id === 'haul' ? (
                <HaulMock />
              ) : a.id === 'shelf' ? (
                <Image className="h-feature__shot" src="/apps/shelf-screen.png" alt="Zwischenablage-Verlauf von Shelf (auf Englisch)" width={2080} height={660} />
              ) : (
                <Image className="h-feature__shot" src="/apps/knock-alert.png" alt="Vollbild-Erinnerung von Knock (auf Englisch)" width={1200} height={750} />
              )}
            </section>
          ))}
        </div>

        <section className="h-wrap h-block h-faq">
          <h2>Häufige Fragen</h2>
          {FAQ.map(([q, answer]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
      </main>
      <Footer de />
    </div>
  );
}
