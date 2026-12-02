import { getBreadcrumbSchema, SITE_URL } from "@/utils/seoStructuredData";

export const metadata = {
  title: "Contact Ashokbhai Chavda | Dwarka Pilgrimage & Tour Service",
  description:
    "Contact Dwarkesh Riksha — Dwarka Pilgrimage & Tour Service in Gujarat directly with Ashokbhai Chavda. Stand location: Teen Batti Chowk, Dwarka, Gujarat. Call or WhatsApp +91 99981 51725 for instant tour booking.",
  keywords: [
    "Dwarka",
    "Dwarka pilgrimage service contact",
    "Dwarka tour service in Gujarat booking",
    "Dwarka Gujarat tour guide contact",
    "Dwarka Teen Batti Chowk riksha",
    "Dwarka Riksha",
    "Dwarkesh Riksha",
    "Dwarka Tour Service",
    "Dwarkesh Riksha Service",
    "Ashokbhai Chavda",
    "Ashokbhai Chavda Dwarka",
    "Contact Dwarkesh Riksha",
    "Dwarka rickshaw stand contact number",
    "Ashokbhai Chavda Dwarka phone number",
    "Teen Batti Chowk Dwarka tour contact",
    "Dwarka tour booking WhatsApp",
    "Dwarka taxi contact number",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact & WhatsApp Booking | Dwarkesh Riksha Dwarka",
    description:
      "Direct WhatsApp and phone booking with Ashokbhai Chavda at Teen Batti Chowk, Dwarka. Call or WhatsApp +91 99981 51725 for instant tour booking.",
    url: `${SITE_URL}/contact`,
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
        alt: "Contact Dwarkesh Riksha Dwarka",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact & WhatsApp Booking | Dwarkesh Riksha Dwarka",
    description:
      "Direct WhatsApp and phone booking with Ashokbhai Chavda at Teen Batti Chowk, Dwarka. Call +91 99981 51725.",
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function ContactLayout({ children }) {
  const breadcrumb = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Contact Us", url: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb),
        }}
      />
      {children}
    </>
  );
}
