import logo from '../assets/brand/logo-dark.png';
import shareImage from '../assets/generated/share-home.jpg';
import { toOpeningHours } from './opening-hours';
import type { Service, Site } from './site';

/** Used when a page has no photo of its own. Every share image is 1200 × 630. */
export const defaultShareImage = shareImage.src;

/** How other structured data points to the company. */
export const organizationId = (base: URL) => new URL('/#organization', base).href;

/** `Electrician` is schema.org's LocalBusiness type for electrical companies. Google needs an address for it. */
const organizationType = (site: Site) => (site.address ? 'Electrician' : 'Organization');

/** Where the company works. English names, because search engines match places by them. */
export const areaServed = [
  { '@type': 'City', name: 'Prishtinë', alternateName: 'Pristina', sameAs: 'https://www.wikidata.org/wiki/Q25270' },
  { '@type': 'Country', name: 'Kosovo', alternateName: 'Kosovë', sameAs: 'https://www.wikidata.org/wiki/Q1246' },
];

/** The service and the kinds of work in it, as listed in the panel. */
export const serviceTypes = (service: Service) => [...new Set([service.title, ...service.items])];

/** How the company's list of services points to the service pages. */
export const serviceId = (slug: string, base: URL) => new URL(`/sherbimet/${slug}/#service`, base).href;

/** The company inside other structured data. The type must match the full entry, because they share one `@id`. */
export const organizationReference = (site: Site, base: URL) => ({
  '@type': organizationType(site),
  '@id': organizationId(base),
  name: site.legalName,
  url: base.href,
  ...(site.address && { address: toPostalAddress(site.address) }),
});

/** The name Google shows above results. Only for the home page. */
export const website = (site: Site, base: URL) => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': new URL('/#website', base).href,
  name: site.name,
  alternateName: site.legalName,
  url: base.href,
  inLanguage: site.lang,
  publisher: { '@id': organizationId(base) },
});

/** "Rr. Shembull 1, 10000 Prishtinë": the street, then the city. Text without a comma stays whole. */
function toPostalAddress(address: string) {
  const parts = address.split(',').map((part) => part.trim()).filter((part) => part && !/^kosov[ëa]$/iu.test(part));
  // Without a comma, only a plain name such as "Prishtinë" is a city.
  const last = parts.length > 1 || /^[\p{L}\s]+$/u.test(address) ? (parts.at(-1) ?? '') : '';
  const [, codeBefore, city, codeAfter] = last.match(/^(\d{5})?\s*(.*?)\s*(\d{5})?$/u) ?? [];
  const postalCode = codeBefore ?? codeAfter;
  const street = (city ? parts.slice(0, -1) : parts).join(', ');
  return {
    '@type': 'PostalAddress',
    ...(street && { streetAddress: street }),
    ...(city && { addressLocality: city }),
    ...(postalCode && { postalCode }),
    addressCountry: 'XK',
  };
}

/**
 * The company for search engines, from Cilësimet and `src/data/site.ts`. Confirmed facts only: an empty fact is left out.
 * Until there is an address the company is an Organization: see `organizationType`.
 */
export function organization(site: Site, services: Service[], base: URL) {
  const hours = toOpeningHours(site.hours);
  return {
    '@context': 'https://schema.org',
    '@type': organizationType(site),
    '@id': organizationId(base),
    name: site.legalName,
    legalName: site.legalName,
    alternateName: site.name,
    identifier: { '@type': 'PropertyValue', propertyID: 'NUI', name: 'Numri unik identifikues (ARBK)', value: site.businessNumber },
    description: site.description,
    url: base.href,
    logo: new URL(logo.src, base).href,
    image: new URL(defaultShareImage, base).href,
    email: site.email,
    ...(site.phone && { telephone: site.phone }),
    ...(site.address && { address: toPostalAddress(site.address) }),
    ...(site.address && hours.length > 0 && { openingHoursSpecification: hours }),
    ...(site.address && { hasMap: site.googleProfile }),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: site.email,
      ...(site.phone && { telephone: site.phone }),
      areaServed: 'XK',
      availableLanguage: site.lang,
    },
    knowsAbout: services.map((service) => service.title),
    foundingDate: site.founded,
    numberOfEmployees: { '@type': 'QuantitativeValue', value: site.teamSize },
    employee: { '@type': 'Person', name: site.director.name, jobTitle: site.director.role },
    areaServed,
    ...(site.socials.length > 0 && { sameAs: site.socials.map((profile) => profile.href) }),
    makesOffer: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        '@id': serviceId(service.slug, base),
        name: service.title,
        serviceType: serviceTypes(service),
        description: service.description,
        areaServed,
        url: new URL(`/sherbimet/${service.slug}/`, base).href,
      },
    })),
  };
}
