import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "quantifiers",
  title: "Quantifiers: a few, a little, too much, enough, all, both, neither, none",
  description: "Слова количества в английском: a few и a little, few и little, too much и too many, enough, all, both, either, neither, none. Правила, ошибки и тест.",
  level: "A2",
  intro: "Quantifiers — слова, которые говорят, сколько чего-то: немного, слишком много, достаточно, все, оба, ни один. Выбор слова почти всегда зависит от того, исчисляемое существительное или нет. Поэтому прежде чем сказать a few или a little, спроси себя: это можно посчитать?",
  sections: [
    {
      heading: "A few и a little: «несколько» и «немного»",
      text: "**A few** — с исчисляемыми существительными во множественном числе (a few apples, a few friends).\n\n**A little** — с неисчисляемыми (a little milk, a little time).\n\nОба значат «немного, но достаточно» — у фразы позитивный оттенок.",
      formula: ["a few + countable plural", "a little + uncountable"],
      examples: [
        ["I've got a few questions about the trip.", "У меня есть несколько вопросов о поездке."],
        ["Add a little salt to the water.", "Добавь в воду немного соли."],
        ["We met a few interesting people there.", "Мы познакомились там с несколькими интересными людьми."],
      ],
    },
    {
      heading: "Few и little без a: «мало»",
      text: "Без артикля смысл меняется на негативный: **few** и **little** значат «мало, почти нет, недостаточно».\n\n- I have a little money. — У меня есть немного денег (хватит на кофе).\n- I have little money. — У меня мало денег (это проблема).\n\nВ разговорной речи вместо few / little чаще говорят not many / not much.",
      examples: [
        ["Few tourists come here in winter.", "Зимой сюда приезжает мало туристов."],
        ["There's little hope that the train will arrive on time.", "Мало надежды, что поезд придёт вовремя."],
        ["He has very few close friends.", "У него очень мало близких друзей."],
      ],
    },
    {
      heading: "Too much, too many и enough",
      text: "**Too many** + исчисляемые во множественном, **too much** + неисчисляемые: «слишком много», больше, чем нужно.\n\n**Enough** («достаточно») подходит к обоим типам и стоит **перед существительным**: enough chairs, enough time. В отрицании — not enough.\n\nС прилагательными enough стоит **после**: big enough. Подробнее — в статье про so, such, too, enough.",
      formula: ["too many + countable plural", "too much + uncountable", "enough + noun"],
      examples: [
        ["There are too many cars in the city center.", "В центре города слишком много машин."],
        ["You put too much sugar in my tea.", "Ты положил мне в чай слишком много сахара."],
        ["Do we have enough plates for everyone?", "У нас хватит тарелок на всех?"],
        ["There isn't enough space in the fridge.", "В холодильнике не хватает места."],
      ],
    },
    {
      heading: "All, both, none: «все», «оба», «ни один»",
      text: "**Both** — «оба», только про **двоих**. **All** — «все», когда их **трое и больше** (или о неисчисляемом: all the water). **None** — «ни один, ничего» из трёх и больше.\n\nПеред существительным с артиклем или местоимением нужно of: all of the students, both of my sisters, none of the answers. С местоимениями — всегда of: all of us, both of them, none of it.\n\nAll и both могут стоять и после подлежащего: We all agree. They both work here. В предложении с be — после него: They are both tired.\n\nNone уже содержит отрицание, поэтому глагол ставится в утвердительной форме.",
      formula: ["both (of) + 2", "all (of) + 3+", "none of + 3+"],
      examples: [
        ["Both my parents are teachers.", "Оба моих родителя — учителя."],
        ["All the shops were closed.", "Все магазины были закрыты."],
        ["None of my friends came to the party.", "Никто из моих друзей не пришёл на вечеринку."],
        ["We both love jazz.", "Мы оба любим джаз."],
      ],
    },
    {
      heading: "Either и neither: выбор из двух",
      text: "**Either** — «любой из двух, тот или другой». **Neither** — «ни тот, ни другой». Оба — только про **двоих**; про трёх и больше говорим any и none.\n\nПосле either / neither без of — существительное в **единственном** числе: either day, neither answer. С of — множественное: neither of the answers.\n\nNeither — уже отрицание, второе not не нужно. В отрицательном предложении вместо neither используют either: I don't like either of them.\n\nПарные конструкции: either… or («или… или»), neither… nor («ни… ни»).",
      formula: ["either / neither + singular noun", "either of / neither of + the / my + plural noun"],
      examples: [
        ["You can sit on either side.", "Можешь сесть с любой стороны."],
        ["Neither of the hotels has a pool.", "Ни в одном из двух отелей нет бассейна."],
        ["We can meet either on Friday or on Saturday.", "Можем встретиться или в пятницу, или в субботу."],
        ["She speaks neither French nor German.", "Она не говорит ни по-французски, ни по-немецки."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "I need a few information.",
      right: "I need a little information.",
      note: "Information — неисчисляемое существительное, с ним нужен a little, а не a few.",
    },
    {
      wrong: "There are too much people here.",
      right: "There are too many people here.",
      note: "People — исчисляемое во множественном числе, поэтому too many.",
    },
    {
      wrong: "We don't have money enough.",
      right: "We don't have enough money.",
      note: "С существительными enough ставится перед ними. После — только с прилагательными и наречиями: old enough.",
    },
    {
      wrong: "All two answers are correct.",
      right: "Both answers are correct.",
      note: "Когда речь о двоих, говорим both, а не all.",
    },
    {
      wrong: "Neither of us didn't know the way.",
      right: "Neither of us knew the way.",
      note: "Neither уже отрицание. Двойное отрицание в английском — ошибка.",
    },
  ],
  quiz: [
    {
      prompt: "Can you wait ___ minutes? I'm almost ready.",
      options: ["a little", "a few", "much", "little"],
      answer: 1,
      explanation: "Minutes — исчисляемое во множественном числе, а смысл позитивный («несколько»): a few.",
    },
    {
      prompt: "Would you like ___ cream in your coffee?",
      options: ["a few", "many", "a little", "few"],
      answer: 2,
      explanation: "Cream — неисчисляемое, предложение вежливое и позитивное: a little.",
    },
    {
      prompt: "I can't concentrate. There's ___ noise in this café.",
      options: ["too much", "too many", "enough", "a few"],
      answer: 0,
      explanation: "Noise — неисчисляемое, и шума больше, чем нужно: too much.",
    },
    {
      prompt: "We can't make a cake. We don't have ___ eggs.",
      options: ["a little", "enough", "few", "much"],
      answer: 1,
      explanation: "«Не хватает яиц»: not enough + существительное. Much не ставится с исчисляемыми.",
    },
    {
      prompt: "I have two brothers. ___ of them live in Kazan, so I visit them on the same trip.",
      options: ["All", "Both", "Either", "None"],
      answer: 1,
      explanation: "Речь о двоих, и это верно для каждого: both. All — для трёх и больше.",
    },
    {
      prompt: "I asked five people, but ___ of them knew the answer.",
      options: ["neither", "either", "none", "both"],
      answer: 2,
      explanation: "Людей пятеро, а ответа не знал никто: none. Neither — только про двоих.",
    },
    {
      prompt: "The blue shirt or the green one? — I don't like ___ of them.",
      options: ["neither", "either", "none", "both"],
      answer: 1,
      explanation: "В отрицательном предложении о двух вещах используем either: don't like either.",
    },
    {
      prompt: "Very ___ people know about this beach, so it's always empty.",
      options: ["little", "a little", "few", "much"],
      answer: 2,
      explanation: "People — исчисляемое, смысл негативный («мало кто знает»): few.",
    },
  ],
  related: ["countable-uncountable", "so-such-too-enough", "there-is-there-are", "articles"],
};

export default article;
