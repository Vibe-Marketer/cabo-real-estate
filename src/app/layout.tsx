import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  getRealEstateAgentSchema,
  getWebsiteSchema,
  getLocalBusinessSchema,
} from "@/lib/schema";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const SITE_URL = "https://enriquevazquez.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A1628",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Enrique Vazquez | Luxury Real Estate in Los Cabos",
    template: "%s | Enrique Vazquez - Los Cabos Real Estate",
  },
  description:
    "Discover luxury real estate in Los Cabos with Enrique Vazquez. Exclusive beachfront villas, condos, and investment properties in Cabo San Lucas and San Jose del Cabo. Your trusted guide to paradise.",
  keywords: [
    "Cabo San Lucas real estate",
    "Los Cabos luxury properties",
    "Cabo beachfront villas",
    "San Jose del Cabo homes",
    "Mexico luxury real estate",
    "Cabo investment property",
    "Los Cabos condos for sale",
    "Baja California Sur real estate",
    "Cabo San Lucas realtor",
    "Enrique Vazquez realtor",
    "Oceanside Realty Group",
    "Los Cabos real estate agent",
  ],
  authors: [{ name: "Enrique Vazquez" }],
  creator: "Enrique Vazquez",
  publisher: "Oceanside Realty Group",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Enrique Vazquez | Luxury Real Estate in Los Cabos",
    title: "Enrique Vazquez | Luxury Real Estate in Los Cabos",
    description:
      "Discover luxury real estate in Los Cabos with Enrique Vazquez. Exclusive beachfront villas, condos, and investment properties in Cabo San Lucas and San Jose del Cabo.",
    images: [
      {
        url: `${SITE_URL}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Luxury Real Estate in Los Cabos - Enrique Vazquez",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Enrique Vazquez | Luxury Real Estate in Los Cabos",
    description:
      "Discover luxury real estate in Los Cabos. Exclusive beachfront villas, condos, and investment properties in Cabo San Lucas.",
    images: [`${SITE_URL}/images/og-image.jpg`],
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const realEstateAgentSchema = getRealEstateAgentSchema();
  const websiteSchema = getWebsiteSchema();
  const localBusinessSchema = getLocalBusinessSchema();

  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${dmSans.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(realEstateAgentSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="flex min-h-full flex-col font-body">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
