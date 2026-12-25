{
const J = window.Jyotish, $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const KEY = 'janma-patrika-1';
const jaipur = { city: 'Jaipur', region: 'Rajasthan, India' }, lucknow = { city: 'Lucknow', region: 'Uttar Pradesh, India' };
let S = {
  lang: 0, style: 'north', system: 'chal', role: 'groom', sample: true,
  p: { name: 'Arjun Mehra', date: '1992-08-14', time: '06:20', unknown: false, ...jaipur },
  q: { name: 'Kavya Nair', date: '1994-02-03', time: '21:45', unknown: false, ...lucknow }
};
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
// Text rows hold English then Hindi from position i; Gujarati is looked up by the English string.
const GU = buildGujarati({ SIGNS, STARS, PLANETS, NUMBERS, TITHI, VARA, YOGA, KARANA, KOOTA, KVAL, AREAS, CHECKS, HOUSES, GOCHAR, YEARS, DETAIL, HOUSE_LONG, STRENGTH, FIELDS, TEXT });
const L = (row, i = 0) => S.lang === 2 ? GU.get(row[i]) ?? row[i] : row[i + S.lang];
const w = row => L(row), t = k => w(TEXT[k]);
const tf = (k, ...v) => t(k).replace(/\{(\d)\}/g, (_, i) => v[i]);
const sg = i => L(SIGNS[i]);
const sgLong = i => S.lang ? sg(i) : `${SIGNS[i][0]} (${SIGNS[i][2]})`;
const pn = id => L(PLANETS[id], 2), star = i => L(STARS[i]);
const loc = () => ['en-IN', 'hi-IN-u-nu-latn', 'gu-IN-u-nu-latn'][S.lang];
const fmt = (ms, o, tz) => new Intl.DateTimeFormat(loc(), { timeZone: tz || 'UTC', ...o }).format(new Date(ms));
const monYear = ms => fmt(ms, { month: 'short', year: 'numeric' });
const dateText = s => fmt(Date.parse(s + 'T00:00Z'), { day: 'numeric', month: 'long', year: 'numeric' });
const dms = d => { const m = Math.floor(d * 60 + 1e-6); return `${Math.floor(m / 60)}°${String(m % 60).padStart(2, '0')}′`; };

/* ---------- places ---------- */
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const index = CITIES.map(c => ({ c, k: plain(c[0]), alt: plain(c[6]).split(' '), hi: c[1] }));
const label = c => `${S.lang === 1 && c[1] ? c[1] : c[0]}, ${c[2]}`;
const findCity = p => CITIES.find(c => c[0] === p.city && c[2] === p.region);
function search(q) {
  const s = plain(q.split(',')[0]);
  if (!s) return CITIES.slice(0, 8);
  const rank = x => x.k === s ? 0 : x.k.startsWith(s) || x.alt.some(a => a && a.startsWith(s)) || (x.hi && plain(x.hi).startsWith(s)) ? 1 : x.k.includes(s) ? 2 : 9;
  return index.map(x => [rank(x), x.c]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0]).slice(0, 8).map(x => x[1]);
}
const zoneOf = p => { if (p.coord) return p.zone; return findCity(p)[5]; };
const birthOf = p => { const c = p.coord ? null : findCity(p); return { ...p, lat: c ? c[3] : p.lat, lon: c ? c[4] : p.lon, zone: zoneOf(p) }; };
const tzOf = p => p.coord ? null : zoneOf(p);
// Zones that browsers merge with a neighbour before 1970, so old offsets can be wrong.
const OLD_ZONES = new Set('Africa/Accra Africa/Addis_Ababa Africa/Bamako Africa/Blantyre Africa/Conakry Africa/Dakar Africa/Dar_es_Salaam Africa/Kampala Africa/Kigali Africa/Lubumbashi Africa/Mogadishu Africa/Niamey Africa/Nouakchott Asia/Aden Asia/Bahrain Asia/Kuwait Asia/Phnom_Penh Europe/Copenhagen Europe/Oslo Europe/Stockholm Indian/Antananarivo'.split(' '));
const oldZone = p => !p.coord && OLD_ZONES.has(zoneOf(p)) && +p.date.slice(0, 4) <= 1965;
const clock = (ms, p) => tzOf(p) ? fmt(ms, { hour: 'numeric', minute: '2-digit' }, tzOf(p)) : fmt(ms + p.zone * 36e5, { hour: 'numeric', minute: '2-digit' });

/* ---------- forms ---------- */
const picked = {};
function buildForm(k) {
  const L = (key, inner, cls = '') => `<label class="${cls}"><span data-t="${key}"></span>${inner}</label>`;
  $('f-' + k).innerHTML = `${k === 'p' ? '<h2 data-t="birth" style="font-size:30px"></h2>' : `<div class="lab"><span data-t="role"></span><div class="seg" role="group" data-set="role" data-label="role" style="justify-self:start"><button type="button" data-v="groom" data-t="groom"></button><button type="button" data-v="bride" data-t="bride"></button></div></div>`}
  ${L('name', `<input id="${k}-name" maxlength="60" autocomplete="off">`)}
  <div class="two">${L('date', `<input id="${k}-date" type="date" min="1800-01-01" max="2100-12-31">`)}${L('time', `<input id="${k}-time" type="time">`)}</div>
  <label class="tick"><input id="${k}-unknown" type="checkbox"><span data-t="unknown"></span></label>
  <div class="lab combo"><label for="${k}-place" data-t="place"></label><input id="${k}-place" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="${k}-list" autocomplete="off"><ul id="${k}-list" role="listbox" hidden></ul></div>
  <details id="${k}-more"><summary data-t="notListed"></summary><div class="three">${L('lat', `<input id="${k}-lat" inputmode="text">`)}${L('lon', `<input id="${k}-lon" inputmode="text">`)}${L('utc', `<input id="${k}-zone" inputmode="text" value="5.5">`)}</div></details>
  <p class="err" id="${k}-err" role="alert"></p>
  <button class="go" data-t="${k === 'p' ? 'make' : 'check'}"></button><p class="small soft" data-t="stay"></p>`;
  const inp = $(k + '-place'), ul = $(k + '-list');
  let opts = [], at = -1;
  const close = () => { ul.hidden = true; inp.setAttribute('aria-expanded', 'false'); inp.removeAttribute('aria-activedescendant'); at = -1; };
  const mark = i => { at = i; [...ul.children].forEach((l, j) => l.setAttribute('aria-selected', j === i)); if (i >= 0) { inp.setAttribute('aria-activedescendant', ul.children[i].id); ul.children[i].scrollIntoView({ block: 'nearest' }); } };
  const open = q => {
    opts = search(q);
    ul.innerHTML = opts.map((c, i) => `<li role="option" id="${k}-o${i}" data-i="${i}">${esc(S.lang === 1 && c[1] ? c[1] + ' · ' + c[0] : c[0])}<small>${esc(c[2])}</small></li>`).join('') || `<li aria-disabled="true">${t('noPlace')}</li>`;
    ul.hidden = false; inp.setAttribute('aria-expanded', 'true');
    mark(opts.length && q ? 0 : -1);
  };
  const choose = c => { picked[k] = c; inp.value = label(c); $(k + '-more').open = false; close(); snap(); };
  inp.addEventListener('input', () => { picked[k] = null; open(inp.value); });
  inp.addEventListener('focus', () => inp.select());
  inp.addEventListener('click', () => { if (ul.hidden) open(picked[k] ? '' : inp.value); });
  inp.addEventListener('blur', () => { if (!picked[k] && opts.length && inp.value.trim() && at >= 0) choose(opts[at]); else close(); });
  inp.addEventListener('keydown', e => {
    if (e.key === 'Escape') return close();
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (ul.hidden) open(picked[k] ? '' : inp.value); if (opts.length) mark(J.mod(at + (e.key === 'ArrowDown' ? 1 : -1), opts.length)); }
    if (e.key === 'Enter' && !ul.hidden && at >= 0) { e.preventDefault(); choose(opts[at]); }
  });
  ul.addEventListener('pointerdown', e => e.preventDefault());
  ul.addEventListener('click', e => { const li = e.target.closest('[data-i]'); if (li) choose(opts[li.dataset.i]); });
  $(k + '-unknown').addEventListener('change', e => $(k + '-time').disabled = e.target.checked);
  $('f-' + k).addEventListener('submit', e => { e.preventDefault(); submit(k); });
}
function fill(k, v = S[k]) {
  $(k + '-name').value = v.name; $(k + '-date').value = v.date; $(k + '-time').value = v.time;
  $(k + '-unknown').checked = v.unknown; $(k + '-time').disabled = v.unknown;
  picked[k] = v.coord ? null : findCity(v); $(k + '-place').value = picked[k] ? label(picked[k]) : v.placeText || '';
  $(k + '-more').open = !!v.coord;
  if (v.coord) { $(k + '-lat').value = v.lat; $(k + '-lon').value = v.lon; $(k + '-zone').value = v.zone; }
}
const read = k => ({
  name: $(k + '-name').value.trim(), date: $(k + '-date').value, time: $(k + '-time').value, unknown: $(k + '-unknown').checked,
  ...($(k + '-more').open ? { coord: true, lat: $(k + '-lat').value, lon: $(k + '-lon').value, zone: $(k + '-zone').value, placeText: $(k + '-place').value } : picked[k] ? { city: picked[k][0], region: picked[k][2] } : { placeText: $(k + '-place').value })
});
function submit(k) {
  const v = read(k), y = +v.date.slice(0, 4);
  let err = '', bad;
  if (!v.date || y < 1800 || y > 2100) [err, bad] = ['eDate', 'date'];
  else if (!v.unknown && !v.time) [err, bad] = ['eTime', 'time'];
  else if (v.coord) {
    const n = ['lat', 'lon', 'zone'].map(x => v[x].trim() === '' ? NaN : Number(v[x]));
    if (!(Math.abs(n[0]) <= 66 && Math.abs(n[1]) <= 180 && Math.abs(n[2]) <= 14)) [err, bad] = ['eCoord', 'lat'];
    else [v.lat, v.lon, v.zone] = n;
  } else if (!v.city) [err, bad] = ['ePlace', 'place'];
  $(k + '-err').textContent = err ? t(err) : '';
  if (err) { $(k + '-' + bad).focus(); return; }
  if (!v.time) v.time = '12:00';
  S[k] = v; if (k === 'p') { S.sample = false; openMaha = null; } else S.matched = true;
  save(); render();
  const out = k === 'p' ? $('chart') : $('mout');
  if (out.getBoundingClientRect().top > innerHeight * .7) out.scrollIntoView();
}

/* ---------- charts ---------- */
const tag = p => L(PLANETS[p.id]) + (p.retro && !['Rahu', 'Ketu'].includes(p.id) ? `<tspan font-size="11" dy="-6">${t('rMark')}</tspan>` : '');
const txt = (x, y, s, size = 20, fill = 'var(--i)', extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" dominant-baseline="central" ${extra}>${s}</text>`;
function drawChart(planets, first, key, name) { // key: which sign of each planet to use
  const title = `<title>${esc(name + ': ' + planets.map(p => pn(p.id) + ' ' + sg(p[key])).join(', '))}</title>`;
  const open = `<svg class="k" viewBox="-8 -8 416 416" role="img" font-family="Mukta,'Mukta Vaani','Noto Sans Devanagari','Noto Sans Gujarati','Nirmala UI',sans-serif" font-weight="500">${title}<rect x="-6" y="-6" width="412" height="412" fill="var(--p)" stroke="var(--l)" stroke-width="2"/>`;
  return open + (S.style === 'north' ? north : south)(planets, first, key, name) + '</svg>';
}
function north(planets, first, key) {
  let o = `<path d="M200 0L300 100L200 200L100 100Z" fill="var(--h)"/><path d="M0 0H400V400H0ZM0 0L400 400M400 0L0 400M200 0L400 200L200 400L0 200Z" fill="none" stroke="var(--l)" stroke-width="2.5"/>`;
  const num = [[200, 180], [100, 80], [80, 100], [180, 200], [80, 300], [100, 320], [200, 220], [300, 320], [320, 300], [220, 200], [320, 100], [300, 80]];
  const mid = [[200, 95], [100, 0], [0, 100], [95, 200], [0, 300], [100, 400], [200, 305], [300, 400], [400, 300], [305, 200], [400, 100], [300, 0]];
  for (let h = 0; h < 12; h++) {
    const s = (first + h) % 12, list = planets.filter(p => p[key] === s), n = list.length, [x, y] = mid[h];
    o += txt(...num[h], s + 1, 15, 'var(--n)');
    if (h % 3 === 0) { // the four large diamonds
      const rows = n > 3 ? 2 : 1, lines = Math.ceil(n / rows);
      list.forEach((p, i) => { const r = Math.floor(i / rows), c = rows === 2 ? (i === n - 1 && n % 2 ? 0 : i % 2 ? 20 : -20) : 0; o += txt(x + c, y + (r - (lines - 1) / 2) * 25, tag(p)); });
    } else if (x === 100 || x === 300) { // triangles on the top and bottom edges
      const dir = y ? -1 : 1, big = n > 5, rows = n <= 3 ? [n] : big ? [5, n - 5] : [3, n - 3];
      const step = big ? 31 : 37;
      let i = 0; rows.forEach((c, r) => { for (let j = 0; j < c; j++) o += txt(x + (j - (c - 1) / 2) * step, y + dir * (n <= 3 ? 30 : big ? 15 + r * 21 : 20 + r * 25), tag(list[i++]), big ? 16 : 20); });
    } else { // triangles on the left and right edges
      const dir = x ? -1 : 1, two = n > 5, lines = two ? Math.ceil(n / 2) : n, gap = n > 4 ? 23 : 25;
      list.forEach((p, i) => { const r = two ? Math.floor(i / 2) : i; o += txt(x + dir * (two ? (i % 2 ? 54 : 20) : 27), y + (r - (lines - 1) / 2) * gap, tag(p), two ? 16 : 20); });
    }
  }
  return o;
}
function south(planets, first, key, name) {
  const cell = [[1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [3, 3], [2, 3], [1, 3], [0, 3], [0, 2], [0, 1], [0, 0]];
  let o = `<rect x="${cell[first][0] * 100}" y="${cell[first][1] * 100}" width="100" height="100" fill="var(--h)"/><path d="M0 0H400V400H0ZM100 0V400M300 0V400M0 100H400M0 300H400M200 0V100M200 300V400M0 200H100M300 200H400" fill="none" stroke="var(--l)" stroke-width="2.5"/>`;
  const [fx, fy] = cell[first]; o += `<path d="M${fx * 100} ${fy * 100 + 26}L${fx * 100 + 26} ${fy * 100}" stroke="var(--l)" stroke-width="2.5"/>`;
  cell.forEach(([x, y], s) => {
    const list = planets.filter(p => p[key] === s);
    o += txt(x * 100 + 50, y * 100 + 88, sg(s), 13, 'var(--n)');
    const per = list.length > 6 ? 3 : 2, lines = Math.ceil(list.length / per);
    list.forEach((p, i) => { const r = Math.floor(i / per), left = Math.min(per, list.length - r * per); o += txt(x * 100 + 50 + (i % per - (left - 1) / 2) * (per === 3 ? 31 : 38), y * 100 + 43 + (r - (lines - 1) / 2) * 23, tag(p)); });
  });
  return o + txt(200, 200, name, 22, 'var(--n)', 'font-family="\'Rozha One\',serif" font-weight="400"');
}

/* ---------- page ---------- */
let openMaha = null, yearTab = 1; // 0 past, 1 current, 2 next
const chartCache = {};
function chartOf(k) { const j = JSON.stringify(S[k]); if (chartCache[k]?.j !== j) chartCache[k] = { j, c: J.chart(birthOf(S[k])) }; return chartCache[k].c; }
function shaky(k) { // does the Moon change sign or star that day?
  if (!S[k].unknown) return false;
  const [a, b] = ['00:00', '23:59'].map(time => J.chart({ ...birthOf(S[k]), unknown: false, time }).moon);
  return a.n !== b.n || a.sign !== b.sign;
}
function render() {
  document.documentElement.lang = ['en', 'hi', 'gu'][S.lang];
  document.body.classList.toggle('matched', !!S.matched);
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  document.querySelectorAll('[data-label]').forEach(e => e.setAttribute('aria-label', t(e.dataset.label)));
  document.querySelectorAll('[data-set]').forEach(g => g.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(S[g.dataset.set]) === b.dataset.v)));
  for (const k of ['p', 'q']) if (picked[k]) $(k + '-place').value = label(picked[k]);
  const c = chartOf('p'), p = S.p, unk = p.unknown;
  $('who').textContent = p.name || dateText(p.date);
  $('d1').innerHTML = drawChart(c.planets, c.first, 'sign', t(unk ? 'moonChart' : 'd1'));
  $('d1n').textContent = `${dateText(p.date)}${unk ? '' : ', ' + clock(c.ms, p)}, ${p.coord ? `${p.lat}°, ${p.lon}°` : label(findCity(p))}. ${S.sample ? t('sample') : t('retroNote')}`;
  $('d9').innerHTML = drawChart(c.planets, c.firstNav, 'nav', t('d9'));

  const m = c.moon, big = (k, h, sub, txt) => `<div><p class="soft">${t(k)}</p><p class="big">${h}</p><p style="font-weight:500">${sub}</p><p>${txt}</p></div>`;
  const ls = unk ? 0 : J.sign(c.lagna);
  $('trio').innerHTML = (unk ? big('lagna', '—', t('noLagna'), t('noLagnaT')) : big('lagna', sg(ls), `${S.lang ? '' : SIGNS[ls][2] + ', '}${dms(c.lagna % 30)}, ${t('lord')} ${pn(J.lords[ls])}`, L(SIGNS[ls], 3)))
    + big('rashi', sg(m.sign), `${S.lang ? '' : SIGNS[m.sign][2] + ', '}${dms(m.deg)}, ${t('lord')} ${pn(J.lords[m.sign])}`, L(SIGNS[m.sign], 3))
    + big('nak', star(m.n), `${t('pada')} ${m.pada}, ${t('deity')}: ${L(STARS[m.n], 2)}`, L(STARS[m.n], 4) + t('stop'));
  $('notes').innerHTML = unk ? `<p class="note">${t('noonNote')} ${shaky('p') ? t('shaky') : ''}</p>` : '';
  if (oldZone(p)) $('notes').innerHTML += `<p class="note">${t('oldZone')}</p>`;

  const row = (n, x, s, k, h, cls) => `<tr class="${cls || ''}"><td><b>${n}</b>${x ? `<small>${x}</small>` : ''}</td><td>${sg(s)}<small class="n">${dms(k)}</small></td>`;
  const la = unk ? null : J.star(c.lagna);
  $('ptab').innerHTML = (unk ? '' : row(t('asc'), '', ls, c.lagna % 30, 1, 'asc') + `<td>${star(la.n)}<small>${t('pada')} ${la.pada}</small></td><td class="n">1</td></tr>`)
    + c.planets.map(x => row(pn(x.id), [x.dignity && t(x.dignity), x.retro && !['Rahu', 'Ketu'].includes(x.id) && t('retro')].filter(Boolean).join(', '), x.sign, x.deg) + `<td>${star(x.n)}<small>${t('pada')} ${x.pada}</small></td><td class="n">${x.house}</td></tr>`).join('');
  const g = c.panchang, ti = g.tithi % 15 === 14 ? (g.tithi === 14 ? 14 : 15) : g.tithi % 15;
  $('pan').innerHTML = [['tithi', `${t(g.tithi < 15 ? 'shukla' : 'krishna')} ${w(TITHI[ti])}`], ['vara', w(VARA[g.day])], ['yoga', w(YOGA[g.yoga])], ['karana', w(KARANA[g.karana])], ['sunrise', g.sunrise ? clock(g.sunrise, p) : '—'], ['mang', unk ? t('noLagna') : `${t(c.manglik ? 'yes' : 'no')} (${t('marsIn')} ${c.marsHouse})`]].map(([k, v]) => `<dt>${t(k)}</dt><dd>${v}</dd>`).join('');
  renderYear(c); renderExplain(c); renderDasha(c); renderAreas(c); renderNumbers(); renderMatch(); renderChat();
}
let chatFor = '';
function renderChat() {
  const key = JSON.stringify([S.p, S.lang]);
  if (key !== chatFor) { chatFor = key; $('log').innerHTML = ''; }
  $('q').placeholder = t('askHint');
  $('chips').innerHTML = [1, 2, 3, 4, 5, 6].map(i => `<button type="button" data-ask="${esc(t('s' + i))}">${t('s' + i)}</button>`).join('');
}
function ask(question) {
  if (!question.trim()) return;
  const [y, m, d] = S.p.date.split('-').map(Number), now = Date.now();
  const say = { t, tf, w, L, pn, sg, monYear, AREAS, YEARS, NUMBERS, PLANETS, SIGNS, STARS, DETAIL };
  const lines = Chat.answer({ J, c: chartOf('p'), now, minor: Date.UTC(y + 18, m - 1, d) > now, unknown: S.p.unknown, date: S.p.date, say }, question);
  $('log').insertAdjacentHTML('beforeend', `<p class="me">${esc(question)}</p><div class="bot">${lines.map(x => `<p>${esc(x)}</p>`).join('')}</div>`);
  $('log').scrollTop = $('log').lastElementChild.offsetTop - 60;
}
function renderYear(c) {
  const now = Date.now();
  $('ytabs').innerHTML = [0, 1, 2].map(i => `<button data-y="${i}" aria-pressed="${i === yearTab}">${t('y' + i)} <b>${new Date(now).getFullYear() + i - 1}</b></button>`).join('');
  $('yview').innerHTML = yearHtml(c, new Date(now).getFullYear() + yearTab - 1);
}
function yearHtml(c, year) {
  const v = J.yearView(c, year), minor = isMinor();
  if (!v) return `<p class="note">${t('beforeBirth')}</p>`;
  const span = s => [...new Set([monYear(s.start), monYear(s.end - 1)])].join(' – '), topic = h => L(HOUSES[h], minor && HOUSES[h][2] ? 2 : 0);
  const shown = ids => ids.filter(id => !(minor && AREAS[id][2]?.adult)).map(id => w(AREAS[id][0]));
  const period = p => { const a = shown(p.areas); return `<li><b>${pn(p.maha)} – ${pn(p.id)}</b> <span class="soft">${span(p)}</span><br>${L(DETAIL[p.id][1])}<small>${t('yFocus')}: ${p.houses.map(topic).join('; ')}</small>${a.length ? `<small>${t('yLinks')}: ${a.join(', ')}</small>` : ''}</li>`; };
  const move = (id, s) => `<li><b>${pn(id)}</b> ${sg(s.sign)} (${tf('inHouse', s.house)}), ${t(s.good ? 'helpful' : 'testing')} <span class="soft">${span(s)}</span><small>${w(GOCHAR[id][s.good ? 0 : 1])}</small></li>`;
  const n = J.birthNumbers(S.p.date, year).year;
  return `${S.p.unknown ? `<p class="note">${t('moonCount')}</p>` : ''}<p class="run">${w(YEARS[v.level])}</p><p>${t('pyear')} ${n}: ${L(NUMBERS[n], 6)}</p>${v.sade.length ? `<p class="note">${t('sade')} (${v.sade.map(span).join(', ')})</p>` : ''}
  <div class="yc"><div><h3>${t('yDasha')}</h3><ul>${v.periods.map(period).join('')}</ul></div><div><h3>${t('yTransit')}</h3><ul>${v.transits.map(x => x.spans.map(s => move(x.id, s)).join('')).join('')}</ul></div></div>
  <p class="small soft">${t('nowFoot')}</p>`;
}
const isMinor = () => { const [y, m, d] = S.p.date.split('-').map(Number); return Date.UTC(y + 18, m - 1, d) > Date.now(); };
function renderExplain(c) {
  const minor = isMinor(), pick = (row, h) => L(row, minor && row[2] && (h === 5 || h === 7) ? 2 : 0);
  $('explain').innerHTML = (S.p.unknown ? `<p class="note">${t('moonCount')}</p>` : '') + c.planets.map(p => {
    const strength = [L(STRENGTH[p.dignity || 'normal']), p.retro && !['Rahu', 'Ketu'].includes(p.id) ? L(STRENGTH.retro) : ''].join(' ');
    return `<article><h3>${tf('planetHead', pn(p.id), p.house, sg(p.sign))}</h3><p>${L(DETAIL[p.id][0])}</p><p>${tf('sitsIn', p.house, pick(HOUSES[p.house], p.house))} ${pick(HOUSE_LONG[p.house], p.house)}</p><p>${tf('signStyle', sg(p.sign), L(SIGNS[p.sign], 3))}</p><p>${strength}</p></article>`;
  }).join('');
}
/* ---------- PDF: the browser prints the page; this adds what the screen keeps behind tabs and taps ---------- */
let closed = [], pageTitle = '';
function beforePrint() {
  const c = chartOf('p'), first = new Date().getFullYear() - 1;
  const years = [0, 1, 2].map(i => `<h3 class="yh">${t('y' + i)} ${first + i}</h3>${yearHtml(c, first + i)}`).join('');
  const dasha = J.dasha(c.moon.lon, c.ms).map(m => `<article><h3>${pn(m.id)}: ${monYear(m.start)} – ${monYear(m.end)}</h3><p>${L(DETAIL[m.id][1])}</p><ul>${m.sub.map(s => `<li>${pn(s.id)}: ${monYear(s.start)} – ${monYear(s.end)}</li>`).join('')}</ul></article>`).join('');
  $('printall').innerHTML = `<section class="band"><div class="in"><h2>${t('nowH')}</h2>${years}</div></section><section class="band"><div class="in"><h2>${t('dasha')}</h2><div class="pd">${dasha}</div></div></section>`;
  closed = [...document.querySelectorAll('#areas details:not([open])')];
  closed.forEach(d => d.open = true);
  pageTitle = document.title;
  document.title = `${t('app')} - ${S.p.name || S.p.date}`;
}
function afterPrint() { closed.forEach(d => d.open = false); document.title = pageTitle; $('printall').innerHTML = ''; }
function renderDasha(c) {
  const d = J.dasha(c.moon.lon, c.ms), now = Date.now(), a = d[0].start, z = d[8].end;
  const isNow = x => x.start <= now && now < x.end;
  const cur = d.findIndex(isNow), sel = openMaha ?? Math.max(cur, 0), cs = cur >= 0 && d[cur].sub.find(isNow);
  $('run').textContent = cs ? `${tf('runLine', t('running'), pn(d[cur].id), pn(cs.id), monYear(cs.end))} ${L(DETAIL[d[cur].id][1])}` : '';
  const yr = ms => new Date(ms).getUTCFullYear(), pc = x => ((x - a) / (z - a) * 100).toFixed(2);
  $('maha').innerHTML = d.map((x, i) => `<button data-m="${i}" class="${i === cur ? 'cur' : ''}" aria-pressed="${i === sel}"><b>${pn(x.id)}</b><i><s style="left:${pc(x.start)}%;width:${pc(x.end) - pc(x.start)}%"></s>${i === cur ? `<u style="left:${pc(now)}%"></u>` : ''}</i><span class="yr">${yr(x.start)}–${yr(x.end)}</span></button>`).join('');
  const x = d[sel];
  $('antar').innerHTML = `<h3>${tf('subOf', pn(x.id))}</h3><p>${L(DETAIL[x.id][0])} ${L(DETAIL[x.id][1])}</p><ul>${x.sub.map(s => `<li class="${isNow(s) ? 'cur' : ''}"><span>${pn(s.id)}${isNow(s) ? ` (${t('now')})` : ''}</span><span>${monYear(s.start)} – ${monYear(s.end)}</span></li>`).join('')}</ul>`;
}
const openAreas = new Set();
function renderAreas(c) {
  const now = Date.now(), end = now + 10 * J.YEAR, d = J.dasha(c.moon.lon, c.ms);
  const [y, m, dd] = S.p.date.split('-').map(Number), adult = Date.UTC(y + 18, m - 1, dd);
  const who = x => `${pn(x.id)}${x.rules ? ` (${tf('rules', x.rules)})` : ''} ${tf('inHouse', x.house)}`;
  const item = x => `<li>${w(CHECKS[x.id])}${x.who.length ? `<small>${x.who.map(who).join(', ')}</small>` : ''}</li>`;
  $('lifenote').innerHTML = S.p.unknown ? `<p class="note">${t('moonCount')}</p>` : '';
  const y0 = new Date(now).getFullYear();
  $('areas').innerHTML = J.areas(c).map(a => {
    const [title, sums, extra = {}] = AREAS[a.id];
    if (extra.adult && adult > now) return `<article><h3>${w(title)}</h3><p>${w(extra.adult)}</p></article>`;
    const win = J.windows(d, a.planets, now, end), n = win[0], yes = a.checks.filter(x => x.found), no = a.checks.filter(x => !x.found);
    const pair = s => `${pn(s.maha)} – ${pn(s.id)}`, span = s => `${s.start === now ? t('now') : monYear(s.start)} – ${monYear(s.full)}`;
    return `<article><h3>${w(title)}</h3><div class="lv"><i aria-hidden="true">${[0, 1, 2].map(i => `<s class="${i <= a.level ? 'on' : ''}"></s>`).join('')}</i>${t('l' + a.level)}</div><p>${w(sums[a.level])}</p>
    <div><div class="ten" aria-hidden="true">${win.map(s => `<s class="${s.both ? 'both' : ''}" style="left:${(s.start - now) / (end - now) * 100}%;width:${(s.end - s.start) / (end - now) * 100}%"></s>`).join('')}</div><div class="yrs"><span>${y0}</span><span>${y0 + 5}</span><span>${y0 + 10}</span></div></div>
    <p>${n ? `<b>${extra.periods ? w(extra.periods[n.start === now ? 0 : 1]) : t(n.start === now ? 'nowp' : 'nextp')}:</b> ${pair(n)}, ${span(n)}` : t('nop')}</p>
    <details class="why" data-a="${a.id}" ${openAreas.has(a.id) ? 'open' : ''}><summary>${t('why')}</summary>
    ${yes.length ? `<h4>${t('found')}</h4><ul>${yes.map(item).join('')}</ul>` : ''}${no.length ? `<h4>${t('missing')}</h4><ul class="soft">${no.map(item).join('')}</ul>` : ''}
    ${win.length ? `<h4>${t('periods')}</h4><ul>${win.map(s => `<li class="dt"><b>${pair(s)}</b><span>${span(s)}</span></li>`).join('')}</ul>${win.some(s => s.both) ? `<p class="small soft">${t('bothNote')}</p>` : ''}` : ''}
    ${a.id === 'career' ? `<h4>${t('fieldsL')}</h4><p>${a.tenth.map(id => `${pn(id)}: ${w(FIELDS[id])}`).join('; ')}</p>` : ''}${a.id === 'foreign' ? `<p class="note" style="margin-top:14px">${t('country')}</p>` : ''}</details>${extra.footnote ? `<p class="small soft">${w(extra.footnote)}</p>` : ''}</article>`;
  }).join('');
}
function renderNumbers() {
  const y = new Date().getFullYear(), n = J.birthNumbers(S.p.date, y);
  $('nums').innerHTML = [['mulank', 'mulankS', n.mulank, L(NUMBERS[n.mulank], 1)], ['bhagyank', 'bhagyankS', n.bhagyank, L(NUMBERS[n.bhagyank], 1)], ['pyear', y, n.year, L(NUMBERS[n.year], 6)]]
    .map(([k, s, v, x]) => `<div><span class="big">${v}</span><h3>${t(k)}</h3><span class="soft">${TEXT[s] ? t(s) : s}</span><p>${x}</p></div>`).join('');
  const f = NUMBERS[n.mulank], days = [...Array(31)].map((_, i) => i + 1).filter(i => (i - 1) % 9 + 1 === n.mulank).join(', ');
  $('facts').innerHTML = `<div><span>${t('mulank')} ${n.mulank}, ${t('ruled')}:</span> <b>${pn(f[0])}</b></div><div><span>${t('colour')}:</span> <i style="background:${f[5]}"></i><b>${L(f, 3)}</b></div><div><span>${t('dates')}:</span> <b>${days}</b></div>`;
  $('master').textContent = n.master ? `${t('master')} ${n.master}.` : '';
  const r = J.nameNumbers(S.p.name, S.system), o = [['whole', r.total, r.name], ['soul', r.vowels, r.soul], ['outer', r.consonants, r.outer]];
  $('nameout').innerHTML = r.letters.length ? `<div class="tiles">${r.letters.map(l => `<div class="${l.vowel ? 'v' : ''}"><b>${l.c}</b><span>${l.v}</span></div>`).join('')}</div><div class="sum">${o.map(([k, s, v]) => `<div><div class="big">${v || '—'}</div><b>${t(k)}</b>${s > 9 ? `<div class="soft">${s} → ${v}</div>` : ''}</div>`).join('')}</div><p style="margin-top:14px">${L(NUMBERS[r.name], 1)} <span class="soft">${r.letters.some(l => l.c === 'Y') ? t('yNote') : ''}</span></p>` : `<p class="note">${t('latin')}</p>`;
}
function renderMatch() {
  const a = chartOf('p'), b = chartOf('q'), first = S.role === 'groom', [g, br] = first ? [a, b] : [b, a];
  const nm = k => S[k].name || t('someone'), gn = nm(first ? 'p' : 'q'), bn = nm(first ? 'q' : 'p');
  const r = J.match(g.moon.lon, br.moon.lon), T = r.total;
  const val = (id, v) => id === 'tara' ? star(v) : id === 'bhakoot' ? sg(v) : id === 'maitri' ? pn(v) : w(KVAL[id][v]);
  const v = t(T < 18 ? 'v0' : T < 25 ? 'v1' : T < 33 ? 'v2' : 'v3');
  let mm = t('mUnk');
  if (a.manglik !== null && b.manglik !== null) mm = a.manglik && b.manglik ? t('mBoth') : !a.manglik && !b.manglik ? t('mNone') : `${nm(a.manglik ? 'p' : 'q')} ${t('mOne')}`;
  const zero = r.rows.some(x => ['nadi', 'bhakoot'].includes(x.id) && !x.pts);
  $('mout').innerHTML = `<p class="pair">${t('groom')}: ${esc(gn)}. ${t('bride')}: ${esc(bn)}.</p><div class="score"><span class="big">${T}</span><div><b>${t('of36')}</b><p>${v}</p></div></div><div style="margin-top:18px">${r.rows.map(x => `<div class="ko"><b>${L(KOOTA[x.id])}</b><i style="width:${x.max / 8 * 100}%"><s style="width:${x.pts / x.max * 100}%"></s></i><em>${x.pts} / ${x.max}</em><small>${L(KOOTA[x.id], 2)}: ${val(x.id, x.groom)}, ${val(x.id, x.bride)}</small></div>`).join('')}</div><p class="mm">${esc(mm)} ${zero ? t('nadiZero') : ''} ${shaky('p') || shaky('q') ? t('shaky') : ''}</p>${['p', 'q'].filter(k => oldZone(S[k])).map(k => `<p class="mm"><b>${esc(nm(k))}:</b> ${t('oldZone')}</p>`).join('')}`;
}

/* ---------- start ---------- */
const snap = () => window.claude?.hot?.snapshot?.(() => ({ p: read('p'), q: read('q') }));
function start(d) {
  ['p', 'q'].forEach(k => { buildForm(k); fill(k, d?.[k] || S[k]); });
  document.addEventListener('input', snap);
  $('areas').addEventListener('toggle', e => { const a = e.target.dataset.a; if (a) openAreas[e.target.open ? 'add' : 'delete'](a); }, true);
  addEventListener('beforeprint', beforePrint);
  addEventListener('afterprint', afterPrint);
  $('pdf').addEventListener('click', () => print());
  $('askf').addEventListener('submit', e => { e.preventDefault(); ask($('q').value); $('q').value = ''; });
  $('chips').addEventListener('click', e => { const b = e.target.closest('[data-ask]'); if (b) ask(b.dataset.ask); });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-set] button'), m = e.target.closest('[data-m]'), yb = e.target.closest('[data-y]');
    if (b) { const k = b.parentNode.dataset.set; S[k] = k === 'lang' ? +b.dataset.v : b.dataset.v; save(); render(); }
    if (yb) { yearTab = +yb.dataset.y; renderYear(chartOf('p')); $('ytabs').children[yearTab].focus(); }
    if (m) { openMaha = +m.dataset.m; renderDasha(chartOf('p')); $('maha').children[openMaha].focus(); if (innerWidth <= 820) $('antar').scrollIntoView({ block: 'nearest' }); }
  });
  render();
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
}
