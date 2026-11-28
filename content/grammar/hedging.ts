import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "hedging",
  title: "Hedging: seem, tend, arguably — как смягчать утверждения в английском",
  description: "Хеджирование в английском (C1–C2): seem, appear, tend to, be likely to, arguably, it could be argued, смягчение в переговорах. Правила, примеры и тест.",
  level: "C1",
  intro: "Хеджирование (hedging) — это осторожная подача мысли: вместо «это так» ты говоришь «похоже, это так» или «можно утверждать, что это так». В английском это норма академического и делового стиля: категоричность звучит самоуверенно, а иногда и грубо. Смягчение помогает показать степень уверенности, оставить место для другого мнения и вежливо не соглашаться — на переговорах, в эссе, в рабочей переписке.",
  sections: [
    {
      heading: "Глаголы: seem, appear, tend, suggest",
      text: "Самые частые инструменты — глаголы, которые ставят между тобой и утверждением небольшую дистанцию:\n\n- **seem / appear + to + V** — «похоже, кажется» (appear — чуть формальнее);\n- **tend to + V** — «как правило, обычно»: говорим о тенденции, а не о законе;\n- **suggest / indicate** — «указывают на»: так пишут о данных вместо prove (доказывают);\n- **It seems / appears that…** — безличный вариант.\n\nДля прошлого используем перфектный инфинитив: He seems to have left. — Похоже, он ушёл. Глаголы seem и appear в этом значении не используются в Continuous.",
      formula: [
        "subject + seem / appear / tend + to + V",
        "subject + seem / appear + to have + V3 (о прошлом)",
        "It seems / appears that + clause",
      ],
      examples: [
        ["The new manager seems to be quite flexible.", "Новый менеджер, похоже, довольно гибкий человек."],
        ["Online courses tend to have lower completion rates.", "Онлайн-курсы, как правило, реже доходят до конца."],
        ["The figures suggest that demand is slowing down.", "Цифры указывают на то, что спрос замедляется."],
        ["The parcel appears to have been opened before delivery.", "Похоже, посылку вскрыли до доставки."],
      ],
    },
    {
      heading: "Модальные глаголы и be likely to",
      text: "Модальные **may, might, could** превращают факт в возможность. **Would** смягчает мнение: I would say…, I would suggest…\n\nВыражения вероятности:\n\n- **be likely / unlikely to + V** — «вероятно / вряд ли»;\n- **be bound to + V** — «наверняка, обязательно» (это не смягчение, а наоборот, уверенность — полезно знать противоположный полюс);\n- **There is a good chance that…** — «есть большая вероятность, что…».\n\nЗапомни разницу: He is likely to come (личная конструкция) и It is likely that he will come (безличная). Смешивать их нельзя.",
      formula: [
        "subject + is likely / unlikely + to + V",
        "It is likely that + subject + will + V",
      ],
      examples: [
        ["Prices are likely to rise again in autumn.", "Цены, вероятно, снова вырастут осенью."],
        ["This could be one reason for the delay.", "Возможно, это одна из причин задержки."],
        ["I would say the risk is fairly low.", "Я бы сказал, что риск довольно низкий."],
        ["She's bound to notice the mistake.", "Она обязательно заметит ошибку."],
      ],
    },
    {
      heading: "Наречия и безличные конструкции",
      text: "Наречия и вводные фразы смягчают утверждение одним словом:\n\n- **arguably** — «пожалуй, можно утверждать»: Arguably, this is her best novel.;\n- **apparently** — «судя по всему, как говорят» (ты не проверял сам);\n- **presumably** — «надо полагать»;\n- **to some extent, to a certain degree** — «в какой-то мере»;\n- **relatively, fairly, somewhat** — «относительно, довольно».\n\nВ академическом тексте помогают безличные конструкции: **It could be argued that…, It is widely believed that…, There is some evidence that…** Они убирают «я» и делают позицию осторожной и объективной.",
      examples: [
        ["Arguably, remote work has changed cities more than any law.", "Пожалуй, удалённая работа изменила города сильнее любого закона."],
        ["Apparently, the café on the corner is closing.", "Говорят, кафе на углу закрывается."],
        ["To some extent, the critics have a point.", "В какой-то мере критики правы."],
        ["It could be argued that the study was too small.", "Можно возразить, что исследование было слишком маленьким."],
      ],
    },
    {
      heading: "Смягчение в переговорах и деловой речи",
      text: "На переговорах хеджирование — это вежливость. Прямое «нет» и «это плохая идея» звучат резко, поэтому англоговорящие используют смягчители:\n\n- **I'm afraid…** — перед плохой новостью;\n- **slightly, a bit, a little** — уменьшают проблему: That's slightly above our budget.;\n- **not quite / not entirely** — вместо прямого отрицания: I'm not entirely convinced.;\n- **would / might + want to** — мягкий совет: You might want to check the figures.;\n- **Past Continuous для просьбы**: I was wondering if we could…\n\nНа уровне C2 добавляется умение комбинировать смягчители, не теряя ясности: сообщение должно оставаться понятным.",
      examples: [
        ["I'm afraid that's slightly more than we can offer.", "Боюсь, это немного больше, чем мы можем предложить."],
        ["I'm not entirely sure this timeline is realistic.", "Я не до конца уверен, что эти сроки реальны."],
        ["You might want to double-check the second clause.", "Возможно, стоит перепроверить второй пункт."],
        ["I was wondering if we could move the call to Friday.", "Я хотел спросить, нельзя ли перенести звонок на пятницу."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "He is likely come tomorrow.",
      right: "He is likely to come tomorrow.",
      note: "После be likely нужен инфинитив с to.",
    },
    {
      wrong: "She is seeming tired today.",
      right: "She seems tired today.",
      note: "Seem в значении «казаться» — глагол состояния, в Continuous не используется.",
    },
    {
      wrong: "The results prove that the method works.",
      right: "The results suggest that the method works.",
      note: "Prove — «доказывают окончательно». В научном и деловом тексте одно исследование обычно suggests или indicates.",
    },
    {
      wrong: "Maybe the price may go up.",
      right: "The price may go up.",
      note: "Двойное смягчение одной и той же мысли звучит неуклюже. Выбери maybe или may.",
    },
    {
      wrong: "He seems that he is angry.",
      right: "He seems to be angry. / It seems that he is angry.",
      note: "Либо личная конструкция (He seems to…), либо безличная (It seems that…). Смешивать их нельзя.",
    },
  ],
  quiz: [
    {
      prompt: "The new rules ___ to have reduced traffic in the center.",
      options: ["seem", "are seeming", "seem that", "seems"],
      answer: 0,
      explanation: "Rules — множественное число, seem в Present Simple, дальше to have + V3 о прошлом результате.",
    },
    {
      prompt: "Young people ___ to spend more time on their phones than older people.",
      options: ["tend", "are tending", "tends", "tending"],
      answer: 0,
      explanation: "Tend to + V описывает общую тенденцию; глагол в Present Simple, подлежащее во множественном числе.",
    },
    {
      prompt: "Prices are ___ to fall before the end of the year.",
      options: ["unlikely", "unlikely that", "probably", "possibly"],
      answer: 0,
      explanation: "Личная конструкция be (un)likely to + V. Probably и possibly не сочетаются с to.",
    },
    {
      prompt: "___, this is the most important invention of the century, although some would disagree.",
      options: ["Arguably", "Obviously", "Undoubtedly", "Certainly"],
      answer: 0,
      explanation: "Вторая часть допускает несогласие, значит нужен смягчитель arguably. Остальные варианты выражают полную уверенность.",
    },
    {
      prompt: "\"Your offer is ___ higher than we expected,\" said the buyer politely.",
      options: ["slightly", "totally", "absolutely", "extremely"],
      answer: 0,
      explanation: "Вежливый покупатель преуменьшает проблему: slightly. Остальные слова усиливают, а не смягчают.",
    },
    {
      prompt: "It ___ that the files were deleted by mistake.",
      options: ["appears", "is appearing", "appears to", "is appeared"],
      answer: 0,
      explanation: "Безличная конструкция It appears that + clause. Appear в этом значении не ставится в Continuous и в пассив.",
    },
    {
      prompt: "The data ___ that sleep affects memory, but more research is needed.",
      options: ["suggest", "prove", "guarantee", "confirm beyond doubt"],
      answer: 0,
      explanation: "Вторая часть («нужны ещё исследования») требует осторожного глагола: suggest. Остальные слишком категоричны.",
    },
  ],
  related: ["modals-of-deduction", "modal-perfects", "register", "discourse-markers"],
};

export default article;
