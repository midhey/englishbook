import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "unreal-past",
  title: "Unreal past: as if, it's time, would rather, suppose — прошедшее время для нереального",
  description: "Нереальное прошлое (unreal past) в английском для C2: as if и as though, it's high time, would rather, suppose и what if. Когда Past Simple не про прошлое. Тест.",
  level: "C2",
  intro: "В английском прошедшее время часто говорит не о прошлом, а о нереальности: If I had more time…, It's time we left, I'd rather you didn't. Форма прошедшая, а смысл — настоящий или будущий, но воображаемый, желаемый или противоречащий фактам. Это называют unreal past. Ты уже встречал его в условных предложениях и после wish; здесь — остальные конструкции, где он обязателен.",
  sections: [
    {
      heading: "Главная идея: «шаг назад» = дистанция от реальности",
      text: "Правило одно для всех конструкций:\n\n- о нереальном **настоящем или будущем** — **Past Simple** (to be — обычно were);\n- о нереальном **прошлом** — **Past Perfect** (had + V3).\n\nПрошедшая форма здесь как бы отодвигает ситуацию от реальности. По-русски это обычно «бы» или «будто».\n\nТакой сдвиг работает после if, wish / if only, as if / as though, it's time, would rather, suppose / imagine / what if.",
      formula: [
        "нереальное сейчас: … + Past Simple",
        "нереальное прошлое: … + Past Perfect",
      ],
      examples: [
        ["If only I knew her number.", "Если бы я только знал её номер. (не знаю)"],
        ["If only I had written it down.", "Если бы я только его записал. (не записал)"],
        ["Imagine you lived on a boat.", "Представь, что ты живёшь на лодке."],
      ],
    },
    {
      heading: "as if и as though",
      text: "As if и as though значат одно и то же — «как будто». Выбор времени зависит от того, насколько ситуация реальна:\n\n- **реальная или вероятная** — обычное время: She looks as if she **is** tired. (она, похоже, действительно устала);\n- **нереальная, противоречит фактам** — unreal past: He talks as if he **knew** everything. (он знает не всё);\n- **нереальное прошлое** — Past Perfect: You look as if you **had seen** a ghost.\n\nДля to be в нереальном значении в формальной речи используют were для всех лиц, в разговорной допустимо was.",
      formula: [
        "as if / as though + Present (реально)",
        "as if / as though + Past Simple (нереально сейчас)",
        "as if / as though + Past Perfect (нереально в прошлом)",
      ],
      examples: [
        ["It looks as if it's going to snow.", "Похоже, пойдёт снег. (вероятно)"],
        ["She treats me as if I were a child.", "Она обращается со мной, будто я ребёнок. (я не ребёнок)"],
        ["He spoke as though he had lived in Rome for years.", "Он говорил так, будто прожил в Риме много лет. (не жил)"],
        ["Don't look at me as if I were crazy.", "Не смотри на меня, как на сумасшедшего."],
      ],
    },
    {
      heading: "It's time / It's high time",
      text: "**It's time + subject + Past Simple** — «пора бы уже»: действие уже должно было начаться, есть оттенок упрёка или нетерпения. **High** или **about** усиливают его.\n\nСравни:\n\n- It's time **to go**. — Пора идти. (нейтрально, инфинитив);\n- It's time **we went**. — Нам давно пора идти. (уже запаздываем);\n- It's high time you **found** a job. — Тебе давно пора найти работу.\n\nPast Perfect после it's time не используют.",
      formula: [
        "It's (high / about) time + subject + Past Simple",
        "It's time + to + V",
      ],
      examples: [
        ["It's about time the city fixed this road.", "Городу давно пора починить эту дорогу."],
        ["It's high time we had a serious talk.", "Нам давно пора серьёзно поговорить."],
        ["It's late — it's time to go home.", "Уже поздно, пора домой."],
      ],
    },
    {
      heading: "would rather / would sooner",
      text: "**Would rather** («предпочёл бы») ведёт себя по-разному в зависимости от подлежащего:\n\n- **то же лицо** — инфинитив без to: I'd rather **stay** in. — Я бы лучше остался дома;\n- **другое лицо** — Past Simple для настоящего и будущего: I'd rather you **stayed** in. — Я бы предпочёл, чтобы ты остался дома;\n- **другое лицо, о прошлом** — Past Perfect: I'd rather you **hadn't told** her. — Лучше бы ты ей не говорил.\n\n**Would sooner** значит то же, но звучит разговорнее.",
      formula: [
        "I'd rather + V (сам)",
        "I'd rather + someone + Past Simple (другой, сейчас / в будущем)",
        "I'd rather + someone + Past Perfect (другой, в прошлом)",
      ],
      examples: [
        ["I'd rather walk than wait for the bus.", "Я лучше пройдусь, чем буду ждать автобус."],
        ["I'd rather you didn't mention this to anyone.", "Я бы предпочёл, чтобы ты никому об этом не говорил."],
        ["She'd rather we had asked her first.", "Она предпочла бы, чтобы мы сначала спросили её."],
      ],
    },
    {
      heading: "suppose, supposing, imagine, what if",
      text: "Эти слова вводят воображаемую ситуацию — «предположим», «а что, если». Время показывает, насколько ситуация вероятна:\n\n- **Present** — реальная возможность: Suppose it **rains** — what's our plan B?;\n- **Past Simple** — маловероятно или чистая фантазия: Suppose you **won** the lottery — what would you do?;\n- **Past Perfect** — нереальное прошлое: What if we **had missed** the plane?\n\nВ главной части после unreal past обычно стоит would.",
      examples: [
        ["Suppose the bank refuses — what do we do then?", "Допустим, банк откажет, что тогда будем делать?"],
        ["Supposing you could live anywhere, where would you go?", "Предположим, ты мог бы жить где угодно, — куда бы ты поехал?"],
        ["What if nobody had found the wallet?", "А что, если бы кошелёк никто не нашёл?"],
        ["Imagine we had stayed at home that day.", "Представь, если бы мы в тот день остались дома."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "It's high time we go to bed.",
      right: "It's high time we went to bed.",
      note: "После it's (high) time + подлежащее нужен Past Simple, хотя речь о настоящем.",
    },
    {
      wrong: "I'd rather you don't smoke in the car.",
      right: "I'd rather you didn't smoke in the car.",
      note: "Would rather + другое лицо → Past Simple.",
    },
    {
      wrong: "He behaves as if he is the owner, but he only works here.",
      right: "He behaves as if he were the owner, but he only works here.",
      note: "Ситуация противоречит фактам, поэтому нужно unreal past: were (в разговорной речи — was).",
    },
    {
      wrong: "Suppose you would lose your job — what would you do?",
      right: "Suppose you lost your job — what would you do?",
      note: "Would не ставится в части с suppose (как и в части с if). Для маловероятного — Past Simple.",
    },
    {
      wrong: "I'd rather to stay at home tonight.",
      right: "I'd rather stay at home tonight.",
      note: "После would rather инфинитив без to.",
    },
  ],
  quiz: [
    {
      prompt: "It's high time you ___ a decision.",
      options: ["made", "make", "will make", "had made"],
      answer: 0,
      explanation: "It's high time + подлежащее + Past Simple; Past Perfect здесь не используется.",
    },
    {
      prompt: "I'd rather you ___ my laptop without asking.",
      options: ["didn't use", "don't use", "won't use", "not to use"],
      answer: 0,
      explanation: "Would rather + другое лицо + Past Simple: I'd rather you didn't…",
    },
    {
      prompt: "She stared at me as if I ___ mad.",
      options: ["were", "am", "will be", "be"],
      answer: 0,
      explanation: "Нереальное сравнение: as if + were. Am и will be не согласуются со временем, be — не та форма.",
    },
    {
      prompt: "He described the city as though he ___ there himself, but he never had.",
      options: ["had been", "has been", "is", "will be"],
      answer: 0,
      explanation: "Нереальное прошлое после as though — Past Perfect.",
    },
    {
      prompt: "I'd rather ___ by train than fly.",
      options: ["travel", "to travel", "traveled", "traveling"],
      answer: 0,
      explanation: "То же лицо после would rather — инфинитив без to.",
    },
    {
      prompt: "Supposing you ___ invisible for a day, what would you do?",
      options: ["were", "are", "will be", "would be"],
      answer: 0,
      explanation: "Чистая фантазия: supposing + Past Simple (were); would в этой части не ставится.",
    },
    {
      prompt: "I'd rather you ___ him about the party — now he's upset.",
      options: ["hadn't told", "didn't tell", "don't tell", "won't tell"],
      answer: 0,
      explanation: "Сожаление о прошлом: would rather + другое лицо + Past Perfect.",
    },
  ],
  related: ["subjunctive", "wishes", "conditionals", "mixed-conditionals"],
};

export default article;
