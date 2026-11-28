import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "past-continuous",
  title: "Past Continuous: формула, правила и примеры использования",
  description: "Past Continuous без сложностей: was/were + V-ing, процесс в прошлом, разница с Past Simple, while и when. Примеры, частые ошибки и тест.",
  level: "B1",
  intro: "Past Continuous (прошедшее длительное) описывает процесс, который шёл в определённый момент прошлого: «в восемь вечера я готовил ужин». Это как кадр из видео, а не итог действия. Чаще всего это время нужно, чтобы показать фон истории или действие, которое прервали.",
  sections: [
    {
      heading: "Как образуется Past Continuous",
      text: "Формула: **was/were + глагол с окончанием -ing**. Was используем с I, he, she, it; were — с you, we, they.\n\nПравила написания -ing такие же, как в Present Continuous: write — writing (e убираем), run — running (удваиваем согласную), lie — lying.\n\nГлаголы состояния (know, like, want, understand) обычно не используются в длительных временах.",
      formula: [
        "+  I / he / she / it + was + V-ing",
        "+  you / we / they + were + V-ing",
        "−  wasn't / weren't + V-ing",
        "?  Was / Were + подлежащее + V-ing?",
      ],
      examples: [
        ["I was cooking dinner at seven.", "В семь я готовил ужин."],
        ["They were waiting for the bus.", "Они ждали автобус."],
        ["She wasn't sleeping when you called.", "Она не спала, когда ты звонил."],
        ["Were you working late yesterday?", "Ты вчера поздно работал?"],
      ],
    },
    {
      heading: "Когда используем",
      text: "**1. Процесс в конкретный момент прошлого.** Обычно есть указание: at 9 p.m., at that moment, this time yesterday.\n\n**2. Фон для истории.** Описываем обстановку: что происходило вокруг, пока случались главные события.\n\n**3. Два параллельных процесса.** Часто со словом while.\n\n**4. Раздражение или удивление** с always: «Он вечно терял зонтики».",
      examples: [
        ["At 10 p.m. last night, I was reading in bed.", "Вчера в десять вечера я читал в постели."],
        ["The sun was shining and children were playing in the yard.", "Светило солнце, и дети играли во дворе."],
        ["While Dad was driving, Mum was looking at the map.", "Пока папа вёл машину, мама смотрела на карту."],
      ],
    },
    {
      heading: "Past Continuous и Past Simple вместе",
      text: "Самая важная конструкция: длительное действие (Past Continuous) было **прервано** коротким событием (Past Simple).\n\n- **when** + Past Simple — короткое действие: When the phone rang, I was taking a shower.\n- **while** + Past Continuous — длительное действие: I broke a cup while I was washing dishes.\n\nPast Simple — законченное действие, часто целиком. Past Continuous — процесс в развитии. Сравни: «Я читал книгу» (Past Continuous, процесс, возможно не дочитал) и «Я прочитал книгу» (Past Simple, довёл до конца).",
      examples: [
        ["I was walking home when it started to rain.", "Я шёл домой, когда начался дождь."],
        ["She fell while she was skiing.", "Она упала, катаясь на лыжах."],
        ["I was reading a novel yesterday.", "Вчера я читал роман (в процессе)."],
        ["I read a novel yesterday.", "Вчера я прочитал роман (целиком)."],
      ],
    },
    {
      heading: "Слова-маркеры и порядок в предложении",
      text: "Слова, которые часто сигналят о Past Continuous: **while, when, as, at that moment, at 5 o'clock yesterday, all day, the whole evening**.\n\nЕсли придаточное с when/while стоит в начале, после него нужна запятая: While I was sleeping, someone knocked on the door. В конце запятая не нужна.\n\nНе путай: **when** с коротким действием обычно сочетается с Past Simple, **while** — с длительным.",
      examples: [
        ["While I was sleeping, someone knocked on the door.", "Пока я спал, кто-то постучал в дверь."],
        ["We were studying all evening.", "Мы занимались весь вечер."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "I was watch TV when you called.",
      right: "I was watching TV when you called.",
      note: "После was/were глагол обязательно с окончанием -ing.",
    },
    {
      wrong: "While I walked home, it started to rain.",
      right: "While I was walking home, it started to rain.",
      note: "После while обычно идёт длительное действие, поэтому нужен Past Continuous.",
    },
    {
      wrong: "They was playing football.",
      right: "They were playing football.",
      note: "С you, we, they используем were, а не was.",
    },
    {
      wrong: "I was knowing the answer.",
      right: "I knew the answer.",
      note: "Глаголы состояния (know, understand, like, want) в длительных временах не используются.",
    },
  ],
  quiz: [
    {
      prompt: "When the lights went out, we ___ dinner.",
      options: ["had", "were having", "have had", "are having"],
      answer: 1,
      explanation: "Ужин шёл как процесс, когда его прервало короткое событие (свет погас): Past Continuous.",
    },
    {
      prompt: "What ___ you doing at 8 o'clock yesterday?",
      options: ["was", "did", "were", "are"],
      answer: 2,
      explanation: "С you используем were: What were you doing...?",
    },
    {
      prompt: "She ___ a shower when the doorbell rang.",
      options: ["took", "was taking", "were taking", "has taken"],
      answer: 1,
      explanation: "Длительное действие прервано звонком: was taking.",
    },
    {
      prompt: "I ___ the whole story yesterday and cried at the end.",
      options: ["was reading", "read", "were reading", "am reading"],
      answer: 1,
      explanation: "Историю дочитали до конца, действие завершено — Past Simple: read.",
    },
    {
      prompt: "While Ben ___ the guitar, Lisa was singing.",
      options: ["played", "was playing", "plays", "were playing"],
      answer: 1,
      explanation: "Два параллельных процесса в прошлом — оба в Past Continuous.",
    },
    {
      prompt: "Какое предложение неверное?",
      options: ["I was waiting for you.", "He was knowing the way.", "We were laughing.", "It wasn't raining."],
      answer: 1,
      explanation: "Know — глагол состояния, правильно: He knew the way.",
    },
  ],
  related: ["past-simple", "present-continuous", "past-perfect"],
};

export default article;
