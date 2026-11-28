import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'object-pronouns',
  title: 'Объектные местоимения: me, him, her, it, us, them — правило и примеры',
  description: 'Объектные местоимения в английском: me, you, him, her, it, us, them после глаголов и предлогов, How much is it / are they, ошибки и тест.',
  level: 'A1',
  intro:
    "**Объектные местоимения** — это «меня, мне, его, ей, нам, их» и так далее. В русском у местоимений много падежей, а в английском всего две основные формы: **I** — когда человек сам делает действие, и **me** — когда действие направлено на него. Это проще, чем кажется!",
  sections: [
    {
      heading: 'Таблица: кто делает и на кого направлено',
      text: "Слева — местоимения-подлежащие (стоят **перед** глаголом), справа — объектные (стоят **после** глагола или предлога). Одна английская форма заменяет сразу несколько русских падежей: **him** — это и «его», и «ему», и «им», и «о нём».\n\nЗаметь: **you** и **it** не меняются, а **her** совпадает с притяжательным «её» (her bag).",
      formula: ['I → me', 'you → you', 'he → him', 'she → her', 'it → it', 'we → us', 'they → them'],
      examples: [
        ['She loves him, and he loves her.', 'Она любит его, а он любит её.'],
        ["We know them very well.", 'Мы их очень хорошо знаем.'],
        ['Can you hear me?', 'Ты меня слышишь?'],
        ['My friends often visit us on Sundays.', 'Друзья часто приходят к нам по воскресеньям.'],
      ],
    },
    {
      heading: 'После глагола и после предлога',
      text: "Объектное местоимение ставим:\n\n- **после глагола**: call **me**, help **them**, ask **her**\n- **после предлога**: with **us**, for **him**, about **them**, to **me**, at **her**\n\nЧастые сочетания: **look at** me, **listen to** him, **wait for** us, **talk to** them, **give** it **to** her.\n\nС глаголами give, send, show, buy можно и без to: Give **me** the bag. Show **them** the photos.",
      formula: ['V + me / him / her / it / us / them', 'предлог + me / him / her / it / us / them'],
      examples: [
        ['Look at them! They are so cute.', 'Посмотри на них! Они такие милые.'],
        ['This present is for you.', 'Этот подарок для тебя.'],
        ['Wait for me at the entrance.', 'Подожди меня у входа.'],
        ['Can you show us the blue jacket?', 'Можете показать нам синюю куртку?'],
        ['I often talk about her.', 'Я часто говорю о ней.'],
      ],
    },
    {
      heading: 'В магазине: it или them',
      text: "Когда речь о вещах, **it** заменяет один предмет, а **them** — несколько.\n\nОсторожно с «парными» вещами: **jeans, trousers, pants, shorts, glasses, scissors** в английском всегда во множественном числе. Поэтому о них говорим **they / them**: How much **are they**? I'll take **them**.\n\nОбувь (**shoes, boots, sneakers**) тоже обычно покупают парой — значит, them.",
      formula: ['How much is it? — I\'ll take it.', 'How much are they? — I\'ll take them.'],
      examples: [
        ["I like this scarf. How much is it?", 'Мне нравится этот шарф. Сколько он стоит?'],
        ["These jeans are nice. Can I try them on?", 'Классные джинсы. Можно их примерить?'],
        ["The boots are perfect. I'll take them.", 'Ботинки отличные. Я их беру.'],
        ['— Do you like the hat? — Yes, I love it!', '— Тебе нравится шляпа? — Да, она мне очень нравится!'],
      ],
    },
    {
      heading: 'Короткие ответы и It\'s me',
      text: "В разговорной речи после **to be** и в коротких репликах используют объектную форму: **It's me.** (Это я.) — **Me too!** (Я тоже!) — **Who, me?** (Кто, я?)\n\nНо если после местоимения идёт глагол, нужна форма-подлежащее: **I** do. **He** is.",
      examples: [
        ['— Who is it? — It\'s me, Anna.', '— Кто там? — Это я, Анна.'],
        ['— I love pizza! — Me too!', '— Обожаю пиццу! — Я тоже!'],
        ['— Who wants more cake? — I do!', '— Кто хочет ещё торта? — Я!'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'I like she very much.',
      right: 'I like her very much.',
      note: 'После глагола нужна объектная форма: her, а не she.',
    },
    {
      wrong: 'Can you help I?',
      right: 'Can you help me?',
      note: 'I — только подлежащее, перед глаголом. После глагола и предлога — me.',
    },
    {
      wrong: 'These trousers are nice. How much is it?',
      right: 'These trousers are nice. How much are they?',
      note: 'Trousers, jeans, shoes — множественное число, поэтому they / them.',
    },
    {
      wrong: 'Him is my best friend.',
      right: 'He is my best friend.',
      note: 'Перед глаголом стоит подлежащее, поэтому нужна форма he, а не him.',
    },
    {
      wrong: 'Listen me, please.',
      right: 'Listen to me, please.',
      note: 'Глагол listen требует предлога to: listen to me, listen to them.',
    },
  ],
  quiz: [
    {
      prompt: "Where is Tom? I can't see ___.",
      options: ['he', 'him', 'his'],
      answer: 1,
      explanation: 'После глагола see нужна объектная форма: him.',
    },
    {
      prompt: 'This letter is for ___ and my sister.',
      options: ['I', 'me', 'my'],
      answer: 1,
      explanation: 'После предлога for — объектная форма: me.',
    },
    {
      prompt: "I love these sneakers! How much are ___?",
      options: ['it', 'they', 'them'],
      answer: 1,
      explanation: 'Sneakers — множественное число, и здесь нужно подлежащее при are: they.',
    },
    {
      prompt: "The shoes are a bit small. Can I try ___ in a bigger size?",
      options: ['it', 'they', 'them'],
      answer: 2,
      explanation: 'Shoes — множественное число, а после глагола try нужна объектная форма: them.',
    },
    {
      prompt: "We're at the café. Come and join ___!",
      options: ['we', 'us', 'our'],
      answer: 1,
      explanation: 'После глагола join — объектная форма от we: us.',
    },
    {
      prompt: 'My grandma lives alone, so I often call ___.',
      options: ['her', 'she', 'hers'],
      answer: 0,
      explanation: 'После глагола call — объектная форма от she: her.',
    },
    {
      prompt: 'Как правильно: «Послушай их»?',
      options: ['Listen them.', 'Listen to they.', 'Listen to them.'],
      answer: 2,
      explanation: 'Listen to + объектная форма: listen to them.',
    },
  ],
  related: ['possessives', 'demonstratives', 'present-continuous', 'plural-nouns'],
};

export default article;
