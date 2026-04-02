import type { Metadata } from 'next';
import { SITE_CONFIG, FAQ_ITEMS } from './constants';
import type { JsonLdSchema, FAQItem } from '@/types';

interface GenerateMetadataParams {
  title: string;
  description: string;
  path?: string;
  keywords?: string;
  ogImage?: string;
  noIndex?: boolean;
}

/**
 * Generate Next.js metadata for pages
 */
export function generateMetadata({
  title,
  description,
  path = '',
  keywords,
  ogImage,
  noIndex = false,
}: GenerateMetadataParams): Metadata {
  const fullTitle = title === SITE_CONFIG.name ? title : `${title} | ${SITE_CONFIG.name}`;
  const canonicalUrl = `${SITE_CONFIG.url}${path}`;
  const imageUrl = ogImage || `${SITE_CONFIG.url}/og-image.jpg`;

  return {
    title: fullTitle,
    description,
    keywords: keywords || 'mađioničar, magija, rođendani, dečiji rođendani, događaji, Beograd, Srbija',
    authors: [{ name: SITE_CONFIG.author }],
    creator: SITE_CONFIG.author,
    publisher: SITE_CONFIG.name,
    robots: noIndex ? 'noindex, nofollow' : 'index, follow',
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      locale: SITE_CONFIG.locale,
      url: canonicalUrl,
      title: fullTitle,
      description,
      siteName: SITE_CONFIG.name,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}

/**
 * Generate Organization JSON-LD schema
 */
export function generateOrganizationSchema(): JsonLdSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'PerformingGroup',
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.tagline,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/logo.png`,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Beograd',
      addressCountry: 'RS',
    },
    sameAs: [
      'https://www.youtube.com/c/Bojanmagic/',
      'https://www.instagram.com/bokac_97',
      'https://www.facebook.com/madjionicarbojan',
      'https://www.tiktok.com/@bokac_97',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE_CONFIG.phone,
      contactType: 'Customer Service',
      availableLanguage: ['Serbian'],
    },
  };
}

/**
 * Generate LocalBusiness JSON-LD schema
 */
export function generateLocalBusinessSchema(): JsonLdSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': SITE_CONFIG.url,
    name: SITE_CONFIG.name,
    image: `${SITE_CONFIG.url}/logo.png`,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Beograd',
      addressRegion: 'Srbija',
      addressCountry: 'RS',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '44.7866',
      longitude: '20.4489',
    },
    url: SITE_CONFIG.url,
    priceRange: '$$',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '09:00',
      closes: '21:00',
    },
  };
}

/**
 * Generate Person JSON-LD schema
 */
export function generatePersonSchema(): JsonLdSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE_CONFIG.author,
    jobTitle: 'Mađioničar',
    url: SITE_CONFIG.url,
    image: `${SITE_CONFIG.url}/bojan-profile.jpg`,
    sameAs: [
      'https://www.youtube.com/c/Bojanmagic/',
      'https://www.instagram.com/bokac_97',
      'https://www.facebook.com/madjionicarbojan',
      'https://www.tiktok.com/@bokac_97',
    ],
    worksFor: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
    },
  };
}

/**
 * Generate WebSite JSON-LD schema
 */
export function generateWebSiteSchema(): JsonLdSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.url}/#website`,
    url: SITE_CONFIG.url,
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_CONFIG.url}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
    inLanguage: SITE_CONFIG.language,
  };
}

/**
 * Generate BreadcrumbList JSON-LD schema
 */
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>): JsonLdSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.url}`,
    })),
  };
}

/**
 * Generate FAQPage JSON-LD schema
 */
export function generateFAQSchema(faqItems: FAQItem[] = FAQ_ITEMS): JsonLdSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/**
 * Generate Event JSON-LD schema (for performances)
 */
export function generateEventSchema(eventData: {
  name: string;
  description: string;
  startDate: string;
  endDate?: string;
  location?: string;
}): JsonLdSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: eventData.name,
    description: eventData.description,
    startDate: eventData.startDate,
    endDate: eventData.endDate || eventData.startDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: eventData.location || 'Beograd',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Beograd',
        addressCountry: 'RS',
      },
    },
    performer: {
      '@type': 'Person',
      name: SITE_CONFIG.author,
    },
    organizer: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  };
}

/**
 * Generate VideoObject JSON-LD schema
 */
export function generateVideoSchema(videoData: {
  name: string;
  description: string;
  thumbnailUrl: string;
  uploadDate: string;
  contentUrl: string;
  embedUrl: string;
}): JsonLdSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: videoData.name,
    description: videoData.description,
    thumbnailUrl: videoData.thumbnailUrl,
    uploadDate: videoData.uploadDate,
    contentUrl: videoData.contentUrl,
    embedUrl: videoData.embedUrl,
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.url}/logo.png`,
      },
    },
  };
}

/**
 * Render JSON-LD script tag
 */
export function renderJsonLd(schema: JsonLdSchema | JsonLdSchema[]): string {
  const schemas = Array.isArray(schema) ? schema : [schema];
  return schemas.map((s) => JSON.stringify(s)).join('\n');
}
