// The narrated story of Kitab al-Fitan: scenes in order, grouped into Past / Present / Future.
//
// Each scene:
//   act       past | present | future
//   figures   cast ids (figures.js) who take part — used to build each figure's thread
//   chapters  book chapter indices (chapters.js) the scene draws on
//   title / narr  {ar, en}; `narr` is also the voiceover script
//   when      {ar, en} time label; `ah` when there is a real or stated year
//   today     {ar, en} where it is on today's map
//   quote     verbatim words from the book: {from, to?, en}; the build finds the narration
//   art       prompt for the scene illustration
//   anim      map choreography (see site/story.js for the primitives)
module.exports = [
  // ======================= THE PAST =======================
  { id: "author", act: "past", figures: [], chapters: [],
    title: { ar: "رجل جمع أخبار النهاية", en: "The man who gathered the reports of the end" },
    narr: {
      ar: "نُعيم بن حمّاد، محدّث وُلد في مرو بخراسان، وعاش في مصر قرابة أربعين سنة، ثم حُمل إلى العراق في محنة خلق القرآن، فمات في سجن سامراء سنة مئتين وثمانٍ وعشرين للهجرة. جمع في هذا الكتاب نحو ألفي رواية عمّا سيحدث بعد النبي ﷺ حتى قيام الساعة.",
      en: "Nu'aym ibn Hammad was a hadith scholar born in Merv in Khurasan. He lived in Egypt for about forty years, was taken to Iraq during the inquisition over the createdness of the Qur'an, and died in prison in Samarra in 228 AH. In this book he gathered some two thousand reports about what would happen after the Prophet until the Hour.",
    },
    when: { ar: "نحو ٢٠٠ هـ / ٨١٥ م", en: "c. 200 AH / 815 CE", ah: 200 },
    today: { ar: "مرو: تركمانستان · الفسطاط: القاهرة · سامراء: العراق", en: "Merv: Turkmenistan · Fustat: Cairo · Samarra: Iraq" },
    art: "An elderly scholar in a turban writing on parchment by oil lamp in an early Abbasid-era study, stacks of manuscripts, warm candlelight",
    anim: [
      { t: "march", unit: "camel", side: "neutral", path: ["merv", "rayy", "baghdad", "damascus", "fustat"], n: 2, label: { ar: "رحلة نعيم في طلب الحديث", en: "Nu'aym's journey seeking hadith" } },
      { t: "march", unit: "camel", side: "neutral", path: ["fustat", "damascus", "samarra"], n: 1, delay: 5, label: { ar: "حُمل إلى العراق", en: "Taken to Iraq" } },
      { t: "building", sprite: "book", at: "fustat", label: { ar: "مصر: هنا عاش وكتب", en: "Egypt: where he lived and wrote" } },
      { t: "building", sprite: "tower", at: "samarra", delay: 7, label: { ar: "سامراء: مات في السجن ٢٢٨ هـ", en: "Samarra: died in prison, 228 AH" } },
    ] },

  { id: "sermon", act: "past", figures: ["prophet"], chapters: [0],
    title: { ar: "خطبة من العصر إلى المغرب", en: "A sermon from afternoon to sunset" },
    narr: {
      ar: "يبدأ الكتاب في المدينة. يروي أبو سعيد الخدري أن النبي ﷺ صلّى العصر ثم قام خطيبًا حتى غابت الشمس، فلم يترك شيئًا سيكون إلى يوم القيامة إلا ذكره. ومن هذه الخطبة وأمثالها تنطلق كل روايات الفتن.",
      en: "The book begins in Medina. Abu Sa'id al-Khudri relates that the Prophet prayed the afternoon prayer and then preached until sunset, leaving out nothing that would happen until the Day of Judgment. Every report of the trials starts from sermons like this one.",
    },
    when: { ar: "حياة النبي ﷺ في المدينة (١–١١ هـ)", en: "The Prophet's life in Medina (1–11 AH)", ah: 10 },
    today: { ar: "المدينة المنورة، السعودية", en: "Medina, Saudi Arabia" },
    quote: { from: "ثم خطب إلى أن غابت الشمس", to: "ونسيه من نسيه", en: "Then he preached until the sun set, and left out nothing that will be until the Day of Resurrection without telling us of it. Some remembered it and some forgot." },
    art: "The early mosque of Medina at sunset, palm-trunk pillars and palm-frond roof, companions seated listening, the speaker shown only as soft golden light with no figure, golden hour sky",
    anim: [
      { t: "building", sprite: "mosque", at: "medina", label: { ar: "مسجد النبي ﷺ", en: "The Prophet's mosque" } },
      { t: "trees", sprite: "palm", at: "medina", n: 6 },
      { t: "glow", at: "medina", side: "prophet", label: { ar: "«فلم يدع شيئًا هو كائن...»", en: "'He left nothing out...'" } },
    ] },

  { id: "door", act: "past", figures: ["prophet"], chapters: [0, 1],
    title: { ar: "الباب الذي سيُكسر", en: "The door that will be broken" },
    narr: {
      ar: "سأل عمر بن الخطاب حذيفة عن الفتن التي تموج كموج البحر، فقال حذيفة: بينك وبينها باب مغلق. قال عمر: أيُفتح أم يُكسر؟ قال: بل يُكسر. وفسّر حذيفة الباب برجل يُقتل أو يموت. وبعد مقتل عمر ثم عثمان سنة خمس وثلاثين، انفتح باب الفتن بين المسلمين.",
      en: "Umar ibn al-Khattab asked Hudhayfa about the trials that surge like the waves of the sea. Hudhayfa said: between you and them is a closed door. Umar asked: will it be opened or broken? He said: broken. Hudhayfa explained that the door was a man who would be killed or die. After Umar's death and then Uthman's killing in 35 AH, the door of strife opened among the Muslims.",
    },
    when: { ar: "٢٣–٣٥ هـ / ٦٤٤–٦٥٦ م", en: "23–35 AH / 644–656 CE", ah: 35 },
    today: { ar: "المدينة المنورة، السعودية", en: "Medina, Saudi Arabia" },
    quote: { from: "وإن ذلك الباب رجل", to: "يقتل أو يموت", en: "And that door is a man who is about to be killed or to die." },
    art: "A massive closed wooden door of an old Medina house, cracking apart, dark storm clouds and stylised sea waves beyond it, symbolic, dramatic",
    anim: [
      { t: "building", sprite: "door", at: "medina", label: { ar: "الباب: بينكم وبين الفتن", en: "The door between you and the trials" } },
      { t: "area", region: "hijaz", side: "neutral", delay: 3, label: { ar: "تبدأ الفتنة من المدينة", en: "Strife begins in Medina" } },
      { t: "battle", at: "siffin", symbolic: true, delay: 5, label: { ar: "صفين ٣٧ هـ", en: "Siffin, 37 AH" } },
    ] },

  { id: "umayyads", act: "past", figures: ["umayyads"], chapters: [4, 5, 6],
    title: { ar: "دولة بني أمية في دمشق", en: "The Umayyad state in Damascus" },
    narr: {
      ar: "قامت دولة بني أمية وعاصمتها دمشق، فامتدت من الأندلس إلى السند. والكتاب يعدّ ملوكها ويذكر أسماءهم، ومنهم أربعة من صلب رجل واحد هو عبد الملك. وقد كُتبت هذه الروايات بعد أن مضت الدولة، فهي تطابق التاريخ المعروف.",
      en: "The Umayyad state arose with Damascus as its capital and stretched from al-Andalus to Sind. The book counts its kings and names them, including four from the loins of one man, Abd al-Malik. These reports were written down after the dynasty had ended, so they match known history.",
    },
    when: { ar: "٤١–١٣٢ هـ / ٦٦١–٧٥٠ م", en: "41–132 AH / 661–750 CE", ah: 41 },
    today: { ar: "دمشق، سوريا", en: "Damascus, Syria" },
    quote: { from: "يملك من بني أمية أربعة من صلب رجل", to: "ويزيد والوليد", en: "Four of Banu Umayya from the loins of one man will rule: Sulayman ibn Abd al-Malik, Hisham, Yazid and al-Walid." },
    art: "Panorama of Umayyad Damascus with the Great Mosque and its minarets, white Umayyad banners on the walls, bustling market, early 8th century",
    anim: [
      { t: "area", region: "umayyad", side: "umayyads", label: { ar: "الدولة الأموية", en: "The Umayyad state" } },
      { t: "building", sprite: "minaret", at: "damascus", label: { ar: "دمشق: العاصمة", en: "Damascus: the capital" } },
    ] },

  { id: "abbasids", act: "past", figures: ["abbasids", "umayyads"], chapters: [8, 9],
    title: { ar: "الرايات السود تخرج من خراسان", en: "The black banners rise in Khurasan" },
    narr: {
      ar: "من أقصى المشرق خرجت جيوش برايات سود تدعو لبني العباس، فزحفت من مرو إلى العراق، وسقطت دولة بني أمية سنة مئة واثنتين وثلاثين. يرويها الكتاب نبوءةً: تخرج من المشرق رايات سود لبني العباس. وقد وقع ذلك فعلًا قبل أن يُكتب الكتاب بنحو سبعين سنة.",
      en: "From the far East came armies under black banners calling for the Abbasids. They marched from Merv to Iraq, and the Umayyad state fell in 132 AH. The book tells it as a prophecy: 'black banners will come out of the East for Banu al-Abbas'. It really happened, about seventy years before the book was written.",
    },
    when: { ar: "١٢٩–١٣٢ هـ / ٧٤٧–٧٥٠ م", en: "129–132 AH / 747–750 CE", ah: 132 },
    today: { ar: "مرو: تركمانستان · الكوفة: العراق", en: "Merv: Turkmenistan · Kufa: Iraq" },
    quote: { from: "تخرج من المشرق رايات سود لبني العباس", en: "Black banners will come out of the East for Banu al-Abbas." },
    art: "Vast cavalry army with black banners riding across the Khurasan plains toward the west at dawn, dust clouds, 8th century",
    anim: [
      { t: "area", region: "umayyad", side: "umayyads", fadeOut: 6 },
      { t: "march", unit: "horseman", side: "abbasids", path: ["merv", "rayy", "kufa"], n: 5, label: { ar: "الرايات السود", en: "The black banners" } },
      { t: "battle", at: "jazira", win: "abbasids", vs: "umayyads", delay: 6, label: { ar: "هزيمة مروان آخر الأمويين", en: "Defeat of Marwan, the last Umayyad" } },
      { t: "area", region: "abbasid", side: "abbasids", delay: 7, label: { ar: "الدولة العباسية", en: "The Abbasid state" } },
    ] },

  { id: "abbasid-end", act: "past", figures: ["abbasids", "turks"], chapters: [10, 11, 12],
    title: { ar: "علامات نهاية بني العباس", en: "Signs of the end of the Abbasids" },
    narr: {
      ar: "ثم يذكر الكتاب علامات زوال ملك بني العباس: اختلافهم فيما بينهم، ودخول الترك من باب أرمينية، وعلامات في السماء. وفي التاريخ، ضعفت الخلافة العباسية حتى سقطت بغداد في يد المغول القادمين من المشرق سنة ستمئة وست وخمسين للهجرة.",
      en: "The book then lists signs that Abbasid rule would end: quarrels among themselves, the Turks entering through the gate of Armenia, and signs in the sky. Historically the Abbasid caliphate weakened until Baghdad fell to the Mongols, who came from the East, in 656 AH.",
    },
    when: { ar: "سقوط بغداد ٦٥٦ هـ / ١٢٥٨ م", en: "Fall of Baghdad, 656 AH / 1258 CE", ah: 656 },
    today: { ar: "بغداد، العراق · أرمينيا", en: "Baghdad, Iraq · Armenia" },
    quote: { from: "لا تزال الرايات السود ظاهرة على من ناوأهم", to: "من باب أرمينية", en: "The black banners will keep prevailing over whoever opposes them until the Turks enter through the gate of Armenia." },
    art: "Horse archers of the steppe pouring through a mountain pass in the Caucasus toward Mesopotamia, a comet with a long tail in the night sky",
    anim: [
      { t: "area", region: "abbasid", side: "abbasids" },
      { t: "march", unit: "horseman", side: "turks", path: ["turks", "armenia", "jazira"], n: 4, label: { ar: "الترك من باب أرمينية", en: "The Turks through Armenia" } },
      { t: "building", sprite: "comet", at: "iraq", delay: 3, label: { ar: "علامات في السماء", en: "Signs in the sky" } },
      { t: "building", sprite: "city", at: "baghdad", delay: 5, label: { ar: "بغداد تسقط ٦٥٦ هـ", en: "Baghdad falls, 656 AH" } },
    ] },

  // ======================= THE PRESENT =======================
  { id: "dates-passed", act: "present", figures: [], chapters: [63],
    title: { ar: "اليوم: سنة ١٤٤٨ هـ، والتواريخ انقضت", en: "Today: 1448 AH, and the dates have passed" },
    narr: {
      ar: "بعض روايات الكتاب تحدّد سنوات بعينها. تقول إحداها إن النيل والفرات ينقطعان سنة مئتين وأربعين، وإن الشمس تطلع من مغربها سنة ثلاثمئة. ونحن اليوم في سنة ألف وأربعمئة وثمانٍ وأربعين، وقد مضت كل هذه التواريخ ولم يقع ما ذُكر فيها.",
      en: "Some of the book's reports name exact years. One says the Nile and the Euphrates will dry up in 240 AH, and that the sun will rise from the west in 300 AH. Today it is 1448 AH. All of these dates have passed and none of those events happened.",
    },
    when: { ar: "اليوم ≈ ١٤٤٨ هـ / ٢٠٢٦ م", en: "Today ≈ 1448 AH / 2026 CE", ah: 1448 },
    today: { ar: "النيل والفرات ما زالا يجريان", en: "The Nile and the Euphrates still flow" },
    quote: { from: "وفي الأربعين والمئتين ينقطع النيل والفرات", to: "حتى يزرع بشاطئيهما", en: "And in 240 the Nile and the Euphrates will be cut off, until their banks are farmed." },
    art: "An open old manuscript with Hijri year numbers on a desk next to a modern calendar showing 1448, soft daylight, contemplative",
    anim: [
      { t: "building", sprite: "river", at: "nile", label: { ar: "النيل: «ينقطع سنة ٢٤٠»", en: "Nile: 'cut off in 240'" } },
      { t: "building", sprite: "river", at: "euphrates", label: { ar: "الفرات: «ينقطع سنة ٢٤٠»", en: "Euphrates: 'cut off in 240'" } },
      { t: "stamp", at: "nile", delay: 4, label: { ar: "لم يحدث", en: "Did not happen" } },
      { t: "stamp", at: "euphrates", delay: 4.5, label: { ar: "لم يحدث", en: "Did not happen" } },
    ] },

  { id: "what-remains", act: "present", figures: [], chapters: [],
    title: { ar: "ما مضى وما بقي", en: "What has passed and what remains" },
    narr: {
      ar: "ما يرويه الكتاب عن بني أمية وبني العباس كُتب بعد وقوعه، فهو تاريخ. أما ما بعد ذلك، من السفياني إلى قيام الساعة، فلا تاريخ له في الكتاب، بل ترتيب فقط. وكثير من رواياته ضعيفة عند علماء الحديث. ومن هنا نروي ما يقول الكتاب إنه سيأتي، كما رواه، لا كما نتوقعه نحن.",
      en: "What the book says about the Umayyads and the Abbasids was written after it happened, so it is history. Everything after that, from the Sufyani to the Hour, has no date in the book, only an order. Hadith scholars consider many of its reports weak. From here on we tell what the book says will come, as it tells it, not as we predict.",
    },
    when: { ar: "من هنا: بلا تاريخ، ترتيب فقط", en: "From here: no dates, only order" },
    today: { ar: "خريطة اليوم: الأماكن نفسها بأسمائها الحديثة", en: "Today's map: the same places under modern names" },
    art: "A road leading from a lit historical city into misty unknown hills at dusk, a signpost with Arabic calligraphy, symbolic transition from past to future",
    anim: [
      { t: "area", region: "sham", side: "neutral", label: { ar: "الشام: مسرح أكثر الأحداث القادمة", en: "Syria: stage of most events to come" } },
      { t: "area", region: "iraq", side: "neutral", delay: 1 },
      { t: "area", region: "hijaz", side: "neutral", delay: 2 },
    ] },

  // ======================= THE FUTURE (as the book tells it) =======================
  { id: "sham-fitna", act: "future", figures: [], chapters: [13, 14, 15],
    title: { ar: "الشام تشتعل", en: "Syria in flames" },
    narr: {
      ar: "تبدأ سلسلة النهاية في الشام. يروي كعب أن ثلاث فتن تكون بالشام: فتنة إراقة الدماء، وفتنة قطع الأرحام ونهب الأموال، ثم تليها فتنة المغرب وهي العمياء. ويصف الكتاب زمنًا يغلب فيه سفلة الناس، ويدلّ على معاقل يلجأ إليها الناس.",
      en: "The chain of the end begins in Syria. Ka'b relates that three trials will strike Syria: a trial of bloodshed, a trial of severed family ties and plundered wealth, and then the trial of the West, 'the blind one'. The book describes a time when the lowest of people prevail, and points to refuges where people will shelter.",
    },
    when: { ar: "قبل السفياني", en: "Before the Sufyani" },
    today: { ar: "سوريا ولبنان والأردن وفلسطين", en: "Syria, Lebanon, Jordan, Palestine" },
    quote: { from: "ثلاث فتن تكون بالشام", to: "وهي العمياء", en: "Three trials will be in Syria: the trial of bloodshed, the trial of severing ties and plundering wealth, then the trial of the West follows, and it is the blind one." },
    art: "Burning villages and smoke over the hills of Syria, refugees walking toward a walled city, dramatic sky, illustrated history book style",
    anim: [
      { t: "area", region: "sham", side: "fire", label: { ar: "ثلاث فتن بالشام", en: "Three trials in Syria" } },
      { t: "fires", at: ["damascus", "homs", "palestine", "jordan"] },
      { t: "building", sprite: "castle", at: "damascus", delay: 4, label: { ar: "معقل: دمشق", en: "Refuge: Damascus" } },
    ] },

  { id: "berbers", act: "future", figures: ["berbers"], chapters: [16, 17, 18],
    title: { ar: "جيوش المغرب", en: "The armies of the West" },
    narr: {
      ar: "ثم تخرج جيوش من المغرب، يقودها رجل أعرج من كندة، فتغلب على مصر وتدخل فلسطين والأردن وحمص. يقول الكتاب: إذا ظهر المغرب على مصر، فبطن الأرض يومئذ خير من ظهرها لأهل الشام.",
      en: "Then armies come out of the West, led by a lame man of Kinda. They take Egypt and push into Palestine, Jordan and Homs. The book says: when the West prevails over Egypt, the belly of the earth will be better than its surface for the people of Syria.",
    },
    when: { ar: "قبل السفياني", en: "Before the Sufyani" },
    today: { ar: "من تونس والجزائر إلى مصر ففلسطين", en: "From Tunisia and Algeria to Egypt and Palestine" },
    quote: { from: "إذا ظهر المغرب على مصر", to: "خير من ظهرها لأهل الشام", en: "When the West prevails over Egypt, the belly of the earth will be better than its surface for the people of Syria." },
    art: "North African cavalry with green and yellow banners riding along the Mediterranean coast past palm trees toward the Nile delta, illustrated history style",
    anim: [
      { t: "march", unit: "horseman", side: "berbers", path: ["maghrib", "barqa", "alexandria", "fustat"], n: 5, label: { ar: "جيش المغرب", en: "Army of the West" } },
      { t: "march", unit: "horseman", side: "berbers", path: ["fustat", "arish", "palestine", "homs"], n: 4, delay: 6, label: { ar: "إلى فلسطين وحمص", en: "Into Palestine and Homs" } },
      { t: "trees", sprite: "palm", at: "fustat", n: 4 },
    ] },

  { id: "sufyani-rise", act: "future", figures: ["sufyani", "kalb"], chapters: [19, 20],
    title: { ar: "خروج السفياني", en: "The Sufyani rises" },
    narr: {
      ar: "رجل من ولد أبي سفيان، أمّه من كلب. يُؤتى في منامه ثلاث ليالٍ ويُقال له: قم فاخرج. فإذا خرج في الثالثة وجد على باب داره سبعة نفر أو تسعة معهم لواء، فيقولون: نحن أصحابك. يخرج من الوادي اليابس، فإذا رآه والي دمشق انهزم، ويملك نحو ثلاث سنين ونصف.",
      en: "A man of Abu Sufyan's line whose mother is from Kalb. On three nights he is told in a dream: rise and go out. On the third he finds seven or nine men with a banner at his door, who say: we are your companions. He sets out from Wadi al-Yabis; when the governor of Damascus sees his banner he flees. He rules about three and a half years.",
    },
    when: { ar: "بداية زمن السفياني · مدة ملكه نحو ٣ سنين ونصف", en: "Start of the Sufyani era · rules about 3½ years" },
    today: { ar: "وادي اليابس: شمال الأردن · دمشق: سوريا", en: "Wadi al-Yabis: northern Jordan · Damascus: Syria" },
    quote: { from: "يؤتى السفياني في منامه", to: "نحن أصحابك", en: "The Sufyani is visited in his sleep... on the third night he goes down to the door of his house, and there are seven or nine men with a banner, saying: we are your companions." },
    art: "Night scene: a man seen from behind standing at the door of a stone house, seven riders with a red banner waiting outside in moonlight, Levantine hills",
    anim: [
      { t: "building", sprite: "house", at: "yabis", label: { ar: "سبعة نفر ولواء على بابه", en: "Seven men and a banner at his door" } },
      { t: "march", unit: "horseman", side: "sufyani", path: ["yabis", "damascus"], n: 7, delay: 2, label: { ar: "السفياني", en: "The Sufyani" } },
      { t: "march", unit: "horseman", side: "abbasids", path: ["damascus", "homs"], n: 3, delay: 6, label: { ar: "والي دمشق ينهزم", en: "Governor of Damascus flees" } },
      { t: "area", region: "sham", side: "sufyani", delay: 8, label: { ar: "الشام في يد السفياني", en: "Syria under the Sufyani" } },
    ] },

  { id: "three-banners", act: "future", figures: ["sufyani", "abqa"], chapters: [21, 22],
    title: { ar: "الرايات الثلاث", en: "The three banners" },
    narr: {
      ar: "تُرفع في الشام ثلاث رايات: راية الأبقع، وقد ظهر بمصر، وراية الأصهب، وراية السفياني. يتنازعون الشام، فيظهر السفياني عليهم جميعًا ويستقر له الأمر.",
      en: "Three banners are raised over Syria: the banner of al-Abqa', who has appeared in Egypt, the banner of al-Asshab, and the banner of the Sufyani. They fight over Syria, and the Sufyani defeats them all and takes control.",
    },
    when: { ar: "زمن السفياني", en: "Sufyani era" },
    today: { ar: "مصر · سوريا · الجزيرة الفراتية", en: "Egypt · Syria · Upper Mesopotamia" },
    quote: { from: "رفع بالشام ثلاث رايات", to: "الأبقع والأصهب والسفياني", en: "Three banners will be raised in Syria: al-Abqa', al-Asshab and the Sufyani." },
    art: "Three armies with banners of three colours (crimson, orange, dark red) clashing on a plain in Syria, illustrated battle panorama",
    anim: [
      { t: "march", unit: "horseman", side: "abqa", path: ["egypt", "palestine", "damascus"], n: 4, label: { ar: "الأبقع من مصر", en: "al-Abqa' from Egypt" } },
      { t: "march", unit: "horseman", side: "ashab", path: ["jazira", "homs", "damascus"], n: 4, label: { ar: "الأصهب", en: "al-Asshab" } },
      { t: "battle", at: "damascus", win: "sufyani", delay: 5, label: { ar: "السفياني يظهر عليهما", en: "The Sufyani defeats them" } },
      { t: "area", region: "sham", side: "sufyani", delay: 7 },
    ] },

  { id: "qarqisiya", act: "future", figures: ["sufyani", "turks", "rum"], chapters: [21, 22, 23],
    title: { ar: "ملحمة قرقيسيا", en: "The slaughter at Qarqisiya" },
    narr: {
      ar: "ويجتمع الترك والروم على الفرات عند قرقيسيا، فيظهر عليهم السفياني بجيشه في ملحمة عظيمة، حتى تشبع سباع الأرض وطير السماء. ويحسر الفرات في تلك الأيام عن كنز يتنازع الناس عليه.",
      en: "The Turks and the Romans gather on the Euphrates at Qarqisiya. The Sufyani defeats them with his army and kills them until the beasts of the earth are sated with their flesh. In those days the Euphrates uncovers a treasure that people fight over.",
    },
    when: { ar: "زمن السفياني", en: "Sufyani era" },
    today: { ar: "قرقيسيا = البصيرة قرب دير الزور، سوريا", en: "Qarqisiya = al-Busayra near Deir ez-Zor, Syria" },
    quote: { from: "فيقتل الترك والروعم بقرقيسيا", to: "من لحومهم", en: "He kills the Turks and the Romans at Qarqisiya until the beasts of the earth are sated with their flesh." },
    art: "Aftermath of a great battle on the banks of the Euphrates at dusk, broken banners, vultures circling, an ancient fortress on the river",
    anim: [
      { t: "march", unit: "horseman", side: "turks", path: ["jazira", "qarqisiya"], n: 4 },
      { t: "march", unit: "footman", side: "rum", path: ["rum", "raqqa", "qarqisiya"], n: 4 },
      { t: "march", unit: "horseman", side: "sufyani", path: ["damascus", "qarqisiya"], n: 6, delay: 2, label: { ar: "جيش السفياني", en: "The Sufyani's army" } },
      { t: "battle", at: "qarqisiya", win: "sufyani", delay: 6, label: { ar: "قرقيسيا: «تشبع سباع الأرض»", en: "Qarqisiya: 'the beasts are sated'" } },
      { t: "building", sprite: "treasure", at: "euphrates", delay: 8, label: { ar: "كنز الفرات", en: "The Euphrates treasure" } },
    ] },

  { id: "sufyani-iraq", act: "future", figures: ["sufyani", "abbasids"], chapters: [23, 24, 25, 26],
    title: { ar: "جيش السفياني في العراق", en: "The Sufyani's army in Iraq" },
    narr: {
      ar: "يبعث السفياني جيشه إلى العراق، فيخرّب بغداد ويدخل الكوفة، فيستبيحها ثلاثة أيام، ويُصاب من أهلها ستون ألفًا، ثم يمكث فيها ثماني عشرة ليلة يقسم أموالها.",
      en: "The Sufyani sends his army to Iraq. It ruins Baghdad and enters Kufa, plundering it for three days and killing sixty thousand of its people, then stays eighteen nights dividing its wealth.",
    },
    when: { ar: "زمن السفياني · الكوفة ثلاثة أيام", en: "Sufyani era · Kufa, three days" },
    today: { ar: "بغداد والكوفة، العراق", en: "Baghdad and Kufa, Iraq" },
    quote: { from: "يدخل السفياني الكوفي", to: "ستين ألفا", en: "The Sufyani enters Kufa and takes it captive for three days, and kills sixty thousand of its people." },
    art: "A red-bannered army entering the gates of a Mesopotamian city of mud-brick walls and palm groves, smoke rising, people fleeing",
    anim: [
      { t: "march", unit: "horseman", side: "sufyani", path: ["damascus", "qarqisiya", "baghdad"], n: 6, label: { ar: "إلى بغداد", en: "To Baghdad" } },
      { t: "march", unit: "horseman", side: "sufyani", path: ["baghdad", "kufa"], n: 6, delay: 5, label: { ar: "الكوفة: ثلاثة أيام", en: "Kufa: three days" } },
      { t: "trees", sprite: "palm", at: "kufa", n: 5 },
      { t: "fires", at: ["baghdad", "kufa"], delay: 6 },
      { t: "area", region: "iraq", side: "sufyani", delay: 8 },
    ] },

  { id: "black-banners", act: "future", figures: ["hashimi", "sufyani", "mahdi"], chapters: [27, 28],
    title: { ar: "الرايات السود وشعيب بن صالح", en: "The black banners and Shu'ayb ibn Salih" },
    narr: {
      ar: "يخرج أهل خراسان في طلب المهدي، ومعهم الهاشمي برايات سود، وعلى مقدمتهم شعيب بن صالح. فيلتقون بأصحاب السفياني بباب اصطخر، فتكون بينهم ملحمة عظيمة، فتظهر الرايات السود وتهرب خيل السفياني.",
      en: "The people of Khurasan set out in search of the Mahdi, with the Hashimite and black banners, and Shu'ayb ibn Salih leading the vanguard. They meet the Sufyani's men at the gate of Istakhr in a great battle; the black banners prevail and the Sufyani's horsemen flee.",
    },
    when: { ar: "زمن السفياني، قبيل ظهور المهدي", en: "Sufyani era, just before the Mahdi" },
    today: { ar: "خراسان: شرق إيران · اصطخر: قرب شيراز، إيران", en: "Khurasan: eastern Iran · Istakhr: near Shiraz, Iran" },
    quote: { from: "فيلتقي هو وأصحاب السفياني بباب اصطخر", to: "وتهرب خيل السفياني", en: "He and the Sufyani's men meet at the gate of Istakhr, and there is a great battle between them; the black banners prevail and the Sufyani's horsemen flee." },
    art: "A vast army with black banners descending from the mountains of Persia, a vanguard commander riding ahead, ancient Persian ruins in the background",
    anim: [
      { t: "march", unit: "horseman", side: "hashimi", path: ["khurasan", "rayy", "istakhr"], n: 6, label: { ar: "الرايات السود · شعيب بن صالح", en: "Black banners · Shu'ayb ibn Salih" } },
      { t: "march", unit: "horseman", side: "sufyani", path: ["kufa", "ahwaz", "istakhr"], n: 4, delay: 1 },
      { t: "battle", at: "istakhr", win: "hashimi", delay: 6, label: { ar: "ملحمة باب اصطخر", en: "Battle at the gate of Istakhr" } },
      { t: "march", unit: "horseman", side: "hashimi", path: ["istakhr", "kufa"], n: 5, delay: 8, label: { ar: "إلى الكوفة ثم إلى المهدي", en: "On to Kufa, then to the Mahdi" } },
    ] },

  { id: "medina-raid", act: "future", figures: ["sufyani"], chapters: [29],
    title: { ar: "جيش إلى المدينة", en: "An army sent to Medina" },
    narr: {
      ar: "يكتب السفياني إلى قائده في الكوفة أن يسير إلى الحجاز. فيسير إلى المدينة فيبطش بقريش، ويُصاب منهم ومن الأنصار أربعمئة رجل. ويهرب الناس منه إلى مكة، ومنهم الرجل الذي سيكون المهدي.",
      en: "The Sufyani writes to his commander in Kufa to march on the Hijaz. He goes to Medina and puts Quraysh to the sword, killing four hundred of them and of the Ansar. People flee from him to Mecca, among them the man who will be the Mahdi.",
    },
    when: { ar: "قبيل ظهور المهدي", en: "Just before the Mahdi appears" },
    today: { ar: "المدينة المنورة، السعودية", en: "Medina, Saudi Arabia" },
    quote: { from: "فيسير إلى المدينة فيضع السيف في قريش", to: "أربعمائة رجل", en: "He marches to Medina and puts the sword to Quraysh, killing four hundred men of them and of the Ansar." },
    art: "A red-bannered cavalry column crossing a stark desert toward palm groves of Medina, families fleeing south on camels toward Mecca",
    anim: [
      { t: "march", unit: "horseman", side: "sufyani", path: ["kufa", "najd", "medina"], n: 6, label: { ar: "جيش السفياني", en: "The Sufyani's army" } },
      { t: "trees", sprite: "palm", at: "medina", n: 6 },
      { t: "march", unit: "camel", side: "neutral", path: ["medina", "mecca"], n: 3, delay: 5, label: { ar: "الناس يهربون إلى مكة", en: "People flee to Mecca" } },
    ] },

  { id: "khasf", act: "future", figures: ["sufyani", "mahdi", "kalb"], chapters: [30],
    title: { ar: "الخسف بالبيداء", en: "Swallowed by the earth at al-Bayda'" },
    narr: {
      ar: "يبلغ السفياني أن رجلًا لجأ إلى مكة، فيبعث جيشًا ليأخذه. فإذا نزل الجيش البيداء، بين المدينة ومكة، خُسف بهم، فلا ينجو منهم إلا رجلان من كلب، تُقلب وجوههما إلى أقفيتهما. وهذا الخسف هو العلامة التي يُعرف بها المهدي.",
      en: "The Sufyani hears that a man has taken refuge in Mecca and sends an army to seize him. When the army camps at al-Bayda', between Medina and Mecca, the earth swallows it. Only two men of Kalb survive, with their faces turned to their backs. This swallowing is the sign by which the Mahdi is known.",
    },
    when: { ar: "علامة ظهور المهدي", en: "The sign of the Mahdi" },
    today: { ar: "البيداء: صحراء جنوب ذي الحليفة (أبيار علي)، السعودية", en: "al-Bayda': desert south of Dhu al-Hulayfa (Abyar Ali), Saudi Arabia" },
    quote: { from: "يخسف بهم فلا ينجو منهم إلا رجلان من كلب", to: "في أقفيتهما", en: "They are swallowed up, and none of them survives except two men of Kalb, their faces turned to the backs of their heads." },
    art: "A desert plain cracking open and swallowing an army of horsemen with red banners, sand pouring into a chasm, two small figures fleeing, dramatic",
    anim: [
      { t: "march", unit: "horseman", side: "sufyani", path: ["medina", "bayda"], n: 8, label: { ar: "الجيش يطلب الرجل في مكة", en: "The army goes after the man in Mecca" } },
      { t: "swallow", at: "bayda", delay: 5, label: { ar: "خُسف بهم", en: "Swallowed by the earth" } },
      { t: "march", unit: "horseman", side: "kalb", path: ["bayda", "medina"], n: 2, delay: 7, label: { ar: "رجلان من كلب ينجوان", en: "Two men of Kalb escape" } },
    ] },

  { id: "bayah", act: "future", figures: ["mahdi"], chapters: [31, 32, 33],
    title: { ar: "البيعة بين الركن والمقام", en: "The pledge between the Corner and the Station" },
    narr: {
      ar: "يأتي إليه أنصار من الشام بعدد أهل بدر، ثلاثمئة وبضعة عشر رجلًا، فيستخرجونه من دار عند الصفا ويبايعونه وهو كاره. فيصلي بهم ركعتين عند المقام. وتسبق ذلك علامات: هدّة في شهر رمضان، وافتراق ثلاث رايات، وقتال بمكة.",
      en: "Supporters come to him from Syria, as many as the men of Badr, some three hundred and ten. They bring him out of a house by al-Safa and pledge allegiance to him though he is unwilling. He leads them in two units of prayer at the Station of Abraham. Signs come before it: a crashing blast in the month of Ramadan, three rival banners, and fighting in Mecca.",
    },
    when: { ar: "سنة المهدي", en: "The year of the Mahdi" },
    today: { ar: "المسجد الحرام، مكة المكرمة", en: "The Sacred Mosque, Mecca" },
    quote: { from: "يسيرون إليه من الشام حتى يستخرجوه من بطن مكة", to: "فيبايعونه كرها", en: "They march to him from Syria until they bring him out of the heart of Mecca, from a house by al-Safa, and pledge allegiance to him against his will." },
    art: "The Kaaba at night surrounded by a crowd of pilgrims in white, a ring of 313 men in a circle, a figure shown only as a beam of soft green light with no face, calligraphy in the sky",
    anim: [
      { t: "sfx", name: "boom", delay: 0.8 },
      { t: "march", unit: "horseman", side: "mahdi", path: ["damascus", "tabuk", "medina", "mecca"], n: 5, label: { ar: "٣١٣ من الشام", en: "313 men from Syria" } },
      { t: "building", sprite: "kaaba", at: "mecca", label: { ar: "الكعبة", en: "The Ka'ba" } },
      { t: "glow", at: "mecca", side: "mahdi", delay: 5, label: { ar: "المهدي: البيعة كرهًا", en: "The Mahdi: an unwilling pledge" } },
    ] },

  { id: "mahdi-march", act: "future", figures: ["mahdi", "sufyani", "kalb"], chapters: [34],
    title: { ar: "إلى بيت المقدس، ونهاية السفياني", en: "To Jerusalem, and the end of the Sufyani" },
    narr: {
      ar: "تنزل الرايات السود الكوفة، فتبعث ببيعتها إلى المهدي. ويسير المهدي من مكة إلى بيت المقدس في اثني عشر ألفًا، وتُنقل إليه الخزائن. ويُؤتى بالسفياني أسيرًا فتكون نهايته، وفي الروايات أن ذلك على بلاطة إيلياء، أو على باب جيرون بدمشق. ثم يغزو المهدي كلبًا، فالخائب من خاب يوم نهب كلب.",
      en: "The black banners come down to Kufa and send their pledge of allegiance to the Mahdi. The Mahdi marches from Mecca to Jerusalem with twelve thousand men, and the treasuries are brought to him. The Sufyani is brought captive and killed; the reports say on the paving stones of Iliya' (Jerusalem), or at the gate of Jayrun in Damascus. Then the Mahdi raids Kalb: 'the loser is whoever loses on the day of the plunder of Kalb'.",
    },
    when: { ar: "بعد البيعة", en: "After the pledge" },
    today: { ar: "القدس · دمشق", en: "Jerusalem · Damascus" },
    quote: { from: "فيأخذ السفياني فيقتله", to: "على باب جيرون", en: "He seizes the Sufyani and kills him at the gate of Jayrun." },
    art: "A green-bannered army approaching Jerusalem with the Dome of the Rock on the skyline at sunrise, olive trees on the hills",
    anim: [
      { t: "area", region: "sham", side: "sufyani", fadeOut: 6 },
      { t: "march", unit: "horseman", side: "mahdi", path: ["mecca", "medina", "tabuk", "jerusalem"], n: 7, label: { ar: "جيش المهدي", en: "The Mahdi's army" } },
      { t: "march", unit: "horseman", side: "hashimi", path: ["kufa", "anbar", "jerusalem"], n: 4, delay: 2, label: { ar: "الرايات السود تبايع", en: "The black banners pledge" } },
      { t: "building", sprite: "dome", at: "jerusalem", label: { ar: "بيت المقدس", en: "Jerusalem" } },
      { t: "trees", sprite: "olive", at: "jerusalem", n: 4 },
      { t: "battle", at: "damascus", win: "mahdi", vs: "sufyani", delay: 6, label: { ar: "نهاية السفياني", en: "End of the Sufyani" } },
      { t: "area", region: "sham", side: "mahdi", delay: 7 },
    ] },

  { id: "justice", act: "future", figures: ["mahdi"], chapters: [35, 36, 37, 38, 39],
    title: { ar: "زمن العدل", en: "The time of justice" },
    narr: {
      ar: "يحثو المهدي المال حثوًا لا يعدّه عدًّا، ويملأ الأرض عدلًا كما مُلئت جورًا وظلمًا، ويعيش الناس في رخاء. أما مدة ملكه فالروايات مختلفة: سبع سنين، أو ثمان، أو تسع، وفي غيرها أكثر من ذلك.",
      en: "The Mahdi pours out wealth by the handful without counting it, and fills the earth with justice as it was filled with tyranny and oppression. People live in plenty. As for how long he rules, the reports differ: seven, eight or nine years, and in others longer.",
    },
    when: { ar: "مدة ملكه: ٧–٩ سنين في أكثر الروايات", en: "Reign: 7–9 years in most reports" },
    today: { ar: "مركز ملكه: بيت المقدس", en: "Seat of his rule: Jerusalem" },
    quote: { from: "يحثي المال حثيا", to: "كما ملئت جورا وظلما", en: "He scatters wealth by the handful, not counting it, and fills the earth with justice as it was filled with tyranny and oppression." },
    art: "Peaceful prosperous city with green fields, overflowing granaries, people sharing bread, children playing, golden light, Levantine landscape",
    anim: [
      { t: "area", region: "caliphate", side: "mahdi", label: { ar: "الأرض تمتلئ عدلًا", en: "The earth fills with justice" } },
      { t: "trees", sprite: "olive", at: "jerusalem", n: 6 },
      { t: "trees", sprite: "palm", at: "mecca", n: 4 },
      { t: "building", sprite: "granary", at: "damascus", label: { ar: "رخاء", en: "Plenty" } },
    ] },

  { id: "qahtani", act: "future", figures: ["qahtani", "mahdi"], chapters: [40, 42],
    variant: true,
    title: { ar: "رواية أخرى في الترتيب: القحطاني", en: "Another ordering in the book: the Qahtani" },
    narr: {
      ar: "وللكتاب في ما بعد المهدي روايات مختلفة. ففي بعضها يلي بعده رجل من قحطان، يسير بسيرة أخيه المهدي، ويملك عشرين سنة، ثم يخرج رجل من أهل البيت يفتح مدينة قيصر، وفي زمانه يخرج الدجال وينزل عيسى. أما الروايات التي نتبعها في هذه الحكاية، فالمهدي نفسه تُفتح على يديه القسطنطينية، ويدرك نزول عيسى ابن مريم.",
      en: "The book's reports differ about what follows the Mahdi. In some, a man of Qahtan rules after him, following the way of 'his brother the Mahdi', for twenty years; then a man of the Prophet's family conquers the city of Caesar, and in his time the Dajjal appears and Jesus descends. In the reports this story follows, Constantinople is conquered at the Mahdi's own hands, and he lives to see Jesus son of Mary descend.",
    },
    when: { ar: "ترتيب بديل في بعض الروايات", en: "An alternative order in some reports" },
    today: { ar: "اليمن", en: "Yemen" },
    quote: { from: "بعد المهدي رجل من قحطان", to: "حياته عشرون سنة", en: "After the Mahdi, a man of Qahtan with pierced ears, following the way of the Mahdi; his life is twenty years." },
    art: "A caravan army with golden banners leaving the mountain towns of Yemen heading north, terraced fields, illustrated history book",
    anim: [
      { t: "march", unit: "camel", side: "qahtani", path: ["yemen", "hijaz", "jerusalem"], n: 5, label: { ar: "رجل من قحطان (رواية أخرى)", en: "A man of Qahtan (another report)" } },
    ] },

  { id: "hind", act: "future", figures: ["mahdi"], chapters: [41],
    title: { ar: "غزوة الهند", en: "The campaign to India" },
    narr: {
      ar: "ويبعث ملك في بيت المقدس جيشًا إلى الهند، فيفتحها الله عليهم، ويأخذون كنوزها فيجعلها حليةً لبيت المقدس، ويأتون بملوك الهند مغلولين في السلاسل. ويبقى ذلك الجيش في الهند حتى خروج الدجال.",
      en: "A king in Jerusalem sends an army to India. God grants them victory; they take its treasures, which he makes into adornments for Jerusalem, and they bring its kings in chains. That army stays in India until the Dajjal comes out.",
    },
    when: { ar: "قبل خروج الدجال", en: "Before the Dajjal appears" },
    today: { ar: "شبه القارة الهندية", en: "The Indian subcontinent" },
    quote: { from: "يبعث ملك في بيت المقدس جيشا إلى الهند", to: "إلى خروج الدجال", en: "A king in Jerusalem sends an army to India; it conquers it, takes its treasures for Jerusalem, brings its kings in chains, and stays in India until the Dajjal comes out." },
    art: "An army with elephants and horsemen returning across the Persian plateau leading chained kings, Indian palaces fading behind, illustrated manuscript style",
    anim: [
      { t: "march", unit: "horseman", side: "mahdi", path: ["jerusalem", "iraq", "sistan", "sind", "hind"], n: 5, label: { ar: "جيش إلى الهند", en: "An army to India" } },
      { t: "building", sprite: "treasure", at: "hind", delay: 8, label: { ar: "كنوز الهند", en: "The treasures of India" } },
    ] },

  { id: "truce", act: "future", figures: ["rum", "mahdi"], chapters: [43, 44],
    title: { ar: "الهدنة والغدر", en: "The truce and the betrayal" },
    narr: {
      ar: "تكون هدنة بين المسلمين وبني الأصفر، أي الروم، يغزون فيها معًا عدوًّا مشتركًا. ثم يرفع رجل من الروم الصليب ويقول: غلب الصليب، فتنكسر الهدنة. فيرسل ملك رومية ثمانين راية، تحت كل راية اثنا عشر ألفًا، في البحر، ويقول لهم: إذا رسوتم بسواحل الشام فأحرقوا المراكب.",
      en: "There is a truce between the Muslims and Banu al-Asfar, the Romans, and together they fight a common enemy. Then a Roman raises the cross and says 'the cross has won', and the truce breaks. The ruler of Rome sends eighty banners, twelve thousand men under each, by sea, telling them: when you land on the coasts of Syria, burn the ships.",
    },
    when: { ar: "قبل الملحمة الكبرى", en: "Before the great battle" },
    today: { ar: "روما، إيطاليا · سواحل سوريا ولبنان", en: "Rome, Italy · coasts of Syria and Lebanon" },
    quote: { from: "هدنة تكون بينكم وبين بني الأصفر", to: "إثنا عشر ألفا", en: "A truce between you and Banu al-Asfar; then they march against you under eighty banners, under each banner twelve thousand." },
    art: "A huge fleet of medieval galleys with purple sails and cross banners crossing the Mediterranean toward the Levantine coast, burning ships on the shore",
    anim: [
      { t: "march", unit: "ship", side: "rum", path: ["rome", "sea-crete", "sea-cyprus", "antioch"], n: 8, label: { ar: "ثمانون راية في البحر", en: "Eighty banners by sea" } },
      { t: "fires", at: ["antioch"], delay: 8 },
      { t: "building", sprite: "cross", at: "rum", label: { ar: "«غلب الصليب»", en: "'The cross has won'" } },
    ] },

  { id: "amaq", act: "future", figures: ["rum", "mahdi"], chapters: [43, 44],
    title: { ar: "الملحمة الكبرى بالأعماق", en: "The great battle at al-A'maq" },
    narr: {
      ar: "يغلب الروم على الشام كله إلا دمشق، وينزلون بالأعماق، فيجتمع لهم المسلمون. فيقتتلون أيامًا، حتى يُستشهد من المسلمين الثلث، ويفرّ ثلث، ويبقى الثلث. فأما الشهداء فشهيدهم كعشرة من شهداء بدر، وأما الثلث الباقي فيُفتح لهم.",
      en: "The Romans overrun all of Syria except Damascus and land at al-A'maq, and the Muslims gather against them. They fight for days, until a third of the Muslims are killed, a third flee, and a third remain. Each martyr among the slain is like ten martyrs of Badr, and the remaining third win.",
    },
    when: { ar: "الملحمة الكبرى", en: "The great battle" },
    today: { ar: "الأعماق = سهل العمق، هاتاي، تركيا", en: "al-A'maq = the Amik Plain, Hatay, Türkiye" },
    quote: { from: "حتى يقتل من المسلمين الثلث", to: "ويبقى الثلث", en: "Until a third of the Muslims are killed, a third flee, and a third remain." },
    art: "Epic battle on a wide valley plain between two great armies, green banners and purple Roman banners, cavalry charges, mountains behind, illustrated history panorama",
    anim: [
      { t: "march", unit: "roman", side: "rum", path: ["antioch", "amaq"], n: 8, label: { ar: "الروم بالأعماق", en: "The Romans at al-A'maq" } },
      { t: "march", unit: "horseman", side: "mahdi", path: ["damascus", "homs", "amaq"], n: 8, label: { ar: "المسلمون: دمشق لا تسقط", en: "The Muslims: Damascus holds" } },
      { t: "battle", at: "amaq", win: "mahdi", delay: 6, big: true, label: { ar: "ثلث يُقتل، ثلث يفرّ، ثلث يبقى", en: "A third killed, a third flee, a third remain" } },
    ] },

  { id: "famine", act: "future", figures: ["dajjal"], chapters: [46, 47],
    title: { ar: "ثلاث سنين قبل الدجال", en: "Three years before the Dajjal" },
    narr: {
      ar: "ومع اقتراب خروج الدجال تأتي ثلاث سنين شداد: في الأولى تمسك السماء ثلث قطرها والأرض ثلث نباتها، وفي الثانية ثلثيه، وفي الثالثة تمسك السماء قطرها كله، فلا تنبت الأرض شيئًا، وتهلك الماشية ويعمّ الجوع.",
      en: "As the Dajjal draws near, three hard years come. In the first the sky withholds a third of its rain and the earth a third of its plants; in the second, two thirds; in the third the sky withholds all its rain, nothing grows, the livestock die, and hunger spreads.",
    },
    when: { ar: "ثلاث سنين قبل الدجال", en: "Three years before the Dajjal" },
    today: { ar: "في كل الأرض", en: "Across the world" },
    quote: { from: "ان بين يديه ثلاث سنين", to: "والأرض ثلث نباتها", en: "Before him are three years: a year in which the sky withholds a third of its rain and the earth a third of its plants." },
    art: "Cracked dry earth, withered trees, dead livestock, a dried riverbed under a pale hazy sun, a lone village",
    anim: [
      { t: "drought" },
      { t: "trees", sprite: "deadtree", at: "sham", n: 6 },
      { t: "trees", sprite: "deadtree", at: "iraq", n: 5 },
    ] },

  { id: "constantinople", act: "future", figures: ["rum", "mahdi", "dajjal"], chapters: [43, 44],
    title: { ar: "فتح القسطنطينية بالتكبير", en: "Constantinople falls to 'God is greatest'" },
    narr: {
      ar: "يسير المسلمون إلى القسطنطينية، فيبيتون ليلة الجمعة يحمدون الله ويكبّرون ويهلّلون حتى الصباح. فإذا طلع الفجر كبّروا تكبيرة واحدة، فيسقط ما بين البرجين، فتُفتح المدينة. وبينما يقتسمون الغنائم يأتيهم خبر أن الدجال قد خرج، فيرجعون.",
      en: "The Muslims march on Constantinople and spend the night before Friday praising God and crying 'God is greatest' until morning. At dawn they cry 'God is greatest' once, and the wall between two towers falls, and the city is taken. While they divide the spoils, news comes that the Dajjal has appeared, and they turn back.",
    },
    when: { ar: "بعد الملحمة الكبرى", en: "After the great battle" },
    today: { ar: "القسطنطينية = إسطنبول، تركيا", en: "Constantinople = Istanbul, Türkiye" },
    quote: { from: "كبر المسلمون تكبيرة واحدة", to: "ما بين البرجين", en: "The Muslims cry 'God is greatest' once, and what is between the two towers falls." },
    art: "The great walls and towers of Constantinople at dawn, a section of wall collapsing between two towers, an army with green banners before the walls, the Golden Horn",
    anim: [
      { t: "march", unit: "horseman", side: "mahdi", path: ["amaq", "amorium", "constantinople"], n: 7, label: { ar: "إلى القسطنطينية", en: "To Constantinople" } },
      { t: "building", sprite: "walls", at: "constantinople", label: { ar: "أسوار القسطنطينية", en: "The walls of Constantinople" } },
      { t: "battle", at: "constantinople", win: "mahdi", vs: "rum", delay: 6, label: { ar: "«فيسقط ما بين البرجين»", en: "'The wall between the towers falls'" } },
      { t: "march", unit: "horseman", side: "mahdi", path: ["constantinople", "antioch", "jerusalem"], n: 4, delay: 9, label: { ar: "خبر الدجال: يرجعون", en: "News of the Dajjal: they return" } },
    ] },

  { id: "dajjal", act: "future", figures: ["dajjal"], chapters: [48, 49],
    title: { ar: "خروج الدجال من المشرق", en: "The Dajjal comes out of the East" },
    narr: {
      ar: "يخرج الدجال من المشرق، وفي رواية من جزيرة لأصبهان في البحر، وعامة من يتبعه يهود أصبهان. يدّعي الربوبية، ومعه ما يشبه الجنة والنار، ويُميت رجلًا ثم يحييه. يطوف الأرض كلها إلا مكة والمدينة.",
      en: "The Dajjal comes out of the East; one report says from an island of Isfahan in the sea, and most of his followers are the Jews of Isfahan. He claims to be god, carries with him what looks like a paradise and a fire, and kills a man and brings him back to life. He travels the whole earth except Mecca and Medina.",
    },
    when: { ar: "زمن الدجال", en: "The Dajjal era" },
    today: { ar: "أصبهان: إيران", en: "Isfahan: Iran" },
    quote: { from: "عامة من يتبع الدجال", to: "يهود أصبهان", en: "Most of those who follow the Dajjal are the Jews of Isfahan." },
    art: "An ominous hooded silhouette on horseback seen from behind, leading a dark crowd across a Persian plain, a false green garden on one side and fire on the other, stormy sky",
    anim: [
      { t: "march", unit: "crowd", side: "dajjal", path: ["isfahan", "iraq", "jazira", "sham"], n: 8, label: { ar: "الدجال وأتباعه", en: "The Dajjal and his followers" } },
      { t: "shield", at: "mecca", label: { ar: "لا يدخلها", en: "He cannot enter" } },
      { t: "shield", at: "medina", label: { ar: "لا يدخلها", en: "He cannot enter" } },
      { t: "area", region: "dark", side: "dajjal", delay: 6 },
    ] },

  { id: "forty-days", act: "future", figures: ["dajjal"], chapters: [50, 51],
    title: { ar: "أربعون يومًا، ومعاقل النجاة", en: "Forty days, and the refuges" },
    narr: {
      ar: "فتنة الدجال أربعون يومًا، وفي رواية: يوم كسنة، ويوم كشهر، ويوم كجمعة، وسائر أيامه كأيامنا. ولا يبقى من الأرض شيء إلا وطئه إلا مكة والمدينة، فعلى أنقابهما ملائكة. ومن القرى المحفوظة أيضًا إيلياء ونجران، ومعقل المسلمين يومئذ بيت المقدس.",
      en: "The Dajjal's trial lasts forty days; one report says a day like a year, a day like a month, a day like a week, and the rest like our days. He treads every part of the earth except Mecca and Medina, whose passes are guarded by angels. The protected towns also include Iliya' (Jerusalem) and Najran, and the Muslims' refuge in those days is Jerusalem.",
    },
    when: { ar: "أربعون يومًا", en: "Forty days" },
    today: { ar: "نجران: جنوب السعودية · عقبة أفيق: الجولان", en: "Najran: southern Saudi Arabia · Afiq pass: the Golan" },
    quote: { from: "أيام الدجال أربعون يوما", to: "ويوم كالجمعة", en: "The days of the Dajjal are forty days: a day like a year, a day less than that, a day like a month, a day less than that, a day like a week." },
    art: "Believers gathered on a mountain pass at night, a besieging dark mass in the valley below, a distant fortified holy city glowing",
    anim: [
      { t: "area", region: "dark", side: "dajjal" },
      { t: "shield", at: "mecca", label: { ar: "مكة", en: "Mecca" } },
      { t: "shield", at: "medina", label: { ar: "المدينة", en: "Medina" } },
      { t: "shield", at: "jerusalem", label: { ar: "بيت المقدس", en: "Jerusalem" } },
      { t: "shield", at: "najran", label: { ar: "نجران", en: "Najran" } },
      { t: "march", unit: "footman", side: "mahdi", path: ["damascus", "afiq"], n: 4, delay: 3, label: { ar: "المؤمنون على عقبة أفيق", en: "Believers on the Afiq pass" } },
    ] },

  { id: "isa-descent", act: "future", figures: ["isa", "dajjal", "mahdi"], chapters: [52],
    title: { ar: "النزول عند المنارة البيضاء", en: "The descent at the white minaret" },
    narr: {
      ar: "ويحاصر الدجال المؤمنين في بيت المقدس حتى يشتد بهم الجوع. فينزل عيسى ابن مريم عند المنارة البيضاء شرقيّ دمشق، واضعًا يديه على مناكب ملكين، لا يجد ريح نفَسه كافر إلا مات. ثم يأتي المسلمين في بيت المقدس عند صلاة الفجر، فيتأخر إمامهم المهدي ليتقدّم عيسى، فيقول له عيسى: تقدّم، فلك أقيمت الصلاة. فيصلي بهم المهدي، ثم يكون عيسى إمامًا بعده.",
      en: "The Dajjal besieges the believers in Jerusalem until hunger grips them. Then Jesus son of Mary descends at the white minaret east of Damascus, his hands on the shoulders of two angels; no unbeliever who catches his breath survives. He comes to the Muslims in Jerusalem at the dawn prayer. Their imam, the Mahdi, steps back so that Jesus may lead, but Jesus tells him: go forward, the prayer was called for you. The Mahdi leads them, and after that Jesus is the imam.",
    },
    when: { ar: "في ذروة فتنة الدجال", en: "At the height of the Dajjal's trial" },
    today: { ar: "الباب الشرقي، دمشق القديمة", en: "Bab Sharqi, Old Damascus" },
    quote: { from: "ينزل عيسى ابن مريم عليه السلام عند المنارة", to: "باب دمشق الشرقي", en: "Jesus son of Mary descends by the minaret at the eastern gate of Damascus." },
    art: "A white minaret by the eastern gate of old Damascus at dawn, a column of radiant white light descending from the sky onto it, no human figure visible, doves, awe",
    anim: [
      { t: "area", region: "dark", side: "dajjal", fadeOut: 3 },
      { t: "shield", at: "jerusalem", side: "mahdi", label: { ar: "المؤمنون محاصرون في بيت المقدس", en: "The believers besieged in Jerusalem" } },
      { t: "building", sprite: "minaret", at: "damascus", label: { ar: "المنارة البيضاء", en: "The white minaret" } },
      { t: "glow", at: "damascus", side: "isa", delay: 2, big: true, label: { ar: "نزول عيسى ابن مريم", en: "Jesus descends" } },
      { t: "march", unit: "light", side: "isa", path: ["damascus", "jerusalem"], n: 1, delay: 6, label: { ar: "إلى بيت المقدس", en: "To Jerusalem" } },
    ] },

  { id: "ludd", act: "future", figures: ["isa", "dajjal"], chapters: [52, 50],
    title: { ar: "باب لد", en: "The gate of Ludd" },
    narr: {
      ar: "يهرب الدجال، فيدركه عيسى عند باب لد الشرقي فيُهلكه، فيذوب كما يذوب الملح في الماء. ولا يبقى شيء يختبئ وراءه أحد من أتباعه، حجر أو شجر، إلا نادى المؤمن ودلّه عليه. ويرجع الجيش الذي كان في الهند، فيجد عيسى ابن مريم بالشام.",
      en: "The Dajjal flees. Jesus overtakes him at the eastern gate of Ludd, and he melts away like salt in water. Nothing behind which one of his followers hides, stone or tree, but calls out to the believer and points him out. And the army that was in India returns and finds Jesus son of Mary in Syria.",
    },
    when: { ar: "نهاية فتنة الدجال", en: "End of the Dajjal's trial" },
    today: { ar: "لد: اللد، قرب يافا", en: "Ludd: Lod, near Jaffa" },
    quote: { from: "يقتل عيسى بن مريم عليه السلام الدجال", to: "دون باب لد", en: "Jesus son of Mary kills the Dajjal at the gate of Ludd." },
    art: "An ancient city gate of Ludd at sunrise, a dark shadow dissolving like smoke before a radiance of light, stones and trees in the foreground",
    anim: [
      { t: "march", unit: "crowd", side: "dajjal", path: ["afiq", "jordan", "ludd"], n: 4, label: { ar: "الدجال يهرب", en: "The Dajjal flees" } },
      { t: "march", unit: "light", side: "isa", path: ["jerusalem", "ludd"], n: 1, delay: 3, label: { ar: "عيسى يدركه", en: "Jesus overtakes him" } },
      { t: "dissolve", at: "ludd", side: "dajjal", delay: 7, label: { ar: "باب لد", en: "The gate of Ludd" } },
      { t: "glow", at: "ludd", side: "isa", delay: 6.5, big: true },
      { t: "march", unit: "horseman", side: "mahdi", path: ["hind", "sistan", "iraq", "damascus"], n: 4, delay: 10, label: { ar: "جيش الهند يعود فيجد عيسى", en: "The India army returns and finds Jesus" } },
    ] },

  { id: "yajuj", act: "future", figures: ["yajuj", "isa"], chapters: [54],
    title: { ar: "يأجوج ومأجوج", en: "Gog and Magog" },
    narr: {
      ar: "يوحي الله إلى عيسى: انطلق بمن معك من المؤمنين إلى الطور، فإنه قد خرج عبادٌ لي لا يطيقهم أحد غيري. فيخرج يأجوج ومأجوج من كل حدب، فيمرّ أوائلهم ببحيرة طبرية فيشربونها، ويأتي آخرهم فيقولون: قد كان فيها مرة ماء. ثم يهلكهم الله.",
      en: "God reveals to Jesus: take the believers with you to al-Tur, for I have brought out servants of Mine whom no one but Me can withstand. Gog and Magog pour out from every height. The first of them pass Lake Tiberias and drink it; the last arrive and say: there was once water here. Then God destroys them.",
    },
    when: { ar: "في زمن عيسى", en: "In the time of Jesus" },
    today: { ar: "بحيرة طبرية (بحر الجليل) · طور سيناء، مصر", en: "Lake Tiberias (Sea of Galilee) · Mount Sinai, Egypt" },
    quote: { from: "ويمر أوائلهم ببحيرة طبرية", to: "قد كان فيها مرة ماء", en: "The first of them pass Lake Tiberias and drink it, and the last of them come and plant their spears in it and say: there was once water here." },
    art: "Endless hordes swarming down hills toward a lake that is drying up, a small group of believers climbing a distant mountain, apocalyptic sky",
    anim: [
      { t: "march", unit: "crowd", side: "yajuj", path: ["armenia", "jazira", "tiberias"], n: 10, label: { ar: "يأجوج ومأجوج", en: "Gog and Magog" } },
      { t: "building", sprite: "lake", at: "tiberias", label: { ar: "بحيرة طبرية", en: "Lake Tiberias" } },
      { t: "drain", at: "tiberias", delay: 6, label: { ar: "«قد كان فيها مرة ماء»", en: "'There was once water here'" } },
      { t: "march", unit: "light", side: "isa", path: ["jerusalem", "sinai"], n: 1, delay: 2, label: { ar: "عيسى والمؤمنون إلى الطور", en: "Jesus and the believers to al-Tur" } },
    ] },

  { id: "peace", act: "future", figures: ["isa"], chapters: [53],
    title: { ar: "أربعون سنة من السلام", en: "Forty years of peace" },
    narr: {
      ar: "يلبث عيسى ابن مريم في الأرض أربعين سنة. يكسر الصليب ويقتل الخنزير ويضع الجزية، وتضع الحرب أوزارها، وتعمّ البركة حتى يقول الكتاب: لو قال للبطحاء سيلي عسلًا لسالت عسلًا.",
      en: "Jesus son of Mary stays on earth forty years. He breaks the cross, kills the swine and abolishes the jizya. War lays down its burdens and blessing spreads, until the book says: if he told the valley to flow with honey, it would flow with honey.",
    },
    when: { ar: "أربعون سنة", en: "Forty years" },
    today: { ar: "الشام وما حولها", en: "Syria and around" },
    quote: { from: "يلبث عيسى ابن مريم في الأرض أربعين سنة", to: "لسالت عسلا", en: "Jesus son of Mary stays on earth forty years; if he told the valley to flow with honey, it would flow with honey." },
    art: "A peaceful valley flowing with golden streams, lions and sheep resting together, blooming orchards, children playing, soft heavenly light",
    anim: [
      { t: "area", region: "caliphate", side: "isa", label: { ar: "سلام وبركة", en: "Peace and blessing" } },
      { t: "trees", sprite: "olive", at: "sham", n: 8 },
      { t: "trees", sprite: "palm", at: "hijaz", n: 5 },
    ] },

  { id: "smoke", act: "future", figures: [], chapters: [57],
    title: { ar: "الدخان", en: "The Smoke" },
    narr: {
      ar: "ثم يأتي الدخان، يملأ ما بين السماء والأرض، حتى لا يصلي الناس، ولا يدرون مشرقًا من مغرب. يصيب الكافرَ منه بلاء شديد، ويكون على المؤمن مثل الزكام.",
      en: "Then comes the Smoke. It fills everything between the sky and the earth, until people cannot pray and cannot tell east from west. It afflicts the unbeliever severely, while on the believer it is like a head cold.",
    },
    when: { ar: "بعد عيسى ويأجوج ومأجوج", en: "After Jesus and Gog and Magog" },
    today: { ar: "في كل الأرض", en: "Across the world" },
    quote: { from: "الدخان يملأ ما بين السماء والأرض", to: "مثل الزكمة", en: "The Smoke fills what is between the sky and the earth, until people do not pray and cannot tell east from west... on the believer it is like a cold." },
    art: "A thick grey smoke rolling over a vast landscape of cities and mountains, filling the sky to the horizon, tiny figures shielding their faces, eerie muted light",
    anim: [
      { t: "area", region: "caliphate", side: "neutral", label: { ar: "دخان يملأ ما بين السماء والأرض", en: "Smoke fills sky and earth" } },
      { t: "drought" },
    ] },

  { id: "sunwest", act: "future", figures: [], chapters: [57, 58, 59],
    title: { ar: "طلوع الشمس من مغربها", en: "The sun rises from the west" },
    narr: {
      ar: "ثم تطلع الشمس من مغربها. فإذا رآها الناس آمنوا كلهم، ولكن يومئذ لا ينفع نفسًا إيمانها لم تكن آمنت من قبل. وبهذه العلامة يُغلق باب التوبة.",
      en: "Then the sun rises from the west. When people see it they all believe, but on that day faith will not benefit a soul that did not believe before. With this sign the door of repentance closes.",
    },
    when: { ar: "خاتمة العلامات", en: "The seal of the signs" },
    today: { ar: "في كل الأرض", en: "Across the whole earth" },
    quote: { from: "إذا طلعت الشمس من مغربها آمن الناس كلهم", to: "لا ينفع نفسا إيمانها", en: "When the sun rises from its setting place, all people will believe; on that day its faith will not benefit a soul." },
    art: "The sun rising over a western sea horizon at what should be dusk, people on a shore turning in astonishment, eerie inverted light",
    anim: [
      { t: "sunwest" },
    ] },

  { id: "dabba", act: "future", figures: ["dabba"], chapters: [60],
    title: { ar: "الدابة", en: "The Beast" },
    narr: {
      ar: "للدابة ثلاث خرجات: في أقصى اليمن، ثم قريبًا من مكة، ثم بينما الناس في المسجد الحرام، تخرج من ناحيته بين الركن الأسود وباب بني مخزوم، تنفض عن رأسها التراب، فتجلو وجوه المؤمنين حتى تكون كالكواكب الدرية.",
      en: "The Beast emerges three times: in farthest Yemen, then near Mecca, then, while people are in the Sacred Mosque, it comes out between the Black Stone and the gate of Banu Makhzum, shaking the dust from its head, and makes the faces of the believers shine like brilliant stars.",
    },
    when: { ar: "بعد طلوع الشمس من مغربها", en: "After the sun rises from the west" },
    today: { ar: "المسجد الحرام، مكة", en: "The Sacred Mosque, Mecca" },
    quote: { from: "خرجت عليهم تنفض عن رأسها التراب", to: "كأنها الكواكب الدرية", en: "It comes out upon them shaking the dust from its head, and makes their faces shine until they are like brilliant stars." },
    art: "A colossal mysterious creature emerging from the earth in a cloud of dust beside the Kaaba courtyard at night, people's faces glowing like stars, awe and fear",
    anim: [
      { t: "building", sprite: "kaaba", at: "mecca", label: { ar: "المسجد الحرام", en: "The Sacred Mosque" } },
      { t: "beast", path: ["yemen", "mecca"], label: { ar: "خرجات الدابة الثلاث", en: "The Beast's three emergences" } },
    ] },

  { id: "wind", act: "future", figures: ["isa"], chapters: [53, 57],
    title: { ar: "الريح الطيبة", en: "The gentle wind" },
    narr: {
      ar: "ثم يبعث الله ريحًا طيبة، فتقبض روح عيسى ابن مريم وأرواح المؤمنين، فلا يبقى على الأرض إلا شرار الناس.",
      en: "Then God sends a gentle wind that takes the soul of Jesus son of Mary and the souls of the believers, until only the worst of people are left on earth.",
    },
    when: { ar: "بعد زمن عيسى", en: "After the time of Jesus" },
    today: { ar: "في كل الأرض", en: "Across the world" },
    quote: { from: "تجيء ريح طيبة", to: "روح عيسى والمؤمنين", en: "A gentle wind comes and takes the soul of Jesus and of the believers." },
    art: "A soft luminous wind sweeping across a quiet landscape at dawn, glowing particles of light rising from the land into the sky, reverent, no faces, no figures",
    anim: [
      { t: "area", region: "caliphate", side: "isa", fadeOut: 6 },
      { t: "glow", at: "jerusalem", side: "isa", big: true, label: { ar: "ريح طيبة تقبض أرواح المؤمنين", en: "A gentle wind takes the believers" } },
    ] },

  { id: "habasha", act: "future", figures: ["habasha"], chapters: [61],
    title: { ar: "ذو السويقتين", en: "Dhu al-Suwayqatayn" },
    narr: {
      ar: "ويخرج من الحبشة رجل يُقال له ذو السويقتين، فيخرّب الكعبة حجرًا حجرًا. يقول الحديث: يخرّب الكعبة ذو السويقتين من الحبشة.",
      en: "A man from Abyssinia called Dhu al-Suwayqatayn, 'the one with two thin legs', comes out and destroys the Ka'ba stone by stone. The hadith says: the Ka'ba will be destroyed by Dhu al-Suwayqatayn of Abyssinia.",
    },
    when: { ar: "قرب النهاية", en: "Near the end" },
    today: { ar: "الحبشة: إثيوبيا وإريتريا", en: "Abyssinia: Ethiopia and Eritrea" },
    quote: { from: "يخرب الكعبة ذو السويقتين من الحبشة", en: "The Ka'ba will be destroyed by Dhu al-Suwayqatayn of Abyssinia." },
    art: "Ships crossing the Red Sea from the Abyssinian highlands toward the Hijaz coast at dusk, dark ominous mood, distant Mecca valley",
    anim: [
      { t: "march", unit: "ship", side: "habasha", path: ["habasha", "sea-red", "jeddah"], n: 4, label: { ar: "من الحبشة", en: "From Abyssinia" } },
      { t: "march", unit: "footman", side: "habasha", path: ["jeddah", "mecca"], n: 4, delay: 5 },
      { t: "building", sprite: "kaaba", at: "mecca" },
      { t: "battle", at: "mecca", symbolic: true, delay: 8, label: { ar: "تخريب الكعبة", en: "The Ka'ba destroyed" } },
    ] },

  { id: "fire", act: "future", figures: [], chapters: [56],
    title: { ar: "النار من عدن", en: "The fire from Aden" },
    narr: {
      ar: "تخرج نار من عدن، من قعرها، تسوق الناس والدواب والوحوش والسباع. إذا قامت قاموا، وإذا تحركت ساروا، حتى تبلغ بُصرى والشام، فيُحشر الناس هناك.",
      en: "A fire comes out of Aden, from its depths, driving people, animals, wild beasts and predators before it. When it stops they stop; when it moves they move, until it reaches Busra and Syria, where people are gathered.",
    },
    when: { ar: "قبل الساعة", en: "Before the Hour" },
    today: { ar: "عدن، اليمن ← بصرى، جنوب سوريا", en: "Aden, Yemen → Bosra, southern Syria" },
    quote: { from: "نار تخرج من عدن تسوق الناس", to: "وإذا تحركت سار", en: "A fire will come out of Aden driving the people and the animals... when it stops they stop, and when it moves they move." },
    art: "A wall of fire sweeping north across the Arabian desert, crowds of people and animals moving ahead of it, night sky glowing orange",
    anim: [
      { t: "firefront", path: ["aden", "yemen", "hijaz", "busra"], label: { ar: "النار تسوق الناس", en: "The fire drives the people" } },
      { t: "march", unit: "crowd", side: "neutral", path: ["yemen", "hijaz", "busra", "sham"], n: 8, label: { ar: "الناس يُحشرون إلى الشام", en: "People driven to Syria" } },
    ] },

  { id: "trumpet", act: "future", figures: [], chapters: [57],
    title: { ar: "النفخ في الصور", en: "The blowing of the Trumpet" },
    narr: {
      ar: "ثم تقوم الساعة على شرار الناس، ويُنفخ في الصور، فلا يبقى خلق في السماوات والأرض إلا مات، إلا من شاء الله. ثم يكون بين النفختين ما شاء الله. وبهذا ينتهي الكتاب.",
      en: "Then the Hour comes upon the worst of people, and the Trumpet is blown. No creature in the heavens or on earth remains alive, except whom God wills. Between the two blasts is what God wills. And here the book ends.",
    },
    when: { ar: "النهاية", en: "The end" },
    today: { ar: "—", en: "—" },
    quote: { from: "ثم ينفخ في الصور", to: "إلا من شاء ربك", en: "Then the Trumpet is blown, and no creature of God in the heavens and the earth remains but dies, except whom your Lord wills." },
    art: "A vast silent empty earth under a cosmic sky, a single beam of light, abstract and reverent, no figures",
    anim: [
      { t: "fadeall" },
    ] },
];
