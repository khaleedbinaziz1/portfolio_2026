import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./site.css";
import "./home.css";
import { personalInfo } from "@/data/personal";
import StructuredData from "@/components/StructuredData";
import { geist, geistMono, instrumentSerif } from "@/public/fonts";

const { siteUrl } = personalInfo;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Khaled Bin Aziz | Mac Apps for Everyday Annoyances",
    template: "%s | Khaled Bin Aziz",
  },
  description: "Small Mac apps that do one job: compress files, dictate offline, record demos, free up disk space and more. Free or with a free trial.",
  keywords: ['Mac apps', 'clipboard manager for Mac', 'MacBook notch app', 'meeting reminder for Mac', 'move apps to external drive', 'web app developer', 'AI developer', 'hire a developer', 'SaaS MVP development', 'AI chatbot development', 'AI agent development', 'ChatGPT integration', 'Claude integration', 'full-stack developer', 'Next.js developer', 'React developer', 'Node.js developer', 'e-commerce development', 'booking system development', 'payment integration', 'Stripe integration', 'fix bugs', 'fix vibe coded app', 'freelance developer', 'remote developer', 'idea to launch', 'Khaled Bin Aziz'],
  authors: [{ name: "Khaled Bin Aziz", url: "https://github.com/khaleedbinaziz1" }],
  creator: "Khaled Bin Aziz",
  publisher: "Khaled Bin Aziz",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "googled276d36e0a80a7d5",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Khaled Bin Aziz Portfolio",
    title: "Khaled Bin Aziz | Mac Apps for Everyday Annoyances",
    description: "Small Mac apps that do one job: compress files, dictate offline, record demos, free up disk space and more. Free or with a free trial.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Khaled Bin Aziz | Mac Apps for Everyday Annoyances",
    description: "Small Mac apps that do one job: compress files, dictate offline, record demos, free up disk space and more. Free or with a free trial.",
    creator: "@khaledbinaziz",
  },
  alternates: {
    canonical: "./",
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#0b0b0a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
