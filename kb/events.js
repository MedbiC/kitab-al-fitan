// Curated storyline of Kitab al-Fitan, in the order the book presents it.
//
// time.kind:
//   "historical" – the book refers to something that actually happened; ah/ce are the real dates.
//   "dated"      – a narration in the book gives an explicit Hijri year for a prophesied event.
//   "sequence"   – no date in the book; only its place in the sequence of events.
// places:   where the event happens (ids from places.js). The first one is the focus point.
// route:    ordered place ids for a movement (army, march, migration) drawn as a path.
// duration: a length of time the narrations themselves give.
// query:    regex searched in the narrations of `chapters` (indices into chapters.js);
//           every match becomes a reference. `refs` adds specific narration numbers by hand.
const phases = [
  { id: 1, en: "Foretelling and conduct in the trials", ar: "الإخبار بالفتن والسلوك فيها", color: "#6b7280" },
  { id: 2, en: "Caliphs and dynasties", ar: "الخلفاء والدول", color: "#2563eb" },
  { id: 3, en: "Trials of Syria and the Maghrib", ar: "فتن الشام والمغرب", color: "#0891b2" },
  { id: 4, en: "The Sufyani", ar: "السفياني", color: "#b91c1c" },
  { id: 5, en: "The Mahdi", ar: "المهدي", color: "#15803d" },
  { id: 6, en: "The great wars with Rome", ar: "الملاحم مع الروم", color: "#9333ea" },
  { id: 7, en: "The Dajjal", ar: "الدجال", color: "#111827" },
  { id: 8, en: "Jesus son of Mary", ar: "نزول عيسى ابن مريم", color: "#0ea5e9" },
  { id: 9, en: "Gog and Magog", ar: "يأجوج ومأجوج", color: "#a16207" },
  { id: 10, en: "The final signs of the Hour", ar: "أشراط الساعة الكبرى", color: "#ea580c" },
  { id: 11, en: "Dated timelines", ar: "التوقيت بالسنين", color: "#db2777" },
];

const H = (ah, ce, label) => ({ kind: "historical", ah, ce, label });
const D = (ah, label) => ({ kind: "dated", ah, label });
const S = (label) => ({ kind: "sequence", label });

const events = [
  // ---------------- Phase 1 ----------------
  { id: "sermon", phase: 1, en: "The Prophet's sermon on everything to come", ar: "خطبة النبي بما هو كائن إلى يوم القيامة",
    summary: "After the afternoon prayer the Prophet is said to have preached until sunset and left out nothing that would happen until the Day of Judgment. Hudhayfa ibn al-Yaman is presented as the Companion who knew the trials best.",
    places: ["medina"], time: H([1, 10], [622, 632], "Prophet's lifetime in Medina (1–10 AH / 622–632 CE)"),
    chapters: [0], query: "فلم يدع شيئا|أعلم الناس بكل فتنة|حذيفة" , refs: [1, 2, 3] },
  { id: "conduct", phase: 1, en: "How to live through the trials", ar: "السلوك في الفتن",
    summary: "Minds and judgment are lost in the trials; wishing for death becomes understandable; little wealth and few children are better; and many reports advise withdrawing and staying at home rather than fighting.",
    places: [], time: S("Throughout the trials"), chapters: [1, 2, 3, 7], query: "." },

  // ---------------- Phase 2 ----------------
  { id: "uthman", phase: 2, en: "The killing of the caliph Uthman", ar: "مقتل عثمان رضي الله عنه",
    summary: "Uthman is besieged in his house in Medina and killed. The book treats it as the door through which the trials entered the community.",
    places: ["medina"], time: H([35], [656], "35 AH / 656 CE"), chapters: [0, 1, 2, 3, 4, 5, 6, 7, 8], query: "عثمان" },
  { id: "first-fitna", phase: 2, en: "The first civil war: Siffin", ar: "الفتنة الأولى وصفين",
    summary: "The war between Ali and Mu'awiya, fought at Siffin on the Euphrates.",
    places: ["siffin", "kufa", "damascus"], time: H([36, 37], [656, 657], "36–37 AH / 656–657 CE"), query: "صفين|معاوية وعلي|علي ومعاوية" },
  { id: "zubayr", phase: 2, en: "Ibn al-Zubayr, al-Harra and the siege of Mecca", ar: "ابن الزبير والحرة",
    summary: "The revolt of Ibn al-Zubayr, the sack of Medina at al-Harra, and the sieges of Mecca in which the Ka'ba was damaged and rebuilt.",
    places: ["mecca", "medina"], time: H([63, 73], [683, 692], "63–73 AH / 683–692 CE"), query: "ابن الزبير|الحرة" },
  { id: "umayyads", phase: 2, en: "The Umayyad caliphs", ar: "ملك بني أمية",
    summary: "The book names the Umayyad rulers after Umar and counts their kings. Their capital was Damascus.",
    places: ["damascus"], time: H([41, 132], [661, 750], "41–132 AH / 661–750 CE"), chapters: [4, 5, 6], query: "." },
  { id: "umayyad-fall", phase: 2, en: "The fall of the Umayyads", ar: "انقطاع ملك بني أمية",
    summary: "Signs of the end of Umayyad rule. Marwan, the last Umayyad caliph, is defeated and flees.",
    places: ["jazira", "damascus", "egypt"], route: ["jazira", "damascus", "palestine", "egypt"],
    time: H([127, 132], [744, 750], "127–132 AH / 744–750 CE"), chapters: [8], query: "." },
  { id: "abbasid-rise", phase: 2, en: "The black banners of the Abbasids rise in Khurasan", ar: "خروج الرايات السود من خراسان",
    summary: "Black banners come out of Khurasan and nothing turns them back. In the book this is the Abbasid revolution, which marched from Merv to Kufa.",
    places: ["khurasan", "merv", "kufa"], route: ["merv", "khurasan", "rayy", "iraq", "kufa"],
    time: H([129, 132], [747, 750], "129–132 AH / 747–750 CE"), chapters: [9], query: "." },
  { id: "abbasid-end-signs", phase: 2, en: "Signs of the end of Abbasid rule", ar: "علامات انقطاع ملك بني العباس",
    summary: "Disputes among the Abbasids, Turkish incursions through Armenia into the Jazira, and signs in the sky such as a star with a tail and a column of fire. (Historically the Abbasid caliphate in Baghdad fell to the Mongols in 656 AH / 1258 CE.)",
    places: ["baghdad", "armenia", "jazira", "turks"], route: ["turks", "armenia", "jazira"],
    time: S("Prophesied end of the Abbasid era"), chapters: [10, 11, 12], query: "." },

  // ---------------- Phase 3 ----------------
  { id: "sham-fitna", phase: 3, en: "The trial of Syria begins", ar: "بدء فتنة الشام",
    summary: "A trial breaks out in al-Sham that settles in nowhere without spreading. The lowest of people gain the upper hand.",
    places: ["sham", "damascus"], time: S("Before the Sufyani"), chapters: [13, 14], query: "." },
  { id: "refuges", phase: 3, en: "Places of refuge from the trials", ar: "معاقل المسلمين من الفتن",
    summary: "Places named as refuges in the trials and the great wars: Damascus and its Ghouta, Jerusalem, Mecca and Medina, and the coastal cities.",
    places: ["damascus", "jerusalem", "mecca", "medina", "tyre"], time: S("During the trials"), chapters: [15], query: "." },
  { id: "berbers", phase: 3, en: "The Berbers and the people of the Maghrib march east", ar: "خروج البربر وأهل المغرب",
    summary: "Armies from the Maghrib take Egypt and push into Palestine and Syria. Their leader is a lame man of Kinda, and they cause great destruction before they are defeated.",
    places: ["maghrib", "egypt", "palestine"], route: ["maghrib", "egypt", "palestine", "sham"],
    time: S("Before the Sufyani"), chapters: [16, 17, 18], query: "." },

  // ---------------- Phase 4: the Sufyani ----------------
  { id: "sufyani-who", phase: 4, en: "Who the Sufyani is", ar: "صفة السفياني ونسبه",
    summary: "His description, name and descent from Abu Sufyan.",
    places: ["damascus"], time: S("Sufyani era"), chapters: [19], query: "." },
  { id: "sufyani-rise", phase: 4, en: "The Sufyani rises from Wadi al-Yabis", ar: "خروج السفياني من الوادي اليابس",
    summary: "In a dream he is told three times to rise. He finds a few men with a banner at his door and sets out from Wadi al-Yabis. The governor of Damascus flees from him.",
    places: ["yabis", "damascus"], route: ["yabis", "damascus"], time: S("Start of the Sufyani era"), chapters: [20], query: "." },
  { id: "three-banners", phase: 4, en: "The three banners: al-Abqa', al-Asshab and the Sufyani", ar: "الرايات الثلاث",
    summary: "Rival claimants fight over Syria and Egypt (al-Abqa' from Egypt, al-Asshab from the Jazira) and the Sufyani defeats them both.",
    places: ["sham", "egypt", "jazira"], time: S("Sufyani era"), chapters: [21, 22], query: "." },
  { id: "qarqisiya", phase: 4, en: "The great battle at Qarqisiya on the Euphrates", ar: "وقعة قرقيسيا",
    summary: "A massacre on the Euphrates at Qarqisiya, where so many are killed that 'the beasts of the earth are sated with their flesh'. The Euphrates also uncovers a treasure that people fight over.",
    places: ["qarqisiya", "euphrates"], time: S("Sufyani era"), query: "قرقيسيا|قرقيسياء|قرقيساء|قرقيسا|الفرات عن جبل|جبل من ذهب|كنز" },
  { id: "sufyani-east", phase: 4, en: "The Sufyani's wars with the Abbasids and the East", ar: "حروب السفياني مع بني العباس وأهل المشرق",
    summary: "Fighting between the Sufyani, the Abbasids, the Marwanids and the people of the East, from Syria to Iraq, including a battle near al-Raqqa.",
    places: ["raqqa", "sham", "iraq"], route: ["damascus", "homs", "raqqa", "euphrates", "iraq"], time: S("Sufyani era"), chapters: [23, 24], query: "." },
  { id: "sufyani-iraq", phase: 4, en: "The Sufyani's army takes Baghdad and Kufa", ar: "دخول جيش السفياني العراق والكوفة",
    summary: "His army reaches Iraq, ruins Baghdad (al-Zawra') and plunders Kufa for three days.",
    places: ["baghdad", "kufa"], route: ["damascus", "qarqisiya", "baghdad", "kufa"],
    time: S("Sufyani era"), duration: "Kufa plundered for 3 days", chapters: [25, 26], query: "." },
  { id: "black-banners-mahdi", phase: 4, en: "The black banners come from Khurasan for the Mahdi", ar: "الرايات السود للمهدي",
    summary: "A Hashimite comes out of Khurasan with black banners. They defeat the Sufyani's forces in the East and set out to pledge allegiance to the Mahdi.",
    places: ["khurasan", "kufa"], route: ["khurasan", "kufa"], time: S("Sufyani era"), chapters: [27, 28], query: "." },
  { id: "medina-raid", phase: 4, en: "The Sufyani's army raids Medina", ar: "بعث السفياني إلى المدينة",
    summary: "An army sent to the Hijaz kills many people of Quraysh and the Ansar in Medina. People flee to Mecca.",
    places: ["medina"], route: ["kufa", "medina"], time: S("Just before the Mahdi appears"), chapters: [29], query: "." },
  { id: "khasf-bayda", phase: 4, en: "The army is swallowed by the earth at al-Bayda'", ar: "الخسف بالجيش في البيداء",
    summary: "The army marching from Medina on Mecca to seize the Mahdi is swallowed by the earth at al-Bayda'. Only two men of Kalb survive, named Wabr and Wubayr, with their faces turned to their backs. Another report says a bearer of good news and a warner survive.",
    places: ["bayda"], route: ["medina", "bayda"], time: S("Sign that the Mahdi has appeared"), chapters: [30], query: ".", refs: [1009] },

  // ---------------- Phase 5: the Mahdi ----------------
  { id: "mahdi-signs", phase: 5, en: "Signs at the Mahdi's appearance", ar: "علامات خروج المهدي",
    summary: "A cry or voice from the sky in Ramadan, an eclipse, a star, and fighting in Mecca. The book also mentions the killing of 'the Pure Soul'.",
    places: ["mecca"], time: S("Year of the Mahdi"), chapters: [31, 32], query: ".", },
  { id: "mahdi-bayah", phase: 5, en: "The pledge to the Mahdi at Mecca", ar: "بيعة المهدي بين الركن والمقام",
    summary: "People gather at Mecca. The Mahdi is found and is given the pledge of allegiance between the Rukn and the Maqam, reluctantly, by a group said to number as many as the men of Badr (313).",
    places: ["mecca"], time: S("Year of the Mahdi"), chapters: [33], query: "." },
  { id: "mahdi-march", phase: 5, en: "The Mahdi marches to Jerusalem; the Sufyani is killed", ar: "مسير المهدي إلى بيت المقدس وقتل السفياني",
    summary: "After the pledge the Mahdi goes to Jerusalem and the treasures are brought to him. Syria submits and the Sufyani is captured and slaughtered. The reports place it on the paving stones of Iliya' (Jerusalem), below the Mount of Olives, or at the gate of Jayrun in Damascus.",
    places: ["jerusalem", "olives", "damascus"], route: ["mecca", "jerusalem"],
    time: S("After the pledge"), chapters: [34], query: "." },
  { id: "mahdi-rule", phase: 5, en: "The Mahdi's rule: justice and abundance", ar: "سيرة المهدي وعدله",
    summary: "He fills the earth with justice as it was filled with oppression. Wealth is poured out without counting and the land is fertile.",
    places: ["jerusalem"], time: S("Mahdi's reign"), chapters: [35, 36, 37, 38], query: "." },
  { id: "mahdi-length", phase: 5, en: "How long the Mahdi rules", ar: "مدة ملك المهدي",
    summary: "Reports attributed to the Prophet give 7, 8 or 9 years. Others give 7 years and 2 months, 14, 24, 30, 39 or 40 years.",
    places: ["jerusalem"], time: S("Mahdi's reign"), duration: "7–9 years (other reports up to 40)", chapters: [39], query: "." },
  { id: "after-mahdi", phase: 5, en: "After the Mahdi: his successors and the Qahtani", ar: "ما بعد المهدي والقحطاني",
    summary: "Rulers from the Mahdi's family follow him, then the Qahtani from Yemen. Quda'a and the Yemenis fight each other in Homs.",
    places: ["homs", "yemen"], route: ["yemen", "homs"], time: S("After the Mahdi"), chapters: [40, 42], query: "." },

  // ---------------- Phase 6: the great wars ----------------
  { id: "hind", phase: 6, en: "The campaign to India (Ghazwat al-Hind)", ar: "غزوة الهند",
    summary: "An army from Jerusalem or Syria raids India and brings its kings back in chains. On returning they find Jesus son of Mary in Syria.",
    places: ["hind"], route: ["jerusalem", "hind"], time: S("Near the time of Jesus"), chapters: [41], query: "." },
  { id: "truce", phase: 6, en: "The truce with the Romans and its betrayal", ar: "الهدنة مع الروم وغدرهم",
    summary: "Muslims and Romans make a truce and fight a common enemy together. A Roman raises the cross and says 'the cross has won', fighting breaks out, and the Romans gather under eighty banners of twelve thousand men each.",
    places: ["rum", "amaq"], time: S("Before the great battle"), chapters: [43, 44], query: "هدنة|الهدنة|صلح|غاية|الصليب" },
  { id: "amaq", phase: 6, en: "The great battle at al-A'maq", ar: "الملحمة الكبرى بالأعماق",
    summary: "The Romans land at al-A'maq and the Muslims come out from Damascus to meet them. A third flee, a third are killed and become the best martyrs, and a third win.",
    places: ["amaq", "antioch"], route: ["damascus", "amaq"], time: S("The great battle"), query: "الأعماق|الاعماق|أعماق" },
  { id: "constantinople", phase: 6, en: "The conquest of Constantinople", ar: "فتح القسطنطينية",
    summary: "The city falls to cries of 'There is no god but God' and 'God is greatest', and a wall collapses. While the spoils are being divided, word comes that the Dajjal has appeared, and it turns out to be false.",
    places: ["constantinople"], route: ["amaq", "constantinople"], time: S("After the great battle"), query: "القسطنطينية|قسطنطينية|القسطنطينة|قسطنطينة|القسطنطنية" },
  { id: "rome", phase: 6, en: "The conquest of Rome (Rumiya)", ar: "فتح رومية",
    summary: "Rumiya is conquered. The gate of Zion is taken out of it, along with a chest holding Eve's earring, Adam's garment and Aaron's robe. Other reports say the Ark of the Covenant (tabut al-sakina) is brought out from a cave at Antioch or from Lake Tiberias and carried to Jerusalem.",
    places: ["rome"], route: ["constantinople", "rome"], time: S("After Constantinople"), query: "رومية" },
  { id: "egypt-coast", phase: 6, en: "The Romans land in Egypt and on the Syrian coast", ar: "نزول الروم بالإسكندرية والسواحل",
    summary: "Romans land at Alexandria and on the coasts of Egypt and Syria, at Acre, Tyre and Caesarea.",
    places: ["alexandria", "acre"], time: S("During the great wars"), chapters: [45], query: ".", },

  // ---------------- Phase 7: the Dajjal ----------------
  { id: "dajjal-signs", phase: 7, en: "Signs before the Dajjal", ar: "العلامات قبل خروج الدجال",
    summary: "Three years of drought and hunger, the conquest of Constantinople, and the ruin of cities.",
    places: [], time: S("Before the Dajjal"), duration: "3 hard years", chapters: [46, 47], query: "." },
  { id: "dajjal-origin", phase: 7, en: "The Dajjal comes out of the East", ar: "مخرج الدجال من المشرق",
    summary: "He comes out of the East, from Khurasan or from an island of Isfahan in the sea. Most of his followers are said to be the Jews of Isfahan.",
    places: ["isfahan", "khurasan", "mashriq"], route: ["khurasan", "isfahan", "iraq"], time: S("Dajjal era"), chapters: [48], query: "." },
  { id: "dajjal-reign", phase: 7, en: "The Dajjal's reign and false miracles", ar: "خروج الدجال وفتنته",
    summary: "He claims to be god and carries with him a 'paradise' and a 'fire' and rivers of water. He kills a man and brings him back to life. He travels the whole earth except Mecca and Medina.",
    places: ["iraq", "sham", "medina"], route: ["isfahan", "iraq", "sham", "afiq"], time: S("Dajjal era"), chapters: [49], query: "." },
  { id: "dajjal-length", phase: 7, en: "How long the Dajjal remains", ar: "قدر بقاء الدجال",
    summary: "Forty days: one day like a year, one like a month, one like a week, and the rest like ordinary days. Other reports give forty years.",
    places: [], time: S("Dajjal era"), duration: "40 days", chapters: [50], query: "." },
  { id: "dajjal-refuge", phase: 7, en: "Refuge from the Dajjal", ar: "المعقل من الدجال",
    summary: "He cannot enter Mecca, Medina, Jerusalem or Mount Sinai. Believers take refuge in Jerusalem and Damascus and on the Afiq pass.",
    places: ["mecca", "medina", "jerusalem", "sinai"], time: S("Dajjal era"), chapters: [51], query: "." },

  // ---------------- Phase 8: Jesus ----------------
  { id: "isa-descent", phase: 8, en: "Jesus descends at the white minaret east of Damascus", ar: "نزول عيسى عند المنارة البيضاء شرقي دمشق",
    summary: "Jesus son of Mary descends with his hands on the shoulders of two angels. Any unbeliever who catches his breath dies. He prays behind the Muslims' leader.",
    places: ["damascus"], time: S("At the height of the Dajjal's power"), chapters: [52], query: "المنارة|دمشق|نزل عيسى|ينزل عيسى" },
  { id: "isa-kills-dajjal", phase: 8, en: "Jesus kills the Dajjal at the gate of Ludd", ar: "قتل الدجال بباب لد",
    summary: "The Dajjal flees and Jesus catches him at the eastern gate of Ludd and kills him. The Dajjal melts like wax, and every stone and tree points out his followers.",
    places: ["ludd"], route: ["afiq", "ludd"], time: S("End of the Dajjal era"), query: "باب لد|بلد الشرقي" },
  { id: "isa-rule", phase: 8, en: "Jesus' rule on earth", ar: "سيرة عيسى ومدة بقائه",
    summary: "He breaks the cross, kills the swine and abolishes the jizya. War lays down its burdens, there is peace and plenty, and he remains on earth about forty years.",
    places: ["jerusalem"], time: S("After the Dajjal"), duration: "About 40 years", chapters: [52, 53], query: "الصليب|الخنزير|الجزية|أربعين سنة|يمكث" },

  // ---------------- Phase 9: Gog and Magog ----------------
  { id: "yajuj", phase: 9, en: "Gog and Magog break out", ar: "خروج يأجوج ومأجوج",
    summary: "They pour out from every height. The first of them drink Lake Tiberias dry, and the last find no water until they gather in the valley of Jericho. God tells Jesus to take the believers to al-Tur, and Jesus also takes refuge at the Rock in Jerusalem.",
    places: ["tiberias", "sinai", "jericho", "jerusalem"], route: ["tiberias", "jericho", "jerusalem"], time: S("During Jesus' time"), chapters: [54], query: "." },

  // ---------------- Phase 10: final signs ----------------
  { id: "khasf-quakes", phase: 10, en: "Earth-swallowings, earthquakes and transformation", ar: "الخسف والزلازل والمسخ",
    summary: "Earth-swallowings, earthquakes and tremors, and people transformed (maskh) as punishment.",
    places: ["mashriq", "maghrib", "arabia"], time: S("Before the Hour"), chapters: [55], query: "." },
  { id: "fire", phase: 10, en: "The fire that drives people to Syria", ar: "النار التي تحشر الناس إلى الشام",
    summary: "A fire comes out of Aden (Aden Abyan) and drives people and animals before it, stopping when they stop and moving when they move, as far as Busra and al-Sham, where they are gathered.",
    places: ["aden", "sham"], route: ["aden", "busra", "sham"], time: S("Before the Hour"), chapters: [56], query: "." },
  { id: "sun-west", phase: 10, en: "The sun rises from the west", ar: "طلوع الشمس من مغربها",
    summary: "The sun rises from the west, and after that faith or repentance no longer benefits anyone who had not believed before.",
    places: [], time: S("Seal of the signs"), chapters: [57, 58, 59], query: "." },
  { id: "dabba", phase: 10, en: "The Beast comes out at Mecca", ar: "خروج الدابة",
    summary: "The Beast appears three times, the last time in the Sacred Mosque between the Black Stone and the gate of Banu Makhzum, and marks the faces of believers and unbelievers.",
    places: ["mecca"], time: S("After the sun rises from the west"), chapters: [60], query: "." },
  { id: "habasha", phase: 10, en: "The Abyssinians destroy the Ka'ba", ar: "خروج الحبشة وهدم الكعبة",
    summary: "Dhu al-Suwayqatayn of Abyssinia destroys the Ka'ba and takes away its treasure.",
    places: ["mecca", "habasha"], route: ["habasha", "mecca"], time: S("Near the end"), chapters: [61], query: "." },
  { id: "turks", phase: 10, en: "The Turks", ar: "الترك",
    summary: "The Turks, with 'faces like hammered shields', reach the Euphrates and the Jazira.",
    places: ["turks", "jazira", "euphrates"], route: ["turks", "jazira", "euphrates"], time: S("Near the end"), chapters: [62], query: "." },
  { id: "hour", phase: 10, en: "Signs of the Hour and the Trumpet", ar: "علامات الساعة والنفخ في الصور",
    summary: "The last signs, the blowing of the Trumpet, and the resurrection.",
    places: ["jerusalem"], time: S("The end"), query: "النفخة|ينفخ في الصور|نفخ في الصور" },

  // ---------------- Phase 11: dated timelines ----------------
  { id: "date-125", phase: 11, en: "'The mill of the Arabs turns' after 125 years", ar: "تدور رحى العرب بعد خمس وعشرين ومئة",
    summary: "Ka'b: 125 years after the Prophet's death the trials of the Arabs begin.",
    places: [], time: D([125, 136], "125 AH (or 125 years after the Prophet's death)"), chapters: [63], query: "خمس وعشرين" },
  { id: "date-150-200", phase: 11, en: "Dated trials, 150–200 AH", ar: "حوادث مؤقتة بين 150 و200",
    summary: "Specific years are given for trials, the best of people, and signs, for example 150, 154, 160, 166, 168, 179, 190 and 200 AH.",
    places: [], time: D([150, 154, 160, 166, 168, 170, 179, 190, 200], "150–200 AH / 767–816 CE"), chapters: [63], query: "ومئة|ومائة|مئتين|مائتين" },
  { id: "date-centuries", phase: 11, en: "A decade-by-decade countdown, 210–300 AH", ar: "التوقيت من 210 إلى 300",
    summary: "In 210 AH: stones from the sky, earth-swallowing and transformation; in 220, death among the scholars; in 230, hail like eggs; in 240, the Nile and Euphrates dry up; in 260, the sun is held back for half an hour; in 290, time shrinks; in 300, the sun rises from the west. None of these dates came true.",
    places: ["nile", "euphrates"], time: D([210, 220, 230, 240, 250, 260, 270, 280, 290, 300], "210–300 AH / 825–913 CE"), refs: [1978], chapters: [63], query: "والمئتين|والمائتين" },
];

module.exports = { phases, events };
