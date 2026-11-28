import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'plural-nouns',
  title: 'Множественное число существительных в английском: правила',
  description: 'Как образовать множественное число в английском: окончания -s, -es, -ies, исключения (man, child, foot) и ошибки. Примеры и мини-тест.',
  level: 'A1',
  intro:
    'В английском, как и в русском, у большинства существительных есть форма единственного и множественного числа: one book — two books. Правила простые, но есть группа слов-исключений, которые просто нужно запомнить. Множественное число важно и для глагола: оно влияет на выбор is/are и на артикль.',
  sections: [
    {
      heading: 'Основное правило: добавляем -s',
      text: 'К большинству существительных добавляем **-s**.\n\nПроизношение окончания зависит от последнего звука:\n\n- после звонких согласных и гласных — «з»: dogs, days\n- после глухих — «с»: cats, books\n- после шипящих и свистящих — «из»: buses, boxes, watches',
      formula: ['book → books', 'car → cars', 'day → days'],
      examples: [
        ['I have two brothers.', 'У меня два брата.'],
        ['The cars are in the garage.', 'Машины в гараже.'],
        ['There are seven days in a week.', 'В неделе семь дней.'],
      ],
    },
    {
      heading: 'Окончания -es и -ies',
      text: 'Некоторые слова получают другое окончание:\n\n- слова на **-s, -ss, -sh, -ch, -x, -z** → добавляем **-es**: bus → buses, dish → dishes, watch → watches, box → boxes\n- слова на **согласная + y** → меняем y на **-ies**: city → cities, baby → babies\n- слова на **гласная + y** → просто -s: boy → boys, key → keys\n- слова на **-o** чаще получают **-es**, если это обычное слово: tomato → tomatoes, hero → heroes (но photo → photos, piano → pianos)\n- слова на **-f / -fe** часто меняются на **-ves**: knife → knives, leaf → leaves, wolf → wolves',
      formula: ['bus → buses', 'city → cities', 'key → keys', 'knife → knives'],
      examples: [
        ['We need two new dishes.', 'Нам нужны две новые тарелки.'],
        ['Many cities are very crowded.', 'Многие города очень многолюдны.'],
        ['Be careful with these knives.', 'Осторожнее с этими ножами.'],
      ],
    },
    {
      heading: 'Неправильные формы',
      text: 'Часть самых частых слов образует множественное число особым образом. Их стоит выучить как пары:\n\n- man → **men**, woman → **women**\n- child → **children**\n- foot → **feet**, tooth → **teeth**\n- mouse → **mice**\n- person → **people**\n\nЕсть и слова с **одинаковой** формой: sheep, fish, deer.\n\nСлова, которые обычно используются только во множественном числе: **jeans, trousers, glasses, scissors**. Если нужен один предмет, говорим **a pair of jeans**.',
      formula: ['man → men', 'child → children', 'foot → feet', 'person → people', 'one sheep → two sheep'],
      examples: [
        ['The children are in the garden.', 'Дети в саду.'],
        ['My feet hurt after the walk.', 'У меня болят ноги после прогулки.'],
        ['Those people are from Brazil.', 'Эти люди из Бразилии.'],
        ['I need a new pair of jeans.', 'Мне нужны новые джинсы.'],
      ],
    },
    {
      heading: 'Множественное число и остальные слова',
      text: 'Когда существительное во множественном числе, меняются и другие слова в предложении:\n\n- **a / an** исчезает: a dog → dogs (или some dogs)\n- **this / that** → **these / those**: these books, those cars\n- глагол to be: **are** вместо is\n- в Present Simple глагол без -s: The dogs **run**.',
      examples: [
        ['These shoes are too small.', 'Эти туфли слишком малы.'],
        ['Those women work in a hospital.', 'Те женщины работают в больнице.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'two childs',
      right: 'two children',
      note: 'Child — неправильное существительное, его множественное число children.',
    },
    {
      wrong: 'a lot of peoples',
      right: 'a lot of people',
      note: 'People уже множественное число (значит «люди»), добавлять -s не нужно.',
    },
    {
      wrong: 'two citys',
      right: 'two cities',
      note: 'После согласной y меняется на -ies.',
    },
    {
      wrong: 'The trousers is old.',
      right: 'The trousers are old.',
      note: 'Trousers, jeans, glasses — всегда множественное число. Нужен глагол are.',
    },
    {
      wrong: 'I have two fishes in the tank.',
      right: 'I have two fish in the tank.',
      note: 'Fish обычно не меняется. Форма fishes встречается редко, когда речь о разных видах.',
    },
  ],
  quiz: [
    {
      prompt: 'Множественное число слова «box»:',
      options: ['boxs', 'boxes', 'boxies'],
      answer: 1,
      explanation: 'После -x добавляем -es: boxes.',
    },
    {
      prompt: 'The ___ are playing in the yard.',
      options: ['childs', 'childrens', 'children'],
      answer: 2,
      explanation: 'Child — неправильное существительное, множественное число: children.',
    },
    {
      prompt: 'Множественное число слова «baby»:',
      options: ['babies', 'babys', 'babyes'],
      answer: 0,
      explanation: 'Согласная + y: меняем y на -ies.',
    },
    {
      prompt: 'My new jeans ___ very comfortable.',
      options: ['is', 'are', 'am'],
      answer: 1,
      explanation: 'Jeans всегда множественное число, поэтому are.',
    },
    {
      prompt: 'There are three ___ in the picture.',
      options: ['sheeps', 'sheepes', 'sheep'],
      answer: 2,
      explanation: 'Sheep не меняется во множественном числе.',
    },
    {
      prompt: 'Как сказать «Эти мужчины — врачи»?',
      options: ['This man are doctors.', 'These men are doctors.', 'These mans are doctors.'],
      answer: 1,
      explanation: 'Man → men, this → these, а глагол — are.',
    },
  ],
  related: ['articles', 'countable-uncountable', 'there-is-there-are'],
};

export default article;
