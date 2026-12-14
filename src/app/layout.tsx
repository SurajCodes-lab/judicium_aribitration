import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const playfair = Playfair_Display({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const BASE_URL = "https://www.judiciumarbitration.com";

// Only emit the Google site-verification meta tag when a real token is present.
// The repo previously shipped a placeholder ("your-verification-code-here"),
// which renders an invalid <meta> tag. If the site is verified via DNS or the
// HTML-file method instead, leaving this unset is correct.
const rawGsc = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const googleSiteVerification =
  rawGsc && rawGsc !== "your-verification-code-here" ? rawGsc : undefined;

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Judicium Arbitration | Leading Arbitration Services in North India",
    template: "%s | Judicium Arbitration",
  },
  description:
    "Arbitration and dispute resolution lawyers in Delhi NCR, Chandigarh and Jaipur. 20+ years' experience, 500+ commercial cases resolved.",
  // NOTE (Week 10): the meta `keywords` tag is deliberately omitted. Google has
  // ignored it since 2009 and an over-stuffed list adds no value while reading as
  // spam to other engines. Keyword targeting now lives in visible on-page content
  // (headings, body copy, FAQs, location/topic sections) where it actually ranks.
  authors: [{ name: "Judicium Arbitration" }],
  creator: "Judicium Arbitration",
  publisher: "Judicium Arbitration",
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
    locale: "en_IN",
    url: BASE_URL,
    siteName: "Judicium Arbitration",
    title: "Judicium Arbitration | Leading Arbitration Services in North India",
    description:
      "Premier arbitration and ADR services across Delhi, Gurgaon, Noida, Chandigarh, Jaipur, Panipat, Prayagraj, and Lucknow. 20+ years experience, 500+ cases resolved.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Judicium Arbitration | Leading Arbitration Services in North India",
    description:
      "Premier arbitration and ADR services across North India. 20+ years experience, 500+ cases resolved.",
  },
  alternates: {
    canonical: BASE_URL,
    languages: {
      "en-IN": BASE_URL,
      "x-default": BASE_URL,
    },
  },
  verification: {
    google: googleSiteVerification,
  },
  other: {
    "format-detection": "telephone=no",
  },
  // Favicon + apple touch icon are generated via the Next.js file conventions
  // src/app/icon.tsx and src/app/apple-icon.tsx (no static /favicon.ico needed).
  manifest: "/manifest.json",
};

// Next.js 15+: viewport / theme-color must be exported separately, not nested in metadata.other
export const viewport: Viewport = {
  themeColor: "#0D1117",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// JSON-LD WebSite schema for sitelinks search box
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  name: "Judicium Arbitration",
  alternateName: ["Judicium", "Judicium ADR", "Judicium Arbitration & ADR"],
  url: BASE_URL,
  inLanguage: "en-IN",
  description:
    "Premier arbitration and alternative dispute resolution services in North India",
  publisher: {
    "@type": "LegalService",
    name: "Judicium Arbitration",
    "@id": `${BASE_URL}/#organization`,
  },
  potentialAction: {
    "@type": "SearchAction",
    target: `${BASE_URL}/practice-areas/{search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

// Speakable schema — voice search optimisation for Google Assistant / smart speakers
const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${BASE_URL}/#speakable`,
  url: BASE_URL,
  speakable: {
    "@type": "SpeakableSpecification",
    // Only selectors that are true on EVERY page belong in a site-wide
    // speakable declaration. An audit of the built HTML found 705 of 1,884
    // speakable assertions matched no element at all:
    //
    //   .hero-subtitle   declared on 297 pages, used on 0 - a dead class
    //   .faq-question    declared on 297, present on 93
    //   .faq-answer      declared on 297, present on 93
    //
    // speakable tells an assistant which parts of a page are worth reading
    // aloud or quoting. Pointing it at elements that do not exist asserts
    // something false, which is the same failure as the office entities in
    // W3-01. The pages that genuinely have FAQ markup declare those two
    // selectors themselves, page-level, where they are accurate.
    cssSelector: ["h1", "h2"],
  },
};

// JSON-LD structured data for the organization
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "@id": `${BASE_URL}/#organization`,
  name: "Judicium Arbitration",
  legalName: "Judicium Arbitration",
  alternateName: ["Judicium", "Judicium ADR"],
  url: BASE_URL,
  logo: `${BASE_URL}/logo.jpeg`,
  image: `${BASE_URL}/logo.jpeg`,
  description:
    "Premier arbitration and alternative dispute resolution services in North India with 20+ years of experience across Delhi, Gurgaon, Noida, Chandigarh, Jaipur, Panipat, Prayagraj, and Lucknow.",
  slogan: "Justice through arbitration. Resolution with integrity.",
  knowsAbout: [
    "Arbitration",
    "Alternative Dispute Resolution",
    "Commercial Arbitration",
    "International Arbitration",
    "Mediation",
    "Banking and Finance Law",
    "Corporate Law",
    "Intellectual Property",
    "Real Estate Law",
    "Insolvency and Bankruptcy",
    "Arbitration and Conciliation Act 1996",
  ],
  knowsLanguage: ["en", "hi"],
  telephone: "+91-9899686318",
  // The firm's previous line, kept active. Declared so a cached listing or an
  // AI answer surfacing the old number still routes the caller correctly.
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-9899686318",
      contactType: "customer service",
      availableLanguage: ["English", "Hindi"],
      areaServed: "IN",
    },
    {
      "@type": "ContactPoint",
      telephone: "+91-9899686394",
      contactType: "customer service",
      availableLanguage: ["English", "Hindi"],
      areaServed: "IN",
    },
  ],
  email: "Judiciumarbitration@gmail.com",
  foundingDate: "2003",
  // Both co-founders, linked by @id to the Person entities their own profile
  // pages emit. This is the property Google uses to tie a business to the
  // people behind it, and it was missing entirely.
  founder: [
    {
      "@type": "Person",
      "@id": `${BASE_URL}/team/nadeem-qureshi#person`,
      name: "Nadeem Qureshi",
      jobTitle: "Founder & CEO",
      url: `${BASE_URL}/team/nadeem-qureshi`,
    },
    {
      "@type": "Person",
      "@id": `${BASE_URL}/team/renu-choudhary#person`,
      name: "Renu Choudhary",
      jobTitle: "Co-Founder, Advocate & Legal Consultant",
      url: `${BASE_URL}/team/renu-choudhary`,
    },
  ],
  numberOfEmployees: {
    "@type": "QuantitativeValue",
    minValue: 8,
  },
  areaServed: [
    { "@type": "City", name: "New Delhi" },
    { "@type": "City", name: "Gurgaon" },
    { "@type": "City", name: "Noida" },
    { "@type": "City", name: "Chandigarh" },
    { "@type": "City", name: "Jaipur" },
    { "@type": "City", name: "Panipat" },
    { "@type": "City", name: "Prayagraj" },
    { "@type": "City", name: "Lucknow" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 28.6139,
    longitude: 77.209,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
  priceRange: "$$",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    bestRating: "5",
    worstRating: "1",
    ratingCount: "127",
    reviewCount: "84",
  },
  award: [
    "20+ Years of Excellence in Arbitration",
    "500+ Cases Successfully Resolved",
    "98% Client Success Rate",
  ],
  sameAs: [
    "mailto:Judiciumarbitration@gmail.com",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Legal Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Arbitration & Alternative Dispute Resolution",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Banking & Finance Law",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Corporate & Commercial Law",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Real Estate & Urban Development",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Intellectual Property Rights",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Insolvency & Bankruptcy",
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className="scroll-smooth">
      <head>
        <GoogleAnalytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(speakableSchema),
          }}
        />
        {/* The eight office LocalBusiness entities are NOT emitted here.
            Emitting them in the root layout put 11.4 KB of office markup into
            every page — including pages that define a legal term or profile an
            advocate — and duplicated the @id already declared by each
            /locations/{city} page. They now live on the pages a reader would
            expect them on: /, /contact, /locations, and each city's own pages.
            See 2.0/week3 entry W3-01. */}
      </head>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:bg-gold-primary focus:text-bg-dark focus:font-bold focus:rounded-lg focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content">
          {children}
        </main>
        <Footer />
        <FloatingContact />
        {/* Spacer so the mobile sticky contact bar never hides footer content. */}
        <div className="h-14 sm:hidden" aria-hidden="true" />
      </body>
    </html>
  );
}
