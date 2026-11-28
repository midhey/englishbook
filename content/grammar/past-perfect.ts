import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "past-perfect",
  title: "Past Perfect: формула, правила и разница с Past Simple",
  description: "Past Perfect (had + V3) просто: когда использовать, как показать, что одно действие было раньше другого, слова before, after, by the time. Тест внутри.",
  level: "B2",
  intro: "Past Perfect — это «прошлое в прошлом». Мы используем его, когда рассказываем о двух событиях из прошлого и хотим показать, что одно из них произошло раньше другого. Например: «Когда я пришёл, фильм уже начался». Без этого времени порядок событий в рассказе часто остаётся непонятным.",
  sections: [
    {
      heading: "Как образуется Past Perfect",
      text: "Формула: **had + V3** (третья форма глагола). Had одинаков для всех лиц, поэтому форма очень простая.\n\nВ кратких формах: I'd finished, she hadn't come. Но краткое 'd может означать и would, поэтому смотри на форму глагола после него: 'd + V3 — это had.",
      formula: [
        "+  подлежащее + had + V3",
        "−  подлежащее + had not (hadn't) + V3",
        "?  Had + подлежащее + V3?",
      ],
      examples: [
        ["By nine o'clock, they had already left.", "К девяти часам они уже ушли."],
        ["I hadn't eaten anything before the exam.", "Я ничего не ел перед экзаменом."],
        ["Had you met her before the party?", "Ты встречался с ней до вечеринки?"],
      ],
    },
    {
      heading: "Когда используем: действие раньше другого в прошлом",
      text: "Основное правило: из двух событий в прошлом то, которое случилось **раньше**, ставим в Past Perfect, а более позднее — в Past Simple.\n\nСравни:\n- When I arrived, the train left. (Я приехал, и только потом поезд ушёл.)\n- When I arrived, the train had left. (Поезд ушёл до моего приезда.)\n\nЕсли порядок событий очевиден из слов before, after, as soon as, то Past Perfect необязателен, и можно использовать Past Simple. Но при слове **already**, **just**, **never before** он звучит естественнее всего.",
      examples: [
        ["When Nina got home, her cat had eaten the fish.", "Когда Нина пришла домой, кот уже съел рыбу."],
        ["I was nervous because I had never flown before.", "Я нервничал, потому что никогда раньше не летал."],
        ["He told me he had lost his passport.", "Он сказал, что потерял паспорт."],
      ],
    },
    {
      heading: "Слова-маркеры: before, after, by the time, already",
      text: "Часто Past Perfect встречается с такими словами:\n\n- **by the time** («к тому времени, как»): By the time we arrived, the shop had closed.\n- **before / after**: After she had finished work, she went for a run.\n- **already, just, never, ever, yet**;\n- **until**, **as soon as**;\n- **when** — в зависимости от порядка.\n\nПосле after можно использовать оба времени: After she finished work… или After she had finished work… Но если нужно подчеркнуть раннее действие, лучше Past Perfect.",
      examples: [
        ["By the time I woke up, everyone had gone.", "К тому времени, как я проснулся, все ушли."],
        ["She went home after she had talked to the manager.", "Она пошла домой после того, как поговорила с менеджером."],
        ["We hadn't finished lunch when the guests arrived.", "Мы не доели обед, когда пришли гости."],
      ],
    },
    {
      heading: "Past Perfect, Past Simple и Present Perfect",
      text: "**Past Simple** — просто факт в прошлом. **Past Perfect** — событие до другого прошлого момента. **Present Perfect** — связь с настоящим.\n\nPresent Perfect относится к моменту «сейчас»: I have lost my keys (и их всё ещё нет). Past Perfect — то же самое, но передвинутое в прошлое: I had lost my keys, so I couldn't get in (в тот момент).\n\nPast Perfect также используется в Third Conditional (If I had known…) и после wish о прошлом (I wish I had studied more).",
      examples: [
        ["I have lost my keys.", "Я потерял ключи (и сейчас их нет)."],
        ["I had lost my keys, so I waited outside.", "Я потерял ключи, поэтому ждал снаружи."],
        ["I wish I had listened to you.", "Жаль, что я тебя не послушал."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "When we arrived, the film already started.",
      right: "When we arrived, the film had already started.",
      note: "Фильм начался раньше, чем мы пришли, поэтому нужен Past Perfect.",
    },
    {
      wrong: "She had went home before I called.",
      right: "She had gone home before I called.",
      note: "После had нужна третья форма: go — went — gone.",
    },
    {
      wrong: "I had been to London last year.",
      right: "I went to London last year.",
      note: "Past Perfect нужен только если рядом есть другое событие в прошлом. Просто факт в прошлом — Past Simple.",
    },
    {
      wrong: "I had gone to the shop and then I had bought some milk.",
      right: "I went to the shop and then I bought some milk.",
      note: "Если события рассказываются по порядку, Past Perfect не нужен: все глаголы в Past Simple. Past Perfect нужен, когда мы возвращаемся назад во времени.",
    },
  ],
  quiz: [
    {
      prompt: "When I got to the cinema, the film ___.",
      options: ["started", "had started", "has started", "was start"],
      answer: 1,
      explanation: "Фильм начался раньше моего приезда, оба события в прошлом: Past Perfect.",
    },
    {
      prompt: "She was tired because she ___ all night.",
      options: ["worked", "has worked", "had worked", "was worked"],
      answer: 2,
      explanation: "Работа была раньше, чем усталость: had worked.",
    },
    {
      prompt: "By the time we reached the station, the train ___.",
      options: ["left", "had left", "leaves", "has left"],
      answer: 1,
      explanation: "By the time + Past Simple в одной части, Past Perfect — в другой для более раннего события.",
    },
    {
      prompt: "I ___ never ___ such a big cake before that day.",
      options: ["have / seen", "had / seen", "had / saw", "was / seen"],
      answer: 1,
      explanation: "До того дня — значит Past Perfect: had never seen.",
    },
    {
      prompt: "He said that he ___ the report already.",
      options: ["sent", "had sent", "sends", "has sent"],
      answer: 1,
      explanation: "В косвенной речи после said Present Perfect превращается в Past Perfect.",
    },
    {
      prompt: "I wish I ___ more attention in class.",
      options: ["paid", "had paid", "have paid", "would pay"],
      answer: 1,
      explanation: "Сожаление о прошлом после wish выражается через Past Perfect.",
    },
  ],
  related: ["present-perfect", "past-simple", "reported-speech"],
};

export default article;
