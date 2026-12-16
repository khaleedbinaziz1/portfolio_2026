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
};
