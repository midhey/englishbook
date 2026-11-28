import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "linking-words",
  title: "Linking words: слова-связки в английском — although, despite, however, so that",
  description: "Слова-связки в английском: порядок событий, контраст (although, despite, however), цель (so that, in order to), результат, связки для эссе и писем.",
  level: "B1",
  intro: "Слова-связки (linking words) склеивают предложения в связный рассказ, письмо или эссе: показывают порядок событий, противопоставление, цель и результат. Главная сложность для русскоговорящих — не смысл, а грамматика: после одних связок идёт целое предложение, после других — только существительное или -ing, третьи стоят в начале предложения через запятую.",
  sections: [
    {
      heading: "Порядок событий: first, then, eventually",
      text: "В рассказе события выстраиваются так: **first / at first** → **then / after that / next** → **eventually / in the end / finally**.\n\n- **at first** — «сначала (а потом всё изменилось)»: At first I hated it, but…\n- **eventually** — «в конце концов, после долгого времени или усилий». Это не «эвентуально»!\n- **in the end** — «в итоге», **at the end (of)** — «в конце чего-то»: at the end of the film.\n- **afterwards** — «потом, после этого» (наречие), **after** — предлог или союз: after lunch, after we left.",
      examples: [
        ["First, we packed the car. Then we drove to the lake.", "Сначала мы загрузили машину. Потом поехали к озеру."],
        ["At first the job seemed boring, but I grew to love it.", "Сначала работа казалась скучной, но потом я её полюбил."],
        ["We got lost twice and eventually found the hotel at midnight.", "Мы дважды заблудились и в конце концов нашли отель в полночь."],
        ["We had dinner and afterwards went for a walk.", "Мы поужинали, а потом пошли гулять."],
      ],
    },
    {
      heading: "Контраст: but, although, despite, however",
      text: "Все они значат «но / хотя / несмотря на», но строятся по-разному:\n\n- **but** — внутри предложения: It was cold, but we swam.\n- **although / though / even though** + целое предложение (подлежащее + глагол). Even though — сильнее: «хотя даже».\n- **despite / in spite of** + существительное или -ing: despite the rain, in spite of being tired. Чтобы поставить целое предложение: despite the fact that…\n- **however** — начинает новое предложение и отделяется запятой: It was cold. However, we swam.\n- **whereas / while** — сравнивают два факта: I like tea, whereas my brother prefers coffee.",
      formula: [
        "although + подлежащее + глагол",
        "despite / in spite of + существительное / V-ing",
        "Предложение. However, предложение.",
      ],
      examples: [
        ["Although she was nervous, she gave a great speech.", "Хотя она нервничала, она отлично выступила."],
        ["Despite the traffic, we arrived on time.", "Несмотря на пробки, мы приехали вовремя."],
        ["In spite of feeling sick, Ben went to work.", "Несмотря на плохое самочувствие, Бен пошёл на работу."],
        ["The hotel was cheap. However, the rooms were spotless.", "Отель был дешёвым. Однако номера были идеально чистыми."],
        ["My sister loves crowds, whereas I prefer quiet places.", "Моя сестра любит толпу, а я предпочитаю тихие места."],
      ],
    },
    {
      heading: "Цель: to, in order to, so that",
      text: "Цель («чтобы») передаётся тремя способами:\n\n- **to / in order to / so as to** + глагол, если исполнитель тот же: I left early to catch the train. In order to — чуть формальнее.\n- Отрицательная цель: **in order not to / so as not to** + глагол (просто not to звучит неуклюже).\n- **so that** + целое предложение, часто с can / could / will / would — особенно когда подлежащее другое: I'll leave the key so that you can get in.\n\nНельзя говорить for + глагол в значении цели: «for to buy» — ошибка.",
      formula: ["(in order) to + V", "so that + подлежащее + can / could / will / would + V"],
      examples: [
        ["I'm saving money to buy a camera.", "Я коплю деньги, чтобы купить фотоаппарат."],
        ["We spoke quietly so as not to wake the baby.", "Мы говорили тихо, чтобы не разбудить малыша."],
        ["She wrote down the address so that she wouldn't forget it.", "Она записала адрес, чтобы не забыть его."],
        ["Speak slowly so that everyone can understand you.", "Говори медленно, чтобы все тебя поняли."],
      ],
    },
    {
      heading: "Результат и причина: so, therefore, as a result",
      text: "**Результат («поэтому»):**\n\n- **so** — разговорное, внутри предложения: It was late, so we took a taxi.\n- **therefore, as a result, consequently** — нейтральные и формальные, обычно начинают новое предложение с запятой.\n\n**Причина («потому что»):**\n\n- **because / as / since** + предложение: because it was late.\n- **because of / due to** + существительное: because of the storm, due to a delay.",
      formula: ["…, so + предложение", "Предложение. Therefore / As a result, предложение.", "because of / due to + существительное"],
      examples: [
        ["The shop was closed, so we ordered online.", "Магазин был закрыт, поэтому мы заказали онлайн."],
        ["Prices went up. As a result, fewer people traveled abroad.", "Цены выросли. В результате меньше людей ездили за границу."],
        ["The flight was canceled due to fog.", "Рейс отменили из-за тумана."],
        ["As it was a holiday, the streets were empty.", "Так как был праздник, улицы были пустыми."],
      ],
    },
    {
      heading: "Связки для эссе и формальных писем",
      text: "В письменной речи (эссе, письмо в компанию, отчёт) связки делают текст логичным и вежливым.\n\n- Структура: **Firstly, Secondly, Finally; In conclusion / To sum up.**\n- Добавить мысль: **In addition, Moreover, Furthermore, What is more.**\n- Другая сторона: **On the one hand… On the other hand…; Nevertheless, Nonetheless** («тем не менее»).\n- Пример: **for example, for instance, such as.**\n- Формальное письмо: **I am writing to…, With regard to…, I would be grateful if you could…, I look forward to hearing from you.**\n\nВ формальном тексте избегай so и but в начале предложения: лучше Therefore и However.",
      examples: [
        ["Firstly, public transport reduces pollution.", "Во-первых, общественный транспорт снижает загрязнение."],
        ["Moreover, it saves people a lot of money.", "Более того, он экономит людям много денег."],
        ["The plan is expensive. Nonetheless, it is worth trying.", "План дорогой. Тем не менее его стоит попробовать."],
        ["I am writing to ask about the summer course.", "Я пишу, чтобы узнать о летнем курсе."],
        ["I look forward to hearing from you.", "Жду вашего ответа."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "Despite it was raining, we went out.",
      right: "Although it was raining, we went out.",
      note: "После despite нельзя ставить целое предложение: только существительное или -ing (despite the rain), либо despite the fact that…",
    },
    {
      wrong: "Although she was tired, but she finished the report.",
      right: "Although she was tired, she finished the report.",
      note: "В русском «хотя…, но…» — нормально, а в английском although и but в одном предложении не сочетаются.",
    },
    {
      wrong: "I went to the store for buy some milk.",
      right: "I went to the store to buy some milk.",
      note: "Цель с глаголом передаётся через to или in order to, а не for.",
    },
    {
      wrong: "The tickets were expensive, however we bought them.",
      right: "The tickets were expensive. However, we bought them.",
      note: "However не соединяет два предложения как but: ставь его после точки (или точки с запятой) и отделяй запятой.",
    },
    {
      wrong: "Eventually, I will call you if I have time.",
      right: "I might call you if I have time.",
      note: "Eventually — «в конце концов», а не «возможно». «Эвентуально» в смысле «может быть» — это maybe, possibly.",
    },
  ],
  quiz: [
    {
      prompt: "___ the bad weather, the concert took place outdoors.",
      options: ["Although", "Despite", "However", "Even though"],
      answer: 1,
      explanation: "После пропуска — существительное (the bad weather), поэтому despite. Although и even though требуют целого предложения.",
    },
    {
      prompt: "___ he had a map, he got lost in the old town.",
      options: ["Despite", "In spite of", "Even though", "However"],
      answer: 2,
      explanation: "Дальше идёт целое предложение (he had a map), значит нужен союз even though.",
    },
    {
      prompt: "The museum was full. ___, we managed to see the main exhibition.",
      options: ["Although", "However", "Despite", "But although"],
      answer: 1,
      explanation: "Новое предложение после точки с противопоставлением и запятой — However.",
    },
    {
      prompt: "I set two alarms ___ I wouldn't oversleep.",
      options: ["so that", "in order to", "for", "to"],
      answer: 0,
      explanation: "Дальше идёт целое предложение с подлежащим (I wouldn't oversleep), поэтому so that.",
    },
    {
      prompt: "She took a night class ___ improve her Spanish.",
      options: ["so that", "for", "in order to", "because"],
      answer: 2,
      explanation: "После пропуска — глагол без подлежащего (improve), цель: in order to.",
    },
    {
      prompt: "The road was blocked. ___, we had to take a long detour.",
      options: ["Because", "Although", "As a result", "Due to"],
      answer: 2,
      explanation: "Второе предложение — следствие первого и начинается с запятой: As a result.",
    },
    {
      prompt: "We waited for hours, and ___ the doctor called our name.",
      options: ["eventually", "at the end", "at first", "firstly"],
      answer: 0,
      explanation: "«В конце концов, после долгого ожидания» — eventually. At the end требует of + существительное.",
    },
    {
      prompt: "Thank you for your help. I look forward ___ hearing from you.",
      options: ["to", "for", "at", "of"],
      answer: 0,
      explanation: "Устойчивая концовка формального письма — look forward to + -ing. Здесь to — предлог, поэтому дальше hearing.",
    },
  ],
  related: ["conditionals", "relative-clauses", "discourse-markers", "register"],
};

export default article;
