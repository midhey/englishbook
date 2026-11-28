import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'question-words',
  title: 'Вопросительные слова: who, what, where, when, why, how — порядок слов в вопросе',
  description: 'Вопросительные слова в английском: who, what, where, when, why, how, which, whose, how much, порядок слов в специальном вопросе, ошибки и тест.',
  level: 'A1',
  intro:
    "**Вопросительные слова** (who, what, where…) нужны для специальных вопросов — тех, на которые не ответишь просто «да» или «нет». Главное, что надо запомнить: в английском у вопроса строгий порядок слов. Вопросительное слово — первым, затем вспомогательный глагол, и только потом подлежащее.",
  sections: [
    {
      heading: 'Основные вопросительные слова',
      text: "- **who** — кто\n- **what** — что, какой\n- **where** — где, куда\n- **when** — когда\n- **why** — почему, зачем (ответ: **because…**)\n- **how** — как\n- **which** — какой, который (из нескольких вариантов)\n- **whose** — чей\n\nИ полезные сочетания с how: **how old** (сколько лет), **how much** (сколько — о деньгах и неисчисляемом), **how many** (сколько — о том, что можно посчитать), **how often** (как часто), **how long** (как долго).",
      examples: [
        ['Who is that man in the gray coat?', 'Кто тот мужчина в сером пальто?'],
        ['Whose phone is ringing?', 'Чей телефон звонит?'],
        ['How many cousins do you have?', 'Сколько у тебя двоюродных братьев и сестёр?'],
        ['How often do you see your grandparents?', 'Как часто ты видишься с бабушкой и дедушкой?'],
      ],
    },
    {
      heading: 'Порядок слов: вопросительное слово + вспомогательный глагол + подлежащее',
      text: "В английском вопросе нельзя просто добавить вопросительное слово к утверждению, как в русском («Где ты живёшь?»). Нужен **вспомогательный глагол** перед подлежащим.\n\n- **С to be**: am / is / are ставим перед подлежащим: Where **is** your office?\n- **С обычными глаголами** в Present Simple: **do / does** + подлежащее + глагол: Where **do** you live?\n- **С can**: Where **can** I buy a ticket?",
      formula: ['Вопр. слово + am / is / are + подлежащее ...?', 'Вопр. слово + do / does + подлежащее + V ...?', 'Вопр. слово + can + подлежащее + V ...?'],
      examples: [
        ['Where are your parents from?', 'Откуда твои родители?'],
        ['What does your brother do?', 'Чем занимается твой брат? (Кем работает?)'],
        ['Why do you get up so early?', 'Почему ты встаёшь так рано?'],
        ['When can we meet?', 'Когда мы можем встретиться?'],
      ],
    },
    {
      heading: "Как спросить о человеке: What's he like? What does he look like?",
      text: "Чтобы спросить о человеке, есть три похожих вопроса с разным смыслом:\n\n- **What is he like?** — Какой он (по характеру)? → He's kind and funny.\n- **What does he look like?** — Как он выглядит? → He's tall with short dark hair.\n- **How is he?** — Как он (поживает, как здоровье)? → He's fine, thanks.\n\nА привычное «Как тебя зовут?» по-английски — **What's your name?** Не «How».",
      examples: [
        ["— What's your new boss like? — She's strict but fair.", '— Какая у тебя новая начальница? — Строгая, но справедливая.'],
        ["— What does your cousin look like? — He's short and has curly hair.", '— Как выглядит твой двоюродный брат? — Он невысокий, с кудрявыми волосами.'],
        ["— How is your mom? — She's much better, thanks.", '— Как твоя мама? — Ей гораздо лучше, спасибо.'],
      ],
    },
    {
      heading: 'What или which',
      text: "**What** — когда выбор открытый, вариантов много или они не названы. **Which** — когда выбираем из небольшого известного набора.\n\nWhat color do you like? (вообще любой цвет)\nWhich color do you want — red or blue? (из двух)",
      examples: [
        ['What music do you listen to?', 'Какую музыку ты слушаешь?'],
        ['Which bus goes to the center — the 5 or the 12?', 'Какой автобус идёт в центр — пятый или двенадцатый?'],
        ['Which one is your sister?', 'Которая из них твоя сестра?'],
      ],
    },
    {
      heading: 'Когда do не нужен: Who lives here?',
      text: "Если **who** или **what** — это само подлежащее (мы спрашиваем, **кто** делает действие), вспомогательный do не нужен, и глагол стоит как в утверждении: **Who lives** here? **What happens** next?\n\nСравни: **Who do you love?** — Кого ты любишь? (ты — подлежащее) и **Who loves you?** — Кто тебя любит? (who — подлежащее). Подробнее — в статье про вопросы к подлежащему.",
      examples: [
        ['Who wants a sandwich?', 'Кто хочет бутерброд?'],
        ['Who do you call every evening?', 'Кому ты звонишь каждый вечер?'],
        ['What makes you happy?', 'Что делает тебя счастливым?'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'Where you live?',
      right: 'Where do you live?',
      note: 'В вопросе с обычным глаголом нужен вспомогательный do / does перед подлежащим.',
    },
    {
      wrong: 'How old you are?',
      right: 'How old are you?',
      note: 'В вопросе с to be глагол стоит перед подлежащим: are you, is she.',
    },
    {
      wrong: 'How is your name?',
      right: 'What is your name?',
      note: 'Русское «как тебя зовут» по-английски — What\'s your name?',
    },
    {
      wrong: 'Why she is sad?',
      right: 'Why is she sad?',
      note: 'После вопросительного слова сначала is, потом подлежащее.',
    },
    {
      wrong: 'What does she likes?',
      right: 'What does she like?',
      note: 'После does основной глагол без -s.',
    },
  ],
  quiz: [
    {
      prompt: '___ do you usually have lunch? — At one o\'clock.',
      options: ['Where', 'When', 'Who'],
      answer: 1,
      explanation: 'Ответ — время, значит спрашиваем «когда»: When.',
    },
    {
      prompt: 'Where ___ your sister work?',
      options: ['is', 'do', 'does'],
      answer: 2,
      explanation: 'Your sister = she, обычный глагол work — нужен does.',
    },
    {
      prompt: '— ___ is your teacher like? — She\'s very patient.',
      options: ['How', 'What', 'Who'],
      answer: 1,
      explanation: 'Вопрос о характере — What is … like?',
    },
    {
      prompt: '___ bag is this? Is it yours?',
      options: ['Who', 'Whose', 'Which of'],
      answer: 1,
      explanation: 'Спрашиваем «чья сумка» — Whose.',
    },
    {
      prompt: '___ are you late? — Because I missed the bus.',
      options: ['Why', 'How', 'What'],
      answer: 0,
      explanation: 'Ответ начинается с because, значит вопрос — Why.',
    },
    {
      prompt: 'How ___ brothers and sisters do you have?',
      options: ['much', 'many', 'old'],
      answer: 1,
      explanation: 'Братьев и сестёр можно посчитать, поэтому how many.',
    },
    {
      prompt: 'Выбери правильный вопрос:',
      options: ['What time the film starts?', 'What time does the film start?', 'What time does the film starts?'],
      answer: 1,
      explanation: 'Вопр. слово + does + подлежащее + глагол без -s.',
    },
    {
      prompt: '— What does your dad ___? — He\'s tall and has a beard.',
      options: ['like', 'look like', 'be like'],
      answer: 1,
      explanation: 'Ответ про внешность, поэтому What does he look like?',
    },
  ],
  related: ['present-simple', 'to-be', 'subject-questions', 'indirect-questions'],
};

export default article;
