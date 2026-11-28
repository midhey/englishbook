import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "modal-verbs",
  title: "Модальные глаголы в английском: can, must, should, may и другие",
  description: "Модальные глаголы простыми словами: can, could, must, have to, should, may, might. Способность, обязанность, совет, вероятность. Примеры и тест.",
  level: "B1",
  intro: "Модальные глаголы выражают наше отношение к действию: можем, должны, стоит, разрешено или возможно. Они стоят перед смысловым глаголом и работают по особым правилам: не меняются по лицам, не принимают -s и не требуют do/does в вопросах. Выучив пять-шесть основных модальных глаголов, ты сильно расширишь свою речь.",
  sections: [
    {
      heading: "Общие правила модальных глаголов",
      text: "Модальные глаголы (can, could, may, might, must, should, will, would) подчиняются одним правилам:\n\n- после них идёт **инфинитив без to**: I can swim, а не I can to swim;\n- в 3-м лице нет окончания -s: she can, he must;\n- вопрос образуем перестановкой: Can you help?;\n- отрицание — добавлением not: can't, mustn't, shouldn't;\n- у них нет формы инфинитива и V-ing, поэтому для будущего или прошедшего иногда нужны замены (can — will be able to, must — had to).",
      formula: [
        "+  подлежащее + модальный глагол + V (без to)",
        "−  подлежащее + модальный глагол + not + V",
        "?  Модальный глагол + подлежащее + V?",
      ],
      examples: [
        ["She can speak three languages.", "Она умеет говорить на трёх языках."],
        ["You shouldn't worry so much.", "Тебе не стоит так сильно волноваться."],
        ["Could you open the window, please?", "Не могли бы вы открыть окно?"],
      ],
    },
    {
      heading: "Can, could, be able to: способность и разрешение",
      text: "**Can** — умение или возможность в настоящем, а также неформальная просьба и разрешение.\n\n**Could** — умение в прошлом (общее) и более вежливая просьба: Could you help me?\n\nЕсли речь о том, что удалось сделать один раз в конкретной ситуации, используем **was/were able to**, а не could: I was able to fix the bike yesterday.\n\nДля будущего: will be able to.",
      examples: [
        ["I can ride a bike, but I can't drive.", "Я умею ездить на велосипеде, но не умею водить машину."],
        ["When I was five, I could already read.", "В пять лет я уже умел читать."],
        ["Can I borrow your pen?", "Можно одолжить твою ручку?"],
        ["After the course, you will be able to order food in English.", "После курса ты сможешь заказывать еду по-английски."],
      ],
    },
    {
      heading: "Must, have to, should: обязанность и совет",
      text: "**Must** — сильная обязанность, которая идёт от самого говорящего или является правилом: I must call my mother tonight.\n\n**Have to** — внешняя необходимость (закон, график, начальник). Для прошлого — had to, для будущего — will have to.\n\n**Should / ought to** — совет, рекомендация: «стоит», «следует».\n\nОчень важная разница в отрицании:\n- **mustn't** — запрещено, нельзя: You mustn't smoke here.\n- **don't have to** — не обязательно, можно не делать: You don't have to come.",
      examples: [
        ["I must finish this today. It's very important.", "Я должен закончить это сегодня. Это очень важно."],
        ["He has to wear a uniform at work.", "Ему приходится носить форму на работе."],
        ["You should drink more water.", "Тебе стоит пить больше воды."],
        ["You don't have to wait for me.", "Тебе не обязательно меня ждать."],
        ["You mustn't touch that wire!", "Нельзя трогать этот провод!"],
      ],
    },
    {
      heading: "May, might, must, can't: предположения",
      text: "Модальные глаголы помогают выразить, насколько мы уверены.\n\n- **must** — почти уверен, что это правда: He must be tired.\n- **may / might / could** — возможно, вероятность примерно 50 на 50 (might чуть менее вероятно): It might rain later.\n- **can't** — почти уверен, что это неправда: That can't be Sam, he is in Paris.\n\nДля прошлого используем модальный глагол + have + V3: She must have forgotten, They might have left.",
      examples: [
        ["You've been working all day. You must be tired.", "Ты работал весь день. Должно быть, устал."],
        ["I might go to the party, but I'm not sure.", "Возможно, я пойду на вечеринку, но не уверен."],
        ["That can't be true!", "Не может быть, чтобы это было правдой!"],
        ["He must have missed the bus.", "Он, наверное, опоздал на автобус."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "She cans swim very well.",
      right: "She can swim very well.",
      note: "Модальные глаголы не принимают окончание -s в 3-м лице.",
    },
    {
      wrong: "I must to go now.",
      right: "I must go now.",
      note: "После модального глагола инфинитив без частицы to (исключения: ought to, have to).",
    },
    {
      wrong: "You mustn't come if you don't want to.",
      right: "You don't have to come if you don't want to.",
      note: "Mustn't означает запрет. Если действие просто необязательно, нужен don't have to.",
    },
    {
      wrong: "Do you can help me?",
      right: "Can you help me?",
      note: "Вопрос с модальным глаголом строится перестановкой, без do/does.",
    },
    {
      wrong: "Yesterday I must work late.",
      right: "Yesterday I had to work late.",
      note: "У must нет формы прошедшего времени, для прошлого используем had to.",
    },
  ],
  quiz: [
    {
      prompt: "You ___ park here. It's forbidden.",
      options: ["don't have to", "mustn't", "needn't to", "can to"],
      answer: 1,
      explanation: "Mustn't выражает запрет. Don't have to значило бы «не обязательно».",
    },
    {
      prompt: "It's Sunday, so we ___ get up early.",
      options: ["mustn't", "can't to", "don't have to", "shouldn't to"],
      answer: 2,
      explanation: "В воскресенье вставать рано не обязательно: don't have to.",
    },
    {
      prompt: "Last week the printer broke, so I ___ send the documents by hand.",
      options: ["must", "had to", "have to", "should to"],
      answer: 1,
      explanation: "Прошедшая необходимость выражается через had to, так как у must нет формы прошедшего.",
    },
    {
      prompt: "Her lights are off. She ___ be asleep.",
      options: ["must", "can", "has to", "ought"],
      answer: 0,
      explanation: "Это логичный вывод, почти уверенность: must be.",
    },
    {
      prompt: "I'm not sure, but it ___ snow tomorrow.",
      options: ["must", "might", "has to", "mustn't"],
      answer: 1,
      explanation: "Might — возможно, но без уверенности.",
    },
    {
      prompt: "Выбери правильный вопрос.",
      options: ["Does he can swim?", "Can he swims?", "Can he swim?", "Does he swim can?"],
      answer: 2,
      explanation: "Вопрос строится перестановкой: Can + подлежащее + глагол без to и без -s.",
    },
  ],
  related: ["conditionals", "future-forms", "present-perfect"],
};

export default article;
