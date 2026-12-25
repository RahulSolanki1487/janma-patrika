// All text that changes with language: [English, Hindi].
const SIGNS = [
  ['Mesha', 'मेष', 'Aries', 'Direct and quick to start. Learns by doing, and does best when the goal is close.', 'सीधे और फुर्तीले। काम करके सीखते हैं, लक्ष्य पास हो तो सबसे अच्छा करते हैं।'],
  ['Vrishabha', 'वृषभ', 'Taurus', 'Steady and patient, with a love of comfort, craft and things that last.', 'स्थिर और धैर्यवान। आराम, कारीगरी और टिकाऊ चीज़ों से लगाव।'],
  ['Mithuna', 'मिथुन', 'Gemini', 'Curious and talkative. Keeps several interests alive and links them together.', 'जिज्ञासु और बातूनी। कई रुचियाँ साथ रखते हैं और उन्हें जोड़ते हैं।'],
  ['Karka', 'कर्क', 'Cancer', 'Protective and feeling-led. Home and family set the mood for everything else.', 'संरक्षक और भावुक। घर और परिवार से ही बाकी सब का मिज़ाज बनता है।'],
  ['Simha', 'सिंह', 'Leo', 'Warm, proud and generous. Comes alive when given something to lead.', 'स्नेही, स्वाभिमानी और उदार। नेतृत्व मिलते ही खिल उठते हैं।'],
  ['Kanya', 'कन्या', 'Virgo', 'Careful and practical, with an eye for the detail that others miss.', 'सावधान और व्यावहारिक। वह बारीकी देख लेते हैं जो दूसरे छोड़ देते हैं।'],
  ['Tula', 'तुला', 'Libra', 'Fair-minded and sociable. Weighs both sides and prefers agreement to winning.', 'निष्पक्ष और मिलनसार। दोनों पक्ष तौलते हैं, जीत से ज़्यादा सहमति चाहते हैं।'],
  ['Vrishchika', 'वृश्चिक', 'Scorpio', 'Intense and private. Commits fully, and remembers.', 'गहरे और निजी स्वभाव के। पूरी तरह समर्पित होते हैं, और याद रखते हैं।'],
  ['Dhanu', 'धनु', 'Sagittarius', 'Frank and hopeful, drawn to teaching, travel and large questions.', 'स्पष्टवादी और आशावान। शिक्षा, यात्रा और बड़े प्रश्नों की ओर खिंचाव।'],
  ['Makara', 'मकर', 'Capricorn', 'Disciplined and long-sighted. Builds slowly and expects to earn it.', 'अनुशासित और दूरदर्शी। धीरे बनाते हैं और मेहनत से पाते हैं।'],
  ['Kumbha', 'कुम्भ', 'Aquarius', 'Independent and idea-led, with more loyalty to the group than to custom.', 'स्वतंत्र और विचारशील। रीति से ज़्यादा समूह के प्रति निष्ठा।'],
  ['Meena', 'मीन', 'Pisces', 'Gentle and imaginative. Reads a room quickly and gives freely.', 'कोमल और कल्पनाशील। माहौल जल्दी समझते हैं और खुलकर देते हैं।']
];
const STARS = [
  ['Ashwini', 'अश्विनी', 'Ashwini Kumaras', 'अश्विनी कुमार', 'Swift, helpful, a natural healer', 'तेज़, मददगार, सहज उपचारक'],
  ['Bharani', 'भरणी', 'Yama', 'यम', 'Strong-willed, carries heavy duties well', 'दृढ़, भारी ज़िम्मेदारी निभाने वाले'],
  ['Krittika', 'कृत्तिका', 'Agni', 'अग्नि', 'Sharp, honest, cuts through confusion', 'तीक्ष्ण, सच्चे, भ्रम काटने वाले'],
  ['Rohini', 'रोहिणी', 'Prajapati', 'प्रजापति', 'Creative, attractive, makes things grow', 'सृजनशील, आकर्षक, चीज़ें बढ़ाने वाले'],
  ['Mrigashira', 'मृगशिरा', 'Soma', 'सोम', 'Searching, gentle, always curious', 'खोजी, सौम्य, सदा जिज्ञासु'],
  ['Ardra', 'आर्द्रा', 'Rudra', 'रुद्र', 'Emotional depth, renews after storms', 'भावनात्मक गहराई, तूफ़ान के बाद नवीन'],
  ['Punarvasu', 'पुनर्वसु', 'Aditi', 'अदिति', 'Optimistic, returns and begins again', 'आशावादी, लौटकर फिर शुरू करने वाले'],
  ['Pushya', 'पुष्य', 'Brihaspati', 'बृहस्पति', 'Nourishing, dutiful, a good adviser', 'पोषक, कर्तव्यनिष्ठ, अच्छे सलाहकार'],
  ['Ashlesha', 'आश्लेषा', 'Nagas', 'नाग', 'Perceptive, persuasive, guards secrets', 'पारखी, प्रभावशाली, भेद रखने वाले'],
  ['Magha', 'मघा', 'Pitris', 'पितर', 'Dignified, proud of roots and lineage', 'गरिमामय, अपनी जड़ों पर गर्व'],
  ['Purva Phalguni', 'पूर्वा फाल्गुनी', 'Bhaga', 'भग', 'Sociable, artistic, enjoys life', 'मिलनसार, कलाप्रिय, जीवन का आनंद लेने वाले'],
  ['Uttara Phalguni', 'उत्तरा फाल्गुनी', 'Aryaman', 'अर्यमा', 'Reliable friend, keeps agreements', 'भरोसेमंद मित्र, वचन के पक्के'],
  ['Hasta', 'हस्त', 'Savitar', 'सविता', 'Skilled hands, quick wit', 'कुशल हाथ, हाज़िरजवाब'],
  ['Chitra', 'चित्रा', 'Vishvakarma', 'विश्वकर्मा', 'Eye for design, builds with style', 'रचना की परख, सुंदर निर्माण करने वाले'],
  ['Swati', 'स्वाति', 'Vayu', 'वायु', 'Independent, flexible, good at trade', 'स्वतंत्र, लचीले, व्यापार में निपुण'],
  ['Vishakha', 'विशाखा', 'Indra and Agni', 'इंद्र और अग्नि', 'Goal-driven, patient in pursuit', 'लक्ष्य के धनी, धैर्य से पीछा करने वाले'],
  ['Anuradha', 'अनुराधा', 'Mitra', 'मित्र', 'Devoted, makes friends far from home', 'समर्पित, दूर देश में भी मित्र बनाने वाले'],
  ['Jyeshtha', 'ज्येष्ठा', 'Indra', 'इंद्र', 'Protective elder, resourceful', 'संरक्षक, साधन-संपन्न'],
  ['Mula', 'मूल', 'Nirriti', 'निर्ऋति', 'Goes to the root, fearless inquiry', 'जड़ तक जाने वाले, निडर जाँच'],
  ['Purva Ashadha', 'पूर्वाषाढ़ा', 'Apas', 'जल', 'Persuasive, confident, hard to discourage', 'प्रभावी, आत्मविश्वासी, हार न मानने वाले'],
  ['Uttara Ashadha', 'उत्तराषाढ़ा', 'Vishvadevas', 'विश्वेदेव', 'Principled, wins slowly but for good', 'सिद्धांतवादी, देर से पर पक्की जीत'],
  ['Shravana', 'श्रवण', 'Vishnu', 'विष्णु', 'A listener and a learner', 'सुनने और सीखने वाले'],
  ['Dhanishta', 'धनिष्ठा', 'Vasus', 'वसु', 'Rhythmic, ambitious, generous', 'लयबद्ध, महत्वाकांक्षी, उदार'],
  ['Shatabhisha', 'शतभिषा', 'Varuna', 'वरुण', 'Private, analytical, drawn to cures', 'एकांतप्रिय, विश्लेषक, उपचार में रुचि'],
  ['Purva Bhadrapada', 'पूर्वा भाद्रपद', 'Aja Ekapada', 'अज एकपाद', 'Passionate, idealistic, two-sided', 'उत्साही, आदर्शवादी, दो पहलुओं वाले'],
  ['Uttara Bhadrapada', 'उत्तरा भाद्रपद', 'Ahirbudhnya', 'अहिर्बुध्न्य', 'Calm, deep, steady under pressure', 'शांत, गहरे, दबाव में स्थिर'],
  ['Revati', 'रेवती', 'Pushan', 'पूषा', 'Kind guide, looks after travellers', 'दयालु मार्गदर्शक, यात्रियों के रक्षक']
];
const PLANETS = {
  Sun: ['Su', 'सू', 'Sun', 'सूर्य', 'Standing, authority, father and vitality.', 'प्रतिष्ठा, अधिकार, पिता और ऊर्जा।'],
  Moon: ['Mo', 'चं', 'Moon', 'चंद्र', 'Home, mother, moods and public contact.', 'घर, माता, मन और लोगों से संपर्क।'],
  Mars: ['Ma', 'मं', 'Mars', 'मंगल', 'Effort, land, siblings and competition.', 'परिश्रम, भूमि, भाई-बहन और प्रतिस्पर्धा।'],
  Mercury: ['Me', 'बु', 'Mercury', 'बुध', 'Study, trade, writing and calculation.', 'अध्ययन, व्यापार, लेखन और गणना।'],
  Jupiter: ['Ju', 'गु', 'Jupiter', 'गुरु', 'Teaching, children, faith and growth.', 'शिक्षा, संतान, आस्था और वृद्धि।'],
  Venus: ['Ve', 'शु', 'Venus', 'शुक्र', 'Marriage, art, comfort and vehicles.', 'विवाह, कला, सुख और वाहन।'],
  Saturn: ['Sa', 'श', 'Saturn', 'शनि', 'Work, discipline, delay and lasting results.', 'कर्म, अनुशासन, विलंब और स्थायी फल।'],
  Rahu: ['Ra', 'रा', 'Rahu', 'राहु', 'Ambition, the foreign and the unusual.', 'महत्वाकांक्षा, विदेश और असामान्य अनुभव।'],
  Ketu: ['Ke', 'के', 'Ketu', 'केतु', 'Letting go, research and inner life.', 'त्याग, शोध और आंतरिक जीवन।']
};
const NUMBERS = [null,
  ['Sun', 'Leads, starts things and likes to be first.', 'नेतृत्व करते हैं, शुरुआत करते हैं, आगे रहना पसंद।', 'gold', 'सुनहरा', '#e09a00', 'A year to begin something.', 'कुछ नया शुरू करने का वर्ष।'],
  ['Moon', 'Sensitive, cooperative and imaginative.', 'संवेदनशील, सहयोगी और कल्पनाशील।', 'white', 'सफ़ेद', '#ffffff', 'A year for patience and partnership.', 'धैर्य और साझेदारी का वर्ष।'],
  ['Jupiter', 'Disciplined, expressive and drawn to teaching.', 'अनुशासित, अभिव्यक्त, शिक्षा की ओर झुकाव।', 'yellow', 'पीला', '#ffd21f', 'A year to express and be seen.', 'अभिव्यक्ति और पहचान का वर्ष।'],
  ['Rahu', 'Unconventional, hard-working and questions the rules.', 'लीक से हटकर, मेहनती, नियमों पर प्रश्न करने वाले।', 'grey-blue', 'धूसर नीला', '#7f95ab', 'A year of groundwork.', 'नींव डालने का वर्ष।'],
  ['Mercury', 'Quick, adaptable and good with words and trade.', 'तेज़, ढलने वाले, वाणी और व्यापार में कुशल।', 'green', 'हरा', '#2f9e57', 'A year of movement and change.', 'गति और बदलाव का वर्ष।'],
  ['Venus', 'Warm, artistic and centred on home and people.', 'स्नेही, कलाप्रिय, घर और लोगों से जुड़े।', 'pink', 'गुलाबी', '#f08bab', 'A year for home and relationships.', 'घर और रिश्तों का वर्ष।'],
  ['Ketu', 'Reflective, intuitive and happy to work alone.', 'चिंतनशील, अंतर्ज्ञानी, अकेले काम में सहज।', 'pale green', 'हल्का हरा', '#bfe3b4', 'A year to study and reflect.', 'अध्ययन और चिंतन का वर्ष।'],
  ['Saturn', 'Serious and persistent. Success comes late and stays.', 'गंभीर और लगनशील। सफलता देर से, पर टिकाऊ।', 'dark blue', 'गहरा नीला', '#24357a', 'A year for career and results.', 'कार्य और परिणाम का वर्ष।'],
  ['Mars', 'Energetic, brave and protective.', 'ऊर्जावान, साहसी और रक्षक।', 'red', 'लाल', '#d3202a', 'A year to finish and let go.', 'पूर्ण करने और छोड़ने का वर्ष।']
];
const TITHI = [['Pratipada', 'प्रतिपदा'], ['Dwitiya', 'द्वितीया'], ['Tritiya', 'तृतीया'], ['Chaturthi', 'चतुर्थी'], ['Panchami', 'पंचमी'], ['Shashthi', 'षष्ठी'], ['Saptami', 'सप्तमी'], ['Ashtami', 'अष्टमी'], ['Navami', 'नवमी'], ['Dashami', 'दशमी'], ['Ekadashi', 'एकादशी'], ['Dwadashi', 'द्वादशी'], ['Trayodashi', 'त्रयोदशी'], ['Chaturdashi', 'चतुर्दशी'], ['Purnima', 'पूर्णिमा'], ['Amavasya', 'अमावस्या']];
const VARA = [['Ravivara (Sunday)', 'रविवार'], ['Somavara (Monday)', 'सोमवार'], ['Mangalavara (Tuesday)', 'मंगलवार'], ['Budhavara (Wednesday)', 'बुधवार'], ['Guruvara (Thursday)', 'गुरुवार'], ['Shukravara (Friday)', 'शुक्रवार'], ['Shanivara (Saturday)', 'शनिवार']];
const YOGA = 'Vishkambha,विष्कम्भ|Priti,प्रीति|Ayushman,आयुष्मान|Saubhagya,सौभाग्य|Shobhana,शोभन|Atiganda,अतिगण्ड|Sukarma,सुकर्मा|Dhriti,धृति|Shula,शूल|Ganda,गण्ड|Vriddhi,वृद्धि|Dhruva,ध्रुव|Vyaghata,व्याघात|Harshana,हर्षण|Vajra,वज्र|Siddhi,सिद्धि|Vyatipata,व्यतीपात|Variyana,वरीयान|Parigha,परिघ|Shiva,शिव|Siddha,सिद्ध|Sadhya,साध्य|Shubha,शुभ|Shukla,शुक्ल|Brahma,ब्रह्म|Indra,इन्द्र|Vaidhriti,वैधृति'.split('|').map(x => x.split(','));
const KARANA = 'Bava,बव|Balava,बालव|Kaulava,कौलव|Taitila,तैतिल|Garaja,गर|Vanija,वणिज|Vishti (Bhadra),विष्टि (भद्रा)|Shakuni,शकुनि|Chatushpada,चतुष्पाद|Naga,नाग|Kimstughna,किंस्तुघ्न'.split('|').map(x => x.split(','));
const KOOTA = {
  varna: ['Varna', 'वर्ण', 'Outlook', 'स्वभाव'], vashya: ['Vashya', 'वश्य', 'Mutual pull', 'आकर्षण'], tara: ['Tara', 'तारा', 'Wellbeing', 'कुशलता'], yoni: ['Yoni', 'योनि', 'Intimacy', 'निकटता'],
  maitri: ['Graha maitri', 'ग्रह मैत्री', 'Friendship', 'मित्रता'], gana: ['Gana', 'गण', 'Temperament', 'प्रकृति'], bhakoot: ['Bhakoot', 'भकूट', 'Family life', 'पारिवारिक जीवन'], nadi: ['Nadi', 'नाड़ी', 'Constitution', 'शारीरिक प्रकृति']
};
const KVAL = {
  varna: [['Shudra', 'शूद्र'], ['Vaishya', 'वैश्य'], ['Kshatriya', 'क्षत्रिय'], ['Brahmin', 'ब्राह्मण']],
  vashya: [['Quadruped', 'चतुष्पद'], ['Human', 'मानव'], ['Water', 'जलचर'], ['Forest', 'वनचर'], ['Insect', 'कीट']],
  yoni: [['Horse', 'अश्व'], ['Elephant', 'गज'], ['Sheep', 'मेष'], ['Serpent', 'सर्प'], ['Dog', 'श्वान'], ['Cat', 'मार्जार'], ['Rat', 'मूषक'], ['Cow', 'गौ'], ['Buffalo', 'महिष'], ['Tiger', 'व्याघ्र'], ['Deer', 'मृग'], ['Monkey', 'वानर'], ['Mongoose', 'नकुल'], ['Lion', 'सिंह']],
  gana: [['Deva', 'देव'], ['Manushya', 'मनुष्य'], ['Rakshasa', 'राक्षस']],
  nadi: [['Adi', 'आदि'], ['Madhya', 'मध्य'], ['Antya', 'अन्त्य']]
};
// Life areas: title, one summary for weak, moderate and strong, then optional data: age gate, period labels and footnote.
const AREAS = {
  foreign: [['Foreign travel and settlement', 'विदेश यात्रा और निवास'], [
    ['Few of the traditional signs of living abroad are here. The chart leans towards the homeland.', 'विदेश में बसने के पारंपरिक योग कम हैं। कुंडली का झुकाव जन्मभूमि की ओर है।'],
    ['Some signs of life abroad are here. Tradition would read long trips or a stay for work or study.', 'विदेश के कुछ योग हैं। परंपरा इसे लंबी यात्रा, या काम-पढ़ाई के लिए प्रवास मानती है।'],
    ['Most of the signs of living away from the birthplace are here. Tradition reads this as a strong pull abroad.', 'जन्मस्थान से दूर रहने के अधिकतर योग हैं। परंपरा इसे विदेश की ओर प्रबल खिंचाव मानती है।']]],
  career: [['Career', 'करियर'], [
    ['Few of the supporting signs are here. Tradition reads a career built slowly, by effort more than luck.', 'सहायक योग कम हैं। परंपरा इसे भाग्य से अधिक मेहनत से, धीरे बनने वाला करियर मानती है।'],
    ['A fair number of supporting signs. Tradition reads steady progress with some changes of direction.', 'सहायक योग ठीक-ठाक हैं। परंपरा इसे दिशा के कुछ बदलावों के साथ स्थिर प्रगति मानती है।'],
    ['Most of the supporting signs are here. Tradition reads responsibility and standing through work.', 'अधिकतर सहायक योग हैं। परंपरा इसे काम से ज़िम्मेदारी और प्रतिष्ठा मिलना मानती है।']]],
  marriage: [['Marriage', 'विवाह'], [
    ['Few of the supporting signs are here. Tradition reads this as marriage needing more time and patience, not as a refusal.', 'सहायक योग कम हैं। परंपरा इसे अधिक समय और धैर्य की ज़रूरत मानती है, मनाही नहीं।'],
    ['A fair number of supporting signs. Tradition reads a partnership that grows with adjustment.', 'सहायक योग ठीक-ठाक हैं। परंपरा इसे तालमेल से बढ़ने वाला रिश्ता मानती है।'],
    ['Most of the supporting signs are here. Tradition reads a settled and helpful partnership.', 'अधिकतर सहायक योग हैं। परंपरा इसे स्थिर और सहयोगी रिश्ता मानती है।']], { adult: ['The marriage reading is shown from age 18.', 'विवाह फल 18 वर्ष की आयु से दिखता है।'] }],
  money: [['Money', 'धन'], [
    ['Few of the wealth signs are here. Tradition reads income that depends on steady work and careful saving.', 'धन योग कम हैं। परंपरा इसे नियमित काम और संभली बचत पर टिकी आय मानती है।'],
    ['A fair number of wealth signs. Tradition reads regular income, with savings that build over time.', 'धन योग ठीक-ठाक हैं। परंपरा इसे नियमित आय और धीरे बढ़ती बचत मानती है।'],
    ['Most of the wealth signs are here. Tradition reads good earning and an ability to hold on to it.', 'अधिकतर धन योग हैं। परंपरा इसे अच्छी आय और उसे सँभालने की क्षमता मानती है।']]],
  children: [['Children', 'संतान'], [
    ['Children are likely to come later, or after some effort and patience.*', 'संतान देर से, या कुछ प्रयास और धैर्य के बाद होने की संभावना है।*'],
    ['Children are likely, possibly after some waiting.*', 'संतान होने की संभावना है, हो सकता है कुछ प्रतीक्षा के बाद।*'],
    ['Children are strongly indicated, with a warm and supportive bond.*', 'संतान का प्रबल योग है, और उनसे स्नेह व सहयोग भरा रिश्ता रहने की संभावना है।*']], {
    adult: ['The children reading is shown from age 18.', 'संतान फल 18 वर्ष की आयु से दिखता है।'],
    periods: [['Likely period for a child now*', 'संतान का संभावित समय अभी*'], ['Next likely period for a child*', 'संतान का अगला संभावित समय*']],
    footnote: ['* An assumption based on a general calculation, not a certain prediction. For questions about fertility or pregnancy, see a doctor.', '* यह सामान्य गणना पर आधारित अनुमान है, निश्चित भविष्यवाणी नहीं। प्रजनन या गर्भावस्था से जुड़े प्रश्नों के लिए डॉक्टर से मिलें।']
  }]
};
const CHECKS = {
  f1: ['Rahu, planet of the foreign, in the 7th, 9th or 12th house', 'विदेश का कारक राहु 7, 9 या 12वें भाव में'],
  f2: ['12th lord (far lands) linked with the lord of the 1st, 4th, 9th or 10th', '12वें (दूर देश) के स्वामी का 1, 4, 9 या 10वें के स्वामी से संबंध'],
  f3: ['Lagna lord in the 9th or 12th house', 'लग्नेश 9 या 12वें भाव में'],
  f4: ['Other planets in the 12th house', '12वें भाव में अन्य ग्रह'],
  f5: ['4th house (homeland) unsettled by a hard planet, or its lord in the 6th, 8th or 12th', 'चौथे भाव (जन्मभूमि) में क्रूर ग्रह, या उसका स्वामी 6, 8, 12वें में'],
  f6: ['Lagna and Moon both in movable signs', 'लग्न और चंद्र दोनों चर राशि में'],
  c1: ['10th lord (work) in a strong house', 'दशमेश (कर्म) शुभ भाव में'],
  c2: ['10th lord linked with the lord of the 1st, 5th or 9th', 'दशमेश का 1, 5 या 9वें के स्वामी से संबंध'],
  c3: ['Planets in the 10th house', '10वें भाव में ग्रह'],
  c4: ['10th lord exalted or in its own sign', 'दशमेश उच्च या स्वराशि में'],
  c5: ['Sun or Saturn exalted, in its own sign or in the 10th', 'सूर्य या शनि उच्च, स्वराशि या 10वें भाव में'],
  c6: ['Jupiter supports the 10th house or its lord', '10वें भाव या उसके स्वामी पर गुरु की कृपा'],
  m1: ['7th lord (partner) in a strong house', 'सप्तमेश (जीवनसाथी) शुभ भाव में'],
  m2: ['Venus, planet of marriage, well placed', 'विवाह का कारक शुक्र अच्छी स्थिति में'],
  m3: ['Gentle planets in the 7th house', '7वें भाव में शुभ ग्रह'],
  m4: ['No hard planets in the 7th house', '7वें भाव में कोई क्रूर ग्रह नहीं'],
  m5: ['Jupiter supports the 7th house or its lord', '7वें भाव या उसके स्वामी पर गुरु की कृपा'],
  m6: ['7th lord exalted or in its own sign, in the birth or navamsa chart', 'सप्तमेश जन्म कुंडली या नवांश में उच्च या स्वराशि में'],
  w1: ['2nd lord (savings) in a strong house', 'द्वितीयेश (संचय) शुभ भाव में'],
  w2: ['11th lord (income) in a strong house', 'एकादशेश (आय) शुभ भाव में'],
  w3: ['Lords of the 2nd, 9th and 11th linked (dhana yoga)', '2, 9 और 11वें के स्वामियों में संबंध (धन योग)'],
  w4: ['Gentle planets in the 2nd or 11th house', '2 या 11वें भाव में शुभ ग्रह'],
  w5: ['Lagna lord in the 2nd or 11th house', 'लग्नेश 2 या 11वें भाव में'],
  w6: ['Jupiter, planet of wealth, well placed', 'धन का कारक गुरु अच्छी स्थिति में'],
  k1: ['5th lord (children) in a strong house', 'पंचमेश (संतान) शुभ भाव में'],
  k2: ['Jupiter, planet of children, well placed', 'संतान का कारक गुरु अच्छी स्थिति में'],
  k3: ['Gentle planets in the 5th house', '5वें भाव में शुभ ग्रह'],
  k4: ['No hard planets in the 5th house', '5वें भाव में कोई क्रूर ग्रह नहीं'],
  k5: ['Jupiter supports the 5th house or its lord', '5वें भाव या उसके स्वामी पर गुरु की कृपा'],
  k6: ['5th lord exalted or in its own sign, in the birth or saptamsa (D7) chart', 'पंचमेश जन्म कुंडली या सप्तांश (D7) कुंडली में उच्च या स्वराशि में']
};
// What each house covers; the last pair, where given, is used under age 18.
const HOUSES = [null,
  ['self and confidence', 'स्वयं और आत्मविश्वास'],
  ['savings, family and speech', 'बचत, परिवार और वाणी'],
  ['effort, courage and siblings', 'पराक्रम, साहस और भाई-बहन'],
  ['home, mother and property', 'घर, माता और संपत्ति'],
  ['learning, creativity and children', 'विद्या, रचनात्मकता और संतान', 'learning and creativity', 'विद्या और रचनात्मकता'],
  ['competition, debts and daily health habits', 'प्रतिस्पर्धा, ऋण और स्वास्थ्य की दिनचर्या'],
  ['partnership and marriage', 'साझेदारी और विवाह', 'friendships and teamwork', 'मित्रता और सहयोग'],
  ['sudden change, shared money and research', 'अचानक बदलाव, साझा धन और शोध'],
  ['luck, faith and higher study', 'भाग्य, आस्था और उच्च शिक्षा'],
  ['work and reputation', 'कर्म और प्रतिष्ठा'],
  ['income, friends and hopes', 'आय, मित्र और आकांक्षाएँ'],
  ['expenses, faraway places and rest', 'खर्च, दूर स्थान और विश्राम']
];
// Transit from the Moon: what the planet brings in a helpful house, then in a testing one.
const GOCHAR = {
  Jupiter: [['Support for growth, learning and good advice.', 'वृद्धि, सीख और अच्छी सलाह का सहारा।'], ['Growth is slower. Plan carefully before expanding.', 'वृद्धि धीमी रहती है। विस्तार से पहले सोच-समझकर योजना बनाएँ।']],
  Saturn: [['Steady effort tends to pay off.', 'लगातार परिश्रम का फल मिलने की प्रवृत्ति।'], ['More duty and delay. Patience and routine help.', 'ज़िम्मेदारी और विलंब अधिक। धैर्य और नियमितता से मदद मिलती है।']],
  Rahu: [['Bold or unusual moves tend to work.', 'साहसी या लीक से हटकर कदम सफल होने की प्रवृत्ति।'], ['Restlessness and mixed signals. Check facts before big steps.', 'बेचैनी और उलझे संकेत। बड़े कदम से पहले तथ्य जाँचें।']]
};
const YEARS = [
  ['A year that asks for effort and patience.*', 'परिश्रम और धैर्य माँगने वाला वर्ष।*'],
  ['A mixed year, with openings and some delays.*', 'मिला-जुला वर्ष, अवसर भी और कुछ विलंब भी।*'],
  ['A supportive year for moving plans forward.*', 'योजनाएँ आगे बढ़ाने के लिए अनुकूल वर्ष।*']
];
const FIELDS = {
  Sun: ['government, administration', 'सरकार, प्रशासन'], Moon: ['care, food, hospitality, the public', 'सेवा, भोजन, आतिथ्य, जनसंपर्क'], Mars: ['engineering, defence, property', 'इंजीनियरिंग, रक्षा, संपत्ति'],
  Mercury: ['software, trade, writing, accounts', 'सॉफ़्टवेयर, व्यापार, लेखन, लेखा'], Jupiter: ['teaching, law, finance, advice', 'शिक्षा, कानून, वित्त, सलाह'], Venus: ['design, media, luxury goods', 'डिज़ाइन, मीडिया, विलास वस्तुएँ'],
  Saturn: ['industry, operations, public service', 'उद्योग, संचालन, जनसेवा'], Rahu: ['technology, foreign firms, aviation', 'तकनीक, विदेशी कंपनियाँ, विमानन'], Ketu: ['research, analysis, healing arts', 'शोध, विश्लेषण, उपचार']
};
const TEXT = {
  nNow: ['Now', 'अभी'], nowH: ['What is happening with life', 'जीवन में क्या चल रहा है'],
  y0: ['Past year', 'बीता वर्ष'], y1: ['Current year', 'यह वर्ष'], y2: ['Next year', 'अगला वर्ष'], beforeBirth: ['This year is before the birth date.', 'यह वर्ष जन्म तिथि से पहले का है।'],
  yDasha: ['Dasha periods running', 'चल रही दशाएँ'], yFocus: ['In focus', 'मुख्य विषय'], yLinks: ['Related life areas', 'संबंधित जीवन-क्षेत्र'], yTransit: ['Slow planets, counted from the Moon sign', 'धीमे ग्रह, चंद्र राशि से गिने हुए'],
  helpful: ['Helpful', 'अनुकूल'], testing: ['Testing', 'परीक्षा वाला'], sade: ['Sade Sati (Saturn near the Moon sign) falls in this year. Tradition reads it as a time for patience and steady work, not as bad luck.', 'इस वर्ष साढ़े साती (चंद्र राशि के पास शनि) पड़ती है। परंपरा इसे धैर्य और लगन का समय मानती है, दुर्भाग्य नहीं।'],
  nowFoot: ['* An assumption based on a general calculation, not a certain prediction.', '* यह सामान्य गणना पर आधारित अनुमान है, निश्चित भविष्यवाणी नहीं।'],
  nLife: ['Life areas', 'जीवन'], life: ['Abroad, work, marriage, money and children', 'विदेश, करियर, विवाह, धन और संतान'], lifeHelp: ['How many of the traditional signs each chart has, and which periods in the next 10 years relate to them. These are signs to read, not certainties.', 'कुंडली में हर विषय के कितने पारंपरिक योग हैं, और अगले 10 वर्षों की कौन-सी दशाएँ उनसे जुड़ी हैं। ये संकेत हैं, निश्चित बातें नहीं।'],
  l0: ['Weak', 'कमज़ोर'], l1: ['Moderate', 'मध्यम'], l2: ['Strong', 'प्रबल'], nextp: ['Next related period', 'अगली संबंधित दशा'], nowp: ['Related period now', 'अभी संबंधित दशा'], nop: ['No related sub-period in the next 10 years.', 'अगले 10 वर्षों में कोई संबंधित अंतर्दशा नहीं।'],
  why: ['See the reasons and dates', 'कारण और तिथियाँ देखें'], found: ['Found in this chart', 'इस कुंडली में हैं'], missing: ['Not found', 'नहीं हैं'], periods: ['Related periods', 'संबंधित दशाएँ'], fieldsL: ['Fields tradition links to this chart', 'परंपरा में इस कुंडली से जुड़े क्षेत्र'],
  bothNote: ['Darker bars are periods where both the main and sub-period planets relate.', 'गहरी पट्टी में महादशा और अंतर्दशा दोनों के ग्रह संबंधित हैं।'], country: ['The rules speak of foreign lands in general. They can’t name a country such as the USA, or say whether a visa will come.', 'नियम केवल “विदेश” बताते हैं। वे अमेरिका जैसा देश या वीज़ा मिलना नहीं बता सकते।'],
  moonCount: ['Houses are counted from the Moon here, because the birth time is not known. Treat this section as rough.', 'जन्म समय ज्ञात न होने से यहाँ भाव चंद्र से गिने गए हैं। इसे मोटा अनुमान मानें।'],
  how3: ['The weak, moderate and strong ratings are this app’s own count: six signs for each topic, with the main ones counting double. Other astrologers weigh them differently.', 'कमज़ोर, मध्यम और प्रबल का आकलन इसी ऐप का है: हर विषय के छह योग, जिनमें मुख्य योग दोगुने गिने जाते हैं। दूसरे ज्योतिषी इन्हें अलग तौलते हैं।'],
  app: ['Janma Patrika', 'जन्म पत्रिका'], tag: ['Kundli, dasha, matching and numerology from a birth date', 'जन्म तिथि से कुंडली, दशा, मिलान और अंक ज्योतिष'],
  nKundli: ['Reading', 'फल'], nPlanets: ['Planets', 'ग्रह'], nDasha: ['Dasha', 'दशा'], nNumbers: ['Numbers', 'अंक'], nMatch: ['Matching', 'मिलान'],
  birth: ['Birth details', 'जन्म विवरण'], name: ['Full name', 'पूरा नाम'], date: ['Date of birth', 'जन्म तिथि'], time: ['Time of birth', 'जन्म समय'], unknown: ['I don’t know the time', 'समय ज्ञात नहीं'], place: ['Place of birth', 'जन्म स्थान'],
  notListed: ['Place not listed? Enter coordinates', 'स्थान सूची में नहीं? निर्देशांक भरें'], lat: ['Latitude (north +)', 'अक्षांश (उत्तर +)'], lon: ['Longitude (east +)', 'देशांतर (पूर्व +)'], utc: ['Hours from UTC', 'UTC से घंटे'],
  make: ['Make kundli', 'कुंडली बनाएँ'], stay: ['Details stay in this browser.', 'विवरण इसी ब्राउज़र में रहते हैं।'], sample: ['Showing a made-up sample. Enter your own details to replace it.', 'यह काल्पनिक नमूना है। अपना विवरण भरकर इसे बदलें।'],
  north: ['North Indian', 'उत्तर भारतीय'], south: ['South Indian', 'दक्षिण भारतीय'], d1: ['Lagna chart (D1)', 'लग्न कुंडली (D1)'], d9: ['Navamsa (D9)', 'नवांश (D9)'], moonChart: ['Moon chart', 'चंद्र कुंडली'],
  retroNote: ['Small R marks a retrograde planet. The yellow house is the first.', 'छोटा व वक्री ग्रह दिखाता है। पीला भाव पहला भाव है।'],
  reading: ['The three that matter most', 'तीन सबसे मुख्य बातें'], lagna: ['Lagna (rising sign)', 'लग्न'], rashi: ['Rashi (Moon sign)', 'राशि (चंद्र राशि)'], nak: ['Nakshatra (birth star)', 'जन्म नक्षत्र'], noLagna: ['Needs a birth time', 'जन्म समय चाहिए'], noLagnaT: ['The rising sign changes about every two hours, so it is left out. Houses are counted from the Moon instead.', 'लग्न लगभग हर दो घंटे में बदलता है, इसलिए नहीं दिखाया गया। भाव चंद्र से गिने गए हैं।'],
  pada: ['pada', 'पद'], deity: ['Deity', 'देवता'], lord: ['lord', 'स्वामी'],
  shaky: ['The Moon changes sign or nakshatra on this date. Without a birth time, the rashi, nakshatra, dasha and matching may be wrong.', 'इस दिन चंद्र राशि या नक्षत्र बदलता है। समय के बिना राशि, नक्षत्र, दशा और मिलान गलत हो सकते हैं।'],
  noonNote: ['Worked out for noon, because the birth time is not known. Dasha dates can shift by several years.', 'समय ज्ञात न होने से दोपहर 12 बजे के लिए गणना। दशा की तिथियाँ कई वर्ष बदल सकती हैं।'],
  planets: ['Where the planets stood', 'ग्रहों की स्थिति'], planet: ['Planet', 'ग्रह'], sign: ['Sign', 'राशि'], degree: ['Degree', 'अंश'], house: ['House', 'भाव'], asc: ['Lagna', 'लग्न'], exalted: ['exalted', 'उच्च'], debilitated: ['debilitated', 'नीच'], own: ['own sign', 'स्वराशि'], retro: ['retrograde', 'वक्री'],
  panchang: ['Panchang at birth', 'जन्म का पंचांग'], tithi: ['Tithi', 'तिथि'], vara: ['Vara', 'वार'], yoga: ['Yoga', 'योग'], karana: ['Karana', 'करण'], sunrise: ['Sunrise', 'सूर्योदय'], shukla: ['Shukla', 'शुक्ल'], krishna: ['Krishna', 'कृष्ण'], mang: ['Mangal dosha', 'मंगल दोष'], yes: ['Present', 'है'], no: ['Not present', 'नहीं है'], marsIn: ['Mars in house', 'मंगल भाव'],
  dasha: ['Vimshottari dasha', 'विंशोत्तरी दशा'], dashaHelp: ['Choose a period to see its sub-periods.', 'अंतर्दशा देखने के लिए महादशा चुनें।'], now: ['now', 'अभी'], running: ['Running now', 'अभी चल रही'], sub: ['Sub-periods of', 'अंतर्दशाएँ:'], years: ['years', 'वर्ष'], until: ['until', 'तक'],
  numbers: ['The numbers', 'अंक ज्योतिष'], mulank: ['Mulank', 'मूलांक'], mulankS: ['from the day', 'जन्म दिन से'], bhagyank: ['Bhagyank', 'भाग्यांक'], bhagyankS: ['from the whole date', 'पूरी तिथि से'], pyear: ['Personal year', 'व्यक्तिगत वर्ष'], ruled: ['Planet', 'ग्रह'], colour: ['Colour', 'रंग'], dates: ['Dates', 'तिथियाँ'], master: ['The Western life path keeps the master number', 'पाश्चात्य जीवन पथ में मास्टर अंक रहता है:'],
  nameNum: ['Name numbers', 'नामांक'], chaldean: ['Chaldean', 'कैल्डियन'], pyth: ['Pythagorean', 'पाइथागोरियन'], whole: ['Name number', 'नामांक'], soul: ['Soul (vowels)', 'आत्मांक (स्वर)'], outer: ['Outer (consonants)', 'व्यक्तित्व (व्यंजन)'], latin: ['Type the name in English letters to get its numbers. Both systems use the Roman alphabet.', 'नामांक के लिए नाम अंग्रेज़ी अक्षरों में लिखें। दोनों पद्धतियाँ रोमन अक्षरों पर चलती हैं।'], yNote: ['Y is counted as a consonant.', 'Y को व्यंजन गिना गया है।'],
  match: ['Kundli matching', 'कुंडली मिलान'], matchHelp: ['Ashtakoota compares the two Moon positions. The person above is matched with:', 'अष्टकूट दोनों की चंद्र स्थिति मिलाता है। ऊपर दिए व्यक्ति का मिलान इनसे:'], role: ['The person above is the', 'ऊपर दिया व्यक्ति है'], groom: ['Groom', 'वर'], bride: ['Bride', 'वधू'], check: ['Check match', 'मिलान करें'], of36: ['of 36', '/ 36'],
  v0: ['Below the 18 points tradition looks for.', 'परंपरा के न्यूनतम 18 गुणों से कम।'], v1: ['Above the traditional minimum of 18.', 'परंपरा के न्यूनतम 18 गुणों से अधिक।'], v2: ['A good match by tradition.', 'परंपरा के अनुसार अच्छा मिलान।'], v3: ['An excellent match by tradition.', 'परंपरा के अनुसार उत्तम मिलान।'],
  mBoth: ['Both have Mangal dosha, which tradition treats as cancelling out.', 'दोनों को मंगल दोष है, परंपरा में यह परस्पर कट जाता है।'], mNone: ['Neither has Mangal dosha.', 'किसी को मंगल दोष नहीं है।'], mOne: ['has Mangal dosha and the other does not.', 'को मंगल दोष है, दूसरे को नहीं।'], mUnk: ['Mangal dosha needs both birth times.', 'मंगल दोष के लिए दोनों के जन्म समय चाहिए।'], nadiZero: ['Nadi or Bhakoot scored zero. Many astrologers check for exceptions, which this app does not.', 'नाड़ी या भकूट में शून्य है। ज्योतिषी इसके परिहार देखते हैं, जो यह ऐप नहीं देखता।'],
  how: ['How it is worked out', 'गणना कैसे होती है'],
  how1: ['Positions are sidereal with the Lahiri ayanamsa, whole-sign houses and the mean lunar node. Dasha uses a year of 365.25 days. Mangal dosha counts Mars in houses 1, 2, 4, 7, 8 and 12 from the lagna. Matching tables differ between sources, so another site may give a different score.', 'स्थितियाँ लाहिरी अयनांश, पूर्ण-राशि भाव और मध्यम राहु से निकाली गई हैं। दशा में वर्ष 365.25 दिन का है। लग्न से 1, 2, 4, 7, 8, 12वें भाव में मंगल को मंगल दोष माना गया है। मिलान की तालिकाएँ स्रोतों में अलग-अलग हैं, इसलिए दूसरी साइट पर अंक अलग हो सकते हैं।'],
  how2: ['Astrology and numerology are traditions, not science. Enjoy the readings, and don’t base health, money or marriage decisions on them.', 'ज्योतिष और अंक ज्योतिष परंपराएँ हैं, विज्ञान नहीं। आनंद लें, पर स्वास्थ्य, धन या विवाह के निर्णय इन पर न लें।'],
  srcH: ['Sources and checks', 'स्रोत और जाँच'], srcPart: ['Part', 'भाग'], srcFrom: ['Source', 'स्रोत'], srcCheck: ['What was checked', 'क्या जाँचा गया'],
  srcIntro: ['The linked matching and numerology sources are astrology websites, not classical texts. PyJHora is another astrology program, and “compared with” does not mean an expert has approved the result.', 'मिलान और अंक ज्योतिष के दिए गए स्रोत ज्योतिष वेबसाइटें हैं, शास्त्रीय ग्रंथ नहीं। PyJHora एक अन्य ज्योतिष प्रोग्राम है, और “तुलना की गई” का अर्थ यह नहीं कि किसी विशेषज्ञ ने परिणाम को सही माना है।'],
  srcVim: ['Vimshottari, 365.25-day year', 'विंशोत्तरी, 365.25 दिन का वर्ष'], srcSum: ['Sum of the eight kootas', 'आठों कूटों का जोड़'], srcOwn: ['This app', 'यह ऐप'],
  pPos: ['Planets, navamsa and panchang', 'ग्रह, नवांश और पंचांग'], cPos: ['Planets and lagna were within 15 arcseconds of Swiss Ephemeris on 400 births. Compared with PyJHora on 300 births: navamsa, nakshatra, pada, tithi, karana and weekday all matched, and yoga matched in 299.', '400 जन्मों पर ग्रह और लग्न Swiss Ephemeris से 15 आर्कसेकंड के भीतर रहे। 300 जन्मों पर PyJHora से तुलना: नवांश, नक्षत्र, पद, तिथि, करण और वार सभी मिले, और योग 299 में मिला।'],
  pRise: ['Sunrise', 'सूर्योदय'], cRise: ['Within 28 seconds of PyJHora set to the same definition (upper edge of the Sun); PyJHora’s own default is about 4 minutes later.', 'एक ही परिभाषा (सूर्य का ऊपरी किनारा) पर PyJHora से अंतर 28 सेकंड के भीतर; PyJHora की अपनी मूल परिभाषा में सूर्योदय लगभग 4 मिनट बाद आता है।'],
  pDasha: ['Dasha periods', 'दशा अवधियाँ'], cDasha: ['Compared with PyJHora, all 23,106 period lords matched and start dates differed by at most 1.2 days.', 'PyJHora से तुलना में सभी 23,106 अवधियों के स्वामी मिले और आरंभ तिथियों में अधिकतम 1.2 दिन का अंतर रहा।'],
  pMaitri: ['Graha maitri, gana, nadi', 'ग्रह मैत्री, गण, नाड़ी'], cMaitri: ['All three agreed with PyJHora for 500 of 500 couples; the maitri and gana tables also match the linked pages, but nadi has no linked page.', 'तीनों 500 में से 500 जोड़ों में PyJHora से मिले; मैत्री और गण तालिकाएँ दिए गए पृष्ठों से भी मिलती हैं, पर नाड़ी के लिए कोई पृष्ठ नहीं है।'],
  pVy: ['Vashya, yoni', 'वश्य, योनि'], cVy: ['Both tables match the linked pages; PyJHora agreed on vashya for 425 of 500 couples (with its Astroyogi option, grouping two signs differently) and on yoni for 494 (horse–deer differs).', 'दोनों तालिकाएँ दिए गए पृष्ठों से मिलती हैं; PyJHora से वश्य 500 में से 425 जोड़ों में मिला (उसके Astroyogi विकल्प में, जो दो राशियों को अलग बाँटता है) और योनि 494 में (अश्व–मृग अंक अलग है)।'],
  pVtb: ['Varna, tara, bhakoot', 'वर्ण, तारा, भकूट'], cVtb: ['These match the linked pages; PyJHora agreed for 423, 334 and 498 of 500 couples, as it groups varna differently, its tara points look inverted and one bhakoot entry differs.', 'ये दिए गए पृष्ठों से मिलते हैं; PyJHora से 500 में से क्रमशः 423, 334 और 498 जोड़ों में मिलान हुआ, क्योंकि वह वर्ण को अलग बाँटता है, उसके तारा अंक उलटे लगते हैं और भकूट की एक प्रविष्टि अलग है।'],
  pTotal: ['Matching total', 'मिलान का कुल अंक'], cTotal: ['Raw totals agreed with PyJHora for only 100 of 500 couples, mainly because the two use different varna, vashya and yoni values and PyJHora’s tara points look inverted.', 'PyJHora से कुल अंक 500 में से केवल 100 जोड़ों में मिले, मुख्यतः इसलिए कि दोनों के वर्ण, वश्य और योनि के मान अलग हैं और PyJHora के तारा अंक उलटे लगते हैं।'],
  pNum: ['Numerology letter values', 'अंक ज्योतिष के अक्षर-मान'], cNum: ['All 26 Chaldean and all 26 Pythagorean values match the linked pages.', 'कैल्डियन और पाइथागोरियन के सभी 26-26 मान दिए गए पृष्ठों से मिलते हैं।'],
  pOwn: ['Readings and scoring', 'फल और आकलन'], cOwn: ['Dasha themes, readings, life-area scoring (including children) and Hindi text have not been reviewed by an expert, and Mangal dosha and exalted or debilitated marks were not compared.', 'दशा के विषय, फल, जीवन-क्षेत्र (संतान सहित) का आकलन और हिन्दी पाठ किसी विशेषज्ञ ने नहीं जाँचे हैं, और मंगल दोष तथा उच्च-नीच चिह्नों की तुलना नहीं की गई।'],
  srcZone: ['One known limit: for some places outside India, births in 1965 or earlier can get a wrong UTC offset from the browser’s time zone data, so enter coordinates and the offset by hand.', 'एक ज्ञात सीमा: भारत के बाहर कुछ स्थानों में 1965 या उससे पहले के जन्म के लिए ब्राउज़र के समय-क्षेत्र आँकड़े गलत UTC अंतर दे सकते हैं, इसलिए निर्देशांक और अंतर स्वयं भरें।'],
  oldZone: ['The time zone history for this place may be wrong for births up to 1965, by as much as 2 hours. Under “Place not listed? Enter coordinates”, enter the latitude, longitude and hours from UTC by hand.', 'इस स्थान का समय-क्षेत्र इतिहास 1965 तक के जन्मों के लिए 2 घंटे तक गलत हो सकता है। “स्थान सूची में नहीं? निर्देशांक भरें” में अक्षांश, देशांतर और UTC से घंटे स्वयं भरें।'],
  credit: ['Places from GeoNames (CC BY 4.0). Planet positions from Astronomy Engine (MIT).', 'स्थान: GeoNames (CC BY 4.0)। ग्रह स्थिति: Astronomy Engine (MIT)।'],
  eDate: ['Enter a date from 1800 to 2100.', '1800 से 2100 के बीच की तिथि भरें।'], eTime: ['Enter the birth time, or tick that you don’t know it.', 'जन्म समय भरें, या “ज्ञात नहीं” चुनें।'], ePlace: ['Choose a place from the list, or enter coordinates.', 'सूची से स्थान चुनें, या निर्देशांक भरें।'], eCoord: ['Latitude must be within 66, longitude within 180 and UTC hours within 14.', 'अक्षांश 66, देशांतर 180 और UTC घंटे 14 की सीमा में हों।'], noPlace: ['No match. Try a bigger town nearby.', 'नहीं मिला। पास का बड़ा शहर खोजें।'], someone: ['This person', 'यह व्यक्ति']
};
