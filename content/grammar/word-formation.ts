import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'word-formation',
  title: 'Словообразование в английском: приставки, суффиксы, конверсия',
  description: 'Словообразование в английском: приставки un-, dis-, mis-, re-, суффиксы -tion, -ness, -ful, -less, -able, -ize, конверсия и редкие аффиксы. Примеры и тест.',
  level: 'B2',
  intro: 'Зная одно слово, можно понять и построить десяток родственных: happy → unhappy, happiness, happily. Английский делает новые слова с помощью приставок (меняют смысл), суффиксов (меняют часть речи) и конверсии — когда слово просто начинает работать как другая часть речи без изменений: a text → to text. Это помогает расширять словарь, угадывать незнакомые слова и успешно сдавать задания на word formation в экзаменах.',
  sections: [
    {
      heading: 'Приставки: меняем смысл',
      text: 'Приставка (prefix) не меняет часть речи, но меняет значение.\n\n**Отрицание «не-»:**\n- **un-**: unhappy, unusual, unlock;\n- **in-**: incorrect, invisible; перед **p, b, m** — **im-**: impossible, impolite, immature; перед **l** — **il-**: illegal; перед **r** — **ir-**: irregular;\n- **dis-**: dislike, disagree, dishonest.\n\n**Другие частые:**\n- **mis-** — неправильно: misunderstand, misspell;\n- **re-** — снова: rewrite, rebuild;\n- **over- / under-** — слишком / недостаточно: overcook, underestimate;\n- **pre- / post-** — до / после: preview, postwar;\n- **co-** — совместно: coworker; **ex-** — бывший: ex-boss; **anti-** — против: antiviral.',
      examples: [
        ['The instructions were so unclear that I misread them twice.', 'Инструкция была такой непонятной, что я дважды прочитал её неправильно.'],
        ['It is illegal to park here.', 'Здесь парковаться запрещено.'],
        ['I think we underestimated how long the move would take.', 'Кажется, мы недооценили, сколько времени займёт переезд.'],
        ['She had to rewrite the whole chapter.', 'Ей пришлось переписать всю главу.'],
      ],
    },
    {
      heading: 'Суффиксы существительных',
      text: 'Суффикс (suffix) обычно меняет часть речи. Существительные образуются так:\n\n- **-tion / -sion**: decide → decision, inform → information;\n- **-ment**: develop → development, agree → agreement;\n- **-ness** (от прилагательных): kind → kindness, aware → awareness;\n- **-ity**: able → ability, popular → popularity;\n- **-ance / -ence**: perform → performance, differ → difference;\n- **-er / -or / -ist / -ant** (люди): teach → teacher, act → actor, science → scientist, assist → assistant;\n- **-ship / -hood** (состояние, отношения): friendship, childhood;\n- **-ee** — тот, с кем совершают действие: employ → employee (сравни employer — работодатель).',
      examples: [
        ['The decision was made after a long discussion.', 'Решение приняли после долгого обсуждения.'],
        ["Thank you for your kindness and patience.", 'Спасибо за доброту и терпение.'],
        ['Every new employee gets a laptop.', 'Каждый новый сотрудник получает ноутбук.'],
      ],
    },
    {
      heading: 'Суффиксы прилагательных, глаголов и наречий',
      text: '**Прилагательные:**\n- **-ful / -less** — с / без: careful — careless, hopeful — hopeless;\n- **-able / -ible** — можно сделать: washable, flexible; reliable;\n- **-ous**: danger → dangerous, fame → famous;\n- **-ive**: create → creative, attract → attractive;\n- **-al / -ic**: nature → natural, history → historic;\n- **-y**: rain → rainy, health → healthy.\n\n**Глаголы:** **-ize** (AmE): modern → modernize; **-en**: wide → widen, short → shorten; **-ify**: simple → simplify.\n\n**Наречия:** **-ly**: quick → quickly, happy → happily.\n\n**Изменения на стыке:** немая e выпадает перед гласной (create → creative, but care → careful); y после согласной → i (happy → happiness, beauty → beautiful); иногда меняется корень: long → length, strong → strength, deep → depth.',
      examples: [
        ['Be careful — the floor is wet.', 'Осторожно, пол мокрый.'],
        ['This jacket is waterproof and machine-washable.', 'Эта куртка непромокаемая, её можно стирать в машинке.'],
        ['They want to shorten the meeting to thirty minutes.', 'Они хотят сократить встречу до тридцати минут.'],
        ['The length of the bridge surprised everyone.', 'Длина моста всех удивила.'],
      ],
    },
    {
      heading: 'Как решать задания на word formation',
      text: 'В экзаменах дают слово в скобках и пропуск. Порядок действий:\n\n1. Определи **часть речи** по месту: после артикля и прилагательного — существительное; перед существительным — прилагательное; рядом с глаголом — наречие.\n2. Проверь **число**: нужно ли -s у существительного?\n3. Проверь **смысл**: может, нужно отрицание (un-, in-, dis-) или -less?\n\nНапример: The hotel staff were very ___ (help). Перед нами be very + ___ → прилагательное, смысл положительный → **helpful**.',
      examples: [
        ['The museum attracts thousands of visitors every year. (visit)', 'Музей ежегодно привлекает тысячи посетителей.'],
        ["It's completely unacceptable to treat customers like that. (accept)", 'Обращаться так с клиентами совершенно недопустимо.'],
        ['He answered the question confidently. (confident)', 'Он уверенно ответил на вопрос.'],
      ],
    },
    {
      heading: 'Конверсия и редкие аффиксы (C2)',
      text: '**Конверсия** — слово меняет часть речи без суффиксов. Это очень продуктивный способ в современном английском:\n\n- существительное → глагол: to google, to text, to email, to bottle, to chair a meeting;\n- глагол → существительное: a must, a read («a great read»), a guess, a walk, a big ask (разг.);\n- прилагательное → глагол: to empty, to clean, to slow down;\n- даже служебные слова: the ins and outs, the haves and the have-nots.\n\nУ двусложных пар часто **сдвигается ударение**: a REcord — to reCORD, a PROgress — to proGRESS, an INcrease — to inCREASE.\n\n**Редкие и стилистические аффиксы:**\n- **-esque** — в стиле: Kafkaesque, picturesque;\n- **-ish** — примерно, слегка: sevenish, reddish, (разг.) «Are you ready? — Ish.»;\n- **-wise** — что касается: money-wise, time-wise;\n- **-proof** — защищённый от: childproof, soundproof;\n- **-worthy** — достойный: newsworthy, trustworthy;\n- **-fold** — в … раз: threefold;\n- **-ward(s)**: homeward, upward;\n- приставки **hyper-, micro-, mega-, de-, non-**: hyperactive, micromanage, megacity, decluttering, nonstop.',
      examples: [
        ["Can you text me the address? I'll google the restaurant later.", 'Скинешь адрес сообщением? Ресторан я потом погуглю.'],
        ["Her new novel is a must-read — I couldn't put it down.", 'Её новый роман обязателен к прочтению: я не мог оторваться.'],
        ["Let's meet at sevenish, if that works time-wise.", 'Давай встретимся часов в семь, если по времени удобно.'],
        ['The company increased its profits threefold.', 'Компания увеличила прибыль втрое.'],
        ['Getting a simple refund turned into a Kafkaesque nightmare.', 'Простой возврат денег превратился в кафкианский кошмар.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'It is unpossible to finish this today.',
      right: 'It is impossible to finish this today.',
      note: 'Перед p отрицательная приставка — im-: impossible, impatient, impolite.',
    },
    {
      wrong: 'She is very carefull with money.',
      right: 'She is very careful with money.',
      note: 'Суффикс -ful пишется с одной l.',
    },
    {
      wrong: 'He gave me a good advise.',
      right: 'He gave me some good advice.',
      note: 'Advise — глагол, advice — существительное (к тому же неисчисляемое, без a). Похожая пара: devise — device.',
    },
    {
      wrong: 'I was very boring at the lecture.',
      right: 'I was very bored at the lecture.',
      note: 'Bored — что чувствуешь ты, boring — что вызывает скуку. Это тоже словообразование: -ed и -ing.',
    },
    {
      wrong: 'The strongness of the wind surprised us.',
      right: 'The strength of the wind surprised us.',
      note: 'У некоторых прилагательных особая форма существительного: strong → strength, long → length, wide → width.',
    },
  ],
  quiz: [
    {
      prompt: 'Your answer is ___. Please check it again. (correct)',
      options: ['uncorrect', 'incorrect', 'discorrect', 'miscorrect'],
      answer: 1,
      explanation: 'Отрицательная приставка у correct — in-: incorrect.',
    },
    {
      prompt: "Sorry, I think I ___ what you said. Can you repeat it? (understand)",
      options: ['disunderstood', 'ununderstood', 'misunderstood', 'reunderstood'],
      answer: 2,
      explanation: 'Mis- — «неправильно»: misunderstand — неправильно понять.',
    },
    {
      prompt: 'The ___ of the new park took two years. (develop)',
      options: ['developer', 'development', 'developing', 'developed'],
      answer: 1,
      explanation: 'После the и перед of нужно существительное-процесс: development.',
    },
    {
      prompt: 'It was ___ of you to leave the door unlocked. (care)',
      options: ['careful', 'caring', 'careless', 'carefully'],
      answer: 2,
      explanation: 'Нужно прилагательное с отрицательным смыслом (дверь не заперли) — careless.',
    },
    {
      prompt: 'The city plans to ___ the main road next year. (wide)',
      options: ['widen', 'widely', 'width', 'widify'],
      answer: 0,
      explanation: 'После to нужен глагол: wide + -en → widen.',
    },
    {
      prompt: 'This bag is not very ___, but it looks great. (practice)',
      options: ['practically', 'practical', 'practicing', 'practiceful'],
      answer: 1,
      explanation: 'После very перед запятой нужно прилагательное: practical.',
    },
    {
      prompt: 'Could you ___ me the details? I\'m not at my desk. (text)',
      options: ['text', 'textual', 'texting', 'textize'],
      answer: 0,
      explanation: 'Конверсия: существительное text используется как глагол без изменений.',
    },
    {
      prompt: 'The old fishing village with its colorful boats is truly pictur___. (живописный)',
      options: ['ward', 'esque', 'proof', 'fold'],
      answer: 1,
      explanation: 'Суффикс -esque — «в стиле, похожий на»: picturesque (как на картине), Kafkaesque.',
    },
  ],
  related: ['ed-ing-adjectives', 'adverbs-of-manner', 'nominalisation', 'collocations'],
};

export default article;
