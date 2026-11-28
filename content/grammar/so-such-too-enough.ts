import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "so-such-too-enough",
  title: "So, such, too, enough: «так», «такой», «слишком», «достаточно» в английском",
  description: "So и such, too и enough в английском: порядок слов, so… that, too… to, enough + существительное. Примеры, частые ошибки и тест.",
  level: "B1",
  intro: "Эти четыре слова усиливают или оценивают признак: «так холодно», «такой хороший день», «слишком дорого», «достаточно взрослый». Русские переводы простые, а вот место в предложении у каждого своё: so стоит перед прилагательным, such — перед существительным, too — до, enough — после прилагательного.",
  sections: [
    {
      heading: "so и such: «так» и «такой»",
      text: "- **so** + прилагательное или наречие (без существительного): so tired, so quickly.\n- **such (a / an)** + (прилагательное) + существительное: such a nice day, such good friends, such weather.\n\nВ единственном числе у исчисляемых существительных после such нужен артикль a / an: such **a** long trip. Во множественном числе и с неисчисляемыми — без артикля: such long trips, such bad luck.\n\nС much, many, little, few используется so: so many people, so much time.",
      formula: [
        "so + adjective / adverb",
        "such a / an + adjective + noun (ед. ч.)",
        "such + adjective + nouns / uncountable noun",
      ],
      examples: [
        ["The soup is so hot I can't eat it.", "Суп такой горячий, что я не могу его есть."],
        ["It was such a funny movie!", "Это был такой смешной фильм!"],
        ["They're such kind neighbors.", "Они такие добрые соседи."],
        ["There were so many people at the market.", "На рынке было так много людей."],
      ],
    },
    {
      heading: "so… that и such… that: результат",
      text: "Чтобы сказать, к чему это привело («такой…, что…»), добавь **that** + предложение. В разговоре that часто опускают.",
      formula: ["so + adjective + (that) + предложение", "such (a) + adjective + noun + (that) + предложение"],
      examples: [
        ["The box was so heavy that we needed three people to lift it.", "Коробка была такой тяжёлой, что её поднимали втроём."],
        ["It was such a quiet evening that we could hear the sea.", "Вечер был такой тихий, что мы слышали море."],
        ["She spoke so fast I didn't catch a word.", "Она говорила так быстро, что я не уловил ни слова."],
      ],
    },
    {
      heading: "too: «слишком» (больше, чем нужно)",
      text: "**too** стоит **перед** прилагательным или наречием и имеет отрицательный оттенок: чего-то больше, чем нужно, и поэтому что-то невозможно.\n\n- **too + adjective + to + V**: too young to drive.\n- **too + adjective + for + кто-то / что-то**: too small for me.\n- **too much** + неисчисляемое, **too many** + исчисляемое во множественном: too much sugar, too many questions.\n\nНе путай с **very**: very hot — «очень жарко» (просто факт), too hot — «слишком жарко» (и поэтому плохо).",
      formula: ["too + adjective + (for someone) + to + V", "too much / too many + noun"],
      examples: [
        ["This coffee is too strong for me.", "Этот кофе для меня слишком крепкий."],
        ["He's too tired to go out tonight.", "Он слишком устал, чтобы идти куда-то сегодня вечером."],
        ["You put too much salt in the salad.", "Ты положил в салат слишком много соли."],
      ],
    },
    {
      heading: "enough: «достаточно»",
      text: "У enough место зависит от того, с чем оно стоит:\n\n- прилагательное / наречие **+ enough** (после!): old enough, fast enough;\n- **enough +** существительное (перед!): enough money, enough chairs.\n\nКак и too, enough часто продолжается конструкцией **to + V** или **for + кто-то**. Not enough — «недостаточно».",
      formula: ["adjective / adverb + enough + (to + V)", "enough + noun + (to + V)"],
      examples: [
        ["Is the room big enough for a party?", "Комната достаточно большая для вечеринки?"],
        ["We don't have enough time to see everything.", "У нас недостаточно времени, чтобы всё посмотреть."],
        ["She isn't old enough to vote yet.", "Она ещё недостаточно взрослая, чтобы голосовать."],
        ["You didn't run fast enough to catch the bus.", "Ты бежал недостаточно быстро, чтобы успеть на автобус."],
      ],
    },
    {
      heading: "too или not… enough?",
      text: "Часто одну и ту же мысль можно сказать двумя способами, с противоположными прилагательными:\n\n- The water is **too cold** to swim. = The water is**n't warm enough** to swim.\n- The shelf is **too high** for me. = I'm **not tall enough** to reach the shelf.",
      examples: [
        ["This jacket is too small for Max.", "Эта куртка мала Максу."],
        ["This jacket isn't big enough for Max.", "Эта куртка недостаточно большая для Макса."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "It was so a beautiful day.",
      right: "It was such a beautiful day.",
      note: "Перед существительным (даже с прилагательным) нужен such, а не so.",
    },
    {
      wrong: "She is enough old to travel alone.",
      right: "She is old enough to travel alone.",
      note: "С прилагательным enough ставится после него.",
    },
    {
      wrong: "We have money enough for the tickets.",
      right: "We have enough money for the tickets.",
      note: "С существительным enough ставится перед ним.",
    },
    {
      wrong: "This cake is too delicious!",
      right: "This cake is so delicious!",
      note: "Too значит «слишком» и подразумевает проблему. Для восхищения — so или very.",
    },
    {
      wrong: "It was such hot that we stayed inside.",
      right: "It was so hot that we stayed inside.",
      note: "Such — только с существительным (such hot weather), а с одним прилагательным — so.",
    },
  ],
  quiz: [
    {
      prompt: "We had ___ a great time at the festival!",
      options: ["so", "such", "too", "enough"],
      answer: 1,
      explanation: "Перед a + прилагательное + существительное — such.",
    },
    {
      prompt: "The music was ___ loud that I couldn't hear my friend.",
      options: ["such", "so", "enough", "such a"],
      answer: 1,
      explanation: "Перед прилагательным без существительного в конструкции «так…, что…» — so.",
    },
    {
      prompt: "My little brother is ___ to ride this roller coaster.",
      options: ["enough tall", "too short", "so short", "very short"],
      answer: 1,
      explanation: "Too + прилагательное + to + V: «слишком маленький, чтобы…». So и very с to + V не сочетаются, а enough ставится после прилагательного.",
    },
    {
      prompt: "Do we have ___ for everyone?",
      options: ["chairs enough", "enough chairs", "too chairs", "such chairs"],
      answer: 1,
      explanation: "С существительным enough стоит перед ним: enough chairs.",
    },
    {
      prompt: "The test was easy ___ for everyone to pass.",
      options: ["too", "so", "enough", "such"],
      answer: 2,
      explanation: "После прилагательного и перед for / to — enough.",
    },
    {
      prompt: "There were ___ people in the shop that we left.",
      options: ["such a", "so much", "so many", "too much"],
      answer: 2,
      explanation: "People — исчисляемое во множественном числе: so many… that.",
    },
    {
      prompt: "I drank ___ coffee yesterday and couldn't sleep.",
      options: ["too much", "too many", "enough", "so"],
      answer: 0,
      explanation: "Coffee неисчисляемое, а «слишком много» с ним — too much.",
    },
  ],
  related: ["adjectives", "comparatives", "quantifiers"],
};

export default article;
