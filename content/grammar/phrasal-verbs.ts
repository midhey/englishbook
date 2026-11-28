import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "phrasal-verbs",
  title: "Фразовые глаголы в английском: типы, порядок слов, трёхчастные и тонкие значения",
  description: "Фразовые глаголы: разделяемые и неразделяемые, место местоимения, трёхчастные (put up with), значения частиц up, out, off и многозначность. Тест.",
  level: "B1",
  intro: "Фразовый глагол — это глагол плюс частица (up, out, off, on…), которые вместе дают новое значение: give — «давать», а give up — «бросать, сдаваться». В живой речи их очень много: носители говорят find out, а не discover, и put off, а не postpone. Главное — понять, куда ставить дополнение, и привыкнуть, что у одного глагола бывает несколько значений.",
  sections: [
    {
      heading: "Три типа фразовых глаголов",
      text: "**1. Без дополнения (непереходные):** глагол и частица всегда вместе. The plane took off. My car broke down.\n\n**2. Разделяемые:** дополнение может стоять после частицы или между глаголом и частицей. Turn off the light = Turn the light off.\n\n**3. Неразделяемые:** дополнение всегда после частицы. Look after the kids (не look the kids after). Таких глаголов меньше: look after, come across, get over, run into, look into.\n\nРазделяемый глагол или нет — проверяется по словарю: там пишут turn sth off (разделяемый) или look after sb (неразделяемый).",
      formula: [
        "V + particle (без дополнения): wake up, break down",
        "V + particle + object = V + object + particle: pick up the kids / pick the kids up",
        "V + particle + object (только так): look after the kids",
      ],
      examples: [
        ["What time did you wake up?", "Во сколько ты проснулся?"],
        ["Could you fill in this form, please?", "Заполните, пожалуйста, эту анкету."],
        ["I ran into my old teacher at the mall.", "Я случайно встретил своего старого учителя в торговом центре."],
        ["It took her months to get over the flu.", "Ей понадобились месяцы, чтобы оправиться от гриппа."],
      ],
    },
    {
      heading: "Место местоимения: turn it off",
      text: "Самое важное правило для разделяемых глаголов: если дополнение — **местоимение** (it, them, him, her), оно стоит **между глаголом и частицей**.\n\n- Turn off the TV. / Turn the TV off. / Turn **it** off. ✓\n- Turn off it. ✗\n\nУ неразделяемых местоимение, как и любое дополнение, идёт после частицы: look after **them**.",
      formula: ["V + pronoun + particle: put it on, throw them away"],
      examples: [
        ["Your jacket is on the chair. Put it on.", "Твоя куртка на стуле. Надень её."],
        ["These papers are old. Throw them away.", "Эти бумаги старые. Выброси их."],
        ["If you don't know the word, look it up.", "Если не знаешь слово, посмотри его в словаре."],
      ],
    },
    {
      heading: "Что значат частицы",
      text: "Значение фразового глагола не всегда угадывается, но у частиц есть типичные смыслы, и они помогают:\n\n- **up** — до конца, полностью, рост: eat up, use up, grow up, speed up;\n- **down** — уменьшение, остановка: slow down, calm down, cut down on;\n- **out** — наружу, до конца, исчезновение: find out, run out of, sort out, work out;\n- **off** — отделение, отмена, старт: take off, call off, set off, put off;\n- **on** — продолжение: go on, carry on, keep on;\n- **back** — возврат: call back, pay back, give back.",
      examples: [
        ["Slow down! You're driving too fast.", "Сбавь скорость! Ты слишком быстро едешь."],
        ["We've run out of milk.", "У нас закончилось молоко."],
        ["They had to call off the match because of the rain.", "Матч пришлось отменить из-за дождя."],
        ["Please go on — I'm listening.", "Продолжай, я слушаю."],
      ],
    },
    {
      heading: "Трёхчастные фразовые глаголы",
      text: "Некоторые фразовые глаголы состоят из трёх частей: **глагол + частица + предлог**. Они всегда неразделяемые: дополнение (и местоимение тоже) стоит в конце.\n\n- **put up with** — терпеть, мириться;\n- **look forward to** — ждать с нетерпением (дальше -ing!);\n- **come up with** — придумать (идею, решение);\n- **get along / on with** — ладить;\n- **run out of** — израсходовать;\n- **catch up with** — догнать;\n- **look down on** — смотреть свысока;\n- **get away with** — остаться безнаказанным;\n- **cut down on** — сократить потребление.",
      formula: ["V + particle + preposition + object: put up with the noise / put up with it"],
      examples: [
        ["I can't put up with this noise any longer.", "Я больше не могу терпеть этот шум."],
        ["She came up with a brilliant idea for the campaign.", "Она придумала отличную идею для кампании."],
        ["Do you get along with your new boss?", "Ты ладишь со своим новым начальником?"],
        ["He cheated on the test and got away with it.", "Он списал на тесте, и ему это сошло с рук."],
        ["I'm trying to cut down on sugar.", "Я стараюсь есть меньше сахара."],
      ],
    },
    {
      heading: "Один глагол — много значений",
      text: "У многих фразовых глаголов несколько значений, и смысл решает контекст. На продвинутом уровне важно чувствовать эти оттенки:\n\n- **take off**: самолёт взлетает / снять одежду / резко пойти в гору (о карьере, продажах);\n- **pick up**: поднять / забрать кого-то / нахвататься (языка, привычки) / улучшиться;\n- **turn out**: оказаться / прийти (о количестве людей);\n- **make out**: разглядеть, разобрать / понять / делать вид;\n- **work out**: тренироваться / решить, вычислить / сложиться удачно.\n\nВ формальных текстах фразовые глаголы часто заменяют однословными синонимами: find out → discover, put off → postpone, look into → investigate.",
      examples: [
        ["Her singing career really took off after the show.", "После шоу её певческая карьера резко пошла в гору."],
        ["I picked up some Spanish while living in Mexico.", "Я нахватался испанского, пока жил в Мексике."],
        ["The new guy turned out to be really helpful.", "Новенький оказался очень полезным."],
        ["I couldn't make out what the sign said.", "Я не мог разобрать, что написано на табличке."],
        ["Don't worry, everything will work out.", "Не переживай, всё сложится."],
      ],
    },
    {
      heading: "Фразовые глаголы о работе",
      text: "Набор, который пригодится на собеседовании и в офисе:\n\n- **apply for** a job — подать заявку на вакансию;\n- **take on** — взять (обязанности, сотрудника);\n- **set up** — основать, организовать;\n- **carry out** — выполнять (исследование, план);\n- **fill in for** someone — подменить коллегу;\n- **lay off** — сокращать (сотрудников);\n- **hand in** — сдать (работу, заявление);\n- **follow up** — довести до конца, напомнить.",
      examples: [
        ["I applied for a marketing position last week.", "На прошлой неделе я подал заявку на должность в маркетинге."],
        ["She's ready to take on more responsibility.", "Она готова взять на себя больше ответственности."],
        ["Can you fill in for me on Friday?", "Подменишь меня в пятницу?"],
        ["I'll follow up with an email after the call.", "После звонка я пришлю письмо с итогами."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "It's dark. Turn on it, please.",
      right: "It's dark. Turn it on, please.",
      note: "Местоимение у разделяемого фразового глагола ставится между глаголом и частицей.",
    },
    {
      wrong: "Who looks your dog after when you travel?",
      right: "Who looks after your dog when you travel?",
      note: "Look after — неразделяемый глагол: дополнение всегда после частицы.",
    },
    {
      wrong: "I'm looking forward to see you.",
      right: "I'm looking forward to seeing you.",
      note: "В look forward to частица to — предлог, после неё нужен -ing.",
    },
    {
      wrong: "I can't put up this noise.",
      right: "I can't put up with this noise.",
      note: "В трёхчастном глаголе нельзя терять предлог: put up with — «терпеть», а put up — «повесить, поднять».",
    },
    {
      wrong: "We've run out sugar.",
      right: "We've run out of sugar.",
      note: "Перед существительным нужен of: run out of. И обрати внимание: по-русски подлежащее — сахар («сахар закончился»), а в английском — мы.",
    },
  ],
  quiz: [
    {
      prompt: "These boxes are in the way. Can you move ___?",
      options: ["away them", "them away", "away it", "it away them"],
      answer: 1,
      explanation: "Местоимение ставится между глаголом и частицей: move them away.",
    },
    {
      prompt: "My grandma ___ my little sister when my parents are at work.",
      options: ["looks after", "looks for", "looks up", "looks out"],
      answer: 0,
      explanation: "«Присматривать за кем-то» — look after.",
    },
    {
      prompt: "The match was ___ because of the storm.",
      options: ["called back", "called off", "called up", "called on"],
      answer: 1,
      explanation: "Off — отмена: call off = отменить.",
    },
    {
      prompt: "I don't know how she ___ such a clever plan.",
      options: ["came up with", "came across", "came over", "came up"],
      answer: 0,
      explanation: "«Придумать» — трёхчастный глагол come up with.",
    },
    {
      prompt: "We're really looking forward ___ the new office.",
      options: ["to see", "to seeing", "for seeing", "seeing"],
      answer: 1,
      explanation: "Look forward to + -ing: to здесь предлог.",
    },
    {
      prompt: "I can't ___ my roommate's loud music anymore.",
      options: ["put up", "put off", "put up with", "put on"],
      answer: 2,
      explanation: "«Терпеть что-то» — put up with: без with значение другое.",
    },
    {
      prompt: "After the TV ad, sales of the app really ___.",
      options: ["took off", "took up", "took over", "took after"],
      answer: 0,
      explanation: "Take off о продажах или карьере — «резко пойти в гору».",
    },
    {
      prompt: "The company had to ___ forty workers last year.",
      options: ["lay off", "lay down", "set up", "fill in"],
      answer: 0,
      explanation: "«Сократить сотрудников» — lay off.",
    },
  ],
  related: ["collocations", "idioms", "gerund-infinitive", "register"],
};

export default article;
