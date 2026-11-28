import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'countable-uncountable',
  title: 'Исчисляемые и неисчисляемые существительные: much, many, some, any',
  description: 'Исчисляемые и неисчисляемые существительные в английском: списки слов, much/many, some/any, a lot of, a few/a little. Ошибки и тест.',
  level: 'A2',
  intro:
    'Английские существительные делятся на **исчисляемые** (можно посчитать: one apple, two apples) и **неисчисляемые** (нельзя считать по штукам: water, money, advice). От этого зависит, какие слова мы ставим рядом: **many** или **much**, **a few** или **a little**, нужен ли артикль.',
  sections: [
    {
      heading: 'Что такое исчисляемые и неисчисляемые',
      text: '**Исчисляемые** существительные можно посчитать. У них есть единственное и множественное число, с ними используем a / an и числа: a pen, three pens.\n\n**Неисчисляемые** существительные обозначают массу, вещество, абстрактное понятие. Множественного числа у них нет, a / an не ставим, глагол — в единственном числе:\n\n- еда и напитки: milk, bread, rice, water, cheese, sugar\n- материалы: wood, paper, glass, gold\n- абстрактные понятия: information, advice, music, news, time, love\n- другое: money, weather, traffic, furniture, luggage\n\nТак как неисчисляемое нельзя посчитать, его измеряют через единицы: **a glass of** water, **a piece of** advice, **a cup of** tea, **a slice of** bread.',
      examples: [
        ['I have two brothers and a sister.', 'У меня два брата и сестра.'],
        ['The news is good today.', 'Новости сегодня хорошие.'],
        ['Can I give you a piece of advice?', 'Можно дать тебе совет?'],
        ['She drinks a cup of tea every morning.', 'Каждое утро она выпивает чашку чая.'],
      ],
    },
    {
      heading: 'Many, much, a lot of',
      text: 'Для вопроса и отрицания о количестве нужно выбрать правильное слово:\n\n- **many** — с исчисляемыми во множественном числе: many friends\n- **much** — с неисчисляемыми: much money\n- **a lot of / lots of** — подходит к обоим типам, особенно в утверждениях\n\nВопрос о количестве: **How many** apples? **How much** milk?\n\nВ утверждениях much и many звучат формально, поэтому обычно говорят **a lot of**: I have a lot of work.',
      formula: ['many + исчисляемое (мн. ч.)', 'much + неисчисляемое', 'a lot of + любое'],
      examples: [
        ['How many eggs do we need?', 'Сколько нам нужно яиц?'],
        ["I don't have much time today.", 'У меня сегодня мало времени.'],
        ['There are a lot of people in the park.', 'В парке много людей.'],
        ['She has a lot of money.', 'У неё много денег.'],
      ],
    },
    {
      heading: 'Some, any, a few, a little',
      text: '**Some** («немного, несколько») используем в утверждениях, **any** — в отрицаниях и вопросах. Они подходят к обоим типам слов.\n\nИсключение: в предложениях-просьбах и предложениях, когда ждём «да», используем some: Would you like **some** tea?\n\nДля небольшого количества:\n\n- **a few** — несколько (исчисляемые): a few friends\n- **a little** — немного (неисчисляемые): a little sugar\n\nБез a (few, little) значение отрицательное: «мало, почти нет».',
      formula: ['some — утверждения', 'any — вопросы и отрицания', 'a few + исчисляемое', 'a little + неисчисляемое'],
      examples: [
        ['I need some bread and some eggs.', 'Мне нужны хлеб и яйца.'],
        ["We don't have any juice.", 'У нас нет сока.'],
        ['Would you like some coffee?', 'Хочешь кофе?'],
        ['I have a few ideas and a little time.', 'У меня есть несколько идей и немного времени.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'I need an information.',
      right: 'I need some information.',
      note: 'Information неисчисляемое: у него нет a / an и нет множественного числа.',
    },
    {
      wrong: 'The news are bad.',
      right: 'The news is bad.',
      note: 'News выглядит как множественное число, но это неисчисляемое слово, поэтому глагол is.',
    },
    {
      wrong: 'How much people came?',
      right: 'How many people came?',
      note: 'People — исчисляемое во множественном числе, значит many.',
    },
    {
      wrong: 'She gave me many advices.',
      right: 'She gave me a lot of advice.',
      note: 'Advice неисчисляемое: no advices. Используем a lot of или a piece of.',
    },
    {
      wrong: "I don't have some money.",
      right: "I don't have any money.",
      note: 'В отрицательном предложении нужен any.',
    },
  ],
  quiz: [
    {
      prompt: 'How ___ water do you drink every day?',
      options: ['many', 'much', 'few'],
      answer: 1,
      explanation: 'Water неисчисляемое, поэтому how much.',
    },
    {
      prompt: 'There ___ some good news today.',
      options: ['are', 'is', 'have'],
      answer: 1,
      explanation: 'News неисчисляемое, глагол в единственном числе: is.',
    },
    {
      prompt: 'We don\'t have ___ bread at home.',
      options: ['some', 'a', 'any'],
      answer: 2,
      explanation: 'В отрицании используем any; bread неисчисляемое, a не ставим.',
    },
    {
      prompt: 'I have ___ friends in this city, so I feel lonely.',
      options: ['a few', 'few', 'a little'],
      answer: 1,
      explanation: 'Few (без a) значит «почти нет». Это объясняет, почему человеку одиноко.',
    },
    {
      prompt: 'Выбери правильный вариант: «Мне нужен совет».',
      options: ['I need an advice.', 'I need advices.', 'I need some advice.'],
      answer: 2,
      explanation: 'Advice неисчисляемое: без a / an и без -s.',
    },
    {
      prompt: 'Can I have ___ sugar in my tea, please?',
      options: ['a little', 'a few', 'many'],
      answer: 0,
      explanation: 'Sugar неисчисляемое, для небольшого количества используем a little.',
    },
  ],
  related: ['articles', 'plural-nouns', 'there-is-there-are'],
};

export default article;
