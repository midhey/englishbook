import type { Unit } from '../../schema';

const unit: Unit = {
  id: 'c1-u6',
  title: 'Academic style. Академический стиль',
  description: 'Номинализация, связность текста и умение переключаться между формальным и неформальным регистром.',
  lessons: [
    {
      id: 'c1-u6-l1',
      title: 'Nominalization',
      topic: 'Nominalization',
      grammarRef: 'nominalisation',
      theory:
        "**Номинализация** — превращение глагола или прилагательного в существительное, чтобы сделать фразу компактнее и безличнее. Это главный приём академического и делового английского.\n\n" +
        "Сравни:\n" +
        "- Разговорно: Because prices rose sharply, people bought less.\n" +
        "- Академично: **The sharp rise in prices** led to **a fall in consumption**.\n\n" +
        "Что происходит: глагол (rose) становится существительным (rise), наречие (sharply) — прилагательным (sharp), а связь «потому что» передаёт глагол led to. Действие превращается в «предмет», о котором можно рассуждать.\n\n" +
        "**Частые модели:**\n" +
        "- decide → decision, fail → failure, refuse → refusal, expand → expansion, rely → reliance, consume → consumption;\n" +
        "- **предлоги после существительных:** an increase / a rise / a fall **in** prices, demand **for** housing, the impact **on** health, reliance **on** imports, the reduction **of / in** costs;\n" +
        "- подлежащее исходной фразы часто становится притяжательным или of-фразой: The government decided → the government's decision / the decision of the government.\n\n" +
        "**Зачем:** текст становится плотнее, объективнее, в нём легче связывать идеи (This expansion…, Such reliance…).\n\n" +
        "**Типичная ошибка русскоговорящих:** перебор. В русском официальном стиле мы привыкли к цепочкам вроде «осуществление проведения проверки». В английском длинные цепочки существительных (the implementation of the reduction of the consumption…) так же тяжелы. Хорошее правило: не больше двух номинализаций подряд и обязательно живой глагол (led to, resulted in, caused).",
      examples: [
        ['The rapid expansion of the city put pressure on schools.', 'Быстрый рост города создал нагрузку на школы.'],
        ['Their refusal to cooperate delayed the project.', 'Их отказ сотрудничать задержал проект.'],
        ['There has been a steady decline in newspaper sales.', 'Продажи газет стабильно снижаются.'],
        ['Our reliance on imported fuel is a serious weakness.', 'Наша зависимость от импортного топлива — серьёзная слабость.'],
        ['The adoption of the new system took two years.', 'Внедрение новой системы заняло два года.'],
        ['The failure of the talks surprised everyone.', 'Провал переговоров всех удивил.'],
      ],
      vocab: [
        { word: 'implementation', ipa: '/ˌɪmpləmenˈteɪʃən/', translation: 'внедрение, осуществление', example: 'The implementation of the plan begins in March.' },
        { word: 'assessment', ipa: '/əˈsesmənt/', translation: 'оценка', example: 'An independent assessment of the risks is needed.' },
        { word: 'reduction', ipa: '/rɪˈdʌkʃən/', translation: 'сокращение, снижение', example: 'The policy led to a reduction in waste.' },
        { word: 'emergence', ipa: '/ɪˈmɜːrdʒəns/', translation: 'появление, возникновение', example: 'The emergence of smartphones changed photography.' },
        { word: 'reliance', ipa: '/rɪˈlaɪəns/', translation: 'зависимость, опора', example: 'Reliance on a single supplier is risky.' },
        { word: 'acquisition', ipa: '/ˌækwɪˈzɪʃən/', translation: 'приобретение; освоение', example: 'Children\'s acquisition of language is remarkably fast.' },
        { word: 'expansion', ipa: '/ɪkˈspænʃən/', translation: 'расширение, рост', example: 'The company\'s expansion into Asia was slow.' },
        { word: 'consumption', ipa: '/kənˈsʌmpʃən/', translation: 'потребление', example: 'Energy consumption peaks in winter.' },
        { word: 'adoption', ipa: '/əˈdɑːpʃən/', translation: 'принятие, внедрение', example: 'The adoption of electric buses cut emissions.' },
        { word: 'refusal', ipa: '/rɪˈfjuːzəl/', translation: 'отказ', example: 'His refusal to apologize made things worse.' },
        { word: 'decline', ipa: '/dɪˈklaɪn/', translation: 'спад, снижение', example: 'The town\'s decline began when the mine closed.' },
      ],
      dialogue: {
        title: 'Rewriting a paragraph',
        context: 'Преподаватель академического письма Хелен помогает студенту Юки переписать абзац курсовой.',
        lines: [
          { speaker: 'Helen', text: 'Read me your first sentence, Yuki.', translation: 'Прочитай мне первое предложение, Юки.' },
          { speaker: 'Yuki', text: '«Because the city expanded quickly, the schools couldn\'t cope.»', translation: '«Поскольку город быстро разрастался, школы не справлялись».' },
          { speaker: 'Helen', text: 'Good content, but quite conversational. Can you turn «expanded quickly» into a noun phrase?', translation: 'По содержанию хорошо, но звучит разговорно. Можешь превратить «expanded quickly» в именную группу?' },
          { speaker: 'Yuki', text: '«The quick expansion of the city»? Maybe «rapid expansion»?', translation: '«The quick expansion of the city»? Может, «rapid expansion»?' },
          { speaker: 'Helen', text: '«Rapid» is more academic. Now link it with a verb instead of «because».', translation: '«Rapid» звучит академичнее. Теперь свяжи это глаголом вместо «because».' },
          { speaker: 'Yuki', text: '«The rapid expansion of the city put enormous pressure on local schools.»', translation: '«Быстрый рост города создал огромную нагрузку на местные школы».' },
          { speaker: 'Helen', text: 'Excellent. Just don\'t overdo it: one or two nouns like that per sentence is plenty.', translation: 'Отлично. Только не перестарайся: одной-двух таких конструкций в предложении вполне достаточно.' },
          { speaker: 'Yuki', text: 'Got it. No more «the implementation of the reduction of consumption».', translation: 'Понял. Никаких больше «осуществлений сокращения потребления».' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'Choose the correct nominalization: «The company decided to close the factory.» → «The company\'s ___ to close the factory…»',
          options: ['deciding', 'decisive', 'decision', 'decide'],
          answer: 2,
          explanation: 'decide → decision (существительное).',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'There was a dramatic increase ___ the number of applications.',
          options: ['of', 'in', 'for', 'on'],
          answer: 1,
          explanation: 'an increase / a rise / a fall in something.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Which version is the most natural academic style?',
          options: [
            'Because people used less energy, bills went down.',
            'The implementation of the reduction of the consumption of energy happened.',
            'A reduction in energy consumption led to lower bills.',
            'Energy, people used less of it, so the bills were lower.',
          ],
          answer: 2,
          explanation: 'Одна-две номинализации и живой глагол led to; второй вариант — перегруженная цепочка.',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: 'Their ___ to sign the agreement surprised everyone.',
          answers: ['refusal'],
          hint: 'refuse → существительное',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'The country\'s heavy reliance ___ tourism makes it vulnerable.',
          answers: ['on', 'upon'],
          hint: 'предлог',
          explanation: 'rely on → reliance on.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'The rapid ___ of the city created a housing shortage.',
          answers: ['expansion', 'growth'],
          hint: 'expand → существительное',
        },
        {
          id: 'e7',
          type: 'order',
          prompt: 'Собери предложение: «Провал переговоров привёл к забастовке».',
          answer: 'The failure of the talks led to a strike.',
          distractors: ['failed', 'because'],
        },
        {
          id: 'e8',
          type: 'match',
          prompt: 'Сопоставь глагол с существительным.',
          pairs: [
            ['emerge', 'emergence'],
            ['acquire', 'acquisition'],
            ['consume', 'consumption'],
            ['assess', 'assessment'],
            ['adopt', 'adoption'],
            ['implement', 'implementation'],
          ],
        },
        {
          id: 'e9',
          type: 'listen',
          audio: 'The report found that the emergence of online shopping has led to a steady decline in visits to the city center. As a result, the council is planning a reduction in parking fees and the expansion of the weekend market.',
          prompt: 'What is the council planning to do?',
          options: [
            'Close the weekend market.',
            'Raise parking fees.',
            'Ban online shopping.',
            'Lower parking fees and enlarge the market.',
          ],
          answer: 3,
        },
        {
          id: 'e10',
          type: 'dictation',
          audio: 'The adoption of the new system took nearly two years.',
        },
        {
          id: 'e11',
          type: 'speak',
          phrase: 'The sharp rise in prices led to a fall in demand.',
          translation: 'Резкий рост цен привёл к падению спроса.',
        },
        {
          id: 'e12',
          type: 'reading',
          title: 'Two versions of the same story',
          passage:
            "Read the following two descriptions of the same event.\n\n" +
            "Version one: \"The town council decided to close the old library because fewer people were visiting it and it cost too much to heat. Lots of residents were angry and they protested, so the council changed its mind.\"\n\n" +
            "Version two: \"The council's decision to close the library followed a steady decline in visitor numbers and a sharp rise in heating costs. Strong opposition from residents, however, led to a reversal of the decision.\"\n\n" +
            "Both versions contain the same facts, yet they feel very different. The first tells a story about people doing things: the council decided, residents protested. The second turns those actions into nouns, such as decision, decline, rise, opposition and reversal, and then connects the nouns with verbs like followed and led to. The result is shorter, more impersonal and easier to build on: a writer can now continue with \"This reversal shows…\" and analyze the event rather than simply narrate it.\n\n" +
            "That is why nominalization dominates reports and academic papers. It does, however, have a cost. Version two hides who did what. We no longer see the angry residents; we see \"opposition\". In a story or a personal email, version one is clearly better. Good writers choose deliberately, depending on whether they want to tell or to analyze.",
          questions: [
            {
              prompt: 'What is the main difference between the two versions?',
              options: [
                'Version two contains more facts.',
                'Version two expresses actions mainly through nouns.',
                'Version one is more impersonal.',
                'Version one is longer because it uses more nouns.',
              ],
              answer: 1,
            },
            {
              prompt: 'According to the text, what is a disadvantage of nominalization?',
              options: [
                'It can hide who performed an action.',
                'It makes texts much longer.',
                'It is grammatically incorrect in reports.',
                'It cannot be used with linking verbs.',
              ],
              answer: 0,
            },
            {
              prompt: 'When is version one the better choice, in the author\'s view?',
              options: [
                'In a scientific paper.',
                'In an official report.',
                'In a story or personal email.',
                'In a council document.',
              ],
              answer: 2,
            },
          ],
        },
      ],
      summary: [
        'Номинализация: глагол → существительное (decide → decision, expand → expansion), наречие → прилагательное (sharply → sharp).',
        'Запомни предлоги: a rise / fall / increase in, demand for, impact on, reliance on.',
        'Связывай существительные живыми глаголами (led to, resulted in) и не строй длинных цепочек из существительных.',
      ],
    },
    {
      id: 'c1-u6-l2',
      title: 'Cohesion: whereas, nonetheless',
      topic: 'Linking words',
      grammarRef: 'linking-words',
      theory:
        "**Связность** (cohesion) — это то, что превращает набор предложений в текст. В академическом английском для этого есть набор более формальных связок, чем but, so и also.\n\n" +
        "**Контраст:**\n" +
        "- **whereas / while** — сравнение двух фактов **внутри одного предложения**: Tom prefers cities, whereas his sister loves the countryside.\n" +
        "- **nonetheless / nevertheless** — «тем не менее», обычно начинают **новое предложение** или стоят после точки с запятой: The plan was risky. Nonetheless, it worked.\n" +
        "- **conversely** — «и наоборот».\n\n" +
        "**Уступка:** **admittedly** (надо признать), **albeit** (хотя и) — только с прилагательным, наречием или существительным, без полного предложения: a small, albeit important, change.\n\n" +
        "**Следствие:** **consequently, hence, thus, thereby.** Hence часто стоит без глагола: The roads were icy; hence the delay. Thereby + -ing: He sold his shares, thereby losing control.\n\n" +
        "**Добавление:** furthermore, moreover. **Отсылка:** the former / the latter (первое / второе из двух).\n\n" +
        "**Типичные ошибки русскоговорящих:**\n" +
        "- «Whereas» после точки в роли «однако». Неверно: The first test was easy. Whereas the second was hard. Верно: The first test was easy, whereas the second was hard.\n" +
        "- «Albeit he was tired» — после albeit не ставят подлежащее с глаголом; нужно although he was tired.\n" +
        "- «Hence» в значении «отсюда» требует логической связи, а не просто следования во времени.",
      examples: [
        ['Some students learn best by reading, whereas others need to practice.', 'Одни студенты лучше учатся по книгам, а другим нужна практика.'],
        ['The results were disappointing. Nonetheless, the team kept going.', 'Результаты разочаровали. Тем не менее команда продолжила работу.'],
        ['The project was a success, albeit a costly one.', 'Проект удался, хотя и обошёлся дорого.'],
        ['Admittedly, the evidence is limited.', 'Надо признать, данных немного.'],
        ['The bridge was closed; hence the long queues.', 'Мост закрыли — отсюда и длинные пробки.'],
        ['Paris and Rome are both lovely, but I prefer the latter.', 'Париж и Рим прекрасны, но мне больше нравится второй.'],
        ['She moved abroad, thereby losing touch with old friends.', 'Она уехала за границу и тем самым потеряла связь со старыми друзьями.'],
      ],
      vocab: [
        { word: 'whereas', ipa: '/werˈæz/', translation: 'тогда как, в то время как', example: 'I love winter, whereas my brother hates it.' },
        { word: 'nonetheless', ipa: '/ˌnʌnðəˈles/', translation: 'тем не менее', example: 'It was raining. Nonetheless, the match went ahead.' },
        { word: 'conversely', ipa: '/kənˈvɜːrsli/', translation: 'и наоборот', example: 'Prices rise when supply falls; conversely, they drop when supply grows.' },
        { word: 'albeit', ipa: '/ɔːlˈbiːɪt/', translation: 'хотя и', example: 'He agreed, albeit reluctantly.' },
        { word: 'hence', ipa: '/hens/', translation: 'отсюда, следовательно', example: 'The software is new; hence the occasional bugs.' },
        { word: 'thereby', ipa: '/ˌðerˈbaɪ/', translation: 'тем самым', example: 'They cut costs, thereby saving the company.' },
        { word: 'admittedly', ipa: '/ədˈmɪtɪdli/', translation: 'надо признать', example: 'Admittedly, the hotel was not cheap.' },
        { word: 'the former', ipa: '/ðə ˈfɔːrmər/', translation: 'первый (из двух упомянутых)', example: 'Of tea and coffee, I prefer the former.' },
        { word: 'the latter', ipa: '/ðə ˈlætər/', translation: 'последний, второй (из двух)', example: 'Of the two options, the latter is cheaper.' },
        { word: 'furthermore', ipa: '/ˈfɜːrðərmɔːr/', translation: 'кроме того, более того', example: 'Furthermore, the plan has the support of local residents.' },
        { word: 'consequently', ipa: '/ˈkɑːnsəkwentli/', translation: 'следовательно, в результате', example: 'He missed the bus and consequently arrived late.' },
        { word: 'notwithstanding', ipa: '/ˌnɑːtwɪθˈstændɪŋ/', translation: 'несмотря на', example: 'Notwithstanding the cost, the project went ahead.' },
      ],
      dialogue: {
        title: 'Comparing two cities',
        context: 'Отрывок из студенческого эссе о жизни в двух городах. Текст без реплик.',
        lines: [
          { speaker: '', text: 'Both Lisbon and Oslo regularly appear on lists of the most livable cities in Europe.', translation: 'И Лиссабон, и Осло регулярно попадают в списки самых комфортных для жизни городов Европы.' },
          { speaker: '', text: 'The former attracts residents with its mild climate, whereas the latter is known for its high salaries.', translation: 'Первый привлекает жителей мягким климатом, тогда как второй известен высокими зарплатами.' },
          { speaker: '', text: 'Admittedly, housing in Oslo is expensive. Nonetheless, many young professionals choose to move there.', translation: 'Надо признать, жильё в Осло дорогое. Тем не менее многие молодые специалисты переезжают туда.' },
          { speaker: '', text: 'Lisbon, conversely, offers lower costs but fewer well-paid jobs.', translation: 'Лиссабон, наоборот, предлагает более низкие расходы, но меньше хорошо оплачиваемой работы.' },
          { speaker: '', text: 'Furthermore, Lisbon has become popular with remote workers, thereby pushing up rents in the center.', translation: 'Кроме того, Лиссабон стал популярен у удалёнщиков, тем самым подняв арендную плату в центре.' },
          { speaker: '', text: 'Hence the growing debate about whether the city is still affordable for local families.', translation: 'Отсюда и растущий спор о том, по карману ли город местным семьям.' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'Which sentence is correct?',
          options: [
            'The first exam was easy. Whereas the second was very hard.',
            'The first exam was easy, whereas the second was very hard.',
            'The first exam was easy, nonetheless the second was very hard.',
            'The first exam was easy, albeit the second was very hard.',
          ],
          answer: 1,
          explanation: 'whereas соединяет две части внутри одного предложения. Albeit не вводит полное предложение.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'The plan was risky and expensive. ___, the board approved it.',
          options: ['Whereas', 'Albeit', 'Hence', 'Nonetheless'],
          answer: 3,
          explanation: 'Контраст между предложениями: Nonetheless — «тем не менее».',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Which sentence uses «albeit» correctly?',
          options: [
            'She accepted the offer, albeit with some hesitation.',
            'She accepted the offer, albeit she hesitated.',
            'Albeit she hesitated, she accepted the offer.',
            'She accepted the offer albeit.',
          ],
          answer: 0,
          explanation: 'После albeit — не полное предложение, а слово или фраза: albeit with some hesitation.',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: 'The roads were blocked by snow; ___ the delay.',
          answers: ['hence'],
          hint: 'отсюда (и)',
          explanation: 'hence + существительное без глагола: hence the delay.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'He invested in new machines, ___ doubling the factory\'s output.',
          answers: ['thereby', 'thus'],
          hint: 'тем самым',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'We considered buying a house or renting an apartment, and in the end chose the ___: renting gave us more freedom.',
          answers: ['latter'],
          hint: 'второй из двух вариантов',
        },
        {
          id: 'e7',
          type: 'order',
          prompt: 'Собери предложение: «Надо признать, у исследования есть ограничения».',
          answer: 'Admittedly, the study has some limitations.',
          distractors: ['whereas', 'had'],
        },
        {
          id: 'e8',
          type: 'match',
          prompt: 'Сопоставь связку с функцией.',
          pairs: [
            ['whereas', 'contrast within one sentence'],
            ['furthermore', 'adding a point'],
            ['consequently', 'showing a result'],
            ['admittedly', 'conceding a point'],
            ['conversely', 'stating the opposite relationship'],
          ],
        },
        {
          id: 'e9',
          type: 'listen',
          audio: 'Our survey compared two groups of students. The first group studied in the morning, whereas the second studied late at night. Admittedly, the sample was small. Nonetheless, the morning group scored noticeably higher on the final test.',
          prompt: 'What was the main finding of the survey?',
          options: [
            'Both groups got similar results.',
            'Students who studied in the morning did better.',
            'Students who studied at night did better.',
            'The survey had too few participants to give any result.',
          ],
          answer: 1,
        },
        {
          id: 'e10',
          type: 'dictation',
          audio: 'The project succeeded, albeit more slowly than expected.',
        },
        {
          id: 'e11',
          type: 'speak',
          phrase: 'The evidence is limited. Nonetheless, the trend is clear.',
          translation: 'Данных немного. Тем не менее тенденция очевидна.',
        },
        {
          id: 'e12',
          type: 'reading',
          title: 'Paper or screen?',
          passage:
            "Few debates in education are as persistent as the one about reading on paper versus reading on screens. Supporters of digital textbooks point to their low cost and convenience, whereas defenders of print argue that paper leads to deeper understanding.\n\n" +
            "Research offers a mixed picture. Several studies have found that students remember the main ideas of a short text equally well in either format. Conversely, when the texts are long and complex, readers on paper tend to perform slightly better. The reasons are not fully understood. One explanation is that screens encourage quick scanning, thereby reducing the attention given to difficult passages. Another is that the physical sense of where we are in a book helps us organize information in memory.\n\n" +
            "Admittedly, most of this research was carried out before today's students, who have read on screens since childhood, entered university. Furthermore, digital tools continue to improve: note-taking, search and adjustable fonts can help many readers, particularly those with visual difficulties. Nonetheless, the evidence so far suggests that print still has an advantage, albeit a modest one, for demanding academic reading.\n\n" +
            "Many universities have consequently chosen a mixed approach. Short articles and reference materials are offered digitally, while core textbooks remain available in print. The former saves money; the latter supports the kind of slow, careful reading that complex subjects require.",
          questions: [
            {
              prompt: 'According to the research, when does paper seem to have an advantage?',
              options: [
                'When the text is short and simple.',
                'When students need to search for words.',
                'When the text is long and complex.',
                'When students read for pleasure.',
              ],
              answer: 2,
            },
            {
              prompt: 'Why does the author say «Admittedly, most of this research was carried out before…»?',
              options: [
                'To show that the research may not fully apply to today\'s students.',
                'To prove that screens are better than paper.',
                'To criticize universities for using print.',
                'To explain how digital textbooks are produced.',
              ],
              answer: 0,
            },
            {
              prompt: 'In the last paragraph, what does «the latter» refer to?',
              options: [
                'Short articles.',
                'Digital reference materials.',
                'The mixed approach.',
                'Printed core textbooks.',
              ],
              answer: 3,
            },
          ],
        },
      ],
      summary: [
        'whereas / while — контраст внутри одного предложения; nonetheless / nevertheless — между предложениями.',
        'albeit + слово или фраза (albeit slowly), но не полное предложение; hence + существительное (hence the delay); thereby + -ing.',
        'the former / the latter — первый и второй из двух; admittedly — уступка, furthermore — добавление, consequently — следствие.',
      ],
    },
    {
      id: 'c1-u6-l3',
      title: 'Register: formal and informal',
      topic: 'Register',
      grammarRef: 'register',
      theory:
        "**Регистр** — степень формальности речи. Одну и ту же мысль можно выразить совсем по-разному в сообщении другу, в письме в банк и в научной статье. Ошибка в регистре не грамматическая, но заметная: слишком официальный тон с друзьями звучит холодно или смешно, слишком разговорный в деловом письме — неуважительно.\n\n" +
        "**Чем отличается формальный английский:**\n" +
        "- **лексика:** однословные глаголы латинского происхождения вместо фразовых: ask for → **request**, find out → **ascertain / discover**, get → **obtain**, need → **require**, help → **assist**, buy → **purchase**, start → **commence**, enough → **sufficient**;\n" +
        "- **без сокращений:** I am unable to attend, а не I can't come;\n" +
        "- **пассив и безличные конструкции:** It has been decided that…, Payment is required…;\n" +
        "- **формальные предлоги и связки:** regarding, prior to, subsequently, in accordance with.\n\n" +
        "**Неформальный:** фразовые глаголы, сокращения, короткие предложения, разговорные слова (stuff, a bit, pretty good), прямое обращение.\n\n" +
        "**Типичная ошибка русскоговорящих** — смешивание регистров в одном тексте: «Dear Sir, I wanna request some info regarding your stuff». Ещё одна — чрезмерная формальность там, где носитель пишет просто: в рабочей переписке с коллегами «Hi Sam, could you send me the file?» звучит нормально, а «I would be grateful if you could kindly provide the file» — сухо.\n\n" +
        "Совет: перед письмом подумай, кому пишешь, и выдерживай один регистр от приветствия до подписи.",
      examples: [
        ['I am writing to request further information.', 'Пишу, чтобы запросить дополнительную информацию.'],
        ['Could you let me know a bit more?', 'Можешь рассказать подробнее?'],
        ['Customers are required to present a receipt.', 'Покупатели обязаны предъявить чек.'],
        ['You need to show your receipt.', 'Нужно показать чек.'],
        ['Prior to the meeting, please read the attached report.', 'Перед встречей, пожалуйста, ознакомьтесь с приложенным отчётом.'],
        ['The concert will commence at eight o\'clock.', 'Концерт начнётся в восемь часов.'],
      ],
      vocab: [
        { word: 'to request', ipa: '/tə rɪˈkwest/', translation: 'запрашивать, просить (офиц.)', example: 'Guests may request a late checkout.' },
        { word: 'to assist', ipa: '/tu əˈsɪst/', translation: 'помогать, содействовать (офиц.)', example: 'Our staff will be happy to assist you.' },
        { word: 'to obtain', ipa: '/tu əbˈteɪn/', translation: 'получать (офиц.)', example: 'You must obtain a permit before building.' },
        { word: 'to require', ipa: '/tə rɪˈkwaɪər/', translation: 'требовать; нуждаться', example: 'The job requires excellent English.' },
        { word: 'sufficient', ipa: '/səˈfɪʃənt/', translation: 'достаточный', example: 'There was not sufficient evidence to continue.' },
        { word: 'to purchase', ipa: '/tə ˈpɜːrtʃəs/', translation: 'приобретать, покупать (офиц.)', example: 'Tickets can be purchased online.' },
        { word: 'to commence', ipa: '/tə kəˈmens/', translation: 'начинаться (офиц.)', example: 'Construction will commence in June.' },
        { word: 'to inquire', ipa: '/tu ɪnˈkwaɪər/', translation: 'осведомляться, наводить справки', example: 'I am writing to inquire about the position.' },
        { word: 'regarding', ipa: '/rɪˈɡɑːrdɪŋ/', translation: 'относительно, касательно', example: 'I have a question regarding my order.' },
        { word: 'prior to', ipa: '/ˈpraɪər tuː/', translation: 'до, перед (офиц.)', example: 'Please arrive prior to the start of the exam.' },
        { word: 'subsequently', ipa: '/ˈsʌbsɪkwəntli/', translation: 'впоследствии, затем', example: 'He was arrested and subsequently released.' },
        { word: 'to touch base', ipa: '/tə tʌtʃ beɪs/', translation: 'связаться, сверить информацию (разг.)', example: 'Let\'s touch base next week about the project.' },
      ],
      dialogue: {
        title: 'Two emails, one request',
        context: 'Даниэла пишет два письма об одном и том же: другу и в отдел кадров. Текст без реплик.',
        lines: [
          { speaker: '', text: 'Hi Leo! Quick question — do you know when the new course starts? I\'d love to sign up.', translation: 'Привет, Лео! Быстрый вопрос: не знаешь, когда начинается новый курс? Очень хочу записаться.' },
          { speaker: '', text: 'Also, do I need to bring anything? Let me know. Cheers, Dani', translation: 'И ещё — нужно что-то с собой брать? Напиши. Пока, Дани' },
          { speaker: '', text: 'Dear Ms. Harper, I am writing to inquire about the leadership training program.', translation: 'Уважаемая г-жа Харпер, пишу, чтобы узнать о программе обучения руководителей.' },
          { speaker: '', text: 'I would be grateful if you could inform me when the course is due to commence.', translation: 'Буду признательна, если вы сообщите, когда начинается курс.' },
          { speaker: '', text: 'I would also like to know whether participants are required to obtain any materials prior to the first session.', translation: 'Также хотела бы узнать, нужно ли участникам приобрести какие-либо материалы до первого занятия.' },
          { speaker: '', text: 'Thank you in advance for your assistance. Yours sincerely, Daniela Ruiz', translation: 'Заранее благодарю за помощь. С уважением, Даниэла Руис' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'Which word is the most formal equivalent of «buy»?',
          options: ['get', 'purchase', 'pick up', 'grab'],
          answer: 1,
          explanation: 'purchase — формальный синоним buy.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'Which opening is appropriate for an email to a company you have never contacted?',
          options: [
            'Hey guys, what\'s up?',
            'Hi there, quick question.',
            'Yo, I need some info.',
            'Dear Sir or Madam, I am writing to inquire about your services.',
          ],
          answer: 3,
          explanation: 'Незнакомому адресату пишут формально: Dear Sir or Madam, I am writing to…',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Which sentence mixes registers inappropriately?',
          options: [
            'I am writing to request further details.',
            'Could you send me a few more details?',
            'I wanna request further details regarding your offer.',
            'Can you tell me a bit more about it?',
          ],
          answer: 2,
          explanation: 'Разговорное wanna рядом с формальными request и regarding — смешение регистров.',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: 'Visitors are ___ to show identification at the entrance.',
          answers: ['required', 'requested'],
          hint: 'обязаны (формально, глагол на r)',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'Please read the safety rules ___ to entering the laboratory.',
          answers: ['prior'],
          hint: 'перед (формально)',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'I am writing ___ the invoice you sent on Monday.',
          answers: ['regarding', 'concerning', 'about'],
          hint: 'относительно',
        },
        {
          id: 'e7',
          type: 'order',
          prompt: 'Собери формальное предложение: «Наши сотрудники будут рады вам помочь».',
          answer: 'Our staff will be happy to assist you.',
          distractors: ['help', 'gonna'],
        },
        {
          id: 'e8',
          type: 'match',
          prompt: 'Сопоставь разговорный вариант с формальным.',
          pairs: [
            ['find out', 'ascertain'],
            ['ask for', 'request'],
            ['start', 'commence'],
            ['enough', 'sufficient'],
            ['later', 'subsequently'],
            ['get', 'obtain'],
          ],
        },
        {
          id: 'e9',
          type: 'listen',
          audio: 'Good morning, ladies and gentlemen. Please note that boarding will commence in approximately ten minutes. Passengers are required to have their boarding passes and identification ready. Thank you for your cooperation.',
          prompt: 'Where are these words most likely spoken?',
          options: [
            'In a chat between two friends.',
            'In a voicemail to a family member.',
            'In an announcement at an airport.',
            'In a podcast about travel tips.',
          ],
          answer: 2,
        },
        {
          id: 'e10',
          type: 'dictation',
          audio: 'I am writing to inquire about the position.',
          alternatives: ['I am writing to enquire about the position.'],
        },
        {
          id: 'e11',
          type: 'speak',
          phrase: 'I would be grateful for any assistance you could provide.',
          translation: 'Буду благодарен за любую помощь, которую вы сможете оказать.',
        },
        {
          id: 'e12',
          type: 'reading',
          title: 'The email that went wrong',
          passage:
            "Kofi had just started an internship at a design agency in Toronto. Eager to make a good impression, he spent twenty minutes writing his first message to the team. It began, \"Dear Colleagues, I am writing to inform you that I have commenced my duties and would be grateful for any assistance you could provide regarding the procedures of the department.\"\n\n" +
            "The replies were friendly, but slightly puzzled. One designer answered simply, \"Hey Kofi, welcome aboard! Grab a coffee and come say hi.\" Another joked that she had not received such a formal email since she had applied for a mortgage.\n\n" +
            "Kofi was not wrong to be polite; he had simply chosen the wrong register. At his previous job, in a large bank, every internal message had followed strict conventions. In a small creative team, the same language sounded distant, almost as if he did not want to be part of the group.\n\n" +
            "A week later, however, he faced the opposite problem. Asked to email a major client about a delay, he wrote, \"Hi! Bad news, the designs are gonna be a bit late, sorry!\" His manager quickly rewrote it: \"Dear Ms. Chen, I regret to inform you that the final designs will be delivered on Thursday rather than Tuesday. We apologize for any inconvenience.\"\n\n" +
            "The lesson Kofi drew was simple: there is no single correct style. The right register depends on who is reading.",
          questions: [
            {
              prompt: 'Why did Kofi\'s first email seem strange to his colleagues?',
              options: [
                'It contained grammar mistakes.',
                'It was too formal for a small, relaxed team.',
                'It was too short and rude.',
                'It was sent to the wrong department.',
              ],
              answer: 1,
            },
            {
              prompt: 'What was wrong with his email to the client?',
              options: [
                'It was too informal for a business client.',
                'It did not mention the delay.',
                'It was written in a strict banking style.',
                'It was much too long.',
              ],
              answer: 0,
            },
            {
              prompt: 'What is the main idea of the text?',
              options: [
                'Formal emails are always safer.',
                'Informal language should be avoided at work.',
                'Banks and design agencies use the same style.',
                'The right style depends on the reader.',
              ],
              answer: 3,
            },
          ],
        },
      ],
      summary: [
        'Формальный регистр: однословные глаголы (request, obtain, assist, commence), без сокращений, пассив, regarding и prior to.',
        'Неформальный: фразовые глаголы, сокращения, короткие фразы, разговорные слова.',
        'Главное — не смешивать регистры в одном тексте и выбирать стиль по адресату.',
      ],
    },
  ],
};

export default unit;
