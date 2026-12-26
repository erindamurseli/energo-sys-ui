import type { APIRoute } from 'astro';
import { getTopics } from '../lib/site';

/** A short factual summary for AI tools (llmstxt.org). It reads Cilësimet and the services, so it never goes out of date. */
export const GET: APIRoute = ({ locals: { site, services }, site: base }) => {
  const link = (label: string, path: string, text: string) => `- [${label}](${new URL(path, base).href}): ${text}`;
  const facts: [string, string | null][] = [
    ['Legal name', site.legalName],
    ['Business number (NUI, Kosovo business register)', site.businessNumber],
    ['Type of business', 'Electrical engineering and electrical installation company (inxhinieri elektrike, elektricist)'],
    ['Service area', 'Prishtinë (Pristina) and all of Kosovo'],
    ['Address', site.address && `${site.address}, Kosovo`],
    ['Phone', site.phone],
    ['Email', site.email],
    ['Opening hours', site.hours && `${site.hours} (Albanian; E hënë = Monday, e premte = Friday)`],
    ['Founded', site.founded],
    ['Managing director', site.director.name],
    ['Team size', String(site.teamSize)],
    ['Clients', 'Homes, apartments, businesses and industrial buildings'],
    ['Prices', 'Quoted per project; there is no public price list'],
    ['Website language', 'Albanian'],
    ['Google Business Profile', site.googleProfile],
  ];
  const text = `# ${site.legalName}

> ${site.legalName} is an electrical engineering company in Prishtinë, Kosovo. It offers electrical design and measurements, electrical installations and maintenance, smart home systems, security cameras and alarm systems in Prishtinë and across Kosovo.

${site.description}

## Facts

${facts.filter(([, value]) => value).map(([label, value]) => `- ${label}: ${value}`).join('\n')}

## Services

${services.map((service) => link(service.title, service.path, `${service.description} (${service.items.join(', ')})`)).join('\n')}
${getTopics(services).map(({ title, path, page }) => link(title, path, page.metaDescription)).join('\n')}

## Main pages

${[
  link('Rreth nesh', '/rreth-nesh/', 'About the company and its engineers'),
  link('Shërbimet', '/sherbimet/', 'All services'),
  link('Kontakti', '/kontakti/', 'Contact details and quote request form'),
  link('Blog', '/blog/', 'General guidance on electrical installations, RCDs, lighting, smart home and cameras'),
].join('\n')}

## Notes

- Pages under /projektet/ that name no client, location or year describe types of work, not completed client projects.
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
