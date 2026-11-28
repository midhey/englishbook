import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "reported-speech",
  title: "Reported Speech: косвенная речь в английском, правила и примеры",
  description: "Косвенная речь (Reported Speech) без путаницы: сдвиг времён, изменение местоимений и слов времени, вопросы и просьбы. Таблица, примеры и тест.",
  level: "B2",
  intro: "Reported speech (косвенная речь) нужна, когда мы пересказываем чужие слова: «Она сказала, что устала». В английском при этом обычно сдвигаются времена на шаг назад, меняются местоимения и слова вроде today и here. Это логично: рассказывая позже, мы смотрим на события из другого момента.",
  sections: [
    {
      heading: "Основная идея: сдвиг времён назад",
      text: "Если вводящий глагол стоит в прошедшем времени (said, told, asked), то время в пересказе обычно **сдвигается на шаг в прошлое**.\n\nТакже меняются:\n- **местоимения** по смыслу: «I like it,» he said → He said he liked it;\n- **слова времени и места**: today → that day, tomorrow → the next day, yesterday → the day before, now → then, here → there, this → that, ago → before.\n\nЕсли сказанное остаётся верным сейчас или вводящий глагол в настоящем (says), сдвиг делать не обязательно: She says she is tired.",
      formula: [
        "Present Simple → Past Simple",
        "Present Continuous → Past Continuous",
        "Past Simple → Past Perfect",
        "Present Perfect → Past Perfect",
        "will → would;  can → could;  may → might",
        "must → had to",
      ],
      examples: [
        ["\"I work in a bank,\" she said. → She said she worked in a bank.", "«Я работаю в банке», — сказала она. → Она сказала, что работает в банке."],
        ["\"We are leaving tomorrow.\" → They said they were leaving the next day.", "«Мы уезжаем завтра». → Они сказали, что уезжают на следующий день."],
        ["\"I have finished.\" → He said he had finished.", "«Я закончил». → Он сказал, что закончил."],
        ["\"I will call you.\" → She said she would call me.", "«Я тебе позвоню». → Она сказала, что позвонит мне."],
      ],
    },
    {
      heading: "Say и tell: в чём разница",
      text: "**Say** используется без указания, кому сказали, либо с to: She said (to me) that she was ready.\n\n**Tell** всегда требует объекта (кому): She told me that she was ready.\n\nСоюз **that** после say/tell часто опускают: He said he was busy.\n\nДругие вводящие глаголы делают пересказ точнее: explain, promise, admit, warn, suggest, complain.",
      examples: [
        ["He said that he was hungry.", "Он сказал, что голоден."],
        ["He told us that he was hungry.", "Он сказал нам, что голоден."],
        ["She promised she would write soon.", "Она пообещала скоро написать."],
      ],
    },
    {
      heading: "Вопросы в косвенной речи",
      text: "В косвенных вопросах **порядок слов прямой, как в утверждении**: без вспомогательных do/does/did и без вопросительного знака.\n\n- **Общие вопросы** (да/нет) вводятся словами **if** или **whether**.\n- **Специальные вопросы** сохраняют вопросительное слово (what, where, why, how): He asked where I lived.\n\nСдвиг времён действует так же, как в утверждениях.",
      examples: [
        ["\"Do you like jazz?\" → She asked me if I liked jazz.", "«Ты любишь джаз?» → Она спросила меня, люблю ли я джаз."],
        ["\"Where did you go?\" → He asked where I had gone.", "«Куда ты ходил?» → Он спросил, куда я ходил."],
        ["\"Is the shop open?\" → I wondered whether the shop was open.", "«Магазин открыт?» → Мне было интересно, открыт ли магазин."],
      ],
    },
    {
      heading: "Просьбы, приказы и советы",
      text: "Для повелительных предложений используем **глагол + кого + to + инфинитив**. Отрицание — not to + инфинитив.\n\nТипичные глаголы: tell, ask, order, advise, warn, remind, invite.\n\nСдвиг времён здесь не нужен, потому что нет глагола в личной форме.",
      examples: [
        ["\"Please close the door.\" → She asked me to close the door.", "«Закрой, пожалуйста, дверь». → Она попросила меня закрыть дверь."],
        ["\"Don't touch it!\" → He told us not to touch it.", "«Не трогайте это!» → Он сказал нам не трогать это."],
        ["\"You should rest.\" → The doctor advised me to rest.", "«Вам следует отдохнуть». → Врач посоветовал мне отдохнуть."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "He asked me where do I live.",
      right: "He asked me where I lived.",
      note: "В косвенном вопросе порядок слов прямой, без do/does/did, а время сдвигается.",
    },
    {
      wrong: "She said me that she was tired.",
      right: "She told me that she was tired.",
      note: "После say нельзя ставить объект без to. Используй tell + кому или say to + кому.",
    },
    {
      wrong: "He asked if could he come in.",
      right: "He asked if he could come in.",
      note: "После if/whether идёт прямой порядок слов: подлежащее, затем глагол.",
    },
    {
      wrong: "She told to me to wait.",
      right: "She told me to wait.",
      note: "После tell объект идёт без предлога to.",
    },
    {
      wrong: "She said she will come tomorrow. (пересказ через неделю)",
      right: "She said she would come the next day.",
      note: "Если пересказ идёт позже, will превращается в would, а tomorrow — в the next day.",
    },
  ],
  quiz: [
    {
      prompt: "\"I am tired,\" said Kate. → Kate said that she ___ tired.",
      options: ["is", "was", "has been", "will be"],
      answer: 1,
      explanation: "Present Simple при пересказе в прошлом сдвигается в Past Simple: was.",
    },
    {
      prompt: "\"Where do you live?\" → He asked me where I ___.",
      options: ["live", "do live", "lived", "did live"],
      answer: 2,
      explanation: "Порядок слов прямой, время сдвигается: lived.",
    },
    {
      prompt: "\"Don't be late!\" → Mum told us ___ late.",
      options: ["don't be", "to not be", "not to be", "not be"],
      answer: 2,
      explanation: "Отрицательный приказ: tell + кого + not to + инфинитив.",
    },
    {
      prompt: "\"I have lost my key.\" → She said she ___ her key.",
      options: ["lost", "has lost", "had lost", "was losing"],
      answer: 2,
      explanation: "Present Perfect при сдвиге времён превращается в Past Perfect.",
    },
    {
      prompt: "\"Do you speak French?\" → She asked ___ I spoke French.",
      options: ["that", "if", "what", "does"],
      answer: 1,
      explanation: "Для вопросов, на которые отвечают «да» или «нет», используется if или whether.",
    },
    {
      prompt: "\"I'll see you tomorrow,\" he said. → He said he ___ me the next day.",
      options: ["will see", "would see", "saw", "sees"],
      answer: 1,
      explanation: "Will при сдвиге превращается в would, tomorrow — в the next day.",
    },
  ],
  related: ["past-perfect", "past-simple", "conditionals"],
};

export default article;
