import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "subjunctive",
  title: "Subjunctive: сослагательное наклонение в английском — insist that he be, If I were",
  description: "Сослагательное наклонение (subjunctive) в английском для C2: insist that he be, it is vital that she attend, were, устойчивые фразы Be that as it may. Примеры и тест.",
  level: "C2",
  intro: "Subjunctive — особая форма глагола, которая выражает не факт, а требование, предложение или нереальность. В современном английском она выглядит незаметно: это просто начальная форма глагола для всех лиц (that he be, that she attend) или were вместо was. Она встречается в официальных документах, деловых письмах, академических текстах и особенно часто в американском английском. На уровне C2 её нужно и узнавать, и уметь употреблять.",
  sections: [
    {
      heading: "Форма: начальная форма для всех лиц",
      text: "Сослагательное наклонение настоящего времени (present subjunctive) — это **глагол в начальной форме без to** для всех лиц и чисел:\n\n- без окончания -s: that he **go**, that she **sign**;\n- to be → **be** для всех: that they **be**, that I **be**;\n- отрицание — **not + глагол**, без do: that he **not be** told;\n- пассив — **be + V3**: that the report **be sent**.\n\nВремя главного предложения на форму не влияет: We insist that he go и We insisted that he go — одинаково.",
      formula: [
        "that + subject + V (base form)",
        "that + subject + not + V",
        "that + subject + be + V3 (passive)",
      ],
      examples: [
        ["The manager insisted that every visitor sign in.", "Менеджер настоял, чтобы каждый посетитель отметился на входе."],
        ["They requested that the meeting be recorded.", "Они попросили, чтобы встречу записали."],
        ["We recommend that he not travel alone.", "Мы рекомендуем ему не путешествовать в одиночку."],
      ],
    },
    {
      heading: "После глаголов, прилагательных и существительных",
      text: "Subjunctive ставится в придаточном с that после слов, которые выражают **требование, совет, необходимость**:\n\n- **глаголы**: insist, demand, require, request, recommend, suggest, propose, ask, urge;\n- **прилагательные** (в конструкции It is … that): essential, vital, crucial, important, necessary, imperative;\n- **существительные**: the demand / requirement / recommendation / suggestion / insistence that…\n\nВажно: после suggest и recommend нельзя использовать конструкцию «объект + to + глагол» (suggest him to go — ошибка).",
      formula: [
        "verb (insist, demand, suggest…) + that + subject + V",
        "It is essential / vital / important + that + subject + V",
      ],
      examples: [
        ["It is vital that each participant arrive on time.", "Крайне важно, чтобы каждый участник пришёл вовремя."],
        ["The doctor suggested that she take a week off.", "Врач посоветовал ей взять неделю отпуска."],
        ["The rule requires that all luggage be checked.", "Правило требует, чтобы весь багаж проверялся."],
        ["Their main demand is that the park remain open.", "Их главное требование — чтобы парк оставался открытым."],
      ],
    },
    {
      heading: "Британский вариант: should и изъявительное наклонение",
      text: "В американском английском subjunctive — стандарт и в письменной, и в устной речи. В британском английском есть ещё два варианта:\n\n- **should + V**: The doctor suggested that she **should take** a week off. — нейтрально и очень частотно;\n- **изъявительное наклонение** (обычное время): The doctor suggested that she **took** a week off. — разговорно.\n\nВсе три варианта понятны везде, но в формальном тексте надёжнее subjunctive или should. Будь внимателен к отрицанию: that he **not** go (subjunctive) — но that he **should not** go и that he **doesn't** go.",
      examples: [
        ["The committee proposed that the fee be reduced.", "Комитет предложил снизить взнос. (subjunctive)"],
        ["The committee proposed that the fee should be reduced.", "Комитет предложил снизить взнос. (с should, британский вариант)"],
        ["I insist that you should stay for dinner.", "Я настаиваю, чтобы ты остался на ужин. (с should)"],
      ],
    },
    {
      heading: "Were-subjunctive: нереальность",
      text: "Вторая форма — **were** для всех лиц в нереальных ситуациях: после if, wish, as if, as though, suppose.\n\n- If I **were** you… — На твоём месте…\n- I wish she **were** here. — Жаль, что её здесь нет.\n- He acts as if he **were** in charge. — Он ведёт себя так, будто он здесь главный.\n\nВ разговорной речи часто говорят was, но в формальном тексте и в устойчивом If I were you — только were. Подробнее о нереальном прошлом — в статье Unreal past.",
      examples: [
        ["If the plan were simpler, more people would support it.", "Будь план проще, его бы поддержало больше людей."],
        ["She talks about Paris as though she were a local.", "Она говорит о Париже так, будто она местная."],
        ["I wish it were Friday already.", "Хоть бы уже была пятница."],
      ],
    },
    {
      heading: "Устойчивые выражения",
      text: "Остатки старого сослагательного наклонения живут в готовых фразах. Их не изменяют:\n\n- **Be that as it may** — как бы то ни было;\n- **Come what may** — что бы ни случилось;\n- **So be it** — да будет так, ну и пусть;\n- **Suffice it to say** — достаточно сказать;\n- **If need be** — если понадобится;\n- **Heaven forbid / God forbid** — не дай бог;\n- **Long live…** — да здравствует…;\n- **lest** + subjunctive (книжно) — чтобы не: lest we forget.",
      examples: [
        ["Be that as it may, we still have to finish by Monday.", "Как бы то ни было, закончить нам всё равно нужно к понедельнику."],
        ["Come what may, I'll be there for you.", "Что бы ни случилось, я буду рядом."],
        ["Suffice it to say, the trip didn't go as planned.", "Достаточно сказать, что поездка пошла не по плану."],
        ["We can work over the weekend if need be.", "Если понадобится, можем поработать в выходные."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "The teacher suggested him to read more.",
      right: "The teacher suggested that he read more.",
      note: "После suggest не бывает конструкции «объект + to + глагол». Нужно that + subjunctive (или should + V, или -ing: suggested reading more).",
    },
    {
      wrong: "It is essential that she attends every session.",
      right: "It is essential that she attend every session.",
      note: "В формальном тексте после essential, vital, important ставится начальная форма без -s. Вариант attends встречается в британской разговорной речи, но в официальном письме лучше attend.",
    },
    {
      wrong: "They demanded that he doesn't leave the building.",
      right: "They demanded that he not leave the building.",
      note: "Отрицание в subjunctive образуется без do: not + начальная форма.",
    },
    {
      wrong: "The board recommended that the plan is approved.",
      right: "The board recommended that the plan be approved.",
      note: "Пассив в subjunctive — be + V3 для всех лиц.",
    },
  ],
  quiz: [
    {
      prompt: "The contract requires that the rent ___ paid by the first of the month.",
      options: ["be", "is being", "will be", "being"],
      answer: 0,
      explanation: "После require that — subjunctive; в пассиве be + V3 для всех лиц.",
    },
    {
      prompt: "It is crucial that every employee ___ the safety course.",
      options: ["complete", "completed", "will complete", "to complete"],
      answer: 0,
      explanation: "После It is crucial that — начальная форма глагола без -s.",
    },
    {
      prompt: "The lawyer demanded that the reporters ___ film her client.",
      options: ["not", "doesn't", "won't", "didn't"],
      answer: 0,
      explanation: "Отрицание в subjunctive: not + начальная форма, без вспомогательного do.",
    },
    {
      prompt: "My friend suggested that I ___ a different route.",
      options: ["take", "to take", "taking", "will take"],
      answer: 0,
      explanation: "Suggest that + subject + начальная форма глагола.",
    },
    {
      prompt: "___ that as it may, the decision is final.",
      options: ["Be", "Being", "Is", "Was"],
      answer: 0,
      explanation: "Устойчивое выражение Be that as it may — как бы то ни было.",
    },
    {
      prompt: "If I ___ in your position, I would accept the offer.",
      options: ["were", "be", "am", "will be"],
      answer: 0,
      explanation: "Нереальное условие: were-subjunctive для всех лиц.",
    },
    {
      prompt: "We'll hire extra staff, if need ___.",
      options: ["be", "is", "was", "being"],
      answer: 0,
      explanation: "Устойчивое выражение if need be — если понадобится.",
    },
  ],
  related: ["unreal-past", "wishes", "conditionals", "register"],
};

export default article;
