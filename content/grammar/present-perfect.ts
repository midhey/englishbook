import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "present-perfect",
  title: "Present Perfect: когда использовать, формула и примеры",
  description: "Present Perfect простыми словами: формула have/has + V3, отличие от Past Simple, слова-маркеры (ever, just, since, for) и частые ошибки. С тестом.",
  level: "B1",
  intro: "Present Perfect связывает прошлое с настоящим: действие уже произошло, а важен его результат или опыт сейчас. Мы говорим «я потерял ключи» (и до сих пор не нашёл), а не «когда именно это случилось». В русском языке у этого времени нет точного аналога, поэтому оно кажется сложным, но логика простая: если время в прошлом не названо или период ещё не закончился, нужен Present Perfect.",
  sections: [
    {
      heading: "Как образуется Present Perfect",
      text: "Формула: вспомогательный глагол **have/has** + третья форма смыслового глагола (V3). С I, you, we, they используем have, с he, she, it — has.\n\nУ правильных глаголов V3 заканчивается на -ed (work — worked), у неправильных её нужно выучить (go — gone, see — seen, write — written).\n\nВ кратких формах: I've, she's, they've, hasn't, haven't.",
      formula: [
        "+  I / you / we / they + have + V3",
        "+  he / she / it + has + V3",
        "−  have not (haven't) / has not (hasn't) + V3",
        "?  Have / Has + подлежащее + V3?",
      ],
      examples: [
        ["I have finished my report.", "Я закончил отчёт."],
        ["She has already left the office.", "Она уже ушла из офиса."],
        ["We haven't seen this film yet.", "Мы ещё не смотрели этот фильм."],
        ["Has your brother called you today?", "Брат звонил тебе сегодня?"],
      ],
    },
    {
      heading: "Когда используем: результат, опыт, незаконченный период",
      text: "**1. Результат в настоящем.** Действие в прошлом, но мы видим его последствия сейчас.\n\n**2. Жизненный опыт.** Было ли что-то когда-нибудь в жизни: важен факт, а не дата.\n\n**3. Незаконченный период времени.** Слова today, this week, this year — период ещё идёт, поэтому можно сказать «уже успел».\n\n**4. Недавние новости.** Особенно со словом just: «только что».",
      examples: [
        ["Oh no, I have broken my phone!", "Ой, я разбил телефон! (вот он, разбитый)"],
        ["Have you ever tried Georgian food?", "Ты когда-нибудь пробовал грузинскую кухню?"],
        ["I have written three emails this morning.", "Я написал три письма этим утром. (утро ещё не закончилось)"],
        ["They have just announced the winner.", "Они только что объявили победителя."],
      ],
    },
    {
      heading: "Since и for: действие, которое длится до сейчас",
      text: "Present Perfect говорит о состоянии, которое началось в прошлом и продолжается до сих пор. По-русски мы используем настоящее время («я живу здесь пять лет»), а по-английски — Present Perfect.\n\n- **for** + отрезок времени: for two years, for a long time, for ten minutes.\n- **since** + точка начала: since 2019, since Monday, since I was a child.\n\nС глаголами состояния (live, know, have, be) используем простую форму; с действиями, которые идут непрерывно, часто нужен Present Perfect Continuous (это отдельная тема).",
      examples: [
        ["I have lived in Kazan for six years.", "Я живу в Казани шесть лет."],
        ["He has known Oleg since school.", "Он знает Олега со школы."],
        ["How long have you worked here?", "Как давно ты здесь работаешь?"],
      ],
    },
    {
      heading: "Present Perfect и Past Simple: в чём разница",
      text: "Главное правило: **если названо конкретное время в прошлом (yesterday, in 2020, two days ago, when I was a kid), используем Past Simple**. Present Perfect с такими словами не сочетается.\n\nPast Simple — «закрытая» история в прошлом. Present Perfect — связь с настоящим.\n\nСлова-маркеры Present Perfect: ever, never, already, yet, just, so far, recently, lately, since, for, today, this week.\n\nСлова-маркеры Past Simple: yesterday, last week, in 2018, ago, then, when.\n\nОсобый случай: **been to** — «был и вернулся», **gone to** — «уехал и ещё не вернулся».",
      examples: [
        ["I lost my keys yesterday.", "Я потерял ключи вчера. (просто факт из прошлого)"],
        ["I have lost my keys, so I can't get in.", "Я потерял ключи, поэтому не могу войти."],
        ["She has been to Italy twice.", "Она дважды была в Италии."],
        ["Where's Tom? He has gone to the shop.", "Где Том? Он ушёл в магазин (и его ещё нет)."],
      ],
    },
    {
      heading: "Already, yet, just, ever, never: куда ставить",
      text: "- **already** — «уже», стоит между have и V3 или в конце предложения: I have already eaten.\n- **yet** — «ещё (не)» в отрицаниях и «уже» в вопросах, стоит в конце: I haven't eaten yet.\n- **just** — «только что», между have и V3.\n- **ever** — «когда-либо» в вопросах: Have you ever…?\n- **never** — «никогда», уже содержит отрицание, поэтому not не нужен: I have never flown.\n\nОбрати внимание на частый вопрос «Have you ever…?» и ответ «Yes, I have» / «No, I haven't».",
      examples: [
        ["I have never seen snow in person.", "Я никогда не видел снег вживую."],
        ["Have you finished yet?", "Ты уже закончил?"],
        ["The train has just arrived.", "Поезд только что прибыл."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "I have seen him yesterday.",
      right: "I saw him yesterday.",
      note: "С указанием конкретного времени в прошлом (yesterday, last week, in 2021) нужен Past Simple, а не Present Perfect.",
    },
    {
      wrong: "I live here since 2020.",
      right: "I have lived here since 2020.",
      note: "По-русски мы говорим «живу», но если действие началось в прошлом и продолжается сейчас, по-английски нужен Present Perfect с since/for.",
    },
    {
      wrong: "She have finished her work.",
      right: "She has finished her work.",
      note: "С he, she, it вспомогательный глагол — has, а не have.",
    },
    {
      wrong: "I haven't never been to London.",
      right: "I have never been to London.",
      note: "В английском предложении только одно отрицание: never уже отрицает, так что not добавлять нельзя.",
    },
    {
      wrong: "Have you went to the cinema?",
      right: "Have you gone to the cinema?",
      note: "После have/has нужна третья форма глагола: go — went — gone. Went — это Past Simple.",
    },
  ],
  quiz: [
    {
      prompt: "I ___ this book twice, and I love it.",
      options: ["read", "have read", "am reading", "was reading"],
      answer: 1,
      explanation: "Это жизненный опыт без конкретной даты, поэтому нужен Present Perfect: have read.",
    },
    {
      prompt: "We ___ the museum last Sunday.",
      options: ["have visited", "visit", "visited", "have visit"],
      answer: 2,
      explanation: "Last Sunday — конкретное время в прошлом, значит Past Simple: visited.",
    },
    {
      prompt: "My sister ___ in Berlin since 2022.",
      options: ["lives", "has lived", "have lived", "lived"],
      answer: 1,
      explanation: "Действие началось в 2022 и продолжается сейчас: Present Perfect. Подлежащее she, поэтому has lived.",
    },
    {
      prompt: "Has Anna ___ her homework yet?",
      options: ["did", "do", "done", "doing"],
      answer: 2,
      explanation: "После has нужна третья форма глагола: do — did — done.",
    },
    {
      prompt: "Выбери верный вариант: «Он ушёл в магазин, его нет дома».",
      options: ["He has been to the shop.", "He has gone to the shop.", "He went to the shop yesterday.", "He is gone to the shop."],
      answer: 1,
      explanation: "Gone to — человек ушёл и ещё не вернулся. Been to означало бы, что он уже вернулся.",
    },
    {
      prompt: "I ___ never ___ sushi.",
      options: ["have / eaten", "am / eating", "has / eaten", "have / ate"],
      answer: 0,
      explanation: "С I нужен have, затем V3: eaten. Ate — форма Past Simple.",
    },
  ],
  related: ["past-simple", "past-perfect", "present-simple"],
};

export default article;
