import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'future-continuous-perfect',
  title: 'Future Continuous и Future Perfect: will be doing и will have done',
  description: 'Future Continuous и Future Perfect в английском: формулы, когда использовать, by и by the time, вежливые вопросы, частые ошибки и тест.',
  level: 'B2',
  intro: 'Future Continuous (will be doing) показывает действие, которое будет в процессе в какой-то момент будущего: «завтра в восемь я буду ехать на работу». Future Perfect (will have done) — действие, которое уже завершится к определённому моменту: «к пятнице я закончу отчёт». Оба времени помогают точно «привязать» действие к точке на шкале будущего — это удобно в прогнозах, планах и деловой переписке.',
  sections: [
    {
      heading: 'Future Continuous: в процессе в момент будущего',
      text: 'Представь, что ты заглядываешь в будущее и видишь себя посреди действия. Это Future Continuous: **will be + глагол с -ing**.\n\nЧасто рядом есть точка во времени: at 10 tomorrow, this time next week, when you arrive.\n\nОтрицание: will not (won\'t) be doing. Вопрос: Will you be doing…?\n\nГлаголы состояния (know, want, belong) в Continuous обычно не ставятся — тут, как и в других длительных временах, нужен простой will.',
      formula: ['will be + V-ing', "won't be + V-ing", 'Will + подлежащее + be + V-ing?'],
      examples: [
        ['This time tomorrow, I will be flying over the Atlantic.', 'Завтра в это время я буду лететь над Атлантикой.'],
        ["Don't call at seven — we'll be having dinner.", 'Не звони в семь — мы будем ужинать.'],
        ['When you get home, the kids will be sleeping.', 'Когда ты вернёшься домой, дети уже будут спать.'],
        ["In ten years, most people will be working from home at least part-time.", 'Через десять лет большинство людей будут хотя бы частично работать из дома.'],
      ],
    },
    {
      heading: 'Future Continuous: планы «по ходу дела» и вежливые вопросы',
      text: 'У Future Continuous есть ещё два полезных значения.\n\n**Само собой разумеющееся будущее.** Действие произойдёт в обычном порядке вещей, а не по особому решению: I\'ll be seeing Anna at work anyway — я и так увижу Анну на работе.\n\n**Вежливый вопрос о планах.** Will you be using the car tonight? звучит мягче, чем Will you use…? — ты спрашиваешь о планах, а не просишь и не давишь.',
      examples: [
        ["I'll be passing the post office, so I can mail your letter.", 'Я всё равно буду проходить мимо почты, так что могу отправить твоё письмо.'],
        ['Will you be needing the projector after lunch?', 'Тебе понадобится проектор после обеда?'],
        ["Will you be staying for the weekend?", 'Ты останешься на выходные?'],
      ],
    },
    {
      heading: 'Future Perfect: будет сделано к моменту',
      text: 'Future Perfect смотрит на действие из будущего и видит его **уже законченным**: **will have + V3**.\n\nПочти всегда рядом есть граница: **by** (к), **by the time** (к тому времени, как), **by then**, **before**, **in two years\' time**.\n\nОтрицание: won\'t have done — «ещё не успеет». Вопрос: Will you have finished by Monday?',
      formula: ['will have + V3', "won't have + V3", 'Will + подлежащее + have + V3?'],
      examples: [
        ["By Friday, I will have finished the report.", 'К пятнице я закончу отчёт.'],
        ['By the time we arrive, the movie will have started.', 'К тому времени, как мы приедем, фильм уже начнётся.'],
        ["Don't worry, the paint won't have dried by tonight.", 'Не переживай, к вечеру краска ещё не высохнет.'],
        ['Will they have repaired the bridge before winter?', 'Они успеют отремонтировать мост до зимы?'],
      ],
    },
    {
      heading: 'Future Perfect Continuous: сколько времени уже длится',
      text: 'Если важна **длительность** действия к моменту в будущем, используют **will have been + V-ing**. Обычно с for: «к июню я буду работать здесь уже пять лет».\n\nЭто время встречается нечасто, но в прогнозах и юбилеях оно звучит естественно.',
      formula: ['will have been + V-ing (+ for …)'],
      examples: [
        ['In June, I will have been working here for five years.', 'В июне будет пять лет, как я здесь работаю.'],
        ['By the time the bus comes, we will have been waiting for an hour.', 'Когда придёт автобус, мы будем ждать уже час.'],
      ],
    },
    {
      heading: 'Как выбрать: процесс или результат',
      text: 'Сравни на одной ситуации:\n\n- At 9 p.m. I\'ll be writing the essay. — в девять я буду в процессе.\n- By 9 p.m. I\'ll have written the essay. — к девяти эссе будет готово.\n\nПодсказки: **at / this time / when** + процесс → Future Continuous; **by / by the time** + результат → Future Perfect.\n\nВажно: после **by the time, when, before, until** в придаточной части будущее выражается Present Simple, а не will: By the time you **read** this, I\'ll have left.',
      examples: [
        ["At noon, she'll be giving a presentation.", 'В полдень она будет выступать с презентацией.'],
        ["By noon, she'll have given the presentation.", 'К полудню она уже проведёт презентацию.'],
        ["By the time you read this, I'll have left the city.", 'Когда ты будешь это читать, я уже уеду из города.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'By Monday I will finish the project.',
      right: 'By Monday I will have finished the project.',
      note: 'С by («к такому-то моменту») обычно нужен Future Perfect: важно, что к моменту всё будет сделано.',
    },
    {
      wrong: 'By the time you will come, we will have eaten.',
      right: 'By the time you come, we will have eaten.',
      note: 'После by the time, when, before будущее выражается Present Simple, will ставится только в главной части.',
    },
    {
      wrong: 'This time tomorrow I will lie on the beach.',
      right: 'This time tomorrow I will be lying on the beach.',
      note: '«Завтра в это время» — действие в процессе, значит Future Continuous: will be + V-ing.',
    },
    {
      wrong: 'By next year I will have know her for ten years.',
      right: 'By next year I will have known her for ten years.',
      note: 'После will have — третья форма глагола (V3): known, а не know. Know — глагол состояния, поэтому не been knowing.',
    },
  ],
  quiz: [
    {
      prompt: "Don't phone me at eight — I ___ my yoga class.",
      options: ['will have done', 'will be doing', 'do', 'will have been done'],
      answer: 1,
      explanation: 'В восемь действие будет в процессе — Future Continuous: will be + V-ing.',
    },
    {
      prompt: 'By the end of the month, we ___ all the boxes.',
      options: ['will be unpacking', 'unpack', 'will have unpacked', 'are unpacking'],
      answer: 2,
      explanation: 'By the end of the month — «к концу месяца», результат: Future Perfect (will have + V3).',
    },
    {
      prompt: 'By the time you ___, I will have cooked dinner.',
      options: ['will arrive', 'arrive', 'will have arrived', 'would arrive'],
      answer: 1,
      explanation: 'После by the time будущее передаётся Present Simple, will в этой части не ставится.',
    },
    {
      prompt: '___ you be using the printer this afternoon? I need to print a few pages.',
      options: ['Will', 'Are', 'Have', 'Do'],
      answer: 0,
      explanation: 'Вежливый вопрос о планах — Future Continuous: Will you be using…?',
    },
    {
      prompt: 'Next March, Tom ___ at the bank for twenty years.',
      options: ['will be working', 'will work', 'will have been working', 'works'],
      answer: 2,
      explanation: 'Длительность к моменту в будущем (for twenty years) — Future Perfect Continuous.',
    },
    {
      prompt: "Hurry up! The concert ___ by the time we get there.",
      options: ['will have finished', 'finished', 'had finished', 'has finished'],
      answer: 0,
      explanation: 'К моменту, когда мы приедем, концерт уже закончится — завершённость к точке в будущем: Future Perfect.',
    },
    {
      prompt: 'I can return your book tomorrow — I ___ past your house anyway.',
      options: ['will have driven', 'drove', 'will be driving', 'have driven'],
      answer: 2,
      explanation: 'Действие произойдёт в обычном порядке вещей («я и так буду проезжать») — Future Continuous.',
    },
  ],
  related: ['future-forms', 'future-time-clauses', 'present-perfect-continuous', 'stative-verbs'],
};

export default article;
