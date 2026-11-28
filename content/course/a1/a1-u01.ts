import type { Unit } from '../../schema';

const unit: Unit = {
  id: "a1-u1",
  title: "Hello! Привет!",
  description: "Знакомимся по-английски: глагол to be, вопросы и отрицания, алфавит, числа до ста и как продиктовать имя.",
  lessons: [
    {
      id: "a1-u1-l1",
      title: "Я и ты: глагол to be",
      topic: "Глагол to be",
      grammarRef: "to-be",
      theory: "По-русски мы спокойно говорим «Я студент», «Она дома» — без глагола. В английском так нельзя: в каждом предложении нужен глагол. Там, где по-русски «пусто», стоит **to be** — «быть, являться, находиться».\n\nВ настоящем времени у него три формы:\n\n- **I am** — я\n- **he / she / it is** — он / она / оно\n- **you / we / they are** — ты, вы / мы / они\n\nВ разговоре формы почти всегда сокращают: **I'm, you're, he's, she's, it's, we're, they're**. Полная форма звучит официально или с нажимом.\n\nTo be нужен, когда мы говорим:\n\n- кто человек: **I'm a teacher.**\n- откуда он: **She's from Kazan.**\n- какой он и как себя чувствует: **We're tired.**\n- где он: **They're at work.**\n\n**You** — это и «ты», и «вы», форма всегда одна: **you are**. **It** — «оно, это»: так говорят о предметах, животных и погоде.\n\nПеред профессией в единственном числе ставим **a** (или **an** перед гласным звуком): **a doctor, an engineer**. Подробнее об этом — в следующем юните.\n\n**Типичная ошибка:** пропустить глагол, как в русском. Неправильно: «I student», «She from Spain». Правильно: **I'm a student. She's from Spain.**",
      examples: [
        ["I'm Daniel. I'm from Minsk.", "Я Даниэль. Я из Минска."],
        ["She's a doctor.", "Она врач."],
        ["He's an engineer.", "Он инженер."],
        ["We're friends.", "Мы друзья."],
        ["They're at work now.", "Они сейчас на работе."],
        ["You're a good teacher.", "Ты хороший учитель."],
        ["It's a nice day.", "Хороший сегодня день."]
      ],
      vocab: [
        { word: "hello", ipa: "/həˈloʊ/", translation: "привет, здравствуйте", example: "Hello! I'm Marta." },
        { word: "name", ipa: "/neɪm/", translation: "имя", example: "My name is Ilya." },
        { word: "student", ipa: "/ˈstuːdənt/", translation: "студент, ученик", example: "I'm a student." },
        { word: "teacher", ipa: "/ˈtiːtʃər/", translation: "учитель, преподаватель", example: "She's a teacher." },
        { word: "doctor", ipa: "/ˈdɑːktər/", translation: "врач", example: "He's a doctor." },
        { word: "engineer", ipa: "/ˌendʒɪˈnɪr/", translation: "инженер", example: "I'm an engineer." },
        { word: "friend", ipa: "/frend/", translation: "друг, подруга", example: "We're good friends." },
        { word: "from", ipa: "/frʌm/", translation: "из (о том, откуда человек)", example: "They're from Kazan." },
        { word: "happy", ipa: "/ˈhæpi/", translation: "счастливый, довольный", example: "I'm happy today." },
        { word: "tired", ipa: "/ˈtaɪərd/", translation: "уставший", example: "She's very tired." },
        { word: "at work", ipa: "/ət ˈwɜːrk/", translation: "на работе", example: "He's at work now." },
        { word: "nice to meet you", ipa: "/ˈnaɪs tə ˈmiːt juː/", translation: "приятно познакомиться", example: "I'm Oleg. Nice to meet you." }
      ],
      dialogue: {
        title: "First day",
        context: "Первый день на курсах английского. Марта и Даниэль сидят за одной партой.",
        lines: [
          { speaker: "Marta", text: "Hi! I'm Marta.", translation: "Привет! Я Марта." },
          { speaker: "Daniel", text: "Hello, Marta. I'm Daniel. Nice to meet you.", translation: "Привет, Марта. Я Даниэль. Приятно познакомиться." },
          { speaker: "Marta", text: "Nice to meet you too. I'm from Kazan.", translation: "Мне тоже. Я из Казани." },
          { speaker: "Daniel", text: "I'm from Minsk. I'm an engineer.", translation: "А я из Минска. Я инженер." },
          { speaker: "Marta", text: "Cool! I'm a doctor. My friend Olga is a teacher. She's here too.", translation: "Здорово! А я врач. Моя подруга Ольга — учитель. Она тоже здесь." },
          { speaker: "Daniel", text: "Great. We're all students here now!", translation: "Отлично. Теперь мы тут все ученики!" },
          { speaker: "Marta", text: "Yes! I'm a little tired, but I'm happy.", translation: "Да! Я немного устала, но довольна." },
          { speaker: "Daniel", text: "Me too. It's a good day.", translation: "Я тоже. Хороший день." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "I ___ a student.",
          options: ["am", "is", "are"],
          answer: 0,
          explanation: "С I всегда am: I am (I'm) a student."
        },
        {
          id: "e2",
          type: "gap",
          prompt: "She ___ a doctor.",
          answers: ["is"],
          hint: "to be",
          explanation: "С he / she / it — форма is."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "We ___ from Kazan.",
          answers: ["are"],
          hint: "to be",
          explanation: "С we, you, they — форма are."
        },
        {
          id: "e4",
          type: "match",
          prompt: "Соедини предложение и перевод.",
          pairs: [
            ["I'm tired.", "Я устал."],
            ["She's a doctor.", "Она врач."],
            ["We're friends.", "Мы друзья."],
            ["They're at work.", "Они на работе."],
            ["It's a nice day.", "Хороший день."]
          ]
        },
        {
          id: "e5",
          type: "choice",
          prompt: "Как сказать «Он инженер»?",
          options: ["He is engineer.", "He is an engineer.", "He an engineer.", "He are an engineer."],
          answer: 1,
          explanation: "Нужен глагол is, а перед профессией — an (engineer начинается с гласного звука)."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "___ from Minsk. (Я из Минска.)",
          answers: ["I'm"],
          hint: "я + to be",
          explanation: "I am, сокращённо I'm. Без глагола нельзя."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Ты хороший учитель».",
          answer: "You are a good teacher.",
          distractors: ["is"]
        },
        {
          id: "e8",
          type: "listen",
          audio: "Hi, I'm Sofia. I'm from Spain, and I'm a teacher.",
          prompt: "Кто Софья по профессии?",
          options: ["Врач", "Учитель", "Инженер"],
          answer: 1
        },
        {
          id: "e9",
          type: "dictation",
          audio: "She is a teacher from Kazan."
        },
        {
          id: "e10",
          type: "speak",
          phrase: "Hello! I'm Marta. Nice to meet you.",
          translation: "Привет! Я Марта. Приятно познакомиться."
        },
        {
          id: "e11",
          type: "reading",
          title: "New at work",
          passage: "Hello! I'm Viktor. I'm an engineer, and I'm from Samara. Now I'm in Moscow. Today is my first day at work. My boss is Irina. She's very nice. Two engineers in my team are from Saint Petersburg. Their names are Pavel and Lisa. Pavel is tall and funny. Lisa is quiet, but she's very smart. We're a good team. I'm a little tired now, but I'm happy.",
          questions: [
            { prompt: "Where is Viktor from?", options: ["Moscow", "Samara", "Saint Petersburg"], answer: 1 },
            { prompt: "Who is Irina?", options: ["Viktor's boss", "An engineer in the team", "Viktor's friend from Samara"], answer: 0 },
            { prompt: "How is Viktor now?", options: ["Sad and angry", "Very hungry", "A little tired, but happy"], answer: 2 }
          ]
        },
        {
          id: "e12",
          type: "choice",
          prompt: "Как сказать «Они на работе»?",
          options: ["They at work.", "They is at work.", "They are at work."],
          answer: 2,
          explanation: "С they — are. Глагол пропускать нельзя."
        }
      ],
      summary: [
        "I am, he / she / it is, you / we / they are.",
        "В разговоре сокращаем: I'm, she's, we're, they're.",
        "Где по-русски нет глагола («Я врач»), по-английски нужен to be: I'm a doctor."
      ]
    },
    {
      id: "a1-u1-l2",
      title: "Вопросы и отрицания с to be",
      topic: "To be: вопросы и отрицания",
      grammarRef: "to-be",
      theory: "По-русски вопрос можно задать одной интонацией: «Ты занят?» В английском так не получится — нужно **поменять местами** подлежащее и глагол:\n\n- You **are** busy. → **Are you** busy?\n- She **is** married. → **Is she** married?\n\nС вопросительным словом схема та же, слово просто встаёт в начало: **Where are you from?** **How old is he?**\n\n**Краткие ответы** повторяют глагол:\n\n- Yes, I **am**. / No, I'm **not**.\n- Yes, she **is**. / No, she **isn't**.\n- Yes, they **are**. / No, they **aren't**.\n\nВ кратком ответе «да» сокращать нельзя: **Yes, I am**, а не «Yes, I'm».\n\n**Отрицание** — добавляем **not** после глагола: I'm **not** late. He **isn't** hungry. We **aren't** ready. Сокращения: is not → **isn't**, are not → **aren't**. А вот «amn't» не бывает — только **I'm not**.\n\n**Возраст** тоже говорим через to be: **I'm thirty.** — «Мне тридцать». Типичная ошибка — перевести дословно с русского: «I have thirty years». Так не говорят.\n\nЕщё полезное: **Are you OK?** — «Ты в порядке?», **I'm sorry** — «Извини», **You're right** — «Ты прав».",
      examples: [
        ["Are you busy?", "Ты занят?"],
        ["No, I'm not. I'm free.", "Нет. Я свободен."],
        ["Is she married?", "Она замужем?"],
        ["We aren't late.", "Мы не опаздываем."],
        ["Where are you from?", "Откуда ты?"],
        ["How old is your brother? He's twelve.", "Сколько лет твоему брату? Двенадцать."],
        ["I'm not sure.", "Я не уверен."]
      ],
      vocab: [
        { word: "busy", ipa: "/ˈbɪzi/", translation: "занятой", example: "Sorry, I'm busy now." },
        { word: "ready", ipa: "/ˈredi/", translation: "готовый", example: "Are you ready?" },
        { word: "late", ipa: "/leɪt/", translation: "опоздавший; поздно", example: "Hurry, we're late!" },
        { word: "married", ipa: "/ˈmærid/", translation: "женатый, замужем", example: "Is he married?" },
        { word: "hungry", ipa: "/ˈhʌŋɡri/", translation: "голодный", example: "I'm not hungry, thanks." },
        { word: "cold", ipa: "/koʊld/", translation: "холодный; «мне холодно»", example: "Are you cold?" },
        { word: "sure", ipa: "/ʃʊr/", translation: "уверенный", example: "I'm not sure." },
        { word: "right", ipa: "/raɪt/", translation: "правый (прав)", example: "Yes, you're right." },
        { word: "sorry", ipa: "/ˈsɑːri/", translation: "извини, простите", example: "Sorry, I'm late." },
        { word: "where", ipa: "/wer/", translation: "где; откуда (с from)", example: "Where are you from?" },
        { word: "how old", ipa: "/ˌhaʊ ˈoʊld/", translation: "сколько лет", example: "How old is she?" }
      ],
      dialogue: {
        title: "Are you ready?",
        context: "Лиам и Надя снимают квартиру вместе. Вечером они собираются в кино.",
        lines: [
          { speaker: "Liam", text: "Are you ready, Nadia?", translation: "Ты готова, Надя?" },
          { speaker: "Nadia", text: "No, I'm not. Sorry! I'm on the phone.", translation: "Нет. Прости! Я говорю по телефону." },
          { speaker: "Liam", text: "Are we late?", translation: "Мы опаздываем?" },
          { speaker: "Nadia", text: "No, we aren't. It's early.", translation: "Нет. Ещё рано." },
          { speaker: "Liam", text: "Is Mia with us today?", translation: "Мия сегодня с нами?" },
          { speaker: "Nadia", text: "No, she isn't. She's busy at work.", translation: "Нет. Она занята на работе." },
          { speaker: "Liam", text: "OK. Are you hungry?", translation: "Ладно. Ты голодная?" },
          { speaker: "Nadia", text: "Yes, I am! Is the pizza place open now?", translation: "Да! Пиццерия сейчас открыта?" },
          { speaker: "Liam", text: "I'm not sure. I think it is.", translation: "Не уверен. Думаю, да." },
          { speaker: "Nadia", text: "Great. I'm ready now!", translation: "Отлично. Всё, я готова!" }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Как спросить «Ты занят?»",
          options: ["You are busy?", "Are you busy?", "Is you busy?", "Busy you are?"],
          answer: 1,
          explanation: "В вопросе глагол встаёт перед подлежащим: Are you…?"
        },
        {
          id: "e2",
          type: "choice",
          prompt: "— Are you married? — Yes, ___.",
          options: ["I'm", "I am", "I'm am"],
          answer: 1,
          explanation: "В кратком ответе «да» не сокращаем: Yes, I am."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "He ___ hungry. (Он не голоден.)",
          answers: ["isn't"],
          hint: "to be + not",
          explanation: "he → is, с отрицанием is not (isn't)."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "___ they from Canada?",
          answers: ["Are"],
          hint: "to be",
          explanation: "they → are; в вопросе глагол на первом месте."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "I ___ not sure.",
          answers: ["am"],
          hint: "to be",
          explanation: "I am not (I'm not). Формы «amn't» не бывает."
        },
        {
          id: "e6",
          type: "match",
          prompt: "Подбери краткий ответ к вопросу.",
          pairs: [
            ["Are you ready?", "Yes, I am."],
            ["Is she married?", "No, she isn't."],
            ["Are they hungry?", "Yes, they are."],
            ["Is it cold?", "No, it isn't."],
            ["Is he late?", "Yes, he is."]
          ]
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери вопрос: «Откуда ты?»",
          answer: "Where are you from?",
          distractors: ["is"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Мы не опаздываем».",
          answer: "We are not late.",
          distractors: ["don't"]
        },
        {
          id: "e9",
          type: "choice",
          prompt: "Как сказать «Мне двадцать пять лет»?",
          options: ["I have twenty-five years.", "I'm twenty-five.", "I have twenty-five."],
          answer: 1,
          explanation: "Возраст говорим через to be: I'm twenty-five (years old)."
        },
        {
          id: "e10",
          type: "listen",
          audio: "Hi, Max. Sorry, I'm not ready. I'm still at work. I'm very busy today.",
          prompt: "Где сейчас говорящий?",
          options: ["Дома", "На работе", "В кафе"],
          answer: 1
        },
        {
          id: "e11",
          type: "dictation",
          audio: "Are you hungry? No, I'm not."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "Sorry, I'm late. Are you ready?",
          translation: "Прости, я опоздал. Ты готов?"
        },
        {
          id: "e13",
          type: "reading",
          title: "A message from Chloe",
          passage: "Hi, Ben! Are you at home? I'm at the station, but the train isn't here. It's late again! I'm cold and very hungry. Is the café on Green Street open today? I'm not sure. Are Sam and Lucy with you? They aren't at the station, and their phones are off. Please call me! Chloe",
          questions: [
            { prompt: "Where is Chloe?", options: ["At home", "At the station", "At the café"], answer: 1 },
            { prompt: "Is the train at the station?", options: ["Yes, it is.", "Chloe isn't sure.", "No, it isn't."], answer: 2 },
            { prompt: "How is Chloe?", options: ["Cold and hungry", "Happy and ready", "Busy at work"], answer: 0 }
          ]
        }
      ],
      summary: [
        "Вопрос: глагол перед подлежащим — Are you…? Is she…?",
        "Краткий ответ: Yes, I am. / No, I'm not. «Да» не сокращаем.",
        "Отрицание: I'm not, he isn't, we aren't.",
        "Возраст — через to be: I'm thirty, а не «I have thirty years»."
      ]
    },
    {
      id: "a1-u1-l3",
      title: "Алфавит, числа и как пишется имя",
      topic: "Алфавит и числа",
      grammarRef: "to-be",
      theory: "Свои имя, фамилию и почту придётся диктовать по буквам постоянно: в гостинице, банке, по телефону. Поэтому английский алфавит стоит выучить на слух.\n\nБуквы, которые русскоговорящие часто путают:\n\n- **A** звучит «эй», **E** — «и», **I** — «ай».\n- **G** — «джи», а **J** — «джей».\n- **R** — «ар», **Y** — «уай», **W** — «дабл-ю».\n- **H** — «эйч», **Z** в американском варианте — «зи».\n\nДве одинаковые буквы подряд можно назвать **double**: Kirill — K-I-R-I-**double L**.\n\n**Числа.** Главная ловушка — пары вроде 13 и 30:\n\n- **thirteen, fourteen … nineteen** — ударение в конце: thir**TEEN**;\n- **thirty, forty … ninety** — ударение в начале: **THIR**ty.\n\nЗапомни написание: **forty** (без u), **fifteen**, **fifty**. Числа от 21 до 99 пишутся через дефис: **twenty-one, sixty-five**. 100 — **a hundred** или **one hundred**.\n\nНомер телефона читают по одной цифре, а ноль часто называют **oh**: 207 — «two, oh, seven».\n\nПолезные вопросы: **What's your name?** **How do you spell that?** — «Как это пишется?» **What's your phone number?** **How old are you?**",
      examples: [
        ["What's your last name?", "Какая у вас фамилия?"],
        ["How do you spell that?", "Как это пишется?"],
        ["It's B-R-O-W-N.", "Б-Р-А-У-Н (по буквам)."],
        ["My phone number is five, five, five, oh, two, one, nine.", "Мой номер телефона — 555-0219."],
        ["She's fifteen, not fifty!", "Ей пятнадцать, а не пятьдесят!"],
        ["I'm thirty-four.", "Мне тридцать четыре."]
      ],
      vocab: [
        { word: "letter", ipa: "/ˈletər/", translation: "буква", example: "A is the first letter." },
        { word: "spell", ipa: "/spel/", translation: "произносить по буквам, писать", example: "How do you spell your name?" },
        { word: "first name", ipa: "/ˈfɜːrst ˌneɪm/", translation: "имя", example: "My first name is Anna." },
        { word: "last name", ipa: "/ˈlæst ˌneɪm/", translation: "фамилия", example: "What's your last name?" },
        { word: "phone number", ipa: "/ˈfoʊn ˌnʌmbər/", translation: "номер телефона", example: "What's your phone number?" },
        { word: "email", ipa: "/ˈiːmeɪl/", translation: "электронная почта", example: "What's your email?" },
        { word: "address", ipa: "/ˈædres/", translation: "адрес", example: "Is this your address?" },
        { word: "zero", ipa: "/ˈzɪroʊ/", translation: "ноль", example: "Zero is a number too." },
        { word: "thirteen", ipa: "/ˌθɜːrˈtiːn/", translation: "тринадцать", example: "My son is thirteen." },
        { word: "thirty", ipa: "/ˈθɜːrti/", translation: "тридцать", example: "I'm thirty." },
        { word: "a hundred", ipa: "/ə ˈhʌndrəd/", translation: "сто", example: "My grandmother is almost a hundred!" },
        { word: "age", ipa: "/eɪdʒ/", translation: "возраст", example: "Name and age, please." },
        { word: "double", ipa: "/ˈdʌbəl/", translation: "двойной (о буквах: две одинаковые)", example: "It's Anna, with a double N." }
      ],
      dialogue: {
        title: "At the gym",
        context: "Кирилл записывается в спортзал. Администратор заполняет карту клиента.",
        lines: [
          { speaker: "Receptionist", text: "Hello! Welcome to City Gym. What's your first name?", translation: "Здравствуйте! Добро пожаловать в City Gym. Как вас зовут?" },
          { speaker: "Kirill", text: "Kirill.", translation: "Кирилл." },
          { speaker: "Receptionist", text: "How do you spell that?", translation: "Как это пишется?" },
          { speaker: "Kirill", text: "K-I-R-I-double L.", translation: "К-И-Р-И и две Л." },
          { speaker: "Receptionist", text: "And your last name?", translation: "А фамилия?" },
          { speaker: "Kirill", text: "Volkov. V-O-L-K-O-V.", translation: "Волков. В-О-Л-К-О-В." },
          { speaker: "Receptionist", text: "Thank you. How old are you, Kirill?", translation: "Спасибо. Сколько вам лет, Кирилл?" },
          { speaker: "Kirill", text: "I'm thirty-four.", translation: "Тридцать четыре." },
          { speaker: "Receptionist", text: "And what's your phone number?", translation: "А какой у вас номер телефона?" },
          { speaker: "Kirill", text: "It's five, five, five, oh, one, nine, three.", translation: "555-0193." },
          { speaker: "Receptionist", text: "Great. Your card is ready!", translation: "Отлично. Ваша карта готова!" }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "match",
          prompt: "Соедини число и слово.",
          pairs: [
            ["thirteen", "13"],
            ["thirty", "30"],
            ["fifteen", "15"],
            ["fifty", "50"],
            ["eighty-eight", "88"],
            ["a hundred", "100"]
          ]
        },
        {
          id: "e2",
          type: "listen",
          audio: "My phone number is five, five, five, two, oh, eight, one.",
          prompt: "Какой номер телефона ты услышал?",
          options: ["555-2081", "555-2018", "555-2801"],
          answer: 0
        },
        {
          id: "e3",
          type: "listen",
          audio: "I'm forty, and my son is fourteen.",
          prompt: "Сколько лет сыну?",
          options: ["40", "14", "4"],
          answer: 1
        },
        {
          id: "e4",
          type: "gap",
          prompt: "— How old is Lena? — She's ___. (19)",
          answers: ["nineteen", "19"],
          hint: "напиши число словом",
          explanation: "19 — nineteen, ударение в конце: nine-TEEN."
        },
        {
          id: "e5",
          type: "choice",
          prompt: "Как сказать «Мне сорок лет»?",
          options: ["I have forty years.", "I'm forty.", "I'm fourty."],
          answer: 1,
          explanation: "Возраст — через to be. И пишется forty, без u."
        },
        {
          id: "e6",
          type: "choice",
          prompt: "Какая буква звучит как «уай»?",
          options: ["W", "Y", "I"],
          answer: 1,
          explanation: "Y — «уай», W — «дабл-ю», I — «ай»."
        },
        {
          id: "e7",
          type: "choice",
          prompt: "Тебе диктуют имя: «джи — эй — ар — уай». Как оно пишется?",
          options: ["Gary", "Jary", "Gery"],
          answer: 0,
          explanation: "G — «джи», A — «эй», R — «ар», Y — «уай»."
        },
        {
          id: "e8",
          type: "gap",
          prompt: "What is your phone ___?",
          answers: ["number"],
          hint: "номер",
          explanation: "phone number — номер телефона."
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери вопрос: «Как пишется твоя фамилия?»",
          answer: "How do you spell your last name?",
          distractors: ["is"]
        },
        {
          id: "e10",
          type: "dictation",
          audio: "How do you spell your first name?"
        },
        {
          id: "e11",
          type: "speak",
          phrase: "What's your phone number, please?",
          translation: "Какой у вас номер телефона?"
        },
        {
          id: "e12",
          type: "reading",
          title: "A new library card",
          passage: "Hi! My name is Amira Haddad. My first name is Amira: A-M-I-R-A. My last name is Haddad, with a double D. I'm twenty-two, and I'm a student. I'm from Morocco, but now I'm in Toronto. My phone number is four, one, six, five, five, five, oh, two, seven, three. Today I'm at the city library. My new library card is blue, and I'm very happy!",
          questions: [
            { prompt: "How old is Amira?", options: ["32", "22", "12"], answer: 1 },
            { prompt: "Which letter is double in her last name?", options: ["H", "A", "D"], answer: 2 },
            { prompt: "Where is Amira now?", options: ["In Toronto", "In Morocco", "At school"], answer: 0 }
          ]
        }
      ],
      summary: [
        "Трудные буквы: A «эй», E «и», I «ай», G «джи», J «джей», R «ар», Y «уай».",
        "thirTEEN — ударение в конце, THIRty — в начале.",
        "forty без u; 21–99 через дефис: twenty-one.",
        "How do you spell that? — «Как это пишется?»"
      ]
    }
  ]
};

export default unit;
