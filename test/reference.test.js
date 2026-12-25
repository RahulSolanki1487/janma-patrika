// Compares the engine with results computed once by PyJHora (see "about" in reference.json).
// A known difference is labelled "explained" there and must still be exactly that difference.
const test = require('node:test'), assert = require('node:assert');
const J = require('../public/engine.js'), { births, pairs } = require('./reference.json');
const NAK = 360 / 27, years = [7, 20, 6, 10, 7, 18, 16, 19, 17];
const angle = (a, b) => Math.abs(J.mod(a - b + 180, 360) - 180);
births.forEach(b => { let at = 0; b.starts = b.starts.map(x => at += x); }); // stored as gaps
const charts = births.map(b => J.chart({ ...b, zone: b.offset / 3600 }));
const each = f => births.forEach((b, i) => f(b, charts[i], `birth ${i} ${b.date} ${b.time}`));

test('300 births and 500 pairs are present', () => assert.deepEqual([births.length, pairs.length], [300, 500]));
test('navamsa of nine planets and lagna', () => each((b, c, m) =>
  assert.deepEqual([...c.planets.map(p => p.nav), J.navamsa(c.lagna)], b.navamsa, m)));
test('nakshatra, pada, tithi, karana and vara', () => each((b, c, m) => {
  const p = c.panchang;
  assert.deepEqual([c.moon.n, c.moon.pada, p.tithi, p.karana, p.day], [b.nakshatra, b.pada, b.tithi, b.karana, b.vara], m);
}));
test('yoga, except when it sits on a boundary', () => {
  let edge = 0;
  each((b, c, m) => {
    if (b.explained?.yoga !== 'boundary') return assert.equal(c.panchang.yoga, b.yoga, m);
    const part = J.mod(c.sun.lon + c.moon.lon, 360) % NAK;
    assert.ok(Math.min(part, NAK - part) * 3600 < 5, m);
    edge++;
  });
  assert.equal(edge, 1);
});
test('sunrise within a minute', () => each((b, c, m) =>
  assert.ok(Math.abs(c.panchang.sunrise / 1000 - b.sunrise) < 60, m)));
test('time zone history', () => each((b, c, m) => {
  // later rules can still change, and merged zones depend on the runtime
  if (b.date >= '2020' || b.explained?.tz) return;
  assert.equal((Date.parse(`${b.date}T${b.time}Z`) - J.toUTC(b.date, b.time, b.tz)) / 1000, b.offset, m);
}));

// antardasha starts after birth; the first one listed by the engine is cut at birth
const subs = (moon, ms) => J.dasha(moon, ms).flatMap(d => d.sub.map(s => ({ lords: `${J.ids.indexOf(d.id)}${J.ids.indexOf(s.id)}`, start: s.start }))).filter(s => s.start > ms);
test('dasha periods from the same Moon agree to the minute', () => each((b, c, m) => {
  const own = subs(b.moon, c.ms);
  assert.equal(own.map(s => s.lords).join(' '), b.lords, m);
  own.forEach((s, i) => assert.ok(Math.abs(s.start / 6e4 - b.starts[i]) <= 1, `${m} ${s.lords}`));
}));
test('dasha dates from our own Moon differ only by what the Moon difference explains', () => each((b, c, m) => {
  const gap = angle(c.moon.lon, b.moon);
  assert.ok(gap * 3600 < 20, m);
  const minutes = gap / NAK * years[c.moon.n % 9] * 365.25 * 1440 + 1;
  const own = Object.fromEntries(subs(c.moon.lon, c.ms).map(s => [s.lords, s.start / 6e4])), lords = b.lords.split(' ');
  let seen = 0;
  lords.forEach((l, i) => { if (l in own) { seen++; assert.ok(Math.abs(own[l] - b.starts[i]) <= minutes, `${m} ${l}`); } });
  assert.ok(seen >= lords.length - 1, m); // one can fall just before birth
}));

test('all eight kootas and the total', () => {
  const kind = { // what each labelled difference has to look like: ours, PyJHora's, row
    'sign groups': (a, p) => a === 1 - p,
    'other table': (a, p) => a !== p,
    'pada grouping': (a, p, r, g, b) => a !== p && [g, b].some(l => [8, 9].includes(J.sign(l))),
    inverted: (a, p) => a === 3 - p,
    'horse-deer': (a, p, r) => a === 3 && p === 1 && [r.groom, r.bride].sort((x, y) => x - y).join() === '0,10',
    'one cell': (a, p, r) => a === 0 && p === 7 && r.groom === 3 && r.bride === 10
  };
  const labelled = {};
  pairs.forEach((p, i) => {
    const g = births[p.groom].moon, b = births[p.bride].moon, own = J.match(g, b);
    let gap = 0;
    own.rows.forEach((r, j) => {
      const why = p.explained?.[r.id], m = `pair ${i} ${r.id}`;
      gap += r.pts - p.points[j];
      if (!why) return assert.equal(r.pts, p.points[j], m);
      labelled[why] = (labelled[why] || 0) + 1;
      assert.ok(kind[why](r.pts, p.points[j], r, g, b), `${m} ${why}`);
    });
    assert.equal(own.total - p.total, gap, `pair ${i} total`);
  });
  assert.deepEqual(labelled, { 'sign groups': 77, 'other table': 220, 'pada grouping': 73, inverted: 166, 'horse-deer': 6, 'one cell': 2 });
});
