import type { Unit } from '../../schema';

const unit: Unit = {
  id: 'c1-u5',
  title: 'Lexis. Лексика продвинутого уровня',
  description: 'Коллокации, фразовые глаголы и идиомы — то, что делает речь по-настоящему естественной.',
  lessons: [
    {
      id: 'c1-u5-l1',
      title: 'Collocations',
      topic: 'Collocations',
      grammarRef: 'collocations',
      theory:
        "**Коллокация** — это привычное сочетание слов, которое носители используют автоматически. Грамматически можно сказать и по-другому, но звучать будет странно. Мы говорим heavy rain, а не strong rain; make a decision, а не do a decision.\n\n" +
        "Основные типы:\n" +
        "- **глагол + существительное:** draw a conclusion, pose a threat, reach a consensus, raise awareness, run a risk;\n" +
        "- **наречие + прилагательное:** bitterly disappointed, deeply concerned, fully aware, widely recognized;\n" +
        "- **прилагательное + существительное:** a heated debate, a sharp rise, a narrow escape;\n" +
        "- **существительное + предлог:** an increase in, a demand for, an impact on.\n\n" +
        "**Почему это трудно.** Русские сочетания не совпадают с английскими, и дословный перевод выдаёт иностранца:\n" +
        "- «принять решение» — make a decision (не take… — хотя в британском варианте take a decision встречается);\n" +
        "- «сделать вывод» — draw a conclusion, а не make;\n" +
        "- «проводить исследование» — do / carry out research, а не make;\n" +
        "- «сильно разочарован» — bitterly / deeply disappointed, а не strongly.\n\n" +
        "**Как учить.** Записывай не отдельные слова, а целые сочетания: не просто consensus, а reach a consensus. Обращай внимание, какой глагол и какое наречие стоят рядом со словом в текстах. Словари коллокаций (collocation dictionaries) показывают самые частые пары.\n\n" +
        "Удачная коллокация экономит слова: вместо «The prices went up very quickly and a lot» — «There was a sharp rise in prices».",
      examples: [
        ['The committee finally reached a consensus.', 'Комитет наконец пришёл к единому мнению.'],
        ['It\'s too early to draw any conclusions.', 'Делать какие-либо выводы пока рано.'],
        ['Rising sea levels pose a serious threat to coastal towns.', 'Повышение уровня моря представляет серьёзную угрозу для прибрежных городов.'],
        ['I was bitterly disappointed with the ending.', 'Концовка меня ужасно разочаровала.'],
        ['There has been a sharp rise in rents this year.', 'В этом году аренда резко подорожала.'],
        ['She is fully aware of the risks.', 'Она полностью осознаёт риски.'],
        ['The campaign aims to raise awareness of the problem.', 'Кампания призвана привлечь внимание к проблеме.'],
      ],
      vocab: [
        { word: 'to draw a conclusion', ipa: '/tə drɔː ə kənˈkluːʒən/', translation: 'сделать вывод', example: 'What conclusion can we draw from these figures?' },
        { word: 'to pose a threat', ipa: '/tə poʊz ə θret/', translation: 'представлять угрозу', example: 'The new virus poses a threat to local wildlife.' },
        { word: 'to reach a consensus', ipa: '/tə riːtʃ ə kənˈsensəs/', translation: 'прийти к единому мнению', example: 'The team failed to reach a consensus.' },
        { word: 'to raise awareness', ipa: '/tə reɪz əˈwernəs/', translation: 'привлекать внимание (к проблеме)', example: 'The festival helps raise awareness of mental health.' },
        { word: 'to run a risk', ipa: '/tə rʌn ə rɪsk/', translation: 'рисковать', example: 'If you skip the check, you run the risk of losing data.' },
        { word: 'to meet the demand', ipa: '/tə miːt ðə dɪˈmænd/', translation: 'удовлетворять спрос', example: 'The factory can barely meet the demand.' },
        { word: 'to bear a resemblance', ipa: '/tə ber ə rɪˈzembləns/', translation: 'иметь сходство', example: 'The new logo bears a striking resemblance to the old one.' },
        { word: 'bitterly disappointed', ipa: '/ˈbɪtərli ˌdɪsəˈpɔɪntɪd/', translation: 'горько разочарованный', example: 'The fans were bitterly disappointed by the result.' },
        { word: 'deeply concerned', ipa: '/ˈdiːpli kənˈsɜːrnd/', translation: 'глубоко обеспокоенный', example: 'Parents are deeply concerned about the changes.' },
        { word: 'fully aware', ipa: '/ˈfʊli əˈwer/', translation: 'полностью осознающий', example: 'I\'m fully aware of what this means.' },
        { word: 'widely recognized', ipa: '/ˈwaɪdli ˈrekəɡnaɪzd/', translation: 'широко признанный', example: 'She is widely recognized as an expert in the field.' },
        { word: 'a heated debate', ipa: '/ə ˈhiːtɪd dɪˈbeɪt/', translation: 'жаркий спор', example: 'The proposal sparked a heated debate.' },
        { word: 'a sharp rise', ipa: '/ə ʃɑːrp raɪz/', translation: 'резкий рост', example: 'Analysts expect a sharp rise in fuel prices.' },
      ],
      dialogue: {
        title: 'After the town meeting',
        context: 'Соседи Фатима и Рори обсуждают собрание жителей о строительстве новой дороги.',
        lines: [
          { speaker: 'Fatima', text: 'That was quite a heated debate, wasn\'t it?', translation: 'Ну и жаркий же был спор, правда?' },
          { speaker: 'Rory', text: 'It was. I\'m not sure we reached a consensus on anything.', translation: 'Да уж. Не уверен, что мы хоть в чём-то пришли к единому мнению.' },
          { speaker: 'Fatima', text: 'The council says the road will meet the growing demand for transport.', translation: 'Совет утверждает, что дорога удовлетворит растущий спрос на транспорт.' },
          { speaker: 'Rory', text: 'Maybe, but it also poses a real threat to the park.', translation: 'Может быть, но она к тому же представляет реальную угрозу для парка.' },
          { speaker: 'Fatima', text: 'I know. I\'m deeply concerned about the old oak trees.', translation: 'Знаю. Меня очень беспокоят старые дубы.' },
          { speaker: 'Rory', text: 'We should start a campaign to raise awareness before the final vote.', translation: 'Нам нужно начать кампанию, чтобы привлечь внимание к проблеме до окончательного голосования.' },
          { speaker: 'Fatima', text: 'Good idea. But we run the risk of being ignored if we only post online.', translation: 'Хорошая мысль. Но если будем писать только в интернете, рискуем, что нас проигнорируют.' },
          { speaker: 'Rory', text: 'Then let\'s print leaflets too. I\'d be bitterly disappointed if we didn\'t even try.', translation: 'Тогда напечатаем и листовки. Я был бы страшно разочарован, если бы мы даже не попытались.' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'From the survey results, we can ___ a clear conclusion.',
          options: ['make', 'do', 'draw', 'take'],
          answer: 2,
          explanation: 'Устойчивое сочетание: draw a conclusion.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'The players were ___ disappointed to lose in the final minute.',
          options: ['strongly', 'bitterly', 'heavily', 'highly'],
          answer: 1,
          explanation: 'С disappointed сочетаются bitterly и deeply; strongly, heavily, highly — нет.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Which sentence sounds natural?',
          options: [
            'We need to make more research.',
            'We need to do more research.',
            'We need to take more research.',
            'We need to pose more research.',
          ],
          answer: 1,
          explanation: 'Research — do или carry out, но не make.',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: 'After three hours of discussion, the board finally ___ a consensus.',
          answers: ['reached', 'achieved'],
          hint: 'пришёл к (единому мнению), прошедшее время',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'Air pollution ___ a serious threat to public health.',
          answers: ['poses', 'presents'],
          hint: 'представляет (угрозу), Present Simple; глагол на p',
          explanation: 'pose a threat — представлять угрозу.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'The charity organizes concerts to raise ___ of homelessness.',
          answers: ['awareness'],
          hint: 'осведомлённость, внимание к проблеме',
        },
        {
          id: 'e7',
          type: 'order',
          prompt: 'Собери предложение: «Цены на жильё резко выросли».',
          answer: 'There was a sharp rise in house prices.',
          distractors: ['strong', 'of'],
        },
        {
          id: 'e8',
          type: 'match',
          prompt: 'Сопоставь начало коллокации с продолжением.',
          pairs: [
            ['bear', 'a resemblance'],
            ['meet', 'the demand'],
            ['run', 'a risk'],
            ['fully', 'aware'],
            ['widely', 'recognized'],
          ],
        },
        {
          id: 'e9',
          type: 'listen',
          audio: 'Last night\'s meeting turned into a heated debate. Some residents argued that the new factory would meet the demand for local jobs. Others were deeply concerned about noise and traffic. In the end, nobody could reach a consensus, and the vote was postponed.',
          prompt: 'What happened at the end of the meeting?',
          options: [
            'The residents agreed to build the factory.',
            'The factory owners left early.',
            'The residents voted against the factory.',
            'The vote was moved to a later date.',
          ],
          answer: 3,
        },
        {
          id: 'e10',
          type: 'dictation',
          audio: 'She is fully aware of the risks involved.',
        },
        {
          id: 'e11',
          type: 'speak',
          phrase: 'It\'s far too early to draw any conclusions.',
          translation: 'Делать какие-либо выводы пока слишком рано.',
        },
        {
          id: 'e12',
          type: 'reading',
          title: 'Words that keep company',
          passage:
            "In the 1950s, the British linguist John Firth wrote that you shall know a word by the company it keeps. Decades later, his idea became the basis of a whole branch of language teaching. Learners who know thousands of words can still sound foreign, not because they choose the wrong words, but because they put the right words in the wrong company.\n\n" +
            "Consider a student who writes that a storm caused \"big damage\" and that the government made \"a strong effort\" to help. Every word is correct, and the meaning is perfectly clear. Yet a native speaker would say \"extensive damage\" or \"serious damage\" and \"a major effort\". The student's version bears only a slight resemblance to natural English.\n\n" +
            "Corpus research, which analyzes millions of real sentences, shows that such combinations are remarkably stable. Conclusions are drawn, threats are posed, consensus is reached. These are not rules that anyone invented; they are habits shared by a whole community of speakers.\n\n" +
            "The practical lesson for learners is simple. When you meet a new noun, notice which verbs and adjectives appear next to it, and write down the whole phrase rather than the single word. It takes slightly longer at first, but it saves you from running the risk of sounding like a dictionary that has learned to talk.",
          questions: [
            {
              prompt: 'According to the text, why can learners with a large vocabulary still sound foreign?',
              options: [
                'They pronounce words incorrectly.',
                'They use correct words in unnatural combinations.',
                'They use too many rare words.',
                'They do not know enough grammar.',
              ],
              answer: 1,
            },
            {
              prompt: 'What does corpus research show about collocations?',
              options: [
                'They change every few years.',
                'They were invented by teachers.',
                'They are stable habits of real speakers.',
                'They exist only in British English.',
              ],
              answer: 2,
            },
            {
              prompt: 'What does the author advise learners to do?',
              options: [
                'Record whole phrases, not single words.',
                'Avoid using adjectives with nouns.',
                'Learn words from a dictionary in alphabetical order.',
                'Translate every phrase word by word.',
              ],
              answer: 0,
            },
          ],
        },
        {
          id: 'e13',
          type: 'gap',
          prompt: 'The portrait bears a striking ___ to the artist\'s mother.',
          answers: ['resemblance'],
          hint: 'сходство',
        },
      ],
      summary: [
        'Коллокация — привычное сочетание слов: draw a conclusion, pose a threat, reach a consensus, bitterly disappointed.',
        'Русские сочетания часто не совпадают с английскими: do research, а не make; draw a conclusion, а не make.',
        'Учи слова целыми сочетаниями и замечай, с какими глаголами и наречиями они встречаются.',
      ],
    },
    {
      id: 'c1-u5-l2',
      title: 'Advanced phrasal verbs',
      topic: 'Phrasal verbs',
      grammarRef: 'phrasal-verbs',
      theory:
        "На уровне C1 фразовые глаголы — это уже не get up и look for, а глаголы с абстрактным, часто переносным смыслом: bring about (вызвать), rule out (исключить), iron out (уладить).\n\n" +
        "**Три типа по грамматике:**\n" +
        "- **разделяемые** (verb + object + particle): rule out the idea / rule it out. Если дополнение — местоимение, оно стоит **только посередине**: rule it out, а не rule out it.\n" +
        "- **неразделяемые:** come across a letter (а не come a letter across), stem from a problem.\n" +
        "- **трёхчастные** (глагол + две частицы): live up to expectations, brush up on your French, come up with an idea. Их не разделяют.\n" +
        "- Есть и **непереходные:** the deal fell through, he refused to back down — дополнения нет вовсе.\n\n" +
        "**Регистр.** Фразовые глаголы обычно чуть менее формальны, чем их латинские синонимы: put forward — propose, look into — investigate, bring about — cause. В деловом письме уместно и то, и другое, но в научной статье чаще встретишь однословный синоним.\n\n" +
        "**Ловушка для русскоговорящих:** смысл не складывается из частей. Play down не значит «играть вниз», а «преуменьшать». Поэтому фразовые глаголы учат с примерами, как отдельные слова.\n\n" +
        "**Частая ошибка:** «She turned down it» — нужно She turned it down. И ещё: не путай get across (донести мысль) и come across (наткнуться; производить впечатление).",
      examples: [
        ['The police have not ruled out foul play.', 'Полиция не исключает умысла.'],
        ['We need to iron out a few details before signing.', 'Перед подписанием нужно уладить несколько деталей.'],
        ['The new law brought about major changes.', 'Новый закон повлёк за собой серьёзные перемены.'],
        ['The minister tried to play down the crisis.', 'Министр пытался преуменьшить масштаб кризиса.'],
        ['The film didn\'t live up to the hype.', 'Фильм не оправдал шумихи вокруг него.'],
        ['Our plans to open a second café fell through.', 'Наши планы открыть второе кафе сорвались.'],
        ['He struggled to get his point across.', 'Ему было трудно донести свою мысль.'],
      ],
      vocab: [
        { word: 'to come across', ipa: '/tə kʌm əˈkrɔːs/', translation: 'наткнуться; производить впечатление', example: 'I came across an old diary in the attic.' },
        { word: 'to bring about', ipa: '/tə brɪŋ əˈbaʊt/', translation: 'вызвать, повлечь', example: 'The internet brought about huge social change.' },
        { word: 'to rule out', ipa: '/tə ruːl aʊt/', translation: 'исключить (возможность)', example: 'Doctors have ruled out a fracture.' },
        { word: 'to play down', ipa: '/tə pleɪ daʊn/', translation: 'преуменьшать', example: 'The company played down the problem.' },
        { word: 'to iron out', ipa: '/tə ˈaɪərn aʊt/', translation: 'уладить, устранить (недочёты)', example: 'We ironed out the last bugs before launch.' },
        { word: 'to brush up on', ipa: '/tə brʌʃ ˈʌp ɑːn/', translation: 'освежить знания', example: 'I need to brush up on my Spanish before the trip.' },
        { word: 'to fall through', ipa: '/tə fɔːl θruː/', translation: 'сорваться (о планах)', example: 'The sale fell through at the last minute.' },
        { word: 'to get across', ipa: '/tə ɡet əˈkrɔːs/', translation: 'донести (мысль)', example: 'The ad gets its message across in ten seconds.' },
        { word: 'to live up to', ipa: '/tə lɪv ˈʌp tuː/', translation: 'оправдать (ожидания)', example: 'The hotel lived up to its reputation.' },
        { word: 'to stem from', ipa: '/tə stem frʌm/', translation: 'проистекать из, быть следствием', example: 'Many of his fears stem from childhood.' },
        { word: 'to put forward', ipa: '/tə pʊt ˈfɔːrwərd/', translation: 'выдвинуть (идею, предложение)', example: 'She put forward a bold proposal.' },
        { word: 'to back down', ipa: '/tə bæk daʊn/', translation: 'отступить, уступить', example: 'Neither side was willing to back down.' },
      ],
      dialogue: {
        title: 'A start-up in trouble',
        context: 'Сооснователи небольшой компании Нина и Арджун обсуждают неудачную неделю.',
        lines: [
          { speaker: 'Nina', text: 'So the investment fell through. They called this morning.', translation: 'В общем, инвестиция сорвалась. Они позвонили утром.' },
          { speaker: 'Arjun', text: 'Did they say why? Last week they seemed so keen.', translation: 'Они объяснили почему? На прошлой неделе они казались такими заинтересованными.' },
          { speaker: 'Nina', text: 'Apparently the problem stems from our sales figures. They didn\'t live up to the forecast.', translation: 'Похоже, проблема в наших продажах. Они не дотянули до прогноза.' },
          { speaker: 'Arjun', text: 'We shouldn\'t play that down. We were too optimistic.', translation: 'Не стоит это преуменьшать. Мы были слишком оптимистичны.' },
          { speaker: 'Nina', text: 'Agreed. But I\'m not ruling out another round of talks with them.', translation: 'Согласна. Но я не исключаю ещё одного раунда переговоров с ними.' },
          { speaker: 'Arjun', text: 'Then we need to put forward a more realistic plan.', translation: 'Тогда нужно предложить более реалистичный план.' },
          { speaker: 'Nina', text: 'And iron out the problems with the app first. Users keep complaining.', translation: 'И сначала устранить проблемы с приложением. Пользователи постоянно жалуются.' },
          { speaker: 'Arjun', text: 'Fine. I\'ll brush up on the numbers tonight. We\'re not backing down yet.', translation: 'Хорошо. Вечером освежу в памяти цифры. Мы пока не сдаёмся.' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'Which sentence is correct?',
          options: [
            'They ruled out it immediately.',
            'They ruled it out immediately.',
            'They out ruled it immediately.',
            'They ruled immediately it out.',
          ],
          answer: 1,
          explanation: 'Местоимение в разделяемом фразовом глаголе стоит между глаголом и частицей: rule it out.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'The government tried to ___ the scale of the problem, but journalists soon found out the truth.',
          options: ['bring about', 'live up to', 'come across', 'play down'],
          answer: 3,
          explanation: 'play down — преуменьшать; правда вскрылась, значит, проблему пытались приуменьшить.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Which phrasal verb is closest in meaning to «investigate»?',
          options: ['look into', 'back down', 'fall through', 'stem from'],
          answer: 0,
          explanation: 'look into — изучить, разобраться, расследовать.',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: 'The deal fell ___ when the buyer couldn\'t get a loan.',
          answers: ['through'],
          hint: 'сорвалась',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'The sequel didn\'t live up ___ our expectations.',
          answers: ['to'],
          hint: 'оправдать (ожидания)',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'Most arguments in our family ___ from misunderstandings about money.',
          answers: ['stem', 'arise', 'come', 'result', 'spring'],
          hint: 'проистекают, Present Simple',
        },
        {
          id: 'e7',
          type: 'order',
          prompt: 'Собери предложение: «Нам нужно уладить пару проблем».',
          answer: 'We need to iron out a couple of problems.',
          distractors: ['up', 'on'],
        },
        {
          id: 'e8',
          type: 'match',
          prompt: 'Сопоставь фразовый глагол с более формальным синонимом.',
          pairs: [
            ['bring about', 'cause'],
            ['put forward', 'propose'],
            ['rule out', 'exclude'],
            ['come across', 'encounter'],
            ['back down', 'concede'],
          ],
        },
        {
          id: 'e9',
          type: 'listen',
          audio: 'I had a job interview yesterday. I was really nervous, and I\'m afraid I didn\'t get my ideas across very well. The manager said I came across as a bit shy. Still, they haven\'t ruled me out, so I\'m keeping my fingers crossed.',
          prompt: 'What is the speaker\'s situation after the interview?',
          options: [
            'She got the job immediately.',
            'She is still being considered for the job.',
            'She was told she was not suitable.',
            'She decided to withdraw her application.',
          ],
          answer: 1,
        },
        {
          id: 'e10',
          type: 'dictation',
          audio: 'I really need to brush up on my German.',
        },
        {
          id: 'e11',
          type: 'speak',
          phrase: 'Neither side was willing to back down.',
          translation: 'Ни одна из сторон не была готова уступить.',
        },
        {
          id: 'e12',
          type: 'reading',
          title: 'The ferry that never sailed',
          passage:
            "For years the islanders of Kilmory had put forward the same idea at every council meeting: a regular ferry to the mainland. The old boat ran only twice a week, and many residents believed the island's slow decline stemmed directly from its isolation. Young people left for the city, shops closed, and the school lost half its pupils.\n\n" +
            "In 2019 a private company finally agreed to run a daily service. The plan seemed certain to bring about a revival. Then, three months before the launch, the deal fell through. The company blamed rising fuel costs; critics suspected it had simply never done its homework.\n\n" +
            "At first, the local council tried to play down the setback, promising that another operator would soon be found. Few people believed it. Instead, a group of residents decided not to back down. They studied ferry regulations, brushed up on basic accounting and formed a community cooperative. Months were spent ironing out problems with insurance and harbor fees.\n\n" +
            "The cooperative's boat made its first crossing two years later. It is small, often late and occasionally canceled in bad weather, so it hardly lives up to the glossy brochures of the original plan. But it belongs to the islanders, and the school, for the first time in a decade, has more pupils than the year before.",
          questions: [
            {
              prompt: 'Why did the original ferry plan fail?',
              options: [
                'The council refused to support it.',
                'The islanders voted against it.',
                'The company withdrew, blaming higher fuel costs.',
                'The harbor was too small for the boat.',
              ],
              answer: 2,
            },
            {
              prompt: 'How did the residents react to the setback?',
              options: [
                'They organized their own ferry service.',
                'They moved to the mainland.',
                'They waited for the council to find a new operator.',
                'They took the company to court.',
              ],
              answer: 0,
            },
            {
              prompt: 'Which statement about the cooperative\'s ferry is true?',
              options: [
                'It is faster and larger than originally planned.',
                'It is not perfect, but it seems to be helping the island.',
                'It has never been cancelled.',
                'It was paid for by the private company.',
              ],
              answer: 1,
            },
          ],
        },
        {
          id: 'e13',
          type: 'choice',
          prompt: 'What does «He comes across as arrogant» mean?',
          options: [
            'He accidentally met an arrogant person.',
            'He crossed the room arrogantly.',
            'He seems arrogant to other people.',
            'He is no longer arrogant.',
          ],
          answer: 2,
          explanation: 'come across as — производить впечатление, казаться.',
        },
      ],
      summary: [
        'Местоимение в разделяемом фразовом глаголе — только посередине: rule it out, play it down.',
        'Трёхчастные глаголы не разделяются: live up to, brush up on, come up with.',
        'Смысл фразового глагола не выводится из частей — учи с примерами: bring about, iron out, fall through, back down.',
      ],
    },
    {
      id: 'c1-u5-l3',
      title: 'Idioms in conversation',
      topic: 'Idioms',
      grammarRef: 'idioms',
      theory:
        "**Идиома** — выражение, смысл которого нельзя понять из отдельных слов: the ball is in your court значит «теперь решать тебе», а вовсе не про теннис.\n\n" +
        "**Как идиомы ведут себя в речи:**\n" +
        "- **форма фиксирована.** Нельзя сказать «the last stick» вместо the last straw или «hit the nail on its head». Меняется обычно только время глагола и местоимения: She got cold feet, I'm getting cold feet.\n" +
        "- **регистр в основном разговорный.** В деловом письме или эссе большинство идиом звучит неуместно. На встрече с коллегами — вполне.\n" +
        "- **дозировка.** Одна идиома в нужном месте звучит живо; пять подряд — как пародия на учебник.\n\n" +
        "**Русские аналоги часто устроены иначе.** «Ходить вокруг да около» — beat around the bush (в британском варианте beat about the bush). «Слон в комнате» в русском уже калька с английского the elephant in the room. А «не в своей тарелке» дословно не переводится: по-английски скажут feel out of place или be out of sorts.\n\n" +
        "**Типичные ошибки:**\n" +
        "- дословный перевод русских идиом: «It's not my cup of tea» верно, а «It's not my plate» — нет;\n" +
        "- устаревшие идиомы из старых учебников: it's raining cats and dogs носители почти не используют;\n" +
        "- искажение формы: «take it with a salt» вместо take it with a grain of salt.\n\n" +
        "Лучшая стратегия — сначала научиться узнавать идиомы на слух и только потом вставлять в свою речь те, в которых ты уверен.",
      examples: [
        ['Let\'s address the elephant in the room: the budget.', 'Давайте поговорим о том, что все замалчивают, — о бюджете.'],
        ['Stop beating around the bush and tell me what happened.', 'Хватит ходить вокруг да около, расскажи, что случилось.'],
        ['Losing that job was a blessing in disguise.', 'Потеря той работы оказалась скрытым благом.'],
        ['When he was late again, it was the last straw.', 'Когда он опоздал снова, это стало последней каплей.'],
        ['I\'d take his advice with a grain of salt.', 'Я бы отнёсся к его совету скептически.'],
        ['You hit the nail on the head.', 'Ты попал в самую точку.'],
      ],
      vocab: [
        { word: 'the elephant in the room', ipa: '/ði ˈelɪfənt ɪn ðə ruːm/', translation: 'очевидная проблема, которую все замалчивают', example: 'Nobody mentioned the elephant in the room — the layoffs.' },
        { word: 'a blessing in disguise', ipa: '/ə ˈblesɪŋ ɪn dɪsˈɡaɪz/', translation: 'не было бы счастья, да несчастье помогло', example: 'Missing the train was a blessing in disguise.' },
        { word: 'to cut corners', ipa: '/tə kʌt ˈkɔːrnərz/', translation: 'халтурить, экономить на качестве', example: 'The builders cut corners, and now the roof leaks.' },
        { word: 'to beat around the bush', ipa: '/tə biːt əˈraʊnd ðə bʊʃ/', translation: 'ходить вокруг да около', example: 'Don\'t beat around the bush — just say it.' },
        { word: 'the last straw', ipa: '/ðə læst strɔː/', translation: 'последняя капля', example: 'The broken heater was the last straw.' },
        { word: 'on the fence', ipa: '/ɑːn ðə fens/', translation: 'в нерешительности', example: 'I\'m still on the fence about the new job.' },
        { word: 'a long shot', ipa: '/ə lɔːŋ ʃɑːt/', translation: 'дело с малыми шансами', example: 'It\'s a long shot, but let\'s apply anyway.' },
        { word: 'under the weather', ipa: '/ˈʌndər ðə ˈweðər/', translation: 'неважно себя чувствовать', example: 'I\'m feeling a bit under the weather today.' },
        { word: 'to hit the nail on the head', ipa: '/tə hɪt ðə neɪl ɑːn ðə hed/', translation: 'попасть в точку', example: 'Your comment hit the nail on the head.' },
        { word: 'the ball is in your court', ipa: '/ðə bɔːl ɪz ɪn jʊr kɔːrt/', translation: 'теперь твой ход, решать тебе', example: 'We\'ve made our offer; the ball is in your court.' },
        { word: 'to get cold feet', ipa: '/tə ɡet koʊld fiːt/', translation: 'струсить в последний момент', example: 'He got cold feet the day before the wedding.' },
        { word: 'to take with a grain of salt', ipa: '/tə teɪk wɪð ə ɡreɪn əv sɔːlt/', translation: 'относиться скептически', example: 'Take online reviews with a grain of salt.' },
      ],
      dialogue: {
        title: 'Should I take the offer?',
        context: 'Хлоя советуется с другом Маркусом, принимать ли предложение о работе в другом городе.',
        lines: [
          { speaker: 'Chloe', text: 'I got the job offer in Denver. I\'m still on the fence, to be honest.', translation: 'Мне предложили работу в Денвере. Честно говоря, я всё ещё колеблюсь.' },
          { speaker: 'Marcus', text: 'I won\'t beat around the bush: it sounds like a great opportunity.', translation: 'Не буду ходить вокруг да около: по-моему, это отличная возможность.' },
          { speaker: 'Chloe', text: 'It is. But the recruiter promised a lot, and I\'m taking it with a grain of salt.', translation: 'Так и есть. Но рекрутер много наобещал, и я отношусь к этому скептически.' },
          { speaker: 'Marcus', text: 'Fair enough. What\'s the elephant in the room? Is it leaving your family?', translation: 'Справедливо. А что на самом деле тебя беспокоит? Уехать от семьи?' },
          { speaker: 'Chloe', text: 'You\'ve hit the nail on the head. My mom would be alone here.', translation: 'В точку. Мама останется здесь одна.' },
          { speaker: 'Marcus', text: 'Could you ask to work remotely part of the time? It\'s a long shot, but you never know.', translation: 'А можешь попросить часть времени работать удалённо? Шансов мало, но мало ли.' },
          { speaker: 'Chloe', text: 'Maybe. I just don\'t want to get cold feet and regret it later.', translation: 'Может быть. Просто не хочу струсить в последний момент и потом жалеть.' },
          { speaker: 'Marcus', text: 'Then ask them. After that, the ball is in their court.', translation: 'Тогда спроси. А дальше решать уже им.' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'After months of delays, the missed deadline was the last ___.',
          options: ['stick', 'drop', 'straw', 'stone'],
          answer: 2,
          explanation: 'Идиома фиксирована: the last straw («последняя соломинка», по-русски — «последняя капля»).',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'Your friend says: «I\'m a bit under the weather.» What does she mean?',
          options: [
            'She doesn\'t like the rain.',
            'She feels slightly ill.',
            'She is in a very good mood.',
            'She is worried about the forecast.',
          ],
          answer: 1,
          explanation: 'under the weather — неважно себя чувствовать.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Which idiom best describes a builder who uses cheap materials to save time and money?',
          options: [
            'He is on the fence.',
            'He hit the nail on the head.',
            'He got cold feet.',
            'He cut corners.',
          ],
          answer: 3,
          explanation: 'cut corners — делать что-то кое-как, экономя на качестве.',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: 'We\'ve sent our final offer, so the ball is in their ___ now.',
          answers: ['court'],
          hint: 'корт',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'Winning the contract is a long ___, but it\'s worth a try.',
          answers: ['shot'],
          hint: 'дело с малыми шансами',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'He was going to quit his job, but at the last minute he got cold ___.',
          answers: ['feet'],
          hint: 'струсил',
        },
        {
          id: 'e7',
          type: 'order',
          prompt: 'Собери предложение: «Не ходи вокруг да около».',
          answer: 'Stop beating around the bush.',
          distractors: ['tree', 'about'],
        },
        {
          id: 'e8',
          type: 'match',
          prompt: 'Сопоставь идиомы со значением.',
          pairs: [
            ['a blessing in disguise', 'something bad that turns out to be good'],
            ['on the fence', 'unable to decide'],
            ['the elephant in the room', 'an obvious problem nobody mentions'],
            ['take something with a grain of salt', 'not fully believe something'],
            ['hit the nail on the head', 'describe something exactly right'],
          ],
        },
        {
          id: 'e9',
          type: 'listen',
          audio: 'When the bakery where I worked closed down, I was devastated. But it gave me the push I needed to open my own small café. Two years later, business is going well. Looking back, losing that job was a blessing in disguise.',
          prompt: 'How does the speaker feel about losing her job now?',
          options: [
            'She is still angry about it.',
            'She wishes she had stayed at the bakery.',
            'She sees it as something that led to a good result.',
            'She thinks it was a long shot.',
          ],
          answer: 2,
        },
        {
          id: 'e10',
          type: 'dictation',
          audio: 'I\'m still on the fence about moving abroad.',
        },
        {
          id: 'e11',
          type: 'speak',
          phrase: 'Let\'s talk about the elephant in the room.',
          translation: 'Давай поговорим о том, о чём все молчат.',
        },
        {
          id: 'e12',
          type: 'reading',
          title: 'Lost in idioms',
          passage:
            "When Tomasz joined an American software company, his English was excellent on paper. He could discuss algorithms for hours and had passed every exam with top grades. Meetings, however, were a different story.\n\n" +
            "In his first week, his manager announced that a client was \"on the fence\" about renewing the contract and that the team should not \"cut corners\" on the next release. Tomasz pictured a farmer sitting on a fence and wondered what corners had to do with software. Later, a colleague called the tight deadline \"the elephant in the room\", and Tomasz quietly looked around for something large.\n\n" +
            "Rather than pretending to understand, he started a list. Every time he heard an unfamiliar expression, he wrote it down and asked a friendly colleague, Denise, to explain it over lunch. Within two months the list had over a hundred entries. Denise admitted that some of them, like \"it's raining cats and dogs\", were things nobody actually said anymore, so he crossed those out.\n\n" +
            "Tomasz now uses a handful of idioms himself, but carefully. \"I learned that one well-placed idiom makes you sound fluent,\" he says, \"while five in a row make you sound like a textbook.\" His advice to other newcomers: listen first, ask questions, and take any list of idioms you find online with a grain of salt.",
          questions: [
            {
              prompt: 'What was Tomasz\'s main difficulty at the new company?',
              options: [
                'His technical knowledge was weak.',
                'He did not understand idiomatic expressions in meetings.',
                'He could not write reports in English.',
                'His colleagues did not want to help him.',
              ],
              answer: 1,
            },
            {
              prompt: 'Why did he cross some idioms off his list?',
              options: [
                'They were too difficult to pronounce.',
                'They were only used in Britain.',
                'They were offensive.',
                'People no longer really used them.',
              ],
              answer: 3,
            },
            {
              prompt: 'What is Tomasz\'s attitude to using idioms now?',
              options: [
                'He uses a few of them with care.',
                'He tries to use as many as possible.',
                'He avoids them completely.',
                'He uses them only in writing.',
              ],
              answer: 0,
            },
          ],
        },
        {
          id: 'e13',
          type: 'choice',
          prompt: 'Which sentence uses the idiom correctly?',
          options: [
            'I would take his promises with a salt.',
            'I would take his promises with a grain of salt.',
            'I would take his promises with grains of the salt.',
            'I would take his promises with a salt grain.',
          ],
          answer: 1,
          explanation: 'Форма идиомы фиксирована: take something with a grain of salt (брит. a pinch of salt).',
        },
      ],
      summary: [
        'Форма идиомы фиксирована: меняются только время и местоимения — the last straw, got cold feet.',
        'Большинство идиом разговорные: уместны в беседе, но не в эссе и официальном письме.',
        'Не переводи русские идиомы дословно и не перебарщивай: одна точная идиома лучше пяти подряд.',
      ],
    },
  ],
};

export default unit;
