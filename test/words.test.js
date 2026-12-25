const test = require('node:test'), assert = require('node:assert');
const en = require('../public/words.js'), build = require('../public/words-gu.js');

test('every English string has a Gujarati one', () => {
  const gu = build(en), missing = [];
  const need = s => { const g = gu.get(s); if (!g || !/[\u0A80-\u0AFF]/.test(g) && !['.'].includes(s)) missing.push(s); };
  const at = (rows, is) => rows.forEach(r => is.forEach(i => r[i] !== undefined && need(r[i])));
  at(en.SIGNS, [0, 3]); at(en.STARS, [0, 2, 4]); at(Object.values(en.PLANETS), [0, 2, 4]); at(en.NUMBERS.slice(1), [1, 3, 6]);
  at([...en.TITHI, ...en.VARA, ...en.YOGA, ...en.KARANA, ...Object.values(en.KVAL).flat()], [0]); at(Object.values(en.KOOTA), [0, 2]);
  for (const [title, sums, extra = {}] of Object.values(en.AREAS)) at([title, ...sums, ...[extra.adult, extra.footnote, ...(extra.periods || [])].filter(Boolean)], [0]);
  at([...Object.values(en.CHECKS), ...Object.values(en.FIELDS), ...Object.values(en.GOCHAR).flat(), ...en.YEARS], [0]);
  at(Object.values(en.DETAIL).flat(), [0]); at(en.HOUSE_LONG.slice(1), [0, 2]); at(Object.values(en.STRENGTH), [0]);
  at(en.HOUSES.slice(1), [0, 2]); at(Object.values(en.TEXT), [0]);
  assert.deepEqual(missing, []);
});
