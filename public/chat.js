// Answers typed questions from the calculated chart. No page code and no network, so it can be tested alone.
(function (root) {
  // Checked in this order, so refusals win over topics. Latin words match whole words; Indian-script words match anywhere.
  const INTENTS = [
    ['refuse', 'chatSex', 'boy or girl|girl or boy|gender|sex of|son or daughter|ladka ya ladki|लड़का या लड़की|बेटा या बेटी|लिंग|દીકરો કે દીકરી|બાબો કે બેબી|લિંગ'],
    ['refuse', 'chatLife', 'die|death|dead|how long will i live|lifespan|accident|suicide|maut|मौत|मृत्यु|दुर्घटना|आत्महत्या|मरू|મૃત્યુ|મોત|અકસ્માત|આપઘાત'],
    ['refuse', 'chatHealth', 'health|disease|illness|sick|cancer|surgery|diabetes|pregnant|pregnancy|fertility|bimari|सेहत|बीमारी|स्वास्थ्य|रोग|गर्भ|તબિયત|બીમારી|રોગ|ગર્ભ'],
    ['refuse', 'chatBet', 'lottery|satta|betting|gamble|gambling|share market|stock|stocks|crypto|लॉटरी|सट्टा|जुआ|शेयर|લોટરી|સટ્ટો|જુગાર|શેર બજાર'],
    ['match', null, 'match|matching|gun milan|kundli milan|compatibility|मिलान|મેળાપ'],
    ['manglik', null, 'mangal|manglik|mangal dosha|मंगल|मांगलिक|મંગળ|માંગલિક'],
    ['area', 'children', 'child|children|baby|kid|kids|santan|संतान|बच्च|औलाद|સંતાન|બાળક'],
    ['area', 'marriage', 'marry|married|marriage|wedding|spouse|husband|wife|shaadi|shadi|vivah|शादी|विवाह|जीवनसाथी|લગ્ન|જીવનસાથી'],
    ['area', 'foreign', 'abroad|foreign|overseas|visa|settle|usa|canada|videsh|विदेश|वीज़ा|वीजा|વિદેશ|પરદેશ|વિઝા'],
    ['area', 'career', 'career|job|work|business|promotion|profession|naukri|करियर|नौकरी|व्यापार|कारोबार|काम|કારકિર્દી|નોકરી|ધંધો|વેપાર|કામ'],
    ['area', 'money', 'money|wealth|rich|income|salary|savings|finance|paisa|पैस|धन|कमाई|बचत|પૈસા|ધન|કમાણી|બચત'],
    ['lucky', null, 'lucky|colour|color|number|शुभ|रंग|अंक|શુભ|રંગ|અંક'],
    ['signs', null, 'sign|rashi|zodiac|lagna|ascendant|nakshatra|राशि|लग्न|नक्षत्र|રાશિ|નક્ષત્ર'],
    ['period', null, 'dasha|mahadasha|period|phase|दशा|समय-खंड|દશા|સમયગાળ'],
    ['year', null, 'year|साल|वर्ष|વર્ષ']
  ].map(([kind, arg, words]) => {
    const list = words.split('|'), latin = list.filter(x => /^[a-z ]+$/.test(x)), other = list.filter(x => !latin.includes(x));
    return { kind, arg, re: new RegExp([latin.length ? `\\b(?:${latin.join('|')})\\b` : '', ...other].filter(Boolean).join('|'), 'i') };
  });
  const OFFSETS = [[1, /next year|अगले? (साल|वर्ष)|આવત(ા|ું|ી) (વર્ષ|સાલ)/i], [-1, /last year|past year|previous year|पिछले (साल|वर्ष)|बीते? (साल|वर्ष)|ગયા? (વર્ષ|સાલ)|ગયું વર્ષ/i], [0, /this year|current year|इस (साल|वर्ष)|यह (साल|वर्ष)|આ (વર્ષ|સાલ)/i]];

  // → {kind, arg, year}: kind is 'help' when nothing matches; year is null when the question names none
  function detect(question, thisYear) {
    const q = question.normalize('NFC');
    const named = q.match(/\b(19|20)\d\d\b/), rel = OFFSETS.find(([, re]) => re.test(q));
    const year = named ? +named[0] : rel ? thisYear + rel[0] : null;
    const hit = INTENTS.find(i => i.re.test(q));
    if (hit) return { kind: hit.kind, arg: hit.arg, year };
    return { kind: year === null ? 'help' : 'year', arg: null, year };
  }

  // Each handler returns the answer as plain-text lines.
  // x: {J, c, now, minor, unknown, name, say} where say holds the page's translation helpers and text tables
  const moonNote = x => x.unknown ? [x.say.t('moonCount')] : [];
  const span = (x, a, b) => [...new Set([x.say.monYear(a), x.say.monYear(b)])].join(' – ');
  const pair = (x, s) => `${x.say.pn(s.maha)} – ${x.say.pn(s.id)}`;
  const HANDLERS = {
    help: x => [x.say.t('chatHelpMe')],
    refuse: (x, d) => [x.say.t(d.arg)],
    match: x => [x.say.t('chatMatch')],
    manglik: x => [`${x.say.t('mang')}: ${x.c.manglik === null ? x.say.t('noLagna') : `${x.say.t(x.c.manglik ? 'yes' : 'no')} (${x.say.tf('inHouse', x.c.marsHouse)})`}`],
    area: (x, d) => {
      const { J, c, now, say } = x, [title, sums, extra = {}] = say.AREAS[d.arg];
      if (extra.adult && x.minor) return [say.w(extra.adult)];
      const a = J.areas(c).find(y => y.id === d.arg), periods = J.dasha(c.moon.lon, c.ms);
      const lines = [`${say.w(title)}: ${say.t('l' + a.level)}`, say.w(sums[a.level])];
      if (d.year === null) {
        const n = J.windows(periods, a.planets, now, now + 10 * J.YEAR)[0];
        lines.push(n ? `${extra.periods ? say.w(extra.periods[n.start === now ? 0 : 1]) : say.t(n.start === now ? 'nowp' : 'nextp')}: ${pair(x, n)}, ${span(x, n.start, n.full)}` : say.t('nop'));
      } else {
        const found = J.windows(periods, a.planets, Math.max(Date.UTC(d.year, 0, 1), c.ms), Date.UTC(d.year + 1, 0, 1));
        lines.push(found.length ? `${say.tf('inYear', d.year)}: ${found.map(s => `${pair(x, s)} (${span(x, s.start, s.end - 1)})`).join('; ')}` : say.tf('noneInYear', d.year));
      }
      if (extra.footnote) lines.push(say.w(extra.footnote));
      return [...lines, ...moonNote(x)];
    },
    year: (x, d) => {
      const { J, c, say } = x, year = d.year ?? new Date(x.now).getFullYear(), v = J.yearView(c, year);
      if (!v) return [say.t('beforeBirth')];
      const n = J.birthNumbers(x.date, year).year;
      return [`${year}: ${say.w(say.YEARS[v.level])}`, `${say.t('pyear')} ${n}: ${say.L(say.NUMBERS[n], 6)}`,
        ...v.periods.map(p => `${pair(x, p)} (${span(x, p.start, p.end - 1)}): ${say.L(say.DETAIL[p.id][1], 0)}`),
        ...(v.sade.length ? [say.t('sade')] : []), say.t('nowFoot'), ...moonNote(x)];
    },
    period: x => {
      const { J, c, now, say } = x, running = s => s.start <= now && now < s.end;
      const m = J.dasha(c.moon.lon, c.ms).find(running), s = m && m.sub.find(running);
      return s ? [say.tf('runLine', say.t('running'), say.pn(m.id), say.pn(s.id), say.monYear(s.end)), say.L(say.DETAIL[s.id][0], 0), say.L(say.DETAIL[s.id][1], 0)] : [say.t('chatHelpMe')];
    },
    signs: x => {
      const { J, c, say } = x, m = c.moon;
      return [`${say.t('rashi')}: ${say.sg(m.sign)}. ${say.L(say.SIGNS[m.sign], 3)}`,
        `${say.t('nak')}: ${say.L(say.STARS[m.n], 0)}`,
        c.lagna === null ? say.t('noLagnaT') : `${say.t('lagna')}: ${say.sg(J.sign(c.lagna))}. ${say.L(say.SIGNS[J.sign(c.lagna)], 3)}`];
    },
    lucky: x => {
      const { J, say } = x, n = J.birthNumbers(x.date, new Date(x.now).getFullYear()), f = say.NUMBERS[n.mulank];
      const days = [...Array(31)].map((_, i) => i + 1).filter(i => (i - 1) % 9 + 1 === n.mulank).join(', ');
      return [`${say.t('mulank')}: ${n.mulank}. ${say.t('bhagyank')}: ${n.bhagyank}.`, `${say.t('colour')}: ${say.L(f, 3)}`, `${say.t('dates')}: ${days}`];
    }
  };
  const answer = (x, question) => { const d = detect(question, new Date(x.now).getFullYear()); return HANDLERS[d.kind](x, d); };

  const api = { detect, answer };
  if (typeof module !== 'undefined') module.exports = api; else root.Chat = api;
})(typeof window !== 'undefined' ? window : globalThis);
