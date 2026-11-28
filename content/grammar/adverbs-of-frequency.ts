import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'adverbs-of-frequency',
  title: 'Наречия частоты: always, usually, often, sometimes, never',
  description: 'Наречия частоты always, usually, often, sometimes, rarely, never: место в предложении с to be и другими глаголами, вопрос How often?, ошибки и тест.',
  level: 'A1',
  intro:
    'Наречия частоты отвечают на вопрос **How often?** — «как часто?». С ними мы рассказываем о привычках и распорядке дня, поэтому они почти всегда идут вместе с Present Simple. Самое важное в этой теме — где наречие стоит в предложении.',
  sections: [
    {
      heading: 'Шкала: от always до never',
      text: 'Наречия удобно запомнить как шкалу от 100% до 0%:\n\n- **always** — всегда (100%)\n- **usually** — обычно\n- **often** — часто\n- **sometimes** — иногда\n- **rarely / seldom** — редко\n- **never** — никогда (0%)',
      formula: ['always > usually > often > sometimes > rarely > never'],
      examples: [
        ['I always brush my teeth before bed.', 'Я всегда чищу зубы перед сном.'],
        ['We usually eat dinner together.', 'Обычно мы ужинаем вместе.'],
        ['Mia often forgets her keys.', 'Миа часто забывает ключи.'],
        ['My dad rarely watches TV.', 'Папа редко смотрит телевизор.'],
      ],
    },
    {
      heading: 'Место в предложении',
      text: 'Главное правило: наречие частоты стоит **перед основным глаголом**, но **после to be** (am, is, are).\n\nЕсли в предложении есть вспомогательный глагол (don\'t, doesn\'t, can), наречие идёт после него: I **don\'t often** go out. She **can never** say no.',
      formula: ['подлежащее + наречие + глагол: She often cooks.', 'подлежащее + am / is / are + наречие: She is often tired.', 'подлежащее + don\'t / can + наречие + глагол: I don\'t usually drive.'],
      examples: [
        ['Ben sometimes plays chess with his grandpa.', 'Бен иногда играет в шахматы с дедушкой.'],
        ['The shop is always busy on Saturdays.', 'По субботам в магазине всегда много людей.'],
        ['I\'m never late for work.', 'Я никогда не опаздываю на работу.'],
        ['We don\'t usually go to bed before midnight.', 'Обычно мы не ложимся спать раньше полуночи.'],
      ],
    },
    {
      heading: 'Never: одно отрицание',
      text: 'Never уже значит «никогда не», поэтому второе отрицание не нужно: I **never** eat meat. В русском «никогда **не**» — два отрицания, а в английском — одно.\n\nПри этом в 3-м лице глагол сохраняет -s: She **never drinks** milk.',
      examples: [
        ['He never drinks coffee after lunch.', 'Он никогда не пьёт кофе после обеда.'],
        ['I never take the bus to work.', 'Я никогда не езжу на работу на автобусе.'],
        ['My cat is never hungry in the morning.', 'Утром моя кошка никогда не бывает голодной.'],
      ],
    },
    {
      heading: 'Вопросы: How often? и Do you ever…?',
      text: 'Спросить о частоте можно так: **How often** do you…? (Как часто ты…?) В общем вопросе наречие стоит после подлежащего: Do you **usually** walk to school?\n\n**Ever** — «когда-нибудь, вообще» — используют в вопросах: Do you **ever** cook? — Ты вообще готовишь?\n\nДля точной частоты есть выражения, которые ставятся **в конце** предложения: every day, once a week, twice a month, three times a year.',
      formula: ['How often + do / does + подлежащее + глагол?', 'Do / Does + подлежащее + usually / ever + глагол?', '… once a week / twice a month / every day.'],
      examples: [
        ['How often do you go to the gym? — Twice a week.', 'Как часто ты ходишь в спортзал? — Два раза в неделю.'],
        ['Do you ever eat sushi?', 'Ты вообще ешь суши?'],
        ['Is she usually this quiet?', 'Она обычно такая тихая?'],
        ['I call my grandma every Sunday.', 'Я звоню бабушке каждое воскресенье.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'I go always to bed late.',
      right: 'I always go to bed late.',
      note: 'Наречие частоты стоит перед основным глаголом, а не после него.',
    },
    {
      wrong: 'She always is happy.',
      right: 'She is always happy.',
      note: 'С to be порядок обратный: сначала am / is / are, потом наречие.',
    },
    {
      wrong: "I don't never eat fast food.",
      right: 'I never eat fast food.',
      note: 'Never уже содержит отрицание, второе not не нужно.',
    },
    {
      wrong: 'I every day drink tea.',
      right: 'I drink tea every day.',
      note: 'Выражения every day, once a week ставим в конец предложения.',
    },
  ],
  quiz: [
    {
      prompt: 'Выбери правильный порядок слов.',
      options: ['Tom plays often football.', 'Tom often plays football.', 'Often Tom football plays.'],
      answer: 1,
      explanation: 'Наречие частоты стоит перед основным глаголом: often plays.',
    },
    {
      prompt: 'Выбери правильный порядок слов.',
      options: ['They usually are at home.', 'They are usually at home.', 'They are at home usually always.'],
      answer: 1,
      explanation: 'С to be наречие идёт после глагола: are usually.',
    },
    {
      prompt: 'I ___ eat breakfast. I\'m never hungry in the morning.',
      options: ['always', 'never', 'usually'],
      answer: 1,
      explanation: 'Если утром никогда не хочется есть, завтрака не бывает — never.',
    },
    {
      prompt: '___ do you visit your parents? — Once a month.',
      options: ['How often', 'How much', 'How long'],
      answer: 0,
      explanation: 'Ответ «раз в месяц» — это частота, значит вопрос How often.',
    },
    {
      prompt: 'Выбери правильное предложение.',
      options: ["He doesn't never smile.", 'He never smiles.', 'He never smile.'],
      answer: 1,
      explanation: 'Never — одно отрицание, а в 3-м лице глагол сохраняет -s: never smiles.',
    },
    {
      prompt: 'Do you ___ go to the theater?',
      options: ['ever', 'yet', 'once a week'],
      answer: 0,
      explanation: 'В вопросе «вообще, когда-нибудь» — ever. Yet здесь не подходит по смыслу, а once a week ставится в конец предложения.',
    },
    {
      prompt: 'Выбери правильный порядок слов.',
      options: ['We go to the movies twice a month.', 'We twice a month go to the movies.', 'We go twice a month to the movies.'],
      answer: 0,
      explanation: 'Выражения вида twice a month обычно ставят в конец предложения.',
    },
  ],
  related: ['present-simple', 'to-be', 'like-love-hate', 'prepositions-of-time'],
};

export default article;
