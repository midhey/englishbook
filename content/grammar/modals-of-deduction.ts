import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "modals-of-deduction",
  title: "Modals of deduction: must, might, could, can't — предположения в английском",
  description: "Как делать предположения в английском: must, may, might, could, can't. Степень уверенности, must be + -ing, must have done, ошибки и тест.",
  level: "B1",
  intro: "Модальные глаголы помогают не только говорить о правилах и умениях, но и строить догадки: «он, должно быть, устал», «может, она дома», «не может быть, что это правда». Выбор глагола показывает, насколько ты уверен. После модального глагола идёт инфинитив без to, а для догадок о прошлом — have + V3.",
  sections: [
    {
      heading: "Шкала уверенности",
      text: "Представь линейку от «точно да» до «точно нет»:\n\n- **must** — почти уверен, что да («должно быть, наверняка»);\n- **may / might / could** — возможно, 50 на 50 («может быть»);\n- **may not / might not** — возможно, нет;\n- **can't / couldn't** — почти уверен, что нет («не может быть»).\n\nВажно: противоположность must в догадках — **can't**, а не mustn't. Mustn't означает запрет.",
      formula: [
        "must + V — уверен, что да",
        "may / might / could + V — возможно",
        "can't + V — уверен, что нет",
      ],
      examples: [
        ["You've been driving for ten hours. You must be tired.", "Ты за рулём десять часов. Ты, должно быть, устал."],
        ["Take an umbrella. It might rain later.", "Возьми зонт. Позже может пойти дождь."],
        ["That can't be Alex — he's in Tokyo this week.", "Это не может быть Алекс: он на этой неделе в Токио."],
        ["Jen isn't answering. She may be in a meeting.", "Джен не отвечает. Может, она на совещании."],
      ],
    },
    {
      heading: "Догадки о том, что происходит сейчас",
      text: "Если предполагаешь о действии в процессе, используй **модальный глагол + be + V-ing**.",
      formula: ["must / might / can't + be + V-ing"],
      examples: [
        ["The lights are on. They must be working late.", "Свет горит. Они, наверное, работают допоздна."],
        ["He's smiling at his phone. He might be chatting with Kate.", "Он улыбается в телефон. Может, переписывается с Кейт."],
        ["She can't be sleeping — I just heard music in her room.", "Она не может спать: я только что слышал музыку у неё в комнате."],
      ],
    },
    {
      heading: "Догадки о прошлом: must have done",
      text: "Чтобы предположить о том, что уже случилось, после модального глагола ставь **have + V3** (have не меняется на has).\n\n- **must have** — наверняка было;\n- **may / might / could have** — возможно, было;\n- **can't / couldn't have** — не может быть, чтобы было.\n\nПодробнее о модальных глаголах с have — в статье Modal Perfects.",
      formula: ["must / might / could / can't + have + V3"],
      examples: [
        ["The street is wet. It must have rained at night.", "Улица мокрая. Ночью, наверное, шёл дождь."],
        ["I can't find my keys. I might have left them at work.", "Не могу найти ключи. Может, я оставил их на работе."],
        ["Dan can't have written this — he doesn't speak French.", "Дэн не мог это написать: он не говорит по-французски."],
      ],
    },
    {
      heading: "may, might, could: есть ли разница?",
      text: "В догадках **may, might и could** почти синонимы. Might звучит чуть менее уверенно, may — чуть формальнее.\n\nНо в отрицании разница есть:\n\n- **might not / may not** — «возможно, нет»: She might not know.\n- **couldn't** — «не может быть», как can't: She couldn't know — она никак не могла знать.\n\nВ вопросах о вероятности обычно используют could или might, а не may: Could it be a mistake?",
      examples: [
        ["The package might not arrive until Monday.", "Посылка, возможно, не придёт до понедельника."],
        ["Could this be the right address?", "Может, это и есть нужный адрес?"],
        ["He couldn't be the thief. He was with us all evening.", "Он никак не может быть вором. Он весь вечер был с нами."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "She mustn't be at home — her car is gone.",
      right: "She can't be at home — her car is gone.",
      note: "В догадках «не может быть» — это can't. Mustn't означает запрет («нельзя»).",
    },
    {
      wrong: "He must to be hungry.",
      right: "He must be hungry.",
      note: "После модальных глаголов инфинитив без to.",
    },
    {
      wrong: "They must went home already.",
      right: "They must have gone home already.",
      note: "Для догадки о прошлом: модальный глагол + have + V3, а не форма прошедшего времени.",
    },
    {
      wrong: "Maybe he is might late.",
      right: "He might be late.",
      note: "Might уже значит «может быть», дублировать maybe и is не нужно.",
    },
  ],
  quiz: [
    {
      prompt: "You've just run ten kilometers. You ___ be exhausted!",
      options: ["can't", "must", "mustn't", "needn't"],
      answer: 1,
      explanation: "Логичный вывод с высокой уверенностью: must.",
    },
    {
      prompt: "That ___ be Maria's bag — hers is red, and this one is blue.",
      options: ["must", "might", "can't", "mustn't"],
      answer: 2,
      explanation: "Уверены, что нет: can't. Mustn't в догадках не используется.",
    },
    {
      prompt: "I'm not sure where Tim is. He ___ be at the gym.",
      options: ["must", "can't", "might", "has to"],
      answer: 2,
      explanation: "Неуверенное предположение («может быть») — might.",
    },
    {
      prompt: "The window is broken. Someone must ___ it with a ball.",
      options: ["hit", "have hit", "hitting", "to hit"],
      answer: 1,
      explanation: "Догадка о прошлом: must have + V3.",
    },
    {
      prompt: "Listen! Someone ___ be playing the piano downstairs.",
      options: ["must", "can't", "mustn't", "shouldn't"],
      answer: 0,
      explanation: "Мы слышим музыку, поэтому уверены: must be + V-ing.",
    },
    {
      prompt: "She ___ have seen us — she walked right past without saying hello.",
      options: ["must", "can't", "mustn't", "should"],
      answer: 1,
      explanation: "Если бы увидела, поздоровалась бы. Значит, уверены, что не видела: can't have seen.",
    },
    {
      prompt: "Leo isn't sure, but he ___ not come to the party tonight.",
      options: ["will", "must", "might", "can't"],
      answer: 2,
      explanation: "Лео не уверен, значит «возможно, не придёт» — might not. Will not и must not звучат как уверенность или запрет.",
    },
  ],
  related: ["modal-verbs", "modal-perfects", "can-could"],
};

export default article;
