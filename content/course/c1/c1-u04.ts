import type { Unit } from '../../schema';

const unit: Unit = {
  id: 'c1-u4',
  title: 'Certainty and doubt. Уверенность и сомнение',
  description: 'Учимся точно выражать степень уверенности, осторожно формулировать мысли и вести деловые переговоры.',
  lessons: [
    {
      id: 'c1-u4-l1',
      title: 'Bound to, likely to, needn\'t have',
      topic: 'Degrees of certainty',
      grammarRef: 'modal-perfects',
      theory:
        "На продвинутом уровне важно не просто сказать «будет» или «не будет», а показать, **насколько ты уверен**. Для этого кроме will и might есть устойчивые конструкции с инфинитивом.\n\n" +
        "**Почти наверняка:** be bound to / be sure to / be certain to + глагол. The price is bound to rise — цена обязательно вырастет. Это оценка говорящего, а не обещание.\n\n" +
        "**Вероятно / вряд ли:** be likely to / be unlikely to. She is likely to win. Безличный вариант: It is (highly) likely that… Подчеркнуть можно словами highly, very, quite.\n\n" +
        "**Шансы:** There's a good chance (that)…, In all likelihood…, The odds are that…\n\n" +
        "**needn't have или didn't need to.** Это пара, которую русскоговорящие почти всегда путают, потому что по-русски оба варианта — «не нужно было».\n" +
        "- **needn't have + V3** — действие **совершили**, но зря: We needn't have hurried — the film started late (мы спешили, а оказалось, что напрасно).\n" +
        "- **didn't need to + V1** — необходимости не было; обычно действие и не совершали: We didn't need to hurry, so we walked slowly.\n\n" +
        "Напомним и модальные перфекты из B2: must have done (наверняка сделал), can't have done (не мог сделать), might / could have done (возможно, сделал).\n\n" +
        "**Типичная ошибка:** «He is bound win» — после bound и likely всегда нужен **to**. И не путай likely (вероятный) с like (нравиться): She is likely to come, а не «She likes to come».",
      examples: [
        ['With all this rain, the match is bound to be called off.', 'При таком дожде матч наверняка отменят.'],
        ['He is unlikely to admit that he was wrong.', 'Вряд ли он признает, что был неправ.'],
        ['You needn\'t have bought flowers, but they\'re lovely.', 'Не стоило покупать цветы, но они чудесные.'],
        ['I didn\'t need to show my passport, so I left it in the car.', 'Паспорт показывать было не нужно, так что я оставил его в машине.'],
        ['In all likelihood, the results will be published next week.', 'По всей вероятности, результаты опубликуют на следующей неделе.'],
        ['There\'s a good chance that the shop is already closed.', 'Вполне возможно, что магазин уже закрыт.'],
        ['She can\'t have forgotten — I reminded her twice.', 'Не могла она забыть — я напоминал ей дважды.'],
      ],
      vocab: [
        { word: 'inevitable', ipa: '/ɪˈnevɪtəbəl/', translation: 'неизбежный', example: 'Some delays are inevitable on a project this size.' },
        { word: 'likelihood', ipa: '/ˈlaɪklihʊd/', translation: 'вероятность', example: 'The likelihood of rain tomorrow is quite low.' },
        { word: 'in all likelihood', ipa: '/ɪn ɔːl ˈlaɪklihʊd/', translation: 'по всей вероятности', example: 'In all likelihood, they have already left.' },
        { word: 'odds', ipa: '/ɑːdz/', translation: 'шансы', example: 'The odds are that nobody will notice the mistake.' },
        { word: 'presumably', ipa: '/prɪˈzuːməbli/', translation: 'предположительно, надо полагать', example: 'Presumably, the keys are still in his jacket.' },
        { word: 'a foregone conclusion', ipa: '/ə ˈfɔːrɡɔːn kənˈkluːʒən/', translation: 'предрешённый исход', example: 'Her promotion was a foregone conclusion.' },
        { word: 'unforeseen', ipa: '/ˌʌnfɔːrˈsiːn/', translation: 'непредвиденный', example: 'The trip was delayed by unforeseen problems with the car.' },
        { word: 'precaution', ipa: '/prɪˈkɔːʃən/', translation: 'мера предосторожности', example: 'We took extra water as a precaution.' },
        { word: 'superfluous', ipa: '/suːˈpɜːrfluəs/', translation: 'лишний, ненужный', example: 'The second alarm turned out to be superfluous.' },
        { word: 'to turn out', ipa: '/tə tɜːrn aʊt/', translation: 'оказаться', example: 'The rumor turned out to be false.' },
        { word: 'doubtful', ipa: '/ˈdaʊtfəl/', translation: 'сомнительный, маловероятный', example: 'It\'s doubtful whether the bridge will be finished on time.' },
      ],
      dialogue: {
        title: 'The morning of the launch',
        context: 'Коллеги Прия и Том обсуждают запуск нового приложения за час до презентации.',
        lines: [
          { speaker: 'Priya', text: 'I stayed up until two checking the slides. I\'m sure something is bound to go wrong.', translation: 'Я до двух ночи проверяла слайды. Уверена, что-нибудь обязательно пойдёт не так.' },
          { speaker: 'Tom', text: 'You needn\'t have stayed up. I checked them myself yesterday evening.', translation: 'Зря ты не спала. Я сам проверил их вчера вечером.' },
          { speaker: 'Priya', text: 'Seriously? Then I wasted half the night. What about the investors? Are they likely to come?', translation: 'Серьёзно? Значит, я потратила полночи впустую. А инвесторы? Скорее всего, придут?' },
          { speaker: 'Tom', text: 'Most of them, yes. Mr. Okafor is unlikely to make it — his flight was delayed.', translation: 'Большинство — да. Господин Окафор вряд ли успеет: его рейс задержали.' },
          { speaker: 'Priya', text: 'That\'s a shame. He must have been looking forward to it.', translation: 'Жаль. Он, наверное, очень этого ждал.' },
          { speaker: 'Tom', text: 'Presumably. But there\'s a good chance he\'ll watch the recording.', translation: 'Надо полагать. Но вполне возможно, что он посмотрит запись.' },
          { speaker: 'Priya', text: 'Did you need to print the handouts, by the way?', translation: 'Кстати, тебе пришлось распечатывать раздаточные материалы?' },
          { speaker: 'Tom', text: 'No, I didn\'t need to. Everything\'s on the tablets. Relax — in all likelihood, it\'ll go perfectly.', translation: 'Нет, не понадобилось. Всё на планшетах. Расслабься — по всей вероятности, всё пройдёт идеально.' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'You\'ve trained for months, so you ___ do well in the race.',
          options: ['are bound', 'are likely', 'are bound to', 'needn\'t have'],
          answer: 2,
          explanation: 'После bound (как и после likely) нужен to + глагол: are bound to do.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'We ___ taken so much cash — the hotel accepted cards everywhere.',
          options: ['didn\'t need to', 'needn\'t have', 'mustn\'t have', 'can\'t have'],
          answer: 1,
          explanation: 'Деньги взяли, но зря — это needn\'t have + V3. После didn\'t need to нужен V1 (take), а не taken.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Which sentence says that Anna went to the bank, although it turned out to be unnecessary?',
          options: [
            'Anna didn\'t need to go to the bank.',
            'Anna can\'t have gone to the bank.',
            'Anna is unlikely to go to the bank.',
            'Anna needn\'t have gone to the bank.',
          ],
          answer: 3,
          explanation: 'needn\'t have gone — сходила, но зря. didn\'t need to go не говорит, что она туда ходила.',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: 'With so many roadworks in the center, the bus is ___ to be late again.',
          answers: ['bound'],
          hint: 'почти наверняка; слово на b',
          explanation: 'be bound to — «обязательно, наверняка».',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'She ___ have cooked so much food — only three guests turned up.',
          answers: ['needn\'t', 'need not', 'shouldn\'t', 'should not'],
          hint: 'приготовила зря',
          explanation: 'Действие совершено, но оказалось ненужным: needn\'t have cooked. Shouldn\'t have cooked тоже верно, но с оттенком упрёка.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'The director has already arrived, so it is highly ___ that the meeting will be postponed.',
          answers: ['unlikely'],
          hint: 'маловероятно',
          explanation: 'Директор уже приехал — значит, перенос маловероятен: highly unlikely.',
        },
        {
          id: 'e7',
          type: 'order',
          prompt: 'Собери предложение: «Новый менеджер вряд ли что-то изменит».',
          answer: 'The new manager is unlikely to change anything.',
          distractors: ['likely', 'bound'],
        },
        {
          id: 'e8',
          type: 'match',
          prompt: 'Сопоставь выражения со значением.',
          pairs: [
            ['be bound to do', 'наверняка сделать'],
            ['be unlikely to do', 'вряд ли сделать'],
            ['needn\'t have done', 'сделать зря'],
            ['didn\'t need to do', 'не было необходимости делать'],
            ['a foregone conclusion', 'предрешённый исход'],
          ],
        },
        {
          id: 'e9',
          type: 'listen',
          audio: 'I spent the whole weekend preparing for the inspection. I cleaned every shelf and rewrote all the labels. Then on Monday the inspector looked at the kitchen for five minutes and said everything was fine. Honestly, I needn\'t have bothered with half of it.',
          prompt: 'What does the speaker mean?',
          options: [
            'He did not prepare for the inspection at all.',
            'The inspector found a lot of problems.',
            'Much of the preparation turned out to be unnecessary.',
            'He did not have time to clean the shelves.',
          ],
          answer: 2,
        },
        {
          id: 'e10',
          type: 'dictation',
          audio: 'You needn\'t have brought anything, but thank you so much.',
          alternatives: ['You need not have brought anything, but thank you so much.'],
        },
        {
          id: 'e11',
          type: 'speak',
          phrase: 'Prices are bound to go up after the holidays.',
          translation: 'После праздников цены наверняка вырастут.',
        },
        {
          id: 'e12',
          type: 'reading',
          title: 'The umbrella paradox',
          passage:
            "Every autumn, my neighbor Gustavo leaves the house with an umbrella, a raincoat and a small towel in his bag. Nine days out of ten he needn't have taken any of them. When I tease him, he replies that rain in our town is bound to come sooner or later, and that he would rather carry something superfluous than arrive at work soaked.\n\n" +
            "Psychologists have a name for his attitude: the precaution bias. People who fear an unpleasant outcome tend to overestimate its likelihood. The odds of a downpour on any given morning might be one in five, yet a cautious person reacts as if it were a foregone conclusion. Interestingly, the opposite type also exists. My sister Lena never takes an umbrella, because, in her words, a storm is unlikely to last longer than her walk to the office. She is often wrong.\n\n" +
            "Which of them is more rational? Presumably neither. Gustavo pays a small price every day: a heavier bag, a few minutes lost looking for his keys under the towel. Lena pays a large price occasionally: a ruined jacket, a cold, an unforeseen trip to the dry cleaner. Over a whole year the costs may turn out to be roughly equal. The real lesson, perhaps, is that our sense of what is likely says more about our temperament than about the weather.",
          questions: [
            {
              prompt: 'Why does Gustavo carry rain gear every day?',
              options: [
                'The weather forecast always predicts rain.',
                'He believes rain will come at some point and prefers to be prepared.',
                'His employer requires it.',
                'He enjoys teasing his neighbor.',
              ],
              answer: 1,
            },
            {
              prompt: 'What is the "precaution bias", according to the text?',
              options: [
                'Overestimating how likely an unpleasant event is.',
                'Ignoring the weather completely.',
                'Preferring expensive clothes.',
                'Trusting other people\'s forecasts.',
              ],
              answer: 0,
            },
            {
              prompt: 'What is the author\'s conclusion?',
              options: [
                'Lena\'s approach is clearly the best one.',
                'Umbrellas are a waste of money.',
                'Gustavo should move to a drier town.',
                'Our judgment of probability reflects our personality.',
              ],
              answer: 3,
            },
          ],
        },
        {
          id: 'e13',
          type: 'choice',
          prompt: 'The lights are off and his car is gone. He ___ have left already.',
          options: ['can\'t', 'needn\'t', 'must', 'didn\'t need to'],
          answer: 2,
          explanation: 'Есть явные признаки — делаем уверенный вывод: must have left.',
        },
      ],
      summary: [
        'be bound to / be sure to — почти наверняка; be likely / unlikely to — вероятно / вряд ли. После них всегда to + глагол.',
        'needn\'t have + V3 — сделал, но зря; didn\'t need to + V1 — не было необходимости.',
        'In all likelihood, there\'s a good chance, the odds are that — удобные способы оценить вероятность.',
      ],
    },
    {
      id: 'c1-u4-l2',
      title: 'Hedging: seem, tend, arguably',
      topic: 'Hedging',
      grammarRef: 'hedging',
      theory:
        "**Хеджирование** (hedging) — это смягчение утверждений. Носители английского, особенно в науке, деловой переписке и вежливом споре, редко говорят категорично. Вместо «Это неправда» — «That doesn't seem entirely accurate».\n\n" +
        "Основные средства:\n" +
        "- **seem / appear to + глагол:** The figures seem to confirm our idea. It would seem that… — ещё мягче.\n" +
        "- **tend to:** People tend to underestimate costs — «как правило, склонны».\n" +
        "- **модальные:** may, might, could: This could explain the delay.\n" +
        "- **наречия:** arguably (пожалуй, можно утверждать), apparently, possibly, relatively, somewhat, largely.\n" +
        "- **фразы:** to some extent, in some cases, it could be argued that…, the evidence suggests that…\n\n" +
        "**Зачем это нужно.** Хеджирование показывает, что автор осторожен и честен в оценке данных, и оставляет собеседнику пространство для несогласия. Русская деловая и научная речь часто звучит категоричнее («Очевидно, что…», «Это ошибка»), и в переводе на английский такие фразы кажутся резкими.\n\n" +
        "**Типичные ошибки:**\n" +
        "- «He seems knowing the answer» — после seem нужен инфинитив: He seems to know the answer.\n" +
        "- «Seems that he is right» без it: правильно It seems that he is right.\n" +
        "- Перебор: «It might possibly perhaps seem that…» — одного-двух смягчителей в предложении достаточно.",
      examples: [
        ['The new policy seems to be working.', 'Похоже, новая политика работает.'],
        ['Young drivers tend to overestimate their skills.', 'Молодые водители, как правило, переоценивают свои навыки.'],
        ['It would appear that the file was deleted by mistake.', 'Судя по всему, файл удалили по ошибке.'],
        ['This is arguably the best album of the decade.', 'Это, пожалуй, лучший альбом десятилетия.'],
        ['To some extent, the problem is our own fault.', 'В какой-то степени мы сами виноваты в этой проблеме.'],
        ['The data suggest that sleep affects memory.', 'Данные позволяют предположить, что сон влияет на память.'],
      ],
      vocab: [
        { word: 'arguably', ipa: '/ˈɑːrɡjuəbli/', translation: 'пожалуй, можно утверждать', example: 'She is arguably the most talented player on the team.' },
        { word: 'apparently', ipa: '/əˈpærəntli/', translation: 'судя по всему, по-видимому', example: 'Apparently, the café has changed owners.' },
        { word: 'to some extent', ipa: '/tə sʌm ɪkˈstent/', translation: 'в некоторой степени', example: 'To some extent, I agree with the critics.' },
        { word: 'somewhat', ipa: '/ˈsʌmwʌt/', translation: 'несколько, отчасти', example: 'The second half of the book is somewhat slower.' },
        { word: 'relatively', ipa: '/ˈrelətɪvli/', translation: 'относительно', example: 'The test was relatively easy.' },
        { word: 'tentative', ipa: '/ˈtentətɪv/', translation: 'предварительный, осторожный', example: 'We have reached a tentative agreement.' },
        { word: 'conclusive', ipa: '/kənˈkluːsɪv/', translation: 'убедительный, окончательный', example: 'There is no conclusive proof yet.' },
        { word: 'plausible', ipa: '/ˈplɔːzəbəl/', translation: 'правдоподобный', example: 'His excuse sounded plausible at first.' },
        { word: 'to indicate', ipa: '/tu ˈɪndɪkeɪt/', translation: 'указывать на', example: 'Early results indicate a small improvement.' },
        { word: 'to overgeneralize', ipa: '/tu ˌoʊvərˈdʒenərəlaɪz/', translation: 'делать слишком общие выводы', example: 'Be careful not to overgeneralize from one example.' },
        { word: 'claim', ipa: '/kleɪm/', translation: 'утверждение, заявление', example: 'The article makes some bold claims.' },
      ],
      dialogue: {
        title: 'Feedback on a report',
        context: 'Научный руководитель Маргарет разбирает с аспирантом Дэниелом черновик статьи.',
        lines: [
          { speaker: 'Margaret', text: 'The research is solid, Daniel, but some of your claims are a little too strong.', translation: 'Исследование серьёзное, Дэниел, но некоторые утверждения слишком категоричны.' },
          { speaker: 'Daniel', text: 'Which ones? I wrote that remote work makes people more productive.', translation: 'Какие именно? Я написал, что удалённая работа делает людей продуктивнее.' },
          { speaker: 'Margaret', text: 'You surveyed two hundred designers. That\'s not conclusive for everyone.', translation: 'Ты опросил двести дизайнеров. Для всех это не доказательство.' },
          { speaker: 'Daniel', text: 'So I should say remote work seems to make some people more productive?', translation: 'Значит, лучше написать, что удалённая работа, по-видимому, делает некоторых людей продуктивнее?' },
          { speaker: 'Margaret', text: 'Better: our data suggest that designers tend to be more productive at home.', translation: 'Ещё лучше: наши данные позволяют предположить, что дизайнеры, как правило, продуктивнее дома.' },
          { speaker: 'Daniel', text: 'It sounds less exciting, though.', translation: 'Правда, звучит не так эффектно.' },
          { speaker: 'Margaret', text: 'Arguably, yes. But it\'s far more plausible, and reviewers will trust you.', translation: 'Пожалуй. Зато гораздо правдоподобнее, и рецензенты будут тебе доверять.' },
          { speaker: 'Daniel', text: 'Fair enough. I\'ll soften the conclusion to some extent.', translation: 'Справедливо. Немного смягчу вывод.' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'Which sentence is correct?',
          options: [
            'He seems knowing the answer.',
            'He seems that he knows the answer.',
            'He seems to know the answer.',
            'He seems know the answer.',
          ],
          answer: 2,
          explanation: 'seem + to + инфинитив. Конструкция с that требует безличного it: It seems that he knows.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'Choose the most cautious, academic version of this claim: «Coffee causes insomnia.»',
          options: [
            'Coffee definitely causes insomnia.',
            'Coffee may contribute to insomnia in some people.',
            'Everybody knows coffee causes insomnia.',
            'Coffee always causes insomnia.',
          ],
          answer: 1,
          explanation: 'may, contribute to и in some people смягчают утверждение. Остальные варианты категоричны.',
        },
        {
          id: 'e3',
          type: 'gap',
          prompt: 'People ___ to spend more when they pay by card rather than in cash.',
          answers: ['tend'],
          hint: 'как правило, склонны',
          explanation: 'tend to + глагол — «обычно, как правило».',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: 'It would ___ that the email was never sent.',
          answers: ['appear', 'seem'],
          hint: 'судя по всему',
          explanation: 'It would appear / It would seem that… — очень мягкая формулировка.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'To some ___, the success of the project depends on the weather.',
          answers: ['extent'],
          hint: 'в некоторой степени',
        },
        {
          id: 'e6',
          type: 'order',
          prompt: 'Собери предложение: «Результаты, по-видимому, подтверждают нашу гипотезу».',
          answer: 'The results appear to confirm our hypothesis.',
          distractors: ['confirming', 'that'],
        },
        {
          id: 'e7',
          type: 'match',
          prompt: 'Сопоставь смягчающие слова с переводом.',
          pairs: [
            ['arguably', 'пожалуй, можно утверждать'],
            ['apparently', 'судя по всему'],
            ['somewhat', 'несколько, отчасти'],
            ['tentative', 'предварительный'],
            ['conclusive', 'окончательный, убедительный'],
          ],
        },
        {
          id: 'e8',
          type: 'listen',
          audio: 'Our survey suggests that customers tend to prefer shorter menus. However, the sample was relatively small, so we would not want to overgeneralize. A larger study might show a somewhat different picture.',
          prompt: 'How confident is the speaker about the results?',
          options: [
            'Completely certain about the results.',
            'Sure that the survey was a failure.',
            'Not interested in the results at all.',
            'Cautious: the results are interesting but not conclusive.',
          ],
          answer: 3,
        },
        {
          id: 'e9',
          type: 'dictation',
          audio: 'The evidence seems to point in a different direction.',
        },
        {
          id: 'e10',
          type: 'speak',
          phrase: 'This is arguably the most important decision of the year.',
          translation: 'Это, пожалуй, самое важное решение года.',
        },
        {
          id: 'e11',
          type: 'reading',
          title: 'Why scientists sound unsure',
          passage:
            "Journalists sometimes complain that scientists never give a straight answer. Ask a researcher whether a new diet works and you will hear something like: \"The evidence would seem to indicate a modest effect, at least in some groups.\" To a reader who wants a headline, this sounds like a lack of confidence. In fact, it is usually the opposite.\n\n" +
            "Careful researchers know how easy it is to overgeneralize. A study of three hundred students in one city tells us something, but not everything, about teenagers in general. Words like seem, tend and appear are not signs of weakness; they are a way of matching the strength of the claim to the strength of the data. A claim that goes beyond the evidence may be exciting, but it is rarely plausible for long.\n\n" +
            "Hedging also has a social function. In academic debate, a tentative tone leaves room for colleagues to disagree without anyone losing face. \"This interpretation is arguably incomplete\" invites discussion; \"This interpretation is wrong\" ends it.\n\n" +
            "Of course, hedging can be overdone. A paper in which every sentence contains might, possibly and to some extent becomes impossible to read, and the reader starts to wonder whether the author believes anything at all. The skill lies in hedging precisely: being firm where the data are conclusive and cautious where they are not.",
          questions: [
            {
              prompt: 'According to the text, why do scientists use hedging?',
              options: [
                'To make the strength of a claim match the strength of the evidence.',
                'Because they lack confidence in their work.',
                'To make their articles longer.',
                'Because journalists ask them to.',
              ],
              answer: 0,
            },
            {
              prompt: 'What social function of hedging is mentioned?',
              options: [
                'It helps scientists get more funding.',
                'It makes debates shorter.',
                'It allows people to disagree without losing face.',
                'It hides mistakes in the data.',
              ],
              answer: 2,
            },
            {
              prompt: 'What is the problem with too much hedging?',
              options: [
                'It makes claims sound too aggressive.',
                'The reader may doubt that the author believes anything.',
                'It is not allowed in academic journals.',
                'It is only used by journalists.',
              ],
              answer: 1,
            },
          ],
        },
        {
          id: 'e12',
          type: 'choice',
          prompt: 'Which word does NOT soften a statement?',
          options: ['arguably', 'apparently', 'undoubtedly', 'relatively'],
          answer: 2,
          explanation: 'undoubtedly — «несомненно», это усиление, а не смягчение.',
        },
      ],
      summary: [
        'seem / appear / tend + to + глагол; It seems / It would appear that…',
        'Смягчают модальные (may, might, could), наречия (arguably, apparently, relatively, somewhat) и фразы (to some extent, the data suggest).',
        'Хеджирование — признак аккуратности, а не неуверенности. Но не больше одного-двух смягчителей на предложение.',
      ],
    },
    {
      id: 'c1-u4-l3',
      title: 'Negotiations and business English',
      topic: 'Hedging in negotiations',
      grammarRef: 'hedging',
      theory:
        "В переговорах хеджирование превращается в дипломатию. Прямая русская фраза «Это слишком дорого, нам не подходит» по-английски звучит почти грубо. Носители смягчают её несколькими способами одновременно.\n\n" +
        "**1. Прошедшее время и длительная форма для дистанции:** We were hoping for a lower price. I was wondering if you could… — это не прошлое, а вежливость.\n\n" +
        "**2. Модальные и условные:** That would be difficult for us. Would it be possible to…? We might be able to…\n\n" +
        "**3. Отрицание с «смягчённым» прилагательным:** not quite what we expected, not ideal, not entirely convinced вместо bad или wrong.\n\n" +
        "**4. Слова-подушки:** I'm afraid…, To be honest…, a little, slightly, a bit.\n\n" +
        "**5. Отрицательные вопросы как предложение:** Wouldn't it make sense to sign for two years? — это мягкое предложение, а не вопрос.\n\n" +
        "Сравни: «Your price is too high.» → «I'm afraid that's slightly above our budget.»\n\n" +
        "**Типичная ошибка:** переносить русскую прямоту и повелительное наклонение: «Give us a discount» вместо «Would you be able to offer a discount?» Ещё одна ловушка — must и have to по отношению к партнёру: «You must reduce the price» звучит как приказ.",
      examples: [
        ['We were hoping you could deliver by the end of May.', 'Мы рассчитывали, что вы сможете поставить товар к концу мая.'],
        ['I\'m afraid that\'s slightly above our budget.', 'Боюсь, это немного превышает наш бюджет.'],
        ['Would it be possible to extend the deadline?', 'Можно ли продлить срок?'],
        ['Wouldn\'t it make sense to start with a pilot project?', 'Может быть, разумнее начать с пилотного проекта?'],
        ['We might be able to meet you halfway on the price.', 'Возможно, мы сможем пойти вам навстречу по цене.'],
        ['To be honest, the terms are not quite what we expected.', 'Честно говоря, условия не совсем такие, как мы ожидали.'],
      ],
      vocab: [
        { word: 'to negotiate', ipa: '/tə nɪˈɡoʊʃieɪt/', translation: 'вести переговоры, договариваться', example: 'We negotiated a better price for the second year.' },
        { word: 'concession', ipa: '/kənˈseʃən/', translation: 'уступка', example: 'Both sides had to make concessions.' },
        { word: 'compromise', ipa: '/ˈkɑːmprəmaɪz/', translation: 'компромисс', example: 'After two hours, we finally reached a compromise.' },
        { word: 'leverage', ipa: '/ˈlevərɪdʒ/', translation: 'рычаг давления, преимущество', example: 'A competing offer gives us some leverage.' },
        { word: 'counteroffer', ipa: '/ˈkaʊntərˌɔːfər/', translation: 'встречное предложение', example: 'They rejected our counteroffer.' },
        { word: 'terms', ipa: '/tɜːrmz/', translation: 'условия (договора)', example: 'Please read the terms carefully before signing.' },
        { word: 'bottom line', ipa: '/ˈbɑːtəm laɪn/', translation: 'минимально приемлемые условия; итог', example: 'Our bottom line is a two-year contract.' },
        { word: 'deal-breaker', ipa: '/ˈdiːl ˌbreɪkər/', translation: 'неприемлемое условие, срывающее сделку', example: 'A six-month delay would be a deal-breaker for us.' },
        { word: 'win-win', ipa: '/ˌwɪn ˈwɪn/', translation: 'взаимовыгодный', example: 'We\'re looking for a win-win solution.' },
        { word: 'stakeholder', ipa: '/ˈsteɪkhoʊldər/', translation: 'заинтересованная сторона', example: 'All stakeholders were invited to the meeting.' },
        { word: 'to meet halfway', ipa: '/tə miːt ˌhæfˈweɪ/', translation: 'пойти навстречу, найти середину', example: 'If you lower the price, we can meet you halfway on delivery.' },
        { word: 'to put on hold', ipa: '/tə pʊt ɑːn hoʊld/', translation: 'приостановить, отложить', example: 'The project has been put on hold until spring.' },
      ],
      dialogue: {
        title: 'A supplier meeting',
        context: 'Закупщица Ирина обсуждает условия поставки с представителем поставщика Карлосом.',
        lines: [
          { speaker: 'Carlos', text: 'So, as discussed, the price would be forty dollars per unit.', translation: 'Итак, как мы обсуждали, цена составит сорок долларов за единицу.' },
          { speaker: 'Irina', text: 'I\'m afraid that\'s slightly above what we had in mind. We were hoping for something closer to thirty-five.', translation: 'Боюсь, это несколько выше, чем мы рассчитывали. Мы надеялись на что-то ближе к тридцати пяти.' },
          { speaker: 'Carlos', text: 'Thirty-five would be difficult for us, to be honest. Our costs have gone up.', translation: 'Честно говоря, тридцать пять — для нас сложно. Наши издержки выросли.' },
          { speaker: 'Irina', text: 'I understand. Would it be possible to lower the price if we signed for two years?', translation: 'Понимаю. А можно ли снизить цену, если мы подпишем договор на два года?' },
          { speaker: 'Carlos', text: 'That might give us some room. We could perhaps go down to thirty-seven.', translation: 'Это может дать нам некоторый простор. Возможно, мы могли бы опуститься до тридцати семи.' },
          { speaker: 'Irina', text: 'That sounds more reasonable. And wouldn\'t it make sense to include free delivery as well?', translation: 'Это уже разумнее. А не логично ли было бы включить ещё и бесплатную доставку?' },
          { speaker: 'Carlos', text: 'I\'d need to check with my manager, but I think we can meet you halfway on that.', translation: 'Мне нужно уточнить у руководителя, но думаю, в этом мы можем пойти вам навстречу.' },
          { speaker: 'Irina', text: 'Great. It sounds like we\'re close to a win-win deal.', translation: 'Отлично. Похоже, мы близки к взаимовыгодной сделке.' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'Which is the most diplomatic way to reject a price?',
          options: [
            'Your price is too high.',
            'That price is unacceptable.',
            'You must lower the price.',
            'I\'m afraid that\'s a little above our budget.',
          ],
          answer: 3,
          explanation: 'I\'m afraid и a little смягчают отказ; остальные варианты звучат резко.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'In a negotiation, «We were hoping for a faster delivery» refers to…',
          options: [
            'a hope the speaker had last year',
            'the speaker\'s current wish, expressed politely',
            'a delivery that has already arrived',
            'a promise the speaker made',
          ],
          answer: 1,
          explanation: 'Прошедшее длительное здесь создаёт вежливую дистанцию; речь о желании сейчас.',
        },
        {
          id: 'e3',
          type: 'gap',
          prompt: 'Would it be ___ to move the meeting to Thursday?',
          answers: ['possible', 'okay', 'OK', 'all right'],
          hint: 'возможно',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: 'A delay of six months would be a deal-___ for us, I\'m afraid.',
          answers: ['breaker'],
          hint: 'условие, срывающее сделку',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'If you cover delivery, we can meet you ___ on the price.',
          answers: ['halfway'],
          hint: 'пойти навстречу',
        },
        {
          id: 'e6',
          type: 'order',
          prompt: 'Собери вежливую фразу: «Мы надеялись на более выгодные условия».',
          answer: 'We were hoping for slightly better terms.',
          distractors: ['are', 'must'],
        },
        {
          id: 'e7',
          type: 'match',
          prompt: 'Сопоставь термины с определениями.',
          pairs: [
            ['concession', 'something you give up to reach an agreement'],
            ['counteroffer', 'an offer made in reply to another offer'],
            ['leverage', 'an advantage that gives you power in a deal'],
            ['stakeholder', 'a person with an interest in a project'],
            ['bottom line', 'the minimum you are prepared to accept'],
          ],
        },
        {
          id: 'e8',
          type: 'listen',
          audio: 'Thank you for the proposal. To be honest, the delivery terms are not quite what we expected. Would you be able to deliver in three weeks instead of six? If so, we might be able to accept the price as it is.',
          prompt: 'What is the speaker\'s main condition?',
          options: [
            'A lower price.',
            'A longer contract.',
            'Faster delivery.',
            'Free installation.',
          ],
          answer: 2,
        },
        {
          id: 'e9',
          type: 'dictation',
          audio: 'Wouldn\'t it make sense to start with a small order?',
        },
        {
          id: 'e10',
          type: 'speak',
          phrase: 'I\'m afraid that\'s slightly above our budget.',
          translation: 'Боюсь, это немного превышает наш бюджет.',
        },
        {
          id: 'e11',
          type: 'reading',
          title: 'The art of saying no without saying no',
          passage:
            "When Mariko Sato moved from Osaka to a logistics firm in Chicago, she expected the negotiations to be blunt. Americans, she had been told, say exactly what they think. Her first meeting proved otherwise. When she proposed a delivery schedule, the client smiled and said, \"That's an interesting idea. We might need to think about it a little more.\" Mariko left feeling optimistic. Two days later she learned that the proposal had been rejected.\n\n" +
            "What she had heard was a classic hedged refusal. In many business cultures, a flat no is seen as a threat to the relationship, so people wrap it in softer language: interesting, not quite, might, a little. The message is clear to insiders, but newcomers often take it literally.\n\n" +
            "Mariko began to keep a notebook of such phrases. \"I'm not entirely convinced\" meant she had failed to persuade. \"Let's put it on hold for now\" usually meant never. On the other hand, \"We could probably live with that\" was close to an enthusiastic yes.\n\n" +
            "After a year she had learned to use the same tools herself. Instead of telling a supplier that his price was too high, she would say she had been hoping for something slightly more competitive. She noticed that people made concessions more readily when they did not feel attacked. Hedging, she concluded, is not a way of hiding the truth; it is a way of delivering it so that the other side can still say yes later.",
          questions: [
            {
              prompt: 'What did the client\'s reply in the first meeting actually mean?',
              options: [
                'The client liked the proposal very much.',
                'The client needed a lower price.',
                'The proposal was rejected.',
                'The meeting would continue the next day.',
              ],
              answer: 2,
            },
            {
              prompt: 'According to Mariko\'s notebook, «We could probably live with that» meant…',
              options: [
                'almost a definite yes',
                'a polite refusal',
                'that the decision was postponed',
                'that the price was too high',
              ],
              answer: 0,
            },
            {
              prompt: 'What did Mariko notice when she started hedging herself?',
              options: [
                'Suppliers raised their prices.',
                'Meetings became much longer.',
                'Clients stopped trusting her.',
                'People made concessions more easily.',
              ],
              answer: 3,
            },
          ],
        },
        {
          id: 'e12',
          type: 'choice',
          prompt: '«Wouldn\'t it make sense to sign for two years?» is best understood as…',
          options: [
            'a refusal to sign',
            'a question about the meaning of the contract',
            'a polite suggestion to sign for two years',
            'a complaint about the contract',
          ],
          answer: 2,
          explanation: 'Отрицательный вопрос с would — мягкий способ что-то предложить.',
        },
      ],
      summary: [
        'Смягчай отказ: I\'m afraid…, not quite, slightly, a little; вместо приказа — Would it be possible…? Would you be able to…?',
        'We were hoping / I was wondering — вежливая дистанция, а не прошлое время по смыслу.',
        'Wouldn\'t it make sense to…? — мягкое предложение. Ключевые слова: concession, counteroffer, leverage, deal-breaker, meet halfway.',
      ],
    },
  ],
};

export default unit;
