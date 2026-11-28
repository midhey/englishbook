import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "discourse-markers",
  title: "Discourse markers: however, anyway, mind you — как вести слушателя по речи и тексту",
  description: "Маркеры дискурса в английском (C1–C2): however, that said, mind you, anyway, вынос в начало, сигнальные фразы для презентаций и приёмы убеждения. Примеры и тест.",
  level: "C1",
  intro: "Маркеры дискурса — это слова и фразы, которые не меняют смысл предложения, а показывают, как оно связано с остальным: добавляем мысль, возражаем, подводим итог, меняем тему. Они делают речь естественной, а текст — понятным. На уровне C1–C2 важно не только знать их, но и чувствовать регистр: одни звучат в разговоре (anyway, mind you), другие — в эссе и докладе (furthermore, nonetheless). Сюда же относятся вынос слова в начало предложения, сигнальные фразы презентаций и риторические приёмы.",
  sections: [
    {
      heading: "Какие бывают маркеры: по функциям",
      text: "Маркер выбирают по тому, что ты делаешь с мыслью:\n\n- **добавляешь**: what's more, on top of that, furthermore, moreover;\n- **противопоставляешь или уступаешь**: however, that said, mind you, even so, still;\n- **делаешь вывод**: so, consequently, as a result, all in all;\n- **переформулируешь**: in other words, that is to say, or rather, I mean;\n- **уточняешь, что на самом деле**: actually, in fact, as a matter of fact;\n- **меняешь тему или возвращаешься к ней**: anyway, by the way, as I was saying.\n\nМногие маркеры стоят в начале предложения и отделяются запятой. However, nevertheless, consequently — наречия, а не союзы: они не соединяют два предложения через запятую, перед ними нужна точка или точка с запятой.",
      formula: [
        "Предложение 1. However, предложение 2.",
        "Предложение 1; however, предложение 2.",
      ],
      examples: [
        ["The flat is tiny. That said, the view from the balcony is stunning.", "Квартира крошечная. При этом вид с балкона потрясающий."],
        ["The plan is cheap; what's more, it can start next week.", "План дешёвый; более того, его можно запустить на следующей неделе."],
        ["I'll call you on Monday — or rather, Tuesday morning.", "Я позвоню тебе в понедельник — точнее, во вторник утром."],
        ["The trial was short; consequently, the data are limited.", "Испытание было коротким; поэтому данных мало."],
      ],
    },
    {
      heading: "Разговорные и письменные маркеры",
      text: "Регистр маркера важнее, чем кажется. В письменной формальной речи (эссе, отчёт, деловое письмо) звучат **furthermore, moreover, nevertheless, consequently, in addition**. В живой речи — **anyway, mind you, still, I mean, you know, the thing is, to be honest**.\n\nНесколько тонких разговорных маркеров:\n\n- **mind you** — оговорка «хотя, впрочем»: добавляет поправку к только что сказанному;\n- **still** — «и всё-таки»: несмотря на сказанное;\n- **anyway** — «ну да ладно», «в общем»: закрывает отступление и возвращает к главному;\n- **the thing is** — «дело в том, что»: вводит главную проблему.\n\nЕсли вставить moreover в дружеский чат, это прозвучит как канцелярит. А mind you в научной статье — слишком по-свойски.",
      examples: [
        ["He's a brilliant cook. Mind you, he leaves the kitchen in chaos.", "Он прекрасно готовит. Правда, после него на кухне хаос."],
        ["It rained all week. Still, we had a great time.", "Всю неделю шёл дождь. И всё-таки мы отлично провели время."],
        ["Anyway, where was I? Oh yes, the budget.", "Ну ладно, на чём я остановился? А, бюджет."],
        ["The thing is, nobody told us the meeting had moved.", "Дело в том, что нам никто не сказал, что встречу перенесли."],
      ],
    },
    {
      heading: "Вынос в начало (fronting) для акцента",
      text: "Чтобы выделить часть предложения, её выносят в начало. Это тоже способ связать мысль с предыдущей и расставить акценты.\n\n- **Дополнение в начале**: That I can understand. (А вот это я понять могу.)\n- **Прилагательное + as + подлежащее + глагол** — уступка «хоть и»: Strange as it may seem, …\n- **Much as + предложение** — «как бы ни»: Much as I like him, …\n- **Try as + подлежащее + might** — «как ни старался»: Try as she might, …\n\nПосле такого выноса порядок слов прямой (не путай с инверсией после never, rarely). Обрати внимание: в конструкции с as прилагательное стоит без артикля и без very.",
      formula: [
        "Adjective + as + subject + verb, …",
        "Much as + subject + verb, …",
        "Try as + subject + might, …",
      ],
      examples: [
        ["Tired as we were, we finished the report that night.", "Хоть мы и устали, мы закончили отчёт той же ночью."],
        ["Much as I love my hometown, I couldn't live there again.", "Как бы я ни любил свой родной город, снова жить там я бы не смог."],
        ["Try as he might, he couldn't remember her name.", "Как он ни старался, он не мог вспомнить её имя."],
        ["Coffee I can give up. Chocolate, never.", "От кофе я могу отказаться. От шоколада — никогда."],
      ],
    },
    {
      heading: "Сигнальные фразы в презентации",
      text: "В устном выступлении слушатель не может перечитать абзац, поэтому структуру проговаривают вслух. Такие фразы называют signposting — «дорожные указатели»:\n\n- **начало**: I'd like to start by…, Today I'm going to talk about…;\n- **план**: I've divided my talk into three parts.;\n- **переход**: Moving on to…, This brings me to…, Let's now turn to…;\n- **отсылка к слайду**: As you can see on this chart…;\n- **отступление и возврат**: Just a quick aside…, Going back to…;\n- **итог**: To sum up…, The key takeaway is…;\n- **вопросы**: I'd be happy to take any questions.",
      examples: [
        ["I'd like to start by explaining why we changed suppliers.", "Начну с того, почему мы сменили поставщиков."],
        ["This brings me to the second point: delivery times.", "Это подводит меня ко второму пункту — срокам доставки."],
        ["As you can see on this chart, sales peaked in March.", "Как видно на этом графике, пик продаж пришёлся на март."],
        ["To sum up, the new system saves us two hours a day.", "Подводя итог: новая система экономит нам два часа в день."],
      ],
    },
    {
      heading: "Риторические приёмы убеждения",
      text: "Маркеры дискурса работают вместе с приёмами, которыми пользуются ораторы:\n\n- **правило трёх** (tricolon): три параллельных элемента запоминаются лучше двух;\n- **риторический вопрос**: вопрос, на который ответ очевиден или который ты задаёшь, чтобы сразу ответить;\n- **контраст not X but Y**: сначала отвергаешь чужую точку зрения, потом даёшь свою;\n- **повтор начала** (anaphora): одна и та же фраза в начале нескольких предложений;\n- **прямое обращение**: Imagine…, Think about…, Let's be honest….\n\nВ эссе такие приёмы используют сдержанно, в речи и презентации — смелее.",
      examples: [
        ["We need a plan that is simple, cheap and fair.", "Нам нужен план простой, дешёвый и справедливый."],
        ["Do we really want to spend another year arguing about this?", "Неужели мы хотим ещё год спорить об этом?"],
        ["This is not a cost; it is an investment.", "Это не расходы — это инвестиция."],
        ["Imagine a city where every street is safe to cross.", "Представьте город, где любую улицу можно безопасно перейти."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "The shop was closed, however we found another one nearby.",
      right: "The shop was closed; however, we found another one nearby.",
      note: "However — наречие, а не союз. Два предложения через запятую с however не соединяют: нужна точка или точка с запятой, а после however — запятая. Либо используй but.",
    },
    {
      wrong: "Moscow is cold in winter. On the contrary, Sochi is warm.",
      right: "Moscow is cold in winter. In contrast, Sochi is warm.",
      note: "On the contrary опровергает сказанное («вовсе нет, наоборот»). Для сравнения двух разных фактов нужно in contrast или by contrast.",
    },
    {
      wrong: "At the end, we decided to stay at home.",
      right: "In the end, we decided to stay at home.",
      note: "In the end — «в конце концов, в итоге». At the end of… — «в конце чего-то» (фильма, улицы) и требует продолжения с of.",
    },
    {
      wrong: "Actually, this problem is very important for our city.",
      right: "Currently, this problem is very important for our city.",
      note: "Actually — «на самом деле», а не «актуально, в настоящее время». Для «сейчас» используй currently или at present.",
    },
    {
      wrong: "In my opinion, I think that the plan will fail.",
      right: "In my opinion, the plan will fail.",
      note: "In my opinion и I think значат одно и то же — выбери что-то одно.",
    },
  ],
  quiz: [
    {
      prompt: "The hotel was expensive. ___, the staff were incredibly kind.",
      options: ["That said", "On the contrary", "As a result", "In other words"],
      answer: 0,
      explanation: "Нужно противопоставление с уступкой: «при этом». On the contrary опровергает, as a result — следствие, in other words — переформулировка.",
    },
    {
      prompt: "___ as it may sound, I actually enjoy doing taxes.",
      options: ["Strange", "How strange", "So strange", "Very strange"],
      answer: 0,
      explanation: "Конструкция уступки: прилагательное + as + подлежащее + глагол, без very, so и how.",
    },
    {
      prompt: "We spent hours on the essay. ___, where was I? Oh yes, the deadline.",
      options: ["Moreover", "Anyway", "Consequently", "Furthermore"],
      answer: 1,
      explanation: "Anyway закрывает отступление и возвращает к теме. Остальные варианты — книжные маркеры добавления и следствия.",
    },
    {
      prompt: "The factory closed last spring; ___, hundreds of people lost their jobs.",
      options: ["however", "in contrast", "consequently", "mind you"],
      answer: 2,
      explanation: "Вторая часть — результат первой, поэтому consequently («вследствие этого»).",
    },
    {
      prompt: "___ he might, he couldn't open the jar.",
      options: ["Try", "Trying", "Tried", "To try"],
      answer: 0,
      explanation: "Устойчивая конструкция Try as he might — «как он ни старался», глагол в начальной форме.",
    },
    {
      prompt: "In a presentation: \"___ to the second part of my talk: costs.\"",
      options: ["Mind you", "Moving on", "Still", "On the contrary"],
      answer: 1,
      explanation: "Moving on to… — стандартная сигнальная фраза для перехода к следующей части выступления.",
    },
    {
      prompt: "Cities are crowded. Villages, ___, can feel empty in winter.",
      options: ["by contrast", "on the contrary", "what's more", "in other words"],
      answer: 0,
      explanation: "Сравниваем два разных факта — by contrast. On the contrary опровергало бы предыдущее утверждение.",
    },
  ],
  related: ["linking-words", "inversion", "cleft-sentences", "register"],
};

export default article;
