import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'modal-perfects',
  title: "Modal perfects: must have, might have, can't have, should have, needn't have",
  description: "Модальные глаголы с have done: догадки о прошлом, упрёки и сожаления, needn't have и didn't need to, be bound to, be likely to. Примеры, ошибки и тест.",
  level: 'B2',
  intro: "Модальный глагол + have + V3 переносит модальность в прошлое. Так мы строим догадки («он, должно быть, забыл»), упрекаем и сожалеем («надо было сказать раньше»), говорим о несостоявшихся возможностях («мог бы и позвонить»). А выражения be bound to и be likely to помогают оценить вероятность будущего — их разберём в конце.",
  sections: [
    {
      heading: 'Формула и шкала уверенности',
      text: 'Формула одна для всех: **модальный глагол + have + V3**. В речи have почти всегда сокращается: must\'ve, might\'ve, should\'ve (не путай с of — пишется **have**).\n\nДогадки о прошлом по степени уверенности:\n\n- **must have** — почти уверен, что да («должно быть»);\n- **may have / might have / could have** — возможно, 50 на 50 («может быть»);\n- **can\'t have / couldn\'t have** — почти уверен, что нет («не может быть, чтобы»).\n\nВопрос о вероятности в прошлом: Could he have taken the wrong bus? (не must и не may).',
      formula: ['must / might / may / could / can\'t / couldn\'t + have + V3', 'should / ought to / needn\'t / would + have + V3'],
      examples: [
        ["The streets are wet — it must have rained last night.", 'Улицы мокрые — ночью, должно быть, шёл дождь.'],
        ["Eva isn't answering. She might have left her phone at home.", 'Ева не отвечает. Может быть, она оставила телефон дома.'],
        ["He can't have finished the book already — he only started it yesterday.", 'Не может быть, чтобы он уже дочитал книгу: он только вчера начал.'],
        ['Could someone have taken my umbrella by mistake?', 'Мог кто-то взять мой зонт по ошибке?'],
      ],
    },
    {
      heading: 'Should have: упрёк и сожаление',
      text: '**should have + V3** — «надо было» (но этого не сделали). **shouldn\'t have + V3** — «не надо было» (а сделали). Так мы упрекаем других или жалеем о своих решениях.\n\n**ought to have** значит то же, но звучит более формально.\n\nСравни с wish: I should have called her = I wish I had called her.',
      examples: [
        ['You should have told me you were vegetarian!', 'Надо было сказать мне, что ты вегетарианец!'],
        ["I shouldn't have eaten that third slice of cake.", 'Не стоило мне есть третий кусок торта.'],
        ['We ought to have booked the tickets in advance.', 'Нам следовало забронировать билеты заранее.'],
      ],
    },
    {
      heading: 'Could have и would have: несостоявшееся',
      text: '**could have + V3** — была возможность, но ей не воспользовались: You could have asked me for help — мог бы и попросить. Иногда это лёгкий упрёк.\n\nТакже could have = «чуть не»: We could have died! — мы же могли погибнуть!\n\n**would have + V3** — что произошло бы при других обстоятельствах (это главная часть Third Conditional): I would have come, but I was ill.\n\n**couldn\'t have + V3** + сравнительная степень — «лучше и быть не могло»: The weather couldn\'t have been better.',
      examples: [
        ['You could have warned me about the traffic!', 'Мог бы и предупредить меня о пробках!'],
        ['I would have helped you, but nobody told me.', 'Я бы помог, но мне никто не сказал.'],
        ["The trip couldn't have gone better.", 'Поездка прошла лучше некуда.'],
      ],
    },
    {
      heading: "Needn't have или didn't need to",
      text: 'Тонкое и важное различие:\n\n- **needn\'t have + V3** — действие **сделали**, но оно оказалось ненужным: I needn\'t have cooked so much — зря я столько наготовил (а наготовил).\n- **didn\'t need to + V** — действие было не нужно, и обычно его **не делали** (или неважно, делали ли): I didn\'t need to cook — мне не нужно было готовить.\n\nВ американском английском needn\'t have звучит книжно, вместо него часто говорят didn\'t have to / didn\'t need to + контекст: I didn\'t need to bring a coat after all.',
      examples: [
        ["We needn't have hurried — the train was twenty minutes late.", 'Зря мы торопились: поезд опоздал на двадцать минут.'],
        ["I didn't need to buy milk because we still had some.", 'Мне не нужно было покупать молоко: у нас ещё было.'],
        ["You needn't have brought a gift, but thank you!", 'Не стоило приносить подарок, но спасибо!'],
      ],
    },
    {
      heading: 'Be bound to, be likely to, be sure to (C1)',
      text: 'Эти выражения оценивают вероятность, чаще всего **будущего**, и звучат естественнее модальных глаголов в аналитике и деловой речи:\n\n- **be bound to / be sure to / be certain to + V** — точно, неизбежно: Prices are bound to rise.\n- **be likely to + V** — вероятно: She\'s likely to be late.\n- **be unlikely to + V** — вряд ли: They\'re unlikely to agree.\n\nУ likely есть вариант с it: **It is likely that** the meeting will be postponed.\n\nДля прошлого используют перфектный инфинитив: He\'s bound to have heard the news — он наверняка уже слышал новость.',
      formula: ['be bound / sure / certain to + V', 'be (un)likely to + V', 'be bound / likely to + have + V3 (о прошлом)'],
      examples: [
        ['If you leave the milk out, it is bound to go sour.', 'Если оставить молоко на столе, оно точно прокиснет.'],
        ["The new model is likely to cost more than the old one.", 'Новая модель, скорее всего, будет стоить дороже старой.'],
        ["They're unlikely to reply before Monday.", 'Вряд ли они ответят до понедельника.'],
        ["She's bound to have seen the email by now.", 'Она наверняка уже видела это письмо.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'He must have to forget about the meeting.',
      right: 'He must have forgotten about the meeting.',
      note: 'После must have — третья форма глагола (V3), без to.',
    },
    {
      wrong: 'I should of called you.',
      right: 'I should have called you.',
      note: "На слух should've похоже на should of, но пишется только have.",
    },
    {
      wrong: "She mustn't have seen us — she didn't say hello.",
      right: "She can't have seen us — she didn't say hello.",
      note: "Уверенное «не может быть, чтобы» о прошлом — can't have / couldn't have. Mustn't have в этом значении не используют.",
    },
    {
      wrong: "I needn't have taken a taxi, so I walked.",
      right: "I didn't need to take a taxi, so I walked.",
      note: "Needn't have + V3 значит, что действие сделали (зря). Если его не делали — didn't need to + V.",
    },
    {
      wrong: 'Prices are bound rising next year.',
      right: 'Prices are bound to rise next year.',
      note: 'Be bound / likely / sure — с инфинитивом с to.',
    },
  ],
  quiz: [
    {
      prompt: "Your keys are on the table. You ___ them when you came in.",
      options: ["must have left", "can't have left", 'should have left', "needn't have left"],
      answer: 0,
      explanation: 'Логический вывод из факта (ключи на столе) — почти уверены: must have + V3.',
    },
    {
      prompt: "Tom ___ the cake — he's allergic to nuts and it's full of them.",
      options: ['must have eaten', "can't have eaten", 'should have eaten', 'needed to eat'],
      answer: 1,
      explanation: "Уверены, что этого не было: can't have + V3.",
    },
    {
      prompt: "I failed the test. I ___ more.",
      options: ['must have studied', 'should have studied', "can't have studied", 'needn\'t have studied'],
      answer: 1,
      explanation: 'Сожаление о прошлом («надо было больше заниматься») — should have + V3.',
    },
    {
      prompt: "We ___ so much food — half the guests didn't come.",
      options: ["needn't have bought", "don't need to buy", "mustn't have bought", "couldn't buy"],
      answer: 0,
      explanation: "Еду купили, но это оказалось лишним — needn't have + V3.",
    },
    {
      prompt: "I'm not sure where Sam is. He ___ gone to the gym.",
      options: ['must', 'might have', "can't have", 'should'],
      answer: 1,
      explanation: 'Неуверенная догадка о прошлом — might have + V3.',
    },
    {
      prompt: "You ___ me! I would have picked you up from the airport.",
      options: ['could have called', 'must have called', "can't have called", "needn't have called"],
      answer: 0,
      explanation: 'Была возможность, но ей не воспользовались, лёгкий упрёк: could have + V3.',
    },
    {
      prompt: "Don't worry about the rain — the forecast says it ___ clear up by noon.",
      options: ['is bound', 'is likely to', 'is likely', 'bounds to'],
      answer: 1,
      explanation: 'Be likely to + V — «скорее всего». Без to (is bound, is likely) конструкция неполная.',
    },
    {
      prompt: "With so many people invited, someone is bound ___ late.",
      options: ['being', 'to be', 'be', 'to being'],
      answer: 1,
      explanation: 'Be bound to + инфинитив: «кто-нибудь обязательно опоздает».',
    },
  ],
  related: ['modals-of-deduction', 'modal-verbs', 'wishes', 'conditionals'],
};

export default article;
