import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import AppGrid from '@/components/AppGrid';
import Maker from '@/components/Maker';
import HeroStage from '@/components/HeroStage';

const title = 'Kleine Mac-Apps für den Alltag, ohne Abo';
const description = 'Mac-Apps zum Verkleinern von Dateien, Diktieren, für E-Rechnungen, Speicherplatz und mehr. Kostenlos oder mit Testversion, ohne Konto.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/de', languages: { en: '/', de: '/de' } },
  openGraph: { title, description, locale: 'de_DE', url: '/de', images: ['/apps/shelf-screen.png'] },
};

const APPS: { id: string; name: string; price?: string; title: string; text: string; points: string[] }[] = [
  {
    id: 'squeeze',
    name: 'Squeeze',
    price: '29 $',
    title: 'Unter das Upload-Limit',
    text: 'PDF, Foto oder Video hineinziehen, Größe wählen, fertig ist die kleinere Kopie.',
    points: ['Auch ganze Ordner', 'Originale bleiben unverändert', 'Nichts wird hochgeladen'],
  },
  {
    id: 'murmur',
    name: 'Murmur',
    price: '29 $',
    title: 'Sprechen statt tippen',
    text: 'Diktieren in jede App, mit Spracherkennung auf deinem Mac.',
    points: ['Deutsch und Englisch', 'Deine Stimme bleibt auf dem Mac'],
  },
  {
    id: 'closeup',
    name: 'Closeup',
    price: '39 $',
    title: 'Demos mit Zoom auf jeden Klick',
    text: 'Bildschirm aufnehmen, Closeup zoomt auf deine Klicks. Ab macOS 15.',
    points: ['Ein Knopf zum Starten und Stoppen', 'Videos bleiben auf deinem Mac'],
  },
  {
    id: 'snapmark',
    name: 'Snapmark',
    price: '19 $',
    title: 'Zeig, worauf es ankommt',
    text: 'Bildschirmfoto mit Pfeilen, Rahmen und Verpixeln.',
    points: ['Wahltaste Befehl S', 'Kopieren oder sichern'],
  },
  {
    id: 'filed',
    name: 'Filed',
    price: '19 $',
    title: 'Scans richtig benennen',
    text: 'Filed liest Belege und schlägt Dateinamen mit Datum, Absender und Betrag vor.',
    points: ['Du prüfst jeden Namen', 'Überschreibt nie eine Datei'],
  },
  {
    id: 'belegfach',
    name: 'Belegfach',
    price: '39 €',
    title: 'E-Rechnungen ohne Chaos',
    text: 'Liest XRechnung und ZUGFeRD, legt Kopien ab und exportiert CSV.',
    points: ['Komplett auf Deutsch', 'Kein zertifiziertes GoBD-Archiv'],
  },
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
  {
    id: 'pause',
    name: 'Pause',
    title: 'Denk an die Pause',
    text: 'Zur Pausenzeit erscheint ein Countdown auf dem Bildschirm.',
    points: ['In der Menüleiste', 'Wartet, wenn du weg bist'],
  },
  {
    id: 'thock',
    name: 'Thock',
    title: 'Tastatur mit gutem Klang',
    text: 'Ein leiser mechanischer Klang bei jedem Tastendruck.',
    points: ['Drei Klänge', 'Liest nie, welche Taste du drückst'],
  },
  {
    id: 'ringlog',
    name: 'Ringlog',
    title: 'Wer hat angerufen?',
    text: 'Die Anrufliste deiner FRITZ!Box auf dem Mac.',
    points: ['Verbindet sich direkt mit dem Router', 'Kennwort wird nicht gespeichert', 'Nicht von AVM'],
  },
];

const FAQ = [
  ['Was kosten die Apps?', 'Haul, Knock, Shelf, Pause, Thock und Ringlog sind in der Beta kostenlos. Die anderen kannst du testen und später einmalig kaufen, kein Abo.'],
  ['macOS kann die App nicht überprüfen. Was tun?', 'Die Apps sind noch nicht von Apple notarisiert. Öffne die App einmal, gehe dann zu Systemeinstellungen, Datenschutz & Sicherheit und klicke auf „Dennoch öffnen“.'],
  ['Was passiert mit meinen Daten?', 'Die Apps brauchen kein Konto (beim Freischalten geht nur der Lizenzschlüssel an Polar) und übertragen weder Dateien noch Kalender oder Zwischenablage. Shelf speichert den Verlauf auf deinem Mac, noch nicht verschlüsselt.'],
  ['Welche Macs werden unterstützt?', 'macOS 14 oder neuer (Closeup: macOS 15), auf Apple Silicon und Intel.'],
  ['In welcher Sprache sind die Apps?', 'Belegfach und Ringlog sind auf Deutsch, die anderen derzeit auf Englisch.'],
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

        <HeroStage />

        <AppGrid de={APPS} />

        <Maker de />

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
