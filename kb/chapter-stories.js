// Narrated "chapter stories" for Kitab al-Fitan: one short story per chapter heading (chapters.js),
// in chapter order. Each entry:
//   ch       chapter index (0..63)
//   ar / en  the narration script (Arabic is the voiceover; English is a faithful rendering)
//   refs     narration ids (kb.json narrations[].id) the story draws its facts from
//   figures  cast ids (figures.js) that appear in the chapter
//   places   place ids (places.js) the chapter's narrations mention most (max 5)
// Written from the matn of each chapter's narrations; where reports disagree the story says so.
module.exports = [
  {
    "ch": 0,
    "ar": "يفتتح الكتاب بأخبار تقول إن النبي صلى الله عليه وسلم حدث أصحابه بما هو كائن إلى يوم القيامة، وأخبرهم أن فتنا ستأتي كقطع الليل المظلم، يصبح فيها الرجل مؤمنا ويمسي كافرا. ويروي حذيفة أن بين الناس وبين الفتن بابا مغلقا هو عمر، وأنه سيكسر فلا يغلق أبدا. وتختلف الروايات في عدد الفتن: ففي أكثرها أربع، رابعتها صماء عمياء تطيف بالشام وتسلم الناس إلى الدجال، وفي رواية خمس، وفي أخرى سبع آخرها فتنة السفياني من بطن الشام. ويعد حديث عوف بن مالك ستا قبل الساعة، منها فتح بيت المقدس، ثم هدنة مع الروم يسيرون بعدها إلى المسلمين في ثمانين راية.",
    "en": "The book opens with reports that the Prophet told his Companions of everything that would happen until the Day of Resurrection, warning that trials would come like patches of a dark night, in which a man wakes a believer and goes to sleep a disbeliever. Hudhayfa relates that between the people and the trials stood a closed door, which was Umar, and that it would be broken and never shut again. The reports differ on how many trials there will be: most say four, the fourth deaf and blind, sweeping around al-Sham and handing people over to Dajjal; one says five, and another seven, the last being the trial of the Sufyani from the heart of al-Sham. The report of Awf ibn Malik counts six signs before the Hour, among them the conquest of Jerusalem and then a truce with the Byzantines, who afterwards march on the Muslims under eighty banners.",
    "refs": [
      "12",
      "60",
      "89",
      "84",
      "87",
      "104"
    ],
    "figures": [
      "prophet",
      "rum",
      "dajjal",
      "sufyani"
    ],
    "places": [
      "sham",
      "jerusalem",
      "damascus"
    ]
  },
  {
    "ch": 1,
    "ar": "يتناول هذا الفصل ما تفعله الفتن بعقول الناس. ففي رواية عن النبي صلى الله عليه وسلم تكون فتنة تعرج فيها عقول الرجال حتى لا يكاد يرى رجل عاقل، وفي أخرى تنزع عقول أكثر أهل ذلك الزمان ويبقى أناس يحسب أحدهم أنه على شيء وليس على شيء. ويصف حذيفة الفتن تعرض على القلوب، فأي قلب أنكرها نكتت فيه نكتة بيضاء، وأي قلب قبلها نكتت فيه نكتة سوداء، حتى يصير قلبا منكوسا لا يعرف معروفا ولا ينكر منكرا. وفي الفتنة الرابعة تموت القلوب كما تموت الأبدان، ويقول كعب إن حلم الحلماء ينتقص سنة ستين ومائة.",
    "en": "This chapter deals with what the trials do to people's minds. In one report from the Prophet, a trial comes in which men's minds go astray until a sensible man can hardly be found; in another, the minds of most people of that age are taken away, leaving folk who each think they stand on something when they stand on nothing. Hudhayfa describes the trials being laid before the hearts: a heart that rejects them is marked with a white spot, and a heart that drinks them in is marked with a black one, until it turns upside down, knowing no good and rejecting no evil. In the fourth trial hearts die as bodies die, and Ka'b says that in the year 160 the forbearance of the wise will diminish.",
    "refs": [
      "107",
      "115",
      "109",
      "110",
      "128",
      "131"
    ],
    "figures": [
      "prophet"
    ],
    "places": []
  },
  {
    "ch": 2,
    "ar": "يروي الكتاب أن الساعة لا تقوم حتى يمر الرجل بقبر أخيه فيقول: يا ليتني مكانك، لا حبا في لقاء الله بل لشدة ما يرى من البلاء، وأن الموت سيكون أحب إلى العالم من الذهب الأحمر. ويقول ابن مسعود وحذيفة إن للفتنة وقفات وبعثات، فمن استطاع أن يموت في وقفاتها فليفعل. ثم ينتقل الفصل إلى ندم الصحابة على ما جرى بينهم، فيروي أن عليا قال حين اشتد القتال: ليتني مت قبل هذا بعشرين سنة. ويذكر حديث كلاب الحوأب التي نبحت عائشة، وقولها إن مسيرها يوم الجمل كان قدرا، وقول سهل بن حنيف بصفين: اتهموا رأيكم.",
    "en": "The book relates that the Hour will not come until a man passes his brother's grave and says, 'Would that I were in your place,' not out of longing to meet God but because of the severity of the affliction he sees, and that death will become dearer to the learned than red gold. Ibn Mas'ud and Hudhayfa say that a trial has lulls and surges, so whoever can die during its lulls should do so. The chapter then turns to the Companions' regret over what happened among them: Ali is reported to have said, when the fighting grew fierce, 'Would that I had died twenty years before this.' It recounts the report of the dogs of al-Haw'ab barking at Aisha, her saying that her march on the Day of the Camel was destiny, and Sahl ibn Hunayf telling the people at Siffin to doubt their own judgment.",
    "refs": [
      "141",
      "146",
      "161",
      "178",
      "188",
      "196"
    ],
    "figures": [
      "prophet"
    ],
    "places": [
      "siffin"
    ]
  },
  {
    "ch": 3,
    "ar": "يبدأ هذا الفصل بالحث على خفة المال في زمن الفتن، ففي روايات عن النبي صلى الله عليه وسلم أن خير المال يومئذ غنم يتبع بها صاحبها رؤوس الجبال فارا بدينه، وأن خيره سلاح صالح وفرس صالح. ثم ينتقل إلى عدد الخلفاء: ففي رواية يكون بعده اثنا عشر خليفة كلهم من قريش، وفي أخرى عدة نقباء موسى، ويقول حذيفة إنهم اثنا عشر ملكا من بني أمية لا خلفاء. ويضيف ابن عباس أن بعدهم السفاح والمنصور والمهدي الذي يدفعها إلى عيسى ابن مريم. ويختم بأن الأمر بدأ نبوة ورحمة، ثم خلافة ورحمة، ثم ملكا عضوضا، ثم جبرية.",
    "en": "This chapter begins by urging people to keep their wealth light in times of trial: reports from the Prophet say that the best property then is a flock of sheep its owner follows to the mountaintops, fleeing with his faith, and that it is a good weapon and a good horse. It then turns to the number of caliphs: one report says twelve caliphs will follow him, all from Quraysh, another says as many as the chieftains of Moses, while Hudhayfa says they are twelve kings of the Umayyads, not caliphs. Ibn Abbas adds that after them come al-Saffah, al-Mansur and the Mahdi, who hands the rule to Jesus son of Mary. The chapter closes by saying that this affair began as prophethood and mercy, then caliphate and mercy, then a biting kingship, then tyranny.",
    "refs": [
      "217",
      "216",
      "225",
      "229",
      "228",
      "234"
    ],
    "figures": [
      "prophet",
      "umayyads",
      "abbasids",
      "mahdi",
      "isa"
    ],
    "places": []
  },
  {
    "ch": 4,
    "ar": "يسأل عمر كعبا: أخليفة أنا أم ملك؟ فيجيبه بأنه خليفة، لأن الخليفة يعدل في الرعية ويقسم بالسوية ويقضي بكتاب الله. وفي حديث سفينة أن الخلافة بعد النبي صلى الله عليه وسلم ثلاثون سنة، وفي قول أبي هريرة أن الخلافة بالمدينة والملك بالشام. ويسرد عبد الله بن عمرو أسماء: أبو بكر وعمر وعثمان، ثم معاوية وابنه، ثم السفاح والمنصور والمهدي والأمين وأمير العصب، ومعهم رجل من قحطان. وفي رواية يكون بعد الجبابرة رجل من أهل البيت يملأ الأرض عدلا ثم القحطاني بعده، فيختلف الترتيب بين الروايات. وفي حديث آخر ينتقل هذا الأمر من المدينة إلى الشام والجزيرة والعراق، ثم يستقر في بيت المقدس.",
    "en": "Umar asks Ka'b, 'Am I a caliph or a king?' and Ka'b answers that he is a caliph, for a caliph is just to his subjects, divides equally and judges by the Book of God. In the report of Safina, the caliphate after the Prophet lasts thirty years, and Abu Hurayra says the caliphate is in Medina and kingship in al-Sham. Abdullah ibn Amr lists names: Abu Bakr, Umar and Uthman, then Mu'awiya and his son, then al-Saffah, al-Mansur, al-Mahdi, al-Amin and the Commander of the Bands, with a man from Qahtan among them. Another report places, after the tyrants, a man of the Prophet's household who fills the earth with justice, followed by the Qahtani, so the order differs between reports. Yet another says this affair passes from Medina to al-Sham, al-Jazira and Iraq, and finally settles in Jerusalem.",
    "refs": [
      "240",
      "249",
      "248",
      "264",
      "286",
      "276"
    ],
    "figures": [
      "prophet",
      "umayyads",
      "abbasids",
      "qahtani",
      "mahdi"
    ],
    "places": [
      "medina",
      "sham",
      "jazira",
      "iraq",
      "jerusalem"
    ]
  },
  {
    "ch": 5,
    "ar": "يجمع هذا الفصل القصير أخبارا عمن يلي الأمر بعد عمر. فيقول عبد الله بن عمرو إن بعده عثمان ثم معاوية وابنه، ويروى عن كعب أنه سمى عثمان الأمين ومعاوية رأس الملوك، وأن الأمير بعد عثمان صاحب البغلة الشهباء. ويذكر أن صاحب الروم نظر في كتاب عنده فقال إن الخليفة بعده معاوية. وفي رواية أن رجلا سأل النبي صلى الله عليه وسلم كيف لهم بالشام وفيها الروم، فأشار إلى منكب معاوية. ويقول الحسن بن علي إن الأمر سيجتمع على معاوية، ويقول علي: لا بد للناس من أمير بر أو فاجر.",
    "en": "This short chapter gathers reports on who rules after Umar. Abdullah ibn Amr says Uthman comes after him, then Mu'awiya and his son, and Ka'b is reported to have called Uthman 'the trustworthy' and Mu'awiya 'the head of the kings,' and to have said that the ruler after Uthman would be the rider of the grey mule. It is told that the Byzantine ruler looked in a book he had and said that Mu'awiya would be the caliph after him. In one report a man asked the Prophet how they could hold al-Sham while the Byzantines were in it, and he pointed to Mu'awiya's shoulder. Al-Hasan ibn Ali says the affair will gather around Mu'awiya, and Ali says that people must have a ruler, righteous or wicked.",
    "refs": [
      "296",
      "299",
      "302",
      "301",
      "305",
      "309"
    ],
    "figures": [
      "prophet",
      "umayyads",
      "rum"
    ],
    "places": [
      "sham",
      "rum"
    ]
  },
  {
    "ch": 6,
    "ar": "يبدأ هذا الفصل بأخبار تذم ملك بني أمية، منها قول علي إن لكل أمة آفة وآفة هذه الأمة بنو أمية، ورواية أن بني الحكم إذا بلغوا ثلاثين رجلا اتخذوا مال الله دولا وعباده خولا. وتقول أسماء بنت أبي بكر للحجاج إن في ثقيف كذابا ومبيرا، وإنه هو المبير. ثم يتحول معظم الفصل إلى الدعوة للكف عن القتال في الفتنة: فالنائم فيها خير من القاعد، والقاعد خير من القائم، ويوصي حذيفة بلزوم جماعة المسلمين وإمامهم، فإن لم تكن جماعة فليعتزل الفرق كلها. ويروي أن محمد بن مسلمة كسر سيفه واتخذ سيفا من خشب، وأن عثمان منع أنصاره من القتال يوم الدار، وأن الحسن ترك الأمر لمعاوية كراهة أن يقتتل المسلمون.",
    "en": "This chapter begins with reports censuring Umayyad rule, among them Ali's saying that every nation has a bane and the bane of this nation is the Umayyads, and a report that when the clan of al-Hakim reached thirty men they would treat God's wealth as their own and His servants as slaves. Asma' daughter of Abu Bakr tells al-Hajjaj that Thaqif would produce a liar and a destroyer, and that he is the destroyer. Most of the chapter then turns to urging people to hold back from fighting in the trial: the one asleep in it is better than the one sitting, and the one sitting better than the one standing. Hudhayfa advises holding to the community of Muslims and their imam, and if there is none, staying away from all the factions. It relates that Muhammad ibn Maslama broke his sword and took one of wood, that Uthman forbade his supporters to fight on the day of the siege, and that al-Hasan gave up rule to Mu'awiya rather than see Muslims fight one another.",
    "refs": [
      "312",
      "316",
      "330",
      "342",
      "354",
      "398"
    ],
    "figures": [
      "prophet",
      "umayyads"
    ],
    "places": [
      "sham",
      "mecca",
      "medina"
    ]
  },
  {
    "ch": 7,
    "ar": "يجمع هذا الباب روايات تدعو إلى اعتزال الفتن وترك الخوض فيها. ففي رواية عن أبي موسى الأشعري أن القاعد فيها خير من القائم، والقائم خير من الساعي، فكونوا أحلاس بيوتكم. ويروي الكتاب عن النبي صلى الله عليه وسلم أن خير الناس يومئذ مؤمن معتزل في شعب من الشعاب يتقي ربه، وفي رواية أخرى رجل آخذ بعنان فرسه في سبيل الله. وتتكرر وصية أن يختار المرء العجز على الفجور إذا خير بينهما. ويذكر الباب فتنة ابن الزبير، ويصفها أبو هريرة بأنها واحدة من فتن كثيرة، وأن الفتنة الكبرى المطبقة لم تأت بعد.",
    "en": "This chapter gathers reports urging people to withdraw from the trials and stay out of them. In one report from Abu Musa al-Ash'ari, the one sitting is better than the one standing, and the one standing better than the one rushing in, so 'be like the mats of your homes.' The book relates from the Prophet that the best of people then is a believer withdrawn in a mountain pass, fearing his Lord; another report adds a man holding his horse's reins in the path of God. A recurring counsel is to choose helplessness over wrongdoing when forced to pick between them. The chapter also recalls the trial of Ibn al-Zubayr, which Abu Hurayra calls just one of many trials, with the great, all-covering one still to come.",
    "refs": [
      "498",
      "502",
      "511",
      "500",
      "515",
      "519"
    ],
    "figures": [
      "prophet"
    ],
    "places": []
  },
  {
    "ch": 8,
    "ar": "يتناول هذا الباب علامات زوال ملك بني أمية. ففي روايات منسوبة إلى علي وابن عباس أن الأمر يبقى فيهم ما لم يختلفوا بينهم، فإذا اختلفوا خرج منهم ولم يعد إليهم. ويقول تبيع إن ملكهم مئة عام، لبني مروان منها نيف وستون، ويختم بهلاك مروان «حمار الجزيرة». وتذكر روايات خليفة شابا يصاب غدرا بدمشق أو بين الشام والعراق، ثم يأتي رجل من الجزيرة يأخذ الأمر بسيفه، ثم تقبل الرايات السود من المشرق. ويختم الباب بخبر حصار مروان لحمص أربعة أشهر ثم رحيله عنها.",
    "en": "This chapter gathers signs of the end of Umayyad rule. In reports attributed to Ali and Ibn Abbas, power stays with them as long as they do not fall out among themselves; once they do, it leaves them and never returns. Tubay' says their rule lasts a hundred years, sixty-odd of them for the Marwanids, and ends with the fall of Marwan, 'the ruddy donkey of al-Jazira.' Several reports speak of a young caliph struck down by treachery in Damascus, or between Syria and Iraq, after whom a man from al-Jazira seizes power by the sword, and then the black banners pour in from the East. The chapter closes with an account of Marwan's four-month siege of Homs and his withdrawal from it.",
    "refs": [
      "522",
      "525",
      "530",
      "537",
      "538",
      "544"
    ],
    "figures": [
      "umayyads",
      "abbasids"
    ],
    "places": [
      "jazira",
      "damascus",
      "homs",
      "sham",
      "mashriq"
    ]
  },
  {
    "ch": 9,
    "ar": "يروي هذا الباب خروج الرايات السود من خراسان والمشرق لبني العباس، وأن أنصارهم أهل خراسان. وتصفهم الروايات بأن أسماءهم الكنى ونسبتهم إلى القرى وشعورهم مرسلة، وأنهم يدخلون دمشق عنوة وترفع الرحمة عن أهلها ثلاث ساعات. وتتباين الروايات في الحكم عليهم، ففي رواية عن أبي هريرة أن أولها فتنة وأوسطها ضلالة وآخرها كفر، وفي رواية منسوبة إلى النبي صلى الله عليه وسلم أنها لا يردها شيء حتى تنصب ببيت المقدس. ويقول الحسن وابن سيرين إن هلاكهم يكون من حيث بدأوا، من خراسان. وفي رواية لسعيد بن المسيب تخرج بعدهم رايات سود صغار لرجل من ولد أبي سفيان.",
    "en": "This chapter tells of the black banners rising from Khurasan and the East for the Banu al-Abbas, whose supporters are the people of Khurasan. The reports describe men known by their kunyas rather than their names, named after their villages, with long flowing hair, who take Damascus by force while mercy is lifted from its people for three hours. The reports judge them differently: in one from Abu Hurayra their beginning is trial, their middle error and their end unbelief, while a report attributed to the Prophet says nothing will turn them back until they are planted in Jerusalem. Al-Hasan and Ibn Sirin say their ruin will come from where they began, Khurasan. In a report from Sa'id ibn al-Musayyib, small black banners then follow for a man descended from Abu Sufyan.",
    "refs": [
      "550",
      "564",
      "551",
      "584",
      "582",
      "555"
    ],
    "figures": [
      "abbasids",
      "sufyani",
      "prophet"
    ],
    "places": [
      "khurasan",
      "mashriq",
      "damascus",
      "jerusalem",
      "sham"
    ]
  },
  {
    "ch": 10,
    "ar": "يرى هذا الباب أن أول علامة لانقطاع ملك بني العباس اختلافهم فيما بينهم. ففي رواية يبايع لغلامين منهم فإذا كبرا اختلفا، ويطول الخلاف حتى ترفع بالشام ثلاث رايات، وفي رواية أخرى يفترقون ثلاث فرق: فرقة تدعو لبني فاطمة، وفرقة لبني العباس، وفرقة لأنفسهم. ويقول كعب إن الخلاف الأول يتبعه خلاف ثان فيه الفناء، وعنده يخرج السفياني، وتذكر روايات خسف قرية يقال لها حرستا. وتختلف الروايات في مدة ملكهم، وتتفق على أن الناس بعده لا يزالون في فتن حتى يقوم المهدي.",
    "en": "This chapter holds that the first sign of the end of Abbasid rule is strife among themselves. In one report two youths of their house receive the pledge; when they come of age they quarrel, and the dispute drags on until three banners are raised in Syria. Another says they split into three factions: one calling for the sons of Fatima, one for the Abbasids, and one for themselves. Ka'b says the first dispute is followed by a second that brings ruin, and at that point the Sufyani emerges; reports also mention a village called Harasta being swallowed by the earth. The reports differ on how long their rule lasts, but agree that once it ends, people remain in turmoil until the Mahdi rises.",
    "refs": [
      "586",
      "589",
      "591",
      "596",
      "595",
      "599"
    ],
    "figures": [
      "abbasids",
      "sufyani",
      "mahdi"
    ],
    "places": [
      "sham"
    ]
  },
  {
    "ch": 11,
    "ar": "يجعل هذا الباب خروج الترك أول علامة على انتقاض ملك بني العباس بعد اختلافهم. وفي روايات منسوبة إلى النبي صلى الله عليه وسلم أن للترك خرجتين، إحداهما يخربون فيها أذربيجان، والثانية يبلغون فيها الفرات، ولا ترك بعدها. ويقول كعب إنهم يردون الجزيرة ويسقون خيولهم من الفرات، فيرسل الله عليهم الطاعون فلا ينجو منهم إلا رجل واحد، وفي رواية أخرى يرسل عليهم الثلج والريح فلا يبقى منهم أحد. وتذكر روايات أن الترك والروم يجتمعون وترفع بالشام ثلاث رايات، فيقاتلهم السفياني حتى قرقيسيا، ثم يكون استئصالهم على يد المهدي في أول لواء يعقده.",
    "en": "This chapter makes the coming of the Turks the first sign that Abbasid rule is unravelling after its internal strife. In reports attributed to the Prophet, the Turks come out twice: once laying waste to Azerbaijan, and a second time reaching the Euphrates, after which there are no more Turks. Ka'b says they reach al-Jazira and water their horses at the Euphrates, then God sends plague upon them and only one man escapes; in another version He sends snow and wind and none survive. Other reports say the Turks and the Byzantines join forces while three banners are raised in Syria, and the Sufyani fights them as far as Qarqisiya, until their final defeat comes at the hands of the Mahdi with the first banner he raises.",
    "refs": [
      "607",
      "612",
      "613",
      "616",
      "611",
      "614"
    ],
    "figures": [
      "turks",
      "rum",
      "sufyani",
      "mahdi",
      "abbasids",
      "prophet"
    ],
    "places": [
      "jazira",
      "euphrates",
      "sham",
      "qarqisiya",
      "damascus"
    ]
  },
  {
    "ch": 12,
    "ar": "يجمع هذا الباب علامات سماوية تسبق انقطاع ملك بني العباس. يقول كعب إن علامته حمرة في السماء في رمضان، ونجم يطلع من المشرق يضيء كالقمر ليلة البدر ثم ينعطف. وتتكرر في روايات منسوبة إلى النبي صلى الله عليه وسلم وإلى غيره سلسلة أشهر: صوت أو هدة في رمضان، ثم اضطراب في شوال، ثم تتحارب القبائل في ذي القعدة، وينهب الحاج في ذي الحجة، ثم «المحرم وما المحرم»، مع اختلاف في التفاصيل. وتوصي روايات من رأى عمودا من نار في المشرق بإعداد طعام سنة. ويسجل الوليد بن مسلم رجفة أصابت دمشق سنة سبع وثلاثين ومئة ونجوما رآها، ثم ينبه إلى أنها ليست الآيات المنتظرة.",
    "en": "This chapter gathers heavenly signs said to precede the end of Abbasid rule. Ka'b says the sign is a redness in the sky during Ramadan, and a star rising in the East that shines like the full moon and then curls. Reports attributed to the Prophet and to others repeat a sequence of months: a cry or a crash in Ramadan, turmoil in Shawwal, tribes fighting in Dhu al-Qa'da, the pilgrims plundered in Dhu al-Hijja, then 'al-Muharram, and what of al-Muharram,' with the details varying from one report to another. Some advise anyone who sees a pillar of fire in the East to store a year's food. Al-Walid ibn Muslim records an earthquake that struck Damascus in 137 AH and comets he saw, then notes that these were not the awaited signs.",
    "refs": [
      "622",
      "628",
      "630",
      "638",
      "649",
      "639"
    ],
    "figures": [
      "abbasids",
      "prophet"
    ],
    "places": [
      "mashriq",
      "damascus",
      "sham"
    ]
  },
  {
    "ch": 13,
    "ar": "يبدأ هذا الباب بمثل ينسب إلى هرقل عظيم الروم: الشام دار ربها الله، أسكنها بني إسرائيل ثم الروم ثم العرب، فمن أفسد فيها أخرج منها. ويقول ابن مسعود إن كل فتنة هينة حتى تبلغ الشام، فإذا بلغتها كانت الظلمة. ويشبه كعب الدنيا بطائر رأسه الشام، ومنقاره حمص، وصدره دمشق، وجناحاه مصر والعراق، وفي رواية لأبي هريرة جناحاه البصرة ومصر. وتصف روايات فتنة تتردد في الشام كما يتردد الماء في القربة، وفي رواية لسعيد بن المسيب لا تهدأ حتى ينادي مناد من السماء إن أميركم فلان.",
    "en": "The chapter opens with a parable attributed to Heraclius, the Byzantine emperor: Syria is a house whose Lord is God; He settled the Israelites there, then the Byzantines, then the Arabs, and whoever corrupts it is driven out. Ibn Mas'ud says every trial is light until it reaches Syria, and when it does it becomes the darkness. Ka'b likens the world to a bird whose head is Syria, its beak Homs and its breast Damascus, with Egypt and Iraq as its wings; in a report from Abu Hurayra the wings are Basra and Egypt. Reports describe a trial that sloshes through Syria like water in a skin, and in one from Sa'id ibn al-Musayyib it does not calm until a caller from the sky announces: your ruler is so-and-so.",
    "refs": [
      "655",
      "659",
      "664",
      "667",
      "671",
      "673"
    ],
    "figures": [
      "rum"
    ],
    "places": [
      "sham",
      "homs",
      "damascus",
      "egypt",
      "iraq"
    ]
  },
  {
    "ch": 14,
    "ar": "يتناول هذا الباب علو أراذل الناس واتضاع أشرافهم في آخر الزمان. يروي الكتاب أن وفدا من خثعم قدم على النبي صلى الله عليه وسلم فذكروا أنهم رأوا حمارا علته قوائمه، فأولوه بعلو السفلة ونزول الأشراف، فأقرهم على تأويلهم. وفي رواية عن عبد الله بن عمرو أن لكل شيء دولة، حتى تكون الدولة للصعاليك على الأشراف، وبعد ذلك الدجال ثم الساعة. وفي رواية منسوبة إلى النبي صلى الله عليه وسلم أن أهل البادية يقبلون على أهل الحضر فيقولون طال ما جعنا وشبعتم فواسونا اليوم. ويقول كعب إذا تهاونت العرب بقريش ثم الموالي بالعرب فقد اقتربت أشراط الساعة.",
    "en": "This chapter deals with the lowest of people rising and the noble being brought low at the end of time. The book relates that a delegation of Khath'am came to the Prophet and told of seeing a donkey whose legs had risen above it; they read it as the base rising and the noble falling, and he affirmed their reading. In a report from Abd Allah ibn Amr everything has its turn in power, until the vagabonds have their turn over the nobles, and after that comes Dajjal and then the Hour. In a report attributed to the Prophet the desert folk descend on the townspeople saying: long have we gone hungry while you ate your fill, so share with us today. Ka'b says that when the Arabs disregard Quraysh, and then the clients disregard the Arabs, the signs of the Hour have arrived.",
    "refs": [
      "678",
      "679",
      "689",
      "685",
      "697",
      "696"
    ],
    "figures": [
      "prophet",
      "dajjal"
    ],
    "places": [
      "sham"
    ]
  },
  {
    "ch": 15,
    "ar": "يجمع هذا الباب أخبار الملاجئ التي يعتصم بها الناس من الفتن، وتختلف الروايات فيها بحسب الفتنة. يقول عمار بن ياسر إذا اجتمع أمر الشام على ابن أبي سفيان فالحقوا بمكة، وفي رواية لسعيد أن الفرار من فتنة المغرب يكون إلى اليمن، ويقول كعب إن المدينة وما حولها من الحجاز والسواحل أسلم من غيرها. وفي رواية أن معقل المسلمين من الملاحم دمشق وغوطتها، ومن الدجال نهر أبي فطرس، ومن يأجوج ومأجوج الطور. ويذكر الباب جبل الخليل الذي دعا له عيسى ابن مريم، وروايات منسوبة إلى النبي صلى الله عليه وسلم بأن خير المال يومئذ غنم يتبع بها صاحبها شعف الجبال فرارا بدينه.",
    "en": "This chapter collects reports about the refuges where people may shelter from the trials, and they vary with the trial. Ammar ibn Yasir says that when Syria unites under the son of Abu Sufyan, people should head for Mecca; Sa'id says flight from the trial of the West is to Yemen; and Ka'b says Medina with the surrounding Hijaz and the coasts are safer than elsewhere. In one report the Muslims' refuge from the great battles is Damascus and its Ghouta, from Dajjal the river of Abu Futrus, and from Gog and Magog Mount al-Tur. The chapter also mentions the mountain of al-Khalil (Hebron), for which Jesus son of Mary prayed, and reports attributed to the Prophet that the best wealth then is a flock of sheep its owner follows into the mountain peaks, fleeing with his faith.",
    "refs": [
      "698",
      "700",
      "704",
      "713",
      "705",
      "726"
    ],
    "figures": [
      "prophet",
      "sufyani",
      "dajjal",
      "yajuj",
      "isa"
    ],
    "places": [
      "damascus",
      "sham",
      "mecca",
      "yemen",
      "medina"
    ]
  },
  {
    "ch": 16,
    "ar": "يرصد هذا الباب أول علامات خروج البربر وأهل المغرب. تتكرر فيه رواية مفادها أنه إذا قرئ على منبر مصر كتاب «من عبد الله عبد الله أمير المؤمنين» لبني العباس، فلن يلبث الناس حتى يقرأ كتاب آخر «من عبد الله عبد الرحمن أمير المؤمنين»، وهو صاحب المغرب. ويقول كعب إن أهل المشرق وأهل المغرب يتسابقون عندئذ إلى الشام كفرسي رهان، لأن الملك لمن ضبطها. ويروي الزهري أن الرايات الصفر تدخل مصر، ويقع القتال بين الفريقين عند القنطرة سبعة أيام، ثم تكون الهزيمة على أهل المشرق. وفي رواية يصل عبد الرحمن بأهل المغرب إلى حمص ويصعد منبرها.",
    "en": "This chapter traces the first signs of the coming of the Berbers and the people of the Maghrib. A recurring report says that when a letter is read from the pulpit of Egypt 'from the servant of God, Abd Allah, Commander of the Faithful' for the Abbasids, before long another will be read 'from the servant of God, Abd al-Rahman, Commander of the Faithful,' and he is the lord of the Maghrib. Ka'b says the people of the East and of the West will then race for Syria like two horses in a race, since rule belongs to whoever holds it. Al-Zuhri relates that yellow banners enter Egypt and the two sides fight for seven days at the bridge, until the East is defeated. In another report Abd al-Rahman leads the people of the Maghrib to Homs and mounts its pulpit.",
    "refs": [
      "738",
      "739",
      "740",
      "742",
      "744",
      "745"
    ],
    "figures": [
      "berbers",
      "abbasids"
    ],
    "places": [
      "egypt",
      "maghrib",
      "sham",
      "homs",
      "mashriq"
    ]
  },
  {
    "ch": 17,
    "ar": "يحذر هذا الباب من فتنة أهل المغرب والبربر. يروي الكتاب عن النبي صلى الله عليه وسلم قوله: أحذركم فتنة تقبل من المشرق ثم فتنة تقبل من المغرب، وأن الصحابي عصمة بن قيس كان يتعوذ في صلاته من الفتنتين، ويقول إن فتنة المغرب أعظم وأطم. وفي رواية أن أهل المغرب يخرجون بعد قتال الترك لأصحاب الرايات السود، ويقول أبو قبيل إن صاحبهم عبد الرحمن وهو شر من ملك. ويصف كعب الفتنة الغربية بأنها العمياء، وتذكر رواية أنهم يملكون حمص ستة عشر شهرا، ويوصي سعيد بن مهاجر بالفرار منها إلى اليمن. ويضم الباب كذلك روايات شديدة الذم للبربر.",
    "en": "This chapter warns of the trial of the people of the Maghrib and the Berbers. The book relates the Prophet's words: I warn you of a trial coming from the East and then a trial coming from the West; and that the companion Isma ibn Qays sought refuge from both in his prayers, calling the trial of the West the greater and more grievous. One report says the people of the Maghrib come out after the Turks fight the men of the black banners, and Abu Qabil says their leader is Abd al-Rahman, the worst of kings. Ka'b calls the western trial 'the blind one'; another report says they rule Homs for sixteen months, and Sa'id ibn Muhajir advises fleeing from it to Yemen. The chapter also contains reports harshly condemning the Berbers.",
    "refs": [
      "759",
      "748",
      "747",
      "752",
      "755",
      "757"
    ],
    "figures": [
      "berbers",
      "prophet",
      "turks"
    ],
    "places": [
      "maghrib",
      "mashriq",
      "homs",
      "yemen"
    ]
  },
  {
    "ch": 18,
    "ar": "يصف هذا الباب ما يجري بين أهل المغرب، أصحاب الرايات الصفر، وأهل المشرق، أصحاب الرايات السود، في مصر والشام. ففي روايات للزهري يلتقي الفريقان عند قنطرة مصر سبعة أيام، ثم تكون الهزيمة على أهل المشرق حتى يبلغوا الرملة. ويدخل أهل المغرب حمص ويقيمون فيها ستة عشر شهرا، وفي رواية ثمانية عشر، ويقول كعب إن أهل دمشق أسلم أهل الشام منهم وأهل حمص أشقاهم. وفي رواية لأبي وهب تجتمع العرب على أربع رايات، فتظهر قضاعة على أهل المغرب. ويروي أرطاة أن رئيسهم يموت فيفترقون ثلاث فرق، ثم يهزمهم السفياني، ويسير إلى العراق والكوفة حتى يبلغه ظهور المهدي بمكة.",
    "en": "This chapter describes what passes between the people of the Maghrib, the men of the yellow banners, and the people of the East, the men of the black banners, in Egypt and Syria. In reports from al-Zuhri the two sides meet at the bridge of Egypt for seven days, and the East is defeated and pushed back to al-Ramla. The Maghribis enter Homs and stay there sixteen months, or eighteen in another report, and Ka'b says the people of Damascus will be the safest from them and those of Homs the most wretched. In a report from Abu Wahb the Arabs gather under four banners and Quda'a prevails over the Maghribis. Arta relates that their leader dies and they split into three groups, then the Sufyani defeats them and marches on Iraq and Kufa, until news reaches him of the Mahdi appearing in Mecca.",
    "refs": [
      "772",
      "765",
      "774",
      "768",
      "796",
      "769"
    ],
    "figures": [
      "berbers",
      "sufyani",
      "kalb",
      "mahdi"
    ],
    "places": [
      "homs",
      "egypt",
      "sham",
      "damascus",
      "maghrib"
    ]
  },
  {
    "ch": 19,
    "ar": "يصف هذا الباب السفياني واسمه ونسبه. ففي رواية منسوبة إلى علي أنه من ولد خالد بن يزيد بن أبي سفيان، ضخم الهامة، بوجهه أثر جدري وبعينه نكتة بياض، يخرج من واد قرب دمشق يقال له الوادي اليابس في سبعة نفر معهم لواء ينهزم كل من يراه. ويقول كعب إن اسمه عبد الله بن يزيد، ويلقب بالأزهر ابن الكلبية. وتختلف الروايات في صفته ومخرجه، فبعضها يجعله من قرية أندرا في غرب الشام، وتختلف كذلك في مدة ملكه: حمل امرأة، أو سبعة أو تسعة أشهر، أو ثلاث سنين ونصف. وفي رواية أن والي دمشق لبني العباس يخرج لقتاله فينهزم إذا رأى رايته.",
    "en": "This chapter describes the Sufyani, his name and lineage. In a report attributed to Ali he is a descendant of Khalid ibn Yazid ibn Abi Sufyan, with a large head, smallpox marks on his face and a white speck in his eye; he comes out of a valley near Damascus called Wadi al-Yabis with seven men carrying a banner that puts to flight whoever sees it. Ka'b says his name is Abd Allah ibn Yazid, called al-Azhar, son of the Kalbi woman. The reports differ on his description and his place of origin, some placing it at the village of Andara in western Syria, and on the length of his rule: the term of a pregnancy, seven or nine months, or three and a half years. In one report the governor of Damascus, then serving the Abbasids, goes out to fight him and flees at the sight of his banner.",
    "refs": [
      "812",
      "808",
      "802",
      "811",
      "807",
      "813"
    ],
    "figures": [
      "sufyani",
      "kalb",
      "abbasids"
    ],
    "places": [
      "yabis",
      "damascus",
      "sham",
      "kufa",
      "hijaz"
    ]
  },
  {
    "ch": 20,
    "ar": "يروي هذا الباب بداية خروج السفياني. ففي رواية عن أشياخ نعيم أنه يؤتى في منامه ثلاث مرات فيقال له قم فاخرج، فيجد في الثالثة على باب داره سبعة نفر أو تسعة معهم لواء، فيتبعه ناس من قرى الوادي اليابس، ويخرج إليه والي دمشق، وهو يومئذ لبني العباس، فينهزم إذا رأى رايته. ويقول أبو إسحاق إن السفياني لا يظهر حتى يأتي أهل المغرب. وتختلف الروايات في توقيته، ففي رواية منسوبة إلى النبي صلى الله عليه وسلم أن خروجه بعد تسع وثلاثين، ويقول ابن عباس إن خرج في سبع وثلاثين ملك ثمانية وعشرين شهرا، وإن خرج في تسع وثلاثين ملك تسعة أشهر.",
    "en": "This chapter relates how the Sufyani's uprising begins. In a report from Nu'aym's elders he is visited three times in his sleep and told to rise and go out; the third time he finds seven or nine men at his door with a banner. People from the villages of Wadi al-Yabis follow him, and the governor of Damascus, then serving the Abbasids, goes out against him but flees at the sight of his banner. Abu Ishaq says no Sufyani will appear until the people of the Maghrib arrive. The reports differ on the timing: one attributed to the Prophet puts his emergence after thirty-nine, while Ibn Abbas says that if he comes out in thirty-seven he rules twenty-eight months, and if in thirty-nine, nine months.",
    "refs": [
      "823",
      "828",
      "830",
      "831"
    ],
    "figures": [
      "sufyani",
      "abbasids",
      "prophet"
    ],
    "places": [
      "yabis",
      "damascus",
      "jerusalem",
      "medina",
      "sham"
    ]
  },
  {
    "ch": 21,
    "ar": "يضم هذا الباب رواية واحدة منسوبة إلى أرطاة بن المنذر عن الرايات الثلاث. تقول الرواية إنه إذا اجتمع الترك والروم، وخسف بقرية من قرى دمشق وسقطت طائفة من الجهة الغربية من مسجدها، رفعت بالشام ثلاث رايات: راية الأبقع وراية الأصهب وراية السفياني. ويحاصر رجل بدمشق فيهلك هو ومن معه، ويخرج رجلان من بني أبي سفيان فيكون الظفر للثاني. فإذا أقبلت إمدادات الأبقع من مصر ظهر عليها السفياني بجيشه، ثم يهزم الترك والروم في وقعة كبيرة بقرقيسيا.",
    "en": "This chapter contains a single report, attributed to Arta ibn al-Mundhir, about the three banners. It says that when the Turks and the Byzantines join forces, a village near Damascus is swallowed by the earth and part of the western side of its mosque collapses, three banners will be raised in Syria: those of al-Abqa', al-Ashab and the Sufyani. A man is besieged in Damascus and perishes with his followers, and two men of the house of Abu Sufyan come out, with victory going to the second. When al-Abqa's reinforcements arrive from Egypt, the Sufyani overcomes them with his army, then defeats the Turks and Byzantines in a great battle at Qarqisiya.",
    "refs": [
      "833"
    ],
    "figures": [
      "sufyani",
      "abqa",
      "turks",
      "rum"
    ],
    "places": [
      "sham",
      "damascus",
      "egypt",
      "qarqisiya"
    ]
  },
  {
    "ch": 22,
    "ar": "يصف هذا الباب تفرق الرايات في مصر والشام وظهور السفياني عليها. ففي روايات منسوبة إلى علي ومحمد بن الحنفية أنه إذا اختلف أصحاب الرايات السود رفعت بالشام ثلاث رايات: الأبقع والأصهب والسفياني، فيخرج الأبقع من مصر ويظهر عليهم السفياني. وفي رواية ذي قرنات يفترق الناس على أربعة: العائذ بمكة، ورجلين بالشام أحدهما السفياني، وجبار من أهل مصر. ويروي أبو جعفر أن السفياني يغلب المروانيين ثم يتجه إلى أهل المشرق وبني العباس حتى يدخل الكوفة، ويلقى المنصور اليماني القادم من صنعاء فيظهر عليه. وفي رواية أنه يمرض بالكوفة ثم يموت في أدنى الشام ويخلفه سفياني آخر.",
    "en": "This chapter describes the banners that divide Egypt and Syria and the Sufyani's victory over them. In reports attributed to Ali and Muhammad ibn al-Hanafiyya, when the men of the black banners fall out, three banners are raised in Syria: al-Abqa', al-Ashab and the Sufyani; al-Abqa' comes out of Egypt and the Sufyani prevails over them. In a report from Dhu Qarnat people divide among four men: the one who seeks refuge in Mecca, two in Syria, one of them the Sufyani, and a tyrant from Egypt. Abu Ja'far relates that the Sufyani overcomes the Marwanids, then turns on the people of the East and the Abbasids until he enters Kufa, and meets al-Mansur al-Yamani coming from San'a and defeats him. Another report says he falls ill in Kufa and dies at the edge of Syria, succeeded by another Sufyani.",
    "refs": [
      "841",
      "845",
      "842",
      "838",
      "849",
      "848"
    ],
    "figures": [
      "sufyani",
      "abqa",
      "abbasids",
      "umayyads",
      "kalb"
    ],
    "places": [
      "sham",
      "egypt",
      "kufa",
      "damascus",
      "mecca"
    ]
  },
  {
    "ch": 23,
    "ar": "يتناول هذا الباب حروب السفياني مع بني العباس وأهل المشرق. يروي الكتاب حديثا منسوبا إلى النبي صلى الله عليه وسلم قاله لأم حبيبة بنت أبي سفيان، أن هلاك بني العباس على يد رجل من جنسها. ويروي الزهري أن السفياني يهزم أهل المشرق وقعة بعد وقعة حتى قرقيسيا، ثم تصيبه قرحة فيدخل الكوفة ويموت عند أطراف الشام، فيبايع أهل الشام ابن الكلبية عبد الله بن يزيد، فيهزم أهل المشرق ويدخل الكوفة ثم يبعث جيشا إلى الحجاز. وتختلف الروايات في الترتيب، ففي رواية للوليد بن مسلم أن الذي يموت بالقرحة صاحب قضاعة، ثم يلي بعده رجل من أهل بيته هو السفياني.",
    "en": "This chapter covers the Sufyani's wars with the Abbasids and the people of the East. The book cites a report attributed to the Prophet, said to Umm Habiba daughter of Abu Sufyan, that the ruin of the Abbasids will come at the hands of a man of her kin. Al-Zuhri relates that the Sufyani defeats the people of the East battle after battle as far as Qarqisiya; then an ulcer strikes him, he enters Kufa and dies on the edge of Syria, and the Syrians pledge to Ibn al-Kalbiyya, Abd Allah ibn Yazid, who defeats the East, enters Kufa and sends an army to the Hijaz. The reports differ on the order: in one from al-Walid ibn Muslim, the one who dies of the ulcer is the leader of Quda'a, succeeded by a kinsman who is the Sufyani.",
    "refs": [
      "856",
      "860",
      "857",
      "864",
      "859"
    ],
    "figures": [
      "sufyani",
      "abbasids",
      "kalb",
      "prophet"
    ],
    "places": [
      "kufa",
      "qarqisiya",
      "sham",
      "homs",
      "damascus"
    ]
  },
  {
    "ch": 24,
    "ar": "يتناول هذا الباب صراعا بين أهل الشام وملك من بني العباس في نواحي الرقة. يقول الوضين بن عطاء إن الفتنة الرابعة بدؤها من الرقة، وفي رواية ليعقوب بن إسحاق ينزل الرقة رجل من بني العباس سنتين ويغزو الروم، ثم يولي ابنه، وفي عهده يخرج السفياني. وتروي عدة روايات أن خليفة ينزل العراق ثم يميل إلى الشام فيغضب عليه أهل المشرق ويخلعونه، فيلتقي الفريقان عند جبل الحص في ملحمة لم تكن بين العرب مثلها، حتى يكاد الناظر يحصي من بقي منهم. وفي رواية أن السفياني يثور بهم وهم في قتالهم فيهزم الفريقين، وتنتهي روايات علي وعمار بخروج أهل خراسان في طلب المهدي.",
    "en": "This chapter covers a conflict between the people of Syria and an Abbasid king around al-Raqqa. Al-Wadin ibn Ata says the fourth trial begins from al-Raqqa, and in a report from Ya'qub ibn Ishaq an Abbasid settles in al-Raqqa for two years and raids the Byzantines, then appoints his son, in whose time the Sufyani emerges. Several reports tell of a caliph who settles in Iraq and then inclines toward Syria; the people of the East grow angry and depose him, and the two sides meet at Mount al-Hass in a battle unlike any among the Arabs, until an onlooker could almost count the few left. In one report the Sufyani falls upon them in the midst of their fighting and defeats both sides, and the reports of Ali and Ammar end with the people of Khurasan setting out in search of the Mahdi.",
    "refs": [
      "868",
      "876",
      "874",
      "873",
      "882",
      "881"
    ],
    "figures": [
      "abbasids",
      "sufyani",
      "mahdi",
      "rum"
    ],
    "places": [
      "raqqa",
      "kufa",
      "sham",
      "qarqisiya",
      "khurasan"
    ]
  },
  {
    "ch": 25,
    "ar": "يتناول هذا الباب ما يجري للسفياني في بغداد، مدينة الزوراء، وما يذكر من خرابها. يروي أبو جعفر أن السفياني إذا ظهر على الأبقع والمنصور والترك والروم سار إلى العراق، ودخل الزوراء عنوة، فكانت فيها ملحمة عظيمة هلك فيها ستة من كبار آل العباس، ثم خرج إلى الكوفة. وفي رواية منسوبة إلى النبي صلى الله عليه وسلم أنه إذا عبر الفرات وبلغ عاقر قوفا نزع الإيمان من قلبه، ثم يأتي المدد فيستنقذ ما معه من الأسرى من بغداد والكوفة. ويروي حذيفة خبر مدينتين على نهر في المشرق يشق بينهما، تحترق إحداهما ليلا ثم يخسف بالأخرى، ويفسر به قوله تعالى «حم عسق».",
    "en": "This chapter tells what the Sufyani does in Baghdad, the city of al-Zawra', and of its ruin. Abu Ja'far relates that once the Sufyani has overcome al-Abqa', al-Mansur, the Turks and the Byzantines, he marches on Iraq, takes al-Zawra' by force in a great battle in which six leading men of the house of al-Abbas perish, and then heads for Kufa. In a report attributed to the Prophet, when he crosses the Euphrates and reaches Aqar Qufa, God removes faith from his heart; later relief arrives and frees the captives he holds from Baghdad and Kufa. Hudhayfa tells of two cities on an eastern river that divides them: one is burned by fire in the night, then the other is swallowed by the earth, and he reads this into the verse 'Ha Mim, Ayn Sin Qaf.'",
    "refs": [
      "884",
      "885",
      "886",
      "888",
      "887"
    ],
    "figures": [
      "sufyani",
      "abbasids",
      "abqa",
      "turks",
      "rum",
      "prophet"
    ],
    "places": [
      "baghdad",
      "kufa",
      "euphrates",
      "iraq",
      "damascus"
    ]
  },
  {
    "ch": 26,
    "ar": "يضم هذا الباب روايتين فقط. يقول كعب إن الكوفة آمنة من الخراب حتى تخرب مصر، ثم تعرك عرك الأديم، وبعدها تكون الملحمة العظمى. ويروي أرطاة بن المنذر أن السفياني يدخل الكوفة بعد وقعة قرقيسيا مع الترك والروم، فيأخذ أهلها أسرى ويقيم فيها ثماني عشرة ليلة يقسم أموالها، ويظهر بخراسان قوم يدعون إلى المهدي. ثم يبعث إلى المدينة فيأخذ قوما من آل محمد، فيخرج المهدي ومنصور هاربين إلى مكة، فإذا نزل جيش السفياني البيداء خسف بهم. ثم تقبل الرايات السود فيفر أصحاب السفياني من الكوفة، ويستنقذ قوم يقال لهم العصب ما في أيديهم من الأسرى، وتبعث الرايات السود بالبيعة إلى المهدي.",
    "en": "This chapter contains only two reports. Ka'b says Kufa is safe from ruin until Egypt is ruined; then Kufa will be ground down like leather, and after it comes the greatest battle. Arta ibn al-Mundhir relates that the Sufyani enters Kufa after the battle of Qarqisiya against the Turks and Byzantines, takes its people captive and stays eighteen nights dividing its wealth, while in Khurasan a group arises calling to the Mahdi. He then sends to Medina and seizes people of the family of Muhammad, so the Mahdi and Mansur flee to Mecca, and when the Sufyani's army camps at al-Bayda' the earth swallows it. Then the black banners arrive, the Sufyani's men flee Kufa, a band called al-'Usab frees the captives they hold, and the black banners send their pledge to the Mahdi.",
    "refs": [
      "892",
      "893"
    ],
    "figures": [
      "sufyani",
      "mahdi",
      "turks",
      "rum"
    ],
    "places": [
      "kufa",
      "mecca",
      "medina",
      "bayda",
      "qarqisiya"
    ]
  },
  {
    "ch": 27,
    "ar": "يميز هذا الباب بين رايات بني العباس السود ورايات سود أخرى تخرج بعدها من خراسان للمهدي. يقول محمد بن الحنفية إن أصحابها قلانسهم سود وثيابهم بيض، وعلى مقدمتهم رجل من تميم يقال له شعيب بن صالح، يهزمون أصحاب السفياني حتى ينزلوا بيت المقدس ويمهدون للمهدي سلطانه. ويروي ابن مسعود عن النبي صلى الله عليه وسلم أن أهل بيته يلقون بلاء حتى يأتي قوم من المشرق أصحاب رايات سود يدفعون الأمر إلى رجل من أهل بيته يملؤها عدلا، فمن أدركهم فليأتهم ولو حبوا على الثلج. وتصف روايات قائدهم بأنه شاب من بني هاشم به خال في كفه اليمنى أو في كتفه اليسرى، وتقول رواية إن هذه الرايات تنزل الكوفة ثم تبعث بالبيعة إلى المهدي إذا ظهر بمكة.",
    "en": "This chapter distinguishes the black banners of the Abbasids from other black banners that come after them from Khurasan for the Mahdi. Muhammad ibn al-Hanafiyya says their men wear black caps and white clothes, led by a man of Tamim named Shu'ayb ibn Salih; they defeat the Sufyani's men until they reach Jerusalem and prepare the way for the Mahdi's rule. Ibn Mas'ud relates from the Prophet that his family will suffer trials until a people with black banners comes from the East and hands authority to a man of his house who fills the earth with justice, so whoever lives to see them should join them even crawling over snow. Reports describe their leader as a young Hashimite with a mole on his right palm or, in another report, his left shoulder, and one says these banners settle in Kufa and send their pledge to the Mahdi when he appears in Mecca.",
    "refs": [
      "894",
      "895",
      "897",
      "901",
      "907",
      "909"
    ],
    "figures": [
      "mahdi",
      "sufyani",
      "abbasids",
      "hashimi",
      "prophet"
    ],
    "places": [
      "khurasan",
      "kufa",
      "mecca",
      "jerusalem",
      "mashriq"
    ]
  },
  {
    "ch": 28,
    "ar": "يروي هذا الباب أول انتكاس لأمر السفياني. ففي رواية منسوبة إلى علي أن خيل السفياني إذا بلغت الكوفة بعث في طلب أهل خراسان، فيخرج له الهاشمي برايات سود وعلى مقدمته شعيب بن صالح، فيلتقون بباب إصطخر في ملحمة عظيمة، فتظهر الرايات السود وتفر خيل السفياني، وعندها يتمنى الناس المهدي. ويذكر أبو جعفر وقعات أخرى بالري والمدائن وتخوم خراسان. لكن رواية لمشايخ من الشام تجعل الغلبة في النهاية للسفياني، فيهرب الهاشمي ويمضي شعيب مختفيا إلى بيت المقدس يمهد للمهدي. ويقول الوليد إن الهاشمي أخو المهدي لأبيه، وقال بعضهم ابن عمه.",
    "en": "This chapter tells of the first setback to the Sufyani's cause. In a report attributed to Ali, when the Sufyani's horsemen reach Kufa he sends them after the people of Khurasan; the Hashimi comes out against him with black banners and Shu'ayb ibn Salih at his vanguard, and they meet at the gate of Istakhr in a great battle: the black banners prevail, the Sufyani's horsemen flee, and people then long for the Mahdi. Abu Ja'far mentions further battles at al-Rayy, al-Mada'in and the borders of Khurasan. Yet a report from Syrian elders gives the final victory to the Sufyani: the Hashimi flees, and Shu'ayb goes secretly to Jerusalem to prepare for the Mahdi. Al-Walid says the Hashimi is the Mahdi's half-brother through his father, while others say his cousin.",
    "refs": [
      "912",
      "913",
      "915",
      "916",
      "914"
    ],
    "figures": [
      "sufyani",
      "hashimi",
      "mahdi",
      "umayyads"
    ],
    "places": [
      "khurasan",
      "istakhr",
      "kufa",
      "jerusalem",
      "rayy"
    ]
  },
  {
    "ch": 29,
    "ar": "يروي هذا الباب أن السفياني يكتب إلى قائده الذي دخل الكوفة أن يسير إلى الحجاز، فيدخل المدينة وينزل بقريش والأنصار وبني هاشم بلاء شديدا. وفي روايات منسوبة إلى علي أن من قدروا عليه من آل محمد صلى الله عليه وسلم يؤخذ، فيهرب المهدي ومعه رجل يسمى المبيض من المدينة إلى مكة، فيلحقان بحرم الله وأمنه. ويقول كعب إن النفس الزكية تصاب يومئذ، ويصف أبو هريرة وقعة بالمدينة تكون وقعة الحرة إلى جانبها كضربة سوط. وتروي روايتان عن ابن عباس وغيره خبر نفر من بني هاشم يلجؤون إلى مكة ثم إلى جبال الطائف، ثم يغلبون على مكة، ويقيمون بها حتى يخسف بالجيش.",
    "en": "This chapter relates that the Sufyani writes to his commander who has entered Kufa, ordering him to march on the Hijaz; he enters Medina and brings great affliction on Quraysh, the Ansar and the Banu Hashim. In reports attributed to Ali, those of the Prophet's family who can be caught are seized, and the Mahdi, with a man called al-Mubayyid, flees from Medina to Mecca and reaches the safety of God's sanctuary. Ka'b says the Pure Soul falls at that time, and Abu Hurayra describes a battle in Medina beside which the battle of al-Harra would be like a single lash. Two reports, from Ibn Abbas and another narrator, tell of a band of Hashimites who take refuge in Mecca, then in the mountains of Ta'if, then gain control of Mecca and remain there until the army is swallowed by the earth.",
    "refs": [
      "922",
      "923",
      "925",
      "926",
      "927",
      "932"
    ],
    "figures": [
      "sufyani",
      "mahdi",
      "hashimi"
    ],
    "places": [
      "medina",
      "mecca",
      "taif",
      "kufa",
      "hijaz"
    ]
  },
  {
    "ch": 30,
    "ar": "يروي هذا الباب الخسف بالجيش الذي يبعثه السفياني نحو مكة، ويجعله علامة على خروج المهدي. ففي رواية ابن عباس ينزل الجيش البيداء في ليلة مقمرة، فيراهم راع ثم يعود فلا يجد أحدا، إلا قطيفة غاب بعضها في الأرض، فيبشر صاحب مكة فيقول: هذه العلامة التي كنتم تخبرون. وتختلف الروايات في عدد الجيش، فهو سبعون ألفا عليهم رجل من قيس في رواية، واثنا عشر ألفا عند كعب. وتختلف كذلك فيمن ينجو: رجلان من كلب اسمهما وبر ووبير تحول وجوههما إلى أقفيتهما، أحدهما يبشر المهدي والآخر ينذر السفياني، وفي روايات أخرى رجل واحد.",
    "en": "This chapter tells of the earth swallowing the army the Sufyani sends toward Mecca, and makes it a sign of the Mahdi's emergence. In the report of Ibn Abbas the army camps at al-Bayda' on a moonlit night; a shepherd sees them, comes back to find no one, only a blanket half sunk into the ground, and brings the news to the lord of Mecca, who says: this is the sign you were told of. The reports differ on the army's size: seventy thousand led by a man of Qays in one report, twelve thousand according to Ka'b. They also differ on who survives: two men of Kalb named Wabr and Wubayr with their faces turned to their backs, one bringing the news to the Mahdi and the other warning the Sufyani, or in other reports a single man.",
    "refs": [
      "933",
      "934",
      "937",
      "943",
      "941",
      "947"
    ],
    "figures": [
      "sufyani",
      "mahdi",
      "kalb",
      "prophet"
    ],
    "places": [
      "bayda",
      "mecca",
      "medina",
      "sham"
    ]
  },
  {
    "ch": 31,
    "ar": "يجمع هذا الباب علامات أخرى تسبق ظهور المهدي. فيروي عبد الله بن عمرو أن الخسف بجيش في البيداء علامة خروجه، وفي رواية أن السفياني والمهدي يخرجان كفرسي رهان، فيغلب كل منهما على ما يليه. وتذكر روايات أن المهدي لا يخرج حتى يهلك من كل تسعة سبعة، أو حتى يفنى ثلث الناس ويموت ثلث ويبقى ثلث. وفي حديث منسوب إلى النبي صلى الله عليه وسلم ينحسر الفرات عن جبل من ذهب يتقاتل عليه الناس، وتختلف الروايات في مدة الفتنة الرابعة بين اثني عشر عاما وثمانية عشر. ويضيف عمار بن ياسر من العلامات انسياب الترك، وخسفا بغربي مسجد دمشق، وخروج أهل المغرب إلى مصر.",
    "en": "This chapter gathers further signs said to precede the Mahdi's appearance. 'Abd Allah ibn 'Amr reports that an army swallowed by the earth at al-Bayda' is the sign of his coming, and another report says the Sufyani and the Mahdi rise like two racehorses, each prevailing over the land nearest him. Some reports say the Mahdi will not appear until seven of every nine people perish, or until a third fall, a third die and a third remain. In a hadith attributed to the Prophet, the Euphrates uncovers a mountain of gold over which people fight; reports differ on whether the fourth trial lasts twelve or eighteen years. 'Ammar ibn Yasir adds the Turks pouring in, a sinking of the ground west of the Damascus mosque, and the people of the Maghrib marching on Egypt.",
    "refs": [
      "950",
      "953",
      "958",
      "959",
      "963",
      "972"
    ],
    "figures": [
      "mahdi",
      "sufyani",
      "turks",
      "prophet"
    ],
    "places": [
      "bayda",
      "euphrates",
      "damascus",
      "egypt",
      "maghrib"
    ]
  },
  {
    "ch": 32,
    "ar": "يدور هذا الباب حول النداء من السماء الذي يسبق ظهور المهدي. فيروي سعيد بن المسيب أن فتنة تبدأ كلعب الصبيان، كلما سكنت من جانب ثارت من جانب، ولا تنتهي حتى ينادي مناد من السماء: ألا إن أميركم فلان، ويطلع كف في السماء. وفي روايات أن مناديا من الأرض يكذبه ليلبس على الناس، وهو صوت الشيطان، وأن الصوت الأول هو الصادق. وفي حديث منسوب إلى النبي صلى الله عليه وسلم أن النداء يكون في المحرم، ويقول عمار إنه يقع بعد أن تصاب النفس الزكية، وإن المنادى به هو المهدي. ويذكر أرطاة أن الناس يقتتلون بعد ذلك في منى وعرفات حتى لا يبقى من أنصار الحق إلا عدة أهل بدر.",
    "en": "This chapter centers on the call from heaven that precedes the Mahdi. Sa'id ibn al-Musayyib says a trial will begin like children's play, calming on one side only to flare up on another, and will not end until a caller cries from the sky, 'Your commander is so-and-so,' and a hand appears in the heavens. Other reports say a caller from the earth contradicts him to confuse people; that is the voice of Satan, while the first voice is the true one. A hadith attributed to the Prophet places the call in Muharram, and 'Ammar says it comes after the Pure Soul is struck down, and that the one named is the Mahdi. Artat adds that people then fight at Mina and 'Arafat until only the number of the men of Badr remain among the supporters of the truth.",
    "refs": [
      "973",
      "974",
      "975",
      "980",
      "981",
      "985"
    ],
    "figures": [
      "mahdi",
      "sufyani",
      "prophet"
    ],
    "places": [
      "mecca"
    ]
  },
  {
    "ch": 33,
    "ar": "يصف هذا الباب بيعة المهدي في مكة. ففي روايات منسوبة إلى النبي صلى الله عليه وسلم تتحازب القبائل في ذي القعدة، وينهب الحاج في ذي الحجة، وتقع ملحمة بمنى، ثم يؤتى برجل كاره للأمر فيبايع بين الركن والمقام، ويبايعه عدد أهل بدر. ويقول عبد الله بن عمرو إن الناس يجدونه ملصقا وجهه بالكعبة يبكي فيبايعونه كرها. وفي رواية ابن مسعود يأتي سبعة علماء من آفاق شتى، فيفلت منهم إلى المدينة ثم يعود إلى مكة، حتى يبايعوه وجيش السفياني متوجه إليهم. وتختلف الروايات في عدد أنصاره بين ثلاثمئة وثلاثة عشر وثلاثمئة وخمسة عشر، وفي رواية أبي جعفر تبعث إليه الرايات السود بالبيعة من الكوفة.",
    "en": "This chapter describes the pledge to the Mahdi at Mecca. In reports attributed to the Prophet, the tribes form factions in Dhu al-Qa'da, the pilgrims are plundered in Dhu al-Hijja and a great battle breaks out at Mina; then a reluctant man is brought and pledged between the Corner and the Station by a number equal to the men of Badr. 'Abd Allah ibn 'Amr says they find him pressing his face to the Ka'ba and weeping, and pledge him against his will. In Ibn Mas'ud's account seven scholars come from distant lands; he slips away to Medina and back to Mecca until they pledge him as the Sufyani's army advances on them. Reports put his supporters at 313 or 315 men, and in Abu Ja'far's account the black banners send their pledge from Kufa.",
    "refs": [
      "986",
      "987",
      "990",
      "999",
      "1000"
    ],
    "figures": [
      "mahdi",
      "sufyani",
      "hashimi",
      "prophet"
    ],
    "places": [
      "mecca",
      "medina",
      "kufa",
      "hijaz",
      "sham"
    ]
  },
  {
    "ch": 34,
    "ar": "يروي هذا الباب مسير المهدي من مكة إلى الشام بعد الخسف بالجيش في البيداء. ففي روايات منسوبة إلى علي يخرج في اثني عشر ألفا إن قلوا أو خمسة عشر ألفا إن كثروا، شعارهم أمت أمت، ولا يلقاه عدو إلا هزمه. ويبايعه السفياني أولا، ثم تلومه قبيلة كلب، وهم أخواله، فيستقيله البيعة ويقاتله، فيهزمه المهدي، فيقال: الخائب من خاب يوم نهب كلب. وينزل المهدي بيت المقدس وتنقل إليه الخزائن، ويدخل العرب والعجم والروم في طاعته. وتختلف الروايات في مكان نهاية السفياني، فبعضها يجعلها في بيت المقدس وبعضها عند دمشق، وتذكر رواية أرطاة سباقا نحو الشام بينه قادما من الكوفة والمهدي قادما من مكة.",
    "en": "This chapter tells of the Mahdi's march from Mecca to Syria after the army is swallowed at al-Bayda'. In reports attributed to 'Ali he sets out with twelve thousand men, or fifteen thousand at most, their watchword 'Amit, amit,' and no enemy meets him without being routed. The Sufyani first gives him allegiance, but the tribe of Kalb, his maternal kin, reproach him; he withdraws his pledge and fights, and the Mahdi defeats him, so that it is said: the loser is he who misses the spoils of Kalb. The Mahdi settles in Jerusalem, the treasuries are brought to him, and Arabs, non-Arabs and the Byzantines enter his obedience. Reports differ on where the Sufyani meets his end, some placing it in Jerusalem and others at Damascus, and Artat describes a race toward Syria between him, coming from Kufa, and the Mahdi, coming from Mecca.",
    "refs": [
      "1002",
      "1005",
      "1008",
      "1009",
      "1012",
      "1020"
    ],
    "figures": [
      "mahdi",
      "sufyani",
      "kalb",
      "rum"
    ],
    "places": [
      "jerusalem",
      "sham",
      "mecca",
      "damascus",
      "kufa"
    ]
  },
  {
    "ch": 35,
    "ar": "يصف هذا الباب سيرة المهدي وعدله ورخاء زمانه. ففي أحاديث منسوبة إلى النبي صلى الله عليه وسلم يحثو المال حثيا لا يعده، ويملأ الأرض عدلا كما ملئت جورا، وترسل السماء مطرها وتخرج الأرض نباتها. ويروى أن رجلا يأخذ من بيت المال ما شاء ثم يرى الناس شباعا فيندم ويرده، فيقال له: إنا نعطي ولا نأخذ. ويقول كعب إنه يستخرج تابوت السكينة والتوراة والإنجيل من غار بأنطاكية، وفي رواية أخرى يظهر التابوت من بحيرة طبرية، فيسلم كثير من اليهود. ويقول كعب إن المرأة تحج في زمانه مع نسوة لا رجل معهن، وتفرق روايات بينه وبين عمر بن عبد العزيز الذي لم يستكمل العدل كله.",
    "en": "This chapter describes the Mahdi's conduct, his justice and the plenty of his age. In hadiths attributed to the Prophet he scatters wealth by handfuls without counting it and fills the earth with justice as it had been filled with tyranny, while the sky pours its rain and the earth brings forth its plants. One report tells of a man who takes what he wishes from the treasury, then sees everyone satisfied, regrets it and tries to return it, only to be told: we give, we do not take back. Ka'b says the Mahdi brings out the Ark of Tranquility, with the Torah and the Gospel, from a cave at Antioch; another report has the Ark appear from Lake Tiberias, and many Jews embrace Islam. Ka'b adds that a woman could make the pilgrimage with other women and no man, and some reports set him apart from 'Umar ibn 'Abd al-'Aziz, whose justice was not complete.",
    "refs": [
      "1022",
      "1030",
      "1033",
      "1038",
      "1039",
      "1050"
    ],
    "figures": [
      "mahdi",
      "prophet"
    ],
    "places": [
      "antioch",
      "tiberias",
      "jerusalem"
    ]
  },
  {
    "ch": 36,
    "ar": "يجمع هذا الباب أوصاف المهدي. ففي أحاديث منسوبة إلى النبي صلى الله عليه وسلم هو أقنى الأنف أجلى الجبين، وفي رواية أبي الطفيل في لسانه ثقل، فإذا أبطأ عليه الكلام ضرب فخذه اليسرى بيده اليمنى، واسمه كاسم النبي واسم أبيه كاسم أبيه. وفي رواية منسوبة إلى علي يولد في المدينة ويهاجر إلى بيت المقدس، كث اللحية أكحل العينين، في وجهه خال، ويخرج براية النبي صلى الله عليه وسلم. وتختلف الروايات في سنه اختلافا كبيرا: فهو شاب عند ابن عباس، وابن ثماني عشرة سنة في رواية، وابن أربعين في أخرى، وبين الثلاثين والأربعين عند علي، وابن إحدى أو اثنتين وخمسين عند كعب، وابن ستين عند أرطاة.",
    "en": "This chapter gathers descriptions of the Mahdi. In hadiths attributed to the Prophet he has an aquiline nose and a broad, clear forehead; in Abu al-Tufayl's report his speech is heavy, and when words come slowly he strikes his left thigh with his right hand, and his name matches the Prophet's and his father's name the Prophet's father's. A report attributed to 'Ali says he is born in Medina and emigrates to Jerusalem, with a thick beard, dark-lined eyes and a mole on his face, and comes out with the Prophet's banner. Reports differ widely on his age: a young man for Ibn 'Abbas, eighteen in one report, forty in another, between thirty and forty for 'Ali, fifty-one or fifty-two for Ka'b, and sixty for Artat.",
    "refs": [
      "1063",
      "1066",
      "1069",
      "1072",
      "1073",
      "1075"
    ],
    "figures": [
      "mahdi",
      "prophet"
    ],
    "places": [
      "medina",
      "jerusalem",
      "hijaz",
      "damascus"
    ]
  },
  {
    "ch": 37,
    "ar": "باب قصير يدور حول اسم المهدي. ففي أحاديث منسوبة إلى النبي صلى الله عليه وسلم أن اسمه يواطئ اسم النبي، واسم أبيه يواطئ اسم أبيه. ويذكر أحد الرواة أنه سمع الحديث غير مرة دون ذكر اسم الأب، فتختلف ألفاظ الروايات في هذه الزيادة. وفي رواية أخرى أن اسم المهدي محمد، أو أنه اسم نبي، ويقول أبو ثمامة إنه يعرف اسمه واسم أبيه واسم أمه، دون أن يذكرها.",
    "en": "A short chapter on the Mahdi's name. In hadiths attributed to the Prophet his name matches the Prophet's name and his father's name matches the Prophet's father's. One narrator notes that he heard the hadith more than once without the father's name, so the wordings differ on that addition. Another report says the Mahdi's name is Muhammad, or the name of a prophet, and Abu Thumama claims to know his name, his father's name and his mother's name, without stating them.",
    "refs": [
      "1076",
      "1078",
      "1079",
      "1081"
    ],
    "figures": [
      "mahdi",
      "prophet"
    ],
    "places": []
  },
  {
    "ch": 38,
    "ar": "يتناول هذا الباب نسب المهدي، وأكثر رواياته تجعله من قريش ثم من بني هاشم من ولد فاطمة، وفي أحاديث منسوبة إلى النبي صلى الله عليه وسلم أنه رجل من أهل بيته وعترته. لكن الروايات تختلف في التفاصيل: ففي بعضها أنه من ولد الحسين يخرج من قبل المشرق، وفي رواية عن علي أنه من صلب الحسن، ويقول كعب مرة إنه من ولد العباس ومرة إنه من ولد فاطمة. ويرى بعض الرواة أن عمر بن عبد العزيز كان مهديا، ويروى عن الحسن أن المهدي هو عيسى بن مريم، بينما يقول عبد الله بن عمرو إن عيسى ينزل على المهدي ويصلي خلفه.",
    "en": "This chapter concerns the Mahdi's lineage. Most of its reports make him a man of Quraysh, then of Banu Hashim, from the descendants of Fatima, and hadiths attributed to the Prophet call him a man of his household and kin. Yet the details differ: some reports make him a descendant of al-Husayn coming from the East, one from 'Ali traces him to al-Hasan, and Ka'b says once that he descends from al-'Abbas and once from Fatima. Some narrators held that 'Umar ibn 'Abd al-'Aziz was a mahdi, and al-Hasan is reported to say the Mahdi is Jesus son of Mary, whereas 'Abd Allah ibn 'Amr says Jesus descends upon the Mahdi and prays behind him.",
    "refs": [
      "1082",
      "1083",
      "1095",
      "1103",
      "1105",
      "1108"
    ],
    "figures": [
      "mahdi",
      "prophet",
      "isa",
      "abbasids"
    ],
    "places": [
      "mashriq"
    ]
  },
  {
    "ch": 39,
    "ar": "يجمع هذا الباب الروايات في مدة حكم المهدي، وهي متفاوتة تفاوتا كبيرا. ففي أحاديث منسوبة إلى النبي صلى الله عليه وسلم يعيش بعد أن يملك سبع سنين أو ثماني أو تسعا، وفي بعضها سبعا ثم يموت. وفي رواية أنه يملك سبع سنين وشهرين وأياما. أما الروايات غير النبوية فتطيل المدة: أربع عشرة سنة عند الزهري، وثلاثون عند ضمرة بن حبيب، وتسع وثلاثون عند صباح، وثلاثون أو أربعون في رواية عن علي، وأربعون أو أربع وعشرون عند دينار بن دينار.",
    "en": "This chapter collects the reports on how long the Mahdi rules, and they vary greatly. In hadiths attributed to the Prophet he lives seven, eight or nine years after taking power, and in some simply seven years before he dies. One report gives seven years, two months and some days. The non-prophetic reports stretch the span: fourteen years for al-Zuhri, thirty for Damra ibn Habib, thirty-nine for Sabbah, thirty or forty in a report from 'Ali, and forty or twenty-four for Dinar ibn Dinar.",
    "refs": [
      "1121",
      "1127",
      "1128",
      "1130",
      "1132",
      "1133"
    ],
    "figures": [
      "mahdi",
      "prophet"
    ],
    "places": []
  },
  {
    "ch": 40,
    "ar": "يروي هذا الباب ما يكون بعد موت المهدي، وتتعدد فيه السلاسل وتتعارض. فيقول دينار بن دينار إن الأمر يصير بعده هرجا حتى يخرج الدجال، ويقول كعب إنه يليه رجل من أهل بيته شره أكثر من خيره. وتكثر الروايات عن خليفة من قريش أو من بني هاشم ينزل بيت المقدس فيتجبر ويخرج أهل اليمن من الشام، فيسمعون نداء يدعوهم إلى مبايعة رجل منهم، فيهزمونه وتفنى قريش. وفي حديث منسوب إلى النبي صلى الله عليه وسلم يأتي بعد المهدي القحطاني وما هو دونه، وعلى يد هذا اليماني تفتح مدينة الروم. ويختلف ترتيب الحكام، ففي رواية سليمان بن عيسى يأتي المنصور ثم رجل من الموالي ثم مهدي ثان يفتح القسطنطينية ويسلم الملك إلى عيسى بن مريم.",
    "en": "This chapter tells what follows the Mahdi's death, and its sequences are many and conflicting. Dinar ibn Dinar says affairs turn to chaos after him until the Dajjal emerges, while Ka'b says a man of his household succeeds him whose evil outweighs his good. Many reports describe a caliph of Quraysh or of Banu Hashim who settles in Jerusalem, grows tyrannical and drives the Yemenis out of Syria; a voice then calls them to pledge one of their own, they defeat him, and Quraysh perish. In a hadith attributed to the Prophet the Qahtani comes after the Mahdi and is no less than him, and by this Yemeni's hand the city of Rum is conquered. The order of rulers differs: Sulayman ibn 'Isa lists al-Mansur, then a ruler from the clients, then a second Mahdi who conquers Constantinople and hands rule to Jesus son of Mary.",
    "refs": [
      "1134",
      "1135",
      "1146",
      "1178",
      "1181",
      "1190"
    ],
    "figures": [
      "mahdi",
      "qahtani",
      "prophet",
      "dajjal",
      "rum",
      "isa"
    ],
    "places": [
      "jerusalem",
      "yemen",
      "sham",
      "palestine",
      "constantinople"
    ]
  },
  {
    "ch": 41,
    "ar": "يدور هذا الباب حول غزوة الهند. ففي أحاديث منسوبة إلى النبي صلى الله عليه وسلم يغزو قوم من أمته الهند فيفتح الله عليهم حتى يأتوا بملوكها مغلولين في السلاسل، ويغفر لهم، ثم يعودون إلى الشام فيجدون عيسى بن مريم فيها. ويتمنى أبو هريرة أن يدرك هذه الغزوة. ويقول كعب إن ملكا في بيت المقدس يبعث الجيش إلى الهند فيأخذ كنوزها حلية لبيت المقدس، ويبقى الجيش هناك حتى خروج الدجال. ويضم الباب أيضا قوائم متباينة للخلفاء بعد المهدي، منها رواية أرطاة: رجل من قحطان عشرين سنة، ثم رجل من أهل البيت يفتح مدينة قيصر، وفي زمانه يخرج الدجال وينزل عيسى. وتنسب رواية أخرى الغزوة إلى الخليفة اليماني، فيبقى ترتيب هذه الشخصيات غير متفق عليه.",
    "en": "This chapter centers on the campaign to India. In hadiths attributed to the Prophet a band of his community raids India, God grants them victory until they bring its kings in chains, their sins are forgiven, and they return to Syria to find Jesus son of Mary there. Abu Hurayra longs to take part in that campaign. Ka'b says a king in Jerusalem sends the army to India, takes its treasures to adorn Jerusalem, and the army remains there until the Dajjal emerges. The chapter also holds differing lists of the caliphs after the Mahdi, such as Artat's: a man of Qahtan for twenty years, then a man of the Prophet's house who conquers Caesar's city, in whose time the Dajjal appears and Jesus descends. Another report links the campaign to the Yemeni caliph, so the order of these figures remains unsettled.",
    "refs": [
      "1202",
      "1204",
      "1214",
      "1215",
      "1236",
      "1238"
    ],
    "figures": [
      "prophet",
      "isa",
      "dajjal",
      "mahdi",
      "qahtani"
    ],
    "places": [
      "hind",
      "sham",
      "jerusalem",
      "constantinople"
    ]
  },
  {
    "ch": 42,
    "ar": "يخص هذا الباب مدينة حمص في ولاية القحطاني. فيقول كعب إن قبائل قضاعة تقتتل مع حمير وأهل اليمن في حمص، حتى تهدم الدور حول المسجد والأسواق لتتسع صفوف القتال، وتأتي قضاعة أمداد من جهة الفرات. ويذكر كعب أن القتال يبلغ سوق الرستن، ثم يخرج ملك على دابة شهباء فيحجز بين الفريقين فينصرفون قليلين نادمين. ويروي حريز بن عثمان أنهم كانوا يسمعون بهذا في زمن يزيد بن عبد الملك، فلما بنيت الحوانيت في سوق حمص رأوا فيها تصديق الخبر. ويختم الباب برؤيا منام لبقية يرى فيها النبي صلى الله عليه وسلم يأمر بالاستعداد لنزول عيسى بن مريم.",
    "en": "This chapter concerns Homs during the reign of the Qahtani. Ka'b says the tribes of Quda'a fight Himyar and the Yemenis in Homs until the houses around the mosque and the markets are torn down to widen the battle lines, and reinforcements reach Quda'a from the direction of the Euphrates. He adds that the fighting reaches the Rastan market, then a king on a grey mount comes between the two sides, and they part, few and remorseful. Hariz ibn 'Uthman says they heard this in the days of Yazid ibn 'Abd al-Malik, and when shops were later built in the Homs market they took it as confirmation. The chapter closes with Baqiyya's dream in which the Prophet urges people to prepare for the descent of Jesus son of Mary.",
    "refs": [
      "1240",
      "1241",
      "1243",
      "1244",
      "1249"
    ],
    "figures": [
      "qahtani",
      "kalb",
      "isa"
    ],
    "places": [
      "homs",
      "euphrates",
      "sham"
    ]
  },
  {
    "ch": 43,
    "ar": "يعد هذا الباب من أطول أبواب الكتاب، ويروي الملحمة الكبرى مع الروم وفتح القسطنطينية. ففي حديث منسوب إلى النبي صلى الله عليه وسلم يكون بين المسلمين والروم صلح يغزون فيه معا عدوا، ثم يختلفون على الغنائم ويرفع الروم الصليب فيكسره مسلم، فيغدر الروم ويأتون في ثمانين راية تحت كل راية اثنا عشر ألفا، ويحرقون سفنهم على سواحل الشام ويغلبون عليها إلا دمشق. ويلتقي الجمعان في الأعماق، فيفر ثلث ويستشهد ثلث وينصر الله الثلث الباقي ويمدهم بالملائكة. ثم يسير المسلمون إلى القسطنطينية فيسقط سورها بالتكبير، ويأتيهم خبر كاذب بخروج الدجال، ثم يخرج حقا وينزل عيسى بن مريم. وتضيف روايات كعب وأرطاة ملاحم في عكا وحمص وفرار أهل حمص نحو دمشق، وتختلف في أعداد الجيوش وترتيب الوقائع.",
    "en": "This is one of the book's longest chapters, telling of the great battle with the Byzantines and the conquest of Constantinople. In a hadith attributed to the Prophet, Muslims and Byzantines make a truce and raid a common enemy together, then quarrel over the spoils; the Byzantines raise the cross, a Muslim breaks it, and they betray the truce, coming with eighty banners of twelve thousand men each, burning their ships on the Syrian coast and seizing the land except Damascus. The armies meet at al-A'maq: a third flee, a third fall as martyrs, and God grants victory to the remaining third, aiding them with angels. The Muslims then march on Constantinople and its walls collapse at their cry of God is greatest; a false report of the Dajjal reaches them, then he truly emerges and Jesus son of Mary descends. Reports from Ka'b and Artat add battles at Acre and Homs and the flight of the people of Homs toward Damascus, and they differ over army sizes and the order of events.",
    "refs": [
      "1252",
      "1254",
      "1261",
      "1283",
      "1300",
      "1302"
    ],
    "figures": [
      "rum",
      "prophet",
      "dajjal",
      "isa"
    ],
    "places": [
      "amaq",
      "constantinople",
      "sham",
      "homs",
      "damascus"
    ]
  },
  {
    "ch": 44,
    "ar": "يجمع هذا الباب روايات كثيرة عن الملحمة الكبرى مع الروم وفتح القسطنطينية. ففي روايات منسوبة إلى النبي صلى الله عليه وسلم تكون بين المسلمين والروم هدنة ثم يغدرون، فيأتون تحت ثمانين راية تحت كل راية اثنا عشر ألفا، وفي روايات أخرى أن أول الملاحم رجل من بني أمية بمصر يفر إلى الروم فيأتي بهم. وتلتقي الجيوش في أعماق أنطاكية، فيسقط ثلث المسلمين وينهزم ثلث ويثبت ثلث فينصره الله، ويأتيهم المدد من أهل اليمن. ثم يسيرون إلى القسطنطينية فتسقط أسوارها بالتكبير، وبينما يقتسمون الغنائم يأتيهم صريخ كاذب بخروج الدجال. وتختلف الروايات في المدة بين الفتح وخروجه الحقيقي: سبع سنين في رواية، وسبعة أشهر في أخرى.",
    "en": "This chapter gathers many reports on the great battle with the Byzantines and the conquest of Constantinople. In reports attributed to the Prophet, a truce between the Muslims and the Rum ends in betrayal, and the Rum march under eighty banners with twelve thousand men beneath each; other reports say the first of the great battles begins when an Umayyad man in Egypt flees to the Byzantines and leads them against the Muslims. The armies meet at al-A'maq near Antioch: a third of the Muslims fall, a third flee, and a third stand firm and are granted victory, reinforced by men from Yemen. They then march on Constantinople, whose walls collapse at their cries of 'God is greatest', and while they share the spoils a false cry announces that the Dajjal has appeared. The reports differ on the gap between the conquest and his real emergence: seven years in one, seven months in another.",
    "refs": [
      "1396",
      "1358",
      "1379",
      "1352",
      "1320",
      "1407"
    ],
    "figures": [
      "prophet",
      "rum",
      "umayyads",
      "dajjal",
      "isa",
      "mahdi",
      "sufyani",
      "kalb",
      "turks",
      "hashimi",
      "habasha"
    ],
    "places": [
      "amaq",
      "constantinople",
      "rome",
      "sham",
      "acre"
    ]
  },
  {
    "ch": 45,
    "ar": "يتناول هذا الباب ملحمة الإسكندرية حين يأتي الروم من البحر. ويروي عبد الله بن عمرو أن الروم يعدون سبعمائة سفينة تأتي من جهة المغرب لا من جهة قبرص، وعلى الإسكندرية يومئذ رجل من قريش يسمى «أحيمق قريش» لأنه يفرق خيله، فيشتد القتال حتى سوق الحيتان، ثم تأتي راية مددا للمسلمين فيفر الروم إلى سفنهم، وتردهم ريح عاصفة فتتحطم مراكبهم. ومن علاماتها أن يهرب دهقانان من دهاقين العرب إلى الروم. وتذكر الروايات للإسكندرية ملحمتين صغرى وكبرى، لكنها تختلف في علامة كل منهما وعدد سفنهما، ومن تلك العلامات انحسار البحر عن المنارة وظهور كنوز ذي القرنين.",
    "en": "This chapter is about the battle of Alexandria, when the Byzantines come by sea. 'Abd Allah ibn 'Amr relates that the Rum prepare seven hundred ships that arrive from the west rather than from Cyprus. Alexandria is then governed by a man of Quraysh, called 'the little fool of Quraysh' because he scatters his cavalry, and the fighting presses back as far as the fish market until a banner arrives to reinforce the Muslims; the Byzantines flee to their ships, and a violent wind drives them back and wrecks their fleet. One of its signs is that two Arab landlords flee to the Byzantines. The reports speak of two battles at Alexandria, a lesser and a greater, but they disagree on the sign and the number of ships for each; among those signs are the sea drawing back from the lighthouse and the treasures of Dhu al-Qarnayn coming to light.",
    "refs": [
      "1432",
      "1442",
      "1434",
      "1430",
      "1443",
      "1439"
    ],
    "figures": [
      "rum"
    ],
    "places": [
      "alexandria",
      "egypt"
    ]
  },
  {
    "ch": 46,
    "ar": "يجمع هذا الباب تحذيرات النبي صلى الله عليه وسلم من الدجال كما يرويها الكتاب. ففي خطبه أنه لم تكن فتنة منذ خلق آدم أعظم من فتنته، وأن كل نبي أنذر قومه منه، وأنه أعور والله ليس بأعور، مكتوب بين عينيه «كافر» يقرؤه كل مؤمن. ويوصي من لقيه أن يقرأ فواتح سورة الكهف، ويقول إن خرج وهو فيهم فهو حجيجه، وإلا فكل امرئ حجيج نفسه. وفي روايات أنه يسبقه أكثر من سبعين دجالا وكذابون آخرون، ويرتب وهب بن منبه الآيات هكذا: الروم ثم الدجال ثم يأجوج ومأجوج ثم عيسى ابن مريم، وهو ترتيب يخالف روايات أخرى في الكتاب.",
    "en": "This chapter gathers the Prophet's warnings about the Dajjal as the book reports them. In his sermons he says there has been no trial since the creation of Adam greater than the Dajjal's, that every prophet warned his people of him, and that he is one-eyed while God is not one-eyed, with the word 'unbeliever' written between his eyes for every believer to read. He tells whoever meets him to recite the opening verses of the chapter of the Cave, and says that if the Dajjal comes while he is among them he will contend with him on their behalf; otherwise each person must contend for himself. Other reports say more than seventy lesser deceivers and other false claimants will come before him. Wahb ibn Munabbih orders the signs as the Byzantines, then the Dajjal, then Gog and Magog, then Jesus son of Mary, an order that differs from other reports in the book.",
    "refs": [
      "1446",
      "1454",
      "1455",
      "1456",
      "1453",
      "1452"
    ],
    "figures": [
      "prophet",
      "dajjal",
      "rum",
      "yajuj",
      "isa"
    ],
    "places": []
  },
  {
    "ch": 47,
    "ar": "يجمع هذا الباب علامات تسبق خروج الدجال. وأشهرها أنه يأتي بعد فتح القسطنطينية، حين يبلغ الفاتحين وهم يقتسمون الغنائم خبر كاذب بخروجه. وتختلف الروايات في المدة: ففي حديث منسوب إلى النبي صلى الله عليه وسلم بين الملحمة والفتح ست سنين ويخرج في السابعة، وفي أخرى أن الملحمة والفتح وخروجه في سبعة أشهر، وفي ثالثة قدر حمل امرأة. ومن العلامات ثلاث سنين تمسك فيها السماء ثلث مطرها ثم ثلثيه ثم كله فتهلك البهائم، وسنوات خداعة يصدق فيها الكاذب ويكذب الصادق، وجفاف الأنهار ونزول مذحج وهمدان قنسرين، وانقسام الناس إلى فسطاطين: فسطاط إيمان وفسطاط نفاق.",
    "en": "This chapter collects the signs that come before the Dajjal. The best known is that he comes after the conquest of Constantinople, when a false report of his emergence reaches the conquerors as they divide the spoils. The reports differ on the timing: in one attributed to the Prophet, six years pass between the great battle and the conquest and he appears in the seventh; in another, the battle, the conquest and his emergence all fall within seven months; in a third, within the span of a woman's pregnancy. Among the signs are three years in which the sky holds back a third of its rain, then two thirds, then all of it, until the livestock perish; deceptive years in which the liar is believed and the truthful is doubted; rivers drying up and the tribes of Madhhij and Hamdan settling in Qinnasrin; and people splitting into two camps, one of faith and one of hypocrisy.",
    "refs": [
      "1478",
      "1474",
      "1477",
      "1481",
      "1470",
      "1483"
    ],
    "figures": [
      "prophet",
      "dajjal",
      "isa"
    ],
    "places": [
      "constantinople",
      "qinnasrin",
      "sham",
      "euphrates"
    ]
  },
  {
    "ch": 48,
    "ar": "يعرض هذا الباب أقوالا متباينة في موضع خروج الدجال. ففي حديث منسوب إلى النبي صلى الله عليه وسلم أنه يخرج من خلة بين الشام والعراق، ويقول أبو هريرة إنه من قرية بالعراق، ويحدد عبد الله بن عمرو أرضا كثيرة السباخ تسمى كوثى. وتنسب إلى أبي بكر روايتان: أنه يخرج من مرو من يهوديتها، أو من خراسان. أما كعب فيقول إن مولده بقرية في مصر تسمى قوس، وإن حية تتعلق به عند ساحل البحر ثم يخرج بعد فتح القسطنطينية. وفي رواية أنه ابن صائد الذي ولد بالمدينة، وفي أخرى أنه ليس إنسانا بل شيطان.",
    "en": "This chapter sets out widely differing views on where the Dajjal will come from. In a report attributed to the Prophet, he emerges from a tract between Syria and Iraq; Abu Hurayra says from a village in Iraq, and 'Abd Allah ibn 'Amr names a salt-marsh land called Kutha. Two sayings are credited to Abu Bakr: that he comes out of Merv, from its Jewish quarter, or out of Khurasan. Ka'b says he is born in a village in Egypt called Qaws, and that a serpent clings to him by the seashore before he emerges, after the conquest of Constantinople. One report identifies him with Ibn Sa'id, born in Medina, while another holds that he is not a human being at all but a devil.",
    "refs": [
      "1491",
      "1504",
      "1495",
      "1497",
      "1498",
      "1499"
    ],
    "figures": [
      "prophet",
      "dajjal"
    ],
    "places": [
      "iraq",
      "khurasan",
      "merv",
      "egypt",
      "sham"
    ]
  },
  {
    "ch": 49,
    "ar": "يصف هذا الباب سيرة الدجال وفتنته كما ترويها أحاديث منسوبة إلى النبي صلى الله عليه وسلم وأقوال كعب وغيره. فهو يدعي النبوة ثم الربوبية، ومعه جنة ونار، فناره جنة وجنته نار، ويأمر السماء فتمطر لمن صدقه، وتتمثل الشياطين للناس في صور آبائهم وإبلهم. ويسلط على رجل مؤمن فيميته ثم يحييه، ولا يقدر على ذلك مع غيره. ويحرم عليه دخول مكة والمدينة إذ تحرسهما الملائكة، فترجف المدينة فيخرج إليه كل منافق. ويتبعه كثير من يهود أصبهان، ويعتصم المؤمنون بجبال الشام، وعددهم في روايات اثنا عشر ألف رجل وسبعة آلاف امرأة، وطعامهم يومئذ التسبيح، حتى ينزل عيسى ابن مريم.",
    "en": "This chapter describes the Dajjal's conduct and his trial, drawing on reports attributed to the Prophet and on sayings of Ka'b and others. He first claims to be a prophet, then claims to be God. He brings a paradise and a fire, but his fire is paradise and his paradise is fire; he commands the sky to rain for those who believe him, and devils appear to people in the form of their dead parents and their camels. He is given power over one believing man, whom he causes to die and then revives, but he can do this to no one else. He is barred from Mecca and Medina, which angels guard; Medina shakes and every hypocrite goes out to him. Many of the Jews of Isfahan follow him, while the believers take refuge in the mountains of Syria, numbering in some reports twelve thousand men and seven thousand women, sustained by glorifying God, until Jesus son of Mary descends.",
    "refs": [
      "1516",
      "1518",
      "1547",
      "1527",
      "1523",
      "1531"
    ],
    "figures": [
      "prophet",
      "dajjal",
      "isa"
    ],
    "places": [
      "medina",
      "mecca",
      "sham",
      "isfahan",
      "jordan"
    ]
  },
  {
    "ch": 50,
    "ar": "يتناول هذا الباب مدة بقاء الدجال ونهايته. ففي حديث منسوب إلى النبي صلى الله عليه وسلم أن أيامه أربعون يوما، يوم كالسنة ويوم كالشهر ويوم كالجمعة، ثم تقصر أيامه حتى تمضي كالشرارة. وفي رواية أخرى أنه يمكث أربعين سنة تمر السنة فيها كالشهر، وينقل كعب عن سلمان الفارسي أنها عامان ونصف. وتجمع أكثر الروايات على أن نهايته على يد عيسى ابن مريم، فيدركه عند باب لد، ويقول كعب إن نفس عيسى تبلغه فيذوب كما يذوب الشمع، بينما تذكر روايات أخرى بيت المقدس أو عقبة أفيق أو نهر أبي فطرس موضعا لذلك.",
    "en": "This chapter deals with how long the Dajjal remains and how he meets his end. In a report attributed to the Prophet, his days are forty: one day like a year, one like a month, one like a week, and then his days grow shorter until they pass like a spark. Another report says he stays forty years, each year passing like a month, while Ka'b passes on from Salman the Persian that his time is two and a half years. Most reports agree that his end comes at the hands of Jesus son of Mary, who overtakes him at the gate of Ludd; Ka'b says the breath of Jesus reaches him and he melts away like wax, while other reports name Jerusalem, the pass of Afiq or the river of Abu Futrus as the place.",
    "refs": [
      "1554",
      "1556",
      "1557",
      "1561",
      "1564",
      "1568"
    ],
    "figures": [
      "prophet",
      "dajjal",
      "isa"
    ],
    "places": [
      "ludd",
      "jerusalem",
      "afiq"
    ]
  },
  {
    "ch": 51,
    "ar": "يتحدث هذا الباب عن المواضع التي يعتصم بها الناس من الدجال. ففي أحاديث منسوبة إلى النبي صلى الله عليه وسلم أن الدجال يطأ الأرض كلها إلا مكة والمدينة، إذ يقف على كل نقب من أنقابها ملك مصلت سيفه، فترجف المدينة ثلاث رجفات فيخرج إليه كل منافق، وذلك يوم الخلاص. وتضيف روايات بيت المقدس ونجران، أو تذكر المساجد الأربعة ومنها مسجد طور سيناء. ويقول كعب إن معقل المسلمين بيت المقدس، وفي رواية عنه نهر أبي فطرس. ومن قرأ سورة الكهف لم يسلط عليه، وطعام المؤمنين يومئذ التسبيح والتقديس.",
    "en": "This chapter speaks of the places of refuge from the Dajjal. In reports attributed to the Prophet, the Dajjal treads every part of the earth except Mecca and Medina, for on every pass into them stands an angel with a drawn sword; Medina shakes three times and every hypocrite goes out to him, and that is called the Day of Deliverance. Other reports add Jerusalem and Najran, or name four mosques, among them the mosque of Mount Sinai. Ka'b says the stronghold of the Muslims is Jerusalem, and in another report from him, the river of Abu Futrus. Whoever recites the chapter of the Cave will not fall under his power, and the believers' food in those days is the glorification and praise of God.",
    "refs": [
      "1572",
      "1573",
      "1578",
      "1576",
      "1582",
      "1588"
    ],
    "figures": [
      "prophet",
      "dajjal",
      "isa"
    ],
    "places": [
      "mecca",
      "medina",
      "jerusalem",
      "najran",
      "sinai"
    ]
  },
  {
    "ch": 52,
    "ar": "يروي هذا الباب نزول عيسى ابن مريم في آخر الزمان. ففي أحاديث منسوبة إلى النبي صلى الله عليه وسلم يحاصر الدجال المسلمين ببيت المقدس، فينزل عيسى عند صلاة الصبح، فيتأخر إمامهم ليتقدم، فيأبى عيسى ويصلي خلفه تكرمة لهذه الأمة. ويقول كعب إنه ينزل عند القنطرة البيضاء على باب دمشق الشرقي واضعا يديه على منكبي ملكين، وفي رواية أخرى عند المنارة، وفي رواية عنه أن ذلك الإمام هو المهدي. فإذا رآه الدجال ذاب كما يذوب الملح في الماء، فيدركه عيسى عند باب لد فيهلك. ثم يحكم عيسى بالعدل، فيكسر الصليب ويضع الجزية ويفيض المال، وترفع العداوة حتى يرعى الذئب مع الغنم، وتعود بركة الأرض كما كانت في عهد آدم.",
    "en": "This chapter tells of the descent of Jesus son of Mary at the end of time. In reports attributed to the Prophet, the Dajjal besieges the Muslims in Jerusalem, and Jesus descends at the dawn prayer; their imam steps back so that he may lead, but Jesus declines and prays behind him in honour of this community. Ka'b says he descends by the white arch at the eastern gate of Damascus, his hands resting on the shoulders of two angels; another report places it at the minaret there, and in one report from Ka'b that imam is the Mahdi. When the Dajjal sees him he melts like salt in water, and Jesus overtakes him at the gate of Ludd, where he perishes. Jesus then rules with justice: he breaks the cross, lifts the jizya, and wealth overflows; enmity is removed until the wolf grazes with the sheep, and the earth's blessing returns as it was in the time of Adam.",
    "refs": [
      "1589",
      "1595",
      "1590",
      "1613",
      "1601",
      "1609"
    ],
    "figures": [
      "prophet",
      "isa",
      "dajjal",
      "mahdi"
    ],
    "places": [
      "jerusalem",
      "damascus",
      "ludd",
      "mecca"
    ]
  },
  {
    "ch": 53,
    "ar": "يتناول هذا الباب مدة بقاء عيسى ابن مريم في الأرض بعد نزوله، والروايات فيه مختلفة. ففي حديث منسوب إلى النبي صلى الله عليه وسلم، وفي روايات عن أبي هريرة وكعب وتبيع، أنه يمكث أربعين سنة، بينما يقول كعب في رواية أخرى إنه يعيش بعد هلاك الدجال أربعا وعشرين سنة، وفي روايات أخرى عشر سنين، أو تسع عشرة سنة بلا أمير ولا ملك، أو ثلاثين سنة يأتي فيها مكة كل عام. ويروي تبيع أنه يعود بعد يأجوج ومأجوج إلى بيت المقدس، فتخرج الأرض بركتها، ثم تأتي ريح طيبة تقبض روحه وأرواح المؤمنين. وفي رواية أنه يدفن مع النبي محمد صلى الله عليه وسلم.",
    "en": "This chapter deals with how long Jesus son of Mary remains on earth after his descent, and the reports differ. In a report attributed to the Prophet, and in others from Abu Hurayra, Ka'b and Tubay', he stays forty years; yet Ka'b says in another report that he lives twenty-four years after the Dajjal's end, and other reports give ten years, or nineteen years with no ruler or king, or thirty years in which he comes to Mecca every year. Tubay' relates that after Gog and Magog he returns to Jerusalem, the earth brings forth its blessings, and then a gentle wind takes his soul and the souls of the believers. One report says he will be buried beside the Prophet Muhammad.",
    "refs": [
      "1622",
      "1614",
      "1616",
      "1625",
      "1618",
      "1621"
    ],
    "figures": [
      "prophet",
      "isa",
      "dajjal",
      "yajuj",
      "dabba"
    ],
    "places": [
      "jerusalem",
      "mecca"
    ]
  },
  {
    "ch": 54,
    "ar": "يروي هذا الباب أن يأجوج ومأجوج يخرجون بعد أن يقضي عيسى ابن مريم على الدجال، فيوحي الله إليه أن يمضي بالمؤمنين إلى جبل الطور، فهو معقلهم منهم. ويصفهم كعب وغيره بأنهم ثلاثة أصناف، منهم من طوله كشجر الأرز، ومنهم من يفترش أذنا ويلتحف الأخرى، ولا يموت الرجل منهم حتى يولد له ألف. ويمر أولهم ببحيرة طبرية فيشربونها، فيقول آخرهم: قد كان هنا ماء مرة. ثم يرمون بسهامهم نحو السماء، فيدعو عيسى والمؤمنون، فيرسل الله عليهم دودا في أعناقهم يسمى النغف فيهلكون جميعا، ويطهر الأرض منهم بطير أو مطر. وبعدهم يعيش الناس في رخاء، سبع سنين في رواية وعشرا في رواية كعب، ثم تأتي ريح طيبة تقبض أرواح المؤمنين.",
    "en": "This chapter tells that Gog and Magog break out after Jesus son of Mary has overcome the Dajjal, and God instructs him to lead the believers to Mount Sinai (al-Tur), their refuge from them. Ka'b and others describe them as three kinds: some as tall as cedars, some who sleep on one ear and wrap themselves in the other, and none of them dies before a thousand descendants are born to him. Their first ranks drink Lake Tiberias dry, and the last of them say: 'There was water here once.' They shoot their arrows at the sky; Jesus and the believers pray, and God sends worms called al-naghaf into their necks, so that they all perish, and the earth is cleansed of them by birds or by rain. Afterwards people live in plenty, seven years in one report and ten in Ka'b's, until a gentle wind takes the souls of the believers.",
    "refs": [
      "1633",
      "1655",
      "1641",
      "1626",
      "1642",
      "1661"
    ],
    "figures": [
      "prophet",
      "yajuj",
      "isa",
      "dajjal"
    ],
    "places": [
      "sinai",
      "tiberias",
      "jerusalem"
    ]
  },
  {
    "ch": 55,
    "ar": "يجمع هذا الباب روايات الزلازل والخسف والمسخ. ففي أحاديث منسوبة إلى النبي صلى الله عليه وسلم أن هذه الأمة مرحومة، عذابها في الدنيا بالزلازل والفتن لا في الآخرة، وأن الخسف والمسخ والقذف يقع فيها إذا انتشرت المعازف والخمور ولبس الحرير. ويقول كعب إن الأرض تضطرب بأهلها كالفرس الجامح، فيعتق الناس عبيدهم، ثم تسكن فيندمون، ثم تعود فيقولون: ربنا نعتق، فيقول الله: كذبتم. وفي روايات أبي هريرة أن الفرات ينحسر عن جبل من ذهب يتقاتل الناس عليه فيهلك من كل مئة تسعة وتسعون، وفي رواية تسعون أو تسعة. ويذكر طاوس ثلاث رجفات باليمن والشام والمشرق، مضت اثنتان وبقيت التي بالمشرق.",
    "en": "This chapter gathers reports of earthquakes, earth-swallowings and transformation. In reports attributed to the Prophet, this community is one shown mercy: its punishment comes in this world through earthquakes and trials rather than in the hereafter, and swallowing, transformation and pelting will strike it when musical instruments, wine and silk become widespread. Ka'b says the earth will buck beneath its people like an unruly horse; they free their slaves, then it calms and they regret it, then it returns and they cry 'Lord, we will free them!', and God answers: 'You lie.' In Abu Hurayra's reports the Euphrates uncovers a mountain of gold that people fight over, and ninety-nine of every hundred perish; another version says ninety, or nine. Tawus speaks of three great tremors, in Yemen, in Syria and in the East: two have passed, and the eastern one remains.",
    "refs": [
      "1707",
      "1716",
      "1708",
      "1723",
      "1718",
      "1692"
    ],
    "figures": [
      "prophet"
    ],
    "places": [
      "euphrates",
      "yemen",
      "sham",
      "mashriq",
      "jerusalem"
    ]
  },
  {
    "ch": 56,
    "ar": "يروي الكتاب أن عمر بن الخطاب قال بمكة: يا أهل اليمن هاجروا قبل الظلمتين، الحبشة، ونار تخرج من عدن تسوق الناس والدواب، تقف إذا وقفوا وتسير إذا ساروا حتى تبلغ بصرى. وفي رواية كعب تخرج النيران من القسطنطينية ومن عدن ومن المغرب والمشرق، وتتجنب مكة والمدينة، حتى تحشر الناس كلهم إلى الشام، وفي رواية أبي هريرة نار من المشرق وأخرى من المغرب تلتقيان عند جسر منبج. ويحشر الناس أصنافا، منهم الراكب والماشي ومن يسحب على وجهه. وآخر من يحشر راعيان من مزينة يأتيان المدينة فيجدانها خالية إلا من الوحوش.",
    "en": "The book reports that Umar ibn al-Khattab said at Mecca: 'People of Yemen, emigrate before the two darknesses': the Abyssinians, and a fire coming out of Aden that drives people and beasts, halting when they halt and moving when they move, until it reaches Busra. In Ka'b's account fires break out from Constantinople, from Aden, from the West and from the East, sparing Mecca and Medina, until they gather all people into Syria; in Abu Hurayra's version one fire comes from the East and another from the West, meeting at the bridge of Manbij. People are gathered in different groups: some riding, some on foot, some dragged on their faces. The last to be gathered are two shepherds of Muzayna who come to Medina and find it empty of all but wild beasts.",
    "refs": [
      "1743",
      "1745",
      "1754",
      "1751",
      "1749",
      "1756"
    ],
    "figures": [
      "prophet",
      "habasha"
    ],
    "places": [
      "yemen",
      "aden",
      "busra",
      "sham",
      "medina"
    ]
  },
  {
    "ch": 57,
    "ar": "يجمع هذا الباب أحاديث في قرب الساعة. فالنبي صلى الله عليه وسلم يشبه نفسه برجل بعثه قومه طليعة، فرأى العدو مقبلا فلوح بثوبه ونادى محذرا، ويقول: بعثت أنا والساعة كهاتين، ويقرن بين إصبعيه. وما بقي من الدنيا كما بقي من النهار قبيل الغروب. وتأتي الساعة بغتة، حتى إن الرجلين ينشران الثوب فلا يتبايعانه ولا يطويانه، وصاحب القرن قد التقمه ينتظر الأمر بالنفخ. ولما سئل عن موعدها قال: ما المسؤول عنها بأعلم من السائل، وذكر من أماراتها أن تلد الأمة ربتها، وأن يتطاول رعاء الشاء الحفاة في البنيان.",
    "en": "This chapter gathers reports on the nearness of the Hour. The Prophet likens himself to a scout sent ahead by his people who sees the enemy approaching, waves his garment and calls out a warning, and he says: 'I was sent with the Hour like these two,' joining two of his fingers. What remains of the world is like what remains of the day just before sunset. The Hour comes suddenly: two men will have spread out a garment and neither sell it nor fold it, while the angel of the horn already holds it to his lips, awaiting the command to blow. Asked when it would come, the Prophet said that the one asked knows no more than the asker, and named among its signs that a slave woman gives birth to her mistress and barefoot shepherds compete in raising tall buildings.",
    "refs": [
      "1770",
      "1774",
      "1771",
      "1776",
      "1778",
      "1782"
    ],
    "figures": [
      "prophet",
      "isa"
    ],
    "places": []
  },
  {
    "ch": 58,
    "ar": "يحمل هذا الباب عنوان علامات الساعة بعد طلوع الشمس من مغربها، لكنه لا يضم في هذه النسخة إلا روايتين. الأولى أن النبي صلى الله عليه وسلم قال قبل موته بشهر: تسألونني عن الساعة وإنما علمها عند الله. أما الثانية، عن كثير بن مرة ويزيد بن شريح، فقد انقطع نصها بعد الإسناد مباشرة، ويرد نصها كاملا بالإسناد نفسه في الباب التالي، وفيه أن القلوب يطبع عليها يومئذ بما فيها، وترفع الحفظة، وتؤمر الملائكة ألا يكتبوا عملا. فالباب في حقيقته تذكير بأن علم الساعة عند الله وحده.",
    "en": "This chapter bears the title 'Signs of the Hour after the sun rises from the west', yet in this copy it holds only two reports. In the first, the Prophet says a month before his death: 'You ask me about the Hour, but its knowledge is with God alone.' The second, from Kathir ibn Murra and Yazid ibn Shurayh, breaks off right after its chain of narrators; its full text appears with the same chain in the next chapter, saying that on that day hearts are sealed with whatever they hold, the recording angels are lifted, and the angels are commanded to write down no more deeds. In effect, the chapter is a reminder that knowledge of the Hour belongs to God alone.",
    "refs": [
      "1784",
      "1785"
    ],
    "figures": [
      "prophet"
    ],
    "places": []
  },
  {
    "ch": 59,
    "ar": "يروي هذا الباب أن الشمس إذا طلعت من مغربها آمن الناس كلهم، لكن الإيمان يومئذ لا ينفع نفسا لم تكن آمنت من قبل. ويقول عبد الله بن عمرو إن الشمس تسجد كل ليلة وتستأذن، حتى يقال لها يوما: اطلعي من حيث غربت. وفي حديث أن بالمغرب بابا للتوبة عرضه مسيرة سبعين عاما أو أربعين، لا يغلق حتى تطلع الشمس منه. وفي رواية ينادي مناد من السماء بأن باب التوبة قد أغلق، ويخر إبليس ساجدا حتى تخرج الدابة. ويعدها وهب العاشرة وآخر الآيات، بينما يقول حديث آخر إنه لا يدرى أي الخمس أولها: الشمس والدجال ويأجوج ومأجوج والدخان والدابة. ويقول عبد الله بن عمرو إن الناس يبقون بعدها مئة وعشرين سنة.",
    "en": "This chapter reports that when the sun rises from where it sets, all people will believe, but faith on that day will not benefit anyone who had not believed before. Abd Allah ibn Amr says that the sun prostrates every night and asks permission, until one day it is told: 'Rise from where you set.' One hadith speaks of a door of repentance in the West, seventy or forty years' journey wide, that stays open until the sun rises through it. In another report a caller from heaven announces that the door of repentance is shut, and Iblis falls in prostration until the Beast emerges. Wahb counts the sunrise as the tenth and last of the signs, while another hadith says it is not known which of five comes first: the sun, the Dajjal, Gog and Magog, the smoke and the Beast. Abd Allah ibn Amr says people will remain a hundred and twenty years after it.",
    "refs": [
      "1837",
      "1846",
      "1850",
      "1843",
      "1839",
      "1849"
    ],
    "figures": [
      "prophet",
      "dajjal",
      "yajuj",
      "dabba",
      "isa"
    ],
    "places": []
  },
  {
    "ch": 60,
    "ar": "يروي هذا الباب أن للدابة ثلاث خرجات: في أقصى اليمن، ثم قريبا من مكة، ثم في المسجد الحرام بين الركن الأسود وباب بني مخزوم، ونحو ذلك عن حذيفة. وتختلف الروايات في موضع خروجها: من صدع في الصفا، أو من شعب أجياد، وفي رواية أن أول خطوة تضعها بأنطاكية. وتخرج ومعها عصا موسى وخاتم سليمان، فتجلو وجه المؤمن وتسم الكافر، فلا يدركها طالب ولا يفوتها هارب، حتى يعرف الناس المؤمن من الكافر على موائدهم وفي أسواقهم. ويجعلها حديث بعد طلوع الشمس من مغربها، ويعدها وهب سادسة الآيات، ثم يعيش المؤمنون بعدها أربعين سنة في أمن ونعمة. ويذكر الباب أيضا أن ذا السويقتين من الحبشة يخرب الكعبة.",
    "en": "This chapter reports that the Beast has three emergences: in the farthest part of Yemen, then near Mecca, then inside the Sacred Mosque between the Black Corner and the gate of Banu Makhzum, with a similar account from Hudhayfa. Reports differ on where it comes out: from a cleft in al-Safa or from the ravine of Ajyad, and one says its first step lands in Antioch. It comes bearing the staff of Moses and the ring of Solomon, brightening the face of the believer and marking the unbeliever; no pursuer can reach it and no one fleeing can escape it, until people can tell believer from unbeliever at their tables and in their markets. One hadith places it after the sun rises from the west, Wahb counts it the sixth sign, and afterwards the believers live forty years in safety and plenty. The chapter also mentions that the man with two thin shanks from Abyssinia will ruin the Kaaba.",
    "refs": [
      "1851",
      "1866",
      "1869",
      "1861",
      "1857",
      "1853"
    ],
    "figures": [
      "prophet",
      "dabba",
      "isa",
      "dajjal",
      "habasha"
    ],
    "places": [
      "mecca",
      "yemen",
      "antioch"
    ]
  },
  {
    "ch": 61,
    "ar": "يجمع هذا الباب روايات عن خروج الحبشة. فقد حذر عمر أهل اليمن من أن الحبشة يخرجون حتى يبلغوا مقامه بمكة، وفي أحاديث منسوبة إلى النبي صلى الله عليه وسلم أن ذا السويقتين من الحبشة يخرب الكعبة خرابا لا تعمر بعده، ويستخرج كنزها. ويقول كعب إن أهل الشام يخرجون إليهم فيهزمونهم قرب المدينة حتى يباع الحبشي بشملة. ويجعل عبد الله بن عمرو خروجهم بعد نزول عيسى، فيبعث إليهم طليعة فينهزمون. وفي روايات أخرى تتصل بمصر يأتي الحبشة في سفنهم نحو الفسطاط في ثلاثمئة ألف يقودهم رجل يسمى أسبس، فيأخذون كنز فرعون في منف، ثم يهزمهم المسلمون وأهل الشام.",
    "en": "This chapter gathers reports on the coming of the Abyssinians. Umar warned the people of Yemen that the Abyssinians would come out until they reached the spot where he stood in Mecca, and in reports attributed to the Prophet the man with two thin shanks from Abyssinia will ruin the Kaaba so that it is never rebuilt, and carry off its treasure. Ka'b says the people of Syria will march against them and defeat them near Medina, until an Abyssinian is sold for a cloak. Abd Allah ibn Amr places their coming after the descent of Jesus, who sends a vanguard against them and they are routed. Other reports, tied to Egypt, have the Abyssinians sailing toward al-Fustat, three hundred thousand strong under a man called Asbas; they seize Pharaoh's treasure at Memphis, then the Muslims and the people of Syria defeat them.",
    "refs": [
      "1877",
      "1880",
      "1878",
      "1879",
      "1887",
      "1893"
    ],
    "figures": [
      "prophet",
      "habasha",
      "isa",
      "yajuj"
    ],
    "places": [
      "mecca",
      "habasha",
      "egypt",
      "fustat",
      "sham"
    ]
  },
  {
    "ch": 62,
    "ar": "يصف هذا الباب الترك بأنهم حمر الوجوه صغار الأعين فطس الأنوف كأن وجوههم المجان المطرقة، وفي أحاديث منسوبة إلى النبي صلى الله عليه وسلم أن قتالهم من أشراط الساعة. وفي رواية أن لهم خرجتين: إحداهما تخرب أذربيجان، والأخرى تبلغ الجزيرة وشط الفرات، فينصر الله المسلمين عليهم نصرا لا ترك بعده. ويقول كعب إنهم ينزلون آمد ويشربون من دجلة والفرات، فيرسل الله عليهم ثلجا وريحا شديدة فيهلكون، وفي رواية أخرى يهلكهم الطاعون فلا ينجو منهم إلا رجل واحد. ويروي عبد الله بن عمرو أن بني قنطورا يسوقون أهل خراسان وسجستان حتى يربطوا خيولهم بنخل الأبلة، فيتفرق أهل البصرة ثلاث فرق. ويروى عن عمر قوله: اتركوهم ما تركوكم.",
    "en": "This chapter describes the Turks as red-faced, small-eyed and flat-nosed, their faces like hammered shields, and in reports attributed to the Prophet fighting them is one of the signs of the Hour. One report gives them two outbreaks: one ruins Azerbaijan, the other reaches al-Jazira and the bank of the Euphrates, where God grants the Muslims a victory after which there are no more Turks. Ka'b says they will camp at Amid and drink from the Tigris and the Euphrates, and God will send snow and a fierce wind upon them so that they perish; in another report a plague destroys them and only one man escapes. Abd Allah ibn Amr relates that the Banu Qantura will drive the people of Khurasan and Sistan before them until they tether their horses to the palms of al-Ubulla, and the people of Basra split into three groups. Umar is reported to have said: 'Leave them alone as long as they leave you alone.'",
    "refs": [
      "1919",
      "1905",
      "1901",
      "1902",
      "1918",
      "1921"
    ],
    "figures": [
      "prophet",
      "turks",
      "rum",
      "dajjal"
    ],
    "places": [
      "euphrates",
      "jazira",
      "amid",
      "khurasan",
      "basra"
    ]
  },
  {
    "ch": 63,
    "ar": "يجمع هذا الباب روايات تحدد للفتن سنين وشهورا، وأرقامها كثيرا ما تتعارض. ففي رواية أن الملاحم وما يذكر في آخر الزمان تكون إذا مضت على الأمة مئة وخمس وعشرون سنة، ويجعل ابن عباس أجل الأمة ثلاثمئة سنة كبني إسرائيل. وفي حديث أن السفياني إن خرج سنة سبع وثلاثين ملك ثمانية وعشرين شهرا، وإن خرج سنة تسع وثلاثين ملك تسعة أشهر. ويملك المهدي سبع سنين أو ثماني أو تسعا، وبين فتح القسطنطينية وخروج الدجال سبع سنين. وتعيد رواية طويلة منسوبة إلى علي قصة السفياني الخارج من وادي اليابس، وجيشه الذي يخسف به في البيداء.",
    "en": "This chapter gathers reports that assign years and months to the trials, and their numbers often contradict one another. One report says the great battles and all that is foretold for the end of time come once a hundred and twenty-five years have passed over the community, while Ibn Abbas sets the community's term at three hundred years, like the Children of Israel. A hadith says that if the Sufyani comes out in the year thirty-seven he will rule twenty-eight months, and if in thirty-nine, nine months. The Mahdi rules seven, eight or nine years, and between the conquest of Constantinople and the coming of the Dajjal there are seven years. A long report attributed to Ali retells the story of the Sufyani rising from Wadi al-Yabis and of his army swallowed by the earth at al-Bayda'.",
    "refs": [
      "1942",
      "1973",
      "1955",
      "1949",
      "1960",
      "1976"
    ],
    "figures": [
      "prophet",
      "umayyads",
      "abbasids",
      "sufyani",
      "mahdi",
      "dajjal",
      "isa"
    ],
    "places": [
      "yabis",
      "damascus",
      "bayda",
      "constantinople",
      "sham"
    ]
  }
];
