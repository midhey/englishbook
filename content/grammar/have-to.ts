import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "have-to",
  title: "Have to и don't have to: «нужно» и «не обязательно»",
  description: "Have to в английском: формы has to, had to, will have to, вопросы и отрицания. Разница have to и must, don't have to и mustn't. Ошибки и тест.",
  level: "A2",
  intro: "Have to значит «приходится, нужно, обязан» — обычно из-за правил, расписания или обстоятельств: I have to get up at six. Don't have to — «не обязательно, не нужно»: можно, но необходимости нет. Это не модальный глагол, поэтому вопросы и отрицания строятся через do, does и did.",
  sections: [
    {
      heading: "Формы have to в настоящем",
      text: "Have to + первая форма глагола. С he, she, it — **has to**.\n\nВопрос и отрицание — как у обычного глагола: через **do / does**.",
      formula: ["+ I / you / we / they have to + V; he / she / it has to + V", "− I don't have to + V; she doesn't have to + V", "? Do you have to + V? Does he have to + V?"],
      examples: [
        ["I have to wear a uniform at work.", "На работе мне приходится носить форму."],
        ["My sister has to take this medicine twice a day.", "Сестре нужно принимать это лекарство два раза в день."],
        ["Do you have to work on weekends?", "Тебе приходится работать по выходным?"],
        ["He doesn't have to pay for parking here.", "Ему не нужно платить за парковку здесь."],
      ],
    },
    {
      heading: "Прошлое и будущее: had to, will have to",
      text: "У must нет прошедшего и будущего времени, поэтому для них используют have to:\n\n- прошлое — **had to** (вопрос: Did you have to…? отрицание: didn't have to);\n- будущее — **will have to** (won't have to).",
      formula: ["had to + V / didn't have to + V / Did … have to + V?", "will have to + V / won't have to + V"],
      examples: [
        ["We had to wait two hours at the doctor's.", "Нам пришлось ждать у врача два часа."],
        ["Did you have to show your passport?", "Тебе пришлось показывать паспорт?"],
        ["You'll have to stay in bed for a few days.", "Тебе придётся полежать в постели несколько дней."],
        ["I didn't have to cook yesterday — we ordered pizza.", "Вчера мне не пришлось готовить — мы заказали пиццу."],
      ],
    },
    {
      heading: "Don't have to и mustn't: важная разница",
      text: "По-русски обе формы легко перевести как «не надо», но смысл у них противоположный:\n\n- **don't have to** — нет необходимости, но можно: You don't have to come. (Можешь не приходить, решай сам.)\n- **mustn't** — запрещено, нельзя: You mustn't smoke here. (Здесь курить нельзя.)\n\nЗапомни: don't have to = «не обязательно», mustn't = «нельзя».",
      examples: [
        ["You don't have to take off your shoes.", "Можешь не разуваться."],
        ["You mustn't eat before the blood test.", "Перед анализом крови есть нельзя."],
        ["It's free, so you don't have to pay.", "Это бесплатно, так что платить не нужно."],
      ],
    },
    {
      heading: "Have to или must",
      text: "В утвердительной форме have to и must близки по смыслу, но есть оттенок:\n\n- **must** — обязанность «изнутри», мнение говорящего: I must call Mom (я сам так решил); а ещё письменные правила и таблички;\n- **have to** — обязанность «снаружи», правило или обстоятельство: I have to be at work by nine (так требует начальник).\n\nВ разговорной американской речи have to звучит естественнее и встречается гораздо чаще. Если сомневаешься — говори have to. Также в разговоре можно услышать **have got to** (I've got to go) — то же значение.",
      examples: [
        ["I must remember to buy her flowers.", "Мне надо не забыть купить ей цветы."],
        ["All visitors must sign in at the front desk.", "Все посетители обязаны отметиться на ресепшене."],
        ["Sorry, I've got to go now.", "Прости, мне уже пора бежать."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "She have to get up early.",
      right: "She has to get up early.",
      note: "С he, she, it — has to.",
    },
    {
      wrong: "I haven't to work tomorrow.",
      right: "I don't have to work tomorrow.",
      note: "Отрицание have to строится через do: don't have to.",
    },
    {
      wrong: "Have you to show your ID?",
      right: "Do you have to show your ID?",
      note: "Вопрос с have to — через do / does / did.",
    },
    {
      wrong: "You mustn't come if you're busy.",
      right: "You don't have to come if you're busy.",
      note: "Смысл «не обязательно» передаёт don't have to. Mustn't — это запрет.",
    },
    {
      wrong: "Yesterday I must stay late at work.",
      right: "Yesterday I had to stay late at work.",
      note: "У must нет прошедшего времени. О прошлом — had to.",
    },
  ],
  quiz: [
    {
      prompt: "My dad ___ work night shifts this month.",
      options: ["have to", "has to", "haves to", "has"],
      answer: 1,
      explanation: "После my dad (он) — has to + глагол.",
    },
    {
      prompt: "___ you have to wear a tie at your office?",
      options: ["Are", "Have", "Do", "Must"],
      answer: 2,
      explanation: "Вопрос с have to строится через do.",
    },
    {
      prompt: "Tomorrow is Sunday, so I ___ get up early.",
      options: ["mustn't", "don't have to", "haven't to", "doesn't have to"],
      answer: 1,
      explanation: "Вставать рано не обязательно (но можно): don't have to. Mustn't значило бы, что это запрещено.",
    },
    {
      prompt: "You ___ use your phone during the exam. It's against the rules.",
      options: ["don't have to", "mustn't", "didn't have to", "doesn't have to"],
      answer: 1,
      explanation: "Это запрет по правилам: mustn't.",
    },
    {
      prompt: "Last year my friend broke his leg and ___ use crutches for a month.",
      options: ["must", "has to", "had to", "have to"],
      answer: 2,
      explanation: "Речь о прошлом: had to. У must нет прошедшей формы.",
    },
    {
      prompt: "If the pain doesn't stop, you ___ see a doctor.",
      options: ["will have to", "had to", "have had to", "has to"],
      answer: 0,
      explanation: "Необходимость в будущем: will have to.",
    },
    {
      prompt: "___ she have to bring anything to the hospital?",
      options: ["Do", "Does", "Has", "Is"],
      answer: 1,
      explanation: "С she в Present Simple вопрос строится через does, а сам глагол остаётся have.",
    },
  ],
  related: ["modal-verbs", "can-could", "present-simple", "imperatives"],
};

export default article;
