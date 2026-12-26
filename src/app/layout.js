import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { BookingProvider } from "@/context/BookingContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import FloatingActions from "@/components/FloatingActions";
import PageLoader from "@/components/PageLoader";
import {
  getBusinessSchema,
  getWebSiteSchema,
  getFaqSchema,
  getDwarkaDarshanTripSchema,
  SITE_URL,
} from "@/utils/seoStructuredData";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dwarkesh Riksha | Dwarka Pilgrimage & Tour Service in Gujarat",
    template: "%s | Dwarkesh Riksha - Dwarka Tour Service",
  },
  description:
    "Official Dwarkesh Riksha — trusted Dwarka Pilgrimage Service & Dwarka Tour Service in Gujarat by Ashokbhai Chavda (Teen Batti Chowk, Dwarka). Complete 8 sacred places Dwarka Darshan & Somnath coastal tour by Auto Riksha & 4-Wheeler Car. Direct WhatsApp booking.",
  keywords: [
    "Dwarka",
    "Dwarka pilgrimage service",
    "Dwarka tour service in Gujarat",
    "Dwarka Tour Service",
    "Dwarkesh Riksha",
    "Dwarka Riksha",
    "Dwarkesh Riksha Service",
    "Dwarka Riksha Service",
    "Devbhumi Dwarka tour",
    "Dwarka Gujarat tour package",
    "Dwarka pilgrimage tour",
    "Dwarka sightseeing service",
    "Dwarka temple darshan tour",
    "Gujarat pilgrimage tour",
    "Saurashtra pilgrimage tour",
    "Ashokbhai Chavda",
    "Ashokbhai Chavda Dwarka",
    "Dwarkesh Riksha Tour",
    "Dwarkesh Riksha Teen Batti Chowk",
    "Dwarka Darshan Auto Riksha",
    "Dwarka auto rickshaw tour",
    "Best rickshaw service in Dwarka",
    "Dwarka railway station pickup rickshaw",
    "Dwarka Darshan 8 Places",
    "Teen Batti Chowk Dwarka",
    "Dwarka Darshan Tour Package",
    "Somnath Darshan Riksha",
    "Dwarka Somnath pilgrimage package",
    "Nageshwar Bet Dwarka Tour",
    "Bet Dwarka Sudarshan Setu tour",
    "Shivrajpur Beach Rickshaw Dwarka",
    "Dwarka Darshan taxi booking",
    "Dwarka local tour travels",
    "Dwarka darshan car rental",
    "dwarkadarshantour.com",
    "द्वारका दर्शन",
    "द्वारका तीर्थ यात्रा",
    "દ્વારકા દર્શન રીક્ષા",
    "દ્વારકા ટૂર",
    "દ્વારકા યાત્રા",
    "અશોકભાઈ ચાવડા દ્વારકા",
  ],
  authors: [{ name: "Ashokbhai Chavda - Dwarkesh Riksha", url: SITE_URL }],
  creator: "Ashokbhai Chavda",
  publisher: "Dwarkesh Riksha",
  formatDetection: {
    telephone: true,
    address: true,
    email: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Dwarkesh Riksha | Dwarka & Somnath Darshan Tour Service",
    description:
      "Complete Dwarka Darshan (8 sacred places) & Somnath coastal tour. Auto Riksha & 4-Wheeler Car available as per family size. Direct booking with Ashokbhai Chavda at Teen Batti Chowk, Dwarka.",
    url: SITE_URL,
    siteName: "Dwarkesh Riksha",
    locale: "en_IN",
    alternateLocale: ["hi_IN", "gu_IN"],
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        secureUrl: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Dwarkesh Riksha - Dwarka & Somnath Darshan Tour Service",
        type: "image/jpeg",
      },
      {
        url: "/logo.webp",
        secureUrl: `${SITE_URL}/logo.webp`,
        width: 1024,
        height: 1024,
        alt: "Dwarkesh Riksha Official Logo",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dwarkesh Riksha | Dwarka & Somnath Darshan Tour Service",
    description:
      "Complete 8 sacred places Dwarka Darshan & Somnath tour by Auto Riksha and 4-Wheeler Car. Teen Batti Chowk, Dwarka. Book on WhatsApp.",
    images: [`${SITE_URL}/og-image.jpg`],
  },
  verification: {
    other: {
      "msvalidate.01": "8CA0B8636020035C1FAD4EF19EE7540D",
    },
  },
  other: {
    "geo.region": "IN-GJ",
    "geo.placename": "Dwarka, Gujarat, India",
    "geo.position": "22.2442;68.9685",
    "ICBM": "22.2442, 68.9685",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  manifest: "/manifest.webmanifest",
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
  category: "travel",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#d97706",
};

export default function RootLayout({ children }) {
  const businessSchema = getBusinessSchema();
  const websiteSchema = getWebSiteSchema();
  const faqSchema = getFaqSchema();
  const dwarkaTripSchema = getDwarkaDarshanTripSchema();

  return (
    <html lang="en">
      <head>
        {/* Core Structured Data for SEO, GEO, AEO & AI Search Engines */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessSchema),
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
            __html: JSON.stringify(faqSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(dwarkaTripSchema),
          }}
        />
        <link
          rel="preload"
          as="image"
          href="/hero-section/1.webp"
          type="image/webp"
          fetchPriority="high"
        />
      </head>
      <body>
        <LanguageProvider>
          <BookingProvider>
            <PageLoader />
            <Navbar />
            <main style={{ minHeight: "80vh" }}>{children}</main>
            <Footer />
            <BookingModal />
            <FloatingActions />
          </BookingProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
