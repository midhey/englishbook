import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'demonstratives',
  title: 'This, that, these, those: указательные местоимения в английском',
  description: 'This, that, these, those простыми словами: близко или далеко, одно или много, вопросы What is this?, this one, ошибки русскоговорящих и тест.',
  level: 'A1',
  intro:
    'Слова **this, that, these, those** помогают показать, о чём именно речь: «это», «то», «эти», «те». Выбор зависит от двух вещей: **близко** предмет или **далеко**, и сколько их — **один** или **много**. Это одни из первых слов, которые нужны, чтобы описывать вещи вокруг себя.',
  sections: [
    {
      heading: 'Близко и далеко, один и много',
      text: '**This** — этот, эта, это (один предмет рядом с тобой). **These** — эти (несколько предметов рядом).\n\n**That** — тот, та, то (один предмет на расстоянии). **Those** — те (несколько предметов на расстоянии).\n\nПроще всего запомнить парами: this → these, that → those. Глагол to be согласуется с количеством: this **is**, these **are**.',
      formula: ['близко: this + is (один) / these + are (много)', 'далеко: that + is (один) / those + are (много)'],
      examples: [
        ['This is my phone.', 'Это мой телефон.'],
        ['These are my keys.', 'Это мои ключи.'],
        ['That is our school over there.', 'Вон там наша школа.'],
        ['Those are my sister\'s boots.', 'Вон те сапоги — моей сестры.'],
      ],
    },
    {
      heading: 'Перед существительным и вместо него',
      text: 'Указательное слово может стоять **перед существительным** (this bag — эта сумка) или **само по себе** (This is a bag — это сумка).\n\nЕсли существительное во множественном числе, слово тоже меняется: this bag → **these bags**, that cup → **those cups**. Русское «это» не меняется, а английское — меняется, поэтому смотри на число.\n\nСокращение: that is → **that\'s**. А вот this is на письме обычно не сокращают.',
      examples: [
        ['This bag is very heavy.', 'Эта сумка очень тяжёлая.'],
        ['These apples are sweet.', 'Эти яблоки сладкие.'],
        ['Look at those birds!', 'Посмотри на тех птиц!'],
        ['That\'s a great idea.', 'Это отличная идея.'],
      ],
    },
    {
      heading: 'Вопросы и ответы',
      text: 'В вопросе глагол to be выходит вперёд: **Is this** your pen? **Are those** your shoes?\n\nВ ответе вместо this / that обычно говорят **it**, а вместо these / those — **they**: Is this your pen? — Yes, **it** is. Are those your shoes? — No, **they** aren\'t.',
      formula: ['What is this / that?  →  It\'s a …', 'What are these / those?  →  They\'re …', 'Is this / that …?  →  Yes, it is. / No, it isn\'t.'],
      examples: [
        ['What is this? — It\'s a charger.', 'Что это? — Это зарядка.'],
        ['What are those? — They\'re tickets for the show.', 'Что это там? — Это билеты на концерт.'],
        ['Is that your car? — No, it isn\'t.', 'Это твоя машина? — Нет.'],
      ],
    },
    {
      heading: 'This one, that one и другие значения',
      text: 'Чтобы не повторять существительное, говорят **this one / that one**: Which mug is yours? — **That one**.\n\nThis и that работают и со временем: **this** week (на этой неделе), **this** morning (сегодня утром), **that** day (в тот день). А ещё по телефону и при знакомстве: **This is** Anna. — Это Анна (представляем человека).\n\nЧасто that относится к тому, что только что сказали: That\'s true. — Это правда.',
      examples: [
        ['I like this jacket, but that one is cheaper.', 'Мне нравится эта куртка, но та дешевле.'],
        ['I\'m very busy this week.', 'На этой неделе я очень занят.'],
        ['Mom, this is Kevin, my new friend.', 'Мам, это Кевин, мой новый друг.'],
        ['Hi, this is Olga. Can you call me back?', 'Привет, это Ольга. Перезвонишь мне?'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'This are my friends.',
      right: 'These are my friends.',
      note: 'Для нескольких людей или предметов нужно these (или those), а не this.',
    },
    {
      wrong: 'This shoes are new.',
      right: 'These shoes are new.',
      note: 'Shoes — множественное число, поэтому this меняется на these. По-русски «эти» тоже меняется, но легко забыть.',
    },
    {
      wrong: 'It is my brother. (представляя человека)',
      right: 'This is my brother.',
      note: 'Когда представляем человека, говорим This is…, а не It is…',
    },
    {
      wrong: 'Is this your bag? — Yes, this is.',
      right: 'Is this your bag? — Yes, it is.',
      note: 'В коротком ответе this / that заменяем на it, а these / those — на they.',
    },
  ],
  quiz: [
    {
      prompt: '___ are my new glasses. Do you like them?',
      options: ['This', 'These', 'That'],
      answer: 1,
      explanation: 'Glasses — множественное число, и очки у говорящего рядом, поэтому these.',
    },
    {
      prompt: 'Look at ___ mountain far away!',
      options: ['these', 'those', 'that'],
      answer: 2,
      explanation: 'Гора одна и далеко — that.',
    },
    {
      prompt: '___ houses across the river are very old.',
      options: ['That', 'Those', 'This'],
      answer: 1,
      explanation: 'Домов много, и они далеко (за рекой) — those.',
    },
    {
      prompt: 'Is this your umbrella? — Yes, ___ is.',
      options: ['this', 'it', 'they'],
      answer: 1,
      explanation: 'В коротком ответе this заменяется на it: Yes, it is.',
    },
    {
      prompt: 'What are these? — ___ cookies from my grandma.',
      options: ['It\'s', 'They\'re', 'This is'],
      answer: 1,
      explanation: 'Вопрос про these (много предметов), значит в ответе They\'re.',
    },
    {
      prompt: 'Dad, ___ is Maria, my classmate.',
      options: ['it', 'this', 'these'],
      answer: 1,
      explanation: 'Представляем одного человека — This is…',
    },
    {
      prompt: 'I don\'t want this cake. I want ___ one in the window.',
      options: ['that', 'those', 'these'],
      answer: 0,
      explanation: 'Один торт (one) и он дальше, в витрине, — that one.',
    },
  ],
  related: ['to-be', 'plural-nouns', 'articles'],
};

export default article;
