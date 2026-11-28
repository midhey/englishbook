import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'was-were',
  title: 'Was и were: глагол to be в прошедшем времени — правило и примеры',
  description: "Was и were в английском: прошедшее время глагола to be, отрицание wasn't / weren't, вопросы, there was / there were, I was born, ошибки и тест.",
  level: 'A1',
  intro:
    "**Was** и **were** — это глагол to be в прошедшем времени: «был, была, было, были». С ними мы рассказываем, где кто был, каким что-то было и какая стояла погода: «Вчера я был дома», «Фильм был скучный». Это первый шаг к рассказам о прошлом.",
  sections: [
    {
      heading: 'Форма: was или were',
      text: "Правило простое — всего две формы:\n\n- **was** — с I, he, she, it (и любым одним человеком или предметом)\n- **were** — с you, we, they (и с несколькими людьми или предметами)\n\nЗаметь: с **you** всегда were — даже когда говоришь с одним человеком.\n\nВ отличие от русского, в английском предложении глагол «был» нельзя пропустить: «Вчера было холодно» — **It was** cold yesterday.",
      formula: ['I / he / she / it + was', 'you / we / they + were'],
      examples: [
        ['I was at home all evening.', 'Я весь вечер был дома.'],
        ['The weather was terrible yesterday.', 'Вчера была ужасная погода.'],
        ['You were right about the restaurant.', 'Ты был прав насчёт ресторана.'],
        ['My parents were in Kazan last week.', 'Мои родители на прошлой неделе были в Казани.'],
      ],
    },
    {
      heading: "Отрицание: wasn't / weren't",
      text: "Добавляем **not** после was / were. В разговоре — сокращённо: was not → **wasn't**, were not → **weren't**.\n\nВспомогательный did с was / were **не нужен** — to be справляется сам.",
      formula: ["I / he / she / it + wasn't", "you / we / they + weren't"],
      examples: [
        ["The museum wasn't open on Monday.", 'В понедельник музей не работал.'],
        ["We weren't tired after the trip.", 'Мы не устали после поездки.'],
        ["Sorry, I wasn't at school yesterday. I was sick.", 'Извините, меня вчера не было в школе. Я болел.'],
      ],
    },
    {
      heading: 'Вопросы и короткие ответы',
      text: "В вопросе was / were выходит **перед подлежащим**. Короткие ответы: Yes, I **was**. / No, they **weren't**.\n\nВ специальных вопросах вопросительное слово стоит в самом начале: **Where were** you? **How was** your weekend?",
      formula: ['Was + I / he / she / it ...?', 'Were + you / we / they ...?', 'Вопр. слово + was / were + подлежащее ...?'],
      examples: [
        ["— Was the concert good? — Yes, it was!", '— Концерт был хороший? — Да, очень!'],
        ["— Were you at the party? — No, I wasn't.", '— Ты был на вечеринке? — Нет, не был.'],
        ['How was your vacation?', 'Как прошёл твой отпуск?'],
        ['Where were you at eight o\'clock?', 'Где ты был в восемь часов?'],
      ],
    },
    {
      heading: 'There was / there were и I was born',
      text: "Оборот **there is / there are** в прошлом превращается в **there was** (один предмет или неисчисляемое) и **there were** (несколько предметов).\n\nА «я родился» по-английски — **I was born**. Это устойчивая фраза: was / were + born, без всяких других глаголов.\n\nСлова-маркеры прошлого: **yesterday, last night / week / year, two days ago, in 2015, when I was a child**.",
      formula: ['There was + a / an + существительное', 'There were + существительные во мн. ч.', 'подлежащее + was / were + born + in / on ...'],
      examples: [
        ['There was a big tree in our yard.', 'У нас во дворе было большое дерево.'],
        ['There were a lot of people at the station.', 'На вокзале было много людей.'],
        ['I was born in Samara in 2003.', 'Я родился в Самаре в 2003 году.'],
        ['When were your grandparents born?', 'Когда родились твои бабушка и дедушка?'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'They was very happy.',
      right: 'They were very happy.',
      note: 'С they, we, you нужна форма were.',
    },
    {
      wrong: "I didn't was at work yesterday.",
      right: "I wasn't at work yesterday.",
      note: "Did с was / were не используется: отрицание — просто wasn't / weren't.",
    },
    {
      wrong: 'Did you be at home last night?',
      right: 'Were you at home last night?',
      note: 'В вопросе was / were сами выходят вперёд, did не нужен.',
    },
    {
      wrong: 'I born in 1998.',
      right: 'I was born in 1998.',
      note: 'Фраза «я родился» всегда с was / were: I was born.',
    },
    {
      wrong: 'Yesterday cold.',
      right: 'It was cold yesterday.',
      note: 'В английском предложении нужны подлежащее и глагол: It was cold.',
    },
  ],
  quiz: [
    {
      prompt: 'My grandfather ___ a pilot.',
      options: ['was', 'were', 'is was'],
      answer: 0,
      explanation: 'My grandfather = he, поэтому was.',
    },
    {
      prompt: 'Where ___ you on Saturday morning?',
      options: ['was', 'were', 'did'],
      answer: 1,
      explanation: 'С you всегда were. Did с to be не используется.',
    },
    {
      prompt: "The shops ___ open on Sunday, so we stayed at home.",
      options: ["wasn't", "weren't", "didn't"],
      answer: 1,
      explanation: "The shops = they, отрицание — weren't.",
    },
    {
      prompt: "— Was the test difficult? — No, it ___.",
      options: ["didn't", "wasn't", "weren't"],
      answer: 1,
      explanation: "Короткий ответ повторяет глагол из вопроса: No, it wasn't.",
    },
    {
      prompt: 'There ___ two cats and a dog in the garden.',
      options: ['was', 'were', 'are was'],
      answer: 1,
      explanation: 'Несколько предметов (two cats) — there were.',
    },
    {
      prompt: 'Как сказать «Она родилась в мае»?',
      options: ['She born in May.', 'She was born in May.', 'She did born in May.'],
      answer: 1,
      explanation: 'Родиться — be born: She was born.',
    },
    {
      prompt: '___ your sister at the meeting yesterday?',
      options: ['Was', 'Were', 'Did'],
      answer: 0,
      explanation: 'Your sister = she, вопрос с to be в прошлом — Was she…?',
    },
  ],
  related: ['to-be', 'past-simple', 'there-is-there-are'],
};

export default article;
