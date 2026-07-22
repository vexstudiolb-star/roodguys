import type { Metadata } from "next";
import { images, site } from "./site";

export const SITE_URL = site.url;

export const defaultKeywords = [
  "commercial roofing Sacramento",
  "commercial roof repair Sacramento",
  "flat roof contractor Northern California",
  "commercial roof coatings",
  "TPO roofing contractor",
  "commercial leak repair",
  "multi-family roofing",
  "healthcare roofing OSHPD",
  "structural roof repair",
  "Bay Area commercial roofing",
  "Roof Guys",
  "CSLB 625052",
] as const;

type CreateMetadataOptions = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
};

export function createMetadata({
  title,
  description,
  path,
  image = images.hero,
  imageAlt,
  keywords = [...defaultKeywords],
}: CreateMetadataOptions): Metadata {
  const canonical = `${SITE_URL}${path}`;
  const pageTitle =
    path === "/"
      ? `${site.name} | Commercial Roofing Sacramento & Bay Area`
      : title;
  const ogTitle =
    path === "/" ? pageTitle : `${title} | ${site.name}`;

  return {
    title: path === "/" ? { absolute: pageTitle } : title,
    description,
    keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: site.name,
      title: ogTitle,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt ?? ogTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    "@id": `${SITE_URL}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    image: images.hero,
    description: site.description,
    telephone: site.phoneHref.replace("tel:", ""),
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.streetAddress,
      addressLocality: site.city,
      addressRegion: site.state,
      postalCode: site.zip,
      addressCountry: site.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Sacramento Valley" },
      { "@type": "AdministrativeArea", name: "Bay Area" },
      { "@type": "State", name: "California" },
    ],
    foundingDate: String(site.foundingYear),
    priceRange: "$$",
    knowsAbout: [
      "Commercial Roofing",
      "Roof Coatings",
      "Flat Roof Repair",
      "Healthcare Roofing",
      "Structural Roof Repair",
    ],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: `California Contractor License #${site.license}`,
    },
    sameAs: [],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: site.name,
    description: site.description,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-US",
  };
}

export function serviceSchema(service: {
  title: string;
  summary: string;
  slug: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: `${SITE_URL}/services/${service.slug}`,
    image: service.image,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: {
      "@type": "AdministrativeArea",
      name: site.region,
    },
    serviceType: service.title,
  };
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function contactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${site.name}`,
    url: `${SITE_URL}/contact`,
    description: `Request a commercial roofing quote from ${site.name}.`,
    mainEntity: { "@id": `${SITE_URL}/#organization` },
  };
}
