import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "cleft-sentences",
  title: "Cleft Sentences: It is... that, What I need is — расщеплённые предложения",
  description: "Cleft sentences на уровне C2: it-cleft (It was Tom who...), wh-cleft (What I need is...), all/the thing, reverse wh-cleft. Правила, примеры и тест.",
  level: "C2",
  intro: "Cleft sentence («расщеплённое» предложение) разбивает одну мысль на две части, чтобы выделить нужную информацию. Вместо «Том разбил окно» мы можем сказать «Это Том разбил окно» или «Что сделал Том, так это разбил окно». Так мы подчёркиваем главное, исправляем чужую ошибку или создаём эффект интриги. Эти конструкции делают речь живой и показывают высокий уровень владения языком.",
  sections: [
    {
      heading: "It-cleft: It is / was ... that / who",
      text: "Структура: **It + be + выделяемый элемент + that / who + остальное предложение**.\n\nМожно выделить подлежащее, дополнение, обстоятельство времени или места. Для людей используется who или that, для остального — that. Иногда that опускается, если выделяется не подлежащее.\n\nЭта конструкция часто используется, чтобы **исправить информацию**: It wasn't Anna who called, it was Maria.\n\nВремя be подчиняется общему контексту: событие в прошлом — It was ... that.",
      formula: [
        "It + is / was + [выделяемая часть] + that / who + ...",
        "It was my brother who broke the vase.",
        "It was in Prague that we met.",
      ],
      examples: [
        ["It was my neighbour who found the missing cat.", "Именно мой сосед нашёл пропавшего кота."],
        ["It was last winter that I started learning the guitar.", "Именно прошлой зимой я начал учиться играть на гитаре."],
        ["It is honesty that I value most in people.", "Больше всего в людях я ценю честность."],
        ["It wasn't the price that bothered me, it was the quality.", "Меня беспокоила не цена, а качество."],
      ],
    },
    {
      heading: "Wh-cleft (pseudo-cleft): What I need is ...",
      text: "Структура: **What + подлежащее + глагол + be + выделяемая часть**. Часть с what — это введение, а главная мысль звучит в конце, как итог.\n\nВыделяемая часть может быть:\n- существительным или фразой: What I need is a holiday;\n- инфинитивом: What she did was call the police (to опускается после do);\n- придаточным: What worries me is that nobody knows.\n\nВместо what можно использовать **all**, **the thing**, **the reason**, **the place**, **the person**: All I want is some peace. The reason I called is to say sorry.",
      formula: [
        "What + S + V + is / was + [выделяемая часть]",
        "What I need is a good night's sleep.",
        "What he did was (to) leave without a word.",
        "All I want is some quiet.",
      ],
      examples: [
        ["What I really need is a long holiday.", "Что мне по-настоящему нужно, так это долгий отпуск."],
        ["What she did was apologise to everyone.", "Она просто извинилась перед всеми."],
        ["All I ask is that you tell me the truth.", "Всё, о чём я прошу, чтобы ты сказал мне правду."],
        ["The reason I called is to invite you to dinner.", "Я звоню для того, чтобы пригласить тебя на ужин."],
      ],
    },
    {
      heading: "Reverse wh-cleft и другие варианты",
      text: "В **reverse (обратной) wh-cleft** сначала идёт выделяемая часть, а затем what-часть: A holiday is what I need. Money was what he wanted. Такой порядок звучит менее формально и помогает «отпустить» главный элемент в начало предложения.\n\n**There is / was** в роли cleft: There's a lot to do. **Have** + подлежащее: What we have is a serious problem.\n\nДругие приёмы выделения: **It's not X that..., it's Y that...** (противопоставление), **What happened was that...** (рассказ о событии), **The one who / the one that...**: The one who made the cake is my aunt.",
      examples: [
        ["A quiet evening is what I'd love right now.", "Тихий вечер — вот чего мне сейчас хочется."],
        ["What happened was that the power went out.", "Дело в том, что отключили электричество."],
        ["The one who taught me to swim was my grandfather.", "Тот, кто научил меня плавать, — мой дед."],
      ],
    },
    {
      heading: "Когда и зачем использовать cleft sentences",
      text: "Cleft sentences помогают в нескольких ситуациях:\n\n- **выделить новую или главную информацию** (focus);\n- **поправить собеседника** или противопоставить: It was the red one I wanted, not the blue one;\n- **создать интригу**: What nobody expected was that she would win;\n- **сгладить прямоту** при критике или просьбе: What I'd suggest is that we wait.\n\nУмеренность важна: если выделять всё подряд, речь становится тяжёлой. В живой беседе интонация и ударение выполняют ту же работу, но на письме cleft sentences незаменимы.",
      examples: [
        ["It was the red one I wanted, not the blue one.", "Мне нужен был именно красный, а не синий."],
        ["What nobody expected was that she would win.", "Никто не ожидал, что победит она."],
        ["What I'd suggest is that we postpone the trip.", "Я бы предложил отложить поездку."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "It was Tom what broke the window.",
      right: "It was Tom who broke the window.",
      note: "В it-cleft после выделяемой части ставится that или who, а what — только в wh-cleft в начале.",
    },
    {
      wrong: "What I need it is a holiday.",
      right: "What I need is a holiday.",
      note: "В wh-cleft не нужно добавлять лишнее it: what-часть сама является подлежащим.",
    },
    {
      wrong: "What she did was to called the police.",
      right: "What she did was (to) call the police.",
      note: "После was идёт инфинитив (с to или без), но не форма прошедшего времени.",
    },
    {
      wrong: "It were the children who made the noise.",
      right: "It was the children who made the noise.",
      note: "В it-cleft be всегда в форме единственного числа (it is / it was), даже если выделяется множественное число.",
    },
    {
      wrong: "All what I want is peace.",
      right: "All I want is peace.",
      note: "После all не нужно what: All I want is peace.",
    },
  ],
  quiz: [
    {
      prompt: "Выбери верную it-cleft конструкцию.",
      options: ["It was Maria which won.", "It was Maria who won.", "It were Maria who won.", "It was Maria what won."],
      answer: 1,
      explanation: "О человеке в it-cleft используем who или that, а be стоит в единственном числе.",
    },
    {
      prompt: "___ I need is a cup of coffee.",
      options: ["That", "What", "Which", "It"],
      answer: 1,
      explanation: "Wh-cleft начинается со слова what: What I need is...",
    },
    {
      prompt: "It was in 2019 ___ we first met.",
      options: ["what", "who", "that", "when it"],
      answer: 2,
      explanation: "После выделяемого обстоятельства времени используется that.",
    },
    {
      prompt: "What he did ___ shout at everyone.",
      options: ["was", "were", "did", "is to be"],
      answer: 0,
      explanation: "Конструкция What he did was (to) + инфинитив: shout без to также допустим.",
    },
    {
      prompt: "All I want ___ some peace and quiet.",
      options: ["is", "are", "what is", "it is"],
      answer: 0,
      explanation: "All I want is ... — «всё, чего я хочу, это...». Слово what после all не нужно.",
    },
    {
      prompt: "Какое предложение выделяет слово «tomorrow»?",
      options: ["Tomorrow I will call.", "It is tomorrow that I will call.", "What I will call is tomorrow.", "Tomorrow it will call."],
      answer: 1,
      explanation: "It is + выделяемая часть + that + остальное: It is tomorrow that I will call.",
    },
  ],
  related: ["inversion", "passive-voice", "relative-clauses"],
};

export default article;
