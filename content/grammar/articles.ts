import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'articles',
  title: 'Артикли a, an, the в английском: правила и примеры',
  description: 'Артикли в английском без паники: когда нужны a, an, the и когда артикля нет. Простые правила, примеры, ошибки русскоязычных и тест.',
  level: 'A1',
  intro:
    'В русском языке артиклей нет, поэтому они кажутся странными. Но идея простая: артикль показывает, **знаком ли собеседнику предмет**. **A / an** — «какой-то, один из многих», **the** — «тот самый, известный нам». Иногда артикль не нужен вообще (нулевой артикль).',
  sections: [
    {
      heading: 'A и an: неопределённый артикль',
      text: 'A / an используем с **исчисляемыми существительными в единственном числе**, когда предмет называем впервые или говорим «какой-то», «один».\n\nВыбор между a и an зависит от **звука**, а не от буквы:\n\n- перед согласным звуком — **a**: a dog, a university (звук «ю»), a house\n- перед гласным звуком — **an**: an apple, an hour (h не читается), an umbrella\n\nA / an также используем, когда называем профессию или определяем, что это за предмет.',
      formula: ['a + согласный звук: a book', 'an + гласный звук: an orange'],
      examples: [
        ['I have a sister and an uncle.', 'У меня есть сестра и дядя.'],
        ['She wants to be a pilot.', 'Она хочет стать пилотом.'],
        ['It takes an hour to get there.', 'Туда добираться час.'],
        ['He bought a useful app.', 'Он купил полезное приложение.'],
      ],
    },
    {
      heading: 'The: определённый артикль',
      text: '**The** ставим, когда собеседник понимает, о каком именно предмете речь:\n\n- предмет **уже упоминался**: I saw a cat. The cat was black.\n- предмет **единственный** в своём роде: the sun, the moon, the internet\n- ясно из ситуации: Close the door, please. (та дверь, которая рядом)\n- перед превосходной степенью и порядковыми числами: the best, the first\n\nThe употребляется и с единственным, и со множественным числом, и с неисчисляемыми словами: the books, the water on the floor.',
      formula: ['first mention: a / an + noun', 'next mention: the + noun'],
      examples: [
        ['We have a dog. The dog is very friendly.', 'У нас есть собака. Собака очень дружелюбная.'],
        ['The moon is bright tonight.', 'Луна сегодня яркая.'],
        ['Can you open the window?', 'Можешь открыть окно?'],
        ['This is the best cake I know.', 'Это лучший торт из всех, что я знаю.'],
      ],
    },
    {
      heading: 'Когда артикля нет',
      text: 'Артикль не нужен:\n\n- перед **существительными во множественном числе** и **неисчисляемыми**, когда говорим вообще: I like dogs. Music helps me relax.\n- перед **именами людей**, большинством **стран и городов**: Paris, Poland, Anna\n- с названиями **языков и школьных предметов**: I study French and physics.\n- в устойчивых выражениях: **go to school / work / bed**, **have breakfast / lunch / dinner**, **by bus / by car**\n\nСравни: I like **the** music in this café (конкретная музыка) и I like music (музыка вообще).',
      examples: [
        ['Cats sleep a lot.', 'Кошки много спят.'],
        ['My friend lives in Spain.', 'Мой друг живёт в Испании.'],
        ['We have dinner at seven.', 'Мы ужинаем в семь.'],
        ['I go to work by bike.', 'Я езжу на работу на велосипеде.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'I have dog.',
      right: 'I have a dog.',
      note: 'Исчисляемое существительное в единственном числе почти никогда не стоит без артикля или другого определителя (my, this и т. д.).',
    },
    {
      wrong: 'She is a doctor. A doctor is nice.',
      right: 'She is a doctor. The doctor is nice.',
      note: 'Когда предмет или человек уже упоминался, нужен the, а не a.',
    },
    {
      wrong: 'I like the dogs. (в общем смысле)',
      right: 'I like dogs.',
      note: 'Когда говорим о чём-то вообще, во множественном числе артикль не нужен.',
    },
    {
      wrong: 'I need a advice.',
      right: 'I need some advice.',
      note: 'Advice — неисчисляемое слово, у него нет формы с a/an и нет множественного числа.',
    },
    {
      wrong: 'He is an university student.',
      right: 'He is a university student.',
      note: 'Выбор a / an зависит от звука: university начинается со звука «ю», это согласный звук.',
    },
  ],
  quiz: [
    {
      prompt: 'I need ___ umbrella because it is raining.',
      options: ['a', 'an', 'the'],
      answer: 1,
      explanation: 'Umbrella начинается с гласного звука, а первое упоминание требует неопределённого артикля: an.',
    },
    {
      prompt: 'We bought a table and two chairs. ___ table is very big.',
      options: ['A', 'The', '—'],
      answer: 1,
      explanation: 'Table уже упоминался, поэтому ставим the.',
    },
    {
      prompt: 'My sister goes to ___ school by bus.',
      options: ['the', 'a', '—'],
      answer: 2,
      explanation: 'Go to school (учиться) — устойчивое выражение без артикля.',
    },
    {
      prompt: 'She is ___ honest person.',
      options: ['a', 'an', 'the'],
      answer: 1,
      explanation: 'Буква h в honest не читается, слово начинается с гласного звука, поэтому an.',
    },
    {
      prompt: 'I love ___ pasta.',
      options: ['a', 'the', '—'],
      answer: 2,
      explanation: 'Когда говорим о любимой еде вообще, артикль не нужен: pasta неисчисляемое.',
    },
    {
      prompt: 'Look at ___ sun! It is red.',
      options: ['the', 'a', '—'],
      answer: 0,
      explanation: 'Солнце единственное, поэтому the sun.',
    },
  ],
  related: ['plural-nouns', 'countable-uncountable', 'there-is-there-are'],
};

export default article;
