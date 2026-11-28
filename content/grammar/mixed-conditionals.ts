import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "mixed-conditionals",
  title: "Mixed Conditionals: смешанные условные предложения с примерами",
  description: "Смешанные условные предложения в английском: условие в прошлом, результат в настоящем и наоборот. Формулы, примеры, wish и if only. Тест внутри.",
  level: "C1",
  intro: "Смешанные условные предложения (mixed conditionals) соединяют разные времена: условие относится к одному моменту, а результат — к другому. Например: «Если бы я тогда выучил язык (прошлое), я бы сейчас работал за границей (настоящее)». Они нужны, когда прошлое влияет на настоящее или когда постоянное свойство влияет на прошлый эпизод.",
  sections: [
    {
      heading: "Напоминание: стандартные условные предложения",
      text: "Чтобы понять смешанные, вспомни два «чистых» типа с нереальным условием:\n\n- **Second Conditional**: нереальное настоящее. If I had time, I would help.\n- **Third Conditional**: нереальное прошлое. If I had had time, I would have helped.\n\nСмешанные условные берут часть от одного типа и часть от другого. Времена в частях выбираются по смыслу, а не по шаблону.",
      formula: [
        "Second:  If + Past Simple, would + V",
        "Third:  If + Past Perfect, would have + V3",
      ],
      examples: [
        ["If I had more money, I would travel every month.", "Будь у меня больше денег, я бы путешествовал каждый месяц."],
        ["If she had called, I would have answered.", "Если бы она позвонила, я бы ответил."],
      ],
    },
    {
      heading: "Тип 1: условие в прошлом, результат в настоящем",
      text: "Самый частый вариант. Мы говорим о том, как другое решение или событие в прошлом изменило бы **сегодняшнюю** ситуацию.\n\nЧасто в главной части стоят слова now, today, at the moment, still.\n\nЭто выражение сожаления: прошлое не изменить, а последствия мы видим сейчас.",
      formula: ["If + Past Perfect, would + V (сейчас)"],
      examples: [
        ["If I had taken that job, I would be living in Berlin now.", "Если бы я принял ту работу, я бы жил сейчас в Берлине."],
        ["If he had listened to the doctor, he wouldn't be so ill today.", "Если бы он послушал врача, он не был бы сегодня так болен."],
        ["We would still be friends if we hadn't argued.", "Мы бы до сих пор дружили, если бы не поссорились."],
      ],
    },
    {
      heading: "Тип 2: условие в настоящем (постоянное), результат в прошлом",
      text: "Здесь условие описывает **постоянную черту** или состояние (кто я, какой я, что умею), а результат — это конкретное событие в прошлом.\n\nЧасто в части с if стоят состояния: be, have, know, like.\n\nЭто объяснение, почему что-то в прошлом случилось (или не случилось).",
      formula: ["If + Past Simple, would have + V3"],
      examples: [
        ["If I were more organised, I wouldn't have missed the deadline.", "Будь я организованнее, я не пропустил бы срок."],
        ["If she weren't so shy, she would have asked him out.", "Не будь она такой застенчивой, она бы пригласила его на свидание."],
        ["If I spoke Italian, I would have understood the waiter.", "Если бы я говорил по-итальянски, я бы понял официанта."],
      ],
    },
    {
      heading: "Wish, if only и другие способы выразить сожаление",
      text: "Смысл смешанных условных близок к конструкциям с **wish** и **if only**:\n\n- о настоящем: wish + Past Simple: I wish I knew the answer;\n- о прошлом: wish + Past Perfect: I wish I had studied;\n- **if only** — более эмоциональный вариант: If only I had listened!\n\nВместо would можно использовать **could** (возможность) и **might** (вероятность): If I had left earlier, I might be there by now.\n\nВ формальной речи условие можно выразить инверсией: Had I taken that job, I would be living abroad.",
      examples: [
        ["I wish I had a car; I wouldn't be standing in the rain.", "Жаль, что у меня нет машины; я бы сейчас не стоял под дождём."],
        ["If only I hadn't sold my guitar, I could play for you now.", "Если бы я только не продал гитару, я мог бы сейчас сыграть для тебя."],
        ["Had we booked earlier, we might be on the beach now.", "Забронируй мы раньше, мы бы, возможно, были сейчас на пляже."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "If I would have studied law, I would be a lawyer now.",
      right: "If I had studied law, I would be a lawyer now.",
      note: "После if не ставим would, даже если речь о сожалении. Would только в главной части.",
    },
    {
      wrong: "If I would have taken that job, I would live in Berlin now.",
      right: "If I had taken that job, I would be living in Berlin now.",
      note: "Часть с if — Past Perfect, без would have.",
    },
    {
      wrong: "If I am more careful, I wouldn't have broken it.",
      right: "If I were more careful, I wouldn't have broken it.",
      note: "Нереальное условие требует Past Simple (were), а не Present Simple.",
    },
    {
      wrong: "If he had gone to bed earlier, he wouldn't have been tired now.",
      right: "If he had gone to bed earlier, he wouldn't be tired now.",
      note: "Если результат относится к настоящему (now), нужна форма would + V, а не would have + V3.",
    },
  ],
  quiz: [
    {
      prompt: "If I had saved more, I ___ a house now.",
      options: ["would have bought", "will buy", "would buy", "had bought"],
      answer: 2,
      explanation: "Условие в прошлом (had saved), результат в настоящем (now): would + V.",
    },
    {
      prompt: "If she ___ so forgetful, she wouldn't have lost her keys.",
      options: ["isn't", "weren't", "hadn't been", "wasn't being"],
      answer: 1,
      explanation: "Постоянная черта в настоящем: If + Past Simple (weren't), результат в прошлом: wouldn't have lost.",
    },
    {
      prompt: "We ___ lost now if we had brought a map.",
      options: ["wouldn't have been", "wouldn't be", "won't be", "didn't be"],
      answer: 1,
      explanation: "Результат относится к настоящему (now): wouldn't be.",
    },
    {
      prompt: "I wish I ___ more attention in school. I would understand this now.",
      options: ["paid", "had paid", "would pay", "pay"],
      answer: 1,
      explanation: "Сожаление о прошлом: wish + Past Perfect.",
    },
    {
      prompt: "If I were a better cook, I ___ the dinner last night.",
      options: ["wouldn't burn", "wouldn't have burned", "hadn't burned", "won't burn"],
      answer: 1,
      explanation: "Постоянное свойство (If I were) и результат в прошлом: wouldn't have burned.",
    },
    {
      prompt: "Выбери смешанное условное предложение.",
      options: ["If it rains, we will stay home.", "If I had a car, I would drive.", "If he had left earlier, he would be here now.", "If you heat ice, it melts."],
      answer: 2,
      explanation: "В третьем варианте условие в прошлом (had left), а результат в настоящем (would be here now).",
    },
  ],
  related: ["conditionals", "inversion", "past-perfect"],
};

export default article;
