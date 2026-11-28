import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "stative-verbs",
  title: "Глаголы состояния (stative verbs): know, want, like без -ing",
  description: "Глаголы состояния в английском: know, want, like, believe, own. Почему они не используются в Continuous, глаголы с двумя значениями, ошибки и тест.",
  level: "A2",
  intro: "Глаголы состояния (stative verbs) описывают не действие, а состояние: что мы знаем, любим, хотим, кому что принадлежит. Обычно они не ставятся в Continuous, даже если речь идёт о «прямо сейчас»: I know the answer, а не I am knowing. Некоторые глаголы бывают и состоянием, и действием — тогда смысл меняется вместе с формой.",
  sections: [
    {
      heading: "Что такое глагол состояния",
      text: "Глаголы действия (run, cook, write) описывают то, что начинается, длится и заканчивается — их можно «застать в процессе». Глаголы состояния описывают то, что просто **есть**: мысли, чувства, желания, обладание, восприятие.\n\nПоэтому даже о моменте речи мы говорим с ними в **Present Simple**: I want a coffee right now. Форма -ing здесь звучит неестественно.",
      formula: ["I know / I don't know / Do you know …?", "НЕ: I am knowing"],
      examples: [
        ["I need a break right now.", "Мне прямо сейчас нужен перерыв."],
        ["Do you remember her name?", "Ты помнишь, как её зовут?"],
        ["This bag belongs to Nina.", "Эта сумка принадлежит Нине."],
        ["He doesn't understand the question.", "Он не понимает вопрос."],
      ],
    },
    {
      heading: "Основные группы глаголов состояния",
      text: "Удобно запоминать группами:\n\n- **мысли и мнения:** know, think (= считать), believe, understand, remember, forget, mean, agree, doubt;\n- **чувства и желания:** like, love, hate, prefer, want, need, wish;\n- **обладание:** have (= иметь), own, belong, contain;\n- **восприятие:** see, hear, smell, taste, feel (когда это ощущение, а не действие);\n- **описание и состояние:** be, seem, look (= выглядеть), cost, weigh, matter, depend.",
      examples: [
        ["I believe you.", "Я тебе верю."],
        ["This soup tastes amazing.", "Этот суп потрясающий на вкус."],
        ["The tickets cost twenty dollars.", "Билеты стоят двадцать долларов."],
        ["It depends on the weather.", "Это зависит от погоды."],
      ],
    },
    {
      heading: "Глаголы с двумя значениями",
      text: "Некоторые глаголы бывают и состоянием, и действием. Как состояние — Simple, как действие — можно Continuous:\n\n- **think:** I think it's a good idea (= считаю) / I'm thinking about the trip (= обдумываю);\n- **have:** She has a dog (= у неё есть) / She's having lunch (= обедает);\n- **see:** I see what you mean (= понимаю) / I'm seeing the dentist tomorrow (= встречаюсь, договорённость);\n- **taste, smell:** The cake tastes sweet (= на вкус) / He's tasting the sauce (= пробует);\n- **look:** You look tired (= выглядишь) / What are you looking at? (= смотришь).",
      examples: [
        ["I think he's right.", "Я считаю, что он прав."],
        ["Shh, I'm thinking.", "Тихо, я думаю."],
        ["We have a small car.", "У нас маленькая машина."],
        ["We're having a great time!", "Мы отлично проводим время!"],
      ],
    },
    {
      heading: "А как же I'm loving it?",
      text: "В живой речи иногда встречается love и like в Continuous: I'm loving this song! Так подчёркивают яркую эмоцию «прямо сейчас». Это разговорный приём, а не правило.\n\nТебе на уровне A2 надёжнее держаться основного правила: с глаголами состояния — Simple. Ошибкой это никто не посчитает, а вот I'm knowing или I'm wanting сразу режут слух.",
      examples: [
        ["I really like this city.", "Мне очень нравится этот город."],
        ["She wants to stay a bit longer.", "Она хочет остаться ещё немного."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "I am knowing this place.",
      right: "I know this place.",
      note: "Know — глагол состояния, его не ставят в Continuous даже о настоящем моменте.",
    },
    {
      wrong: "Are you wanting some tea?",
      right: "Do you want some tea?",
      note: "Want выражает желание (состояние), поэтому вопрос строим через do.",
    },
    {
      wrong: "I am thinking that it's a bad idea.",
      right: "I think that it's a bad idea.",
      note: "Think в значении «считать, полагать» — состояние. Continuous возможен только в значении «обдумывать»: I'm thinking about it.",
    },
    {
      wrong: "She is having two brothers.",
      right: "She has two brothers.",
      note: "Have в значении «иметь» — состояние. Continuous только для действий: having lunch, having a shower.",
    },
  ],
  quiz: [
    {
      prompt: "Sorry, I ___ your name.",
      options: ["am not remembering", "don't remember", "not remember", "am not remember"],
      answer: 1,
      explanation: "Remember — глагол состояния, используем Present Simple с don't.",
    },
    {
      prompt: "This jacket ___ to my brother.",
      options: ["is belonging", "belong", "belongs", "are belonging"],
      answer: 2,
      explanation: "Belong — глагол обладания, Present Simple; после this jacket нужно окончание -s.",
    },
    {
      prompt: "Be quiet, please. I ___ about the problem.",
      options: ["think", "thinks", "am thinking", "thinking"],
      answer: 2,
      explanation: "Здесь think значит «обдумывать» — это действие в процессе, поэтому Continuous.",
    },
    {
      prompt: "I ___ that this movie is too long.",
      options: ["think", "am thinking", "thinking", "am think"],
      answer: 0,
      explanation: "Think в значении «считать» (мнение) — глагол состояния, Present Simple.",
    },
    {
      prompt: "We ___ dinner at the moment. Can I call you back?",
      options: ["have", "has", "are having", "having"],
      answer: 2,
      explanation: "Have dinner — действие (ужинать), поэтому в момент речи используем Continuous.",
    },
    {
      prompt: "___ you understand what I mean?",
      options: ["Are", "Do", "Is", "Does"],
      answer: 1,
      explanation: "Understand — глагол состояния, вопрос в Present Simple строится с do.",
    },
    {
      prompt: "Mmm, this bread ___ wonderful!",
      options: ["is smelling", "smell", "smells", "are smelling"],
      answer: 2,
      explanation: "Smell здесь — «пахнет» (свойство), это состояние: Present Simple с -s.",
    },
  ],
  related: ["present-continuous", "present-simple", "like-love-hate", "have-got"],
};

export default article;
