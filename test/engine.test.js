const test = require('node:test'), assert = require('node:assert');
const J = require('../public/engine.js'), cases = require('./swiss-ephemeris.json');
const arcsec = (a, b) => Math.abs(J.mod(a - b + 180, 360) - 180) * 3600;

test('planets and lagna agree with Swiss Ephemeris (Lahiri) within 20 arcseconds', () => {
  for (const c of cases) {
    const k = J.chart(c);
    c.ref.forEach((lon, i) => assert.ok(arcsec(k.planets[i].lon, lon) < 20, `${c.date} ${k.planets[i].id}`));
    assert.ok(arcsec(k.lagna, c.asc) < 20, `${c.date} lagna`);
  }
});
test('historical time zones', () => {
  assert.equal(new Date(J.toUTC('1943-05-01', '12:00', 'Asia/Kolkata')).toISOString(), '1943-05-01T05:30:00.000Z');
  assert.equal(new Date(J.toUTC('1992-08-14', '06:20', 'Asia/Kolkata')).toISOString(), '1992-08-14T00:50:00.000Z');
});
test('dasha periods run on without gaps', () => {
  const k = J.chart(cases[0]), d = J.dasha(k.moon.lon, k.ms);
  for (let i = 1; i < 9; i++) assert.ok(Math.abs(d[i].start - d[i - 1].end) < 1000);
});
test('yoni table is symmetric', () => J.yoniPts.forEach((r, i) => r.forEach((v, j) => assert.equal(v, J.yoniPts[j][i]))));
// one Moon longitude per vashya group: Chatushpada, Manav, Jalchar, Vanchar, Keet
const vashyaLon = [15, 75, 105, 135, 225];
const koota = (g, b, id) => J.match(g, b).rows.find(r => r.id === id).pts;
test('vashya follows the Astroyogi table (rows bride, columns groom)', () => {
  const brideRows = [[2, 1, 1, 1.5, 1], [1, 2, 1.5, 0, 1], [1, 1.5, 2, 1, 1], [0, 0, 0, 2, 0], [1, 1, 1, 0, 2]];
  brideRows.forEach((row, b) => row.forEach((v, g) => assert.equal(koota(vashyaLon[g], vashyaLon[b], 'vashya'), v, `groom ${g} bride ${b}`)));
  assert.equal(koota(135, 15, 'vashya'), 1.5); // Vanchar groom, Chatushpada bride
  assert.equal(koota(15, 135, 'vashya'), 0); // Chatushpada groom, Vanchar bride
});
test('gana direction: groom and bride are not interchangeable', () => {
  const deva = 1, manushya = 15, rakshasa = 28; // Ashwini, Bharani, Krittika
  assert.equal(koota(deva, manushya, 'gana'), 5);
  assert.equal(koota(manushya, deva, 'gana'), 6);
  assert.equal(koota(deva, rakshasa, 'gana'), 1);
  assert.equal(koota(rakshasa, deva, 'gana'), 0);
});
test('yoni horse and deer score 3', () => {
  assert.equal(J.yoniPts[0][10], 3);
  assert.equal(J.yoniPts[10][0], 3);
});
test('matching stays within 36 points', () => {
  for (let g = 1; g < 360; g += 7) for (let b = 1; b < 360; b += 7) { const t = J.match(g, b).total; assert.ok(t >= 0 && t <= 36); }
});
test('numerology', () => {
  const n = J.birthNumbers('1992-08-14', 2026);
  assert.deepEqual([n.mulank, n.bhagyank, n.year], [5, 7, 5]);
  assert.equal(J.nameNumbers('Arjun Mehra', 'chal').total, 32);
});
test('year view covers the year with dasha periods and transits', () => {
  const c = J.chart(cases[0]), born = new Date(c.ms).getUTCFullYear(), v = J.yearView(c, born + 30);
  assert.equal(v.periods[0].start, Date.UTC(born + 30, 0, 1));
  assert.equal(v.periods.at(-1).end, Date.UTC(born + 31, 0, 1));
  v.periods.slice(1).forEach((p, i) => assert.ok(Math.abs(p.start - v.periods[i].end) < 1000));
  for (const { spans } of v.transits) {
    assert.equal(spans[0].start, Date.UTC(born + 30, 0, 1));
    assert.equal(spans.at(-1).end, Date.UTC(born + 31, 0, 1));
  }
  assert.ok([0, 1, 2].includes(v.level));
  assert.equal(J.yearView(c, born - 1), null);
  assert.equal(J.yearView(c, born).periods[0].start, c.ms);
});
test('saturn over the Moon sign is reported as sade sati', () => {
  // Saturn was in sidereal Aquarius through 2024
  const c = J.chart({ date: '1990-05-10', time: '10:30', unknown: false, lat: 28.6, lon: 77.2, zone: 'Asia/Kolkata' });
  c.planets.find(p => p.id === 'Moon').sign = 10;
  const v = J.yearView(c, 2024), saturn = v.transits.find(x => x.id === 'Saturn').spans;
  assert.deepEqual(saturn.map(s => [s.sign, s.house, s.good]), [[10, 1, false]]);
  assert.equal(v.sade.length, 1);
});
test('saptamsa counts from the sign itself when odd, from the 7th when even', () => {
  assert.deepEqual([0, 29, 65].map(J.saptamsa), [0, 6, 3]); // Aries, Aries, Gemini
  assert.deepEqual([31, 53, 119].map(J.saptamsa), [7, 0, 3]); // Taurus, Taurus, Cancer
});
// Aries first house, so the 5th is Leo and its lord the Sun; planets not given sit in Gemini
const childrenOf = (lons, dignities = {}) => J.areas({ first: 0, planets: J.ids.map(id => {
  const lon = lons[id] ?? 65;
  return { id, lon, sign: J.sign(lon), house: J.sign(lon) + 1, nav: J.navamsa(lon), dignity: dignities[id] || '' };
}) }).find(a => a.id === 'children');
test('children area has six checks worth 8, listed last', () => {
  const a = childrenOf({});
  assert.deepEqual(a.checks.map(c => c.id), ['k1', 'k2', 'k3', 'k4', 'k5', 'k6']);
  assert.equal(a.max, 8);
  assert.equal(J.areas(J.chart(cases[0])).at(-1).id, 'children');
});
test('children checks: found and not found', () => {
  const found = (id, lons, dignities) => childrenOf(lons, dignities).checks.find(c => c.id === id).found;
  const pairs = {
    k1: [[{ Sun: 305 }], [{ Sun: 155 }]], // 11th, 6th
    k2: [[{ Jupiter: 335 }, { Jupiter: 'own' }], [{ Jupiter: 65 }]], // own sign in the 12th, plain 3rd
    k3: [[{ Venus: 125 }], [{}]],
    k4: [[{}], [{ Saturn: 125 }]],
    k5: [[{ Jupiter: 125 }], [{ Jupiter: 35, Sun: 65 }]],
    k6: [[{ Sun: 53 }], [{ Sun: 31 }]] // Taurus: D7 Aries (exalted), D7 Scorpio
  };
  for (const [id, [yes, no]] of Object.entries(pairs)) {
    assert.equal(found(id, ...yes), true, `${id} found`);
    assert.equal(found(id, ...no), false, `${id} not found`);
  }
  assert.equal(found('k6', { Sun: 125 }, { Sun: 'own' }), true, 'k6 birth sign');
});
