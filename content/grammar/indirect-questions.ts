import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "indirect-questions",
  title: "Indirect questions: косвенные вопросы — Could you tell me where…?",
  description: "Косвенные вопросы в английском: Could you tell me where…, Do you know if… Прямой порядок слов, if и whether, без do/does. Примеры, ошибки и тест.",
  level: "B1",
  intro: "Косвенный вопрос — это вежливая «обёртка» для обычного вопроса: вместо Where is the station? говорят Could you tell me where the station is? Так звучит мягче, особенно с незнакомыми людьми, в магазине, в отеле, в поездке. Главное правило: внутри обёртки порядок слов как в утверждении, а do/does/did исчезают.",
  sections: [
    {
      heading: "Вводные фразы",
      text: "Косвенный вопрос начинается с одной из фраз:\n\n- **Could you tell me…?** — Не подскажете…?\n- **Do you know…?** — Вы не знаете…?\n- **Can you tell me…?** — Можете сказать…?\n- **I wonder…** — Интересно… / Не знаю…\n- **I'd like to know…** — Я бы хотел узнать…\n- **Do you have any idea…?** — Вы не представляете…?\n\nЕсли вводная фраза — вопрос, в конце ставим «?», если утверждение (I wonder…, I'd like to know…) — точку.",
      examples: [
        ["Could you tell me what time the museum opens?", "Не подскажете, во сколько открывается музей?"],
        ["Do you know where I can buy a SIM card?", "Вы не знаете, где можно купить сим-карту?"],
        ["I wonder why the train is late.", "Интересно, почему поезд опаздывает."],
      ],
    },
    {
      heading: "Порядок слов: как в утверждении",
      text: "После вопросительного слова (where, what, when, how much…) идёт **подлежащее, потом глагол** — как в обычном предложении, без инверсии.\n\n- Прямой: Where **is the bank**? → Косвенный: Could you tell me where **the bank is**?\n- Прямой: When **will she** arrive? → Косвенный: Do you know when **she will** arrive?",
      formula: [
        "Вводная фраза + вопросительное слово + подлежащее + глагол",
        "Where is it? → Do you know where it is?",
      ],
      examples: [
        ["Can you tell me how much this jacket costs?", "Не подскажете, сколько стоит эта куртка?"],
        ["Do you know where the nearest pharmacy is?", "Вы не знаете, где ближайшая аптека?"],
        ["I'd like to know when the next bus leaves.", "Я бы хотел узнать, когда уходит следующий автобус."],
      ],
    },
    {
      heading: "Без do, does, did",
      text: "Во вспомогательных do / does / did больше нет нужды: они были нужны только для вопросительного порядка. Глагол принимает обычную форму: -s в третьем лице, вторую форму в прошедшем.\n\n- What time **does** the shop **close**? → Do you know what time the shop **closes**?\n- Where **did** you **park**? → Can you remember where you **parked**?",
      examples: [
        ["Could you tell me where you bought those shoes?", "Не скажешь, где ты купила эти туфли?"],
        ["Do you know what this word means?", "Ты не знаешь, что значит это слово?"],
        ["I have no idea how they found us.", "Понятия не имею, как они нас нашли."],
      ],
    },
    {
      heading: "Вопросы без вопросительного слова: if и whether",
      text: "Если прямой вопрос общий (ответ «да / нет»), в косвенном появляется **if** или **whether** — «ли».\n\n- Is the pool open? → Do you know **if** the pool is open?\n- Does this bus go downtown? → Could you tell me **whether** this bus goes downtown?\n\nWhether чуть формальнее, и только whether можно поставить прямо перед or not: whether or not.",
      formula: ["Вводная фраза + if / whether + подлежащее + глагол"],
      examples: [
        ["Do you know if breakfast is included?", "Вы не знаете, входит ли завтрак?"],
        ["Could you check whether there are any seats left?", "Не могли бы вы проверить, остались ли места?"],
        ["I wonder if they accept credit cards here.", "Интересно, принимают ли здесь кредитные карты."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "Could you tell me where is the station?",
      right: "Could you tell me where the station is?",
      note: "В косвенном вопросе после where — прямой порядок слов: подлежащее, затем глагол.",
    },
    {
      wrong: "Do you know what time does the film start?",
      right: "Do you know what time the film starts?",
      note: "Does в косвенном вопросе не нужен, глагол получает -s.",
    },
    {
      wrong: "Can you tell me is the café open?",
      right: "Can you tell me if the café is open?",
      note: "Общий вопрос в косвенной форме вводится словом if или whether («ли»).",
    },
    {
      wrong: "I wonder where did she go?",
      right: "I wonder where she went.",
      note: "После I wonder — утверждение: прямой порядок, без did и с точкой в конце.",
    },
  ],
  quiz: [
    {
      prompt: "Excuse me, could you tell me where ___?",
      options: ["is the post office", "the post office is", "does the post office", "the post office does"],
      answer: 1,
      explanation: "Косвенный вопрос: прямой порядок слов — подлежащее, потом глагол.",
    },
    {
      prompt: "Do you know what time the last train ___?",
      options: ["does leave", "leave", "leaves", "is leave"],
      answer: 2,
      explanation: "Без does, глагол в третьем лице получает -s.",
    },
    {
      prompt: "Could you tell me ___ this seat is free?",
      options: ["what", "if", "that", "is"],
      answer: 1,
      explanation: "Вопрос «да / нет» в косвенной форме вводится через if («ли»).",
    },
    {
      prompt: "I'd like to know how much ___.",
      options: ["the tickets cost", "do the tickets cost", "cost the tickets", "the tickets do cost"],
      answer: 0,
      explanation: "Прямой порядок без do: the tickets cost.",
    },
    {
      prompt: "Do you remember where ___ the car?",
      options: ["did we park", "we parked", "we did park", "parked we"],
      answer: 1,
      explanation: "Did исчезает, глагол во второй форме, порядок прямой: we parked.",
    },
    {
      prompt: "I wonder ___ or not they'll agree.",
      options: ["if", "that", "whether", "what"],
      answer: 2,
      explanation: "Прямо перед or not ставится только whether.",
    },
    {
      prompt: "Can you tell me when ___ back?",
      options: ["will Mr. Lee be", "Mr. Lee will be", "Mr. Lee be will", "does Mr. Lee be"],
      answer: 1,
      explanation: "Подлежащее перед вспомогательным глаголом: Mr. Lee will be.",
    },
  ],
  related: ["question-words", "reported-speech", "question-tags"],
};

export default article;
