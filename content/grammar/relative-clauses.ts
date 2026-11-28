import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "relative-clauses",
  title: "Relative Clauses: who, which, that, whose — придаточные определительные",
  description: "Relative clauses в английском: who, which, that, whose, where. Defining и non-defining clauses, когда можно опустить местоимение. Примеры и тест.",
  level: "B2",
  intro: "Relative clause (определительное придаточное) уточняет, о каком человеке или предмете идёт речь: «Женщина, которая живёт рядом, работает врачом». Оно присоединяется словами who, which, that, whose, where. Такие предложения делают речь связной и избавляют от коротких обрывистых фраз.",
  sections: [
    {
      heading: "Relative pronouns: who, which, that, whose, where",
      text: "Выбор слова зависит от того, о чём мы говорим:\n\n- **who** — о людях: The man who called you is my uncle;\n- **which** — о предметах и животных: The book which I bought is great;\n- **that** — и о людях, и о предметах (в разговорной речи вместо who/which);\n- **whose** — «чей», принадлежность: The girl whose bag was stolen cried;\n- **where** — о месте: The café where we met has closed;\n- **when** — о времени: I remember the day when we met.\n\nЭти слова заменяют подлежащее или дополнение и поэтому второго «he/it» в придаточном быть не должно.",
      formula: [
        "человек + who / that + глагол",
        "предмет + which / that + глагол",
        "кто-то + whose + существительное",
        "место + where + подлежащее + глагол",
      ],
      examples: [
        ["The teacher who helped me is retiring.", "Учитель, который мне помогал, выходит на пенсию."],
        ["This is the laptop that I told you about.", "Это тот ноутбук, о котором я тебе говорил."],
        ["I know a girl whose brother is a pilot.", "Я знаю девушку, брат которой пилот."],
        ["That's the town where I grew up.", "Это город, где я вырос."],
      ],
    },
    {
      heading: "Defining clauses: без них смысл неясен",
      text: "**Defining relative clause** (ограничительное) сообщает информацию, которая **необходима**, чтобы понять, о ком речь. Запятых нет.\n\nСравни: The students who studied passed the exam (сдали только те, кто учился). Без придаточного смысл меняется.\n\nВ таких предложениях можно использовать **that**. Кроме того, если местоимение — **дополнение** в придаточном, его можно полностью опустить: The film (that) we saw was long.\n\nНельзя опускать местоимение, если оно является подлежащим: The man who lives next door is a chef.",
      examples: [
        ["The woman who lives upstairs plays the violin.", "Женщина, которая живёт этажом выше, играет на скрипке."],
        ["The song (that) you recommended is amazing.", "Песня, которую ты посоветовал, потрясающая."],
        ["Is this the bus that goes to the airport?", "Это тот автобус, который едет в аэропорт?"],
      ],
    },
    {
      heading: "Non-defining clauses: дополнительная информация",
      text: "**Non-defining relative clause** (неограничительное) добавляет **необязательную** информацию. Предложение понятно и без неё. Придаточное выделяется **запятыми**.\n\nВ таких предложениях:\n- **that использовать нельзя**: только who или which;\n- местоимение **нельзя опускать**;\n- часто встречаются в письменной речи.\n\nОсобый случай: **which** может относиться ко всему предыдущему предложению: He passed the test, which surprised everyone.",
      examples: [
        ["My sister, who lives in Kyiv, is a dentist.", "Моя сестра, которая живёт в Киеве, стоматолог."],
        ["The Eiffel Tower, which was built in 1889, attracts millions of visitors.", "Эйфелева башня, построенная в 1889 году, привлекает миллионы посетителей."],
        ["She didn't call me back, which made me worried.", "Она мне не перезвонила, и это меня встревожило."],
      ],
    },
    {
      heading: "Предлоги в придаточных и reduced clauses",
      text: "Если глагол требует предлога, предлог может стоять в конце придаточного (разговорный стиль) или перед which/whom (формальный): The man (who) I spoke to / The man to whom I spoke.\n\nПридаточное можно **сократить**, убрав who/which + be:\n- с -ing (действие идёт): The man standing by the door is my boss;\n- с V3 (пассив): The book written by Orwell is famous.\n\nКогда нужен whose — это почти всегда принадлежность: I met a man whose dog can count.",
      examples: [
        ["The colleague I work with is very friendly.", "Коллега, с которым я работаю, очень дружелюбный."],
        ["The people waiting outside look cold.", "Люди, ожидающие снаружи, выглядят замёрзшими."],
        ["The letter sent yesterday hasn't arrived.", "Письмо, отправленное вчера, не пришло."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "The man who he lives next door is a doctor.",
      right: "The man who lives next door is a doctor.",
      note: "Who уже заменяет подлежащее. Добавлять he/she/it нельзя.",
    },
    {
      wrong: "The book what I read was great.",
      right: "The book that I read was great.",
      note: "Слова what для присоединения придаточного определительного не используется: нужны that или which.",
    },
    {
      wrong: "My brother, that lives in Rome, is a chef.",
      right: "My brother, who lives in Rome, is a chef.",
      note: "В неограничительном придаточном (с запятыми) that использовать нельзя.",
    },
    {
      wrong: "The man who I spoke to him was kind.",
      right: "The man who I spoke to was kind.",
      note: "Местоимение him повторять не нужно: who уже заменяет это слово.",
    },
    {
      wrong: "The woman which lives here is a nurse.",
      right: "The woman who lives here is a nurse.",
      note: "Which употребляется только для предметов и животных, для людей нужен who (или that).",
    },
  ],
  quiz: [
    {
      prompt: "The girl ___ sits next to me is from Brazil.",
      options: ["which", "who", "whose", "where"],
      answer: 1,
      explanation: "Речь о человеке, и слово заменяет подлежащее: who.",
    },
    {
      prompt: "That's the shop ___ I bought my jacket.",
      options: ["who", "which", "where", "whose"],
      answer: 2,
      explanation: "Where относится к месту: «магазин, где я купил куртку».",
    },
    {
      prompt: "I met a man ___ car was stolen last week.",
      options: ["who", "whose", "which", "that"],
      answer: 1,
      explanation: "Нужна принадлежность: «человек, чью машину украли» — whose.",
    },
    {
      prompt: "Выбери предложение, в котором местоимение можно опустить.",
      options: ["The man who called is my boss.", "The cake (that) she made was delicious.", "The girl who sings is my cousin.", "The bus which stops here goes north."],
      answer: 1,
      explanation: "Местоимение можно опустить, если оно выступает дополнением (she made the cake). В остальных предложениях оно подлежащее.",
    },
    {
      prompt: "My grandmother, ___ is 90, still gardens every day.",
      options: ["that", "who", "which", "whose"],
      answer: 1,
      explanation: "Придаточное выделено запятыми, значит that нельзя. Речь о человеке: who.",
    },
    {
      prompt: "She forgot her keys, ___ was annoying.",
      options: ["that", "who", "what", "which"],
      answer: 3,
      explanation: "Which может относиться ко всему предыдущему предложению. That и what здесь не подходят.",
    },
  ],
  related: ["passive-voice", "reported-speech", "gerund-infinitive"],
};

export default article;
