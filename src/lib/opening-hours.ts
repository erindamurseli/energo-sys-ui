const DAYS: [string, string][] = [
  ['hënë', 'Mo'],
  ['martë', 'Tu'],
  ['mërkurë', 'We'],
  ['enjte', 'Th'],
  ['premte', 'Fr'],
  ['shtunë', 'Sa'],
  ['diel', 'Su'],
];
const day = `e\\s+(${DAYS.map(([name]) => name).join('|')})`;
const time = '([01]?\\d|2[0-3])[:.]([0-5]\\d)';
const RANGE = new RegExp(`${day}(?:\\s*[–—-]\\s*${day})?\\s*[,:]?\\s*${time}\\s*[–—-]\\s*${time}`, 'giu');

/**
 * Turns the hours typed in the panel ("E hënë – e premte, 08:00–17:00; e shtunë, 09:00–13:00") into
 * schema.org form ("Mo-Fr 08:00-17:00"). Hours without days give nothing: we never guess the days.
 */
export function toOpeningHours(text: string | null): string[] {
  const code = (name: string) => DAYS.find(([label]) => label === name.toLowerCase())![1];
  return [...(text ?? '').matchAll(RANGE)].map(([, from, to, h1, m1, h2, m2]) => {
    const days = to ? `${code(from)}-${code(to)}` : code(from);
    return `${days} ${h1.padStart(2, '0')}:${m1}-${h2.padStart(2, '0')}:${m2}`;
  });
}
