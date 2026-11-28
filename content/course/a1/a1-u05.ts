import type { Unit } from '../../schema';

const unit: Unit = {
  id: "a1-u5",
  title: "Free time. Свободное время",
  description: "Говорим о свободном времени: как часто мы что-то делаем, что любим и не любим и каким спортом занимаемся.",
  lessons: [
    {
      id: "a1-u5-l1",
      title: "Как часто? always, usually, never",
      topic: "Наречия частоты",
      grammarRef: "adverbs-of-frequency",
      theory: "Наречия частоты отвечают на вопрос **How often…?** — «Как часто?». Вот главные, от «всегда» до «никогда»:\n\n- **always** — всегда\n- **usually** — обычно\n- **often** — часто\n- **sometimes** — иногда\n- **never** — никогда\n\n**Где ставить.** Наречие стоит **перед смысловым глаголом**: I **often** read in the evening. She **usually** gets up at eight. Окончание -s у глагола никуда не девается: she usually get**s**.\n\nНо с глаголом **to be** наречие идёт **после** него: He **is always** late. We **are never** bored.\n\n**never — это уже отрицание.** По-русски мы говорим «я никогда **не** смотрю» — два отрицания. В английском отрицание одно: I **never** watch TV. Сказать I don't never watch TV — ошибка.\n\n**Вопрос:** Do you **often** go out? How often does she cook?\n\n**Типичная ошибка** — ставить наречие сразу после глагола, как в русском «я хожу часто в парк»: I go often to the park. Правильно: I **often** go to the park. Usually и sometimes можно вынести и в начало: Sometimes I stay at home. А always и never в начало не ставим.",
      examples: [
        ["I always have tea in the morning.", "По утрам я всегда пью чай."],
        ["We usually relax on Sunday.", "В воскресенье мы обычно отдыхаем."],
        ["Tom often goes for a walk after work.", "Том часто гуляет после работы."],
        ["She is never at home on Saturday.", "По субботам её никогда не бывает дома."],
        ["I sometimes stay at home on Friday evening.", "Иногда в пятницу вечером я сижу дома."],
        ["How often do you watch TV?", "Как часто ты смотришь телевизор?"]
      ],
      vocab: [
        { word: "always", ipa: "/ˈɔːlweɪz/", translation: "всегда", example: "I always call my mom on Sunday." },
        { word: "usually", ipa: "/ˈjuːʒuəli/", translation: "обычно", example: "We usually have dinner at seven." },
        { word: "often", ipa: "/ˈɔːfən/", translation: "часто", example: "Do you often go out?" },
        { word: "sometimes", ipa: "/ˈsʌmtaɪmz/", translation: "иногда", example: "I sometimes read before bed." },
        { word: "never", ipa: "/ˈnevər/", translation: "никогда", example: "He never drinks coffee." },
        { word: "free time", ipa: "/ˌfriː ˈtaɪm/", translation: "свободное время", example: "What do you do in your free time?" },
        { word: "weekend", ipa: "/ˈwiːkend/", translation: "выходные", example: "I love the weekend!" },
        { word: "relax", ipa: "/rɪˈlæks/", translation: "отдыхать, расслабляться", example: "On Sunday I just relax." },
        { word: "watch TV", ipa: "/ˌwɑːtʃ tiː ˈviː/", translation: "смотреть телевизор", example: "My grandpa watches TV every evening." },
        { word: "go for a walk", ipa: "/ˌɡoʊ fər ə ˈwɔːk/", translation: "гулять, пойти на прогулку", example: "Let's go for a walk in the park." },
        { word: "stay at home", ipa: "/ˌsteɪ ət ˈhoʊm/", translation: "сидеть дома, оставаться дома", example: "When it rains, I stay at home." },
        { word: "listen to music", ipa: "/ˌlɪsən tə ˈmjuːzɪk/", translation: "слушать музыку", example: "She listens to music on the bus." }
      ],
      dialogue: {
        title: "What do you do on the weekend?",
        context: "Понедельник, утро. Коллеги Миа и Дэниел болтают у кофемашины.",
        lines: [
          { speaker: "Mia", text: "Hi, Daniel! What do you usually do on the weekend?", translation: "Привет, Дэниел! Что ты обычно делаешь на выходных?" },
          { speaker: "Daniel", text: "I usually sleep late on Saturday. Then I often go for a walk in the park.", translation: "В субботу я обычно долго сплю. Потом часто гуляю в парке." },
          { speaker: "Mia", text: "Do you watch TV?", translation: "А телевизор смотришь?" },
          { speaker: "Daniel", text: "Not really. I never watch TV, but I always listen to music.", translation: "Не особо. Телевизор я никогда не смотрю, зато всегда слушаю музыку." },
          { speaker: "Mia", text: "I'm different. On Sunday I always stay at home and relax.", translation: "А у меня по-другому. В воскресенье я всегда сижу дома и отдыхаю." },
          { speaker: "Daniel", text: "Are you never bored?", translation: "И тебе никогда не бывает скучно?" },
          { speaker: "Mia", text: "Never! I sometimes call my sister, and we talk for hours.", translation: "Никогда! Иногда звоню сестре, и мы болтаем часами." },
          { speaker: "Daniel", text: "Sounds nice.", translation: "Звучит здорово." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Tom ___ tea in the morning.",
          options: ["always drinks", "drinks always", "always drink"],
          answer: 0,
          explanation: "Наречие стоит перед смысловым глаголом, а у глагола после he/she/it остаётся -s: always drinks."
        },
        {
          id: "e2",
          type: "match",
          prompt: "Соедини наречие и перевод.",
          pairs: [
            ["always", "всегда"],
            ["usually", "обычно"],
            ["often", "часто"],
            ["sometimes", "иногда"],
            ["never", "никогда"]
          ]
        },
        {
          id: "e3",
          type: "gap",
          prompt: "I ___ watch TV. I don't like it.",
          answers: ["never"],
          hint: "никогда",
          explanation: "Never уже означает отрицание, поэтому don't с ним не нужен."
        },
        {
          id: "e4",
          type: "choice",
          prompt: "Выбери правильное предложение.",
          options: ["I don't never cook on weekdays.", "I never cook on weekdays.", "I never don't cook on weekdays."],
          answer: 1,
          explanation: "В английском одно отрицание: never без don't."
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение: По субботам её никогда не бывает дома.",
          answer: "She is never at home on Saturday.",
          distractors: ["don't"]
        },
        {
          id: "e6",
          type: "gap",
          prompt: "My brother is ___ late. He is late every day!",
          answers: ["always"],
          hint: "всегда",
          explanation: "С глаголом to be наречие стоит после него: is always late."
        },
        {
          id: "e7",
          type: "listen",
          audio: "I usually get up at seven, but on Sunday I always get up at ten.",
          prompt: "Во сколько говорящий встаёт в воскресенье?",
          options: ["В семь", "В десять", "В восемь"],
          answer: 1
        },
        {
          id: "e8",
          type: "dictation",
          audio: "We often go for a walk after dinner."
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери предложение: Я всегда слушаю музыку в машине.",
          answer: "I always listen to music in the car.",
          distractors: ["listens"]
        },
        {
          id: "e10",
          type: "choice",
          prompt: "How ___ do you go to the movies? — Twice a month.",
          options: ["often", "usually", "always"],
          answer: 0,
          explanation: "Вопрос «как часто?» — How often…?"
        },
        {
          id: "e11",
          type: "gap",
          prompt: "I ___ watch TV, maybe once a week.",
          answers: ["sometimes"],
          hint: "иногда"
        },
        {
          id: "e12",
          type: "reading",
          title: "Leo's free time",
          passage: "Leo is a student. He is very busy on weekdays, but he always has free time in the evening. He usually goes for a walk with his dog after dinner. He often listens to music in his room. He sometimes watches TV with his parents, but he never watches the news. He thinks it is boring. On the weekend Leo always sleeps late. On Saturday afternoon he usually meets his friends, and on Sunday he stays at home and relaxes.",
          questions: [
            {
              prompt: "What does Leo usually do after dinner?",
              options: ["He goes for a walk with his dog.", "He watches the news.", "He meets his friends."],
              answer: 0
            },
            {
              prompt: "What does Leo never watch?",
              options: ["Movies", "The news", "Cartoons"],
              answer: 1
            },
            {
              prompt: "What does Leo do on Sunday?",
              options: ["He meets his friends.", "He stays at home and relaxes.", "He goes to the university."],
              answer: 1
            }
          ]
        },
        {
          id: "e13",
          type: "speak",
          phrase: "I usually relax on the weekend.",
          translation: "На выходных я обычно отдыхаю."
        },
        {
          id: "e14",
          type: "speak",
          phrase: "She is never bored at home.",
          translation: "Ей никогда не скучно дома."
        }
      ],
      summary: [
        "always, usually, often, sometimes, never — от «всегда» до «никогда».",
        "Наречие ставим перед смысловым глаголом (I often read), но после to be (He is always late).",
        "never — уже отрицание: I never watch TV, без don't.",
        "Вопрос о частоте: How often do you…?"
      ]
    },
    {
      id: "a1-u5-l2",
      title: "Что ты любишь делать? like, love, hate + -ing",
      topic: "like / love / hate + -ing",
      grammarRef: "like-love-hate",
      theory: "Чтобы рассказать, что тебе нравится, используем глаголы-чувства:\n\n- **love** — очень люблю, обожаю\n- **like** — люблю, нравится\n- **enjoy** — получаю удовольствие\n- **don't like** — не люблю\n- **hate** — терпеть не могу, ненавижу\n\nПосле них можно поставить существительное (I like **music**) или действие. Действие чаще всего — глагол с окончанием **-ing**: I love **cooking**. She hates **getting** up early.\n\n**Типичная ошибка.** По-русски «люблю готовить» — с инфинитивом, поэтому хочется сказать I like cook. Так нельзя: нужно I like **cooking**. После like, love и hate можно сказать и с to (I like to cook) — это тоже правильно, особенно в американском английском. А вот после **enjoy** — только -ing: I enjoy **reading**.\n\n**Как образовать -ing:**\n\n- обычно просто добавляем: read — reading, sing — singing;\n- немая -e на конце исчезает: dance — **dancing**, ride — **riding**;\n- короткий глагол на «согласная + гласная + согласная» удваивает последнюю букву: swim — **swimming**, get — **getting**.\n\nНе забывай про he / she / it: She like**s** dancing. Вопрос и отрицание — с do / does: **Do** you like singing? My dad **doesn't** like taking photos.",
      examples: [
        ["I love cooking for my friends.", "Обожаю готовить для друзей."],
        ["She likes dancing.", "Она любит танцевать."],
        ["We hate getting up early.", "Мы терпеть не можем рано вставать."],
        ["Do you like singing?", "Ты любишь петь?"],
        ["My dad doesn't like taking photos.", "Папа не любит фотографировать."],
        ["Kate enjoys riding her bike in the park.", "Кейт нравится кататься на велосипеде в парке."]
      ],
      vocab: [
        { word: "like", ipa: "/laɪk/", translation: "любить, нравиться", example: "I like reading in bed." },
        { word: "love", ipa: "/lʌv/", translation: "очень любить, обожать", example: "Kids love playing in the snow." },
        { word: "hate", ipa: "/heɪt/", translation: "ненавидеть, терпеть не мочь", example: "I hate washing the dishes." },
        { word: "enjoy", ipa: "/ɪnˈdʒɔɪ/", translation: "получать удовольствие, нравиться", example: "Do you enjoy traveling?" },
        { word: "cook", ipa: "/kʊk/", translation: "готовить (еду)", example: "My husband cooks on Sundays." },
        { word: "bake", ipa: "/beɪk/", translation: "печь", example: "Grandma bakes the best pies." },
        { word: "dance", ipa: "/dæns/", translation: "танцевать", example: "She dances very well." },
        { word: "sing", ipa: "/sɪŋ/", translation: "петь", example: "We sing in the car." },
        { word: "draw", ipa: "/drɔː/", translation: "рисовать", example: "My son draws animals." },
        { word: "travel", ipa: "/ˈtrævəl/", translation: "путешествовать", example: "They travel every summer." },
        { word: "take photos", ipa: "/ˌteɪk ˈfoʊtoʊz/", translation: "фотографировать", example: "I take photos of the sea." },
        { word: "ride a bike", ipa: "/ˌraɪd ə ˈbaɪk/", translation: "кататься на велосипеде", example: "I often ride a bike to work." }
      ],
      dialogue: {
        title: "New roommates",
        context: "София и Макс только что стали соседями по квартире и знакомятся.",
        lines: [
          { speaker: "Max", text: "So, Sofia, what do you like doing in your free time?", translation: "Итак, София, что ты любишь делать в свободное время?" },
          { speaker: "Sofia", text: "I love cooking. I often bake cakes on the weekend.", translation: "Обожаю готовить. На выходных часто пеку торты." },
          { speaker: "Max", text: "Great! I hate cooking, but I love eating.", translation: "Отлично! Готовить я терпеть не могу, а вот поесть обожаю." },
          { speaker: "Sofia", text: "Ha-ha! And what do you enjoy doing?", translation: "Ха-ха! А тебе что нравится делать?" },
          { speaker: "Max", text: "I enjoy drawing and taking photos. Do you like dancing?", translation: "Мне нравится рисовать и фотографировать. А ты любишь танцевать?" },
          { speaker: "Sofia", text: "Not really. I don't like dancing, but I like singing.", translation: "Не особо. Танцевать не люблю, а вот петь люблю." },
          { speaker: "Max", text: "Me too! Karaoke on Friday?", translation: "Я тоже! Караоке в пятницу?" },
          { speaker: "Sofia", text: "Deal!", translation: "Договорились!" }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "I enjoy ___ photos.",
          options: ["take", "taking", "to take"],
          answer: 1,
          explanation: "После enjoy — только форма на -ing."
        },
        {
          id: "e2",
          type: "match",
          prompt: "Соедини слово и перевод.",
          pairs: [
            ["love", "обожать"],
            ["hate", "терпеть не мочь"],
            ["enjoy", "получать удовольствие"],
            ["draw", "рисовать"],
            ["bake", "печь"],
            ["travel", "путешествовать"]
          ]
        },
        {
          id: "e3",
          type: "gap",
          prompt: "Max ___ cooking. He never cooks.",
          answers: ["hates"],
          hint: "hate — терпеть не может",
          explanation: "Max — это he, поэтому hate получает -s: hates."
        },
        {
          id: "e4",
          type: "choice",
          prompt: "Как правильно написать dance + -ing?",
          options: ["danceing", "dancing", "dancting"],
          answer: 1,
          explanation: "Немая -e на конце исчезает: dance — dancing."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Sofia enjoys ___ cakes.",
          answers: ["baking"],
          hint: "bake",
          explanation: "После enjoy нужна форма -ing, а -e исчезает: baking."
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери предложение: Моя сестра обожает петь.",
          answer: "My sister loves singing.",
          distractors: ["sing"]
        },
        {
          id: "e7",
          type: "choice",
          prompt: "Выбери правильный вопрос.",
          options: ["Do you like riding a bike?", "Are you like riding a bike?", "Do you like ride a bike?"],
          answer: 0,
          explanation: "Вопрос в Present Simple — с do, а после like — riding."
        },
        {
          id: "e8",
          type: "listen",
          audio: "Hi, I'm Paul. I love traveling and I like taking photos, but I hate getting up early.",
          prompt: "Что Пол терпеть не может?",
          options: ["Путешествовать", "Фотографировать", "Рано вставать"],
          answer: 2
        },
        {
          id: "e9",
          type: "dictation",
          audio: "She doesn't like dancing at parties."
        },
        {
          id: "e10",
          type: "gap",
          prompt: "My parents love ___. They visit a new country every year.",
          answers: ["traveling", "travelling", "to travel"],
          hint: "travel",
          explanation: "После love подходит traveling (в британском написании travelling) или to travel."
        },
        {
          id: "e11",
          type: "order",
          prompt: "Собери вопрос: Твой брат любит готовить?",
          answer: "Does your brother like cooking?",
          distractors: ["Do", "likes"]
        },
        {
          id: "e12",
          type: "reading",
          title: "My family",
          passage: "In my family we all like different things. My mom loves cooking. She often bakes bread on Sunday. My dad hates cooking, but he enjoys washing the dishes. Really! My brother Sam likes riding his bike and taking photos of the city. I love dancing and singing. My grandma enjoys drawing flowers. We are all different, but we all love eating my mom's bread!",
          questions: [
            {
              prompt: "Who enjoys washing the dishes?",
              options: ["Mom", "Dad", "Sam"],
              answer: 1
            },
            {
              prompt: "What does Sam like doing?",
              options: ["Riding his bike and taking photos", "Dancing and singing", "Baking bread"],
              answer: 0
            },
            {
              prompt: "What does everybody in the family love?",
              options: ["Cooking", "Eating mom's bread", "Drawing flowers"],
              answer: 1
            }
          ]
        },
        {
          id: "e13",
          type: "speak",
          phrase: "I really enjoy drawing in the evening.",
          translation: "Мне очень нравится рисовать по вечерам."
        },
        {
          id: "e14",
          type: "speak",
          phrase: "We hate getting up early on Monday.",
          translation: "Мы терпеть не можем рано вставать в понедельник."
        }
      ],
      summary: [
        "love > like > don't like > hate: от «обожаю» до «терпеть не могу».",
        "После этих глаголов действие стоит в форме -ing: I like cooking (не I like cook).",
        "После enjoy — только -ing: I enjoy reading.",
        "-ing: dance — dancing, swim — swimming, get — getting."
      ]
    },
    {
      id: "a1-u5-l3",
      title: "Хобби и спорт: play, go, do",
      topic: "play / go / do со спортом",
      grammarRef: "present-simple",
      theory: "По-русски мы «играем в футбол», «ходим плавать» и «занимаемся йогой». В английском для этого три глагола, и важно не перепутать.\n\n**play** — игры, особенно с мячом, и настольные игры: play **soccer**, play **tennis**, play **basketball**, play **chess**. Без предлога и без артикля: I play chess (не play in chess и не play the chess).\n\n**go + -ing** — занятия, которые обычно заканчиваются на -ing: go **swimming**, go **running**, go **skiing**. Буквально «иду плавать».\n\n**do** — остальные занятия, особенно без мяча и без команды: do **yoga**, do **karate**, do **exercise**.\n\nА вот на музыкальных инструментах играют **с артиклем the**: play **the** guitar, play **the** piano.\n\nВсё это — Present Simple, поэтому не забывай про he / she / it: He plays tennis. She **goes** swimming. My son **does** karate. Вопросы и отрицания — с do / does: **Does** she do yoga? We **don't** go skiing.\n\nСпортзал — **gym**: I go **to the gym** three times a week. Здесь go to — потому что мы идём куда-то, а не «занимаемся чем-то на -ing».\n\n**Типичная ошибка:** I play in football. Правильно: I play soccer (в американском английском football — это американский футбол).",
      examples: [
        ["I play tennis on Tuesdays.", "По вторникам я играю в теннис."],
        ["My brother plays the guitar.", "Мой брат играет на гитаре."],
        ["We go swimming every Saturday.", "Каждую субботу мы ходим плавать."],
        ["She does yoga in the morning.", "По утрам она занимается йогой."],
        ["Do you play chess?", "Ты играешь в шахматы?"],
        ["Ben goes to the gym three times a week.", "Бен ходит в спортзал три раза в неделю."]
      ],
      vocab: [
        { word: "hobby", ipa: "/ˈhɑːbi/", translation: "хобби, увлечение", example: "My hobby is chess." },
        { word: "soccer", ipa: "/ˈsɑːkər/", translation: "футбол", example: "The boys play soccer after school." },
        { word: "tennis", ipa: "/ˈtenɪs/", translation: "теннис", example: "Do you play tennis?" },
        { word: "basketball", ipa: "/ˈbæskɪtbɔːl/", translation: "баскетбол", example: "He is tall and loves basketball." },
        { word: "chess", ipa: "/tʃes/", translation: "шахматы", example: "My grandpa and I play chess." },
        { word: "swimming", ipa: "/ˈswɪmɪŋ/", translation: "плавание", example: "We go swimming in the summer." },
        { word: "running", ipa: "/ˈrʌnɪŋ/", translation: "бег", example: "Running is good for you." },
        { word: "skiing", ipa: "/ˈskiːɪŋ/", translation: "катание на лыжах", example: "They go skiing in the mountains." },
        { word: "yoga", ipa: "/ˈjoʊɡə/", translation: "йога", example: "I do yoga before work." },
        { word: "karate", ipa: "/kəˈrɑːti/", translation: "карате", example: "My daughter does karate." },
        { word: "gym", ipa: "/dʒɪm/", translation: "спортзал", example: "The gym is open until ten." },
        { word: "team", ipa: "/tiːm/", translation: "команда", example: "Our team plays on Friday." }
      ],
      dialogue: {
        title: "At the sports center",
        context: "Омар пришёл в спортивный центр и разговаривает с администратором.",
        lines: [
          { speaker: "Receptionist", text: "Hello! Welcome to Green Park Sports Center. How can I help?", translation: "Здравствуйте! Добро пожаловать в спортивный центр «Грин-парк». Чем могу помочь?" },
          { speaker: "Omar", text: "Hi. I want a new hobby. What sports do you have here?", translation: "Здравствуйте. Хочу найти новое хобби. Какие виды спорта у вас есть?" },
          { speaker: "Receptionist", text: "Lots! People play tennis and basketball, go swimming, and do yoga and karate.", translation: "Много! Здесь играют в теннис и баскетбол, плавают, занимаются йогой и карате." },
          { speaker: "Omar", text: "I like swimming, but I hate cold water.", translation: "Я люблю плавать, но терпеть не могу холодную воду." },
          { speaker: "Receptionist", text: "Our pool is always warm.", translation: "У нас в бассейне вода всегда тёплая." },
          { speaker: "Omar", text: "Great. And do you have a basketball team?", translation: "Отлично. А баскетбольная команда у вас есть?" },
          { speaker: "Receptionist", text: "Yes. The team plays on Wednesdays and Fridays at seven.", translation: "Да. Команда играет по средам и пятницам в семь." },
          { speaker: "Omar", text: "Perfect. I usually finish work at six.", translation: "Идеально. Я обычно заканчиваю работу в шесть." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "I ___ yoga every morning.",
          options: ["play", "go", "do"],
          answer: 2,
          explanation: "Йогой «занимаются»: do yoga."
        },
        {
          id: "e2",
          type: "match",
          prompt: "Соедини слово и перевод.",
          pairs: [
            ["soccer", "футбол"],
            ["chess", "шахматы"],
            ["skiing", "катание на лыжах"],
            ["gym", "спортзал"],
            ["team", "команда"],
            ["hobby", "увлечение"]
          ]
        },
        {
          id: "e3",
          type: "gap",
          prompt: "My son ___ karate twice a week.",
          answers: ["does"],
          hint: "play, go или do — в нужной форме",
          explanation: "Карате — do, а после my son (he) — does."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "We ___ swimming on Saturdays.",
          answers: ["go"],
          hint: "play, go или do",
          explanation: "Занятия на -ing — с go: go swimming."
        },
        {
          id: "e5",
          type: "choice",
          prompt: "Как сказать «Я играю в шахматы»?",
          options: ["I play chess.", "I play in chess.", "I play the chess."],
          answer: 0,
          explanation: "После play название игры идёт без предлога и без артикля."
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери предложение: Она ходит на пробежку каждое утро.",
          answer: "She goes running every morning.",
          distractors: ["plays"]
        },
        {
          id: "e7",
          type: "choice",
          prompt: "Lena ___ the piano.",
          options: ["plays", "goes", "does"],
          answer: 0,
          explanation: "На инструментах «играют»: play the piano."
        },
        {
          id: "e8",
          type: "listen",
          audio: "My name is Rosa. On Monday I do yoga, on Wednesday I play tennis, and on Saturday I go swimming.",
          prompt: "Что Роза делает в среду?",
          options: ["Занимается йогой", "Играет в теннис", "Плавает"],
          answer: 1
        },
        {
          id: "e9",
          type: "dictation",
          audio: "He plays basketball with his friends."
        },
        {
          id: "e10",
          type: "gap",
          prompt: "Does your sister ___ skiing in winter?",
          answers: ["go"],
          hint: "play, go или do",
          explanation: "go skiing; после does глагол без -s."
        },
        {
          id: "e11",
          type: "reading",
          title: "A sporty family",
          passage: "Ivan is twelve. He loves sports, and his week is very busy. On Monday and Thursday he plays soccer with his school team. On Tuesday he goes swimming with his dad. Ivan doesn't like yoga, but his mom does yoga every evening. In winter the family often goes skiing on Saturday. Ivan's sister, Katya, hates running and swimming. Her hobby is chess. She plays chess online every day, and she usually wins!",
          questions: [
            {
              prompt: "When does Ivan go swimming?",
              options: ["On Monday", "On Tuesday", "On Thursday"],
              answer: 1
            },
            {
              prompt: "Who does yoga?",
              options: ["Ivan", "Ivan's mom", "Katya"],
              answer: 1
            },
            {
              prompt: "What is Katya's hobby?",
              options: ["Running", "Swimming", "Chess"],
              answer: 2
            }
          ]
        },
        {
          id: "e12",
          type: "order",
          prompt: "Собери вопрос: Он ходит в спортзал?",
          answer: "Does he go to the gym?",
          distractors: ["goes"]
        },
        {
          id: "e13",
          type: "speak",
          phrase: "I go running in the park every day.",
          translation: "Я каждый день бегаю в парке."
        },
        {
          id: "e14",
          type: "speak",
          phrase: "My brother plays soccer in a team.",
          translation: "Мой брат играет в футбол в команде."
        }
      ],
      summary: [
        "play — игры с мячом и настольные: play tennis, play chess (без артикля).",
        "go + -ing — go swimming, go running, go skiing.",
        "do — do yoga, do karate.",
        "Инструменты — с the: play the guitar. И помни про -s: she goes, he does, she plays."
      ]
    }
  ]
};
export default unit;
