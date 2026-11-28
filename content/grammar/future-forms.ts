import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'future-forms',
  title: 'Будущее время в английском: will, going to, Present Continuous',
  description: 'Как говорить о будущем: will, be going to и Present Continuous. В чём разница, когда что выбрать, формулы, примеры, типичные ошибки и мини-тест.',
  level: 'A2',
  intro:
    'В английском нет одного «будущего времени»: выбор зависит от того, **какое** это будущее. Спонтанное решение, заранее принятый план или договорённость на конкретное время — для каждого случая своя конструкция. Разберём три самых важных: **will**, **be going to** и **Present Continuous**.',
  sections: [
    {
      heading: 'Will: решения, прогнозы, обещания',
      text: '**Will** + начальная форма глагола. Форма одинакова для всех лиц. Сокращения: I\'ll, she\'ll, they\'ll; отрицание: **won\'t** (will not).\n\nИспользуем will, когда:\n\n- решаем **прямо в момент речи**: The phone is ringing. I\'ll answer it.\n- **обещаем или предлагаем помощь**: I\'ll help you with the bags.\n- делаем **прогноз без явных признаков** (мнение, ожидание): I think it will rain tomorrow.\n\nСигналы: **I think, probably, maybe, I hope, tomorrow, next year**.',
      formula: ['подлежащее + will + V', "подлежащее + won't + V", 'Will + подлежащее + V ...?'],
      examples: [
        ["I'm cold. I'll close the window.", 'Мне холодно. Я закрою окно.'],
        ["Don't worry, I won't tell anyone.", 'Не волнуйся, я никому не расскажу.'],
        ['I think you will like this book.', 'Думаю, тебе понравится эта книга.'],
        ['Will you help me with my homework?', 'Ты поможешь мне с домашней работой?'],
      ],
    },
    {
      heading: 'Be going to: планы и очевидные признаки',
      text: '**Be going to** = am / is / are + going to + начальная форма глагола. Используем, когда:\n\n- у нас **уже есть план или намерение** (решили раньше): We\'re going to repaint the kitchen.\n- прогноз основан на том, что **видим сейчас**: Look at those clouds! It\'s going to rain.\n\nВ разговорной речи going to часто звучит как «gonna», но в письме пиши going to.',
      formula: ['I am going to + V', 'he / she / it is going to + V', 'you / we / they are going to + V', 'Are you going to + V ...?'],
      examples: [
        ["I'm going to learn to drive this year.", 'В этом году я собираюсь научиться водить.'],
        ["She's going to study medicine.", 'Она собирается учиться на врача.'],
        ['Watch out! You are going to fall!', 'Осторожно! Ты сейчас упадёшь!'],
        ['Are they going to move to Spain?', 'Они собираются переезжать в Испанию?'],
      ],
    },
    {
      heading: 'Present Continuous для договорённостей',
      text: 'Present Continuous (am / is / are + V-ing) показывает **твёрдую договорённость на ближайшее будущее**, обычно с названным временем или местом: билеты куплены, встреча назначена.\n\nРазница с going to небольшая: в Present Continuous мы подчёркиваем, что **всё уже организовано**.',
      formula: ['am / is / are + V-ing + время в будущем'],
      examples: [
        ["I'm meeting my dentist at four tomorrow.", 'Завтра в четыре у меня приём у стоматолога.'],
        ['We are flying to Berlin on Sunday.', 'В воскресенье мы летим в Берлин.'],
        ['Is Anna coming to the party tonight?', 'Анна придёт на вечеринку сегодня?'],
      ],
    },
    {
      heading: 'Как выбрать форму',
      text: 'Короткая подсказка:\n\n- **Решил(а) только что** → will\n- **Давно решил(а), это мой план** → be going to\n- **Всё организовано, есть время и место** → Present Continuous\n- **Мнение или предсказание без доказательств** → will\n- **Вижу признаки, что скоро случится** → be going to\n\nВ придаточных времени (после when, if, as soon as, before) will **не** используем: When I arrive, I\'ll call you. (а не «When I will arrive»).',
      examples: [
        ["If it rains, we'll stay at home.", 'Если пойдёт дождь, мы останемся дома.'],
        ["I'll text you when I get there.", 'Я напишу тебе, когда доберусь.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'I will to call you.',
      right: 'I will call you.',
      note: 'После will глагол стоит в начальной форме без to.',
    },
    {
      wrong: 'If it will rain, we will stay at home.',
      right: 'If it rains, we will stay at home.',
      note: 'После if, when, before, as soon as будущее выражаем Present Simple, а не will.',
    },
    {
      wrong: 'She will goes to the party.',
      right: 'She will go to the party.',
      note: 'После will не добавляется -s, даже с he / she / it.',
    },
    {
      wrong: 'I going to buy a car.',
      right: 'I am going to buy a car.',
      note: 'В конструкции be going to нельзя пропускать am / is / are.',
    },
    {
      wrong: 'Look at the sky! It will rain.',
      right: 'Look at the sky! It is going to rain.',
      note: 'Когда прогноз основан на том, что мы видим сейчас, используем be going to.',
    },
  ],
  quiz: [
    {
      prompt: 'Ouch! I dropped the glass. — Don\'t move, I ___ the floor.',
      options: ["will clean", "am going cleaning", "cleaning"],
      answer: 0,
      explanation: 'Решение принято прямо сейчас, в момент речи, — нужен will.',
    },
    {
      prompt: 'I bought tickets last week. We ___ to Paris on Friday.',
      options: ['will fly', 'are flying', 'fly will'],
      answer: 1,
      explanation: 'Билеты куплены, есть конкретный день — договорённость, Present Continuous.',
    },
    {
      prompt: 'Look at his face! He ___ be sick.',
      options: ['will', 'is going to', 'goes to'],
      answer: 1,
      explanation: 'Прогноз основан на том, что мы видим, — be going to.',
    },
    {
      prompt: 'When she ___ home, she will call you.',
      options: ['will get', 'gets', 'is getting'],
      answer: 1,
      explanation: 'После when будущее выражается Present Simple: gets.',
    },
    {
      prompt: 'Отрицание от «I will tell him»:',
      options: ["I don't will tell him.", "I won't tell him.", "I will not to tell him."],
      answer: 1,
      explanation: 'Отрицание will — won\'t (will not), глагол без to.',
    },
    {
      prompt: 'We ___ move to a new flat next month — we have already signed the contract.',
      options: ['are going to', 'will to', 'going'],
      answer: 0,
      explanation: 'Это уже принятый план, поэтому be going to: we are going to move.',
    },
  ],
  related: ['present-continuous', 'present-simple', 'conditionals'],
};

export default article;
