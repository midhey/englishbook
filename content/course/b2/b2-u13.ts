import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b2-u13",
  kind: "film",
  title: "Кино. Английский по фильмам",
  description: "Восемь известных драм и комедий 1989–2015 годов: учим лексику из сюжетов, повторяем грамматику B2 и пересказываем завязку своими словами.",
  lessons: [
    {
      id: "b2-u13-l1",
      title: "Dead Poets Society (1989)",
      topic: "Film vocabulary: school, poetry and freedom",
      grammarRef: "gerund-infinitive",
      theory: "**О фильме.** «Общество мёртвых поэтов» — драма взросления режиссёра Питера Уира (1989). Осень 1959 года, Велтон — строгая частная школа-пансион для мальчиков в Вермонте. Там всё держится на традициях и дисциплине, а будущее учеников давно расписано родителями. Но приходит новый учитель английского, Джон Китинг (Робин Уильямс), и с первого урока учит ребят думать своей головой. Узнав, что Китинг в юности состоял в тайном «Обществе мёртвых поэтов», ученики во главе с Нилом Перри возрождают клуб и по ночам читают стихи в пещере. Застенчивый Тодд Андерсон учится говорить вслух, а Нил мечтает о сцене — вопреки воле отца.\n\n**Зачем смотреть на B2.** Речь чёткая и литературная: учитель цитирует поэтов, ученики спорят о свободе и долге. Обрати внимание на латинское выражение **carpe diem** — строку из оды римского поэта Горация. Буквально «срывай день», а по-английски его передают как **seize the day** — «лови момент».\n\n**Что на уроке:**\n- слова о школе, правилах и свободе выбора;\n- конструкции, которые постоянно звучат в сюжете: **encourage / want / expect someone to do**, но **make / let someone do** (без to);\n- сцена между Нилом и Тоддом и текст о фильме.\n\nСовет: ✗ His father didn't let him to act → His father didn't let him act.",
      examples: [
        ["Mr. Keating encouraged his students to think for themselves.", "Мистер Китинг поощрял учеников думать своей головой."],
        ["Neil's father expected him to become a doctor.", "Отец Нила рассчитывал, что сын станет врачом."],
        ["The school rules made the boys feel like soldiers.", "Из-за школьных правил мальчики чувствовали себя солдатами."],
        ["Keating let the class tear pages out of the textbook.", "Китинг разрешил классу вырвать страницы из учебника."],
        ["The boys revived a secret club that met in a cave.", "Мальчики возродили тайный клуб, который собирался в пещере."],
        ["Todd was so shy that he could barely speak in class.", "Тодд был так застенчив, что почти не мог говорить на уроке."]
      ],
      vocab: [
        { word: "boarding school", ipa: "/ˈbɔːrdɪŋ ˌskuːl/", translation: "школа-пансион", example: "At a boarding school, students live and study in the same place." },
        { word: "headmaster", ipa: "/ˈhedˌmæstər/", translation: "директор школы", example: "The headmaster didn't like Keating's unusual lessons." },
        { word: "tradition", ipa: "/trəˈdɪʃən/", translation: "традиция", example: "Welton was proud of its long traditions." },
        { word: "discipline", ipa: "/ˈdɪsəplɪn/", translation: "дисциплина", example: "Discipline was more important at Welton than creativity." },
        { word: "poetry", ipa: "/ˈpoʊətri/", translation: "поэзия, стихи", example: "The boys read poetry by candlelight." },
        { word: "conform", ipa: "/kənˈfɔːrm/", translation: "подчиняться правилам, быть как все", example: "Keating didn't want his students to simply conform." },
        { word: "seize the day", ipa: "/ˌsiːz ðə ˈdeɪ/", translation: "лови момент (лат. carpe diem)", example: "To seize the day means not to wait for the perfect moment." },
        { word: "think for yourself", ipa: "/ˌθɪŋk fər jərˈself/", translation: "думать своей головой", example: "A good teacher helps you think for yourself." },
        { word: "encourage", ipa: "/ɪnˈkɜːrɪdʒ/", translation: "поощрять, вдохновлять", example: "Keating encouraged Todd to speak in front of the class." },
        { word: "disapprove of", ipa: "/ˌdɪsəˈpruːv əv/", translation: "не одобрять", example: "Neil's father strongly disapproved of acting." },
        { word: "stand up to", ipa: "/ˌstænd ˈʌp tuː/", translation: "дать отпор, не уступить", example: "It took Neil a lot of courage to stand up to his father." },
        { word: "peer pressure", ipa: "/ˈpɪr ˌpreʃər/", translation: "давление сверстников", example: "Peer pressure can make you do things you don't believe in." },
        { word: "unconventional", ipa: "/ˌʌnkənˈvenʃənəl/", translation: "нестандартный, необычный", example: "His unconventional methods worried the other teachers." }
      ],
      phrases: [
        ["Don't let anyone tell you who to be.", "Не позволяй никому решать, каким тебе быть."],
        ["You only live once.", "Живём один раз."],
        ["Speak up, we can't hear you!", "Говори громче, тебя не слышно!"],
        ["It's now or never.", "Сейчас или никогда."]
      ],
      dialogue: {
        title: "After the first poetry meeting",
        context: "Вечер в общежитии Велтона. Нил уговаривает соседа по комнате Тодда пойти на собрание клуба.",
        lines: [
          { speaker: "Neil", text: "Mr. Keating wants us to find our own voice. Isn't that amazing?", translation: "Мистер Китинг хочет, чтобы мы нашли свой голос. Разве не здорово?" },
          { speaker: "Todd", text: "It sounds great in class. But my parents expect me to follow in my brother's footsteps.", translation: "На уроке это звучит отлично. Но родители ждут, что я пойду по стопам брата." },
          { speaker: "Neil", text: "Mine too. My father won't let me do anything he hasn't planned himself.", translation: "Мои тоже. Отец не даёт мне сделать ни шагу, который он сам не спланировал." },
          { speaker: "Todd", text: "So what are you going to do?", translation: "И что ты будешь делать?" },
          { speaker: "Neil", text: "There's an audition for a play next week. I'm thinking of trying out.", translation: "На следующей неделе прослушивание для спектакля. Думаю попробовать." },
          { speaker: "Todd", text: "Without asking him? He'll make you quit the moment he finds out.", translation: "Не спросив его? Он заставит тебя бросить, как только узнает." },
          { speaker: "Neil", text: "Maybe. But if I never try, I'll always wonder. Come to the meeting tonight.", translation: "Может быть. Но если не попробую, буду жалеть всю жизнь. Пойдём сегодня на собрание." },
          { speaker: "Todd", text: "To read poems in a cave? I can barely say my name in front of the class!", translation: "Читать стихи в пещере? Я перед классом своё имя еле выговариваю!" },
          { speaker: "Neil", text: "Nobody will force you to read. Just come and listen.", translation: "Никто не заставит тебя читать. Просто приходи и слушай." },
          { speaker: "Todd", text: "All right. But I'm not promising anything.", translation: "Ладно. Но ничего не обещаю." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Mr. Keating encouraged the boys ___ for themselves.",
          options: ["think", "to think", "thinking", "thought"],
          answer: 1,
          explanation: "encourage someone to do something — после encourage + дополнение нужен инфинитив с to."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Neil's father wouldn't let him ___ in the play.",
          options: ["act", "to act", "acting", "acted"],
          answer: 0,
          explanation: "let someone do — инфинитив без to."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "The strict rules made the students ___ like prisoners.",
          answers: ["feel"],
          hint: "feel",
          explanation: "make someone do — без to: made the students feel."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Todd was too shy to stand ___ to his parents.",
          answers: ["up"],
          hint: "stand ___ to — дать отпор",
          explanation: "stand up to someone — противостоять кому-то, не уступать."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Carpe diem is a Latin phrase. In English, we usually say '___ the day'.",
          answers: ["seize"],
          hint: "лови (момент)",
          explanation: "Carpe diem передают как seize the day — «лови момент»."
        },
        {
          id: "e6",
          type: "choice",
          prompt: "Which sentence is correct?",
          options: [
            "The headmaster made them to apologize.",
            "The headmaster made them apologize.",
            "The headmaster made them apologizing.",
            "The headmaster made that they apologize."
          ],
          answer: 1,
          explanation: "make someone do — без to и без -ing."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Учитель хотел, чтобы мы думали сами».",
          answer: "The teacher wanted us to think for ourselves.",
          distractors: ["that", "thinking"]
        },
        {
          id: "e8",
          type: "match",
          prompt: "Соедини слово с переводом.",
          pairs: [
            ["conform", "быть как все"],
            ["peer pressure", "давление сверстников"],
            ["disapprove of", "не одобрять"],
            ["unconventional", "нестандартный"],
            ["boarding school", "школа-пансион"]
          ]
        },
        {
          id: "e9",
          type: "listen",
          audio: "Although his father disapproved, Neil decided to audition for the school play.",
          prompt: "Что решил Нил?",
          options: [
            "Бросить школу и уехать из дома.",
            "Пройти прослушивание для спектакля, хотя отец был против.",
            "Сначала спросить разрешения у отца."
          ],
          answer: 1
        },
        {
          id: "e10",
          type: "dictation",
          audio: "The boys met in a cave to read poetry."
        },
        {
          id: "e11",
          type: "speak",
          phrase: "Don't be afraid to think for yourself.",
          translation: "Не бойся думать своей головой."
        },
        {
          id: "e12",
          type: "reading",
          title: "A teacher who broke the rules",
          passage: "Welton Academy is the kind of school where everything has been decided in advance. The boys wear the same jackets, follow the same timetable and are expected to go on to the same top universities. Their parents pay a lot of money for this, and most of them do not want any surprises.\n\nThen John Keating arrives to teach English. On his first day, instead of opening the textbook, he takes the class out into the hall and asks them to look at old photos of former students. Those boys, he reminds them, were once young and full of plans, too. Life is short, so they should make it extraordinary. Later he even lets them tear out a boring introduction from their poetry book.\n\nSome students are confused, but others are inspired. Neil Perry discovers that Keating once belonged to a secret club, the Dead Poets Society, and decides to bring it back to life. At night the friends sneak out to a cave and read poems aloud. For shy Todd Anderson, who hates speaking in public, even listening is a big step.\n\nThe school's headmaster is not impressed. To him, Keating's unconventional methods are a danger to discipline and tradition. The film asks a simple but difficult question: what is more important, doing what others expect of you or finding out who you really are?",
          questions: [
            { prompt: "What does Keating do on his first day?", options: ["He gives the class a difficult test.", "He shows the boys photos of former students.", "He reads the rules of the school aloud."], answer: 1 },
            { prompt: "Who brings the Dead Poets Society back to life?", options: ["Neil Perry", "Todd Anderson", "The headmaster"], answer: 0 },
            { prompt: "Why is the headmaster unhappy with Keating?", options: ["Keating is often late for class.", "His methods seem to threaten discipline.", "He refuses to teach poetry."], answer: 1 }
          ]
        }
      ],
      summary: [
        "encourage / want / expect someone to do: Keating encouraged them to think.",
        "make / let someone do — без to: He made them work. He let them speak.",
        "carpe diem — латинское выражение (Гораций), по-английски seize the day.",
        "Слова сюжета: boarding school, conform, peer pressure, stand up to, disapprove of."
      ],
      sources: [{ title: "Wikipedia: Dead Poets Society", url: "https://en.wikipedia.org/wiki/Dead_Poets_Society", license: "CC BY-SA 4.0" }]
    },
    {
      id: "b2-u13-l2",
      title: "The Shawshank Redemption (1994)",
      topic: "Film vocabulary: prison, hope and friendship",
      grammarRef: "past-perfect",
      theory: "**О фильме.** «Побег из Шоушенка» — драма Фрэнка Дарабонта (1994) по повести Стивена Кинга «Рита Хейворт и спасение из Шоушенка». 1947 год: молодой банкир Энди Дюфрейн (Тим Роббинс) получает два пожизненных срока за убийство жены и её любовника, хотя твердит, что невиновен. В тюрьме Шоушенк он знакомится с Рэдом (Морган Фриман) — заключённым, который может «достать что угодно». Тихий, сдержанный Энди постепенно находит своё место: работает в тюремной библиотеке, годами пишет письма с просьбой дать на неё деньги, а начальник тюрьмы быстро понимает, что финансовые таланты банкира можно использовать в своих целях.\n\n**Зачем смотреть на B2.** История рассказана голосом Рэда: спокойный закадровый текст с длинными фразами — идеальный материал для аудирования. В таком рассказе постоянно звучит **Past Perfect**: события, которые случились ещё раньше главной линии.\n\n- By the time Andy arrived, Red had already spent many years in Shawshank.\n- Andy told Red he had never killed anyone.\n\n**Что на уроке:**\n- тюремная лексика и слова о надежде и дружбе;\n- Past Perfect в рассказе о прошлом;\n- разговор Рэда и Энди и текст о сюжете.\n\nВажно: Past Perfect не нужен, если события идут по порядку (Andy arrived, met Red and started working). Он нужен, когда мы «отступаем назад» от точки в прошлом.",
      examples: [
        ["Andy had worked as a banker before he was sent to prison.", "До тюрьмы Энди работал банкиром."],
        ["By the time they became friends, Red had been inside for years.", "К тому времени, как они подружились, Рэд сидел уже много лет."],
        ["Andy insisted that he hadn't killed his wife.", "Энди настаивал, что не убивал жену."],
        ["The prison library had never received any money from the state.", "Тюремная библиотека никогда не получала денег от штата."],
        ["Red was the man who could smuggle almost anything into the prison.", "Рэд был тем, кто мог пронести в тюрьму почти что угодно."],
        ["The warden soon realized how useful a banker could be.", "Начальник тюрьмы быстро понял, насколько полезным может быть банкир."]
      ],
      vocab: [
        { word: "inmate", ipa: "/ˈɪnmeɪt/", translation: "заключённый", example: "Andy was a quiet inmate who rarely talked to anyone." },
        { word: "warden", ipa: "/ˈwɔːrdən/", translation: "начальник тюрьмы", example: "The warden used Andy's skills for his own benefit." },
        { word: "guard", ipa: "/ɡɑːrd/", translation: "охранник", example: "One of the guards asked Andy for advice about taxes." },
        { word: "cell", ipa: "/sel/", translation: "камера", example: "Andy spent most evenings alone in his cell." },
        { word: "life sentence", ipa: "/ˌlaɪf ˈsentəns/", translation: "пожизненный срок", example: "Red was serving a life sentence." },
        { word: "be convicted of", ipa: "/bi kənˈvɪktɪd əv/", translation: "быть осуждённым за", example: "Andy was convicted of a crime he said he hadn't committed." },
        { word: "innocent", ipa: "/ˈɪnəsənt/", translation: "невиновный", example: "Everyone in Shawshank claimed to be innocent." },
        { word: "parole", ipa: "/pəˈroʊl/", translation: "условно-досрочное освобождение", example: "Red's request for parole was rejected again." },
        { word: "smuggle", ipa: "/ˈsmʌɡəl/", translation: "проносить тайком, контрабандой", example: "Red could smuggle cigarettes, posters and even tools." },
        { word: "launder money", ipa: "/ˌlɔːndər ˈmʌni/", translation: "отмывать деньги", example: "The warden needed someone to help him launder money." },
        { word: "behind bars", ipa: "/bɪˌhaɪnd ˈbɑːrz/", translation: "за решёткой", example: "After twenty years behind bars, the outside world felt strange." },
        { word: "routine", ipa: "/ruːˈtiːn/", translation: "распорядок, рутина", example: "Prison life was a long routine of work, meals and lights out." }
      ],
      phrases: [
        ["You can count on me.", "Можешь на меня рассчитывать."],
        ["Keep your head down.", "Не высовывайся."],
        ["It's only a matter of time.", "Это лишь вопрос времени."],
        ["I'll see what I can do.", "Посмотрю, что можно сделать."]
      ],
      dialogue: {
        title: "Letters to the state",
        context: "Тюремный двор. Рэд спрашивает Энди о письмах, которые тот пишет ради библиотеки.",
        lines: [
          { speaker: "Red", text: "You've been writing those letters for months. Has anyone answered?", translation: "Ты пишешь эти письма уже который месяц. Хоть кто-нибудь ответил?" },
          { speaker: "Andy", text: "Not yet. But I hadn't expected an answer so soon anyway.", translation: "Пока нет. Но я и не рассчитывал на быстрый ответ." },
          { speaker: "Red", text: "Most guys here had given up on that kind of thing long before you arrived.", translation: "Большинство здесь махнули рукой на такие вещи задолго до твоего появления." },
          { speaker: "Andy", text: "That's exactly why I keep writing. A prison without books is just a cage.", translation: "Именно поэтому я и пишу. Тюрьма без книг — просто клетка." },
          { speaker: "Red", text: "And the warden lets you do it?", translation: "И начальник тебе это позволяет?" },
          { speaker: "Andy", text: "He does, as long as I keep doing his taxes.", translation: "Позволяет — пока я веду его налоги." },
          { speaker: "Red", text: "Funny. When you first came in, nobody thought you'd last a month.", translation: "Забавно. Когда тебя привезли, никто не думал, что ты протянешь хоть месяц." },
          { speaker: "Andy", text: "I'd never been inside a prison before. I had a lot to learn.", translation: "Я никогда раньше не бывал в тюрьме. Мне многому пришлось учиться." },
          { speaker: "Red", text: "Careful, banker. Big dreams don't last long in here.", translation: "Осторожнее, банкир. Большие мечты здесь долго не живут." },
          { speaker: "Andy", text: "Then I'll just have to dream harder.", translation: "Значит, придётся мечтать сильнее." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "By the time Andy arrived at Shawshank, Red ___ there for years.",
          options: ["was", "has been", "had been", "is"],
          answer: 2,
          explanation: "By the time + Past Simple, а действие до этого момента — Past Perfect: had been."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Andy told the court that he ___ his wife.",
          options: ["hadn't killed", "doesn't kill", "hasn't killed", "won't kill"],
          answer: 0,
          explanation: "Косвенная речь о событии раньше момента рассказа: Past Perfect — hadn't killed."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "Before prison, Andy ___ as a banker for several years.",
          answers: ["had worked", "had been working", "worked"],
          hint: "work",
          explanation: "Действие до другого прошлого события — had worked / had been working. С before порядок и так ясен, поэтому Past Simple (worked) тоже допустим."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Red was serving a life ___.",
          answers: ["sentence"],
          hint: "срок (наказания)",
          explanation: "life sentence — пожизненный срок."
        },
        {
          id: "e5",
          type: "choice",
          prompt: "A person who runs a prison is called a ___.",
          options: ["guard", "warden", "inmate", "lawyer"],
          answer: 1,
          explanation: "warden — начальник тюрьмы; guard — охранник, inmate — заключённый."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "He spent twenty years behind ___.",
          answers: ["bars"],
          hint: "за решёткой",
          explanation: "behind bars — «за решёткой»."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Он никогда раньше не был в тюрьме».",
          answer: "He had never been in prison before.",
          distractors: ["has", "ever"]
        },
        {
          id: "e8",
          type: "match",
          prompt: "Соедини слово с переводом.",
          pairs: [
            ["inmate", "заключённый"],
            ["parole", "условно-досрочное освобождение"],
            ["smuggle", "проносить тайком"],
            ["innocent", "невиновный"],
            ["cell", "камера"]
          ]
        },
        {
          id: "e9",
          type: "listen",
          audio: "When the warden found out that Andy had been a banker, he gave him a job in the library.",
          prompt: "Почему Энди получил работу в библиотеке?",
          options: [
            "Он сам попросил об этом охранников.",
            "Начальник узнал, что раньше Энди был банкиром.",
            "Прежний библиотекарь вышел на свободу."
          ],
          answer: 1
        },
        {
          id: "e10",
          type: "dictation",
          audio: "Red had already spent many years behind bars."
        },
        {
          id: "e11",
          type: "speak",
          phrase: "I had never been inside a prison before.",
          translation: "Я никогда раньше не бывал в тюрьме."
        },
        {
          id: "e12",
          type: "reading",
          title: "Two friends in Shawshank",
          passage: "When Andy Dufresne was brought to Shawshank State Prison in 1947, the other inmates did not expect much from him. He was a quiet, well-educated banker who had been found guilty of murdering his wife and her lover. He kept saying he was innocent, but in Shawshank almost everyone said that.\n\nRed, who tells the story, had been inside for a long time by then. He was known as the man who could get things: cigarettes, posters, small tools. At first Andy seemed cold and distant, but after a while the two men began to talk, and a slow, careful friendship grew between them.\n\nAndy's life changed when the guards discovered what he had done before prison. One officer needed advice about money, and soon Andy was preparing tax returns for half the staff. The warden, Samuel Norton, moved him to the prison library. Officially, Andy was there to help an old inmate. In reality, the warden wanted a private financial expert.\n\nAndy used his position to do something for the others, too. For years he wrote letters to the state, asking for money to improve the library. Many people laughed at him, but he never stopped. The film is not really about prison walls. It is about how a person can keep his dignity, his friends and his hope in a place designed to destroy all three.",
          questions: [
            { prompt: "What had Andy done before prison?", options: ["He had worked as a guard.", "He had been a banker.", "He had been a writer."], answer: 1 },
            { prompt: "Why did the warden move Andy to the library?", options: ["He wanted to use Andy's financial skills.", "Andy had asked to work with books.", "The old librarian had left the prison."], answer: 0 },
            { prompt: "What did Andy do for years?", options: ["He planned to attack the warden.", "He wrote letters asking for library money.", "He studied law to prove he was innocent."], answer: 1 }
          ]
        }
      ],
      summary: [
        "Past Perfect (had + V3) — то, что случилось раньше другого события в прошлом.",
        "By the time + Past Simple, … had already …: By the time he arrived, Red had already been there for years.",
        "В пересказе чужих слов: He said he hadn't killed anyone.",
        "Слова сюжета: inmate, warden, life sentence, parole, behind bars."
      ],
      sources: [{ title: "Wikipedia: The Shawshank Redemption", url: "https://en.wikipedia.org/wiki/The_Shawshank_Redemption", license: "CC BY-SA 4.0" }]
    },
    {
      id: "b2-u13-l3",
      title: "Titanic (1997)",
      topic: "Film vocabulary: the ship, social class and disaster",
      grammarRef: "conditionals",
      theory: "**О фильме.** «Титаник» Джеймса Кэмерона (1997) — историческая романтическая драма. Всё начинается в наши дни: в 1996 году охотник за сокровищами Брок Ловетт обследует обломки «Титаника» в поисках бриллиантового ожерелья «Сердце океана». Вместо него он находит в сейфе рисунок молодой женщины с этим ожерельем. Увидев репортаж по телевизору, с ним связывается столетняя Роуз — и рассказывает свою историю.\n\n1912 год, первый рейс лайнера из Саутгемптона в Нью-Йорк. Роуз ДеВитт Бьюкейтер (Кейт Уинслет) из обедневшей аристократической семьи помолвлена с богатым и надменным Кэлом Хокли. Джек Доусон (Леонардо Ди Каприо) — бедный художник, который выиграл билеты в третий класс в покер. Их встреча сталкивает два мира: салоны первого класса и шумную палубу третьего. Чем закончился рейс «непотопляемого» корабля, знают все: он столкнулся с айсбергом и затонул.\n\n**Зачем смотреть на B2.** Здесь хорошо слышна разница между речью высшего общества и простых пассажиров. А трагедия корабля — идеальный повод потренировать **third conditional**: рассуждения о прошлом, которое уже не изменить.\n\n- If there had been enough lifeboats, more people would have survived.\n- If Jack hadn't won the poker game, he would never have met Rose.\n\n**Что на уроке:** морская лексика и слова о классах общества, третий тип условных, сцена на палубе и текст о фильме.",
      examples: [
        ["Jack won two third-class tickets in a game of poker.", "Джек выиграл два билета третьего класса в покер."],
        ["Rose was engaged to a rich man she didn't love.", "Роуз была помолвлена с богатым человеком, которого не любила."],
        ["Many people believed the ship was unsinkable.", "Многие верили, что корабль непотопляемый."],
        ["If the crew had seen the iceberg earlier, they might have avoided it.", "Если бы экипаж заметил айсберг раньше, возможно, они бы его обошли."],
        ["There weren't enough lifeboats for everyone on board.", "Шлюпок на всех, кто был на борту, не хватало."],
        ["Decades later, a treasure hunter searched the wreck for a famous necklace.", "Десятилетия спустя охотник за сокровищами искал на обломках знаменитое ожерелье."]
      ],
      vocab: [
        { word: "maiden voyage", ipa: "/ˌmeɪdən ˈvɔɪɪdʒ/", translation: "первый рейс (судна)", example: "The Titanic sank on its maiden voyage." },
        { word: "iceberg", ipa: "/ˈaɪsbɜːrɡ/", translation: "айсберг", example: "The ship hit an iceberg late at night." },
        { word: "lifeboat", ipa: "/ˈlaɪfboʊt/", translation: "спасательная шлюпка", example: "Women and children were put into the lifeboats first." },
        { word: "deck", ipa: "/dek/", translation: "палуба", example: "Jack and Rose met on the deck of the ship." },
        { word: "steerage", ipa: "/ˈstɪrɪdʒ/", translation: "третий класс (на корабле)", example: "Passengers in steerage had small, crowded cabins." },
        { word: "fiancé", ipa: "/ˌfiːɑːnˈseɪ/", translation: "жених", example: "Rose's fiancé cared more about money than about her." },
        { word: "upper class", ipa: "/ˌʌpər ˈklæs/", translation: "высшее общество", example: "The upper class dined in elegant rooms on the top decks." },
        { word: "unsinkable", ipa: "/ʌnˈsɪŋkəbəl/", translation: "непотопляемый", example: "The newspapers called the Titanic unsinkable." },
        { word: "sink", ipa: "/sɪŋk/", translation: "тонуть (sank, sunk)", example: "Nobody believed that such a big ship could sink." },
        { word: "wreck", ipa: "/rek/", translation: "обломки, затонувшее судно", example: "The wreck lies almost four kilometers under the sea." },
        { word: "survivor", ipa: "/sərˈvaɪvər/", translation: "выживший", example: "Rose is one of the last survivors of the disaster." },
        { word: "crew", ipa: "/kruː/", translation: "экипаж, команда", example: "The crew tried to keep the passengers calm." }
      ],
      phrases: [
        ["Trust me.", "Доверься мне."],
        ["Don't look down.", "Не смотри вниз."],
        ["We're in this together.", "Мы в этом вместе."],
        ["Hold on tight!", "Держись крепче!"]
      ],
      dialogue: {
        title: "Escape from the dinner table",
        context: "Вечер на палубе. Роуз сбежала со скучного ужина первого класса и встречает Джека.",
        lines: [
          { speaker: "Jack", text: "You look like you've escaped from a very boring party.", translation: "Похоже, ты сбежала с очень скучной вечеринки." },
          { speaker: "Rose", text: "I have. If I'd stayed another minute, I would have screamed.", translation: "Так и есть. Ещё минута — и я бы закричала." },
          { speaker: "Jack", text: "Then I'm glad you came out here. I'm Jack, by the way. Jack Dawson.", translation: "Тогда хорошо, что ты вышла сюда. Я Джек, кстати. Джек Доусон." },
          { speaker: "Rose", text: "Rose. How does someone like you end up on the Titanic?", translation: "Роуз. А как такой, как ты, оказался на «Титанике»?" },
          { speaker: "Jack", text: "Pure luck. If I hadn't won that poker game, I'd still be in Southampton.", translation: "Чистое везение. Если бы я не выиграл ту партию в покер, до сих пор сидел бы в Саутгемптоне." },
          { speaker: "Rose", text: "My mother would say you should have stayed there.", translation: "Мама сказала бы, что там тебе и место." },
          { speaker: "Jack", text: "Does your mother decide everything for you?", translation: "Твоя мама всё за тебя решает?" },
          { speaker: "Rose", text: "Almost everything. Even who I'm going to marry.", translation: "Почти всё. Даже за кого мне выходить замуж." },
          { speaker: "Jack", text: "If I were you, I wouldn't let her.", translation: "На твоём месте я бы ей этого не позволял." },
          { speaker: "Rose", text: "You don't understand my world, Mr. Dawson. Maybe that's why I enjoy talking to you.", translation: "Вы не понимаете моего мира, мистер Доусон. Может, поэтому мне и нравится с вами говорить." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "If there had been more lifeboats, more people ___.",
          options: ["would survive", "would have survived", "had survived", "will survive"],
          answer: 1,
          explanation: "Third conditional: if + had + V3, would have + V3."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "If Jack ___ the poker game, he wouldn't have boarded the ship.",
          options: ["didn't win", "wouldn't win", "hadn't won", "hasn't won"],
          answer: 2,
          explanation: "В части с if о нереальном прошлом — Past Perfect: hadn't won."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "If the crew had seen the iceberg earlier, the ship would not have ___ it.",
          answers: ["hit", "struck"],
          hint: "hit",
          explanation: "would (not) have + третья форма: hit — hit — hit (или strike — struck — struck)."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "The Titanic sank on its ___ voyage in 1912.",
          answers: ["maiden", "first"],
          hint: "первый",
          explanation: "maiden voyage — первый рейс судна."
        },
        {
          id: "e5",
          type: "choice",
          prompt: "Rose was engaged to Cal. Cal was her ___.",
          options: ["fiancé", "survivor", "crew", "passenger"],
          answer: 0,
          explanation: "fiancé — жених, человек, с которым помолвлены."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "Third-class passengers traveled in ___, deep inside the ship.",
          answers: ["steerage"],
          hint: "третий класс на корабле",
          explanation: "steerage — самый дешёвый класс на пассажирском судне."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Если бы она осталась дома, они бы никогда не встретились».",
          answer: "If she had stayed at home, they would never have met.",
          alternatives: ["They would never have met if she had stayed at home."],
          distractors: ["will", "has"]
        },
        {
          id: "e8",
          type: "match",
          prompt: "Соедини слово с переводом.",
          pairs: [
            ["deck", "палуба"],
            ["lifeboat", "спасательная шлюпка"],
            ["wreck", "обломки судна"],
            ["survivor", "выживший"],
            ["unsinkable", "непотопляемый"]
          ]
        },
        {
          id: "e9",
          type: "listen",
          audio: "In 1996, a treasure hunter searching the wreck found a drawing of a young woman instead of the necklace he wanted.",
          prompt: "Что нашёл охотник за сокровищами?",
          options: [
            "Ожерелье, которое искал.",
            "Рисунок молодой женщины.",
            "Письмо одного из пассажиров."
          ],
          answer: 1
        },
        {
          id: "e10",
          type: "dictation",
          audio: "The ship hit an iceberg and sank."
        },
        {
          id: "e11",
          type: "speak",
          phrase: "If I hadn't come, we would never have met.",
          translation: "Если бы я не пришёл, мы бы никогда не встретились."
        },
        {
          id: "e12",
          type: "reading",
          title: "A love story on a doomed ship",
          passage: "James Cameron's Titanic tells two stories at once. The first takes place in 1996, when a team of treasure hunters led by Brock Lovett is exploring the wreck at the bottom of the Atlantic. They are hoping to find a valuable diamond necklace called the Heart of the Ocean. Instead, they discover an old drawing of a young woman wearing it. When an elderly woman named Rose sees the drawing on the news, she contacts the team and says that the woman in the picture is her.\n\nThe second story is the one Rose tells. In 1912, as a young woman, she boards the Titanic in Southampton with her mother and her wealthy fiancé, Cal Hockley. Her family has lost its money, and the marriage is supposed to save them. Rose feels trapped in a life that has been planned for her.\n\nOn the same ship is Jack Dawson, a penniless artist who has won his ticket in a card game shortly before departure. He travels in steerage, where the cabins are small but the parties are loud and joyful. When Jack and Rose meet, she starts to see a world very different from the polite, cold dinners of first class.\n\nEveryone knows how the voyage ends. The film is powerful precisely because we know what the characters don't: the 'unsinkable' ship is sailing toward an iceberg.",
          questions: [
            { prompt: "What are the treasure hunters looking for?", options: ["A drawing of Rose", "A diamond necklace", "The ship's bell"], answer: 1 },
            { prompt: "Why is Rose going to marry Cal?", options: ["She is deeply in love with him.", "Her family needs his money.", "Jack has asked her to."], answer: 1 },
            { prompt: "How did Jack get his ticket?", options: ["He won it in a card game.", "Rose bought it for him.", "He worked on the ship."], answer: 0 }
          ]
        }
      ],
      summary: [
        "Third conditional: If + had + V3, would have + V3 — о прошлом, которое уже не изменить.",
        "If there had been enough lifeboats, more people would have survived.",
        "Морская лексика: maiden voyage, deck, lifeboat, crew, wreck, steerage.",
        "fiancé — жених, fiancée — невеста (произносятся одинаково)."
      ],
      sources: [{ title: "Wikipedia: Titanic (1997 film)", url: "https://en.wikipedia.org/wiki/Titanic_(1997_film)", license: "CC BY-SA 4.0" }]
    },
    {
      id: "b2-u13-l4",
      title: "Good Will Hunting (1997)",
      topic: "Film vocabulary: talent, therapy and choices",
      grammarRef: "reported-speech",
      theory: "**О фильме.** «Умница Уилл Хантинг» — драма Гаса Ван Сента (1997). Сценарий написали молодые Мэтт Деймон и Бен Аффлек, они же сыграли главных героев. Уилл Хантинг — гений-самоучка из рабочего района Южный Бостон. Он работает уборщиком в Массачусетском технологическом институте (MIT) и проводит вечера в барах с друзьями. Однажды он тайком решает сложную задачу, которую профессор математики Джеральд Ламбо оставил на доске для аспирантов. Вскоре после этого Уилл попадает в неприятности с полицией, и Ламбо предлагает сделку: никакой тюрьмы, если парень будет заниматься математикой и ходить к психотерапевту. Специалисты один за другим сдаются, пока за дело не берётся Шон Магуайр (Робин Уильямс) — человек, который не боится говорить с Уиллом прямо.\n\n**Зачем смотреть на B2.** Это фильм-разговор: длинные сцены в кабинете терапевта, споры, шутки, бостонский акцент и разговорный сленг друзей Уилла. Отличный материал, чтобы слышать живую, быструю речь.\n\n**Что на уроке:**\n- слова о таланте, психологии и выборе пути;\n- **косвенная речь**: как пересказать, что кто-то сказал или спросил. Время «сдвигается назад»: «I'm happy» → He said he was happy; «What do you want?» → Sean asked what Will wanted (без do и с прямым порядком слов);\n- разговор Уилла с другом и текст о фильме.",
      examples: [
        ["Will worked as a janitor at one of the best universities in the world.", "Уилл работал уборщиком в одном из лучших университетов мира."],
        ["The professor said that the problem had taken his colleagues years to solve.", "Профессор сказал, что его коллеги решали эту задачу годами."],
        ["Sean asked Will what he really wanted to do with his life.", "Шон спросил Уилла, чем он на самом деле хочет заниматься в жизни."],
        ["Will told the therapist that he didn't need any help.", "Уилл сказал терапевту, что ему не нужна никакая помощь."],
        ["His friends knew he was gifted, but he never talked about it.", "Друзья знали, что он одарён, но он никогда об этом не говорил."],
        ["Will kept pushing people away whenever they got too close.", "Уилл отталкивал людей каждый раз, когда они становились слишком близки."]
      ],
      vocab: [
        { word: "genius", ipa: "/ˈdʒiːniəs/", translation: "гений", example: "Lambeau realized that the young janitor was a genius." },
        { word: "janitor", ipa: "/ˈdʒænɪtər/", translation: "уборщик, завхоз (амер.)", example: "Nobody noticed the janitor reading the math on the board." },
        { word: "self-taught", ipa: "/ˌselfˈtɔːt/", translation: "самоучка; выученный самостоятельно", example: "Will was self-taught: he learned everything from library books." },
        { word: "gifted", ipa: "/ˈɡɪftɪd/", translation: "одарённый", example: "Gifted people don't always want to use their gifts." },
        { word: "therapist", ipa: "/ˈθerəpɪst/", translation: "психотерапевт", example: "Will made fun of every therapist he met." },
        { word: "solve", ipa: "/sɑːlv/", translation: "решить (задачу)", example: "He solved the problem in one night." },
        { word: "blackboard", ipa: "/ˈblækbɔːrd/", translation: "классная доска", example: "The professor left a difficult problem on the blackboard." },
        { word: "defensive", ipa: "/dɪˈfensɪv/", translation: "занимающий оборону, ершистый", example: "Will became defensive whenever someone asked about his past." },
        { word: "open up", ipa: "/ˌoʊpən ˈʌp/", translation: "раскрыться, начать откровенничать", example: "It took Will a long time to open up to Sean." },
        { word: "waste your potential", ipa: "/ˌweɪst jər pəˈtenʃəl/", translation: "растрачивать свой потенциал", example: "The professor was afraid that Will would waste his potential." },
        { word: "push someone away", ipa: "/ˌpʊʃ ˌsʌmwʌn əˈweɪ/", translation: "отталкивать кого-то", example: "He pushes people away before they can hurt him." },
        { word: "make a deal", ipa: "/ˌmeɪk ə ˈdiːl/", translation: "заключить сделку, договориться", example: "Lambeau made a deal with the judge." },
        { word: "turn down", ipa: "/ˌtɜːrn ˈdaʊn/", translation: "отказаться (от предложения)", example: "Will turned down several job interviews." }
      ],
      phrases: [
        ["Give me a break.", "Да ладно тебе. / Отстань."],
        ["Who are you trying to fool?", "Кого ты пытаешься обмануть?"],
        ["That's none of your business.", "Это не твоё дело."],
        ["Take your time.", "Не торопись."]
      ],
      dialogue: {
        title: "How did it go?",
        context: "Вечер, Южный Бостон. Лучший друг Уилла Чаки спрашивает, как прошла встреча с новым терапевтом.",
        lines: [
          { speaker: "Chuckie", text: "So, how did it go with the new therapist?", translation: "Ну, как прошло с новым терапевтом?" },
          { speaker: "Will", text: "Weird. He asked me what I really wanted to do with my life.", translation: "Странно. Он спросил, чем я на самом деле хочу заниматься в жизни." },
          { speaker: "Chuckie", text: "And what did you tell him?", translation: "И что ты ему сказал?" },
          { speaker: "Will", text: "I told him I was happy where I was. He said he didn't believe me.", translation: "Сказал, что меня всё устраивает. А он ответил, что не верит." },
          { speaker: "Chuckie", text: "Sounds like he's not easy to fool.", translation: "Похоже, его так просто не проведёшь." },
          { speaker: "Will", text: "No. The others just took notes. This guy actually argues with me.", translation: "Нет. Остальные просто записывали. А этот со мной спорит." },
          { speaker: "Chuckie", text: "And the professor? Is he still chasing you with job offers?", translation: "А профессор? Всё ещё бегает за тобой с предложениями работы?" },
          { speaker: "Will", text: "He said a big company had called him about me. I said I wasn't interested.", translation: "Сказал, что ему звонили из крупной компании насчёт меня. Я ответил, что мне неинтересно." },
          { speaker: "Chuckie", text: "You turned down a real job? You could be making serious money, man.", translation: "Ты отказался от нормальной работы? Ты мог бы зарабатывать серьёзные деньги, старик." },
          { speaker: "Will", text: "Maybe. But I'm not sure I want the life they've planned for me.", translation: "Может быть. Но я не уверен, что хочу ту жизнь, которую они мне распланировали." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "«I don't need help», Will said. → Will said that he ___ help.",
          options: ["doesn't need", "didn't need", "hasn't needed", "won't need"],
          answer: 1,
          explanation: "В косвенной речи после said Present Simple сдвигается в Past Simple: didn't need."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Sean asked Will ___.",
          options: [
            "what did he want",
            "what he wanted",
            "what does he want",
            "what wanted he"
          ],
          answer: 1,
          explanation: "В косвенном вопросе прямой порядок слов и нет do/did: what he wanted."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "The professor asked Will ___ he had studied math at school.",
          answers: ["if", "whether"],
          hint: "ли",
          explanation: "Косвенный общий вопрос вводится через if или whether."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "«I've seen this problem before», Will said. → Will said he ___ seen the problem before.",
          answers: ["had"],
          hint: "have → ?",
          explanation: "Present Perfect в косвенной речи становится Past Perfect: had seen."
        },
        {
          id: "e5",
          type: "choice",
          prompt: "Will learned everything from library books. He was ___.",
          options: ["self-taught", "defensive", "a janitor", "a therapist"],
          answer: 0,
          explanation: "self-taught — тот, кто выучился сам, без учителей."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "Will turned ___ the job offer without even reading it.",
          answers: ["down"],
          hint: "отказаться",
          explanation: "turn down an offer — отклонить предложение."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Он сказал мне, что не хочет об этом говорить».",
          answer: "He told me he didn't want to talk about it.",
          distractors: ["said", "doesn't"]
        },
        {
          id: "e8",
          type: "match",
          prompt: "Соедини выражение с переводом.",
          pairs: [
            ["open up", "раскрыться"],
            ["push someone away", "отталкивать кого-то"],
            ["make a deal", "договориться"],
            ["waste your potential", "растрачивать свой потенциал"],
            ["gifted", "одарённый"]
          ]
        },
        {
          id: "e9",
          type: "listen",
          audio: "The judge agreed to let Will go, as long as he studied with the professor and saw a therapist every week.",
          prompt: "На каком условии судья отпустил Уилла?",
          options: [
            "Он должен был найти другую работу.",
            "Он должен был заниматься с профессором и ходить к терапевту.",
            "Он должен был уехать из Бостона."
          ],
          answer: 1
        },
        {
          id: "e10",
          type: "dictation",
          audio: "He asked me what I wanted to do with my life."
        },
        {
          id: "e11",
          type: "speak",
          phrase: "I told him I was happy where I was.",
          translation: "Я сказал ему, что меня всё устраивает."
        },
        {
          id: "e12",
          type: "reading",
          title: "The janitor who solved the problem",
          passage: "Will Hunting lives in a poor part of South Boston and spends most nights drinking with his best friend Chuckie and their crew. During the day he cleans floors at the Massachusetts Institute of Technology. Nobody there pays any attention to him.\n\nOne day, Professor Gerald Lambeau, a famous mathematician, writes a difficult problem on a blackboard in the hallway and challenges his graduate students to solve it. The next morning, the solution is there, but no student admits to writing it. Lambeau is amazed. Later, he catches the young janitor working on a second problem and realizes who the mysterious genius is.\n\nWill, however, is in trouble. After a fight, he is arrested for attacking a police officer. Lambeau persuades the judge to give Will a chance: he can avoid prison if he agrees to study mathematics with the professor and to see a therapist. Will accepts the math but treats the therapy as a joke. He mocks and insults one therapist after another until they refuse to work with him.\n\nFinally, Lambeau asks an old college friend, Sean Maguire, for help. Sean teaches psychology at a community college and has had a hard life himself. Unlike the others, he is not impressed by Will's intelligence, and he is not afraid of his anger. Slowly, the two begin to talk honestly.",
          questions: [
            { prompt: "Where does Will work?", options: ["In a bar in South Boston", "At MIT, as a janitor", "At a community college"], answer: 1 },
            { prompt: "How does Lambeau find out who solved the problem?", options: ["A student tells him.", "He catches Will working on another problem.", "Will writes him a letter."], answer: 1 },
            { prompt: "What makes Sean different from the other therapists?", options: ["He isn't scared of Will or impressed by him.", "He is much younger than them.", "He offers Will a job."], answer: 0 }
          ]
        }
      ],
      summary: [
        "Косвенная речь после said / told: время сдвигается назад — am → was, have seen → had seen.",
        "say (that) …, но tell someone (that) …: He told me he was fine.",
        "Косвенный вопрос: прямой порядок слов, без do/did; общий вопрос — с if / whether.",
        "Слова сюжета: self-taught, gifted, open up, push someone away, turn down."
      ],
      sources: [{ title: "Wikipedia: Good Will Hunting", url: "https://en.wikipedia.org/wiki/Good_Will_Hunting", license: "CC BY-SA 4.0" }]
    },
    {
      id: "b2-u13-l5",
      title: "The Truman Show (1998)",
      topic: "Film vocabulary: television, reality and freedom",
      grammarRef: "wishes",
      theory: "**О фильме.** «Шоу Трумана» — комедийная драма и социальная сатира Питера Уира (1998) по сценарию Эндрю Никкола. Труман Бёрбанк (Джим Керри) живёт в идеальном городке Сихейвен на острове: улыбчивые соседи, верная жена Мерил, лучший друг Марлон. Он не знает главного: с самого рождения он звезда круглосуточного реалити-шоу. Город — гигантская декорация, все вокруг — актёры, а за каждым его шагом следят тысячи скрытых камер. Режиссёр и создатель шоу Кристоф (Эд Харрис) управляет даже погодой. Чтобы Труман никогда не покинул остров, ему с детства внушили страх воды. Но однажды с неба прямо к его ногам падает прожектор, и Труман начинает замечать странности.\n\n**Зачем смотреть на B2.** Это второй фильм Питера Уира в нашем юните, и он очень разный по тону: смешной и жуткий одновременно. Звучит бодрая «телевизионная» речь, слова о медиа и рекламе, а у самого Трумана — много желаний и сожалений.\n\n**Что на уроке:**\n- лексика о телевидении, слежке и свободе;\n- **wish / if only**: I wish I could travel (сейчас), I wish I had gone (о прошлом);\n- разговор Трумана с другом и текст о фильме.\n\nСовет: после wish о настоящем ставим прошедшее время — I wish I knew, а не ✗ I wish I know. Для «был бы» в формальной речи часто говорят I wish I were…",
      examples: [
        ["Truman had no idea that his whole life was a TV show.", "Труман понятия не имел, что вся его жизнь — телешоу."],
        ["Thousands of hidden cameras followed him day and night.", "Тысячи скрытых камер следили за ним днём и ночью."],
        ["Even his wife and his best friend were paid actors.", "Даже его жена и лучший друг были актёрами на зарплате."],
        ["Truman wished he could travel to Fiji.", "Труман мечтал поехать на Фиджи."],
        ["He was terrified of water because of something that happened when he was a boy.", "Он панически боялся воды из-за того, что случилось в его детстве."],
        ["The more strange things he noticed, the more suspicious he became.", "Чем больше странностей он замечал, тем подозрительнее становился."]
      ],
      vocab: [
        { word: "reality show", ipa: "/riˈæləti ˌʃoʊ/", translation: "реалити-шоу", example: "The Truman Show was the most popular reality show in the world." },
        { word: "hidden camera", ipa: "/ˌhɪdən ˈkæmərə/", translation: "скрытая камера", example: "There was a hidden camera in every room of his house." },
        { word: "broadcast", ipa: "/ˈbrɔːdkæst/", translation: "транслировать; трансляция", example: "The show was broadcast twenty-four hours a day." },
        { word: "set", ipa: "/set/", translation: "декорация, съёмочная площадка", example: "The whole town was actually a giant set." },
        { word: "extra", ipa: "/ˈekstrə/", translation: "актёр массовки", example: "The people on the street were extras." },
        { word: "ratings", ipa: "/ˈreɪtɪŋz/", translation: "рейтинги (передачи)", example: "Every crisis in Truman's life brought higher ratings." },
        { word: "product placement", ipa: "/ˈprɑːdʌkt ˌpleɪsmənt/", translation: "скрытая реклама в кадре", example: "His wife used product placement in almost every conversation." },
        { word: "suspicious", ipa: "/səˈspɪʃəs/", translation: "подозрительный; подозревающий", example: "Truman grew suspicious of everyone around him." },
        { word: "manipulate", ipa: "/məˈnɪpjəleɪt/", translation: "манипулировать", example: "The producers manipulated every part of his life." },
        { word: "privacy", ipa: "/ˈpraɪvəsi/", translation: "частная жизнь, уединение", example: "Truman had no privacy at all, but he didn't know it." },
        { word: "be terrified of", ipa: "/bi ˈterəfaɪd əv/", translation: "панически бояться", example: "He was terrified of the ocean." },
        { word: "escape", ipa: "/ɪˈskeɪp/", translation: "сбежать, вырваться", example: "Truman began to plan how to escape from the island." }
      ],
      phrases: [
        ["Something doesn't add up.", "Что-то здесь не сходится."],
        ["Is this some kind of joke?", "Это что, шутка такая?"],
        ["I need to get out of here.", "Мне нужно отсюда выбраться."],
        ["Act natural.", "Веди себя естественно."]
      ],
      dialogue: {
        title: "A light from the sky",
        context: "Труман и его лучший друг Марлон сидят на берегу после работы. Труман рассказывает о странном происшествии.",
        lines: [
          { speaker: "Truman", text: "Marlon, have you ever felt like the whole world is watching you?", translation: "Марлон, тебе никогда не казалось, что на тебя смотрит весь мир?" },
          { speaker: "Marlon", text: "Every day at work, buddy. My boss never takes his eyes off me.", translation: "Каждый день на работе, дружище. Начальник с меня глаз не сводит." },
          { speaker: "Truman", text: "I'm serious. A light fell out of the sky yesterday. Right in front of my house.", translation: "Я серьёзно. Вчера с неба упал прожектор. Прямо перед моим домом." },
          { speaker: "Marlon", text: "It probably came off a plane. They talked about it on the radio.", translation: "Наверное, отвалился от самолёта. По радио об этом говорили." },
          { speaker: "Truman", text: "That's what bothers me. Everyone always has an explanation ready.", translation: "Вот это меня и беспокоит. У всех всегда наготове объяснение." },
          { speaker: "Marlon", text: "You need a vacation, that's all.", translation: "Тебе нужен отпуск, вот и всё." },
          { speaker: "Truman", text: "I wish I could go to Fiji. I wish I'd gone years ago.", translation: "Как бы я хотел на Фиджи. Надо было уехать ещё много лет назад." },
          { speaker: "Marlon", text: "Fiji? That's the other side of the world. Why would you leave all this?", translation: "На Фиджи? Это же другой конец света. Зачем тебе бросать всё это?" },
          { speaker: "Truman", text: "If only I knew what 'all this' really was.", translation: "Если бы я ещё знал, что такое на самом деле «всё это»." },
          { speaker: "Marlon", text: "Come on. Let's grab a beer and forget about it.", translation: "Брось. Пойдём выпьем пива и забудем." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Truman is stuck on the island. He says: «I wish I ___ travel.»",
          options: ["can", "could", "will", "have"],
          answer: 1,
          explanation: "wish о настоящем: прошедшая форма — I wish I could."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "He regrets not leaving years ago: «I wish I ___ the island long ago.»",
          options: ["left", "leave", "had left", "would leave"],
          answer: 2,
          explanation: "Сожаление о прошлом: wish + Past Perfect — had left."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "If only I ___ the truth about this town!",
          answers: ["knew"],
          hint: "know",
          explanation: "If only о настоящем — прошедшая форма: knew."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "The show was ___ all over the world, twenty-four hours a day.",
          answers: ["broadcast", "shown", "watched", "aired", "televised"],
          hint: "транслировалось",
          explanation: "broadcast — транслировать (broadcast — broadcast — broadcast)."
        },
        {
          id: "e5",
          type: "choice",
          prompt: "People who appear in the background of a film without speaking are called ___.",
          options: ["extras", "ratings", "producers", "viewers"],
          answer: 0,
          explanation: "extras — массовка."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "Truman was terrified ___ water.",
          answers: ["of"],
          hint: "предлог",
          explanation: "be terrified of something — панически бояться чего-то."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Жаль, что у меня нет частной жизни».",
          answer: "I wish I had some privacy.",
          distractors: ["have", "would"]
        },
        {
          id: "e8",
          type: "match",
          prompt: "Соедини слово с переводом.",
          pairs: [
            ["hidden camera", "скрытая камера"],
            ["set", "декорация"],
            ["ratings", "рейтинги"],
            ["product placement", "скрытая реклама"],
            ["manipulate", "манипулировать"]
          ]
        },
        {
          id: "e9",
          type: "listen",
          audio: "Truman's wife suddenly started talking about a brand of cocoa, as if she were in an advertisement.",
          prompt: "Что странного сделала жена Трумана?",
          options: [
            "Начала говорить так, будто снимается в рекламе.",
            "Отказалась с ним разговаривать.",
            "Предложила уехать с острова."
          ],
          answer: 0
        },
        {
          id: "e10",
          type: "dictation",
          audio: "The whole town was a giant television set."
        },
        {
          id: "e11",
          type: "speak",
          phrase: "I wish I could see the rest of the world.",
          translation: "Как бы я хотел увидеть остальной мир."
        },
        {
          id: "e12",
          type: "reading",
          title: "The man who didn't know",
          passage: "Truman Burbank seems to have a perfect life. He lives in Seahaven, a sunny island town with clean streets and friendly neighbors. He has a cheerful wife, Meryl, and a loyal best friend, Marlon, who always appears with a six-pack of beer when Truman needs to talk. There is only one problem: none of it is real.\n\nSince the day he was born, Truman has been the star of The Truman Show, a television program watched by millions of people around the world. The town is an enormous set, the sky is a painted dome, and everyone he knows, including his wife, is an actor. The show is run by its creator, Christof, who controls everything from the weather to the traffic. To keep Truman on the island, the producers made him afraid of water when he was a child.\n\nFor almost thirty years, Truman has suspected nothing. But small mistakes begin to appear. A studio light falls from the sky. A radio picks up a strange conversation about his movements. His wife starts promoting products in the middle of ordinary conversations. Truman becomes more and more suspicious, and he starts to wonder whether he can ever leave.\n\nWhen the film came out in 1998, it seemed like a clever fantasy. Today, in a world of reality TV and social media, many viewers find it surprisingly realistic.",
          questions: [
            { prompt: "Who runs The Truman Show?", options: ["Marlon", "Christof", "Meryl"], answer: 1 },
            { prompt: "Why is Truman afraid of water?", options: ["The producers made him afraid as a child.", "He almost drowned on vacation.", "His wife told him the ocean was dangerous."], answer: 0 },
            { prompt: "Why do many viewers find the film realistic today?", options: ["Because of reality TV and social media.", "Because it is based on a true story.", "Because it was filmed in a real town."], answer: 0 }
          ]
        }
      ],
      summary: [
        "wish / if only + Past Simple (could) — о настоящем: I wish I could leave.",
        "wish / if only + Past Perfect — сожаление о прошлом: I wish I had gone.",
        "Лексика медиа: reality show, broadcast, set, extras, ratings, product placement.",
        "be terrified of, be suspicious of — с предлогом of."
      ],
      sources: [{ title: "Wikipedia: The Truman Show", url: "https://en.wikipedia.org/wiki/The_Truman_Show", license: "CC BY-SA 4.0" }]
    },
    {
      id: "b2-u13-l6",
      title: "Notting Hill (1999)",
      topic: "Film vocabulary: fame, the press and everyday London",
      grammarRef: "relative-clauses",
      theory: "**О фильме.** «Ноттинг-Хилл» — романтическая комедия Роджера Мичелла (1999) по сценарию Ричарда Кёртиса. Уильям Таккер (Хью Грант) держит маленький и не слишком прибыльный книжный магазин путеводителей на Портобелло-роуд в лондонском районе Ноттинг-Хилл. Однажды туда заходит купить книгу Анна Скотт (Джулия Робертс) — самая известная актриса Голливуда. Через несколько минут Уильям случайно врезается в неё на улице и обливает соком. Его квартира рядом, и неловкая встреча становится началом очень странного романа между обычным человеком и мировой звездой. Дальше — пресс-конференция, где Уильяма принимают за журналиста, день рождения сестры, папарацци и таблоиды.\n\n**Зачем смотреть на B2.** Это энциклопедия британского юмора и вежливости: самоирония, извинения, преуменьшения, неловкие паузы. Сосед Уильяма по квартире Спайк — отдельное удовольствие. Обрати внимание на британские слова (flat, flatmate, bookshop) — в нашем курсе американское написание, но такие слова полезно узнавать на слух.\n\n**Что на уроке:**\n- лексика о славе, прессе и повседневной жизни;\n- **придаточные who / which / where / whose**, особенно неопределительные с запятыми: William, who runs a bookshop, is very shy;\n- сцена знакомства и текст о фильме.\n\nНапоминание: в неопределительных придаточных (с запятыми) нельзя использовать that.",
      examples: [
        ["William, who runs a small bookshop, lives with a very strange flatmate.", "Уильям, у которого маленький книжный магазин, живёт с очень странным соседом."],
        ["Anna Scott is an actress whose face is on every magazine cover.", "Анна Скотт — актриса, чьё лицо на обложке каждого журнала."],
        ["Portobello Road, where the shop is located, is famous for its market.", "Портобелло-роуд, где находится магазин, знаменита своим рынком."],
        ["The juice, which William spilled all over her, ruined her shirt.", "Сок, который Уильям на неё пролил, испортил ей рубашку."],
        ["At the press junket, William pretended to be a journalist.", "На пресс-туре Уильям притворился журналистом."],
        ["The paparazzi followed Anna wherever she went.", "Папарацци ходили за Анной повсюду."]
      ],
      vocab: [
        { word: "celebrity", ipa: "/səˈlebrəti/", translation: "знаменитость", example: "It's hard to have a normal date with a celebrity." },
        { word: "paparazzi", ipa: "/ˌpɑːpəˈrɑːtsi/", translation: "папарацци", example: "The paparazzi were waiting outside his door." },
        { word: "press junket", ipa: "/ˈpres ˌdʒʌŋkɪt/", translation: "пресс-тур, серия интервью со звездой", example: "At the press junket, each journalist had five minutes with Anna." },
        { word: "tabloid", ipa: "/ˈtæblɔɪd/", translation: "таблоид, жёлтая газета", example: "The next morning their photo was in every tabloid." },
        { word: "fame", ipa: "/feɪm/", translation: "слава, известность", example: "Fame made Anna's private life almost impossible." },
        { word: "bookshop", ipa: "/ˈbʊkʃɑːp/", translation: "книжный магазин (брит.; амер. bookstore)", example: "Hardly anyone ever bought anything in William's bookshop." },
        { word: "flatmate", ipa: "/ˈflætmeɪt/", translation: "сосед по квартире (брит.; амер. roommate)", example: "His flatmate Spike never cleaned the kitchen." },
        { word: "spill", ipa: "/spɪl/", translation: "пролить, разлить", example: "He spilled juice all over her shirt." },
        { word: "awkward", ipa: "/ˈɔːkwərd/", translation: "неловкий", example: "There was an awkward silence after she kissed him." },
        { word: "self-deprecating", ipa: "/ˌself ˈdeprəkeɪtɪŋ/", translation: "самоироничный", example: "William's self-deprecating jokes made Anna laugh." },
        { word: "ordinary", ipa: "/ˈɔːrdəneri/", translation: "обычный, простой", example: "Anna envied William's ordinary life." },
        { word: "pretend", ipa: "/prɪˈtend/", translation: "притворяться", example: "He had to pretend he worked for a magazine about horses." },
        { word: "make a fool of yourself", ipa: "/ˌmeɪk ə ˈfuːl əv jərˈself/", translation: "выставить себя дураком", example: "William was sure he would make a fool of himself at the hotel." }
      ],
      phrases: [
        ["I'm terribly sorry.", "Ужасно извиняюсь."],
        ["Would you like a cup of tea?", "Хотите чашку чая?"],
        ["Fancy seeing you here!", "Вот так встреча!"],
        ["It's a long story.", "Это долгая история."]
      ],
      dialogue: {
        title: "Juice on Portobello Road",
        context: "Улица в Ноттинг-Хилле. Уильям только что врезался в Анну и облил её соком.",
        lines: [
          { speaker: "William", text: "I'm so sorry. I wasn't looking where I was going.", translation: "Простите, ради бога. Я не смотрел, куда иду." },
          { speaker: "Anna", text: "Clearly. This was a clean shirt about ten seconds ago.", translation: "Это заметно. Десять секунд назад рубашка была чистой." },
          { speaker: "William", text: "Look, my flat is just across the street. You could get cleaned up there.", translation: "Послушайте, моя квартира прямо через дорогу. Можете там привести себя в порядок." },
          { speaker: "Anna", text: "With a man who has just poured juice all over me?", translation: "У человека, который только что вылил на меня сок?" },
          { speaker: "William", text: "Spilled, not poured. Pouring would have been on purpose.", translation: "Пролил, а не вылил. Вылить — это было бы нарочно." },
          { speaker: "Anna", text: "Wait. You're the man who sold me that travel book.", translation: "Подождите. Вы же тот, кто продал мне путеводитель." },
          { speaker: "William", text: "Guilty. I promise I'm better at selling books than carrying drinks.", translation: "Виноват. Клянусь, книги я продаю лучше, чем ношу напитки." },
          { speaker: "Anna", text: "Fine. Five minutes. And nobody hears about this.", translation: "Ладно. Пять минут. И никто об этом не узнает." },
          { speaker: "William", text: "Who would believe me anyway?", translation: "Да кто мне вообще поверит?" },
          { speaker: "Anna", text: "Good point.", translation: "Тоже верно." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Anna Scott, ___ films are known all over the world, walked into the shop.",
          options: ["who", "which", "whose", "that"],
          answer: 2,
          explanation: "whose — «чей»: её фильмы известны во всём мире."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "William's shop, ___ sells only travel books, rarely has customers.",
          options: ["that", "which", "who", "where"],
          answer: 1,
          explanation: "Неопределительное придаточное (с запятыми) о предмете — which; that здесь нельзя."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "Notting Hill is the part of London ___ William lives and works.",
          answers: ["where", "in which"],
          hint: "где",
          explanation: "О месте: where (= in which)."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Spike, ___ is William's flatmate, never cleans the kitchen.",
          answers: ["who"],
          hint: "который (о человеке)",
          explanation: "О человеке в неопределительном придаточном — who."
        },
        {
          id: "e5",
          type: "choice",
          prompt: "Photographers who follow famous people to take pictures are called ___.",
          options: ["tabloids", "paparazzi", "extras", "flatmates"],
          answer: 1,
          explanation: "paparazzi — фотографы, охотящиеся за знаменитостями."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "Oops! I've ___ coffee on your book.",
          answers: ["spilled", "spilt"],
          hint: "spill",
          explanation: "spill — spilled (амер.) / spilt (брит.)."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Это магазин, где они впервые встретились».",
          answer: "This is the shop where they first met.",
          distractors: ["which", "who"]
        },
        {
          id: "e8",
          type: "match",
          prompt: "Соедини слово с переводом.",
          pairs: [
            ["celebrity", "знаменитость"],
            ["awkward", "неловкий"],
            ["fame", "слава"],
            ["self-deprecating", "самоироничный"],
            ["ordinary", "обычный"]
          ]
        },
        {
          id: "e9",
          type: "listen",
          audio: "At the hotel, William was mistaken for a reporter, so he said he wrote for a magazine about horses.",
          prompt: "Что произошло с Уильямом в отеле?",
          options: [
            "Его не пустили к Анне.",
            "Его приняли за журналиста.",
            "Он встретил своего друга-репортёра."
          ],
          answer: 1
        },
        {
          id: "e10",
          type: "dictation",
          audio: "He runs a small bookshop in Notting Hill."
        },
        {
          id: "e11",
          type: "speak",
          phrase: "I'm terribly sorry, I wasn't looking where I was going.",
          translation: "Ужасно извиняюсь, я не смотрел, куда иду."
        },
        {
          id: "e12",
          type: "reading",
          title: "A bookseller and a movie star",
          passage: "William Thacker is a divorced, slightly unlucky Londoner who owns a small travel bookshop on Portobello Road. Business is slow, his flatmate Spike is a disaster, and his social life consists mainly of dinners with old friends, who love him but worry about him.\n\nOne ordinary morning, Anna Scott, the most famous film actress in the world, walks into his shop. She buys a book and leaves. A few minutes later, William turns a corner with a cup of juice and crashes straight into her. Since his flat is only a few steps away, he offers to let her change there. Before she leaves, she surprises them both by kissing him.\n\nWhat follows is a series of meetings that are funny, romantic and very awkward. When Anna invites William to her hotel, he finds himself in the middle of a press junket for her new film. Afraid to admit who he is, he pretends to be a journalist from a magazine about horses and has to interview actors about a film he hasn't seen. Later, Anna joins him at his sister's birthday party, where nobody can quite believe who his date is.\n\nThe film's humor comes from the contrast between two worlds: the glamorous, stressful life of a celebrity, which is always watched by the press, and the quiet life of a man whose biggest problem used to be selling enough books.",
          questions: [
            { prompt: "What kind of shop does William own?", options: ["A coffee shop", "A travel bookshop", "A flower shop"], answer: 1 },
            { prompt: "Why does Anna go to William's flat?", options: ["To change after he spills juice on her", "To buy another book", "To hide from her fans"], answer: 0 },
            { prompt: "What does William pretend at the hotel?", options: ["That he is an actor", "That he is a journalist", "That he is Anna's bodyguard"], answer: 1 }
          ]
        }
      ],
      summary: [
        "who — о людях, which — о предметах, where — о месте, whose — «чей».",
        "Неопределительные придаточные — с запятыми и без that: William, who owns a bookshop, …",
        "Британские слова на слух: flat, flatmate, bookshop (амер. apartment, roommate, bookstore).",
        "Вежливые формулы и самоирония: I'm terribly sorry, It's a long story."
      ],
      sources: [{ title: "Wikipedia: Notting Hill (film)", url: "https://en.wikipedia.org/wiki/Notting_Hill_(film)", license: "CC BY-SA 4.0" }]
    },
    {
      id: "b2-u13-l7",
      title: "Catch Me If You Can (2002)",
      topic: "Film vocabulary: con artists, jobs and the chase",
      grammarRef: "passive-voice",
      theory: "**О фильме.** «Поймай меня, если сможешь» — биографическая криминальная комедия Стивена Спилберга (2002). В основе — полуавтобиографическая книга Фрэнка Абигнейла-младшего и Стэна Реддинга (правдивость многих историй Абигнейла, кстати, давно ставят под сомнение). 1960-е годы. Подросток Фрэнк (Леонардо Ди Каприо) растёт в Нью-Рошелле под Нью-Йорком; когда у семьи начинаются денежные проблемы и родители разводятся, он сбегает из дома. Чтобы выжить, Фрэнк начинает обманывать — и выясняется, что у него талант: он выдаёт себя за пилота авиакомпании Pan Am, потом за врача и юриста, а поддельные чеки приносят ему миллионы долларов. По его следу идёт упорный и не слишком весёлый агент ФБР Карл Хэнрэти (Том Хэнкс).\n\n**Зачем смотреть на B2.** Быстрые диалоги, профессиональная лексика (авиация, медицина, право, банки) и много юмора. Мошенник постоянно играет роли, поэтому интересно слушать, как он подстраивает речь под каждую профессию.\n\n**Что на уроке:**\n- лексика о мошенничестве и погоне;\n- **пассив** — в криминальных новостях он повсюду: The checks were forged. He was being chased by the FBI. А ещё безличный пассив B2: He is said to have… / It is believed that…;\n- разговор агентов ФБР и текст о фильме.\n\nСовет: пассив нужен, когда важнее действие, а не тот, кто его совершил. Исполнителя, если он важен, добавляем через by.",
      examples: [
        ["Frank posed as a pilot, a doctor and a lawyer.", "Фрэнк выдавал себя за пилота, врача и юриста."],
        ["Millions of dollars' worth of fake checks were cashed.", "Были обналичены фальшивые чеки на миллионы долларов."],
        ["He was being chased by an FBI agent named Carl Hanratty.", "За ним гнался агент ФБР по имени Карл Хэнрэти."],
        ["Frank is said to have fooled people in many countries.", "Говорят, Фрэнк обманывал людей во многих странах."],
        ["The checks were printed so well that even bank workers were fooled.", "Чеки были напечатаны так хорошо, что даже работники банков попадались."],
        ["It is believed that some of his stories were invented.", "Считается, что часть его историй выдумана."]
      ],
      vocab: [
        { word: "con artist", ipa: "/ˈkɑːn ˌɑːrtɪst/", translation: "мошенник, аферист", example: "Frank became a con artist before he turned twenty." },
        { word: "forge", ipa: "/fɔːrdʒ/", translation: "подделывать (документы, подписи)", example: "He learned how to forge checks." },
        { word: "check", ipa: "/tʃek/", translation: "чек (амер.; брит. cheque)", example: "Each check looked exactly like a real one." },
        { word: "fake", ipa: "/feɪk/", translation: "поддельный, фальшивый", example: "He carried a fake ID in his pocket." },
        { word: "pose as", ipa: "/ˈpoʊz æz/", translation: "выдавать себя за", example: "Frank posed as a doctor in a hospital." },
        { word: "fraud", ipa: "/frɔːd/", translation: "мошенничество", example: "Carl Hanratty worked on bank fraud cases." },
        { word: "FBI agent", ipa: "/ˌef biː ˈaɪ ˌeɪdʒənt/", translation: "агент ФБР", example: "The FBI agent was always one step behind him." },
        { word: "track down", ipa: "/ˌtræk ˈdaʊn/", translation: "выследить, разыскать", example: "Carl was determined to track Frank down." },
        { word: "get away with", ipa: "/ˌɡet əˈweɪ wɪð/", translation: "избежать наказания, «сойти с рук»", example: "For a long time, Frank got away with his tricks." },
        { word: "run away", ipa: "/ˌrʌn əˈweɪ/", translation: "сбежать (из дома)", example: "Frank ran away from home after his parents' divorce." },
        { word: "charming", ipa: "/ˈtʃɑːrmɪŋ/", translation: "обаятельный", example: "He was so charming that people trusted him at once." },
        { word: "confidence", ipa: "/ˈkɑːnfɪdəns/", translation: "уверенность; доверие", example: "The secret of his tricks was confidence." }
      ],
      phrases: [
        ["Trust me, I know what I'm doing.", "Поверь, я знаю, что делаю."],
        ["Act like you belong there.", "Веди себя так, будто ты здесь свой."],
        ["Not so fast.", "Не так быстро."],
        ["We're getting closer.", "Мы всё ближе."]
      ],
      dialogue: {
        title: "Another check in Miami",
        context: "Офис ФБР. Коллега приносит агенту Хэнрэти новости об очередном фальшивом чеке.",
        lines: [
          { speaker: "Agent", text: "Carl, another Pan Am check was cashed in Miami yesterday.", translation: "Карл, вчера в Майами обналичили ещё один чек Pan Am." },
          { speaker: "Carl", text: "Let me guess. It was signed by a pilot nobody at Pan Am has ever heard of.", translation: "Дай угадаю. Подписан пилотом, о котором в Pan Am никто не слышал." },
          { speaker: "Agent", text: "Exactly. And the money was paid out in cash within minutes.", translation: "Точно. И деньги выдали наличными за считанные минуты." },
          { speaker: "Carl", text: "He's good. These checks are printed so well that even bankers are fooled.", translation: "Он хорош. Чеки напечатаны так, что даже банкиры попадаются." },
          { speaker: "Agent", text: "Do you really think one man is behind all this?", translation: "Ты правда думаешь, что за всем этим стоит один человек?" },
          { speaker: "Carl", text: "One man. And I'd bet he's younger than we think.", translation: "Один. И готов поспорить, он моложе, чем мы думаем." },
          { speaker: "Agent", text: "If he's enjoying it this much, he'll make a mistake sooner or later.", translation: "Раз ему это так нравится, рано или поздно он ошибётся." },
          { speaker: "Carl", text: "That's what I'm counting on. Get me the hotel lists for every city he's visited.", translation: "На это я и рассчитываю. Достань мне списки гостей отелей во всех городах, где он побывал." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Thousands of fake checks ___ by Frank in the 1960s.",
          options: ["forged", "were forged", "have forged", "was forging"],
          answer: 1,
          explanation: "Пассив в Past Simple: were + V3. Чеки подделывали, сами они ничего не делали."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Frank is said ___ people in many countries.",
          options: ["to fool", "to have fooled", "fooling", "that he fooled"],
          answer: 1,
          explanation: "О прошлом после is said — перфектный инфинитив: to have fooled."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "At that time, Frank was ___ chased by the FBI.",
          answers: ["being"],
          hint: "пассив в Past Continuous",
          explanation: "Past Continuous Passive: was being + V3."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "He posed ___ a pilot to travel for free.",
          answers: ["as"],
          hint: "выдавал себя за",
          explanation: "pose as someone — выдавать себя за кого-то."
        },
        {
          id: "e5",
          type: "choice",
          prompt: "A person who tricks people out of their money is a ___.",
          options: ["con artist", "pilot", "FBI agent", "bank clerk"],
          answer: 0,
          explanation: "con artist — мошенник, аферист."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "For years, Frank got away ___ his crimes.",
          answers: ["with"],
          hint: "предлог",
          explanation: "get away with something — остаться безнаказанным."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Деньги были украдены из банка».",
          answer: "The money was stolen from the bank.",
          distractors: ["stole", "were"]
        },
        {
          id: "e8",
          type: "match",
          prompt: "Соедини слово с переводом.",
          pairs: [
            ["forge", "подделывать"],
            ["fraud", "мошенничество"],
            ["track down", "выследить"],
            ["fake", "фальшивый"],
            ["charming", "обаятельный"]
          ]
        },
        {
          id: "e9",
          type: "listen",
          audio: "After his parents divorced, Frank ran away from home and started using fake checks to survive.",
          prompt: "Когда Фрэнк начал пользоваться поддельными чеками?",
          options: [
            "После того как сбежал из дома.",
            "Когда поступил на работу в банк.",
            "Когда его арестовало ФБР."
          ],
          answer: 0
        },
        {
          id: "e10",
          type: "dictation",
          audio: "The fake checks were printed in his hotel room."
        },
        {
          id: "e11",
          type: "speak",
          phrase: "He was chased by the FBI for years.",
          translation: "ФБР гонялось за ним годами."
        },
        {
          id: "e12",
          type: "reading",
          title: "The boy who played every role",
          passage: "Frank Abagnale Jr. grows up in New Rochelle, New York, in the early 1960s. His father, whom he admires, is a charming businessman, but the family's money problems grow, and his parents eventually divorce. Unable to choose between them, Frank runs away to New York City.\n\nWith almost no money, he quickly discovers that people believe whatever a confident person tells them. He learns that airline pilots are treated like celebrities, so he gets a uniform and starts posing as a Pan Am pilot. He can fly around the country for free, and banks are happy to cash the checks of such a respectable young man. Soon he is forging Pan Am payroll checks, and the amounts grow into millions of dollars.\n\nFrank does not stop at one role. At different points he pretends to be a doctor and a lawyer, and each time he studies just enough to sound convincing. His real talent is not technical skill but confidence: he walks into a room as if he belongs there, and nobody asks questions.\n\nMeanwhile, the FBI has noticed the fake checks. Agent Carl Hanratty, a serious and hard-working man, is put in charge of the case. Carl may not be charming, but he is patient and determined, and the film turns into a cat-and-mouse game between the two.",
          questions: [
            { prompt: "Why does Frank run away from home?", options: ["His parents divorce.", "He wants to become a pilot.", "The FBI is looking for him."], answer: 0 },
            { prompt: "According to the text, what is Frank's real talent?", options: ["Technical skill", "Confidence", "Flying planes"], answer: 1 },
            { prompt: "What kind of person is Carl Hanratty?", options: ["Charming and careless", "Patient and determined", "Young and reckless"], answer: 1 }
          ]
        }
      ],
      summary: [
        "Пассив: be + V3 — The checks were forged. He was being chased.",
        "Безличный пассив: He is said to have… / It is believed that…",
        "Лексика сюжета: con artist, forge, fake, fraud, pose as, track down, get away with.",
        "check — американское написание, cheque — британское."
      ],
      sources: [{ title: "Wikipedia: Catch Me If You Can", url: "https://en.wikipedia.org/wiki/Catch_Me_If_You_Can", license: "CC BY-SA 4.0" }]
    },
    {
      id: "b2-u13-l8",
      title: "The Martian (2015)",
      topic: "Film vocabulary: space, survival and problem-solving",
      grammarRef: "modal-perfects",
      theory: "**О фильме.** «Марсианин» — научно-фантастическая драма Ридли Скотта (2015) по роману Энди Вейра (2011). Экипаж миссии Ares III исследует поверхность Марса, когда начинается сильнейшая пылевая буря. Команде приходится срочно эвакуироваться. Ботаника Марка Уотни (Мэтт Деймон) сбивает обломок антенны, связь с ним пропадает, и товарищи, уверенные, что он погиб, улетают без него. Но Марк жив. Он остаётся один на планете, где нет ни воды, ни еды, ни связи с Землёй, а следующая миссия прилетит только через годы. И он решает выжить: считает каждую порцию еды, выращивает картошку прямо в жилом модуле, добывает воду и ищет способ сообщить NASA, что он жив.\n\n**Зачем смотреть на B2.** Марк ведёт видеодневник — и это настоящий подарок для изучающих английский: чёткая речь, много юмора и научной лексики, объяснённой простыми словами. На Земле инженеры и руководители NASA спорят, рассуждают и планируют.\n\n**Что на уроке:**\n- лексика о космосе, выживании и решении задач;\n- **модальные глаголы с перфектом** — как рассуждать о прошлом: The crew must have thought he was dead (наверняка думали). They can't have known (не могли знать). He should have died (по всем расчётам должен был погибнуть);\n- разговор в NASA и текст о фильме.\n\nСовет: must have — уверенное предположение, might / could have — возможно, can't have — точно нет.",
      examples: [
        ["A violent dust storm forced the crew to leave Mars early.", "Сильная пылевая буря вынудила экипаж досрочно покинуть Марс."],
        ["The crew must have thought that Mark was dead.", "Экипаж, должно быть, решил, что Марк погиб."],
        ["They can't have known that he had survived.", "Они не могли знать, что он выжил."],
        ["Mark was stranded on a planet with no food and no way to call home.", "Марк застрял на планете без еды и без возможности связаться с домом."],
        ["He grew potatoes inside the habitat.", "Он выращивал картошку прямо в жилом модуле."],
        ["Without his knowledge of plants, he might not have survived.", "Без своих знаний о растениях он мог бы и не выжить."]
      ],
      vocab: [
        { word: "botanist", ipa: "/ˈbɑːtənɪst/", translation: "ботаник (учёный)", example: "Luckily for him, Mark was a botanist." },
        { word: "mission", ipa: "/ˈmɪʃən/", translation: "миссия, экспедиция", example: "The Ares III mission was supposed to last a month." },
        { word: "dust storm", ipa: "/ˈdʌst ˌstɔːrm/", translation: "пылевая буря", example: "The dust storm was too strong for the rocket." },
        { word: "stranded", ipa: "/ˈstrændɪd/", translation: "застрявший, оставшийся без помощи", example: "Mark was stranded millions of kilometers from home." },
        { word: "presumed dead", ipa: "/prɪˌzuːmd ˈded/", translation: "считающийся погибшим", example: "For weeks, Mark was presumed dead." },
        { word: "habitat", ipa: "/ˈhæbɪtæt/", translation: "жилой модуль; среда обитания", example: "The habitat protected him from the cold." },
        { word: "supplies", ipa: "/səˈplaɪz/", translation: "запасы, припасы", example: "He counted his supplies and made a plan." },
        { word: "ration", ipa: "/ˈræʃən/", translation: "паёк; экономно распределять", example: "He had to ration his food very carefully." },
        { word: "oxygen", ipa: "/ˈɑːksɪdʒən/", translation: "кислород", example: "A broken suit means a loss of oxygen." },
        { word: "rover", ipa: "/ˈroʊvər/", translation: "марсоход, вездеход", example: "He drove the rover across the red desert." },
        { word: "rescue", ipa: "/ˈreskjuː/", translation: "спасение; спасать", example: "NASA started planning a rescue." },
        { word: "figure out", ipa: "/ˌfɪɡjər ˈaʊt/", translation: "разобраться, придумать", example: "He had to figure out how to make water." },
        { word: "run out of", ipa: "/ˌrʌn ˈaʊt əv/", translation: "израсходовать до конца", example: "He was going to run out of food long before help arrived." }
      ],
      phrases: [
        ["One problem at a time.", "По одной проблеме за раз."],
        ["Let's do the math.", "Давай посчитаем."],
        ["We don't leave anyone behind.", "Мы своих не бросаем."],
        ["Stay calm and think.", "Не паникуй и думай."]
      ],
      dialogue: {
        title: "Something has changed",
        context: "Центр управления NASA. Специалист по спутниковой съёмке Минди Парк замечает странное на снимках места высадки.",
        lines: [
          { speaker: "Mindy", text: "Dr. Kapoor, look at these satellite images. The rover isn't where it was.", translation: "Доктор Капур, посмотрите на эти спутниковые снимки. Марсоход стоит не там, где раньше." },
          { speaker: "Vincent", text: "It can't have moved by itself. Maybe the storm pushed it.", translation: "Сам он сдвинуться не мог. Может, его сдвинула буря." },
          { speaker: "Mindy", text: "The storm ended weeks ago. And there's equipment outside that wasn't there before.", translation: "Буря закончилась несколько недель назад. А снаружи стоит оборудование, которого раньше не было." },
          { speaker: "Vincent", text: "Then someone must have put it there. Someone must have survived.", translation: "Значит, кто-то его туда поставил. Кто-то, должно быть, выжил." },
          { speaker: "Mindy", text: "But the crew reported that Watney had been killed.", translation: "Но экипаж сообщил, что Уотни погиб." },
          { speaker: "Vincent", text: "They must have believed it. In that storm, they couldn't have checked.", translation: "Они наверняка в это верили. В такую бурю они не могли проверить." },
          { speaker: "Mindy", text: "If he's alive, how long can he last on his own?", translation: "Если он жив, сколько он продержится один?" },
          { speaker: "Vincent", text: "That depends on his supplies. We need to figure that out today.", translation: "Зависит от запасов. Нам нужно выяснить это сегодня же." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "The crew left without Mark. They ___ that he was dead.",
          options: ["must have thought", "can't have thought", "must think", "should think"],
          answer: 0,
          explanation: "Уверенное предположение о прошлом: must have + V3."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "The storm was terrible. They ___ that he was still alive.",
          options: ["must have known", "can't have known", "should have known", "must know"],
          answer: 1,
          explanation: "Уверены, что этого не было: can't have + V3 — «не могли знать»."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "Mark ___ have survived without his knowledge of plants. (= возможно, не выжил бы)",
          answers: ["might not", "may not", "mightn't"],
          hint: "возможно, не …",
          explanation: "might not / may not have + V3 — «возможно, не …» о прошлом; couldn't have значило бы «точно не мог»."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "He had to ___ out how to grow food on Mars.",
          answers: ["figure", "work"],
          hint: "разобраться",
          explanation: "figure out / work out — разобраться, придумать."
        },
        {
          id: "e5",
          type: "choice",
          prompt: "Someone who is left in a place with no way to leave is ___.",
          options: ["stranded", "rescued", "presumed", "rationed"],
          answer: 0,
          explanation: "stranded — застрявший без возможности выбраться."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "He was going to run out ___ food before the next mission arrived.",
          answers: ["of"],
          hint: "предлог",
          explanation: "run out of something — израсходовать до конца."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Им следовало проверить ещё раз».",
          answer: "They should have checked again.",
          distractors: ["must", "checking"]
        },
        {
          id: "e8",
          type: "match",
          prompt: "Соедини слово с переводом.",
          pairs: [
            ["dust storm", "пылевая буря"],
            ["habitat", "жилой модуль"],
            ["supplies", "запасы"],
            ["oxygen", "кислород"],
            ["rescue", "спасение"]
          ]
        },
        {
          id: "e9",
          type: "listen",
          audio: "Mark mixed Martian soil with waste from the crew and used it to grow potatoes inside the habitat.",
          prompt: "Что Марк выращивал в жилом модуле?",
          options: ["Помидоры", "Картофель", "Пшеницу"],
          answer: 1
        },
        {
          id: "e10",
          type: "dictation",
          audio: "The crew must have thought that he was dead."
        },
        {
          id: "e11",
          type: "speak",
          phrase: "Let's solve one problem at a time.",
          translation: "Давай решать по одной проблеме за раз."
        },
        {
          id: "e12",
          type: "reading",
          title: "Alone on Mars",
          passage: "The crew of the Ares III mission are exploring the surface of Mars when a powerful dust storm hits. Their ascent vehicle is in danger of tipping over, so Commander Melissa Lewis orders everyone to leave immediately. On the way, the botanist Mark Watney is hit by flying debris and disappears into the storm. Contact with his suit is lost, and the crew, believing he must have been killed, take off without him.\n\nBut Mark wakes up. He is injured, but alive, and completely alone. He has no way of contacting Earth, and the next mission is not due to arrive for years. A quick calculation shows that his food will run out long before that.\n\nInstead of giving up, he starts solving problems, one at a time. He turns the habitat into a small farm, mixing Martian soil with the crew's waste to grow potatoes. He produces water from leftover rocket fuel, a process that could easily have ended in an explosion. Later he drives the rover across the desert to find Pathfinder, an old probe that might help him communicate with NASA.\n\nWhat makes the film special is its tone. Although Mark's situation is desperate, he records funny, honest video logs, joking about the crew's terrible taste in music. The story is less about fear than about the power of science, patience and a good sense of humor.",
          questions: [
            { prompt: "Why does the crew leave Mars early?", options: ["A dust storm threatens their vehicle.", "They have run out of food.", "NASA cancels the mission."], answer: 0 },
            { prompt: "How does Mark grow food?", options: ["He uses seeds sent from Earth.", "He grows potatoes in the habitat.", "He finds plants near Pathfinder."], answer: 1 },
            { prompt: "Why does Mark look for Pathfinder?", options: ["To use it as a shelter", "To find fuel inside it", "To try to communicate with NASA"], answer: 2 }
          ]
        }
      ],
      summary: [
        "must have + V3 — наверняка было; can't / couldn't have + V3 — точно не было.",
        "might / could have + V3 — возможно, было; should have + V3 — следовало (но не сделали).",
        "Лексика выживания: stranded, supplies, ration, run out of, figure out, rescue.",
        "Решай проблемы по одной — и в жизни, и в английском."
      ],
      sources: [{ title: "Wikipedia: The Martian (film)", url: "https://en.wikipedia.org/wiki/The_Martian_(film)", license: "CC BY-SA 4.0" }]
    }
  ]
};

export default unit;
