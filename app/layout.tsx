import type { Metadata } from "next";
import Script from 'next/script';
import { Bricolage_Grotesque, Nunito, Sriracha } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { TOTAL_LEVELS } from './lib/siteData';

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const sriracha = Sriracha({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-sriracha",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Water Match - Free Online Water Sorting Game",
    template: "%s | Water Match",
  },
  description:
    `Play Water Match online. Sort colors across ${TOTAL_LEVELS} browser levels in a calm water sorting challenge.`,
  keywords: [
    "Water Match",
    "water sorting game",
    "color sort puzzle",
    "cup sorting game",
    "online puzzle game",
    "free browser game",
    "water puzzle",
    "sorting game",
    "logic puzzle",
  ],
  authors: [{ name: "Water Match Team" }],
  creator: "Water Match",
  publisher: "Water Match",
  metadataBase: new URL("https://watermatch.online"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Water Match",
    title: "Water Match - Free Online Water Sorting Game",
    description:
      `Sort colors across ${TOTAL_LEVELS} browser levels in a calm water sorting challenge on Water Match.`,
    url: "https://watermatch.online",
  },
  twitter: {
    card: "summary_large_image",
    title: "Water Match - Free Online Water Sorting Game",
    description:
      `A calm cup-sorting puzzle with ${TOTAL_LEVELS} browser levels and a smooth play flow.`,
  },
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
};

function getPublisherId() {
  const raw = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID;
  if (!raw) return '';
  return raw.startsWith('ca-pub-') ? raw : `ca-pub-${raw}`;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const publisherId = getPublisherId();

  return (
    <html lang="en">
      <head>
        {publisherId ? (
          <Script
            id="adsense-script"
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        ) : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Water Match",
              url: "https://watermatch.online",
              description:
                `Free online water sorting game with ${TOTAL_LEVELS} browser levels.`,
            }),
          }}
        />
      </head>
      <body className={`${nunito.variable} ${bricolage.variable} ${sriracha.variable}`}>
        <Header />
        <main className="site-main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
