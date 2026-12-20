/** Pages for people searching for a solution. Keep every claim true, and say what macOS already does for free. */
export const guides: {
  slug: string; app: string; title: string; description: string; intro: string;
  sections: [string, string][]; lang?: 'de';
}[] = [
  {
    slug: 'compress-pdf-to-2mb-mac', app: 'squeeze',
    title: 'How to compress a PDF to a specific size on a Mac (such as 2 MB)',
    description: 'Get a PDF under an upload limit on your Mac: the free way with Preview, and how to hit an exact size limit.',
    intro: 'Job portals, visa forms and e-mail often reject large files. Here are two ways to get a PDF under the limit without uploading it to a website.',
    sections: [
      ['Free: use Preview', 'Open the PDF in Preview, choose File, then Export, and pick the Quartz Filter called Reduce File Size. It is quick and built in. You cannot choose a target size, and scanned pages can become hard to read, so check the result.'],
      ['When you need a fixed limit', 'Squeeze lets you type the limit, such as 2 MB. It first tries to shrink only the pictures, so text stays selectable, and tells you if pages had to become images.'],
      ['Before you send it', 'Open the smaller copy and read the smallest text. If it is not readable, raise the limit or split the document.'],
    ],
  },
  {
    slug: 'screen-recording-zoom-on-click-mac', app: 'closeup',
    title: 'How to make a Mac screen recording that zooms in on clicks',
    description: 'Record a demo on your Mac that zooms where you click: what the built-in recorder does and what it leaves out.',
    intro: 'Viewers miss small buttons in a full-screen recording. Zooming in on each click fixes that.',
    sections: [
      ['Free: record with macOS', 'Press Shift, Command and 5 to record the screen. It does not zoom, so you would add zooms by hand in a video editor.'],
      ['Automatic zoom', 'Closeup notes where you click while it records and adds the zooms when it saves the video. It records the main screen and needs macOS 15 or later.'],
      ['A good demo', 'Close unrelated windows, move the pointer slowly and pause for a second after each click.'],
    ],
  },
  {
    slug: 'screen-studio-alternative-one-time', app: 'closeup',
    title: 'A simple Screen Studio alternative with a one-time price',
    description: 'Want zoom-on-click screen recording without a subscription? What Closeup does, what it leaves out, and when to pick something else.',
    intro: 'Screen Studio is a polished recorder with much more than zooming. If all you need is a demo that zooms where you click, a smaller tool may be enough.',
    sections: [
      ['What Closeup does', 'It records your main screen, notes where you click and adds the zooms when it saves the video. It costs $39 once, with a 7-day free trial, and needs macOS 15 or later.'],
      ['What it does not do', 'This beta is for silent demos. It has no webcam overlay, no timeline editor, no captions and no background styling.'],
      ['When to choose something else', 'If you need narration, camera, editing or smooth cursor effects, choose a fuller recorder such as Screen Studio, and check its current price on its own site.'],
    ],
  },
  {
    slug: 'offline-dictation-mac', app: 'murmur',
    title: 'Offline dictation on a Mac: keep your voice on your computer',
    description: 'How to dictate on a Mac without sending audio away, with the built-in Dictation or with Murmur.',
    intro: 'If you dictate client notes or anything private, check where the speech is processed.',
    sections: [
      ['Free: macOS Dictation', 'Turn it on in System Settings, Keyboard, Dictation. Whether speech is processed on your Mac depends on your Mac and the language, so read the note shown in those settings.'],
      ['On-device only', 'Murmur uses Apple’s on-device recognition and nothing else. If a language has none on your Mac, it does not fall back to a server. Press Option Command D to start and again to paste.'],
      ['Better results', 'Use a headset or sit close to the microphone, and dictate in full sentences.'],
    ],
  },
  {
    slug: 'move-apps-to-external-drive-mac', app: 'haul',
    title: 'How to move apps to an external drive on a Mac',
    description: 'Free up space on a Mac by moving apps and developer data to an external SSD, by hand or with Haul.',
    intro: 'A small internal drive fills up fast. An external SSD can hold much of what you rarely change.',
    sections: [
      ['Free: move by hand', 'Quit the app and drag it from Applications to the drive. This suits simple apps. Updates, system apps and apps with helpers may not work from there.'],
      ['Keep opening them as usual', 'Haul copies the item, compares every file, moves the original to the Trash and leaves a link in its place. Keep the drive connected when you use what you moved.'],
      ['Stay safe', 'Keep a backup of anything you cannot download again.'],
    ],
  },
  {
    slug: 'xrechnung-oeffnen-mac', app: 'belegfach', lang: 'de',
    title: 'XRechnung am Mac öffnen und ablegen',
    description: 'So öffnest du XRechnung und ZUGFeRD am Mac, ohne die Rechnung hochzuladen.',
    intro: 'Seit dem 1. Januar 2025 müssen Unternehmen in Deutschland E-Rechnungen im B2B-Geschäft empfangen können. Eine XRechnung ist eine XML-Datei und ohne Hilfsprogramm kaum lesbar.',
    sections: [
      ['XRechnung oder ZUGFeRD?', 'XRechnung ist reines XML. ZUGFeRD ist ein PDF, in dem dieselben Daten als XML stecken: Du kannst es lesen, die Buchhaltung kann es verarbeiten.'],
      ['Kostenlose Wege', 'Es gibt kostenlose Betrachter, teils im Browser. Dabei lädst du die Rechnung hoch, prüfe also den Anbieter.'],
      ['Lokal mit Belegfach', 'Belegfach liest beide Formate auf deinem Mac, legt eine Kopie nach Jahr und Lieferant ab und exportiert eine CSV. Es ist kein zertifiziertes GoBD-Archiv. Frag deine Steuerberatung, wie du aufbewahren musst.'],
    ],
  },
];
