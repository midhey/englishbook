import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'participle-clauses',
  title: 'Participle clauses: причастные обороты — Walking home…, Having finished…, абсолютные конструкции',
  description: 'Причастные обороты в английском: -ing, -ed и Having done, сокращённые придаточные, абсолютные конструкции, висячие причастия. Правила, примеры и тест.',
  level: 'B2',
  intro: 'Причастный оборот (participle clause) — способ сказать короче и элегантнее: вместо «Когда я шёл домой, я увидел…» — Walking home, I saw… Такие обороты заменяют придаточные времени, причины, условия и определительные, поэтому их любят в письменной речи, новостях и эссе. В этой статье — базовые формы (-ing, -ed), перфектный оборот Having done и продвинутые абсолютные конструкции.',
  sections: [
    {
      heading: 'Три формы причастного оборота',
      text: 'Оборот строится на причастии без союза и без подлежащего:\n\n- **Present participle (V-ing)** — активное действие, одновременное с главным: Opening the door, she saw a cat.\n- **Past participle (V3)** — пассивное значение: Built in 1890, the bridge is still in use (мост был построен).\n- **Perfect participle (Having + V3)** — действие, которое **закончилось раньше** главного: Having read the contract, he signed it.\n\nЗолотое правило: **подлежащее оборота = подлежащее главного предложения**. Кто открывал дверь? Она — и она же увидела кошку.',
      formula: ['V-ing …, главное предложение', 'V3 …, главное предложение (пассив)', 'Having + V3 …, главное предложение (раньше)', 'Having been + V3 … (раньше + пассив)'],
      examples: [
        ['Looking out of the window, I noticed a strange car.', 'Выглянув в окно, я заметил странную машину.'],
        ['Painted bright yellow, the house was easy to find.', 'Дом, выкрашенный в ярко-жёлтый, было легко найти.'],
        ['Having lost his keys, Dan had to wait for his sister.', 'Потеряв ключи, Дэн был вынужден ждать сестру.'],
        ['Having been warned about the traffic, we left early.', 'Нас предупредили о пробках, поэтому мы выехали пораньше.'],
      ],
    },
    {
      heading: 'Что заменяет оборот: время, причина, условие',
      text: 'Причастный оборот сжимает обстоятельственное придаточное:\n\n- **Время**: When she arrived at the station, she… → Arriving at the station, she…\n- **Причина**: Because I didn\'t know the way, I… → Not knowing the way, I…\n- **Условие**: If it is used correctly, the app… → Used correctly, the app…\n\nОтрицание — **not перед причастием**: Not wanting to wake anyone, he took off his shoes.\n\nДля ясности можно оставить союз: **after / before / while / when / since** + V-ing: After finishing dinner, we went for a walk. While waiting, I read the news.',
      examples: [
        ['Not knowing what to say, Lena just smiled.', 'Не зная, что сказать, Лена просто улыбнулась.'],
        ['Used carefully, this knife will last for years.', 'Если пользоваться этим ножом аккуратно, он прослужит годы.'],
        ['While traveling in Peru, we met an old friend.', 'Путешествуя по Перу, мы встретили старого друга.'],
        ['After checking the figures twice, she sent the report.', 'Дважды проверив цифры, она отправила отчёт.'],
      ],
    },
    {
      heading: 'Сокращённые определительные придаточные',
      text: 'Оборот может стоять сразу после существительного вместо who/which/that + глагол:\n\n- the woman **who is sitting** by the window → the woman **sitting** by the window\n- the cars **that were made** in Japan → the cars **made** in Japan\n\nV-ing — активное значение, V3 — пассивное. Запятые не нужны, если оборот уточняет, о ком речь.\n\nPerfect participle (having done) в таких определениях не используют: «студенты, сдавшие экзамен» — students **who have passed** the exam, а не students having passed.',
      examples: [
        ['The man standing next to Jane is her uncle.', 'Мужчина, который стоит рядом с Джейн, — её дядя.'],
        ['Most of the photos taken that day were blurry.', 'Большинство фотографий, сделанных в тот день, были размытыми.'],
        ['Anyone wishing to join the tour should sign up by noon.', 'Все, кто хочет присоединиться к экскурсии, должны записаться до полудня.'],
      ],
    },
    {
      heading: 'Having done: порядок событий',
      text: 'Простой V-ing говорит, что действия идут почти одновременно или одно сразу за другим. **Having + V3** подчёркивает: первое действие полностью **завершилось**, и только потом произошло второе. Часто в нём есть оттенок причины.\n\n- Opening the letter, she started to cry. — открывая (в процессе).\n- Having read the letter, she started to cry. — прочитав до конца.\n\nДля долгих действий, которые явно должны закончиться до второго, нужен именно Having done: Having worked there for ten years, he knew everyone.',
      examples: [
        ['Having finished the exam early, Max went to the café.', 'Закончив экзамен раньше, Макс пошёл в кафе.'],
        ['Having never seen snow, the children ran outside in excitement.', 'Никогда раньше не видевшие снега дети в восторге выбежали на улицу.'],
        ['Having been rejected twice, the project finally got funding.', 'После двух отказов проект наконец получил финансирование.'],
      ],
    },
    {
      heading: 'Абсолютные конструкции (C1–C2)',
      text: 'В абсолютной конструкции у оборота **своё подлежащее**, не совпадающее с подлежащим главного предложения. Это книжный, «высокий» стиль: отчёты, художественные тексты, эссе.\n\n- **существительное/местоимение + V-ing**: The weather being fine, we ate outside.\n- **существительное + V3**: All things considered, the trip was a success.\n- **существительное + having + V3**: The guests having left, we started cleaning up.\n- **существительное + прилагательное/предлог**: She stood at the door, her face pale.\n\nОчень частый вариант — с **with**: With prices rising, people spend less. With the kids asleep, the house was quiet.\n\nУстойчивые выражения: weather permitting, all things considered, generally speaking, judging by…, considering…',
      formula: ['Noun + V-ing …, главное предложение', 'Noun + V3 / having V3 …, главное предложение', 'With + noun + V-ing / V3 / adj, главное предложение'],
      examples: [
        ['The last train having left, we had to take a taxi.', 'Последний поезд уже ушёл, и нам пришлось взять такси.'],
        ['Weather permitting, the ceremony will take place in the garden.', 'Если позволит погода, церемония пройдёт в саду.'],
        ['With the deadline approaching, nobody wanted a long lunch.', 'Срок приближался, и никому не хотелось долгого обеда.'],
        ['He walked into the room, his hands covered in paint.', 'Он вошёл в комнату, руки в краске.'],
      ],
    },
    {
      heading: 'Висячий оборот: главная ловушка',
      text: 'Если подлежащее оборота и главного предложения разное, а своё подлежащее у оборота не названо, получается **висячий оборот (dangling participle)** — и смешной смысл:\n\n- ✗ Walking into the kitchen, the smell of coffee hit me. — запах кофе вошёл на кухню?\n- ✓ Walking into the kitchen, I smelled coffee.\n- ✓ As I walked into the kitchen, the smell of coffee hit me.\n\nВ русском похожая ошибка («Подъезжая к сей станции, у меня слетела шляпа») — классический пример из Чехова. Проверяй: кто делает действие оборота?',
      examples: [
        ['Arriving late, I missed the first part of the lecture.', 'Придя поздно, я пропустил начало лекции.'],
        ['As we were driving home, a deer ran across the road.', 'Когда мы ехали домой, через дорогу перебежал олень.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'Walking down the street, the rain started.',
      right: 'Walking down the street, I got caught in the rain.',
      note: 'Висячий оборот: дождь не шёл по улице. Подлежащее главного предложения должно совпадать с тем, кто выполняет действие оборота.',
    },
    {
      wrong: 'Finishing my homework, I went to bed.',
      right: 'Having finished my homework, I went to bed.',
      note: 'Сначала полностью закончил, потом лёг — для завершённого предшествующего действия нужен Having + V3.',
    },
    {
      wrong: 'Not knowing the answer, so I asked the teacher.',
      right: 'Not knowing the answer, I asked the teacher.',
      note: 'Причастный оборот уже выражает причину, поэтому so (и because) не нужны.',
    },
    {
      wrong: 'Writing in 1925, the novel is still popular.',
      right: 'Written in 1925, the novel is still popular.',
      note: 'Роман не писал, а был написан — пассивное значение передаётся V3.',
    },
    {
      wrong: 'Students having passed the test can skip the next lesson.',
      right: 'Students who have passed the test can skip the next lesson.',
      note: 'В определительном значении Having done не используется — нужно полное придаточное с who.',
    },
  ],
  quiz: [
    {
      prompt: '___ in the 15th century, the castle attracts thousands of tourists.',
      options: ['Building', 'Built', 'Having built', 'To build'],
      answer: 1,
      explanation: 'Замок был построен — пассивное значение, нужен Past Participle (V3).',
    },
    {
      prompt: '___ all her savings, Kate couldn\'t afford the trip.',
      options: ['Having spent', 'Spent', 'Being spent', 'Having been spent'],
      answer: 0,
      explanation: 'Сначала потратила все сбережения, поэтому не смогла поехать — завершённое действие и причина: Having + V3 (активно, тратила она).',
    },
    {
      prompt: '___ what to do, he called his father for advice.',
      options: ['Not knowing', "Don't knowing", 'Knowing not', 'No knowing'],
      answer: 0,
      explanation: 'Отрицание в причастном обороте — not перед причастием.',
    },
    {
      prompt: 'The girl ___ the violin is my cousin.',
      options: ['played', 'playing', 'having played', 'plays'],
      answer: 1,
      explanation: 'Сокращённое определительное придаточное с активным значением (who is playing) — V-ing.',
    },
    {
      prompt: 'Which sentence is correct?',
      options: [
        'Driving to work, a tire burst.',
        'Driving to work, my tire burst.',
        'Driving to work, I had a flat tire.',
        'Driving to work, the tire was flat.',
      ],
      answer: 2,
      explanation: 'Ехал на работу человек, поэтому подлежащее главного предложения — I. В остальных вариантах висячий оборот.',
    },
    {
      prompt: '___ the meeting over, everyone went back to their desks.',
      options: ['Being', 'With', 'Having', 'Been'],
      answer: 1,
      explanation: 'Абсолютная конструкция with + существительное + наречие: With the meeting over… Без with пришлось бы сказать The meeting being over, а Being the meeting over и Having the meeting over неграмматичны.',
    },
    {
      prompt: 'The guests ___, we finally sat down and relaxed.',
      options: ['have left', 'had left', 'having left', 'leave'],
      answer: 2,
      explanation: 'Абсолютная конструкция со своим подлежащим (the guests) и без союза: noun + having + V3. Личная форма глагола здесь невозможна без and или when.',
    },
    {
      prompt: '___ permitting, we will hike to the lake on Sunday.',
      options: ['Weather', 'The weather is', 'If weather', 'Weathers'],
      answer: 0,
      explanation: 'Устойчивая абсолютная конструкция weather permitting — «если позволит погода».',
    },
  ],
  related: ['relative-clauses', 'passive-voice', 'linking-words', 'gerund-infinitive'],
};

export default article;
