import {
  getBreadcrumbSchema,
  getDwarkaDarshanTripSchema,
  SITE_URL,
} from "@/utils/seoStructuredData";

export const metadata = {
  title: "Dwarka Darshan Tour (8 Sacred Places) | Dwarka Pilgrimage Service",
  description:
    "Complete 8 places Dwarka Darshan tour & Dwarka pilgrimage service in Gujarat: Nageshwar Jyotirling, Bet Dwarka, Gopi Talab, Rukmini Temple, Shivrajpur Blue Flag Beach, and Bhadkeshwar Mahadev. Auto Riksha & 4-Wheeler Car available daily.",
  keywords: [
    "Dwarka",
    "Dwarka pilgrimage service",
    "Dwarka tour service in Gujarat",
    "Dwarka Riksha",
    "Dwarkesh Riksha",
    "Dwarka Tour Service",
    "Dwarkesh Riksha Service",
    "Dwarka local sightseeing",
    "Dwarka 8 sacred places pilgrimage",
    "Dwarka temple tour Gujarat",
    "Ashokbhai Chavda",
    "Ashokbhai Chavda Dwarka",
    "Dwarka Darshan",
    "Dwarka 8 places tour",
    "Nageshwar Jyotirling Riksha",
    "Bet Dwarka auto rickshaw tour",
    "Shivrajpur Beach Rickshaw Dwarka",
    "Gopi Talab Dwarka tour",
    "Rukmini temple tour Dwarka",
    "Bhadkeshwar Mahadev Dwarka",
    "Dwarka Darshan tour timings",
    "Dwarka Darshan package price",
  ],
  alternates: {
    canonical: "/dwarka-darshan",
  },
  openGraph: {
    title: "Dwarka Darshan Tour (8 Sacred Places) | Dwarkesh Riksha",
    description:
      "Visit all 8 sacred places in Dwarka with local expert guide Ashokbhai Chavda. Nageshwar Jyotirling, Bet Dwarka, Gopi Talab, Rukmini Temple, Shivrajpur Beach, and more. Auto Rickshaws and 4-Wheeler Cars available.",
    url: `${SITE_URL}/dwarka-darshan`,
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
        alt: "Dwarka Darshan 8 Sacred Places Tour - Dwarkesh Riksha",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dwarka Darshan Tour (8 Sacred Places) | Dwarkesh Riksha",
    description:
      "Visit all 8 sacred places in Dwarka with local expert guide Ashokbhai Chavda. Auto Rickshaws and 4-Wheeler Cars available.",
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function DwarkaDarshanLayout({ children }) {
  const breadcrumb = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Dwarka Darshan", url: "/dwarka-darshan" },
  ]);
  const tripSchema = getDwarkaDarshanTripSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(tripSchema),
        }}
      />
      {children}
    </>
  );
}
