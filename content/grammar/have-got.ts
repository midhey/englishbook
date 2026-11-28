import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'have-got',
  title: 'Have got и have: «у меня есть» в английском — правило и примеры',
  description: "Have got / has got и have: как сказать «у меня есть», отрицания haven't got и don't have, вопросы, разница между формами, ошибки и тест.",
  level: 'A1',
  intro:
    "Русское «у меня есть» в английском звучит как «я имею»: **I have got** a brother или просто **I have** a brother. Так говорят о семье, вещах, внешности, болезнях и свободном времени. Обе формы значат одно и то же, но вопросы и отрицания у них строятся по-разному.",
  sections: [
    {
      heading: 'Have got / has got: утверждения',
      text: "Для I, you, we, they — **have got**, для he, she, it — **has got**. В речи почти всегда сокращают: I**'ve** got, she**'s** got.\n\nОбрати внимание: she's got = she **has** got, а не she is.",
      formula: ["I / you / we / they + have got ('ve got)", "he / she / it + has got ('s got)"],
      examples: [
        ["I've got two sisters.", 'У меня две сестры.'],
        ["My grandpa's got a big garden.", 'У моего дедушки большой сад.'],
        ["We've got a new teacher this year.", 'У нас в этом году новый учитель.'],
        ["She's got long dark hair.", 'У неё длинные тёмные волосы.'],
      ],
    },
    {
      heading: "Отрицания и вопросы с have got",
      text: "В отрицании ставим **not** после have / has: haven't got, hasn't got.\n\nВ вопросе **Have / Has** выходит вперёд, а got остаётся после подлежащего. Короткие ответы — без got: Yes, I have. / No, he hasn't.",
      formula: ["I haven't got … / He hasn't got …", 'Have you got …? — Yes, I have. / No, I haven\'t.', 'Has she got …? — Yes, she has. / No, she hasn\'t.'],
      examples: [
        ["I haven't got any brothers.", 'У меня нет братьев.'],
        ["Tom hasn't got a car.", 'У Тома нет машины.'],
        ['Have you got a pet? — Yes, I have. A parrot!', 'У тебя есть питомец? — Да. Попугай!'],
        ['Has your apartment got a balcony? — No, it hasn\'t.', 'В твоей квартире есть балкон? — Нет.'],
      ],
    },
    {
      heading: 'Have без got: как обычный глагол',
      text: "Вместо have got можно сказать просто **have**. Тогда это обычный глагол Present Simple: he **has**, а вопросы и отрицания — с **do / does**.\n\nВ американском английском эта форма самая частая, have got звучит более разговорно и больше характерно для британского. Обе правильные, главное — не смешивать их в одном предложении.",
      formula: ['I / you / we / they have  —  he / she / it has', "I don't have … / She doesn't have …", 'Do you have …? — Yes, I do.  /  Does he have …? — No, he doesn\'t.'],
      examples: [
        ['My cousin has three kids.', 'У моего двоюродного брата трое детей.'],
        ["We don't have time for breakfast.", 'У нас нет времени на завтрак.'],
        ['Do you have a pen? — Sorry, I don\'t.', 'У тебя есть ручка? — Извини, нет.'],
        ['Does your brother have a girlfriend?', 'У твоего брата есть девушка?'],
      ],
    },
    {
      heading: 'Когда got не подходит',
      text: "Have got — только про **обладание**: вещи, родственники, внешность, болезни (I've got a cold), планы и время.\n\nЕсли have — это **действие** (have breakfast, have a shower, have fun, have a party), got не добавляем: I **have** lunch at one, а не I've got lunch at one.\n\nВ прошедшем времени got тоже не используют: I **had** a dog when I was a kid.",
      examples: [
        ['I usually have breakfast at seven.', 'Обычно я завтракаю в семь.'],
        ["She's got a headache.", 'У неё болит голова.'],
        ['We had a cat when I was little.', 'Когда я был маленьким, у нас была кошка.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'I have a brother? (вопрос)',
      right: 'Do you have a brother? / Have you got a brother?',
      note: 'Вопрос не строится одной интонацией: нужно do или перестановка have got.',
    },
    {
      wrong: 'She have got a dog.',
      right: "She has got a dog. (She's got a dog.)",
      note: 'С he, she, it используем has.',
    },
    {
      wrong: "Do you have got a car?",
      right: 'Do you have a car? / Have you got a car?',
      note: 'Не смешивай две формы: либо do + have, либо have + got.',
    },
    {
      wrong: "I've got a shower every morning.",
      right: 'I have a shower every morning.',
      note: 'Когда have — это действие (душ, завтрак, вечеринка), got не используем.',
    },
    {
      wrong: 'У меня нет денег → I have not money.',
      right: "I don't have any money. / I haven't got any money.",
      note: "Отрицание с простым have строится через don't / doesn't.",
    },
  ],
  quiz: [
    {
      prompt: 'My best friend ___ got a twin sister.',
      options: ['have', 'has', 'is'],
      answer: 1,
      explanation: 'My best friend = he/she, поэтому has got.',
    },
    {
      prompt: '___ you got a charger for this phone?',
      options: ['Do', 'Have', 'Are'],
      answer: 1,
      explanation: 'В вопросе с got вперёд выходит have: Have you got…?',
    },
    {
      prompt: '___ your parents have a country house?',
      options: ['Have', 'Do', 'Does'],
      answer: 1,
      explanation: 'Без got have — обычный глагол, вопрос строим через do. Parents = they, значит Do.',
    },
    {
      prompt: "Sorry, I ___ got any cash.",
      options: ["don't", "haven't", "hasn't"],
      answer: 1,
      explanation: "С got отрицание — haven't; с I нужно haven't, а не hasn't.",
    },
    {
      prompt: 'Has Alex got a scooter? — Yes, he ___.',
      options: ['has got', 'has', 'does'],
      answer: 1,
      explanation: 'В коротком ответе got не повторяется: Yes, he has.',
    },
    {
      prompt: 'We usually ___ dinner at eight.',
      options: ['have', "'ve got", 'has got'],
      answer: 0,
      explanation: 'Have dinner — действие, а не обладание, поэтому got здесь не ставим.',
    },
    {
      prompt: "My sister ___ have a car.",
      options: ["hasn't", "doesn't", "don't"],
      answer: 1,
      explanation: "Без got отрицание через does: She doesn't have. С sister (she) — doesn't.",
    },
  ],
  related: ['present-simple', 'possessives', 'to-be'],
};

export default article;
