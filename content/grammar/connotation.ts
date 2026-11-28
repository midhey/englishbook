import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "connotation",
  title: "Connotation: оттенки значения, близкие синонимы, преуменьшение и ирония",
  description: "Коннотация в английском (C2): slim, thin или skinny, famous или notorious, эвфемизмы, преуменьшение not bad и ирония. Как выбрать синоним с нужным оттенком. Тест.",
  level: "C2",
  intro: "У слова есть прямое значение (денотация) и эмоциональный оттенок (коннотация). Slim, thin и skinny означают «худой», но первое звучит как комплимент, второе нейтрально, а третье — скорее с упрёком. На уровне C2 важно чувствовать эти оттенки: правильное по словарю слово с «не тем» оттенком может обидеть собеседника или исказить мысль. Сюда же относятся эвфемизмы, преуменьшение и ирония, где смысл расходится с буквальным.",
  sections: [
    {
      heading: "Позитивный, нейтральный, негативный",
      text: "Многие понятия в английском описываются тремя словами с разной окраской. Выбор слова сразу показывает твоё отношение. В каждой строке слева направо — позитивно, нейтрально, негативно:\n\n- slim — thin — skinny (худой);\n- thrifty — economical — stingy (экономный → скупой);\n- confident — self-assured — arrogant (уверенный → высокомерный);\n- curious — inquisitive — nosy (любознательный → любопытный не в меру);\n- determined — persistent — stubborn (целеустремлённый → упрямый);\n- youthful — young — childish (моложавый → ребячливый).\n\nКогда хочешь похвалить, бери левую колонку; когда критикуешь — правую.",
      examples: [
        ["She's always been slim and very active.", "Она всегда была стройной и очень активной."],
        ["My grandfather is thrifty: he never wastes a thing.", "Мой дедушка бережливый: у него ничего не пропадает."],
        ["Don't be so stingy — it's only a coffee!", "Не жадничай, это же просто кофе!"],
        ["Our neighbor is a bit nosy about who visits us.", "Наша соседка слишком уж интересуется, кто к нам приходит."],
      ],
    },
    {
      heading: "Близкие синонимы: значение и сочетаемость",
      text: "Синонимы различаются не только оценкой, но и сферой употребления:\n\n- **famous** — знаменитый (нейтрально или хорошо), **notorious** — печально известный;\n- **smell** — запах (нейтрально), **scent / fragrance** — приятный аромат, **stench / stink** — вонь;\n- **cheap** — дешёвый, часто с намёком на низкое качество; **inexpensive / affordable** — недорогой, доступный (без упрёка);\n- **old** — нейтрально, **elderly** — вежливо о людях, **ancient** — древний (о людях — шутливо или грубо);\n- **cause** — вызывать (часто что-то плохое): cause problems; **bring about** — приводить к переменам, обычно нейтрально.\n\nПри выборе синонима смотри, с какими словами он обычно встречается: это лучший индикатор его оттенка.",
      examples: [
        ["The town is famous for its spring flower festival.", "Город славится весенним фестивалем цветов."],
        ["That road is notorious for accidents.", "Эта дорога печально известна авариями."],
        ["We found an affordable hotel near the station.", "Мы нашли недорогой отель возле вокзала."],
        ["The scent of pine filled the cabin.", "Домик наполнился ароматом сосны."],
      ],
    },
    {
      heading: "Эвфемизмы: как сказать мягче",
      text: "Эвфемизм — смягчённое слово вместо резкого или неудобного. В английском их много, особенно в официальной и деловой речи:\n\n- **pass away** — умереть;\n- **let someone go** — уволить;\n- **between jobs** — безработный;\n- **economical with the truth** — говорящий неправду (с иронией);\n- **senior citizens** — пожилые люди;\n- **downsizing** — сокращение штата.\n\nЭвфемизмы важно распознавать: в новостях и корпоративных письмах они часто скрывают неприятный смысл.",
      examples: [
        ["Her grandmother passed away last winter.", "Её бабушка умерла прошлой зимой."],
        ["The company had to let forty people go.", "Компании пришлось уволить сорок человек."],
        ["He's between jobs at the moment.", "Сейчас он в поиске работы."],
      ],
    },
    {
      heading: "Преуменьшение и ирония",
      text: "**Преуменьшение (understatement)** — сказать о чём-то слабее, чем есть на самом деле. Это очень характерно для британского английского:\n\n- **not bad** = хорошо, даже отлично;\n- **not exactly cheap** = очень дорого;\n- **a bit of a problem** = серьёзная проблема;\n- **I'm not entirely convinced** = я не согласен.\n\nСюда же относится литота — утверждение через отрицание противоположного: not unlike (весьма похож), not uncommon (довольно часто).\n\n**Ирония** — сказать противоположное тому, что думаешь, обычно с особой интонацией: Lovely weather! — под проливным дождём. Oh, great, another meeting. Понять иронию помогает контекст: если слова слишком позитивны для ситуации, скорее всего, это сарказм.",
      examples: [
        ["The hotel wasn't exactly cheap.", "Отель был, мягко говоря, недешёвым."],
        ["We've got a bit of a problem: the client has canceled the contract.", "У нас небольшая проблемка: клиент расторг контракт."],
        ["It's not uncommon for trains to be late here.", "Здесь поезда нередко опаздывают."],
        ["Oh, brilliant — my phone died right before the call.", "Ну просто прекрасно: телефон сел прямо перед звонком."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "Our city is notorious for its beautiful parks.",
      right: "Our city is famous for its beautiful parks.",
      note: "Notorious — «печально известный», только о плохом. О хорошем — famous или well known.",
    },
    {
      wrong: "You look great — so skinny!",
      right: "You look great — so slim!",
      note: "Skinny часто звучит как «тощий». Для комплимента используй slim.",
    },
    {
      wrong: "I admire his stubbornness: he never gives up on his goals.",
      right: "I admire his determination: he never gives up on his goals.",
      note: "Stubbornness — упрямство, с оттенком критики. Если восхищаешься, нужно determination или persistence.",
    },
    {
      wrong: "Thank you for recommending such a cheap restaurant — the food was excellent!",
      right: "Thank you for recommending such an affordable restaurant — the food was excellent!",
      note: "Cheap может намекать на низкое качество. Хваля, говори affordable или inexpensive.",
    },
  ],
  quiz: [
    {
      prompt: "I really admire her ___: she trained every morning for two years.",
      options: ["determination", "stubbornness", "obstinacy", "pigheadedness"],
      answer: 0,
      explanation: "Admire требует позитивного слова: determination. Остальные — упрямство с негативным оттенком.",
    },
    {
      prompt: "The bridge is ___ for traffic jams: everyone avoids it at rush hour.",
      options: ["notorious", "famous", "celebrated", "renowned"],
      answer: 0,
      explanation: "Речь о плохой репутации, поэтому notorious. Остальные слова — о заслуженной славе.",
    },
    {
      prompt: "Stop being so ___ — my salary is none of your business!",
      options: ["nosy", "attentive", "thoughtful", "considerate"],
      answer: 0,
      explanation: "Говорящий раздражён, нужно негативное слово: nosy — суёт нос не в своё дело.",
    },
    {
      prompt: "\"The exam wasn't exactly easy\" means the exam was ___.",
      options: ["quite hard", "very easy", "canceled", "not important"],
      answer: 0,
      explanation: "Not exactly + положительное прилагательное — преуменьшение: на самом деле экзамен был трудным.",
    },
    {
      prompt: "An approving word for a person who spends money carefully: ___.",
      options: ["thrifty", "stingy", "mean", "tight-fisted"],
      answer: 0,
      explanation: "Thrifty — бережливый, с одобрением. Stingy, mean и tight-fisted — скупой, с осуждением.",
    },
    {
      prompt: "In a company announcement: \"Unfortunately, we have had to ___ twenty employees.\"",
      options: ["let go", "kick out", "throw out", "get rid of"],
      answer: 0,
      explanation: "Let go — вежливый эвфемизм для увольнения. Остальные варианты грубые.",
    },
    {
      prompt: "It's pouring with rain and Tom says, \"Perfect day for a picnic!\" He is being ___.",
      options: ["ironic", "polite", "literal", "formal"],
      answer: 0,
      explanation: "Слова противоположны ситуации — это ирония.",
    },
  ],
  related: ["collocations", "idioms", "hedging", "register"],
};

export default article;
