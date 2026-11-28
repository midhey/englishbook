import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "inversion",
  title: "Инверсия в английском: Never have I, Not only, Hardly when — правила",
  description: "Инверсия в английском для уровня C1: порядок слов после never, rarely, not only, hardly, no sooner, only after, условные предложения без if. Примеры и тест.",
  level: "C1",
  intro: "Инверсия — это обратный порядок слов: вспомогательный глагол выходит вперёд, перед подлежащим, как в вопросе. Но предложение остаётся утверждением. Такая конструкция звучит торжественно, книжно и эмоционально и часто встречается в письменной речи, докладах и экзаменах (Cambridge C1, IELTS). Обычный порядок: I have never seen this. С инверсией: Never have I seen this.",
  sections: [
    {
      heading: "Как работает инверсия",
      text: "Инверсию вызывает **отрицательное или ограничивающее наречие**, вынесенное в начало предложения для усиления. Дальше действуем как при образовании вопроса:\n\n- если в предложении есть вспомогательный или модальный глагол, он переходит перед подлежащим;\n- если глагол простой (Present Simple, Past Simple), добавляем **do / does / did**, а смысловой глагол возвращается в начальную форму;\n- глагол to be просто меняется местами с подлежащим.",
      formula: [
        "Наречие + вспомогательный глагол + подлежащее + V",
        "Never have I seen such a view.",
        "Rarely does she complain.",
        "Seldom did we eat out.",
      ],
      examples: [
        ["Never have I felt so nervous before an interview.", "Никогда я так не нервничал перед собеседованием."],
        ["Rarely does he speak in meetings.", "Он редко выступает на встречах."],
        ["Little did they know that the shop had closed.", "Они и не подозревали, что магазин закрыт."],
        ["Seldom is the sea so calm here.", "Редко здесь бывает такое спокойное море."],
      ],
    },
    {
      heading: "Not only, no sooner, hardly: конструкции со сравнением",
      text: "**Not only … but also** — «не только… но и». После not only идёт инверсия, а во второй части порядок обычный: Not only did she win, but she also broke the record.\n\n**No sooner … than** и **Hardly / Scarcely … when** — «едва… как». Первое действие в Past Perfect (с инверсией), второе — в Past Simple.\n\nКонструкции **not until**, **only after**, **only when**, **only then**: инверсия в главной части: Not until midnight did the noise stop.",
      formula: [
        "Not only + did / has / is + подлежащее ..., but ...",
        "No sooner + had + подлежащее + V3 ... than + Past Simple",
        "Hardly + had + подлежащее + V3 ... when + Past Simple",
        "Not until + ... + вспомогательный + подлежащее + V",
      ],
      examples: [
        ["Not only did he forget my birthday, but he also lost the gift.", "Он не только забыл о моём дне рождения, но и потерял подарок."],
        ["No sooner had we sat down than the lights went out.", "Едва мы сели, как погас свет."],
        ["Hardly had she opened the door when the dog ran out.", "Не успела она открыть дверь, как выбежала собака."],
        ["Not until I got home did I realise I had lost my wallet.", "Только дома я понял, что потерял кошелёк."],
      ],
    },
    {
      heading: "Only и so/such: другие случаи инверсии",
      text: "**Only + наречие или обстоятельство** в начале: only then, only after, only when, only by + V-ing, only in this way.\n\nНапример: Only after the storm had passed did we leave the shelter.\n\n**So + прилагательное / such + существительное** в начале, когда мы подчёркиваем степень: So loud was the music that nobody could talk. Such was his anger that he left.\n\nЗапомни: **Only** (в этом значении) вызывает инверсию в главной части, а не в придаточной с only after / only when.",
      examples: [
        ["Only after the lesson did I understand the rule.", "Только после урока я понял это правило."],
        ["Only by working together can we solve this.", "Лишь работая вместе, мы можем это решить."],
        ["So tired was she that she fell asleep at the table.", "Она была так утомлена, что уснула за столом."],
        ["Such was the noise that nobody heard the alarm.", "Шум был таким, что никто не услышал сигнал."],
      ],
    },
    {
      heading: "Инверсия в условных предложениях и после уступительных слов",
      text: "В формальной речи вместо if можно использовать инверсию:\n\n- **Should** + подлежащее + V (First Conditional): Should you need help, call me.\n- **Were** + подлежащее + to V (Second): Were I you, I would accept.\n- **Had** + подлежащее + V3 (Third): Had I known, I would have come.\n\nТакже инверсия возможна после **no / not**-слов: At no time did he lie; Under no circumstances should you open this door; On no account must you tell her.\n\nНе используй инверсию в каждом предложении: это стилистический приём, и в разговорной речи она звучит неестественно.",
      examples: [
        ["Should you have any questions, please contact us.", "Если у вас возникнут вопросы, свяжитесь с нами."],
        ["Had I known about the delay, I would have taken a taxi.", "Если бы я знал о задержке, взял бы такси."],
        ["Under no circumstances should you share your password.", "Ни при каких обстоятельствах не сообщай свой пароль."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "Never I have seen such a mess.",
      right: "Never have I seen such a mess.",
      note: "После отрицательного наречия в начале вспомогательный глагол стоит перед подлежащим.",
    },
    {
      wrong: "Rarely she goes out.",
      right: "Rarely does she go out.",
      note: "Для простых времён добавляем do/does/did, а смысловой глагол возвращается в начальную форму.",
    },
    {
      wrong: "No sooner had he arrived when it started to rain.",
      right: "No sooner had he arrived than it started to rain.",
      note: "С no sooner употребляется than, а с hardly и scarcely — when.",
    },
    {
      wrong: "Not only he was late, but he was also rude.",
      right: "Not only was he late, but he was also rude.",
      note: "После not only в начале предложения идёт инверсия, а в части but порядок обычный.",
    },
    {
      wrong: "Hardly had I finished when he did arrive.",
      right: "Hardly had I finished when he arrived.",
      note: "Вторая часть — обычное утверждение в Past Simple, без инверсии и без do.",
    },
  ],
  quiz: [
    {
      prompt: "Never ___ such a beautiful sunset.",
      options: ["I have seen", "have I seen", "I saw", "did I seen"],
      answer: 1,
      explanation: "Never в начале: вспомогательный have выходит перед подлежащим.",
    },
    {
      prompt: "Rarely ___ late for work.",
      options: ["she is", "does she be", "is she", "she does"],
      answer: 2,
      explanation: "С глаголом to be просто меняем порядок: is she.",
    },
    {
      prompt: "No sooner had they left ___ the storm began.",
      options: ["when", "than", "that", "then"],
      answer: 1,
      explanation: "No sooner используется с than, а hardly и scarcely — с when.",
    },
    {
      prompt: "Only after the film ended ___ the lights.",
      options: ["they turned on", "turned they on", "did they turn on", "they did turn on"],
      answer: 2,
      explanation: "Only after в начале вызывает инверсию в главной части: did they turn on.",
    },
    {
      prompt: "___ you need help, call me. (формальное условие)",
      options: ["If", "Should", "Would", "Were"],
      answer: 1,
      explanation: "Should + подлежащее заменяет If you should need — это инверсия в First Conditional.",
    },
    {
      prompt: "Under no circumstances ___ the door.",
      options: ["you should open", "open should you", "should you open", "you open should"],
      answer: 2,
      explanation: "Конструкции с no (under no circumstances, at no time) вызывают инверсию: should you open.",
    },
  ],
  related: ["conditionals", "mixed-conditionals", "cleft-sentences"],
};

export default article;
