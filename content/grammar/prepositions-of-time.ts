import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'prepositions-of-time',
  title: 'Предлоги времени at, on, in: часы, дни, месяцы, даты',
  description: 'Предлоги времени at, on, in простыми словами: время, дни недели, месяцы, времена года, даты и порядковые числительные, когда предлог не нужен. Примеры и тест.',
  level: 'A1',
  intro:
    'Русское «в» перед временем в английском превращается в три разных предлога: **at** five o\'clock, **on** Monday, **in** May. Выбор зависит от того, насколько «большой» отрезок времени: точка, день или период. Здесь же разберём, как называть даты и когда предлог вообще не нужен.',
  sections: [
    {
      heading: 'At, on, in: от точки к периоду',
      text: 'Представь пирамиду: внизу маленькое и точное, наверху большое.\n\n- **at** — точное время и короткие моменты: at 7:30, at noon, at midnight, at night, at lunchtime\n- **on** — дни и даты: on Friday, on my birthday, on New Year\'s Day, on July 4th\n- **in** — части дня, месяцы, времена года, годы, века: in the morning, in March, in winter, in 2010',
      formula: ['at + время: at 6 o\'clock, at night', 'on + день / дата: on Sunday, on May 9th', 'in + месяц / сезон / год / часть дня: in June, in summer, in 1999, in the evening'],
      examples: [
        ['The lesson starts at nine.', 'Урок начинается в девять.'],
        ['I go swimming on Tuesdays.', 'По вторникам я хожу плавать.'],
        ['My birthday is in October.', 'Мой день рождения в октябре.'],
        ['We usually go camping in summer.', 'Летом мы обычно ходим в поход.'],
        ['I can\'t sleep at night.', 'Я не могу спать по ночам.'],
      ],
    },
    {
      heading: 'Части дня и выходные',
      text: 'Говорим **in** the morning, **in** the afternoon, **in** the evening, но **at** night.\n\nЕсли часть дня привязана к конкретному дню, побеждает **on**: **on** Monday morning, **on** Friday night, **on** the evening of June 2nd.\n\nВыходные в американском английском — **on** the weekend (в британском чаще at the weekend).',
      examples: [
        ['I work better in the morning.', 'Утром мне работается лучше.'],
        ['See you on Saturday evening!', 'Увидимся в субботу вечером!'],
        ['What do you do on the weekend?', 'Чем ты занимаешься на выходных?'],
      ],
    },
    {
      heading: 'Месяцы, даты и порядковые числительные',
      text: 'Месяцы пишутся с заглавной буквы: January, February, March, April, May, June, July, August, September, October, November, December. С месяцем — **in**, с конкретной датой — **on**.\n\nВ датах нужны **порядковые** числительные: first (1st), second (2nd), third (3rd), fourth (4th), fifth (5th)… twenty-first (21st). Обычно они образуются через **-th**, но первые три особые: first, second, third.\n\nВ американском английском пишут **May 9** или **May 9th**, а читают «May ninth». Можно сказать и «the ninth of May».',
      formula: ['in + месяц: in April', 'on + дата: on April 12th  (читаем: April twelfth)', '1st first, 2nd second, 3rd third, 4th fourth, 5th fifth, 12th twelfth, 20th twentieth'],
      examples: [
        ['The concert is on March 3rd.', 'Концерт третьего марта.'],
        ['School starts on September first.', 'Учёба начинается первого сентября.'],
        ['My grandma was born in 1952.', 'Бабушка родилась в 1952 году.'],
        ['When is your birthday? — It\'s on the twenty-second of November.', 'Когда твой день рождения? — Двадцать второго ноября.'],
      ],
    },
    {
      heading: 'Времена года и погода',
      text: 'Времена года: **spring, summer, fall** (в британском — autumn), **winter**. С ними — **in**: in spring, in the fall. Артикль the перед сезоном можно ставить или нет: in winter = in the winter.\n\nО погоде в какой-то сезон или месяц говорим через it: **It\'s** cold **in** January. **It** often rains **in** the fall.',
      examples: [
        ['It\'s very hot here in July.', 'В июле здесь очень жарко.'],
        ['It snows a lot in winter.', 'Зимой идёт много снега.'],
        ['The leaves turn yellow in the fall.', 'Осенью листья желтеют.'],
      ],
    },
    {
      heading: 'Когда предлог не нужен',
      text: 'Перед словами **this, next, last, every** и со словами **today, tomorrow, yesterday, tonight** предлог не ставится: next week, last summer, every Sunday, this morning.\n\nСравни: **on** Friday — в пятницу, но **next** Friday — в следующую пятницу (без on).',
      examples: [
        ['I\'m visiting my aunt next month.', 'В следующем месяце я еду к тёте.'],
        ['We met last year.', 'Мы познакомились в прошлом году.'],
        ['He calls his mom every evening.', 'Он звонит маме каждый вечер.'],
        ['What are you doing tonight?', 'Что ты делаешь сегодня вечером?'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'I get up in 7 o\'clock.',
      right: 'I get up at 7 o\'clock.',
      note: 'С точным временем — at, даже если по-русски «в».',
    },
    {
      wrong: 'See you in Monday.',
      right: 'See you on Monday.',
      note: 'С днями недели всегда on.',
    },
    {
      wrong: 'I was born on 1998.',
      right: 'I was born in 1998.',
      note: 'Год — длинный период, с ним in. On — только с конкретным днём: on May 5th, 1998.',
    },
    {
      wrong: 'We are going to Sochi in next summer.',
      right: 'We are going to Sochi next summer.',
      note: 'Перед next, last, this, every предлог не нужен.',
    },
    {
      wrong: 'My birthday is on June five.',
      right: 'My birthday is on June fifth.',
      note: 'В датах читаем порядковое числительное: fifth, а не five.',
    },
  ],
  quiz: [
    {
      prompt: 'The train leaves ___ 6:45.',
      options: ['in', 'on', 'at'],
      answer: 2,
      explanation: 'Точное время — at.',
    },
    {
      prompt: 'Let\'s meet ___ Thursday.',
      options: ['in', 'on', 'at'],
      answer: 1,
      explanation: 'День недели — on.',
    },
    {
      prompt: 'It often rains here ___ November.',
      options: ['on', 'in', 'at'],
      answer: 1,
      explanation: 'Месяц — in.',
    },
    {
      prompt: 'I don\'t drink coffee ___ the evening.',
      options: ['in', 'at', 'on'],
      answer: 0,
      explanation: 'In the morning / afternoon / evening, а at — только с night.',
    },
    {
      prompt: 'We have a party ___ Saturday night.',
      options: ['at', 'in', 'on'],
      answer: 2,
      explanation: 'Часть дня привязана к конкретному дню — тогда on: on Saturday night.',
    },
    {
      prompt: 'I\'m starting a new job ___ week.',
      options: ['next', 'on next', 'in next'],
      answer: 0,
      explanation: 'Перед next предлог не ставится.',
    },
    {
      prompt: 'Halloween is on October ___.',
      options: ['thirty-one', 'thirty-first', 'thirtieth-one'],
      answer: 1,
      explanation: 'В датах нужен порядковый номер: thirty-first (31st).',
    },
    {
      prompt: 'Как прочитать дату 2nd?',
      options: ['twoth', 'second', 'two'],
      answer: 1,
      explanation: 'Первые три порядковых числительных особые: first, second, third.',
    },
  ],
  related: ['present-simple', 'prepositions-of-place', 'adverbs-of-frequency'],
};

export default article;
