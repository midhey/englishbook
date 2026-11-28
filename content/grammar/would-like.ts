import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'would-like',
  title: "Would like: I'd like и Would you like…? — вежливая просьба и предложение",
  description: "I'd like и Would you like в английском: как вежливо заказать еду в кафе, предложить и ответить, разница с I like и I want, ошибки и тест.",
  level: 'A1',
  intro:
    "**Would like** — вежливый способ сказать «я бы хотел(а)». Эта фраза спасает в кафе, магазине, отеле — везде, где ты что-то просишь или заказываешь. А вопрос **Would you like…?** — самый естественный способ что-то предложить: «Хочешь чаю?», «Не хотите присесть?».",
  sections: [
    {
      heading: "Форма: I'd like + существительное или to + глагол",
      text: "Would like одинаково для всех лиц, без -s. В разговоре почти всегда сокращаем: **I'd like, you'd like, she'd like, we'd like**.\n\nПосле would like идёт:\n\n- **существительное**: I'd like a sandwich.\n- **to + глагол**: I'd like **to** book a table.\n\nОтрицание — **wouldn't like**, но в вежливой речи его используют редко. Чтобы отказаться, обычно говорят **No, thank you** или **I'd rather not**.",
      formula: ["I / you / he / she / we / they + 'd like + существительное", "I / you / he / she / we / they + 'd like + to + V"],
      examples: [
        ["I'd like a glass of orange juice, please.", 'Мне, пожалуйста, стакан апельсинового сока.'],
        ["We'd like to see the menu.", 'Мы бы хотели посмотреть меню.'],
        ["My son would like a cheese pizza.", 'Сыну, пожалуйста, пиццу с сыром.'],
        ["I'd like to pay, please.", 'Я бы хотел расплатиться.'],
      ],
    },
    {
      heading: 'Would you like…? — предлагаем',
      text: "Вопрос: **Would** ставим перед подлежащим. Так предлагают еду, напитки, помощь или приглашают куда-то.\n\nКак ответить:\n\n- согласиться: **Yes, please.** / **I'd love to.** (на приглашение) / **Yes, I would.**\n- отказаться: **No, thank you.** / **No, thanks.** / **I'd love to, but I can't.**\n\nВнимание: сокращение 'd не ставится в конце короткого ответа. Правильно **Yes, I would**, а не «Yes, I'd».",
      formula: ['Would you like + существительное?', 'Would you like + to + V?'],
      examples: [
        ['Would you like some more soup?', 'Хочешь ещё супа?'],
        ['— Would you like a cup of tea? — Yes, please.', '— Будешь чай? — Да, спасибо.'],
        ["— Would you like to come to dinner on Friday? — I'd love to!", '— Хочешь прийти к нам на ужин в пятницу? — С удовольствием!'],
        ['What would you like for dessert?', 'Что вы будете на десерт?'],
      ],
    },
    {
      heading: "I like или I'd like: большая разница",
      text: "Не путай две похожие фразы:\n\n- **I like coffee.** — Я люблю кофе (вообще, всегда). Это Present Simple, привычка и вкус.\n- **I'd like a coffee.** — Я бы хотел кофе (сейчас, в эту минуту). Это просьба.\n\nТо же с вопросами: **Do you like** tea? — «Ты любишь чай?», а **Would you like** some tea? — «Хочешь чаю?» (предложение прямо сейчас).",
      examples: [
        ['I like Italian food.', 'Я люблю итальянскую кухню.'],
        ["I'd like the pasta with mushrooms, please.", 'Мне, пожалуйста, пасту с грибами.'],
        ['Do you like ice cream?', 'Ты любишь мороженое?'],
        ['Would you like an ice cream?', 'Хочешь мороженое?'],
      ],
    },
    {
      heading: 'В кафе: другие вежливые фразы',
      text: "Фраза **I want** в просьбе к официанту или продавцу звучит резковато, как детское «хочу!». Лучше выбрать одну из вежливых формул:\n\n- **I'd like** a salad, please.\n- **Can I have** the chicken soup, please?\n- **Could I have** some water, please?\n- **I'll have** the fish. (когда уже решил и заказываешь)\n\nОфициант обычно спрашивает: **Are you ready to order?** / **What would you like?** / **Anything else?** — а в конце ты просишь: **Can I have the bill, please?** (в американском английском чаще **the check**).",
      examples: [
        ["— Are you ready to order? — Yes, I'll have the steak, please.", '— Готовы заказать? — Да, мне стейк, пожалуйста.'],
        ['Could I have some more bread, please?', 'Можно ещё хлеба, пожалуйста?'],
        ['— Anything else? — No, thank you. That\'s all.', '— Что-нибудь ещё? — Нет, спасибо. Это всё.'],
        ['Can we have the check, please?', 'Принесите, пожалуйста, счёт.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "I'd like go to the beach.",
      right: "I'd like to go to the beach.",
      note: 'Перед глаголом после would like нужен to.',
    },
    {
      wrong: 'Do you like some cake?',
      right: 'Would you like some cake?',
      note: 'Когда предлагаешь что-то прямо сейчас, нужен Would you like. Do you like спрашивает, любит ли человек это вообще.',
    },
    {
      wrong: 'I like a black coffee, please.',
      right: "I'd like a black coffee, please.",
      note: "Заказ — это просьба «я бы хотел», поэтому I'd like. I like — «я люблю».",
    },
    {
      wrong: "— Would you like some water? — Yes, I'd.",
      right: '— Would you like some water? — Yes, I would. / Yes, please.',
      note: "В конце короткого ответа сокращение 'd не используется.",
    },
    {
      wrong: 'She would likes a salad.',
      right: 'She would like a salad.',
      note: 'После would глагол like не меняется: никакого -s.',
    },
  ],
  quiz: [
    {
      prompt: "I'd like ___ a table for two, please.",
      options: ['book', 'to book', 'booking'],
      answer: 1,
      explanation: 'Would like + to + глагол: to book.',
    },
    {
      prompt: '— ___ you like some cookies? — Yes, please.',
      options: ['Do', 'Would', 'Are'],
      answer: 1,
      explanation: 'Ответ «Yes, please» показывает, что это предложение. Предлагаем с Would you like…?',
    },
    {
      prompt: '— Do you like jazz? — Yes, I ___.',
      options: ['would', 'do', "'d like"],
      answer: 1,
      explanation: 'Вопрос с Do you like… — о вкусах вообще, поэтому краткий ответ Yes, I do.',
    },
    {
      prompt: "Официанту: «Мне, пожалуйста, овощной суп».",
      options: ['I like the vegetable soup, please.', "I'd like the vegetable soup, please.", 'I would likes the vegetable soup, please.'],
      answer: 1,
      explanation: "Заказ в кафе — I'd like. I like значит «я люблю», а у would like не бывает -s.",
    },
    {
      prompt: "— Would you like to go to the cinema tonight? — ___",
      options: ["I'd love to!", 'Yes, I like.', "Yes, I'd."],
      answer: 0,
      explanation: "Принять приглашение — I'd love to! «Yes, I like» и «Yes, I'd» грамматически неверны.",
    },
    {
      prompt: 'My parents ___ like to visit Spain one day.',
      options: ['would', 'do', 'are'],
      answer: 0,
      explanation: 'Мечта, желание «хотели бы» — would like + to + глагол.',
    },
  ],
  related: ['like-love-hate', 'countable-uncountable', 'can-could', 'modal-verbs'],
};

export default article;
