import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientBody from "./ClientBody";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hundedagene - Feelgood-roman av Reidun Kristine Vålberg",
  description: "Er det mulig å bli lykkeligere med en hund enn med en mann? Les om Andrine og hunden Pysa i denne varme og humoristiske feelgood-romanen av Reidun Kristine Vålberg.",
  keywords: [
    "Hundedagene",
    "Reidun Kristine Vålberg",
    "feelgood-roman",
    "norsk roman",
    "bok om hund",
    "romantikk",
    "hverdagsdrama",
    "norsk litteratur",
    "ny bok",
    "bokutgivelse"
  ],
  authors: [{ name: "Reidun Kristine Vålberg" }],
  creator: "Reidun Kristine Vålberg",
  publisher: "Forfatterskolen",
  openGraph: {
    title: "Hundedagene - Feelgood-roman av Reidun Kristine Vålberg",
    description: "Er det mulig å bli lykkeligere med en hund enn med en mann? Les om Andrine og hunden Pysa i denne varme og humoristiske feelgood-romanen.",
    url: "https://hundedagene.no",
    siteName: "Hundedagene",
    locale: "nb_NO",
    type: "book",
    images: [
      {
        url: "https://ugc.same-assets.com/Lfj83MUQ17whcGoHpzVqybDGBgsZSbGS.jpeg",
        width: 1200,
        height: 1600,
        alt: "Hundedagene - bokcover av Reidun Kristine Vålberg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hundedagene - Feelgood-roman av Reidun Kristine Vålberg",
    description: "Er det mulig å bli lykkeligere med en hund enn med en mann? En varm og humoristisk feelgood-roman om Andrine og hunden Pysa.",
    images: ["https://ugc.same-assets.com/Lfj83MUQ17whcGoHpzVqybDGBgsZSbGS.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "books",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="no" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <Script
          crossOrigin="anonymous"
          src="//unpkg.com/same-runtime/dist/index.global.js"
        />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <ClientBody>{children}</ClientBody>
      </body>
    </html>
  );
}
