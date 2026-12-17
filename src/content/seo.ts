import { businessInfo } from './site';
import { areaServedSchema, coverageSummary, serviceAreaGroups } from './service-areas';
import { pricingPlans } from './services';
import { routes } from './pages';
import { reviewSources } from './reviews';

export interface PageSeo {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: string;
  ogImage: string;
  noindex?: boolean;
}

export const defaultSeo: PageSeo = {
  title: "Appliance Repairs in West London & Surrey | From £49",
  description: "Ask Appliance Repairs fixes ovens, washing machines, tumble dryers and dishwashers in West London and Surrey from £49. Open 8am–8pm every day.",
  canonicalUrl: "https://askappliancerepairs.com/",
  ogType: "website",
  ogImage: "https://askappliancerepairs.com/images/og-image.jpg?v=price49-20261217",
  noindex: false
};

// Main regions plus every town in the postcode areas we cover (see service-areas.ts).
export const primaryServiceAreas = areaServedSchema;

export function generateLocalBusinessSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    "@id": "https://askappliancerepairs.com/#organization",
    "name": businessInfo.name,
    "legalName": businessInfo.legalName,
    "url": "https://askappliancerepairs.com",
    "sameAs": [reviewSources.google.profileUrl, businessInfo.facebookUrl, businessInfo.instagramUrl, businessInfo.tiktokUrl],
    "hasMap": reviewSources.google.profileUrl,
    "telephone": businessInfo.phone,
    "email": businessInfo.email,
    "priceRange": "From £49",
    "paymentAccepted": "Cash, Bank transfer",
    "currenciesAccepted": "GBP",
    "image": "https://askappliancerepairs.com/images/ask-appliance-repairs-ltd-logo-primary.png",
    "logo": "https://askappliancerepairs.com/images/ask-appliance-repairs-ltd-logo-primary.png",
    "description": "Domestic appliance repairs in West London and Surrey for cookers, ovens, hobs, tumble dryers, washing machines, dishwashers, fridges and freezers.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "London",
      "addressCountry": "GB"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "08:00",
        "closes": "20:00"
      }
    ],
    "areaServed": primaryServiceAreas,
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Appliance Repair Services",
      "itemListElement": pricingPlans.map((plan) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "@id": `https://askappliancerepairs.com${plan.pageHref}#service`,
          "name": plan.name,
          "url": `https://askappliancerepairs.com${plan.pageHref}`,
          "description": plan.description
        },
        "priceSpecification": {
          "@type": "PriceSpecification",
          "minPrice": plan.priceNumeric,
          "priceCurrency": "GBP"
        }
      }))
    }
  };
}

export function generateLlmsText(): string {
  return `# Ask Appliance Repairs Ltd

> Local domestic appliance repair service covering West London, Surrey and nearby areas. Specialising in cookers, tumble dryers, washing machines, and dishwashers with transparent pricing from £49.

## Overview
- **Business Name:** Ask Appliance Repairs Ltd
- **Company Registration:** 16560507 (England & Wales)
- **Service Sector:** Domestic Appliance Repairs
- **Operating Hours:** Monday – Sunday, 8:00 AM – 8:00 PM
- **Direct Phone:** +44 7340 002079
- **Email:** info@askappliancerepairs.com
- **Website:** https://askappliancerepairs.com/
- **Starting Price:** From £49 (includes on-site fault diagnosis and labour for approved repairs; parts charged separately if needed)
- **Payment:** Cash or bank transfer (card payments are not accepted)
- **Booking:** Appointment needed; same-day visits are sometimes available. Open every day, including bank holidays.
- **Offer:** New customers get 10% off their first repair (mention code "NEW10" when booking).

## Priority Repair Services
- [Cooker & Oven Repairs](https://askappliancerepairs.com${routes.ovenRepair}): Diagnostic troubleshooting and repairs for electric ovens, fan elements, thermostats, and cookers.
- [Tumble Dryer Repairs](https://askappliancerepairs.com${routes.tumbleDryerRepair}): Belt, drum and heating faults on condenser, vented and heat pump dryers.
- [Washing Machine Repairs](https://askappliancerepairs.com${routes.washingMachineRepair}): Fill, drain, spin and leak faults on freestanding and integrated washing machines and washer-dryers.
- [Dishwasher Repairs](https://askappliancerepairs.com${routes.dishwasherRepair}): Leaks, drainage, heating and cleaning faults on freestanding and integrated dishwashers.

## Other Repairs
- Fridge and freezer repairs: cooling faults, frost build-up, compressor noise and leaks.
- Hob repairs: electric, ceramic and induction hobs, including error codes and touch controls.

## Service Coverage
${coverageSummary}

All four repair services (ovens and cookers, tumble dryers, washing machines, dishwashers) are available in every area below.

${serviceAreaGroups
  .map((group) => `- **${group.name} (${group.code}, ${group.region}):** ${group.towns.join(', ')}. Districts: ${group.districts.join(', ')}.`)
  .join('\n')}

## Contact & Booking
- WhatsApp: https://wa.me/447340002079
- Telephone: 07340 002079
- Hours: 8:00 AM – 8:00 PM Every Day

## Social & Reviews
- Google Business Profile: ${reviewSources.google.profileUrl} (${reviewSources.google.rating}/5 from ${reviewSources.google.count} Google reviews, checked ${reviewSources.checkedOn})
- Facebook: https://www.facebook.com/askappliancerepairs
- Instagram: https://www.instagram.com/askappliancerepairs/
- TikTok: https://www.tiktok.com/@ask.appliance.rep
`;
}
