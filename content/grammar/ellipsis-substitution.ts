import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'ellipsis-substitution',
  title: 'Эллипсис и замена в английском: So do I, Neither can I, I think so, one и ones',
  description: 'Как не повторяться в английском: So do I, Neither do I, I think so, I hope not, one/ones, эллипсис после вспомогательных и to, разговорный эллипсис. Тест.',
  level: 'B2',
  intro: 'Носители английского не любят повторять одно и то же: вместо целой фразы они ставят короткую замену (so, do, one) или просто опускают знакомую часть. Именно поэтому ответ «I like jazz.» — «So do I.» звучит естественно, а «I like jazz too, I like it» — тяжеловесно. Освоив эти приёмы, ты будешь говорить короче и живее, а в эссе избежишь повторов.',
  sections: [
    {
      heading: 'So do I, Neither can I: «я тоже»',
      text: 'Чтобы согласиться с чужой фразой, используем **so** (с утверждением) или **neither / nor** (с отрицанием) + **вспомогательный глагол + подлежащее**. Порядок слов обратный, как в вопросе.\n\nВспомогательный глагол берём из исходной фразы: am → am, can → can, have → have. Если его нет (Present/Past Simple), ставим **do / does / did**.\n\n- I\'m tired. — So am I.\n- I can\'t swim. — Neither can I.\n- She loved the movie. — So did I.\n\nРазговорные варианты: Me too / Me neither. Не согласен — просто вспомогательный глагол без инверсии: I love horror movies. — Oh, I don\'t.',
      formula: ['So + aux + subject (+)', 'Neither / Nor + aux + subject (−)'],
      examples: [
        ["I've never been to Japan. — Neither have I.", 'Я никогда не был в Японии. — Я тоже.'],
        ['Kate works from home. — So does her husband.', 'Кейт работает из дома. — Её муж тоже.'],
        ["I didn't sleep well. — Nor did I.", 'Я плохо спал. — Я тоже.'],
        ["I'm not a fan of jazz. — Really? I am.", 'Я не фанат джаза. — Правда? А я да.'],
      ],
    },
    {
      heading: 'I think so, I hope not: замена целой фразы',
      text: 'После глаголов мнения **so** заменяет целое придаточное, а **not** — его отрицание:\n\n- Is it going to rain? — I think so. / I hope not.\n\nТак работают think, hope, expect, suppose, guess, be afraid, seem, appear.\n\nС think, expect, suppose отрицание обычно ставят на сам глагол: **I don\'t think so** (естественнее, чем I think not). С hope и be afraid — только **not**: I hope not, I\'m afraid not (не I don\'t hope so).',
      formula: ['I think / hope / suppose / guess / expect so', "I don't think / expect so", "I hope not / I'm afraid not"],
      examples: [
        ['Will the store be open on Sunday? — I think so.', 'Магазин будет открыт в воскресенье? — Думаю, да.'],
        ["Is there any cake left? — I'm afraid not.", 'Торт ещё остался? — Боюсь, что нет.'],
        ["Are they coming back today? — I don't think so.", 'Они сегодня вернутся? — Не думаю.'],
      ],
    },
    {
      heading: 'One, ones и do so: замена слов',
      text: '**one / ones** заменяют исчисляемое существительное, чтобы не повторять его: I don\'t like this shirt — can I see the blue **one**? Во множественном — **ones**: These shoes are too small; I need bigger **ones**.\n\nС неисчисляемыми one не используется: I prefer white bread to brown (без one).\n\n**do so / do it / do that** заменяют действие: The doctor told him to rest, and he **did so**. Do so звучит более книжно.',
      examples: [
        ['Which cup is yours? — The one with the cat on it.', 'Какая чашка твоя? — Та, что с котом.'],
        ['My old headphones broke, so I bought new ones.', 'Мои старые наушники сломались, и я купил новые.'],
        ['They asked us to leave the room, and we did so quietly.', 'Нас попросили выйти из комнаты, и мы тихо вышли.'],
      ],
    },
    {
      heading: 'Эллипсис: опускаем, что и так понятно',
      text: 'Часто глагольную часть просто **опускают**, оставляя вспомогательный или модальный глагол:\n\n- I can\'t come to the party, but Anna **can**.\n- Have you finished? — Yes, I **have**.\n- She said she\'d call, and she **did**.\n\nПосле глаголов вроде want, would like, try, plan, have, need, hope оставляют только **to**: Do you want to come? — I\'d love **to**.\n\nВ сложных предложениях с and/but/or можно не повторять подлежащее и вспомогательный: She picked up her bag and (she) left.',
      examples: [
        ["I wanted to call you, but I couldn't.", 'Я хотел тебе позвонить, но не смог.'],
        ['Can you help me tomorrow? — I would if I could.', 'Поможешь мне завтра? — Помог бы, если бы мог.'],
        ["You don't have to stay, but you can if you want to.", 'Ты не обязан оставаться, но можешь, если хочешь.'],
        ['Tom ordered pasta and Mia a salad.', 'Том заказал пасту, а Миа — салат.'],
      ],
    },
    {
      heading: 'Эллипсис в живой речи (C2)',
      text: 'В разговоре начало фразы часто «съедается»: подлежащее, вспомогательный глагол, артикль, there is. Смысл восстанавливается из ситуации.\n\n- (Do you) Want some tea?\n- (I have) Never heard of it.\n- (It) Sounds great!\n- (Have you) Seen my keys?\n- (I\'ll) See you later.\n- (Is there) Anything else?\n\nТакой стиль подходит для чатов и дружеской речи, но не для эссе и делового письма.',
      examples: [
        ['Coming to the gym later?', 'Пойдёшь потом в зал?'],
        ['Seen the new episode yet? — Not yet. No spoilers!', 'Уже видел новую серию? — Ещё нет. Без спойлеров!'],
        ['Sounds like a plan.', 'Звучит как план. / Договорились.'],
        ['Anything else I can do?', 'Чем-нибудь ещё могу помочь?'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "I don't like coffee. — So do I.",
      right: "I don't like coffee. — Neither do I.",
      note: 'Согласие с отрицательной фразой — neither / nor, а не so.',
    },
    {
      wrong: 'I love this song. — So I do.',
      right: 'I love this song. — So do I.',
      note: 'После so и neither порядок слов обратный: вспомогательный глагол перед подлежащим.',
    },
    {
      wrong: "Will it rain tomorrow? — I don't hope so.",
      right: 'Will it rain tomorrow? — I hope not.',
      note: 'С hope отрицание выражается через not после глагола.',
    },
    {
      wrong: 'I lost my umbrella, so I need to buy a new.',
      right: 'I lost my umbrella, so I need to buy a new one.',
      note: 'Прилагательное не может стоять без существительного: нужна замена one.',
    },
    {
      wrong: 'Would you like to join us? — Yes, I would like.',
      right: "Would you like to join us? — Yes, I'd like to.",
      note: 'После would like, want, love при эллипсисе оставляем to.',
    },
  ],
  quiz: [
    {
      prompt: "I've already seen this movie. — So ___ I.",
      options: ['do', 'am', 'have', 'did'],
      answer: 2,
      explanation: 'В исходной фразе вспомогательный have (Present Perfect), его и повторяем: So have I.',
    },
    {
      prompt: "My sister can't drive. — ___ can my brother.",
      options: ['So', 'Neither', 'Either', 'Also'],
      answer: 1,
      explanation: 'Согласие с отрицанием и инверсия — Neither can…',
    },
    {
      prompt: 'Jack went to the concert last night. — So ___ we.',
      options: ['were', 'went', 'did', 'have'],
      answer: 2,
      explanation: 'Past Simple без вспомогательного — подставляем did.',
    },
    {
      prompt: 'Is the museum free on Mondays? — I ___ so.',
      options: ['believe', 'want', 'tell', 'like'],
      answer: 0,
      explanation: 'Глагол мнения + so заменяет придаточное: I believe so. Want, tell и like не глаголы мнения и так не употребляются.',
    },
    {
      prompt: 'Did we win? — I\'m afraid ___.',
      options: ["don't", 'no', 'not', 'so not'],
      answer: 2,
      explanation: "Отрицательная замена после be afraid — not: I'm afraid not.",
    },
    {
      prompt: 'These glasses are dirty. Could you bring me clean ___?',
      options: ['one', 'ones', 'it', 'them'],
      answer: 1,
      explanation: 'Замена исчисляемого существительного во множественном числе после прилагательного — ones.',
    },
    {
      prompt: "I wanted to go hiking, but I ___.",
      options: ["couldn't", "couldn't it", "couldn't to", "couldn't do"],
      answer: 0,
      explanation: 'Эллипсис: после модального глагола опускаем повторяющуюся часть (go hiking).',
    },
    {
      prompt: 'Do you want to come with us? — I\'d love ___!',
      options: ['it', 'to', 'so', 'that'],
      answer: 1,
      explanation: "После would love при эллипсисе остаётся частица to: I'd love to.",
    },
  ],
  related: ['question-tags', 'inversion', 'register', 'linking-words'],
};

export default article;
