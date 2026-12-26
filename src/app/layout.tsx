import type { Metadata, Viewport } from "next";
import {
  Archivo,
  Bricolage_Grotesque,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Aurora from "@/components/motion/Aurora";
import Preloader from "@/components/motion/Preloader";
import ScrollTimecode from "@/components/ui/ScrollTimecode";
import { SERVICES, SITE } from "@/lib/constants";

// Variable font (wght + wdth) — the display voice is condensed black,
// and the axes stay animatable for kinetic type.
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  axes: ["wdth"],
  display: "swap",
  preload: true,
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  preload: true,
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  alternates: {
    canonical: SITE.url,
  },
  keywords: [
    "AI brand films",
    "AI product ads",
    "AI video production",
    "AI commercial",
    "generative AI video",
    "AI consulting",
    "AI marketing strategy",
    "AI training",
    "AI video production UAE",
    "AI video production Saudi Arabia",
    "Mazin KP",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    url: SITE.url,
    title: SITE.title,
    description: SITE.description,
    siteName: SITE.shortName,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

const AREAS_SERVED = [
  "United Arab Emirates",
  "Saudi Arabia",
  "Oman",
  "Qatar",
  "Kuwait",
  "Bahrain",
  "India",
  "United Kingdom",
  "United States",
];

const siteSchema = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.shortName,
    description: SITE.description,
    inLanguage: "en",
    publisher: { "@id": `${SITE.url}/#person` },
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE.url}/#person`,
    name: SITE.name,
    alternateName: ["Mazin KP", "Mazi"],
    url: SITE.url,
    image: `${SITE.url}/uploads/profile.jpeg`,
    email: `mailto:${SITE.email}`,
    telephone: SITE.phone,
    jobTitle: "AI Content Architect",
    description: SITE.description,
    address: {
      "@type": "PostalAddress",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "College of Engineering Thalassery",
    },
    worksFor: [{ "@type": "Organization", name: "Demand School" }],
    sameAs: [SITE.linkedin, SITE.instagram],
    knowsAbout: [
      "AI Video Production",
      "AI Brand Films",
      "AI Product Advertising",
      "Generative AI",
      "AI Strategy Consulting",
      "Social Media Marketing",
      "AI Education",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE.url}/#service`,
    name: `${SITE.shortName} — AI Brand Films & AI Consulting`,
    url: SITE.url,
    image: `${SITE.url}/opengraph-image`,
    description: SITE.description,
    email: SITE.email,
    telephone: SITE.phone,
    founder: { "@id": `${SITE.url}/#person` },
    address: {
      "@type": "PostalAddress",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    areaServed: AREAS_SERVED.map((name) => ({ "@type": "Country", name })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AI services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
        },
      })),
    },
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${bricolage.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body>
        {/* set theme + preloader classes before paint to avoid flashes */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.theme==='light')document.documentElement.classList.add('light')}catch(e){};try{if(sessionStorage.getItem('mz-preloaded'))document.documentElement.classList.add('preloader-done')}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
        <Providers>
          <Aurora />
          <Preloader />
          <ScrollTimecode />
          {children}
        </Providers>
      </body>
    </html>
  );
}
