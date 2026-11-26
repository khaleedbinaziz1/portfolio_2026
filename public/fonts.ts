import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';

// Display + body — precise neo-grotesk
export const geist = Geist({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-geist',
  display: 'swap',
});

// Micro labels, metadata, ASCII rendering
export const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-geist-mono',
  display: 'swap',
});

// Editorial italic accents
export const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
});

// Legacy aliases (resources pages read `.variable` from these)
export const jetbrainsMono = geistMono;
export const spaceGrotesk = geist;
export const inter = geist;
export const playfair = instrumentSerif;
export const plexMono = geistMono;
export const plexSerif = instrumentSerif;
export const plexSans = geist;
