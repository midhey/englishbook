import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "register",
  title: "Register: формальный и неформальный стиль в английском, ссылки на источники",
  description: "Регистр в английском (C1–C2): формальный и неформальный стиль, лексика и грамматика, письма, ссылки на источники (argue, claim), смена регистра для юмора. Тест.",
  level: "C1",
  intro: "Регистр — это степень формальности речи. Одну и ту же мысль можно выразить как Could you possibly send me the file? или как Send me the file, will you? — и обе фразы правильные, но для разных ситуаций. На уровне C1–C2 важно не просто знать слова, а выбирать их под собеседника: начальник, друг, научный журнал, клиент. Ошибка в регистре заметна сильнее, чем ошибка в грамматике.",
  sections: [
    {
      heading: "Три уровня: формальный, нейтральный, неформальный",
      text: "Удобно представлять регистр как шкалу:\n\n- **формальный** — официальные письма, академические тексты, документы: I would be grateful if you could…;\n- **нейтральный** — рабочая переписка, новости, общение с незнакомыми: Could you…?;\n- **неформальный** — друзья, семья, чаты: Can you…? / Any chance you could…?\n\nБольшая часть повседневного общения — нейтральный регистр. Формальный и неформальный — края шкалы, и переход между ними должен быть осознанным.",
      examples: [
        ["I would be grateful if you could confirm the date.", "Буду признателен, если вы подтвердите дату. (формально)"],
        ["Could you confirm the date, please?", "Не могли бы вы подтвердить дату? (нейтрально)"],
        ["Can you let me know if the date works?", "Напиши, подходит ли дата. (неформально)"],
      ],
    },
    {
      heading: "Лексика: латинские слова и фразовые глаголы",
      text: "В английском у многих понятий есть пара: слово латинского или французского происхождения (формальное) и фразовый глагол или короткое слово (разговорное):\n\n- obtain — get; request — ask for; commence — start;\n- assist — help; inquire — ask; purchase — buy;\n- postpone — put off; tolerate — put up with; investigate — look into;\n- sufficient — enough; numerous — a lot of.\n\nВ неформальной речи формальные слова звучат напыщенно (I shall purchase a sandwich), а в официальном письме фразовые глаголы и сленг — фамильярно.",
      examples: [
        ["The meeting has been postponed until further notice.", "Встреча отложена до дальнейшего уведомления."],
        ["They've put off the meeting again.", "Они опять перенесли встречу."],
        ["Please do not hesitate to contact us should you require assistance.", "Если вам потребуется помощь, пожалуйста, обращайтесь."],
        ["Give me a shout if you need a hand.", "Крикни, если нужна помощь."],
      ],
    },
    {
      heading: "Грамматика регистра",
      text: "Формальность создаёт не только лексика, но и грамматика.\n\n**Формальный стиль:**\n\n- без сокращений: do not, it is;\n- пассив и безличные конструкции: It has been decided that…;\n- полные предложения, сложные союзы: whereas, nevertheless;\n- инверсия в условных: Should you have any questions…\n\n**Неформальный стиль:**\n\n- сокращения: I'm, can't, gonna (только устно и в чатах);\n- пропуск начала фразы (эллипсис): Sounds good. Want some?;\n- разделительные вопросы и частицы: You coming?, right?;\n- предлог в конце вопроса: Who did you go with? (в формальном — With whom…).",
      examples: [
        ["Should you have any questions, please contact our office.", "Если у вас возникнут вопросы, обращайтесь в наш офис."],
        ["Any questions? Just drop me a line.", "Есть вопросы? Просто черкни мне."],
        ["To whom should the application be addressed?", "На чьё имя следует подавать заявление?"],
        ["Who do I send this to?", "Кому это отправить?"],
      ],
    },
    {
      heading: "Ссылки на источники и позиция автора",
      text: "В академическом и профессиональном тексте важно, каким глаголом ты передаёшь чужую мысль. Глагол показывает твоё отношение к источнику:\n\n- **нейтрально**: states, notes, reports, describes, according to;\n- **с согласием**: points out, demonstrates, shows, rightly argues;\n- **с сомнением**: claims, alleges, contends, asserts — «утверждает (но я не уверен)»;\n- **уступка**: acknowledges, admits, concedes.\n\nТакие глаголы обычно в Present Simple даже о старых работах: Smith (2018) argues that… А свою позицию автор выражает осторожно: This suggests…, It seems reasonable to conclude…",
      formula: [
        "Author (year) + reporting verb + that + clause",
        "According to Author (year), …",
      ],
      examples: [
        ["Lee (2020) points out that small samples can mislead.", "Ли (2020) справедливо отмечает, что маленькие выборки могут вводить в заблуждение."],
        ["The company claims that the product is fully recyclable.", "Компания утверждает, что продукт полностью перерабатывается."],
        ["The author acknowledges that the data are incomplete.", "Автор признаёт, что данные неполные."],
        ["According to the survey, most users prefer the old design.", "Согласно опросу, большинство пользователей предпочитают старый дизайн."],
      ],
    },
    {
      heading: "Смена регистра для юмора и иронии",
      text: "Носители часто намеренно смешивают регистры ради шутки: говорят о мелочи торжественным, официальным языком или о серьёзном — нарочито просто. Контраст и создаёт комический эффект.\n\n- офисный язык о бытовом: We regret to inform you that the last cookie has been eaten.;\n- пафос о пустяке: It is with great sorrow that I announce the death of my houseplant.;\n- игра слов (pun) на двух значениях слова часто тоже строится на смене регистра.\n\nЧтобы понимать такие шутки, нужно хорошо чувствовать норму: смешно только тогда, когда ясно, что регистр «не тот» нарочно.",
      examples: [
        ["We regret to inform you that the last cookie has been eaten.", "С сожалением сообщаем, что последнее печенье съедено."],
        ["The committee has reviewed your request for pizza and approved it unanimously.", "Комитет рассмотрел вашу заявку на пиццу и единогласно её одобрил."],
        ["It is with great sorrow that I announce the death of my cactus.", "С глубокой скорбью сообщаю о кончине моего кактуса."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "Hi, Dear Mr. Brown!",
      right: "Dear Mr. Brown,",
      note: "Не смешивай приветствия разных регистров. В формальном письме — Dear + фамилия и запятая, без восклицательного знака.",
    },
    {
      wrong: "I wanna apply for the position of marketing manager.",
      right: "I would like to apply for the position of marketing manager.",
      note: "Wanna, gonna — только устная речь и чаты. В сопроводительном письме нужен формальный регистр.",
    },
    {
      wrong: "According to me, the plan is too expensive.",
      right: "In my view, the plan is too expensive.",
      note: "According to используется только для чужого мнения или источника. Своё мнение — in my view, in my opinion.",
    },
    {
      wrong: "As Smith claims, regular exercise improves sleep, and I fully agree.",
      right: "As Smith points out, regular exercise improves sleep, and I fully agree.",
      note: "Claim выражает сомнение автора в источнике. Если ты согласен, используй points out, shows или demonstrates.",
    },
    {
      wrong: "Dear colleagues, we can't attend coz the train's late.",
      right: "Dear colleagues, unfortunately we are unable to attend because the train is delayed.",
      note: "Сокращения и сленг (coz) не подходят к формальному обращению. Выдерживай один регистр во всём сообщении.",
    },
  ],
  quiz: [
    {
      prompt: "Formal email: \"I am writing to ___ about the price of the course.\"",
      options: ["inquire", "check out", "ask around", "find out stuff"],
      answer: 0,
      explanation: "В формальном письме нужен нейтрально-книжный глагол inquire. Фразовые глаголы и stuff — разговорные.",
    },
    {
      prompt: "Text to a friend: \"The party's been ___ till Saturday.\"",
      options: ["put off", "deferred", "adjourned", "postponed pending further notice"],
      answer: 0,
      explanation: "В сообщении другу естественно звучит фразовый глагол put off. Остальные варианты — официальный язык.",
    },
    {
      prompt: "___ you require further information, please contact our office.",
      options: ["Should", "Would", "Do", "Had"],
      answer: 0,
      explanation: "Формальная инверсия в условном предложении: Should you require… = If you require…",
    },
    {
      prompt: "The manufacturer ___ that the device is safe, but independent tests show otherwise.",
      options: ["claims", "demonstrates", "shows", "proves"],
      answer: 0,
      explanation: "Вторая часть опровергает утверждение, значит автор сомневается: claims. Demonstrates, shows, proves означают согласие.",
    },
    {
      prompt: "Which sentence is most suitable for an academic essay?",
      options: ["It could be argued that the policy has failed.", "The policy totally flopped, right?", "Let's be real, the policy didn't work.", "I reckon the policy was a flop."],
      answer: 0,
      explanation: "Безличная конструкция с хеджированием — академический регистр. Остальные варианты разговорные.",
    },
    {
      prompt: "Your view, not a source's: \"___, the second option is cheaper.\"",
      options: ["In my view", "According to me", "As I claim", "According to my opinion"],
      answer: 0,
      explanation: "Своё мнение вводят словами In my view. According to — только для чужих мнений и источников.",
    },
    {
      prompt: "Why is \"We regret to inform you that the coffee machine has died\" funny?",
      options: ["Formal register is used for a trivial everyday event", "It has a grammar mistake", "It uses only slang", "It is a direct translation from Russian"],
      answer: 0,
      explanation: "Комический эффект создаёт смена регистра: официальная формула сообщает о бытовой мелочи.",
    },
  ],
  related: ["discourse-markers", "hedging", "nominalisation", "idioms"],
};

export default article;
