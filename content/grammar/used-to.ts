import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "used-to",
  title: "Used to, be used to, get used to и would: привычки в прошлом и настоящем",
  description: "Used to, would, be used to и get used to: как говорить о прошлых привычках и о привыкании. Формулы, разница, always -ing, ошибки и тест.",
  level: "A2",
  intro: "Used to помогает рассказать, как было раньше и чего больше нет: I used to live in Omsk — «Раньше я жил в Омске». Похожие на вид be used to и get used to значат совсем другое — «привык» и «привыкать». А would и always -ing добавляют рассказу о привычках живости и эмоций.",
  sections: [
    {
      heading: "Used to + глагол: «раньше, а теперь нет»",
      text: "Used to + первая форма глагола описывает **привычки и состояния в прошлом**, которых сейчас уже нет. По-русски чаще всего переводится словом «раньше» или «бывало».\n\nФорма одна для всех лиц и бывает только в прошедшем: о настоящих привычках говорим через Present Simple (I usually…).\n\nВ вопросах и отрицаниях после did — **use to** без d, потому что did уже показывает прошедшее время.",
      formula: ["+ I used to + V", "− I didn't use to + V", "? Did you use to + V?"],
      examples: [
        ["I used to hate vegetables.", "Раньше я терпеть не мог овощи."],
        ["We used to have a cat called Pirate.", "У нас раньше была кошка по кличке Пират."],
        ["She didn't use to wear glasses.", "Раньше она не носила очки."],
        ["Did you use to play any sports at school?", "Ты занимался каким-нибудь спортом в школе?"],
      ],
    },
    {
      heading: "Would для повторяющихся действий в прошлом",
      text: "В рассказах о прошлом вместо used to можно использовать **would + глагол** — это звучит немного литературно и ностальгически: Every summer we would go to the lake.\n\nНо есть важное ограничение: would подходит только для **повторяющихся действий**, а не для состояний. С глаголами состояния (be, have = иметь, live, like, know) — только used to.\n\n- We used to / would swim in the river. — оба варианта верны (действие);\n- I used to have long hair. — только used to (состояние).\n\nОбычно сначала задают сцену через used to или Past Simple, а дальше продолжают с would.",
      formula: ["would + V — повторяющиеся действия", "used to + V — действия и состояния"],
      examples: [
        ["On Sundays, my grandpa would make pancakes for everyone.", "По воскресеньям дедушка, бывало, пёк блины на всех."],
        ["We would sit on the roof and watch the stars.", "Мы, бывало, сидели на крыше и смотрели на звёзды."],
        ["This street used to be very quiet.", "Раньше эта улица была очень тихой."],
      ],
    },
    {
      heading: "Be used to: «привык, это для меня нормально»",
      text: "**Be used to** — это не про прошлое, а про то, что что-то для тебя привычно и не вызывает трудностей. После to стоит **существительное, местоимение или глагол с -ing**, а не первая форма глагола: здесь to — это предлог.\n\nBe меняется по временам: I'm used to it, I wasn't used to it, you'll be used to it soon.",
      formula: ["be used to + noun / V-ing"],
      examples: [
        ["I'm used to cold winters.", "Я привык к холодным зимам."],
        ["She isn't used to working at night.", "Она не привыкла работать по ночам."],
        ["Are you used to driving on the left yet?", "Ты уже привык ездить по левой стороне?"],
      ],
    },
    {
      heading: "Get used to: «привыкать», процесс",
      text: "**Get used to** описывает сам процесс привыкания: было непривычно, а постепенно становится нормальным. Конструкция та же: после to — существительное или -ing.\n\nGet может стоять в любом времени: I'm getting used to it, I got used to it, you'll get used to it.",
      formula: ["get used to + noun / V-ing"],
      examples: [
        ["You'll get used to the noise in a week.", "Через неделю ты привыкнешь к шуму."],
        ["I'm slowly getting used to my new job.", "Я потихоньку привыкаю к новой работе."],
        ["It took him a month to get used to waking up at six.", "Ему понадобился месяц, чтобы привыкнуть вставать в шесть."],
      ],
    },
    {
      heading: "Привычки в настоящем: will, keep -ing, always -ing",
      text: "О привычках в настоящем обычно говорят через Present Simple. Но есть оттенки:\n\n- **will + V** — типичное, предсказуемое поведение: He'll sit for hours without saying a word.\n- **keep + V-ing** — действие повторяется снова и снова (часто раздражает): My phone keeps freezing.\n- **always + Continuous** — жалоба на чужую привычку: She's always borrowing my charger!\n\nВ прошлом то же раздражение передаёт was/were always -ing: He was always losing his keys.",
      examples: [
        ["My cat will wait by the door every evening.", "Мой кот каждый вечер ждёт у двери."],
        ["I keep forgetting my password.", "Я постоянно забываю пароль."],
        ["You're always interrupting me!", "Ты вечно меня перебиваешь!"],
      ],
    },
    {
      heading: "Сравни: used to, be used to, get used to",
      text: "Три похожие конструкции — три разных смысла:\n\n- I **used to** live alone. — Раньше я жил один (а теперь нет).\n- I **am used to** living alone. — Я привык жить один (это для меня нормально).\n- I **am getting used to** living alone. — Я привыкаю жить один (пока непривычно).\n\nПодсказка: если после to стоит первая форма глагола — это used to о прошлом. Если -ing или существительное — это «привыкнуть».",
      examples: [
        ["I used to get up early.", "Раньше я вставал рано."],
        ["I'm used to getting up early.", "Я привык вставать рано."],
        ["I can't get used to getting up early.", "Никак не могу привыкнуть вставать рано."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "I use to play the piano when I was a child.",
      right: "I used to play the piano when I was a child.",
      note: "В утверждении нужна прошедшая форма used. Use to без d — только после did в вопросах и отрицаниях.",
    },
    {
      wrong: "Did you used to live here?",
      right: "Did you use to live here?",
      note: "После did глагол стоит в начальной форме: did уже показывает прошедшее время.",
    },
    {
      wrong: "I'm used to get up early.",
      right: "I'm used to getting up early.",
      note: "В be used to слово to — предлог, после него нужен глагол с -ing.",
    },
    {
      wrong: "I use to drink coffee every morning.",
      right: "I usually drink coffee every morning.",
      note: "Used to бывает только в прошедшем. О привычках в настоящем — Present Simple с usually.",
    },
    {
      wrong: "When I was little, I would have a bike.",
      right: "When I was little, I used to have a bike.",
      note: "Would не используется с глаголами состояния (have = иметь, be, live, like). Только used to.",
    },
  ],
  quiz: [
    {
      prompt: "When I was a student, I ___ in a tiny flat.",
      options: ["use to live", "used to live", "am used to live", "used to living"],
      answer: 1,
      explanation: "Состояние в прошлом, которого больше нет: used to + первая форма глагола.",
    },
    {
      prompt: "___ you use to go camping with your parents?",
      options: ["Were", "Do", "Did", "Have"],
      answer: 2,
      explanation: "Вопрос с used to строится через did: Did you use to…?",
    },
    {
      prompt: "He ___ like spicy food, but now he loves it.",
      options: ["didn't use to", "didn't used to", "wasn't used to", "not used to"],
      answer: 0,
      explanation: "Отрицание с used to: didn't use to + глагол. Wasn't used to потребовал бы -ing: wasn't used to eating.",
    },
    {
      prompt: "After ten years in Canada, she's used to ___ in the snow.",
      options: ["drive", "drove", "driving", "drives"],
      answer: 2,
      explanation: "Be used to + V-ing: to здесь предлог.",
    },
    {
      prompt: "The new office is far away, but I'm slowly ___ the long trip.",
      options: ["used to", "getting used to", "use to", "would"],
      answer: 1,
      explanation: "Процесс привыкания, который идёт сейчас: am getting used to + существительное.",
    },
    {
      prompt: "As a child, I ___ a red bike with a bell.",
      options: ["would have", "used to have", "was used to have", "would had"],
      answer: 1,
      explanation: "Have в значении «иметь» — состояние, с ним would не используют, только used to.",
    },
    {
      prompt: "Every evening, my dad ___ read us a story before bed.",
      options: ["would", "was used to", "is used to", "use"],
      answer: 0,
      explanation: "Повторяющееся действие в прошлом в рассказе-воспоминании: would + глагол. Was used to потребовал бы -ing.",
    },
    {
      prompt: "My little brother is always ___ my things without asking!",
      options: ["take", "took", "taking", "takes"],
      answer: 2,
      explanation: "Always + Continuous выражает раздражение чужой привычкой: is always taking.",
    },
  ],
  related: ["past-simple", "adverbs-of-frequency", "gerund-infinitive", "present-continuous"],
};

export default article;
