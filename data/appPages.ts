/** Search landing page for each downloadable app. Claim only what the app really does. */
export const appPages: Record<string, {
  seoTitle: string;
  description: string;
  heading: string;
  shot?: { src: string; width: number; height: number; alt: string };
  steps: [string, string][];
  faq: [string, string][];
}> = {
  haul: {
    seoTitle: 'Move Apps to an External Drive on Mac: Haul (Free Beta)',
    description: 'Free up space on your Mac. Haul moves large apps, developer data and folders to an external drive and leaves a link, so they open as usual.',
    heading: 'Move Mac apps to an external drive',
    steps: [
      ['Plug in your drive', 'Haul shows what takes the most space on your Mac and how much room the drive has.'],
      ['Choose what to move', 'Pick apps, developer data or folders. Every file is compared before the original goes to the Trash.'],
      ['Carry on as usual', 'A link stays in the old place. Keep the drive connected when you use what you moved, or bring it back.'],
    ],
    faq: [
      ['Do moved apps still open?', 'Haul leaves a link where the item was, so it opens as usual while the drive is connected. Some apps may not like being moved, and you can bring them back.'],
      ['Is it safe?', 'Haul compares the copy before the original goes to the Trash. It is a beta, so keep a backup of anything important.'],
      ['Is Haul free?', 'It is free while in beta. A one-time purchase is planned later.'],
    ],
  },
  knock: {
    seoTitle: 'Full-Screen Meeting Reminder for Mac: Knock (Free Beta)',
    description: 'Never join a call late. Knock covers your Mac screen just before a meeting, with one button to join Zoom, Google Meet, Teams or Webex.',
    heading: 'A full-screen meeting reminder for Mac',
    shot: { src: '/apps/knock-alert.png', width: 1200, height: 750, alt: 'Full-screen meeting reminder on a Mac with Join call, Snooze and Dismiss buttons' },
    steps: [
      ['Allow calendar access', 'Knock reads the calendars in your Mac’s Calendar app, including Google or Outlook accounts you added there.'],
      ['Work as usual', 'Knock waits in the menu bar until a meeting is about to start.'],
      ['Join in one click', 'The alert covers the screen. Join the call, snooze for a minute or dismiss it.'],
    ],
    faq: [
      ['Which video calls does it recognise?', 'Zoom, Google Meet, Microsoft Teams, Webex, Whereby, Jitsi, GoTo Meeting and Amazon Chime links.'],
      ['Does my calendar leave my Mac?', 'No. Knock has no account and sends your calendar nowhere.'],
      ['Is Knock free?', 'It is free while in beta. A one-time purchase is planned later.'],
    ],
  },
  shelf: {
    seoTitle: 'Clipboard Manager for Mac in the Notch: Shelf (Free Beta)',
    description: 'Shelf is a free Mac clipboard manager. It drops from the notch with your copied text, links, pictures and files. No account, no cloud.',
    heading: 'A clipboard manager that drops from the notch',
    shot: { src: '/apps/shelf-screen.png', width: 2080, height: 660, alt: 'Mac clipboard history shown as cards with search and filters' },
    steps: [
      ['Copy anything', 'Shelf keeps text, links, colours, pictures and files.'],
      ['Open the history', 'Rest the pointer on the notch or press Control Command V. A Mac without a notch gets one drawn at the top of the screen.'],
      ['Paste it again', 'Search, pick a card with a click or Command 1 to 9, or select several and paste them together.'],
    ],
    faq: [
      ['Is my clipboard history private?', 'It stays on your Mac and is not yet encrypted. Items password managers mark as secret are never saved.'],
      ['Does it work without a notch?', 'Yes. Shelf draws a small black notch at the top centre of the screen.'],
      ['Is Shelf free?', 'It is free while in beta. A one-time purchase is planned later.'],
    ],
  },
  squeeze: {
    seoTitle: 'Compress PDF to a Specific Size on Mac: Squeeze ($24 once)',
    description: 'Set a size like 2 MB and Squeeze compresses your PDF, photo or video to fit, on your Mac. No upload, no subscription. Free for 15 files.',
    heading: 'Compress a PDF to a specific size on Mac',
    shot: { src: '/apps/squeeze-dark.png', width: 1440, height: 1104, alt: 'Squeeze window showing files before and after with the space saved' },
    steps: [
      ['Set the size', 'Pick 1, 2, 5, 10 or 25 MB, or type your own.'],
      ['Drop your files', 'PDFs, photos, videos or whole folders.'],
      ['Send the small copy', 'It is saved next to the original, or in a folder you choose.'],
    ],
    faq: [
      ['Are my files uploaded?', 'No. Everything happens on your Mac.'],
      ['Does a PDF keep its text?', 'When recompressing pictures is enough, yes. For very small limits pages become pictures, and Squeeze says so.'],
      ['What does Squeeze cost?', '$24 once, no subscription. The download is a free trial of 15 files. Buy it from the page: your license key arrives by email, and the launch offer (20% off) is applied for you.'],
    ],
  },
  murmur: {
    seoTitle: 'Mac Dictation App Without a Subscription: Murmur ($29 once)',
    description: 'Offline dictation for Mac with a one-time price. On-device speech recognition in English and German, pasted into any app. 7-day free trial.',
    heading: 'Offline Mac dictation without a subscription',
    shot: { src: '/apps/murmur-dark.png', width: 600, height: 580, alt: 'Murmur panel with language choice and Start Dictating button' },
    steps: [
      ['Allow microphone, speech and Accessibility', 'Accessibility is needed to paste the text for you.'],
      ['Press Option Command D', 'Speak normally.'],
      ['Press it again', 'The text is pasted where your cursor is.'],
    ],
    faq: [
      ['Does my voice leave my Mac?', 'No. Murmur only uses on-device recognition. If your Mac has none for a language, it will not send audio elsewhere.'],
      ['What does Murmur cost?', '$29 once, no subscription. The download is a 7-day free trial. Buy it from the page: your license key arrives by email, and the launch offer (20% off) is applied for you.'],
    ],
  },
  closeup: {
    seoTitle: 'Screen Recorder with Auto Zoom for Mac: Closeup ($29 once)',
    description: 'A simple Mac screen recorder that zooms in on your clicks. One-time price, no subscription. 7-day free trial.',
    heading: 'A screen recorder that zooms on clicks',
    shot: { src: '/apps/closeup-dark.png', width: 600, height: 556, alt: 'Closeup panel with Start Recording button' },
    steps: [
      ['Allow screen recording', 'macOS asks once.'],
      ['Record', 'Click around as you normally would.'],
      ['Stop and save', 'Closeup renders the zooms and saves the video.'],
    ],
    faq: [
      ['Which Macs does it need?', 'macOS 15 or later.'],
      ['Does it record sound?', 'This beta is for silent screen demos.'],
      ['What does Closeup cost?', '$29 once, no subscription. The download is a 7-day free trial. Buy it from the page: your license key arrives by email, and the launch offer (20% off) is applied for you.'],
    ],
  },
  snapmark: {
    seoTitle: 'Screenshot Markup Tool for Mac: Snapmark ($19 once)',
    description: 'Capture part of your Mac screen, add arrows and boxes, pixelate private details, then copy or save.',
    heading: 'Mark up screenshots on Mac',
    shot: { src: '/apps/snapmark-dark.png', width: 1720, height: 1264, alt: 'Snapmark editor with an arrow and a box on a screenshot' },
    steps: [
      ['Press Option Command S', 'Drag over the part you want.'],
      ['Mark it up', 'Add arrows and boxes, or pixelate details.'],
      ['Copy or save', 'Paste it straight into a chat or email.'],
    ],
    faq: [
      ['Is pixelating safe for secrets?', 'It hides text from view. For passwords and other secrets, crop them out instead.'],
      ['What does Snapmark cost?', '$19 once, no subscription. The download is a 7-day free trial. Buy it from the page: your license key arrives by email, and the launch offer (20% off) is applied for you.'],
    ],
  },
  filed: {
    seoTitle: 'Rename Scanned Receipts Automatically on Mac: Filed ($19 once)',
    description: 'Filed reads receipts and invoices on your Mac and suggests file names with date, sender and amount.',
    heading: 'Rename receipts and invoices automatically',
    shot: { src: '/apps/filed-dark.png', width: 1400, height: 1024, alt: 'Filed window with suggested names for two receipts' },
    steps: [
      ['Drop files', 'PDFs or photos of receipts.'],
      ['Check the names', 'Edit anything that was read wrongly.'],
      ['Rename', 'Files are renamed in place and nothing is overwritten.'],
    ],
    faq: [
      ['Is it always right?', 'No. Check every name before you rename.'],
      ['Are my receipts uploaded?', 'No. The text is read on your Mac.'],
      ['What does Filed cost?', '$19 once, no subscription. The download is a 7-day free trial. Buy it from the page: your license key arrives by email, and the launch offer (20% off) is applied for you.'],
    ],
  },
  belegfach: {
    seoTitle: 'XRechnung öffnen am Mac: Belegfach, Viewer und Ablage (€39)',
    description: 'XRechnung und ZUGFeRD am Mac öffnen, nach Lieferant ablegen und als CSV exportieren. Offline, einmalig 39 €, 7 Tage testen.',
    heading: 'XRechnung und ZUGFeRD am Mac öffnen',
    shot: { src: '/apps/belegfach-dark.png', width: 1560, height: 984, alt: 'Belegfach table of filed e-invoices with supplier, date and amount' },
    steps: [
      ['Drop invoices', 'XML files or ZUGFeRD PDFs.'],
      ['They are read and filed', 'A copy goes into a folder by year and supplier.'],
      ['Export', 'Save the list as CSV for your bookkeeping.'],
    ],
    faq: [
      ['Is this a GoBD-compliant archive?', 'No. Belegfach is not certified. Ask your tax adviser how you must keep invoices.'],
      ['Which language is the app?', 'German.'],
      ['What does Belegfach cost?', '€39 once, no subscription. The download is a 7-day free trial. Buy it from the page: your license key arrives by email, and the launch offer (20% off) is applied for you.'],
    ],
  },
  pause: {
    seoTitle: 'Free Break Reminder for Mac: Pause',
    description: 'A free menu bar break reminder for Mac that covers the screen with a countdown.',
    heading: 'A free break reminder for Mac',
    shot: { src: '/apps/pause-dark.png', width: 600, height: 700, alt: 'Pause panel with work and break lengths' },
    steps: [
      ['Pick your rhythm', 'Choose how long to work and how long to rest.'],
      ['Carry on', 'Pause waits in the menu bar.'],
      ['Take the break', 'The screen dims with a countdown. You can skip it.'],
    ],
    faq: [
      ['Does it count time when I am away?', 'No. It starts again after you have been idle.'],
      ['Is Pause free?', 'Yes, it is free.'],
    ],
  },
  thock: {
    seoTitle: 'Free Mechanical Keyboard Sounds for Mac: Thock',
    description: 'Free keyboard sound app for Mac. Three sounds, a volume slider, and it never reads what you type.',
    heading: 'Mechanical keyboard sounds for Mac',
    shot: { src: '/apps/thock-dark.png', width: 600, height: 588, alt: 'Thock panel with sound choice and volume' },
    steps: [
      ['Allow Accessibility', 'Needed to notice that a key was pressed.'],
      ['Pick a sound', 'Thock, Click or Soft.'],
      ['Type', 'Switch it off any time from the menu bar.'],
    ],
    faq: [
      ['Does it record what I type?', 'No. It only notices that a key went down.'],
      ['Is Thock free?', 'Yes, it is free.'],
    ],
  },
  ringlog: {
    seoTitle: 'FRITZ!Box Anrufliste auf dem Mac: Ringlog (Free Beta)',
    description: 'See your FRITZ!Box call list on your Mac, including missed calls. Free beta, app in German.',
    heading: 'Your FRITZ!Box call list on Mac',
    shot: { src: '/apps/ringlog-dark.png', width: 1320, height: 1024, alt: 'Ringlog table of incoming, outgoing and missed calls' },
    steps: [
      ['Enter your box address and login', 'Usually fritz.box.'],
      ['Load the calls', 'The list comes straight from your router.'],
      ['Filter', 'Show only missed calls.'],
    ],
    faq: [
      ['Is this from AVM?', 'No. Ringlog is not made or endorsed by AVM.'],
      ['Is it tested with every FRITZ!Box?', 'Not yet. It is an early beta, so tell me if your model does not work.'],
      ['Is Ringlog free?', 'Yes, it is free.'],
    ],
  },
};
