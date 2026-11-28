import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'comparatives',
  title: 'Степени сравнения прилагательных: comparative и superlative',
  description: 'Сравнительная и превосходная степень в английском: -er/-est, more/most, исключения good/better/best, as ... as. Правила, примеры и тест.',
  level: 'A2',
  intro:
    'Чтобы сравнить два предмета, мы используем **сравнительную степень** (comparative): «Эта сумка **дешевле**». Чтобы выделить один из многих — **превосходную** (superlative): «Это **самая дешёвая** сумка в магазине». Способ образования зависит от длины прилагательного.',
  sections: [
    {
      heading: 'Короткие прилагательные: -er и -est',
      text: 'К односложным прилагательным (и двусложным на -y) добавляем **-er** для сравнения и **the ... -est** для превосходной степени. Для сравнения двух предметов после прилагательного ставим **than** («чем»).\n\nПравила написания:\n\n- обычно просто -er / -est: small → smaller → the smallest\n- на немое e: только -r / -st: nice → nicer → the nicest\n- согласная + y → -ier / -iest: happy → happier → the happiest\n- согласная + гласная + согласная: удвоение: big → bigger → the biggest',
      formula: ['adj + -er + than', 'the + adj + -est'],
      examples: [
        ['My bag is smaller than yours.', 'Моя сумка меньше твоей.'],
        ['Today is warmer than yesterday.', 'Сегодня теплее, чем вчера.'],
        ['This is the biggest room in the house.', 'Это самая большая комната в доме.'],
        ['She is the happiest person I know.', 'Она самый счастливый человек из всех, кого я знаю.'],
      ],
    },
    {
      heading: 'Длинные прилагательные: more и most',
      text: 'Для прилагательных из **двух и более слогов** (кроме оканчивающихся на -y) используем слова **more** и **the most** перед прилагательным. Окончания -er / -est не добавляем.\n\nНельзя говорить «more bigger» или «most easiest»: показатель степени нужен только один.',
      formula: ['more + adj + than', 'the most + adj'],
      examples: [
        ['This book is more interesting than that one.', 'Эта книга интереснее той.'],
        ['English is more useful than I thought.', 'Английский полезнее, чем я думал.'],
        ['It is the most expensive hotel in town.', 'Это самый дорогой отель в городе.'],
      ],
    },
    {
      heading: 'Исключения и as ... as',
      text: 'Несколько самых частых прилагательных образуют степени особым образом:\n\n- good → **better** → the **best**\n- bad → **worse** → the **worst**\n- far → **farther / further** → the **farthest / furthest**\n\nЧтобы сказать, что предметы **одинаковы**, используем **as + adj + as**; чтобы сказать, что один «не такой, как другой» — **not as + adj + as**.',
      formula: ['as + adj + as', 'not as + adj + as', 'good → better → best', 'bad → worse → worst'],
      examples: [
        ['The new phone is better than the old one.', 'Новый телефон лучше старого.'],
        ['This soup is as hot as lava!', 'Этот суп горячий, как лава!'],
        ["My room isn't as big as yours.", 'Моя комната не такая большая, как твоя.'],
        ['That was the worst movie of the year.', 'Это был худший фильм года.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'She is more tall than me.',
      right: 'She is taller than me.',
      note: 'У коротких прилагательных используем окончание -er, а не more.',
    },
    {
      wrong: 'He is more taller than his brother.',
      right: 'He is taller than his brother.',
      note: 'Нельзя использовать more и -er одновременно: достаточно одного способа.',
    },
    {
      wrong: 'This is more cheap then that.',
      right: 'This is cheaper than that.',
      note: 'Для сравнения нужно слово than (а не then, которое значит «потом»).',
    },
    {
      wrong: 'He is the most tall boy in class.',
      right: 'He is the tallest boy in class.',
      note: 'У короткого прилагательного превосходная степень образуется окончанием -est.',
    },
    {
      wrong: 'This film is more good.',
      right: 'This film is better.',
      note: 'Good — исключение: good → better → best.',
    },
  ],
  quiz: [
    {
      prompt: 'My brother is ___ than me.',
      options: ['more tall', 'taller', 'tallest'],
      answer: 1,
      explanation: 'Для сравнения двух людей с коротким прилагательным используем -er + than.',
    },
    {
      prompt: 'This is ___ restaurant in the city.',
      options: ['the best', 'the goodest', 'better'],
      answer: 0,
      explanation: 'Good — исключение: good → better → the best.',
    },
    {
      prompt: 'Math is ___ than history for me.',
      options: ['difficulter', 'more difficult', 'most difficult'],
      answer: 1,
      explanation: 'Difficult длинное, поэтому more difficult.',
    },
    {
      prompt: 'Comparative слова «happy»:',
      options: ['happyer', 'more happy', 'happier'],
      answer: 2,
      explanation: 'Согласная + y: меняем y на -ier.',
    },
    {
      prompt: 'Our flat is ___ big as theirs.',
      options: ['as', 'more', 'than'],
      answer: 0,
      explanation: 'Конструкция as ... as означает «такой же ... как».',
    },
    {
      prompt: 'It was ___ day of my holiday.',
      options: ['the worse', 'the worst', 'the baddest'],
      answer: 1,
      explanation: 'Bad → worse → the worst. Превосходная степень требует the worst.',
    },
  ],
  related: ['to-be', 'present-simple', 'articles'],
};

export default article;
