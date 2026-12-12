import type { Metadata } from "next";
import { Noto_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { RESERVATIONS } from "@/lib/stay";
import WhatsAppButton from "@/components/WhatsAppButton";
import OfflineSupport from "@/components/OfflineSupport";

const bodyFont = Noto_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const displayFont = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal"],
});

const DESCRIPTION =
  "A 70-room resort set among the vineyards of Nashik, dedicated to the art of living well. Rooms, dining, wellness and weddings.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bon Vivant Lifestyle Resort & Spa, Nashik",
    template: "%s | Bon Vivant",
  },
  description: DESCRIPTION,
  openGraph: { siteName: SITE_NAME, locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image" },
};

// Hotel details for search engines. Add the street address and price range once
// the resort confirms them.
const HOTEL = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: SITE_NAME,
  url: SITE_URL,
  description: DESCRIPTION,
  image: `${SITE_URL}/hero-poster.jpg`,
  numberOfRooms: 70,
  telephone: RESERVATIONS.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nashik",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${displayFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <WhatsAppButton />
        <OfflineSupport />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(HOTEL).replace(/</g, "\\u003c"),
          }}
        />
        <Analytics />
      </body>
    </html>
  );
}
