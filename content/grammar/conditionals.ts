import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "conditionals",
  title: "Условные предложения в английском: Zero, First, Second, Third Conditional",
  description: "Все типы условных предложений в английском: zero, first, second и third conditional. Формулы, примеры, отличия, частые ошибки и тест.",
  level: "B1",
  intro: "Условные предложения (conditionals) говорят о том, что произойдёт, если выполнится условие: «Если пойдёт дождь, мы останемся дома». В английском их четыре основных типа, и каждый зависит от того, насколько условие реально. Главная идея: в части с if нельзя ставить will, а времена сдвигаются на шаг назад по мере того, как условие становится менее реальным.",
  sections: [
    {
      heading: "Zero Conditional: законы природы и привычки",
      text: "Zero Conditional описывает то, что **всегда** верно: научные факты, правила, повторяющиеся ситуации. Слово if здесь можно заменить на when («всякий раз, когда»).\n\nОбе части предложения стоят в Present Simple.",
      formula: ["If + Present Simple, Present Simple"],
      examples: [
        ["If you heat ice, it melts.", "Если нагреть лёд, он тает."],
        ["If I drink coffee late, I can't sleep.", "Если я пью кофе поздно, я не могу уснуть."],
        ["Plants die if they don't get water.", "Растения погибают, если не получают воду."],
      ],
    },
    {
      heading: "First Conditional: реальное условие в будущем",
      text: "First Conditional — реальная или вполне возможная ситуация в будущем и её результат. Мы считаем, что условие может выполниться.\n\nВ части с if используем **Present Simple** (не will!), в главной части — **will + глагол**. Вместо will можно использовать can, may, might, should или повелительное наклонение.\n\nВместо if часто стоит unless («если не»): Unless you hurry, you'll miss the train.",
      formula: ["If + Present Simple, will + V"],
      examples: [
        ["If it rains tomorrow, we will stay at home.", "Если завтра пойдёт дождь, мы останемся дома."],
        ["She will be upset if you forget her birthday.", "Она расстроится, если ты забудешь про её день рождения."],
        ["If you see Max, tell him to call me.", "Если увидишь Макса, скажи ему, чтобы позвонил мне."],
        ["Unless we leave now, we'll be late.", "Если мы не выйдем сейчас, мы опоздаем."],
      ],
    },
    {
      heading: "Second Conditional: нереальное или маловероятное настоящее",
      text: "Second Conditional говорит о ситуации, которая **нереальна или маловероятна** сейчас или в будущем, а также о воображаемом. Часто переводится с «бы».\n\nВ части с if — **Past Simple**, в главной — **would + глагол**. Прошедшая форма здесь не про прошлое, а про нереальность.\n\nС глаголом to be после I/he/she/it в разговорной речи допускается was, но в формальной и в совете «If I were you» используют **were**.",
      formula: ["If + Past Simple, would + V"],
      examples: [
        ["If I won the lottery, I would buy a house by the sea.", "Если бы я выиграл в лотерею, я бы купил дом у моря."],
        ["If she spoke Spanish, she would work in Madrid.", "Если бы она говорила по-испански, она работала бы в Мадриде."],
        ["If I were you, I would talk to him.", "На твоём месте я бы поговорил с ним."],
        ["What would you do if you saw a bear?", "Что бы ты сделал, если бы увидел медведя?"],
      ],
    },
    {
      heading: "Third Conditional: нереальное прошлое",
      text: "Third Conditional — сожаление о прошлом или размышление о том, что **могло бы быть**, но не случилось. Изменить ничего уже нельзя.\n\nВ части с if — **Past Perfect** (had + V3), в главной — **would have + V3**.\n\nВместо would have можно использовать could have или might have.",
      formula: ["If + had + V3, would have + V3"],
      examples: [
        ["If I had studied harder, I would have passed the exam.", "Если бы я учился усерднее, я бы сдал экзамен."],
        ["She wouldn't have missed the flight if she had left earlier.", "Она не опоздала бы на рейс, если бы выехала раньше."],
        ["If we had taken a taxi, we could have arrived on time.", "Если бы мы взяли такси, мы смогли бы приехать вовремя."],
      ],
    },
    {
      heading: "Как не запутаться: сравнение типов",
      text: "Сравни, как меняется смысл при одной и той же ситуации:\n\n- Zero: If I miss the bus, I walk. (обычно так и делаю)\n- First: If I miss the bus, I will walk. (возможно, завтра)\n- Second: If I missed the bus, I would walk. (маловероятно, воображаю)\n- Third: If I had missed the bus, I would have walked. (уже в прошлом, но этого не было)\n\nПорядок частей можно менять. Если часть с if стоит первой, ставим запятую: If it rains, we'll stay. Если второй, запятая не нужна: We'll stay if it rains.\n\nСмешанные условные предложения (когда условие в прошлом, а результат в настоящем) — отдельная тема, она есть в статье Mixed Conditionals.",
      examples: [
        ["If it snows, the school closes.", "Если идёт снег, школа закрывается. (Zero)"],
        ["If it snows tonight, we'll build a snowman.", "Если ночью пойдёт снег, мы слепим снеговика. (First)"],
        ["If it snowed in July, I would be shocked.", "Если бы снег пошёл в июле, я был бы в шоке. (Second)"],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "If it will rain tomorrow, we will stay at home.",
      right: "If it rains tomorrow, we will stay at home.",
      note: "После if в условных предложениях о будущем will не ставится: используем Present Simple.",
    },
    {
      wrong: "If I would have time, I would help you.",
      right: "If I had time, I would help you.",
      note: "Would стоит только в главной части, а в части с if — Past Simple.",
    },
    {
      wrong: "If I would know the answer, I would tell you.",
      right: "If I knew the answer, I would tell you.",
      note: "Русское «бы» есть в обеих частях, но в английском would используется только в главной.",
    },
    {
      wrong: "If I had known, I would told you.",
      right: "If I had known, I would have told you.",
      note: "В Third Conditional главная часть: would have + V3.",
    },
    {
      wrong: "If I was you, I would apologise.",
      right: "If I were you, I would apologise.",
      note: "В советах и формальной речи принято If I were you.",
    },
  ],
  quiz: [
    {
      prompt: "If you ___ water to 100 degrees, it boils.",
      options: ["will heat", "heat", "heated", "would heat"],
      answer: 1,
      explanation: "Это научный факт, Zero Conditional: оба глагола в Present Simple.",
    },
    {
      prompt: "If Mia ___ the job, she will move to Prague.",
      options: ["gets", "will get", "got", "would get"],
      answer: 0,
      explanation: "Реальное условие в будущем (First Conditional): в части с if нужен Present Simple.",
    },
    {
      prompt: "If I ___ a bird, I would fly to you every day.",
      options: ["am", "will be", "were", "would be"],
      answer: 2,
      explanation: "Нереальная ситуация (Second Conditional): Past Simple, для to be допустимо и желательно were.",
    },
    {
      prompt: "If we had left earlier, we ___ the train.",
      options: ["would catch", "will catch", "would have caught", "had caught"],
      answer: 2,
      explanation: "Нереальное прошлое (Third Conditional): would have + V3.",
    },
    {
      prompt: "What would you do if you ___ a million dollars?",
      options: ["find", "found", "will find", "had found"],
      answer: 1,
      explanation: "Воображаемая ситуация в настоящем: Second Conditional, Past Simple в части с if.",
    },
    {
      prompt: "Unless you ___ now, you will miss the bus.",
      options: ["leave", "don't leave", "will leave", "left"],
      answer: 0,
      explanation: "Unless уже содержит отрицание («если не»), поэтому глагол стоит в утвердительной форме Present Simple.",
    },
  ],
  related: ["mixed-conditionals", "future-forms", "modal-verbs"],
};

export default article;
