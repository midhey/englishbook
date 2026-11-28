import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "idioms",
  title: "Идиомы в английском: a piece of cake, break the ice — значение и как их употреблять",
  description: "Английские идиомы для C1–C2: популярные выражения для разговора, их русские аналоги, грамматика идиом, регистр и частые ошибки. Примеры и тест.",
  level: "C1",
  intro: "Идиома — это выражение, смысл которого нельзя сложить из значений отдельных слов: spill the beans — не «рассыпать бобы», а «проболтаться». Идиомы делают речь живой и образной, а без их понимания трудно смотреть сериалы и слушать носителей. Но у них строгие правила: форма почти не меняется, а уместны они в основном в неформальном общении.",
  sections: [
    {
      heading: "Идиомы для разговора",
      text: "Начни с тех, что действительно звучат в современной речи:\n\n- **a piece of cake** — проще простого;\n- **break the ice** — растопить лёд, начать общение;\n- **under the weather** — нездоровится;\n- **on the fence** — колебаться, не решить;\n- **cost an arm and a leg** — стоить целое состояние;\n- **the ball is in your court** — теперь твой ход;\n- **once in a blue moon** — крайне редко;\n- **spill the beans / let the cat out of the bag** — проболтаться, выдать секрет;\n- **hit the nail on the head** — попасть в точку;\n- **cut corners** — экономить на качестве, халтурить.",
      examples: [
        ["The test was a piece of cake.", "Тест был проще простого."],
        ["I'm feeling a bit under the weather, so I'll work from home.", "Мне немного нездоровится, поработаю из дома."],
        ["We've sent our offer, so the ball is in their court now.", "Мы отправили предложение, теперь их ход."],
        ["Who spilled the beans about the surprise party?", "Кто проболтался о вечеринке-сюрпризе?"],
      ],
    },
    {
      heading: "Грамматика идиом: что можно менять",
      text: "Идиома — почти готовый блок. Можно:\n\n- **менять время и лицо глагола**: She broke the ice. They're cutting corners.;\n- **менять притяжательное местоимение**, если оно есть в идиоме: keep **your** fingers crossed → I'm keeping **my** fingers crossed.\n\nНельзя:\n\n- менять артикли и число: kick **the** bucket (умереть), не kick a bucket;\n- заменять слова синонимами: a piece of cake, не a slice of cake;\n- обычно нельзя ставить в пассив: The beans were spilled звучит как игра слов, а не как идиома.\n\nЕсли изменить идиому, она либо теряет смысл, либо звучит как шутка.",
      formula: [
        "можно: spill → spilled, my → your",
        "нельзя: the → a, cake → pie, актив → пассив",
      ],
      examples: [
        ["He always hits the nail on the head in meetings.", "На встречах он всегда попадает в точку."],
        ["I'm keeping my fingers crossed for your interview.", "Держу за тебя кулаки на собеседовании."],
        ["They cut corners on the renovation, and now the roof leaks.", "Они сэкономили на ремонте, и теперь течёт крыша."],
      ],
    },
    {
      heading: "Русские аналоги и ложные друзья",
      text: "Многие идиомы совпадают с русскими по смыслу, но не по образу. Переводить дословно нельзя:\n\n- **when pigs fly** — когда рак на горе свистнет;\n- **to kill two birds with one stone** — убить двух зайцев;\n- **it's raining cats and dogs** — льёт как из ведра (звучит немного старомодно);\n- **to have butterflies in your stomach** — сильно волноваться перед чем-то;\n- **not my cup of tea** — не моё, не по душе.\n\nБывают и почти полные совпадения: have your head in the clouds — витать в облаках, the tip of the iceberg — верхушка айсберга. Но не рассчитывай на это: прежде чем использовать «русский» образ, проверь, есть ли он в английском.",
      examples: [
        ["He'll clean his room when pigs fly.", "Он уберётся в комнате, когда рак на горе свистнет."],
        ["By cycling to work, I kill two birds with one stone.", "Езжу на работу на велосипеде и убиваю двух зайцев."],
        ["Opera isn't really my cup of tea.", "Опера — это не совсем моё."],
        ["I always get butterflies in my stomach before a flight.", "Перед полётом у меня всегда всё сжимается внутри."],
      ],
    },
    {
      heading: "Когда идиомы уместны",
      text: "Идиомы — это в основном **неформальный регистр**. В разговоре с друзьями, в блоге, в рабочем чате они звучат естественно. А в академическом эссе, официальном письме или отчёте их лучше заменить нейтральными словами: не cost an arm and a leg, а be very expensive.\n\nЕщё два правила:\n\n- **не перегружай речь**: одна идиома к месту лучше пяти подряд;\n- **избегай устаревших выражений**: raining cats and dogs или the bee's knees многие носители уже воспринимают как шутливо-старомодные.\n\nНа уровне C2 важно понимать и обыгранные идиомы: носители часто их сокращают или переделывают для шутки (Well, that's the cat out of the bag.).",
      examples: [
        ["Renting in the city center costs an arm and a leg.", "Снимать жильё в центре стоит целое состояние."],
        ["Rents in the city center are very high.", "Арендная плата в центре города очень высока. (нейтрально)"],
        ["Well, that's the cat out of the bag, then.", "Ну всё, секрет раскрыт."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "The new phone cost an arm and leg.",
      right: "The new phone cost an arm and a leg.",
      note: "В идиомах не меняют и не пропускают артикли: an arm and a leg.",
    },
    {
      wrong: "The exam was a slice of cake.",
      right: "The exam was a piece of cake.",
      note: "Слова в идиоме не заменяют синонимами, иначе выражение перестаёт быть идиомой.",
    },
    {
      wrong: "He'll pay you back when the crayfish whistles on the mountain.",
      right: "He'll pay you back when pigs fly.",
      note: "Русские идиомы дословно не переводятся. Ищи английский аналог с тем же смыслом.",
    },
    {
      wrong: "In conclusion, the government should not cut corners and should hit the nail on the head.",
      right: "In conclusion, the government should not reduce quality to save money.",
      note: "В формальном эссе идиомы звучат неуместно, а нагромождение нескольких подряд — тем более.",
    },
  ],
  quiz: [
    {
      prompt: "Don't worry about the driving test — it'll be a ___ of cake.",
      options: ["piece", "slice", "bit", "part"],
      answer: 0,
      explanation: "Идиома фиксирована: a piece of cake — проще простого.",
    },
    {
      prompt: "My cousin is so busy that I see him once in a ___ moon.",
      options: ["blue", "full", "new", "red"],
      answer: 0,
      explanation: "Once in a blue moon — крайне редко.",
    },
    {
      prompt: "\"I'm still on the ___ about the job offer.\" — She hasn't decided yet.",
      options: ["fence", "wall", "edge", "line"],
      answer: 0,
      explanation: "Be on the fence — колебаться, не принять решение.",
    },
    {
      prompt: "Max told a funny story to ___ the ice at the start of the meeting.",
      options: ["break", "melt", "crack", "warm"],
      answer: 0,
      explanation: "Break the ice — разрядить обстановку, начать общение.",
    },
    {
      prompt: "\"Jazz isn't really my cup of ___,\" he admitted.",
      options: ["tea", "coffee", "water", "milk"],
      answer: 0,
      explanation: "Not my cup of tea — не моё, не по душе.",
    },
    {
      prompt: "What does \"She hit the nail on the head\" mean?",
      options: ["She described the problem exactly", "She hurt herself while working", "She made a serious mistake", "She worked too hard"],
      answer: 0,
      explanation: "Hit the nail on the head — точно определить суть, попасть в точку.",
    },
    {
      prompt: "Which version is suitable for a formal report?",
      options: ["The equipment is extremely expensive.", "The equipment costs an arm and a leg.", "The equipment is a rip-off.", "The equipment costs a fortune, no kidding."],
      answer: 0,
      explanation: "В формальном тексте нужен нейтральный вариант без идиом и разговорных слов.",
    },
  ],
  related: ["collocations", "phrasal-verbs", "register", "connotation"],
};

export default article;
