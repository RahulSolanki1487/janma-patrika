// All text that changes with language: [English, Hindi]. Gujarati is in words-gu.js.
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
  varna: ['Varna', 'वर्ण', 'Outlook on life', 'जीवन का नज़रिया'], vashya: ['Vashya', 'वश्य', 'Attraction', 'आकर्षण'], tara: ['Tara', 'तारा', 'Health and luck', 'सेहत और भाग्य'], yoni: ['Yoni', 'योनि', 'Physical closeness', 'शारीरिक निकटता'],
  maitri: ['Graha maitri', 'ग्रह मैत्री', 'Friendship of minds', 'मन की दोस्ती'], gana: ['Gana', 'गण', 'Nature', 'स्वभाव'], bhakoot: ['Bhakoot', 'भकूट', 'Family life', 'पारिवारिक जीवन'], nadi: ['Nadi', 'नाड़ी', 'Body type', 'शरीर की प्रकृति']
};
const KVAL = {
  varna: [['Shudra', 'शूद्र'], ['Vaishya', 'वैश्य'], ['Kshatriya', 'क्षत्रिय'], ['Brahmin', 'ब्राह्मण']],
  vashya: [['Four-footed', 'चार पैर वाले'], ['Human', 'मानव'], ['Water creature', 'जल जीव'], ['Wild', 'जंगली'], ['Insect', 'कीट']],
  yoni: [['Horse', 'घोड़ा'], ['Elephant', 'हाथी'], ['Sheep', 'भेड़'], ['Snake', 'साँप'], ['Dog', 'कुत्ता'], ['Cat', 'बिल्ली'], ['Rat', 'चूहा'], ['Cow', 'गाय'], ['Buffalo', 'भैंस'], ['Tiger', 'बाघ'], ['Deer', 'हिरण'], ['Monkey', 'बंदर'], ['Mongoose', 'नेवला'], ['Lion', 'शेर']],
  gana: [['Gentle (Deva)', 'कोमल (देव)'], ['Balanced (Manushya)', 'संतुलित (मनुष्य)'], ['Strong-willed (Rakshasa)', 'तेज़ (राक्षस)']],
  nadi: [['Adi', 'आदि'], ['Madhya', 'मध्य'], ['Antya', 'अन्त्य']]
};
// Life areas: title, one summary for weak, moderate and strong, then optional data: age gate, period labels and footnote.
const AREAS = {
  foreign: [['Going abroad', 'विदेश जाना'], [
    ['Your chart shows few signs of living abroad. You are more likely to stay near home. Travel for study, work or holidays is still possible. If moving abroad is your goal, plan it early: build skills, savings and papers step by step.', 'कुंडली में विदेश में रहने के संकेत कम हैं। घर के पास रहने की संभावना ज़्यादा है। पढ़ाई, काम या घूमने के लिए यात्रा फिर भी हो सकती है। विदेश जाना लक्ष्य हो तो पहले से योजना बनाएँ: हुनर, बचत और कागज़ात धीरे-धीरे तैयार करें।'],
    ['There are some signs of going abroad, such as long trips or a stay for work or study. A move may depend on the right offer or course coming at the right time. Keep your documents ready and look for openings during the active times shown below.', 'विदेश जाने के कुछ संकेत हैं, जैसे लंबी यात्रा, या काम-पढ़ाई के लिए कुछ समय रहना। विदेश जाना सही समय पर सही मौका या कोर्स मिलने पर टिक सकता है। कागज़ तैयार रखें और नीचे दिखाए सक्रिय समय में मौके खोजें।'],
    ['There are many signs of living away from where you were born. A move abroad looks quite possible. You may adapt well to new places and people. Weigh the costs, family needs and visa rules carefully before deciding.', 'जन्म की जगह से दूर रहने के कई संकेत हैं। विदेश जाने की अच्छी संभावना दिखती है। आप नई जगह और लोगों में अच्छे से ढल सकते हैं। फ़ैसले से पहले खर्च, परिवार की ज़रूरत और वीज़ा के नियम ध्यान से देखें।']]],
  career: [['Career', 'करियर'], [
    ['Few helpful signs. Your career is likely to grow slowly, through hard work more than luck. Choose one field and get really good at it. Small, regular steps and patience will matter more than a single big break.', 'मददगार संकेत कम हैं। करियर धीरे बढ़ेगा, भाग्य से ज़्यादा मेहनत से। कोई एक क्षेत्र चुनें और उसमें माहिर बनें। एक बड़े मौके से ज़्यादा छोटे, नियमित कदम और धैर्य काम आएँगे।'],
    ['Some helpful signs. Expect steady progress, with a change of direction now and then. A change is not a failure; skills from one job often help in the next. Keep learning, and plan a move before leaving what you have.', 'कुछ मददगार संकेत हैं। धीरे-धीरे तरक्की होगी, बीच में दिशा बदल सकती है। बदलाव असफलता नहीं है; एक काम का हुनर अक्सर अगले में काम आता है। सीखते रहें, और मौजूदा काम छोड़ने से पहले अगले की योजना बनाएँ।'],
    ['Many helpful signs. Work is likely to bring you responsibility and respect. You may be trusted to lead or to handle important work. Use the active times to ask for bigger roles, and share credit with your team.', 'कई मददगार संकेत हैं। काम से ज़िम्मेदारी और सम्मान मिलने की संभावना है। आप पर नेतृत्व या अहम काम का भरोसा किया जा सकता है। सक्रिय समय में बड़ी भूमिका माँगें, और टीम को भी श्रेय दें।']]],
  marriage: [['Marriage', 'विवाह'], [
    ['Few helpful signs. Marriage may need more time and patience. This does not mean it will not happen. Take time to know the person, talk openly about money, family and future plans, and do not decide under pressure.', 'मददगार संकेत कम हैं। विवाह में समय और धैर्य लग सकता है। इसका मतलब यह नहीं कि विवाह नहीं होगा। व्यक्ति को जानने में समय लें, पैसे, परिवार और भविष्य पर खुलकर बात करें, और दबाव में फ़ैसला न लें।'],
    ['Some helpful signs. The relationship grows well when both people adjust. Listening, giving each other space and settling small quarrels early will help the bond become stronger with time.', 'कुछ मददगार संकेत हैं। दोनों तालमेल रखें तो रिश्ता अच्छा चलता है। एक-दूसरे को सुनना, थोड़ी आज़ादी देना और छोटे झगड़े जल्दी सुलझाना रिश्ते को समय के साथ मज़बूत करेगा।'],
    ['Many helpful signs. A settled and supportive marriage looks likely. Your partner may be a real help in your growth. A good marriage still needs care, respect and honest talk from both sides.', 'कई मददगार संकेत हैं। स्थिर और सहारा देने वाला वैवाहिक जीवन होने की संभावना है। जीवनसाथी आपकी तरक्की में सच्चा सहारा बन सकता है। अच्छे रिश्ते को भी दोनों ओर से देखभाल, सम्मान और सच्ची बातचीत चाहिए।']], { adult: ['The marriage reading is shown from age 18.', 'विवाह की जानकारी 18 साल की उम्र से दिखती है।'] }],
  money: [['Money', 'धन'], [
    ['Few money signs. Your income depends on steady work, so save carefully. Keep a simple budget, build an emergency fund and be careful with loans or quick-money offers.', 'धन के संकेत कम हैं। आय लगातार काम पर टिकी है, इसलिए सोच-समझकर बचत करें। सीधा-सादा बजट रखें, आपात बचत बनाएँ और कर्ज़ या जल्दी पैसा देने वाले प्रस्तावों से सावधान रहें।'],
    ['Some money signs. Expect a regular income, with savings that build up over time. Saving a fixed part every month will matter more than chasing big gains. Review your spending once in a while.', 'धन के कुछ संकेत हैं। नियमित आय होगी और बचत धीरे-धीरे बढ़ेगी। हर महीने तय हिस्सा बचाना बड़े मुनाफ़े के पीछे भागने से ज़्यादा काम आएगा। बीच-बीच में खर्च जाँचें।'],
    ['Many money signs. You are likely to earn well and keep what you earn. Good chances still need good sense: plan your savings, spread your risk and take proper advice for large decisions.', 'धन के कई संकेत हैं। अच्छी कमाई और बचत होने की संभावना है। अच्छे मौकों के साथ समझदारी भी चाहिए: बचत की योजना बनाएँ, जोखिम बाँटें और बड़े फ़ैसलों में सही सलाह लें।']]],
  children: [['Children', 'संतान'], [
    ['Children are likely to come later, or after some effort and patience.*', 'संतान देर से, या कुछ कोशिश और धैर्य के बाद होने की संभावना है।*'],
    ['Children are likely, possibly after some waiting.*', 'संतान होने की संभावना है, हो सकता है कुछ इंतज़ार के बाद।*'],
    ['Children are very likely, with a warm and close bond.*', 'संतान होने की प्रबल संभावना है, और उनसे प्यार भरा रिश्ता रहेगा।*']], {
    adult: ['The children reading is shown from age 18.', 'संतान की जानकारी 18 साल की उम्र से दिखती है।'],
    periods: [['Likely time for a child now*', 'संतान का संभावित समय अभी*'], ['Next likely time for a child*', 'संतान का अगला संभावित समय*']],
    footnote: ['* A guess based on a general calculation, not a sure prediction. For questions about fertility or pregnancy, see a doctor.', '* यह सामान्य गणना पर आधारित अनुमान है, पक्की भविष्यवाणी नहीं। संतान या गर्भ से जुड़े सवालों के लिए डॉक्टर से मिलें।']
  }]
};
const CHECKS = {
  f1: ['Rahu, the planet of foreign places, sits in house 7, 9 or 12', 'विदेश का ग्रह राहु 7, 9 या 12वें घर में है'],
  f2: ['The house of faraway lands (12) is connected with house 1, 4, 9 or 10', 'दूर देश के घर (12) का घर 1, 4, 9 या 10 से जुड़ाव है'],
  f3: ['The planet that stands for you sits in house 9 or 12', 'आपका मुख्य ग्रह (लग्नेश) 9 या 12वें घर में है'],
  f4: ['Other planets sit in the house of faraway places (12)', 'दूर जगहों के घर (12) में और ग्रह हैं'],
  f5: ['Your home house (4) is disturbed, which pushes you to move', 'घर का स्थान (4था) अशांत है, जो बाहर जाने की ओर धकेलता है'],
  f6: ['Both your rising sign and Moon sign are “moving” signs', 'आपका लग्न और चंद्र राशि दोनों “चर” (चलने वाली) राशि हैं'],
  c1: ['The planet in charge of work (house 10) is in a strong place', 'काम के घर (10) का स्वामी मज़बूत जगह पर है'],
  c2: ['Work is connected with your self, talent or luck houses', 'काम का घर आपके स्वयं, हुनर या भाग्य के घर से जुड़ा है'],
  c3: ['There are planets in the work house (10)', 'काम के घर (10) में ग्रह हैं'],
  c4: ['The planet in charge of work is very strong', 'काम के घर का स्वामी बहुत बलवान है'],
  c5: ['Sun or Saturn, the planets of work, is strong', 'काम के ग्रह सूर्य या शनि बलवान हैं'],
  c6: ['Jupiter, the lucky planet, supports your work', 'शुभ ग्रह गुरु आपके काम को सहारा देता है'],
  m1: ['The planet in charge of partnership (house 7) is in a strong place', 'साथी के घर (7) का स्वामी मज़बूत जगह पर है'],
  m2: ['Venus, the planet of love and marriage, is well placed', 'प्रेम और विवाह का ग्रह शुक्र अच्छी जगह पर है'],
  m3: ['Friendly planets sit in the partnership house (7)', 'साथी के घर (7) में शुभ ग्रह हैं'],
  m4: ['No difficult planets in the partnership house (7)', 'साथी के घर (7) में कोई कठिन ग्रह नहीं'],
  m5: ['Jupiter, the lucky planet, supports your partnership', 'शुभ ग्रह गुरु वैवाहिक जीवन को सहारा देता है'],
  m6: ['The planet in charge of partnership is very strong', 'साथी के घर का स्वामी बहुत बलवान है'],
  w1: ['The planet in charge of savings (house 2) is in a strong place', 'बचत के घर (2) का स्वामी मज़बूत जगह पर है'],
  w2: ['The planet in charge of income (house 11) is in a strong place', 'आय के घर (11) का स्वामी मज़बूत जगह पर है'],
  w3: ['Your savings, income and luck houses are connected', 'बचत, आय और भाग्य के घर आपस में जुड़े हैं'],
  w4: ['Friendly planets sit in the savings or income house', 'बचत या आय के घर में शुभ ग्रह हैं'],
  w5: ['The planet that stands for you sits in a money house', 'आपका मुख्य ग्रह धन के घर में है'],
  w6: ['Jupiter, the planet of wealth, is well placed', 'धन का ग्रह गुरु अच्छी जगह पर है'],
  k1: ['The planet in charge of children (house 5) is in a strong place', 'संतान के घर (5) का स्वामी मज़बूत जगह पर है'],
  k2: ['Jupiter, the planet of children, is well placed', 'संतान का ग्रह गुरु अच्छी जगह पर है'],
  k3: ['Friendly planets sit in the children house (5)', 'संतान के घर (5) में शुभ ग्रह हैं'],
  k4: ['No difficult planets in the children house (5)', 'संतान के घर (5) में कोई कठिन ग्रह नहीं'],
  k5: ['Jupiter, the lucky planet, supports the children house', 'शुभ ग्रह गुरु संतान के घर को सहारा देता है'],
  k6: ['The planet in charge of children is very strong in your main or children chart', 'संतान के घर का स्वामी मुख्य या संतान कुंडली में बहुत बलवान है']
};
// What each house covers; the last pair, where given, is used under age 18.
const HOUSES = [null,
  ['yourself and your confidence', 'आप खुद और आत्मविश्वास'],
  ['savings, family and speech', 'बचत, परिवार और बोलचाल'],
  ['effort, courage and brothers and sisters', 'मेहनत, हिम्मत और भाई-बहन'],
  ['home, mother and property', 'घर, माँ और संपत्ति'],
  ['learning, creativity and children', 'पढ़ाई, हुनर और संतान', 'learning and creativity', 'पढ़ाई और हुनर'],
  ['competition, loans and daily health habits', 'मुकाबला, कर्ज़ और रोज़ की सेहत की आदतें'],
  ['partnership and marriage', 'साझेदारी और विवाह', 'friendships and teamwork', 'दोस्ती और मिलकर काम'],
  ['sudden changes, shared money and research', 'अचानक बदलाव, साझा पैसा और खोज'],
  ['luck, faith and higher studies', 'भाग्य, आस्था और ऊँची पढ़ाई'],
  ['work and reputation', 'काम और नाम'],
  ['income, friends and wishes', 'आय, दोस्त और इच्छाएँ'],
  ['spending, faraway places and rest', 'खर्च, दूर की जगहें और आराम']
];
// Planet movement counted from the Moon sign: what it brings in a helpful house, then in a testing one.
const GOCHAR = {
  Jupiter: [['Good for growth, learning and useful advice. It can be a fair time to study, start a course or ask someone experienced for guidance.', 'तरक्की, सीखने और अच्छी सलाह के लिए अच्छा समय। पढ़ाई, नया कोर्स शुरू करने या किसी अनुभवी से राह पूछने के लिए ठीक समय हो सकता है।'], ['Growth is slower. Plan carefully before you expand. Strengthen what you already have, check costs and avoid lending or promising too much.', 'तरक्की धीमी रहती है। कुछ बढ़ाने से पहले सोच लें। जो है उसे मज़बूत करें, खर्च जाँचें और ज़्यादा उधार या वादे से बचें।']],
  Saturn: [['Hard work tends to pay off. Regular effort now can bring results that last, especially in work you have already been building.', 'मेहनत का फल मिलता है। अभी की नियमित मेहनत टिकने वाले फल दे सकती है, खासकर उस काम में जिसे आप पहले से बना रहे हैं।'], ['More duties and delays. Patience and routine help. Sleep well, take one thing at a time and ask for help when the load grows.', 'ज़िम्मेदारी और देरी ज़्यादा। धैर्य और नियम से मदद मिलती है। नींद पूरी लें, एक बार में एक काम करें और बोझ बढ़े तो मदद माँगें।']],
  Rahu: [['Bold or unusual steps tend to work. Trying something new, such as a new tool, place or method, may open a door. Prepare well first.', 'हिम्मत वाले या नए कदम सफल हो सकते हैं। कुछ नया आज़माना, जैसे नया साधन, जगह या तरीका, रास्ता खोल सकता है। पहले अच्छी तैयारी करें।'], ['You may feel restless or confused. Check facts before big steps. Be careful with offers that sound too good, and talk things over with someone you trust.', 'बेचैनी या उलझन हो सकती है। बड़े कदम से पहले बात जाँच लें। बहुत लुभावने प्रस्तावों से सावधान रहें, और भरोसेमंद व्यक्ति से बात करें।']]
};
const YEARS = [
  ['A year that asks for effort and patience. Plans may take longer than you expect. Keep goals small and clear, protect your savings and finish pending work.*', 'मेहनत और धैर्य माँगने वाला साल। योजनाओं में उम्मीद से ज़्यादा समय लग सकता है। लक्ष्य छोटे और साफ़ रखें, बचत संभालें और अधूरे काम पूरे करें।*'],
  ['A mixed year, with chances and some delays. Some things will move and others will wait. Use the helpful months for important steps and the testing ones for preparation.*', 'मिला-जुला साल, मौके भी और कुछ देरी भी। कुछ काम आगे बढ़ेंगे और कुछ रुकेंगे। अच्छे महीनों में अहम कदम उठाएँ और कठिन महीनों में तैयारी करें।*'],
  ['A good year to move your plans forward. It is a fair time to start what you have prepared. Stay practical, and do not ignore basic checks just because things feel easy.*', 'अपनी योजनाएँ आगे बढ़ाने के लिए अच्छा साल। जिसकी तैयारी की है उसे शुरू करने का ठीक समय है। व्यावहारिक रहें, और काम आसान लगे तो भी ज़रूरी जाँच न छोड़ें।*']
];
// The long explanations: what each planet is and brings in its period, what a planet does in each house, and its strength.
const DETAIL = {
  Sun: [['The Sun is your confidence, your sense of self and how you take charge. It is also linked with your father, bosses and public respect.', 'सूर्य आपका आत्मविश्वास, आपकी पहचान और ज़िम्मेदारी लेने का तरीका है। यह पिता, अधिकारियों और समाज में सम्मान से भी जुड़ा है।'], ['In a Sun period, attention goes to your position and recognition. You may be asked to lead or decide. Speak clearly, but watch out for pride and quarrels with seniors.', 'सूर्य के समय में पद और पहचान पर ध्यान जाता है। आपको नेतृत्व या फ़ैसले की ज़िम्मेदारी मिल सकती है। साफ़ बात करें, पर घमंड और बड़ों से टकराव से बचें।']],
  Moon: [['The Moon is your mind and feelings: what makes you feel safe and how you react. It is also linked with your mother, home and the people around you.', 'चंद्र आपका मन और भावनाएँ है: आपको किससे सुकून मिलता है और आप कैसे प्रतिक्रिया देते हैं। यह माँ, घर और आसपास के लोगों से भी जुड़ा है।'], ['In a Moon period, home, family and feelings matter more. Moods may change quickly. Rest well, stay close to people you trust and avoid deciding when upset.', 'चंद्र के समय में घर, परिवार और भावनाएँ ज़्यादा अहम होती हैं। मन जल्दी बदल सकता है। आराम करें, भरोसे के लोगों के पास रहें और परेशान मन से फ़ैसला न लें।']],
  Mars: [['Mars is your energy and courage: how you work hard, compete and handle anger. It is also linked with land, property and brothers and sisters.', 'मंगल आपकी ऊर्जा और हिम्मत है: आप कैसे मेहनत करते, मुकाबला करते और गुस्सा संभालते हैं। यह ज़मीन, संपत्ति और भाई-बहनों से भी जुड़ा है।'], ['In a Mars period, things move fast and need effort. It is useful for hard tasks and property matters. Think before reacting, and take care while driving or with sharp tools.', 'मंगल के समय में काम तेज़ी से चलते हैं और मेहनत माँगते हैं। कठिन काम और संपत्ति के मामलों के लिए अच्छा है। सोचकर बोलें, और वाहन या धारदार चीज़ों में सावधानी रखें।']],
  Mercury: [['Mercury is your thinking and speech: how you learn, talk, calculate and do business.', 'बुध आपकी सोच और बोली है: आप कैसे सीखते, बात करते, हिसाब लगाते और व्यापार करते हैं।'], ['In a Mercury period, study, writing, trade and new skills do well. You may juggle many things. Read papers carefully and finish one task before starting the next.', 'बुध के समय में पढ़ाई, लेखन, व्यापार और नया हुनर अच्छा चलता है। एक साथ कई काम आ सकते हैं। कागज़ ध्यान से पढ़ें और एक काम पूरा करके दूसरा शुरू करें।']],
  Jupiter: [['Jupiter is your wisdom and good fortune: learning, faith, advice, growth and children.', 'गुरु आपकी समझ और सौभाग्य है: ज्ञान, आस्था, सलाह, तरक्की और संतान।'], ['In a Jupiter period, there is usually room to grow through study, teachers and good advice. Say yes to learning, but do not promise or spend more than you can manage.', 'गुरु के समय में पढ़ाई, गुरुजनों और अच्छी सलाह से आगे बढ़ने का मौका मिलता है। सीखने को अपनाएँ, पर क्षमता से ज़्यादा वादा या खर्च न करें।']],
  Venus: [['Venus is love, beauty and comfort: relationships, art, vehicles and the good things in life.', 'शुक्र प्रेम, सुंदरता और सुख है: रिश्ते, कला, वाहन और जीवन की अच्छी चीज़ें।'], ['In a Venus period, relationships, comfort and creative work get attention. It can be a pleasant time. Enjoy it, and keep an eye on spending.', 'शुक्र के समय में रिश्ते, सुख-सुविधा और रचनात्मक काम पर ध्यान जाता है। यह सुखद समय हो सकता है। आनंद लें, और खर्च पर नज़र रखें।']],
  Saturn: [['Saturn is discipline and patience: duty, hard work, delays and results that last.', 'शनि अनुशासन और धैर्य है: ज़िम्मेदारी, मेहनत, देरी और टिकने वाले फल।'], ['In a Saturn period, progress is slow but solid. You may carry more duty. Keep a routine, finish what you start and do not look for shortcuts.', 'शनि के समय में तरक्की धीमी पर पक्की होती है। ज़िम्मेदारी बढ़ सकती है। नियम से चलें, शुरू किया काम पूरा करें और शॉर्टकट न ढूँढें।']],
  Rahu: [['Rahu is strong desire and the unfamiliar: ambition, foreign places, technology and sudden turns.', 'राहु तीव्र इच्छा और अनजानी चीज़ें है: महत्वाकांक्षा, विदेश, तकनीक और अचानक मोड़।'], ['In a Rahu period, you may want big changes, travel or something new. Chances can come from unusual places. Check facts and avoid risky shortcuts.', 'राहु के समय में बड़े बदलाव, यात्रा या कुछ नया करने की चाह हो सकती है। मौके अनोखी जगहों से आ सकते हैं। तथ्य जाँचें और जोखिम वाले शॉर्टकट से बचें।']],
  Ketu: [['Ketu is letting go and looking inward: research, spirituality and skills that come naturally.', 'केतु त्याग और भीतर झाँकना है: खोज, अध्यात्म और सहज हुनर।'], ['In a Ketu period, some things may lose their pull and you may want quiet. It suits study and reflection. Do not cut ties or quit in a hurry.', 'केतु के समय में कुछ चीज़ों से मन हट सकता है और शांति की चाह हो सकती है। पढ़ाई और चिंतन के लिए अच्छा है। जल्दबाज़ी में रिश्ता या काम न छोड़ें।']],
};
const HOUSE_LONG = [null,
  ['This shows strongly in your personality, your body language and the first impression you give.', 'यह आपके व्यक्तित्व, हावभाव और पहली छाप में साफ़ दिखता है।'],
  ['It plays out through your earnings and savings, your family and the way you speak.', 'इसका असर कमाई-बचत, परिवार और आपकी बोली में दिखता है।'],
  ['It gives its energy to your own efforts, courage, short trips and ties with brothers and sisters.', 'इसकी ऊर्जा आपकी मेहनत, हिम्मत, छोटी यात्राओं और भाई-बहनों के रिश्ते में लगती है।'],
  ['It touches your home life, your mother, property and your inner peace.', 'यह घर के माहौल, माँ, संपत्ति और मन की शांति को छूता है।'],
  ['It shows in your studies, creative ideas, hobbies and matters about children.', 'यह पढ़ाई, रचनात्मक विचारों, शौक और संतान की बातों में दिखता है।', 'It shows in your studies, creative ideas and hobbies.', 'यह पढ़ाई, रचनात्मक विचारों और शौक में दिखता है।'],
  ['It is used up in daily work, competition, loans and health habits, where steady effort helps you win.', 'यह रोज़ के काम, मुकाबले, कर्ज़ और सेहत की आदतों में लगता है, जहाँ लगातार मेहनत से जीत मिलती है।'],
  ['It shapes your partnerships, marriage and dealings with people face to face.', 'यह साझेदारी, विवाह और लोगों से आमने-सामने के व्यवहार को आकार देता है।', 'It shapes your friendships, teamwork and dealings with people face to face.', 'यह दोस्ती, मिलकर काम करने और लोगों से व्यवहार को आकार देता है।'],
  ['It works below the surface: big changes, shared money, research and hidden matters.', 'यह परदे के पीछे काम करता है: बड़े बदलाव, साझा पैसा, खोज और छिपी बातें।'],
  ['It links to luck, faith, teachers, long journeys and higher studies.', 'यह भाग्य, आस्था, गुरुजनों, लंबी यात्राओं और ऊँची पढ़ाई से जुड़ता है।'],
  ['It is visible in your career, your responsibilities and how the world sees you.', 'यह करियर, ज़िम्मेदारियों और दुनिया आपको कैसे देखती है, इसमें दिखता है।'],
  ['It helps shape your income, friend circle, networks and long-held wishes.', 'यह आय, दोस्तों, जान-पहचान और पुरानी इच्छाओं पर असर डालता है।'],
  ['It goes towards spending, faraway places, sleep, rest and quiet inner work.', 'यह खर्च, दूर की जगहों, नींद, आराम और एकांत के काम की ओर जाता है।'],
];
const STRENGTH = {
  exalted: ['It is very strong in this sign, so its good side tends to come through easily.', 'इस राशि में यह बहुत बलवान है, इसलिए इसके अच्छे गुण आसानी से सामने आते हैं।'],
  own: ['It is in its own sign, so it feels at home and gives steady support.', 'यह अपनी ही राशि में है, इसलिए सहज है और लगातार सहारा देता है।'],
  debilitated: ['It is weaker in this sign, so these matters may need extra patience and practice.', 'इस राशि में यह कमज़ोर है, इसलिए इन बातों में ज़्यादा धैर्य और अभ्यास लग सकता है।'],
  normal: ['Its strength in this sign is ordinary: results depend much on your own effort.', 'इस राशि में इसका बल सामान्य है: फल काफ़ी हद तक आपकी मेहनत पर टिका है।'],
  retro: ['It was moving backwards when you were born, so you may rethink or revisit these matters before they settle.', 'जन्म के समय यह उलटा चल रहा था (वक्री), इसलिए इन बातों पर दोबारा सोचना पड़ सकता है, तब वे जमती हैं।'],
};
const FIELDS = {
  Sun: ['government, management', 'सरकारी काम, प्रबंधन'], Moon: ['care, food, hotels, working with people', 'सेवा, खाना, होटल, लोगों से जुड़ा काम'], Mars: ['engineering, defence, property', 'इंजीनियरिंग, रक्षा, ज़मीन-जायदाद'],
  Mercury: ['software, business, writing, accounts', 'सॉफ़्टवेयर, व्यापार, लेखन, हिसाब'], Jupiter: ['teaching, law, finance, advice', 'पढ़ाना, कानून, वित्त, सलाह'], Venus: ['design, media, luxury goods', 'डिज़ाइन, मीडिया, शौक की चीज़ें'],
  Saturn: ['industry, operations, public service', 'उद्योग, संचालन, जनसेवा'], Rahu: ['technology, foreign companies, aviation', 'तकनीक, विदेशी कंपनियाँ, हवाई सेवा'], Ketu: ['research, analysis, healing', 'खोज, विश्लेषण, इलाज से जुड़े काम']
};
const TEXT = {
  skip: ['Skip to content', 'सीधे मुख्य सामग्री पर जाएँ'], qL: ['Question', 'सवाल'], yearL: ['Year', 'साल'], navL: ['Sections', 'पेज के हिस्से'], styleL: ['Chart style', 'कुंडली की शैली'],
  nNow: ['Now', 'अभी'], nowH: ['What is happening with life', 'जीवन में क्या चल रहा है'],
  y0: ['Past year', 'बीता साल'], y1: ['Current year', 'यह साल'], y2: ['Next year', 'अगला साल'], beforeBirth: ['This year is before the birth date.', 'यह साल जन्म से पहले का है।'],
  yDasha: ['Your life periods this year', 'इस साल के आपके समय-खंड'], yFocus: ['What gets attention', 'किन बातों पर ज़ोर'], yLinks: ['Connected topics', 'जुड़े विषय'], yTransit: ['Where the slow planets are moving', 'धीमे ग्रह कहाँ चल रहे हैं'],
  helpful: ['Helpful', 'अच्छा'], testing: ['Testing', 'थोड़ा कठिन'], sade: ['Sade Sati (Saturn moving near your Moon sign) falls in this year. It is a time for patience and steady work, not bad luck.', 'इस साल साढ़े साती (शनि का आपकी राशि के पास चलना) है। यह धैर्य और लगातार मेहनत का समय है, दुर्भाग्य नहीं।'],
  nowFoot: ['* A guess based on a general calculation, not a sure prediction.', '* यह सामान्य गणना पर आधारित अनुमान है, पक्की भविष्यवाणी नहीं।'],
  nLife: ['Life areas', 'जीवन के विषय'], life: ['Abroad, work, marriage, money and children', 'विदेश, काम, विवाह, पैसा और संतान'], lifeHelp: ['How many helpful signs your chart has for each topic, and when in the next 10 years that topic becomes active. These are hints, not sure things.', 'हर विषय के लिए आपकी कुंडली में कितने मददगार संकेत हैं, और अगले 10 साल में वह विषय कब सक्रिय होगा। ये इशारे हैं, पक्की बातें नहीं।'],
  l0: ['Weak', 'कमज़ोर'], l1: ['Medium', 'ठीक-ठाक'], l2: ['Strong', 'मज़बूत'], nextp: ['Next active time', 'अगला सक्रिय समय'], nowp: ['Active now', 'अभी सक्रिय'], nop: ['No active time in the next 10 years.', 'अगले 10 साल में कोई सक्रिय समय नहीं।'],
  why: ['See why, and the dates', 'कारण और तारीखें देखें'], found: ['Signs your chart has', 'आपकी कुंडली में ये संकेत हैं'], missing: ['Signs it does not have', 'ये संकेत नहीं हैं'], periods: ['Active times', 'सक्रिय समय'], fieldsL: ['Types of work that may suit you', 'आपके लिए सही काम के क्षेत्र'],
  bothNote: ['Darker bars are times when the signal is strongest.', 'गहरी पट्टी वाले समय में असर सबसे ज़्यादा है।'], country: ['Astrology only speaks of “abroad” in general. It cannot name a country such as the USA, or say whether you will get a visa.', 'ज्योतिष सिर्फ़ “विदेश” बताता है। वह अमेरिका जैसा देश या वीज़ा मिलेगा या नहीं, यह नहीं बता सकता।'],
  moonCount: ['Your birth time is not known, so this part is only a rough idea.', 'जन्म समय पता न होने से यह हिस्सा सिर्फ़ मोटा अंदाज़ा है।'],
  how3: ['Weak, medium and strong come from this app’s own count of six signs for each topic. Other astrologers may judge differently.', 'कमज़ोर, ठीक-ठाक और मज़बूत इसी ऐप की अपनी गिनती है (हर विषय के छह संकेत)। दूसरे ज्योतिषी अलग राय दे सकते हैं।'],
  app: ['Janma Patrika', 'जन्म पत्रिका'], tag: ['Your birth chart, life periods, match making and numbers from your date of birth', 'जन्म तारीख से कुंडली, समय-खंड, गुण मिलान और अंक ज्योतिष'],
  nKundli: ['Reading', 'फल'], nPlanets: ['Planets', 'ग्रह'], nDasha: ['Life periods', 'समय-खंड'], nNumbers: ['Numbers', 'अंक'], nMatch: ['Matching', 'मिलान'], nChat: ['Ask', 'पूछें'],
  birth: ['Birth details', 'जन्म की जानकारी'], name: ['Full name', 'पूरा नाम'], date: ['Date of birth', 'जन्म तारीख'], time: ['Time of birth', 'जन्म का समय'], unknown: ['I don’t know the time', 'समय पता नहीं'], place: ['Place of birth', 'जन्म स्थान'],
  notListed: ['Place not in the list? Enter its location', 'जगह सूची में नहीं? उसकी स्थिति भरें'], lat: ['Latitude (north +)', 'अक्षांश (उत्तर +)'], lon: ['Longitude (east +)', 'देशांतर (पूर्व +)'], utc: ['Time zone (hours from UTC)', 'टाइम ज़ोन (UTC से घंटे)'],
  make: ['Make kundli', 'कुंडली बनाएँ'], stay: ['Your details stay on this device.', 'आपकी जानकारी इसी डिवाइस में रहती है।'], sample: ['This is a made-up example. Enter your own details to replace it.', 'यह एक काल्पनिक उदाहरण है। अपनी जानकारी भरकर इसे बदलें।'],
  north: ['North Indian', 'उत्तर भारतीय'], south: ['South Indian', 'दक्षिण भारतीय'], d1: ['Birth chart', 'जन्म कुंडली'], d9: ['Marriage chart (Navamsa)', 'विवाह कुंडली (नवांश)'], moonChart: ['Moon chart', 'चंद्र कुंडली'],
  retroNote: ['A small R means the planet appears to move backwards. The yellow box is house 1.', 'छोटा व मतलब ग्रह उलटा चलता दिखता है (वक्री)। पीला खाना पहला घर है।'], rMark: ['R', 'व'],
  reading: ['The three most important things', 'तीन सबसे ज़रूरी बातें'], lagna: ['Rising sign (Lagna)', 'लग्न'], rashi: ['Moon sign (Rashi)', 'राशि (चंद्र राशि)'], nak: ['Birth star (Nakshatra)', 'जन्म नक्षत्र'], noLagna: ['Needs a birth time', 'जन्म समय चाहिए'], noLagnaT: ['The rising sign changes about every two hours, so it is left out. Your Moon sign is used instead.', 'लग्न लगभग हर दो घंटे में बदलता है, इसलिए नहीं दिखाया गया। उसकी जगह चंद्र राशि ली गई है।'],
  pada: ['part', 'चरण'], deity: ['God', 'देवता'], lord: ['ruled by', 'स्वामी'], stop: ['.', '।'],
  shaky: ['The Moon changes sign on this date. Without a birth time, the Moon sign, life periods and matching may be wrong.', 'इस दिन चंद्र राशि या नक्षत्र बदलता है। समय के बिना राशि, समय-खंड और मिलान गलत हो सकते हैं।'],
  noonNote: ['Your birth time is not known, so noon is used. Dates of life periods can be off by several years.', 'जन्म समय पता न होने से दोपहर 12 बजे माना गया है। समय-खंड की तारीखें कई साल आगे-पीछे हो सकती हैं।'],
  planets: ['Where the planets were at birth', 'जन्म के समय ग्रह कहाँ थे'], planet: ['Planet', 'ग्रह'], sign: ['Sign', 'राशि'], degree: ['Degree', 'अंश'], house: ['House', 'घर'], asc: ['Rising sign', 'लग्न'], exalted: ['very strong', 'बहुत बलवान'], debilitated: ['weak', 'कमज़ोर'], own: ['at home', 'अपने घर में'], retro: ['moving backwards', 'वक्री'],
  panchang: ['Hindu calendar at birth (Panchang)', 'जन्म का पंचांग'], tithi: ['Lunar day (Tithi)', 'तिथि'], vara: ['Weekday', 'वार'], yoga: ['Yoga', 'योग'], karana: ['Half lunar day (Karana)', 'करण'], sunrise: ['Sunrise', 'सूर्योदय'], shukla: ['Waxing', 'शुक्ल'], krishna: ['Waning', 'कृष्ण'], mang: ['Mangal dosha (Mars effect)', 'मंगल दोष'], yes: ['Present', 'है'], no: ['Not present', 'नहीं है'], marsIn: ['Mars in house', 'मंगल का घर'],
  dasha: ['Your life periods (Dasha)', 'आपके जीवन के समय-खंड (दशा)'], dashaHelp: ['Life is split into long periods, each led by one planet. Tap one to see the shorter periods inside it.', 'जीवन लंबे समय-खंडों में बँटा है, हर एक का एक मुख्य ग्रह है। अंदर के छोटे खंड देखने के लिए किसी एक को दबाएँ।'], now: ['now', 'अभी'], running: ['Running now', 'अभी चल रहा है'], runLine: ['{0}: {1} – {2}, until {3}.', '{0}: {1} – {2}, {3} तक।'], subOf: ['Shorter periods inside {0}', '{0} के अंदर के छोटे खंड'],
  inHouse: ['in house {0}', '{0}वें घर में'], rules: ['in charge of house {0}', 'घर {0} का स्वामी'],
  numbers: ['Your numbers', 'आपके अंक'], mulank: ['Birth number (Mulank)', 'मूलांक'], mulankS: ['from your day of birth', 'जन्म के दिन से'], bhagyank: ['Destiny number (Bhagyank)', 'भाग्यांक'], bhagyankS: ['from your full date of birth', 'पूरी जन्म तारीख से'], pyear: ['Your year number', 'आपका साल-अंक'], ruled: ['Planet', 'ग्रह'], colour: ['Colour', 'रंग'], dates: ['Good dates', 'अच्छी तारीखें'], master: ['Western numerology keeps the special number', 'पश्चिमी अंक ज्योतिष में खास अंक रहता है:'],
  nameNum: ['Numbers from your name', 'आपके नाम के अंक'], chaldean: ['Chaldean', 'कैल्डियन'], pyth: ['Pythagorean', 'पाइथागोरियन'], whole: ['Name number', 'नामांक'], soul: ['Inner self (vowels)', 'मन का अंक (स्वर)'], outer: ['How others see you (consonants)', 'लोग आपको कैसे देखते हैं (व्यंजन)'], latin: ['Type your name in English letters to get its numbers.', 'नाम के अंक के लिए नाम अंग्रेज़ी अक्षरों में लिखें।'], yNote: ['Y is counted as a consonant.', 'Y को व्यंजन गिना गया है।'],
  match: ['Match making (Kundli milan)', 'कुंडली मिलान'], matchHelp: ['This compares where the Moon was for two people. The person above is matched with:', 'यह दो लोगों के चंद्रमा की स्थिति मिलाता है। ऊपर वाले व्यक्ति का मिलान इनसे:'], role: ['The person above is the', 'ऊपर दिया व्यक्ति है'], groom: ['Groom', 'वर'], bride: ['Bride', 'वधू'], check: ['Check match', 'मिलान करें'], of36: ['out of 36', '36 में से'],
  v0: ['Less than the 18 points usually wanted.', 'आम तौर पर ज़रूरी 18 गुणों से कम।'], v1: ['More than the usual minimum of 18.', 'ज़रूरी 18 गुणों से ज़्यादा।'], v2: ['A good match.', 'अच्छा मिलान।'], v3: ['A very good match.', 'बहुत अच्छा मिलान।'],
  mBoth: ['Both have Mangal dosha, so the two are said to cancel out.', 'दोनों को मंगल दोष है, इसलिए माना जाता है कि यह कट जाता है।'], mNone: ['Neither has Mangal dosha.', 'किसी को मंगल दोष नहीं है।'], mOne: ['has Mangal dosha and the other does not.', 'को मंगल दोष है, दूसरे को नहीं।'], mUnk: ['To check Mangal dosha, both birth times are needed.', 'मंगल दोष देखने के लिए दोनों का जन्म समय चाहिए।'], nadiZero: ['One important item scored zero. Ask an astrologer whether an exception applies; this app does not check that.', 'एक अहम गुण में शून्य है। किसी ज्योतिषी से पूछें कि कोई छूट लागू है या नहीं; यह ऐप वह नहीं देखता।'],
  nExplain: ['Explained', 'समझें'], explainH: ['Your chart, explained', 'आपकी कुंडली, विस्तार से'], explainHelp: ['Each card takes one planet and says what it stands for, where it sits in your chart and what that tends to mean.', 'हर कार्ड में एक ग्रह है: वह किस बात का प्रतीक है, आपकी कुंडली में कहाँ है और इसका आम तौर पर क्या मतलब है।'],
  planetHead: ['{0} in house {1}, {2}', '{2} राशि में {0}, घर {1}'], sitsIn: ['In your chart it sits in house {0}, the area of {1}.', 'आपकी कुंडली में यह घर {0} में है, जो {1} से जुड़ा है।'], signStyle: ['It acts in the style of {0}: {1}', 'यह {0} राशि के ढंग से काम करता है: {1}'],
  pdf: ['Download PDF', 'PDF डाउनलोड करें'], pdfHelp: ['In the window that opens, choose “Save as PDF”.', 'खुलने वाली विंडो में “Save as PDF” चुनें।'],
  noAI: ['Your predictions come purely from astrological calculation and fixed rules. No AI is used to make them. They are still not certain.', 'आपकी भविष्यवाणियाँ पूरी तरह ज्योतिषीय गणना और तय नियमों से बनती हैं। इन्हें बनाने में कोई AI इस्तेमाल नहीं होता। फिर भी ये पक्की नहीं हैं।'],
  chatH: ['Ask about your chart', 'अपनी कुंडली के बारे में पूछें'], chatHelp: ['Answers come only from the chart above. Nothing is sent over the internet.', 'जवाब सिर्फ़ ऊपर बनी कुंडली से मिलते हैं। कुछ भी इंटरनेट पर नहीं भेजा जाता।'], ask: ['Ask', 'पूछें'], askHint: ['Type your question', 'अपना सवाल लिखें'],
  s1: ['How is this year?', 'यह साल कैसा है?'], s2: ['How is my career?', 'मेरा करियर कैसा रहेगा?'], s3: ['Will I go abroad?', 'क्या मैं विदेश जाऊँगा?'], s4: ['How is my money?', 'पैसों का हाल कैसा रहेगा?'], s5: ['What is my Moon sign?', 'मेरी राशि क्या है?'], s6: ['What is my lucky colour?', 'मेरा शुभ रंग क्या है?'],
  chatHelpMe: ['I can tell you about: career, money, marriage, children, going abroad, this year or next year, your current life period, your signs, lucky colour and number, and Mangal dosha. Try one of the buttons.', 'मैं इनके बारे में बता सकता हूँ: करियर, पैसा, विवाह, संतान, विदेश, यह साल या अगला साल, अभी का समय-खंड, आपकी राशि, शुभ रंग और अंक, और मंगल दोष। कोई बटन दबाकर देखें।'],
  chatHealth: ['I can’t answer health questions. Please see a doctor.', 'सेहत के सवालों का जवाब मैं नहीं दे सकता। कृपया डॉक्टर से मिलें।'], chatLife: ['I don’t predict death, accidents or how long anyone will live. If you are worried or feeling low, please talk to someone you trust or a doctor.', 'मैं मृत्यु, दुर्घटना या उम्र के बारे में भविष्यवाणी नहीं करता। अगर आप परेशान या उदास हैं, तो किसी भरोसेमंद व्यक्ति या डॉक्टर से बात करें।'],
  chatBet: ['I can’t tip lottery, betting or share prices. Please don’t risk money on astrology.', 'लॉटरी, सट्टा या शेयर के बारे में मैं कुछ नहीं बता सकता। ज्योतिष के भरोसे पैसा न लगाएँ।'], chatSex: ['I don’t predict a baby’s sex. Finding it out before birth is against the law in India.', 'मैं बच्चे का लिंग नहीं बताता। भारत में जन्म से पहले लिंग पता करना कानून के खिलाफ़ है।'],
  chatAdult: ['That topic is shown from age 18.', 'यह विषय 18 साल की उम्र से दिखता है।'], chatMatch: ['For match making, fill in the second person’s details in the matching section below.', 'गुण मिलान के लिए नीचे मिलान वाले हिस्से में दूसरे व्यक्ति की जानकारी भरें।'], inYear: ['Active times in {0}', '{0} में सक्रिय समय'], noneInYear: ['No active time in {0}.', '{0} में कोई सक्रिय समय नहीं।'],
  how: ['How this is worked out', 'यह कैसे निकाला जाता है'],
  how1: ['Planet positions use the Indian (sidereal, Lahiri) method, with one sign per house. Life periods follow the Vimshottari system. Different websites use different matching tables, so their scores may differ.', 'ग्रहों की स्थिति भारतीय (निरयन, लाहिरी) तरीके से निकाली गई है, हर घर में एक राशि। समय-खंड विंशोत्तरी पद्धति से हैं। अलग वेबसाइटें मिलान की अलग तालिका रखती हैं, इसलिए अंक अलग हो सकते हैं।'],
  how2: ['Astrology and numerology are old traditions, not science. Enjoy them, but don’t make health, money or marriage decisions from them.', 'ज्योतिष और अंक ज्योतिष पुरानी परंपराएँ हैं, विज्ञान नहीं। आनंद लें, पर सेहत, पैसे या विवाह के फ़ैसले इनके भरोसे न करें।'],
  srcH: ['Where the numbers come from', 'ये आँकड़े कहाँ से आए'], srcPart: ['Part', 'भाग'], srcFrom: ['Source', 'स्रोत'], srcCheck: ['What was checked', 'क्या जाँचा गया'],
  srcIntro: ['The websites linked below are astrology sites, not old scriptures. PyJHora is another astrology program. “Compared” does not mean an expert has approved the result.', 'नीचे दी गई वेबसाइटें ज्योतिष साइटें हैं, प्राचीन ग्रंथ नहीं। PyJHora एक और ज्योतिष प्रोग्राम है। “तुलना की गई” का मतलब यह नहीं कि किसी विशेषज्ञ ने इसे सही माना है।'],
  srcVim: ['Vimshottari, 365.25-day year', 'विंशोत्तरी, 365.25 दिन का साल'], srcSum: ['Total of the eight items', 'आठों गुणों का जोड़'], srcOwn: ['This app', 'यह ऐप'],
  pPos: ['Planet positions and calendar', 'ग्रहों की स्थिति और पंचांग'], cPos: ['Matched the trusted Swiss Ephemeris very closely on 400 births. On 300 births the calendar items matched PyJHora, except one borderline case.', '400 जन्मों पर भरोसेमंद Swiss Ephemeris से बहुत करीब मिलान हुआ। 300 जन्मों पर पंचांग PyJHora से मिला, सिर्फ़ एक सीमा वाला मामला अलग रहा।'],
  pRise: ['Sunrise', 'सूर्योदय'], cRise: ['Within 28 seconds of PyJHora using the same meaning of sunrise.', 'सूर्योदय की एक जैसी परिभाषा पर PyJHora से 28 सेकंड के भीतर।'],
  pDasha: ['Life period dates', 'समय-खंड की तारीखें'], cDasha: ['All 23,106 period planets matched PyJHora, and start dates differed by 1.2 days at most.', 'सभी 23,106 खंडों के ग्रह PyJHora से मिले, और शुरू होने की तारीख में अधिकतम 1.2 दिन का अंतर रहा।'],
  pMaitri: ['Matching: friendship, nature, body type', 'मिलान: मैत्री, गण, नाड़ी'], cMaitri: ['All three matched PyJHora for 500 of 500 couples. Body type (nadi) has no web source.', 'तीनों 500 में से 500 जोड़ों में PyJHora से मिले। नाड़ी के लिए कोई वेब स्रोत नहीं है।'],
  pVy: ['Matching: attraction, closeness', 'मिलान: वश्य, योनि'], cVy: ['Both match the linked pages. PyJHora agreed for 425 and 494 of 500 couples.', 'दोनों दिए गए पृष्ठों से मिलते हैं। PyJHora से 500 में से 425 और 494 जोड़ों में मिलान हुआ।'],
  pVtb: ['Matching: outlook, luck, family', 'मिलान: वर्ण, तारा, भकूट'], cVtb: ['These match the linked pages. PyJHora agreed for 423, 334 and 498 of 500 couples, because it uses different rules.', 'ये दिए गए पृष्ठों से मिलते हैं। PyJHora से 500 में से 423, 334 और 498 जोड़ों में मिलान हुआ, क्योंकि उसके नियम अलग हैं।'],
  pTotal: ['Matching total score', 'मिलान का कुल अंक'], cTotal: ['The total matched PyJHora for only 100 of 500 couples, because the two use different rules.', 'कुल अंक 500 में से केवल 100 जोड़ों में PyJHora से मिले, क्योंकि दोनों के नियम अलग हैं।'],
  pNum: ['Name number letter values', 'नाम के अक्षरों के अंक'], cNum: ['All letter values match the linked pages.', 'सभी अक्षरों के अंक दिए गए पृष्ठों से मिलते हैं।'],
  pOwn: ['Readings and scores', 'फल और अंक'], cOwn: ['No expert has reviewed the readings, the scores (including children), or the Hindi and Gujarati wording.', 'फल, अंक (संतान सहित), और हिन्दी व गुजराती भाषा किसी विशेषज्ञ ने नहीं जाँची है।'],
  srcZone: ['One known limit: for some places outside India, births in 1965 or earlier can get the wrong time zone. In that case enter the location and time zone yourself.', 'एक सीमा: भारत के बाहर कुछ जगहों पर 1965 या उससे पहले के जन्म का टाइम ज़ोन गलत हो सकता है। तब जगह की स्थिति और टाइम ज़ोन खुद भरें।'],
  oldZone: ['The time zone for this place may be wrong for births up to 1965, by as much as 2 hours. Open “Place not in the list?” and enter the latitude, longitude and time zone yourself.', 'इस जगह का टाइम ज़ोन 1965 तक के जन्मों के लिए 2 घंटे तक गलत हो सकता है। “जगह सूची में नहीं?” खोलकर अक्षांश, देशांतर और टाइम ज़ोन खुद भरें।'],
  credit: ['Places from GeoNames (CC BY 4.0). Planet positions from Astronomy Engine (MIT).', 'स्थान: GeoNames (CC BY 4.0)। ग्रह स्थिति: Astronomy Engine (MIT)।'],
  eDate: ['Enter a date from 1800 to 2100.', '1800 से 2100 के बीच की तारीख भरें।'], eTime: ['Enter the birth time, or tick that you don’t know it.', 'जन्म समय भरें, या “पता नहीं” चुनें।'], ePlace: ['Choose a place from the list, or enter its location.', 'सूची से जगह चुनें, या उसकी स्थिति भरें।'], eCoord: ['Latitude must be within 66, longitude within 180 and time zone within 14.', 'अक्षांश 66, देशांतर 180 और टाइम ज़ोन 14 की सीमा में हों।'], noPlace: ['No match. Try a bigger town nearby.', 'नहीं मिला। पास का बड़ा शहर खोजें।'], someone: ['This person', 'यह व्यक्ति']
};
if (typeof module !== 'undefined') module.exports = { SIGNS, STARS, PLANETS, NUMBERS, TITHI, VARA, YOGA, KARANA, KOOTA, KVAL, AREAS, CHECKS, HOUSES, GOCHAR, YEARS, DETAIL, HOUSE_LONG, STRENGTH, FIELDS, TEXT };
