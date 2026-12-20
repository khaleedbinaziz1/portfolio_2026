import { personalInfo } from './personal';

/** `built` apps are beta downloads in public/downloads. With a `price` the download is a trial; `buy` is its checkout link. `hidden` ones are not shown. Set `next` to list one as planned. */
type App = { id: string; status: string; name: string; kind: string; title: string; text: string; points: string[]; price?: string; buy?: string; mac?: number };

/** The checkout when there is one, otherwise an email asking to be told. */
export const buyHref = (app: App) =>
  app.buy || `mailto:${personalInfo.email}?subject=${encodeURIComponent(`Email me when I can buy ${app.name}`)}`;

export const apps: App[] = [
  {
    id: 'squeeze',
    status: 'built',
    name: 'Squeeze',
    price: '$29',
    buy: '', // paste the Polar checkout link here
    kind: 'Make files fit a size limit',
    title: 'Get under the upload limit',
    text: 'Drop a PDF, photo or video and set a size. Squeeze makes a smaller copy that fits, on your Mac.',
    points: ['PDFs, images, videos and whole folders', 'Keeps PDF text selectable when it can', 'Originals are never changed', 'Nothing is uploaded'],
  },
  {
    id: 'murmur',
    status: 'built',
    name: 'Murmur',
    price: '$29',
    buy: '', // paste the Polar checkout link here
    kind: 'Dictation that stays on your Mac',
    title: 'Say it instead of typing it',
    text: 'Press Option Command D, speak, and the words are pasted where you were typing.',
    points: ['On-device speech recognition only', 'English (US and UK) and German', 'Works in the app you are already in', 'No account'],
  },
  {
    id: 'closeup',
    status: 'built',
    name: 'Closeup',
    price: '$39',
    buy: '', // paste the Polar checkout link here
    mac: 15,
    kind: 'Screen recorder with automatic zoom',
    title: 'Demos that show where you clicked',
    text: 'Record your screen. Closeup zooms in on every click when it saves the video.',
    points: ['One button to start and stop', 'Zooms follow your clicks', 'Records the main display', 'Video stays on your Mac'],
  },
  {
    id: 'snapmark',
    status: 'built',
    name: 'Snapmark',
    price: '$19',
    buy: '', // paste the Polar checkout link here
    kind: 'Screenshot and markup',
    title: 'Point at what matters',
    text: 'Capture part of the screen, add arrows and boxes, hide private details, then copy or save.',
    points: ['Option Command S from anywhere', 'Arrows and boxes', 'Pixelate names and numbers', 'Copy or save as an image'],
  },
  {
    id: 'filed',
    status: 'built',
    name: 'Filed',
    price: '$19',
    buy: '', // paste the Polar checkout link here
    kind: 'Rename receipts by what is in them',
    title: 'Stop naming scans by hand',
    text: 'Filed reads a receipt or invoice and suggests a name with date, sender and amount. You check it, then rename.',
    points: ['PDFs and photos', 'Text is read on your Mac', 'You approve every name', 'Never overwrites a file'],
  },
  {
    id: 'belegfach',
    status: 'built',
    name: 'Belegfach',
    price: '€39',
    buy: '', // paste the Polar checkout link here
    kind: 'German e-invoices, read and filed',
    title: 'E-Rechnungen ohne Chaos',
    text: 'Reads XRechnung and ZUGFeRD invoices, files a copy by year and supplier, and exports a CSV. The app is in German.',
    points: ['XRechnung (UBL and CII) and ZUGFeRD', 'Refuses to file the same invoice twice', 'CSV export', 'Not a certified GoBD archive'],
  },
  {
    id: 'haul',
    status: 'built',
    name: 'Haul',
    kind: 'Move apps to an external drive',
    title: 'Get your Mac’s space back',
    text: 'Move large apps, developer data and folders to an external drive, and keep opening them as usual.',
    points: ['See what takes the most space', 'Every file is compared before the original goes to Trash', 'Move several things at once', 'Bring anything back any time'],
  },
  {
    id: 'knock',
    status: 'built',
    name: 'Knock',
    kind: 'Meeting alerts you can’t miss',
    title: 'Never join a call late again',
    text: 'Knock covers your screen just before a meeting starts, with one button to join the call.',
    points: ['Works with the calendars in your Mac’s Calendar app', 'Join Zoom, Meet and Teams calls', 'Snooze or dismiss in one click', 'Your calendar stays on your Mac'],
  },
  {
    id: 'shelf',
    status: 'built',
    name: 'Shelf',
    kind: 'Clipboard manager for Mac',
    title: 'Keep what you copy within reach',
    text: 'Shelf keeps what you copy and drops it down from the top of your screen, ready to paste again.',
    points: ['Text, links, colours, pictures and files', 'Search finds words inside screenshots', 'Recognised API keys are hidden and deleted after 5 minutes', 'Stays on your Mac, not yet encrypted'],
  },
  {
    id: 'pause',
    status: 'built',
    name: 'Pause',
    kind: 'Break reminder',
    title: 'Remember to look away',
    text: 'Pause covers the screen when it is time for a break, with a countdown.',
    points: ['Work 20 to 60 minutes', 'Breaks of 20 seconds to 5 minutes', 'Waits while you are away', 'Lives in the menu bar'],
  },
  {
    id: 'thock',
    status: 'built',
    name: 'Thock',
    kind: 'Keyboard sounds',
    title: 'Make any keyboard sound good',
    text: 'Thock plays a soft mechanical sound for every key you press.',
    points: ['Three sounds and a volume slider', 'Never reads which key you press', 'Lives in the menu bar', 'Needs Accessibility permission'],
  },
  {
    id: 'ringlog',
    status: 'built',
    name: 'Ringlog',
    kind: 'FRITZ!Box call list',
    title: 'Who called?',
    text: 'See the call list of your FRITZ!Box on your Mac, with missed calls in one filter. The app is in German.',
    points: ['Connects directly to your router', 'Password is never saved', 'Missed calls filter', 'Not made or endorsed by AVM'],
  },
  {
    id: 'hop',
    status: 'hidden',
    name: 'Hop',
    kind: 'Windows to your monitor',
    title: 'Plug in a monitor, send windows across',
    text: 'Pick which windows should move when you connect a display.',
    points: [],
  },
  {
    id: 'flip',
    status: 'hidden',
    name: 'Flip',
    kind: 'Mouse and trackpad scrolling',
    title: 'Natural trackpad, classic mouse',
    text: 'Set the scroll direction for your mouse without changing your trackpad.',
    points: [],
  },
];
