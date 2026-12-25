# Janma Patrika

A Vedic astrology and numerology web app in English, Hindi and Gujarati. Plain HTML, CSS and JavaScript: no build step, server or database.

## Features

- Kundli (D1) and navamsa (D9) charts, North or South Indian style
- Planet positions, birth panchang and Mangal dosha
- "Your chart, explained": a plain-language paragraph for each of the nine planets
- Vimshottari dasha with sub-periods
- "What is happening with life": past, current and next calendar year, from dasha periods, Saturn, Jupiter and Rahu transits from the Moon sign, and the personal year
- Readings for foreign settlement, career, marriage, money and children, with related periods for the next 10 years
- Ashtakoota matching out of 36
- Download the full report as a PDF, through the browser's print window
- A chat box that answers questions from the calculated chart, in the browser. It matches keywords; it is not an AI model
- Mulank, Bhagyank, personal year, and Chaldean or Pythagorean name numbers

Birth details are saved only in the visitor's browser.

## Run it

```sh
python3 -m http.server 8000 --directory public
```

Then open <http://localhost:8000>. Run the tests with `npm test` (Node 20 or later, nothing to install).

## Deploy to Cloudflare

Cloudflare recommends Workers for new projects connected to Git, and `wrangler.jsonc` already sets that up:

1. In the Cloudflare dashboard, open **Workers & Pages** and select **Create application**.
2. Connect GitHub and choose this repository.
3. Keep the project name `janma-patrika`, leave the build command empty and use `npx wrangler deploy` as the deploy command.
4. Select **Save and Deploy**. Every push to `main` then deploys again.

To use Cloudflare Pages instead, set the framework preset to None, leave the build command empty and set the build output directory to `public`.

## Files

| File | What it holds |
| --- | --- |
| `public/engine.js` | All calculations, with no page code |
| `public/words.js` | All text, as `[English, Hindi]` pairs |
| `public/words-gu.js` | The Gujarati text |
| `public/chat.js` | Matches a typed question to a topic and answers from the chart |
| `public/app.js` | Forms, charts and page rendering |
| `public/cities.js` | Places, coordinates and time zones |
| `test/` | Checks against Swiss Ephemeris positions and saved PyJHora comparison results |

## Method

Lahiri ayanamsa, whole-sign houses, mean lunar node and a 365.25-day dasha year. The weak, moderate and strong ratings are this app's own scoring, not a classical standard.

Predictions come from calculation and fixed, pre-written text. No AI model is called to make them, and the page says so.

The children reading says whether children are likely and in which periods. It is an assumption based on a general calculation, not a certain prediction, and it says nothing about a child's sex.

Astrology and numerology are traditions, not science. Don't base health, money or marriage decisions on them.

## Sources and checks

The web sources below are astrology websites, not classical texts. PyJHora 5.0.8.5 is another astrology program. "Compared with" does not mean an expert has approved a result. The comparison used 300 births and 500 couples; its results are saved in `test/reference.json`.

| Part | Source | What was checked |
| --- | --- | --- |
| Planets and lagna | [Astronomy Engine](https://github.com/cosinekitty/astronomy) | Within 15 arcseconds of Swiss Ephemeris on 400 births (1900 to 2050); 150 of them are in the tests. |
| Navamsa and panchang | [Astronomy Engine](https://github.com/cosinekitty/astronomy) | Compared with PyJHora: navamsa, nakshatra, pada, tithi, karana and weekday all matched; yoga matched in 299 of 300 (the other is at a boundary). |
| Sunrise | Astronomy Engine | Within 28 seconds of PyJHora set to the same definition (upper edge of the Sun); its default is about 4 minutes later. |
| Dasha periods | Vimshottari, 365.25-day year | All 23,106 period lords matched PyJHora; start dates differed by at most 1.2 days, from small differences in the Moon's position. |
| Graha maitri | [Astroyogi](https://www.astroyogi.com/blog/graha-maitri-koota-in-kundli-matching.aspx), [AstroTalk](https://astrotalk.com/matchmaking/graha-maitri-koot) | Relationships and points match; PyJHora agreed for 500 of 500 couples. |
| Gana | [OnlineJyotish](https://www.onlinejyotish.com/articles/marriage-matching/english/gana-kootam.php) | All 9 cells match; PyJHora agreed for 500 of 500. Other sites publish other values. |
| Nadi | None | PyJHora agreed for 500 of 500. |
| Vashya | [Astroyogi](https://www.astroyogi.com/blog/vasya-koota-in-kundli-matching.aspx) | All 25 cells match; PyJHora agreed for 425 of 500 with its Astroyogi option, because it splits Sagittarius and Capricorn differently (207 with its default table). |
| Yoni | [AAPS](https://aaps.space/blog/yoni-matching-chart/) | All 196 cells match; PyJHora agreed for 494 of 500 (horse-deer differs). Other sites differ too. |
| Varna | [OnlineJyotish](https://www.onlinejyotish.com/articles/marriage-matching/english/varna-kootam.php) | Matches the page; PyJHora agreed for 423 of 500, as it swaps two sign groups. |
| Tara | [OnlineJyotish](https://www.onlinejyotish.com/articles/marriage-matching/english/tara-kootam.php) | Matches the page's rule; PyJHora agreed for 334 of 500, as its points look inverted. |
| Bhakoot | [Astroyogi](https://www.astroyogi.com/blog/bhakoot-koota-in-kundli-matching.aspx) | All 144 cells match; PyJHora agreed for 498 of 500 (one cell differs). |
| Matching total | Sum of the eight | Raw totals agreed with PyJHora for only 100 of 500 couples, because of the differences above. |
| Numerology letter values | [AstroTalk (Chaldean)](https://astrotalk.com/numerology-in-hindi/chaldean), [Numerologist.com (Pythagorean)](https://numerologist.com/numerology/name-numerology-calculation) | All 26 letters match in each. |

Dasha themes, readings, life-area scoring (including children) and the Hindi and Gujarati text have not been reviewed by an expert. Mangal dosha, exalted or debilitated marks, the saptamsa (D7) sign, transits and the yearly reading, numerology calculations beyond the letter values, births above 60 degrees latitude and unknown birth times were not compared.

**Time zone limit.** Browsers merge some time zones before 1970, so 36 of the listed cities, none in India, can get a UTC offset that is wrong by up to 2 hours for births up to 1965. The app shows a note for these; enter the coordinates and UTC offset by hand.

## Licence

MIT. See [THIRD_PARTY.md](THIRD_PARTY.md) for the material it includes.
