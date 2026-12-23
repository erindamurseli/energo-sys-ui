const DAYS: [string, string][] = [
  ['hënë', 'Monday'],
  ['martë', 'Tuesday'],
  ['mërkurë', 'Wednesday'],
  ['enjte', 'Thursday'],
  ['premte', 'Friday'],
  ['shtunë', 'Saturday'],
  ['diel', 'Sunday'],
];
const day = `e\\s+(${DAYS.map(([name]) => name).join('|')})`;
const time = '([01]?\\d|2[0-3])[:.]([0-5]\\d)';
const RANGE = new RegExp(`${day}(?:\\s*[–—-]\\s*${day})?\\s*[,:]?\\s*${time}\\s*[–—-]\\s*${time}`, 'giu');

/**
 * Turns the hours typed in the panel ("E hënë – e premte, 08:00–17:00; e shtunë, 09:00–13:00") into
 * schema.org's OpeningHoursSpecification. Hours without days give nothing: we never guess the days.
 */
export function toOpeningHours(text: string | null) {
  const position = (name: string) => DAYS.findIndex(([label]) => label === name.toLowerCase());
  return [...(text ?? '').matchAll(RANGE)].map(([, from, to, h1, m1, h2, m2]) => {
    const first = position(from);
    // The remainder also covers ranges over the weekend, such as "e shtunë – e hënë".
    const length = to ? ((position(to) - first + 7) % 7) + 1 : 1;
    return {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: Array.from({ length }, (_, index) => DAYS[(first + index) % 7][1]),
      opens: `${h1.padStart(2, '0')}:${m1}`,
      closes: `${h2.padStart(2, '0')}:${m2}`,
    };
  });
}
