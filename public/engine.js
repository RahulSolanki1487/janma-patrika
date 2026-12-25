// Vedic calculations and numerology. No page code here, so it can be tested alone.
(function (root) {
  const A = root.Astronomy || (typeof require !== 'undefined' && require('./astronomy.js'));
  const mod = (x, n) => ((x % n) + n) % n;
  const RAD = Math.PI / 180;
  const DAY = 864e5;
  const YEAR = 365.25 * DAY; // dasha year
  const NAK = 360 / 27;

  /* ---------- time ---------- */
  function zoneOffset(ms, tz) { // minutes east of UTC at an instant
    const p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' })
      .formatToParts(new Date(ms)).forEach(x => p[x.type] = +x.value);
    return (Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000) / 6e4;
  }
  // date 'YYYY-MM-DD', time 'HH:MM', zone = IANA name or hours number
  function toUTC(date, time, zone) {
    const [y, m, d] = date.split('-').map(Number), [h, n] = time.split(':').map(Number);
    const wall = Date.UTC(y, m - 1, d, h, n);
    if (typeof zone === 'number') return wall - zone * 36e5;
    let t = wall - zoneOffset(wall, zone) * 6e4;
    return wall - zoneOffset(t, zone) * 6e4;
  }

  /* ---------- sky ---------- */
  const ids = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];
  const cent = t => t.tt / 36525;
  // Lahiri (Chitrapaksha) mean ayanamsa
  const ayanamsa = t => { const T = cent(t); return 23.857092 + (5028.796195 * T + 1.1054348 * T * T) / 3600; };
  function longitude(id, t) { // sidereal, degrees
    if (id === 'Rahu' || id === 'Ketu') {
      const T = cent(t);
      const node = 125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + T * T * T / 467441;
      return mod(node - ayanamsa(t) + (id === 'Ketu' ? 180 : 0), 360);
    }
    const e = A.Ecliptic(A.GeoVector(A.Body[id], t, true));
    return mod(e.elon - A.e_tilt(t).dpsi / 3600 - ayanamsa(t), 360);
  }
  function ascendant(t, lat, lon) {
    const tilt = A.e_tilt(t), e = tilt.tobl * RAD, th = mod(A.SiderealTime(t) * 15 + lon, 360) * RAD, f = lat * RAD;
    const a = Math.atan2(Math.cos(th), -(Math.sin(th) * Math.cos(e) + Math.tan(f) * Math.sin(e))) / RAD;
    return mod(a - tilt.dpsi / 3600 - ayanamsa(t), 360);
  }
  const sign = l => Math.floor(l / 30) % 12;
  const navamsa = l => Math.floor(l / (30 / 9)) % 12;
  // D7: odd signs count from themselves, even signs from the 7th
  const saptamsa = l => (sign(l) + (sign(l) % 2 ? 6 : 0) + Math.floor(l % 30 / (30 / 7))) % 12;
  const star = l => ({ n: Math.floor(l / NAK) % 27, pada: Math.floor(l % NAK / (NAK / 4)) + 1 });
  const lords = ['Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter'];
  const exalt = { Sun: 0, Moon: 1, Mars: 9, Mercury: 5, Jupiter: 3, Venus: 11, Saturn: 6 };
  const dignity = (id, s) => exalt[id] === s ? 'exalted' : id in exalt && mod(exalt[id] + 6, 12) === s ? 'debilitated' : lords[s] === id ? 'own' : '';

  /* ---------- chart ---------- */
  // b: {date, time, unknown, lat, lon, zone}
  function chart(b) {
    const ms = toUTC(b.date, b.unknown ? '12:00' : b.time, b.zone);
    const t = A.MakeTime(new Date(ms)), t2 = A.MakeTime(new Date(ms + 36e5));
    const planets = ids.map(id => {
      const lon = longitude(id, t), node = id === 'Rahu' || id === 'Ketu';
      const s = sign(lon);
      return { id, lon, sign: s, deg: lon % 30, nav: navamsa(lon), ...star(lon), retro: node || mod(longitude(id, t2) - lon + 180, 360) < 180, dignity: dignity(id, s) };
    });
    const moon = planets[1], sun = planets[0];
    const lagna = b.unknown ? null : ascendant(t, b.lat, b.lon);
    const first = lagna === null ? moon.sign : sign(lagna);
    const firstNav = lagna === null ? moon.nav : navamsa(lagna);
    planets.forEach(p => p.house = mod(p.sign - first, 12) + 1);
    const mars = planets[2];
    return { ms, planets, lagna, first, firstNav, moon, sun, ayanamsa: ayanamsa(t), manglik: b.unknown ? null : [1, 2, 4, 7, 8, 12].includes(mars.house), marsHouse: mars.house, panchang: panchang(b, ms, sun.lon, moon.lon) };
  }
  function panchang(b, ms, sun, moon) {
    const el = mod(moon - sun, 360), k = Math.floor(el / 6);
    const [y, m, d] = b.date.split('-').map(Number);
    let day = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    const obs = new A.Observer(b.lat, b.lon, 0);
    const rise = A.SearchRiseSet(A.Body.Sun, obs, 1, A.MakeTime(new Date(toUTC(b.date, '00:00', b.zone))), 1);
    const sunrise = rise ? rise.date.getTime() : null;
    if (!b.unknown && sunrise && ms < sunrise) day = mod(day - 1, 7); // the Hindu day starts at sunrise
    // karana: 0..6 movable, 7..10 fixed
    const karana = k === 0 ? 10 : k >= 57 ? k - 50 : (k - 1) % 7;
    return { tithi: Math.floor(el / 12), day, yoga: Math.floor(mod(sun + moon, 360) / NAK), karana, sunrise };
  }

  /* ---------- Vimshottari dasha ---------- */
  const seq = [['Ketu', 7], ['Venus', 20], ['Sun', 6], ['Moon', 10], ['Mars', 7], ['Rahu', 18], ['Jupiter', 16], ['Saturn', 19], ['Mercury', 17]];
  function dasha(moonLon, ms) {
    const n = Math.floor(moonLon / NAK), gone = moonLon % NAK / NAK, i0 = n % 9;
    let at = ms - gone * seq[i0][1] * YEAR;
    return seq.map((_, i) => {
      const k = (i0 + i) % 9, [id, years] = seq[k], start = at;
      at += years * YEAR;
      let s = start;
      const sub = seq.map((_, j) => { const [sid, sy] = seq[(k + j) % 9], from = s; s += years * sy / 120 * YEAR; return { id: sid, start: from, end: s }; }).filter(x => x.end > ms);
      sub[0].start = Math.max(sub[0].start, ms);
      return { id, years, start: Math.max(start, ms), end: at, sub };
    });
  }

  /* ---------- Ashtakoota matching ---------- */
  const varna = [2, 1, 0, 3, 2, 1, 0, 3, 2, 1, 0, 3]; // Shudra 0 .. Brahmin 3
  const vashyaOf = l => { const s = sign(l), h = l % 30 >= 15; return [0, 0, 1, 2, 3, 1, 1, 4, h ? 0 : 1, h ? 2 : 0, 1, 2][s]; };
  const vashyaPts = [[2, 1, 1, 0, 1], [1, 2, 1.5, 0, 1], [1, 1.5, 2, 0, 1], [1.5, 0, 1, 2, 0], [1, 1, 1, 0, 2]]; // [groom][bride]
  const yoniOf = [0, 1, 2, 3, 3, 4, 5, 2, 5, 6, 6, 7, 8, 9, 8, 9, 10, 10, 4, 11, 12, 11, 13, 0, 13, 7, 1];
  const yoniPts = ['42232221013321', '24332222312320', '23421213312031', '33242111122202', '22124212210211', '22212402213321', '22111042222212', '12312224303221', '03312223412221', '11121120141121', '32220323214221', '33022322212432', '22301212222342', '10121121111224'].map(r => [...r].map(Number));
  const ganaOf = [0, 1, 2, 1, 0, 1, 0, 0, 2, 2, 1, 1, 0, 2, 0, 2, 0, 2, 2, 1, 1, 0, 2, 2, 1, 1, 0];
  const ganaPts = [[6, 5, 1], [6, 6, 0], [0, 0, 6]]; // [groom][bride], deva manushya rakshasa
  const nadiOf = n => [0, 1, 2, 2, 1, 0][n % 6];
  const rel = { Sun: 'Moon Mars Jupiter|Venus Saturn', Moon: 'Sun Mercury|', Mars: 'Sun Moon Jupiter|Mercury', Mercury: 'Sun Venus|Moon', Jupiter: 'Sun Moon Mars|Mercury Venus', Venus: 'Mercury Saturn|Sun Moon', Saturn: 'Mercury Venus|Sun Moon Mars' };
  const friend = (a, b) => { if (a === b) return 1; const [f, e] = rel[a].split('|'); return f.split(' ').includes(b) ? 1 : e.split(' ').includes(b) ? -1 : 0; };
  function match(g, b) { // moon longitudes of groom and bride
    const gs = sign(g), bs = sign(b), gn = star(g).n, bn = star(b).n;
    const tara = (x, y) => [3, 5, 7].includes((mod(y - x, 27) + 1) % 9) ? 0 : 1.5;
    const f1 = friend(lords[gs], lords[bs]), f2 = friend(lords[bs], lords[gs]);
    const maitri = { '2': 5, '1': 4 }[f1 + f2] ?? (f1 + f2 === 0 ? (f1 ? 1 : 3) : f1 + f2 === -1 ? .5 : 0);
    const d = mod(bs - gs, 12);
    const rows = [
      ['varna', 1, varna[gs] >= varna[bs] ? 1 : 0, varna[gs], varna[bs]],
      ['vashya', 2, vashyaPts[vashyaOf(g)][vashyaOf(b)], vashyaOf(g), vashyaOf(b)],
      ['tara', 3, tara(gn, bn) + tara(bn, gn), gn, bn],
      ['yoni', 4, yoniPts[yoniOf[gn]][yoniOf[bn]], yoniOf[gn], yoniOf[bn]],
      ['maitri', 5, maitri, lords[gs], lords[bs]],
      ['gana', 6, ganaPts[ganaOf[gn]][ganaOf[bn]], ganaOf[gn], ganaOf[bn]],
      ['bhakoot', 7, [1, 11, 4, 8, 5, 7].includes(d) ? 0 : 7, gs, bs],
      ['nadi', 8, nadiOf(gn) === nadiOf(bn) ? 0 : 8, nadiOf(gn), nadiOf(bn)]
    ].map(([id, max, pts, a, z]) => ({ id, max, pts, groom: a, bride: z }));
    return { rows, total: rows.reduce((s, r) => s + r.pts, 0) };
  }

  /* ---------- life areas ---------- */
  // Each check: [id, weight, found, planets that explain it as [planet, house it rules or 0]]
  const good = [1, 4, 5, 7, 9, 10]; // kendra and trikona
  const drishti = { Mars: [4, 7, 8], Jupiter: [5, 7, 9], Saturn: [3, 7, 10] };
  function areas(c) {
    const by = Object.fromEntries(c.planets.map(p => [p.id, p]));
    const ruler = h => lords[(c.first + h - 1) % 12], at = id => by[id].house, L = h => [ruler(h), h];
    const inside = (id, hs) => hs.includes(at(id));
    const dwell = (h, skip = []) => c.planets.filter(p => p.house === h && !skip.includes(p.id)).map(p => [p.id, 0]);
    const sees = (id, h) => (drishti[id] || [7]).includes(mod(h - at(id), 12) + 1);
    const firm = id => ['own', 'exalted'].includes(by[id].dignity);
    // linked: one planet rules both, they sit together, they face each other, or they swap signs
    const linked = (a, b) => { const x = ruler(a), y = ruler(b); if (x === y) return a !== 2 || b !== 11; return at(x) === at(y) || mod(at(x) - at(y), 12) === 6 || (lords[by[x].sign] === y && lords[by[y].sign] === x); };
    const link = pairs => { const f = pairs.find(([a, b]) => linked(a, b)); return [!!f, f ? f.map(L) : []]; };
    const kind = ['Jupiter', 'Venus', 'Mercury', 'Moon'], hard = ['Saturn', 'Mars', 'Rahu', 'Ketu'];
    const only = (h, set) => dwell(h).filter(([id]) => set.includes(id));
    const some = a => [a.length > 0, a], one = (ok, ...who) => [ok, who];
    const jup = h => [at('Jupiter') === h || sees('Jupiter', h) || at('Jupiter') === at(ruler(h)) && ruler(h) !== 'Jupiter' || sees('Jupiter', at(ruler(h))), [['Jupiter', 0], ...(ruler(h) === 'Jupiter' ? [] : [L(h)])]];
    const under = only(4, hard), l4out = inside(ruler(4), [6, 8, 12]);
    const lagnaSign = c.first, movable = [0, 3, 6, 9];
    const nav7 = by[ruler(7)].nav;
    const rules = {
      foreign: [
        ['f1', 2, ...one(inside('Rahu', [7, 9, 12]), ['Rahu', 0])],
        ['f2', 2, ...link([[12, 1], [12, 9], [12, 10], [12, 4]])],
        ['f3', 2, ...one(inside(ruler(1), [9, 12]), L(1))],
        ['f4', 1, ...some(dwell(12, ['Rahu']))],
        ['f5', 1, under.length > 0 || l4out, [...under, ...(l4out || !under.length ? [L(4)] : [])]],
        ['f6', 1, movable.includes(lagnaSign) && movable.includes(by.Moon.sign), []]
      ],
      career: [
        ['c1', 2, ...one(inside(ruler(10), good), L(10))],
        ['c2', 2, ...link([[10, 9], [10, 1], [10, 5]])],
        ['c3', 1, ...some(dwell(10))],
        ['c4', 1, ...one(firm(ruler(10)), L(10))],
        ['c5', 1, ...some(['Sun', 'Saturn'].filter(id => firm(id) || at(id) === 10).map(id => [id, 0]))],
        ['c6', 1, ...jup(10)]
      ],
      marriage: [
        ['m1', 2, ...one(inside(ruler(7), [...good, 11]), L(7))],
        ['m2', 2, ...one(firm('Venus') || inside('Venus', good), ['Venus', 0])],
        ['m3', 1, ...some(only(7, kind))],
        ['m4', 1, only(7, hard).length === 0, only(7, hard)],
        ['m5', 1, ...jup(7)],
        ['m6', 1, ...one(firm(ruler(7)) || ['own', 'exalted'].includes(dignity(ruler(7), nav7)), L(7))]
      ],
      money: [
        ['w1', 2, ...one(inside(ruler(2), [...good, 2, 11]), L(2))],
        ['w2', 2, ...one(inside(ruler(11), [...good, 2, 11]), L(11))],
        ['w3', 2, ...link([[2, 11], [2, 9], [11, 9]])],
        ['w4', 1, ...some([...only(2, kind), ...only(11, kind)])],
        ['w5', 1, ...one(inside(ruler(1), [2, 11]), L(1))],
        ['w6', 1, ...one(firm('Jupiter') || inside('Jupiter', good), ['Jupiter', 0])]
      ],
      children: [
        ['k1', 2, ...one(inside(ruler(5), [...good, 11]), L(5))],
        ['k2', 2, ...one(firm('Jupiter') || inside('Jupiter', good), ['Jupiter', 0])],
        ['k3', 1, ...some(only(5, kind))],
        ['k4', 1, only(5, hard).length === 0, only(5, hard)],
        ['k5', 1, ...jup(5)],
        ['k6', 1, ...one(firm(ruler(5)) || ['own', 'exalted'].includes(dignity(ruler(5), saptamsa(by[ruler(5)].lon))), L(5))]
      ]
    };
    const ids1 = h => dwell(h).map(x => x[0]);
    const active = { foreign: ['Rahu', ruler(12), ruler(9), ...ids1(12)], career: [ruler(10), ...ids1(10)], marriage: ['Venus', ruler(7), ...ids1(7)], money: [ruler(2), ruler(11), ...ids1(2), ...ids1(11)], children: ['Jupiter', ruler(5), ...ids1(5)] };
    return Object.entries(rules).map(([id, list]) => {
      const checks = list.map(([k, weight, found, who]) => ({ id: k, weight, found, who: who.map(([p, rules]) => ({ id: p, rules, house: at(p) })) }));
      const max = checks.reduce((s, x) => s + x.weight, 0), score = checks.reduce((s, x) => s + (x.found ? x.weight : 0), 0);
      return { id, checks, score, max, level: score * 3 < max ? 0 : score * 3 < max * 2 ? 1 : 2, planets: [...new Set(active[id])], tenth: [...new Set([...ids1(10), ruler(10)])] };
    });
  }
  // antardashas between two instants whose lords belong to an area; both = mahadasha lord too
  function windows(periods, planets, from, to) {
    return periods.flatMap(m => m.sub.map(s => ({ maha: m.id, id: s.id, start: Math.max(s.start, from), end: Math.min(s.end, to), full: s.end, both: planets.includes(m.id) })))
      .filter(s => s.end > s.start && planets.includes(s.id));
  }

  /* ---------- one calendar year: running dasha and slow transits ---------- */
  // Houses from the Moon where each slow planet is traditionally helpful
  const gochar = { Jupiter: [2, 5, 7, 9, 11], Saturn: [3, 6, 11], Rahu: [3, 6, 11] };
  function transits(moonSign, from, to) {
    return Object.entries(gochar).map(([id, helpful]) => {
      const spans = [];
      for (let at = from; at < to; at += DAY) {
        const s = sign(longitude(id, A.MakeTime(new Date(at)))), end = Math.min(at + DAY, to), last = spans[spans.length - 1];
        if (last && last.sign === s) last.end = end;
        else { const house = mod(s - moonSign, 12) + 1; spans.push({ sign: s, house, good: helpful.includes(house), start: at, end }); }
      }
      return { id, spans };
    });
  }
  // Returns null for a year that ends before the birth
  function yearView(c, year) {
    const from = Math.max(Date.UTC(year, 0, 1), c.ms), to = Date.UTC(year + 1, 0, 1);
    if (from >= to) return null;
    const list = areas(c), moon = c.planets.find(p => p.id === 'Moon');
    const periods = dasha(moon.lon, c.ms).flatMap(m => m.sub.filter(s => s.end > from && s.start < to).map(s => {
      const houses = [c.planets.find(p => p.id === s.id).house, ...lords.map((l, i) => l === s.id ? mod(i - c.first, 12) + 1 : 0).filter(Boolean)];
      return { maha: m.id, id: s.id, start: Math.max(s.start, from), end: Math.min(s.end, to), houses: [...new Set(houses)], areas: list.filter(a => a.planets.includes(s.id)).map(a => a.id) };
    }));
    const slow = transits(moon.sign, from, to), spans = slow.flatMap(x => x.spans);
    const share = spans.reduce((n, s) => n + (s.good ? s.end - s.start : 0), 0) / spans.reduce((n, s) => n + s.end - s.start, 0);
    const sade = slow.find(x => x.id === 'Saturn').spans.filter(s => [12, 1, 2].includes(s.house));
    return { periods, transits: slow, sade, level: share < 1 / 3 ? 0 : share < 2 / 3 ? 1 : 2 };
  }

  /* ---------- numerology ---------- */
  const digits = s => [...String(s)].reduce((a, c) => a + (+c || 0), 0);
  const reduce = (n, keep) => { while (n > 9 && !(keep && [11, 22, 33].includes(n))) n = digits(n); return n; };
  const chaldean = {}, pyth = {};
  ['AIJQY', 'BKR', 'CGLS', 'DMT', 'EHNX', 'UVW', 'OZ', 'FP'].forEach((l, i) => [...l].forEach(c => chaldean[c] = i + 1));
  [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].forEach((c, i) => pyth[c] = i % 9 + 1);
  function birthNumbers(date, year) {
    const [y, m, d] = date.split('-').map(Number);
    const sum = digits(date), path = reduce(reduce(d, 1) + reduce(m, 1) + reduce(y, 1), 1);
    return { mulank: reduce(d), bhagyank: reduce(sum), sum, master: path > 9 ? path : 0, year: reduce(digits(d) + digits(m) + digits(year)) };
  }
  function nameNumbers(name, system) {
    const map = system === 'pyth' ? pyth : chaldean;
    const letters = [...name.normalize('NFD').toUpperCase()].filter(c => map[c]).map(c => ({ c, v: map[c], vowel: 'AEIOU'.includes(c) }));
    const add = f => letters.filter(f).reduce((s, l) => s + l.v, 0);
    const all = add(() => 1), v = add(l => l.vowel), k = add(l => !l.vowel);
    return { letters, total: all, name: reduce(all), vowels: v, soul: reduce(v), consonants: k, outer: reduce(k) };
  }

  const api = { ids, chart, dasha, areas, windows, yearView, match, birthNumbers, nameNumbers, toUTC, zoneOffset, sign, star, navamsa, saptamsa, lords, yoniPts, mod, YEAR };
  if (typeof module !== 'undefined') module.exports = api; else root.Jyotish = api;
})(typeof window !== 'undefined' ? window : globalThis);
