const test = require('node:test'), assert = require('node:assert');
const J = require('../public/engine.js'), Chat = require('../public/chat.js'), words = require('../public/words.js');

const topic = q => { const d = Chat.detect(q, 2026); return d.arg || d.kind; };
test('questions are matched to topics in three languages', () => {
  for (const [q, want] of [['How is my career?', 'career'], ['मेरी शादी कब होगी?', 'marriage'], ['શું હું વિદેશ જઈશ?', 'foreign'], ['paisa kab aayega', 'money'], ['What is my sign?', 'signs'], ['मेरा शुभ रंग क्या है?', 'lucky'], ['hello', 'help']]) assert.equal(topic(q), want, q);
});
test('sensitive questions are refused before any topic matches', () => {
  for (const [q, want] of [['Will my child be a boy or girl?', 'chatSex'], ['When will I die?', 'chatLife'], ['Is my health ok at work?', 'chatHealth'], ['Which lottery number?', 'chatBet'], ['मेरी सेहत कैसी रहेगी?', 'chatHealth']]) assert.equal(topic(q), want, q);
});
test('a year in the question is picked up', () => {
  assert.equal(Chat.detect('career next year', 2026).year, 2027);
  assert.equal(Chat.detect('पिछले साल कैसा था', 2026).year, 2025);
  assert.equal(Chat.detect('ગયા વર્ષે શું થયું', 2026).year, 2025);
  assert.deepEqual(Chat.detect('how is 2030', 2026), { kind: 'year', arg: null, year: 2030 });
});

const say = { ...words, t: k => words.TEXT[k][0], tf: (k, ...v) => words.TEXT[k][0].replace(/\{(\d)\}/g, (_, i) => v[i]), w: r => r[0], L: (r, i = 0) => r[i], pn: id => id, sg: i => words.SIGNS[i][0], monYear: ms => new Date(ms).toISOString().slice(0, 7) };
const date = '1990-05-10', c = J.chart({ date, time: '10:30', unknown: false, lat: 28.6, lon: 77.2, zone: 'Asia/Kolkata' });
const x = extra => ({ J, c, now: Date.UTC(2026, 5, 1), minor: false, unknown: false, date, say, ...extra });
test('every kind of question gets an answer', () => {
  for (const q of ['career', 'children next year', 'marriage in 2030', 'how is this year', 'dasha', 'rashi', 'lucky number', 'mangal', 'kundli matching', 'what']) {
    const lines = Chat.answer(x(), q);
    assert.ok(lines.length && lines.every(l => typeof l === 'string' && !l.includes('undefined')), `${q}: ${lines}`);
  }
});
test('marriage and children are held back under 18', () => {
  for (const q of ['will I marry', 'will I have children']) assert.match(Chat.answer(x({ minor: true }), q)[0], /from age 18/);
});
