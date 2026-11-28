import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'to-be',
  title: 'Глагол to be: am, is, are — правило, формулы и примеры',
  description: 'Как использовать am, is, are в английском: утверждения, отрицания и вопросы, сокращения, типичные ошибки русскоязычных и мини-тест с ответами.',
  level: 'A1',
  intro:
    'Глагол **to be** («быть») — самый частый в английском. В русском мы обычно пропускаем «есть» в настоящем времени («Я студент»), а в английском глагол обязателен: «I am a student». Его используют, чтобы сказать, кто ты, где ты, какой предмет или человек, сколько ему лет.',
  sections: [
    {
      heading: 'Формы в настоящем времени',
      text: 'В настоящем времени у to be три формы: **am**, **is**, **are**. Какая именно — зависит от подлежащего.\n\n- **I** — всегда am\n- **he, she, it** (и любое одно существо или вещь) — is\n- **you, we, they** (и всё во множественном числе) — are\n\nВ разговоре почти всегда используют сокращения: I\'m, he\'s, she\'s, it\'s, you\'re, we\'re, they\'re.',
      formula: ['I + am', 'he / she / it + is', 'you / we / they + are'],
      examples: [
        ['I am tired after the trip.', 'Я устал после поездки.'],
        ['My sister is a nurse.', 'Моя сестра — медсестра.'],
        ['The keys are on the table.', 'Ключи на столе.'],
        ["We're late for the bus.", 'Мы опаздываем на автобус.'],
      ],
    },
    {
      heading: 'Отрицание: добавляем not',
      text: 'Чтобы сказать «не», после to be ставим **not**. Вспомогательные слова (do/does) здесь не нужны.\n\nСокращения: is not → **isn\'t**, are not → **aren\'t**. Для I am not есть только одна короткая форма — **I\'m not** (форма «amn\'t» не существует).',
      formula: ['I am not (I\'m not)', 'he / she / it is not (isn\'t)', 'you / we / they are not (aren\'t)'],
      examples: [
        ["I'm not hungry yet.", 'Я пока не голоден.'],
        ["The shop isn't open on Sundays.", 'Магазин не работает по воскресеньям.'],
        ["They aren't at home today.", 'Сегодня их нет дома.'],
      ],
    },
    {
      heading: 'Вопросы: меняем порядок слов',
      text: 'В вопросе to be выходит на первое место, перед подлежащим. Вспомогательное слово снова не нужно.\n\nКороткий ответ: Yes, I am. / No, he isn\'t. В коротком утвердительном ответе сокращения не используют: «Yes, she is», а не «Yes, she\'s».\n\nС вопросительными словами (what, where, who, how) порядок такой: вопросительное слово + to be + подлежащее.',
      formula: ['Am I ...?', 'Is he / she / it ...?', 'Are you / we / they ...?', 'Where + is / are + подлежащее ...?'],
      examples: [
        ['Are you ready for the test?', 'Ты готов к тесту?'],
        ['Is your brother at work?', 'Твой брат на работе?'],
        ['Where are my glasses?', 'Где мои очки?'],
        ['How old is your cat?', 'Сколько лет твоей кошке?'],
      ],
    },
    {
      heading: 'Когда используем to be',
      text: 'Глагол to be нужен, когда мы:\n\n- называем себя или профессию: I\'m Anna. He\'s a driver.\n- описываем: The soup is hot.\n- говорим о месте: They are in the park.\n- называем возраст: She is ten. (Не «has ten years»!)\n- говорим о самочувствии: I\'m cold, we are hungry.\n- говорим о национальности: He is Spanish.\n\nТакже **it is** используют в погоде и времени: It\'s cold. It\'s five o\'clock.',
      examples: [
        ['Tom is a teacher.', 'Том — учитель.'],
        ['I am twenty-five.', 'Мне двадцать пять.'],
        ["It's very windy today.", 'Сегодня очень ветрено.'],
        ['We are cold.', 'Нам холодно.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'I student.',
      right: 'I am a student.',
      note: 'В русском глагол «быть» в настоящем времени опускается, а в английском предложение без глагола невозможно.',
    },
    {
      wrong: 'I have 20 years.',
      right: 'I am 20 (years old).',
      note: 'Возраст в английском выражают через to be, а не через have.',
    },
    {
      wrong: 'She are my friend.',
      right: 'She is my friend.',
      note: 'Подлежащее в единственном числе (he, she, it) требует is. Are нужен только для you, we, they и множественного числа.',
    },
    {
      wrong: 'Do you are tired?',
      right: 'Are you tired?',
      note: 'С to be не нужны do/does: в вопросе просто переставляем глагол перед подлежащим.',
    },
    {
      wrong: 'Is cold today.',
      right: 'It is cold today.',
      note: 'В английском предложении всегда нужно подлежащее. Для погоды и времени это безличное it.',
    },
  ],
  quiz: [
    {
      prompt: 'My parents ___ at the cinema now.',
      options: ['is', 'am', 'are'],
      answer: 2,
      explanation: 'My parents — множественное число (= they), поэтому нужна форма are.',
    },
    {
      prompt: 'Выбери верное отрицание: «Он не врач».',
      options: ["He isn't a doctor.", "He aren't a doctor.", "He don't a doctor."],
      answer: 0,
      explanation: 'Для he используем is, отрицание — is not / isn\'t. Do/does с to be не нужны.',
    },
    {
      prompt: '___ your teacher friendly?',
      options: ['Are', 'Do', 'Is'],
      answer: 2,
      explanation: 'Your teacher — один человек (= she/he), значит нужен is, и он ставится в начало вопроса.',
    },
    {
      prompt: 'Как сказать «Мне 12 лет»?',
      options: ['I have 12 years.', 'I am 12.', 'I has 12.'],
      answer: 1,
      explanation: 'Возраст выражаем через to be: I am 12. Конструкция с have — типичная ошибка из-за влияния русского языка.',
    },
    {
      prompt: 'Выбери правильный короткий ответ: «Are you hungry?» — «Yes, ___.»',
      options: ["I'm", 'I am', 'I is'],
      answer: 1,
      explanation: 'В коротком утвердительном ответе to be не сокращается: Yes, I am.',
    },
    {
      prompt: 'Where ___ the children?',
      options: ['is', 'are', 'am'],
      answer: 1,
      explanation: 'The children — множественное число, значит are.',
    },
  ],
  related: ['present-simple', 'there-is-there-are', 'present-continuous'],
};

export default article;
