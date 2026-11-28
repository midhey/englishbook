import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'possessives',
  title: "Притяжательные местоимения и 's: my, mine, Tom's, whose",
  description: "Притяжательность в английском: my, your, his, her, притяжательный 's и s', mine, yours, вопрос whose. Правила, примеры, ошибки и тест.",
  level: 'A1',
  intro:
    "Когда мы говорим, **чьё** что-то, в английском есть три инструмента: притяжательные местоимения перед существительным (**my** bag), окончание **'s** у людей и животных (**Anna's** bag) и местоимения, которые стоят сами по себе (the bag is **mine**). А спросить «чей?» помогает **whose**.",
  sections: [
    {
      heading: 'My, your, his, her: перед существительным',
      text: "Эти слова всегда стоят **перед существительным** и не меняются по числу и роду предмета: my phone, my phones.\n\nГлавная разница с русским: **his** — если владелец мужчина, **her** — если женщина, **its** — если это предмет или животное. Слово «свой» в английском переводится по владельцу: Он взял свою сумку — He took **his** bag.\n\nНе путай **its** (его, её — о предмете) и **it's** (= it is).",
      formula: ['I → my', 'you → your', 'he → his  /  she → her  /  it → its', 'we → our', 'they → their'],
      examples: [
        ['My name is Daniel.', 'Меня зовут Дэниел.'],
        ['Kate loves her job.', 'Кейт любит свою работу.'],
        ['Max and his brother live in Omsk.', 'Макс и его брат живут в Омске.'],
        ['The cat is eating its dinner.', 'Кошка ест свой ужин.'],
        ['Our neighbors are very friendly.', 'Наши соседи очень дружелюбные.'],
      ],
    },
    {
      heading: "Притяжательный 's: Anna's, my parents'",
      text: "Чтобы сказать «Аннина сумка» или «машина папы», к владельцу добавляем **'s**: Anna**'s** bag, my dad**'s** car. Порядок обратный русскому: сначала владелец, потом предмет.\n\nЕсли владельцев много и слово уже кончается на -s, пишем только апостроф: my parent**s'** house (дом родителей). Если множественное число без -s (children, people, men) — добавляем 's: the children**'s** toys.\n\nДля предметов 's обычно не используют, а говорят с **of**: the door **of** the car или просто the car door.",
      formula: ["один владелец: Tom's room", "много владельцев на -s: the girls' room", "children / people / men + 's: the children's room"],
      examples: [
        ["This is Mark's laptop.", 'Это ноутбук Марка.'],
        ["My sister's husband is a doctor.", 'Муж моей сестры — врач.'],
        ["The students' bags are in the hall.", 'Сумки студентов в коридоре.'],
        ["Where is the children's room?", 'Где детская комната?'],
      ],
    },
    {
      heading: 'Mine, yours, his, hers: без существительного',
      text: "Когда существительное уже понятно, его не повторяют, а используют отдельную форму: This bag is **mine**. — Эта сумка моя.\n\nПосле этих слов существительное **не ставится**: сказать mine bag нельзя. Апострофа в них тоже нет: **yours**, **hers**, **ours**, **theirs**.\n\nТо же работает с 's: Whose coat is this? — It's **Lena's**.",
      formula: ['my → mine', 'your → yours', 'his → his  /  her → hers', 'our → ours', 'their → theirs'],
      examples: [
        ['Is this pen yours or mine?', 'Эта ручка твоя или моя?'],
        ['Their garden is bigger than ours.', 'Их сад больше, чем наш.'],
        ["That jacket isn't hers. It's her friend's.", 'Эта куртка не её. Она её подруги.'],
      ],
    },
    {
      heading: 'Whose: чей?',
      text: "Вопрос «чей, чья, чьё, чьи» — **whose**. Его можно задать с существительным (**Whose phone** is this?) или без (**Whose** is this?).\n\nНе путай **whose** (чей) и **who's** (= who is, кто): они звучат одинаково.",
      formula: ['Whose + существительное + is / are + this / that …?', "Ответ: It's mine. / It's Paul's. / They're ours."],
      examples: [
        ["Whose keys are these? — They're Dad's.", 'Чьи это ключи? — Папины.'],
        ['Whose is this umbrella?', 'Чей это зонтик?'],
        ["Whose car is outside? — It's ours.", 'Чья машина на улице? — Наша.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'Anna loves his cat.',
      right: 'Anna loves her cat.',
      note: 'Притяжательное местоимение выбираем по владельцу: Anna — женщина, значит her, даже если кот мужского рода.',
    },
    {
      wrong: 'This is the car of my father.',
      right: "This is my father's car.",
      note: "Для людей естественнее 's. Конструкция с of звучит тяжело и подходит скорее для предметов.",
    },
    {
      wrong: 'This book is my.',
      right: 'This book is mine.',
      note: 'Без существительного после местоимения нужна форма mine, yours, hers и т.д.',
    },
    {
      wrong: "Is this your's?",
      right: 'Is this yours?',
      note: "В yours, hers, ours, theirs апострофа нет. Апостроф — только у 's с именами и существительными.",
    },
    {
      wrong: "The dog wagged it's tail.",
      right: 'The dog wagged its tail.',
      note: "Its — «его / её» о предмете или животном. It's — это it is или it has.",
    },
  ],
  quiz: [
    {
      prompt: 'Mr. Brown is washing ___ car.',
      options: ['her', 'his', 'its'],
      answer: 1,
      explanation: 'Владелец — мистер Браун, мужчина, поэтому his.',
    },
    {
      prompt: 'This is my ___ bedroom. They sleep here.',
      options: ["parent's", "parents'", 'parents'],
      answer: 1,
      explanation: "Родителей двое (they), слово parents уже кончается на -s — добавляем только апостроф: parents'.",
    },
    {
      prompt: '___ is that guitar? — It\'s Tim\'s.',
      options: ["Who's", 'Whose', 'Who'],
      answer: 1,
      explanation: "Спрашиваем «чья?» — whose. Who's = who is.",
    },
    {
      prompt: 'This seat is ___. I booked it yesterday.',
      options: ['my', 'mine', "mine's"],
      answer: 1,
      explanation: 'После is существительного нет, поэтому нужна самостоятельная форма mine.',
    },
    {
      prompt: 'My phone is old, and ___ screen is broken.',
      options: ["it's", 'its', 'his'],
      answer: 1,
      explanation: "Телефон — это it, а «его» о предмете — its (без апострофа). It's = it is.",
    },
    {
      prompt: 'The ___ toys are all over the floor.',
      options: ["children's", "childrens'", 'childrens'],
      answer: 0,
      explanation: "Children — множественное число без -s, поэтому добавляем 's: children's.",
    },
    {
      prompt: 'We love our house, and they love ___.',
      options: ['their', 'theirs', "their's"],
      answer: 1,
      explanation: 'Существительное house не повторяется, нужна самостоятельная форма theirs без апострофа.',
    },
  ],
  related: ['demonstratives', 'object-pronouns', 'have-got', 'to-be'],
};

export default article;
