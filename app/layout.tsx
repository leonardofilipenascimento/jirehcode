import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { localBusinessSchema, websiteSchema, faqSchema } from "./lib/structured-data";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jirehcode.com.br"),
  title: {
    default: "JirehCode | Criação de Sites e Sistemas Web em Salvador, BA",
    template: "%s | JirehCode",
  },
  description:
    "Agência de desenvolvimento web em Salvador, BA. Criamos sites, landing pages, sites institucionais e sistemas web sob medida. Orçamento grátis e entrega no prazo.",
  keywords: [
    "criação de sites Salvador",
    "desenvolvimento web Salvador",
    "agência web Salvador",
    "criação de sites Bahia",
    "landing page Salvador",
    "site institucional Salvador",
    "sistemas web sob medida",
    "desenvolvimento de sites",
    "criação de landing page",
    "site profissional Salvador",
    "programador web Salvador",
    "desenvolvimento web Bahia",
    "agência digital Salvador",
    "Next.js",
    "React",
  ],
  authors: [{ name: "JirehCode", url: "https://jirehcode.com.br" }],
  creator: "JirehCode",
  publisher: "JirehCode",
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { canonical: "https://jirehcode.com.br" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://jirehcode.com.br",
    siteName: "JirehCode",
    title: "JirehCode | Criação de Sites e Sistemas Web em Salvador, BA",
    description:
      "Agência de desenvolvimento web em Salvador. Sites, landing pages e sistemas sob medida que geram resultados reais para o seu negócio.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "JirehCode – Desenvolvimento de Sites e Sistemas Web em Salvador",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JirehCode | Criação de Sites e Sistemas Web em Salvador, BA",
    description:
      "Agência de desenvolvimento web em Salvador. Sites, landing pages e sistemas sob medida que geram resultados reais.",
    images: ["/opengraph-image"],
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
  other: {
    "geo.region": "BR-BA",
    "geo.placename": "Salvador",
    "geo.position": "-12.9714;-38.5014",
    ICBM: "-12.9714, -38.5014",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={inter.variable} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>{children}</body>
      <GoogleAnalytics gaId="G-VEEG8W9PTG" />
    </html>
  );
}
