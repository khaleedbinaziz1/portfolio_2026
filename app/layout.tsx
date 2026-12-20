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
    default: "Mac Apps You Buy Once | Khaled Bin Aziz",
    template: "%s | Khaled Bin Aziz",
  },
  description: "Mac apps with a one-time price: compress files, dictate offline, record zooming demos, file e-invoices. Free trial, no subscription.",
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
    siteName: "Khaled Bin Aziz Mac Apps",
    title: "Mac Apps You Buy Once | Khaled Bin Aziz",
    description: "Mac apps with a one-time price: compress files, dictate offline, record zooming demos, file e-invoices. Free trial, no subscription.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mac Apps You Buy Once | Khaled Bin Aziz",
    description: "Mac apps with a one-time price: compress files, dictate offline, record zooming demos, file e-invoices. Free trial, no subscription.",
    creator: "@khaledbinaziz",
  },
  alternates: {
    canonical: "./",
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#f6f4ef",
  colorScheme: "light",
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
