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
