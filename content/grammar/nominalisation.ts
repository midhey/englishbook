import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "nominalisation",
  title: "Nominalisation: номинализация в английском — как писать в академическом стиле",
  description: "Номинализация в английском (C1–C2): как превращать глаголы и прилагательные в существительные, rise in prices, carry out an analysis, академический стиль. Примеры и тест.",
  level: "C1",
  intro: "Номинализация — это замена глагола или прилагательного существительным: decide → decision, important → importance. Вместо «цены резко выросли, и это обеспокоило инвесторов» пишут «резкий рост цен обеспокоил инвесторов». Так строится академический и деловой текст: он становится плотнее, объективнее и формальнее. В разговоре номинализация, наоборот, звучит тяжеловесно.",
  sections: [
    {
      heading: "Как образуются существительные",
      text: "Чаще всего существительное получают с помощью суффиксов:\n\n- **-tion / -sion**: decide → decision, reduce → reduction, expand → expansion;\n- **-ment**: develop → development, improve → improvement;\n- **-ance / -ence**: perform → performance, depend → dependence;\n- **-al / -ure**: arrive → arrival, fail → failure;\n- **-ity / -ness**: available → availability, aware → awareness.\n\nИногда существительное совпадает с глаголом: increase, decline, rise, change, delay, use. А иногда меняется сильно: analyse → analysis, choose → choice, grow → growth, high → height.",
      formula: [
        "verb → noun: introduce → introduction",
        "adjective → noun: stable → stability",
      ],
      examples: [
        ["The council approved the expansion of the cycle network.", "Совет одобрил расширение сети велодорожек."],
        ["The failure of the first prototype taught us a lot.", "Неудача первого прототипа многому нас научила."],
        ["Public awareness of the issue has grown.", "Осведомлённость общества об этой проблеме выросла."],
        ["The growth of online shopping has changed high streets.", "Рост онлайн-торговли изменил торговые улицы."],
      ],
    },
    {
      heading: "Как перестроить предложение",
      text: "При номинализации меняется не одно слово, а вся конструкция:\n\n- **глагол → существительное**: prices rose → the rise in prices;\n- **наречие → прилагательное**: rose sharply → a sharp rise;\n- **подлежащее → of-фраза или притяжательный падеж**: the company grew → the growth of the company / the company's growth;\n- **союзы → глаголы и предлоги связи**: because, so → led to, resulted in, due to, following.\n\nВ результате два предложения часто сливаются в одно с понятной причинно-следственной связью.",
      formula: [
        "Prices rose sharply, which worried investors.",
        "→ The sharp rise in prices worried investors.",
        "Because the team responded quickly, the damage was limited.",
        "→ The team's quick response limited the damage.",
      ],
      examples: [
        ["Unemployment fell slightly last year. → There was a slight fall in unemployment last year.", "Безработица в прошлом году немного снизилась."],
        ["The school closed suddenly, and parents were shocked. → The sudden closure of the school shocked parents.", "Внезапное закрытие школы шокировало родителей."],
        ["The project was delayed because funding was cut. → The delay was due to cuts in funding.", "Задержка произошла из-за сокращения финансирования."],
      ],
    },
    {
      heading: "«Лёгкие» глаголы с существительными",
      text: "В формальном тексте вместо простого глагола часто используют **лёгкий глагол + существительное**. Это делает фразу официальнее:\n\n- analyse → **carry out / conduct an analysis**;\n- investigate → **carry out an investigation**;\n- decide → **make / reach a decision**;\n- explain → **give / provide an explanation**;\n- improve → **make an improvement**;\n- consider → **give consideration to**.\n\nПользуйся этим умеренно: в одном абзаце хватит одной-двух таких конструкций.",
      examples: [
        ["The authors conducted a detailed analysis of the survey results.", "Авторы провели подробный анализ результатов опроса."],
        ["The board reached a decision after a long discussion.", "Совет директоров принял решение после долгого обсуждения."],
        ["The report provides no explanation for the sudden drop.", "В отчёте нет объяснения внезапного спада."],
      ],
    },
    {
      heading: "Академический стиль: зачем это нужно",
      text: "Номинализация — одна из главных черт академического и профессионального письма. Она помогает:\n\n- **сжать информацию**: целое действие умещается в одной именной группе;\n- **сделать текст объективнее**: исполнитель часто исчезает (The introduction of the policy… — кто ввёл, неважно);\n- **связывать абзацы**: действие из прошлого предложения становится подлежащим следующего: Prices rose sharply. This rise…\n\nВместе с номинализацией в академическом стиле работают пассив, хеджирование (may, suggest) и отсутствие разговорных слов и сокращений.",
      examples: [
        ["Temperatures increased in May. This increase affected crop yields.", "В мае выросли температуры. Этот рост повлиял на урожайность."],
        ["The introduction of the new tax caused widespread criticism.", "Введение нового налога вызвало широкую критику."],
        ["Further investigation of these findings is needed.", "Эти результаты требуют дальнейшего изучения."],
      ],
    },
    {
      heading: "Не переборщить",
      text: "Слишком много существительных подряд делают текст тяжёлым и непонятным. Сравни:\n\n- The implementation of the optimisation of the reduction of costs… — непонятно;\n- The plan to cut costs… — ясно.\n\nПравило: если после номинализации появляются цепочки из трёх и более of, вернись к глаголу. Хороший академический текст плотный, но читаемый. А в устной речи и неформальном письме лучше говорить глаголами: We decided to… вместо The decision was made to…",
      examples: [
        ["We need to cut costs. (ясно)", "Нам нужно сократить расходы."],
        ["There is a need for the reduction of costs. (тяжеловесно)", "Существует необходимость сокращения расходов."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "The analyse of the data showed a clear pattern.",
      right: "The analysis of the data showed a clear pattern.",
      note: "Analyse — глагол, существительное — analysis.",
    },
    {
      wrong: "There was a rise of unemployment last year.",
      right: "There was a rise in unemployment last year.",
      note: "Rise / increase / fall in — то, что изменилось; of — величина изменения: a rise of 5%.",
    },
    {
      wrong: "The quickly growth of the city caused problems.",
      right: "The rapid growth of the city caused problems.",
      note: "При номинализации наречие превращается в прилагательное: grew rapidly → rapid growth.",
    },
    {
      wrong: "Their arrive was delayed by the storm.",
      right: "Their arrival was delayed by the storm.",
      note: "От arrive существительное — arrival.",
    },
    {
      wrong: "The increasing of prices worried everyone.",
      right: "The increase in prices worried everyone.",
      note: "Если у глагола есть отдельное существительное (increase, rise, decision), используй его, а не форму на -ing.",
    },
  ],
  quiz: [
    {
      prompt: "The ___ of the new library took three years.",
      options: ["construction", "construct", "constructed", "constructive"],
      answer: 0,
      explanation: "После the и перед of нужно существительное: construction.",
    },
    {
      prompt: "There has been a sharp ___ in the number of tourists.",
      options: ["fall", "falling", "fell", "fallen"],
      answer: 0,
      explanation: "A sharp fall in — существительное fall совпадает по форме с глаголом.",
    },
    {
      prompt: "Prices rose dramatically. → There was a ___ rise in prices.",
      options: ["dramatic", "dramatically", "drama", "dramatised"],
      answer: 0,
      explanation: "Наречие dramatically при номинализации превращается в прилагательное dramatic.",
    },
    {
      prompt: "The researchers carried out a detailed ___ of the samples.",
      options: ["analysis", "analyse", "analysing", "analytical"],
      answer: 0,
      explanation: "Carry out an analysis — устойчивое сочетание лёгкого глагола и существительного.",
    },
    {
      prompt: "The ___ of the factory left 300 people without work.",
      options: ["closure", "closer", "close", "closed"],
      answer: 0,
      explanation: "Существительное от close в значении «закрыть предприятие» — closure.",
    },
    {
      prompt: "We were surprised that the plan was so simple. → The ___ of the plan surprised us.",
      options: ["simplicity", "simple", "simply", "simplify"],
      answer: 0,
      explanation: "От прилагательного simple существительное — simplicity.",
    },
    {
      prompt: "Sales rose ___ 20%, from 500 to 600 units.",
      options: ["by", "in", "on", "with"],
      answer: 0,
      explanation: "Величину изменения с глаголом передают через by (rose by 4%); с существительным говорят a rise of 4%.",
    },
  ],
  related: ["word-formation", "register", "hedging", "passive-voice"],
};

export default article;
