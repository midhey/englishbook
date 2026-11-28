import type { Unit } from '../../schema';

const unit: Unit = {
  id: "c2-u5",
  title: "Professional voice. Профессиональный голос",
  description: "Академический стиль, ссылки на источники с позицией автора и язык уверенной презентации.",
  lessons: [
    {
      id: "c2-u5-l1",
      title: "Academic style",
      topic: "Nominalization",
      grammarRef: "nominalisation",
      theory: "**Академический стиль** держится на трёх вещах: существительные вместо глаголов (номинализация), безличность и точная лексика вместо разговорной.\n\n**Номинализация:** действие превращается в предмет, и предложение становится плотнее.\n- Prices rose sharply, so people bought less. → **The sharp rise in prices** led to **a fall in consumption**.\n- The team analyzed the data carefully. → **A careful analysis of the data** showed…\nНаречие при этом превращается в прилагательное: rose sharply → a sharp rise.\n\n**Безличность:** вместо I think или we found — It appears that…, The findings suggest…, This study examines… Пассив уместен там, где важен процесс, а не исполнитель.\n\n**Лексика:** фразовые глаголы и разговорные слова заменяем точными: look into → investigate, find out → determine, go up → increase, a lot of → a considerable number of. Без сокращений (do not вместо don't), без вопросов к читателю и восклицаний.\n\n**Сравним с русским.** Русский научный стиль тоже любит существительные («осуществление контроля за проведением анализа»), и авторы часто переносят эту привычку в английский, нанизывая цепочки из of. **Типичная ошибка:** the implementation of the analysis of the results of the survey. Лучше: implementing the survey analysis — или разбить мысль на два предложения. Хорошая номинализация делает текст плотнее, плохая — непроходимым.",
      examples: [
        ["The sharp rise in rents has led to a decline in student enrollment.", "Резкий рост арендной платы привёл к сокращению набора студентов."],
        ["A careful analysis of the data revealed a weak correlation.", "Тщательный анализ данных выявил слабую корреляцию."],
        ["The findings suggest that sleep quality affects memory.", "Результаты указывают на то, что качество сна влияет на память."],
        ["The implementation of the new policy was delayed.", "Внедрение новой политики было отложено."],
        ["This study investigates the causes of the decline.", "В этом исследовании изучаются причины спада."],
        ["Further research is needed to confirm these results.", "Чтобы подтвердить эти результаты, нужны дальнейшие исследования."]
      ],
      vocab: [
        { word: "hypothesis", ipa: "/haɪˈpɑːθəsɪs/", translation: "гипотеза", example: "The results do not support the original hypothesis." },
        { word: "methodology", ipa: "/ˌmeθəˈdɑːlədʒi/", translation: "методология, методика", example: "The methodology section explains how the data were collected." },
        { word: "empirical", ipa: "/ɪmˈpɪrɪkl/", translation: "эмпирический, основанный на опыте", example: "There is little empirical evidence for this claim." },
        { word: "correlation", ipa: "/ˌkɔːrəˈleɪʃn/", translation: "корреляция, взаимосвязь", example: "The study found a strong correlation between income and health." },
        { word: "prevalence", ipa: "/ˈprevələns/", translation: "распространённость", example: "The prevalence of allergies has increased." },
        { word: "implementation", ipa: "/ˌɪmpləmenˈteɪʃn/", translation: "внедрение, реализация", example: "The implementation of the reform took three years." },
        { word: "deterioration", ipa: "/dɪˌtɪriəˈreɪʃn/", translation: "ухудшение", example: "Doctors noted a gradual deterioration in her condition." },
        { word: "sample", ipa: "/ˈsæmpl/", translation: "выборка", example: "The sample consisted of two hundred teachers." },
        { word: "findings", ipa: "/ˈfaɪndɪŋz/", translation: "результаты, выводы (исследования)", example: "The findings were published last month." },
        { word: "framework", ipa: "/ˈfreɪmwɜːrk/", translation: "концептуальная основа, рамки", example: "The paper offers a new framework for analyzing risk." },
        { word: "to attribute something to", ipa: "/tu əˈtrɪbjuːt ˈsʌmθɪŋ tə/", translation: "объяснять что-либо чем-либо, приписывать", example: "The authors attribute the decline to rising costs." },
        { word: "robust", ipa: "/roʊˈbʌst/", translation: "надёжный, убедительный (о данных, методе)", example: "The results proved robust across all age groups." }
      ],
      dialogue: {
        title: "Editing a paragraph",
        context: "Научный руководитель доктор Окафор помогает аспирантке Лене переписать абзац статьи.",
        lines: [
          { speaker: "Dr. Okafor", text: "Lena, your argument is solid, but this paragraph reads like a text message.", translation: "Лена, аргумент у тебя крепкий, но этот абзац читается как сообщение в мессенджере." },
          { speaker: "Lena", text: "Is it that bad? I wrote 'we looked into why people stopped using the app.'", translation: "Всё так плохо? Я написала «мы разобрались, почему люди перестали пользоваться приложением»." },
          { speaker: "Dr. Okafor", text: "Try nominalizing it: 'This study investigates the decline in app usage.'", translation: "Попробуй номинализацию: «В этом исследовании изучается снижение использования приложения»." },
          { speaker: "Lena", text: "That's much tighter. And what about 'a lot of users quit after a week'?", translation: "Так гораздо плотнее. А что делать с «куча пользователей бросили через неделю»?" },
          { speaker: "Dr. Okafor", text: "'A considerable proportion of users discontinued use within the first week.'", translation: "«Значительная доля пользователей прекратила использование в течение первой недели»." },
          { speaker: "Lena", text: "Doesn't that sound a bit pompous?", translation: "А это не звучит немного напыщенно?" },
          { speaker: "Dr. Okafor", text: "In a journal, it sounds precise. Just don't stack five nouns in a row.", translation: "В журнале это звучит точно. Только не нанизывай пять существительных подряд." },
          { speaker: "Lena", text: "Got it. Dense, but still readable.", translation: "Поняла: плотно, но читаемо." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Choose the most academic version.",
          options: ["Online shopping has grown really fast, and it's changed how people shop.", "People shop way differently now because online stores got huge.", "The rapid growth of online retail has transformed consumer behavior.", "Online retail grew a lot and changed stuff."],
          answer: 2,
          explanation: "Номинализация (the rapid growth), точная лексика (transformed, consumer behavior), без сокращений и разговорных слов."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "The government reduced taxes. → The government's ___ of taxes boosted spending.",
          options: ["reduce", "reduction", "reductive", "reduced"],
          answer: 1,
          explanation: "После притяжательного the government's нужно существительное: reduction."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Which verb is the best academic equivalent of 'find out'?",
          options: ["figure out", "get to know", "dig up", "determine"],
          answer: 3,
          explanation: "Determine — нейтрально-научное «установить». Остальные варианты разговорные."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "The study ___ the decline in birth rates to economic uncertainty.",
          answers: ["attributes", "attributed"],
          hint: "объяснять чем-либо: attribute … to",
          explanation: "Attribute something to something — «объяснять что-то чем-то»."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "There has been a sharp ___ in the number of applications this year.",
          answers: ["rise"],
          hint: "существительное от to rise",
          explanation: "Numbers rose sharply → a sharp rise in numbers: наречие превращается в прилагательное."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "A careful ___ of the data revealed no significant correlation.",
          answers: ["analysis"],
          hint: "analyze → существительное",
          explanation: "Analyze → analysis. Номинализация делает действие подлежащим предложения."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Результаты указывают на то, что качество сна влияет на память».",
          answer: "The findings suggest that sleep quality affects memory.",
          distractors: ["finds", "effects"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Чтобы подтвердить эти результаты, нужны дальнейшие исследования».",
          answer: "Further research is needed to confirm these results.",
          distractors: ["need", "confirming"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Сопоставь разговорный глагол с академическим.",
          pairs: [
            ["look into", "investigate"],
            ["go up", "increase"],
            ["find out", "determine"],
            ["get rid of", "eliminate"],
            ["put off", "postpone"]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "The deterioration in air quality has been attributed primarily to the increase in road traffic.",
          prompt: "Чем объясняют ухудшение качества воздуха?",
          options: ["Работой заводов", "Изменением климата", "Лесными пожарами", "Ростом автомобильного движения"],
          answer: 3
        },
        {
          id: "e11",
          type: "dictation",
          audio: "The findings suggest a need for further research."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "This study examines the prevalence of sleep disorders among students.",
          translation: "В этом исследовании изучается распространённость нарушений сна среди студентов."
        },
        {
          id: "e13",
          type: "speak",
          phrase: "The results do not support the original hypothesis.",
          translation: "Результаты не подтверждают исходную гипотезу."
        },
        {
          id: "e14",
          type: "reading",
          title: "Abstract: Screen time and sleep in adolescents",
          passage: "Over the past decade, the prevalence of sleep problems among adolescents has increased considerably. Although this trend has frequently been attributed to the widespread use of smartphones, empirical evidence for a direct causal link remains limited. The present study examines the relationship between evening screen use and sleep quality in a sample of high school students.\n\nData were collected over a period of six weeks by means of sleep diaries and activity trackers. Participants also completed a questionnaire on their media habits. The analysis focused on two variables: the timing of screen use and its total duration.\n\nThe findings indicate that the timing of screen use is a stronger predictor of poor sleep than its overall duration. Students who used devices in the hour before bed reported a significant delay in falling asleep, whereas total daily screen time showed only a weak correlation with sleep quality. These results do not support the hypothesis that reducing overall screen time is sufficient to improve sleep.\n\nThe study has several limitations, including its reliance on self-reported data and the relatively small sample. Nevertheless, the results suggest that interventions should focus on evening routines rather than on general restrictions. Further research is needed to determine whether these effects persist over longer periods.",
          questions: [
            {
              prompt: "What was the main finding?",
              options: ["Total screen time is the main cause of poor sleep", "When students use screens matters more than how long they use them", "Smartphones have no effect on sleep at all", "Activity trackers are more accurate than diaries"],
              answer: 1
            },
            {
              prompt: "Which limitation do the authors mention?",
              options: ["The study lasted only one night", "The participants were all adults", "Part of the data was reported by the students themselves", "No questionnaire was used"],
              answer: 2
            },
            {
              prompt: "What do the authors recommend?",
              options: ["Focusing on evening habits rather than overall limits", "Banning smartphones in schools", "Including teachers in the sample", "Ignoring the timing of screen use"],
              answer: 0
            }
          ]
        }
      ],
      summary: [
        "Номинализация: глагол → существительное, наречие → прилагательное: prices rose sharply → a sharp rise in prices.",
        "Безличность: The findings suggest…, This study examines… вместо I think, we found.",
        "Точная лексика вместо фразовых глаголов: investigate, determine, increase; без сокращений.",
        "Не нанизывай цепочки из of: плотный текст должен оставаться читаемым."
      ]
    },
    {
      id: "c2-u5-l2",
      title: "Citing sources and taking a stance",
      topic: "Reporting verbs and stance",
      grammarRef: "register",
      theory: "В академическом и деловом тексте важно не только **что** сказал источник, но и **как ты к этому относишься**. Это передаётся выбором глагола цитирования (reporting verb).\n\n- **Нейтрально:** state, note, observe, report, describe — Smith notes that…\n- **Осторожно:** suggest, propose, speculate — автор лишь предполагает.\n- **Уверенно:** argue, contend, maintain, assert — автор отстаивает позицию.\n- **Ты согласен:** demonstrate, show, establish, as X rightly points out — ты принимаешь вывод как доказанный.\n- **Ты дистанцируешься:** claim, allege — «утверждает (но я не уверен)», как русское «якобы» или «по его словам».\n- **Уступка и спор:** acknowledge, concede (признаёт), refute (опровергает доказательствами), dismiss (отмахивается), challenge (оспаривает).\n\nСравни: Lee **demonstrates** that… = это правда; Lee **claims** that… = это его версия.\n\n**Полезные конструкции:** According to Patel, … ; As Patel points out, … (и он прав); Patel's claim that … has been widely challenged; It has been argued that…\n\n**Типичные ошибки русскоговорящих:**\n- According to me… — так не говорят. Нужно In my view… или I would argue that…\n- As it was shown by Smith… — лишнее it. Правильно: As Smith has shown… или As was shown by Smith…\n- Refute — «опровергнуть» с доказательствами. Если ты просто не согласен — reject или dispute.",
      examples: [
        ["Patel argues that remote work increases productivity.", "Пател утверждает, что удалённая работа повышает продуктивность."],
        ["The company claims that its product is entirely safe.", "Компания заявляет, что её продукт совершенно безопасен (но это ещё вопрос)."],
        ["As Moreno rightly points out, the sample was too small.", "Как справедливо отмечает Морено, выборка была слишком маленькой."],
        ["The author concedes that the evidence is incomplete.", "Автор признаёт, что данных недостаточно."],
        ["These findings refute the idea that bilingualism delays speech.", "Эти результаты опровергают представление о том, что двуязычие задерживает развитие речи."],
        ["It has been argued that the policy was introduced too early.", "Высказывалось мнение, что эту политику ввели слишком рано."]
      ],
      vocab: [
        { word: "to contend", ipa: "/tə kənˈtend/", translation: "утверждать, отстаивать (точку зрения)", example: "Critics contend that the plan is unrealistic." },
        { word: "to concede", ipa: "/tə kənˈsiːd/", translation: "(нехотя) признавать", example: "She conceded that her data were incomplete." },
        { word: "to refute", ipa: "/tə rɪˈfjuːt/", translation: "опровергать (доказательствами)", example: "The new study refutes the earlier claim." },
        { word: "to allege", ipa: "/tu əˈledʒ/", translation: "утверждать (без доказательств), заявлять", example: "The article alleges that the mayor accepted gifts." },
        { word: "to corroborate", ipa: "/tə kəˈrɑːbəreɪt/", translation: "подтверждать (другими данными)", example: "Two witnesses corroborated her story." },
        { word: "to assert", ipa: "/tu əˈsɜːrt/", translation: "решительно заявлять, утверждать", example: "The author asserts that the theory is outdated." },
        { word: "to dismiss", ipa: "/tə dɪsˈmɪs/", translation: "отмахиваться, отвергать как несерьёзное", example: "He dismissed the report as alarmist." },
        { word: "plausible", ipa: "/ˈplɔːzəbl/", translation: "правдоподобный", example: "It is a plausible explanation, but it has not been tested." },
        { word: "contentious", ipa: "/kənˈtenʃəs/", translation: "спорный, вызывающий споры", example: "Immigration remains a contentious issue." },
        { word: "premise", ipa: "/ˈpremɪs/", translation: "исходная посылка, предпосылка", example: "The whole argument rests on a false premise." },
        { word: "peer-reviewed", ipa: "/ˌpɪr rɪˈvjuːd/", translation: "рецензируемый (о научном журнале, статье)", example: "The results were published in a peer-reviewed journal." },
        { word: "to cite", ipa: "/tə saɪt/", translation: "цитировать, ссылаться", example: "The report cites more than fifty sources." },
        { word: "rebuttal", ipa: "/rɪˈbʌtl/", translation: "опровержение, контраргумент", example: "The minister published a detailed rebuttal." }
      ],
      dialogue: {
        title: "Proves or suggests?",
        context: "Редактор Хана обсуждает с журналистом Рафаэлем черновик статьи о новом исследовании.",
        lines: [
          { speaker: "Hana", text: "Rafael, your draft says the study 'proves' that coffee prevents dementia.", translation: "Рафаэль, у тебя в черновике написано, что исследование «доказывает», будто кофе предотвращает деменцию." },
          { speaker: "Rafael", text: "That's what the press release says.", translation: "Так написано в пресс-релизе." },
          { speaker: "Hana", text: "Press releases exaggerate. The authors themselves only suggest a possible link.", translation: "Пресс-релизы преувеличивают. Сами авторы лишь предполагают возможную связь." },
          { speaker: "Rafael", text: "Fair point. Should I write 'the researchers claim' instead?", translation: "Справедливо. Может, написать «исследователи утверждают»?" },
          { speaker: "Hana", text: "'Claim' sounds as if we doubt them. 'Suggest' is closer to what they actually wrote.", translation: "«Claim» звучит так, будто мы им не верим. «Suggest» ближе к тому, что они на самом деле написали." },
          { speaker: "Rafael", text: "And the professor I interviewed? He dismissed the whole thing as hype.", translation: "А профессор, у которого я брал интервью? Он отмахнулся от всего этого как от хайпа." },
          { speaker: "Hana", text: "Then say exactly that, and note that he concedes the sample was large.", translation: "Тогда так и напиши — и отметь, что он признаёт: выборка была большой." },
          { speaker: "Rafael", text: "Got it. Neutral verbs for facts, careful verbs for guesses.", translation: "Понял. Нейтральные глаголы для фактов, осторожные — для догадок." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "You agree with the author and consider the point proven. Kowalski ___ that the policy failed.",
          options: ["claims", "alleges", "demonstrates", "speculates"],
          answer: 2,
          explanation: "Demonstrate — «доказывает»: так пишут, когда принимают вывод. Claim и allege выражают сомнение, speculate — догадку."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "You doubt the statement and want to distance yourself from it. The manufacturer ___ that the device is completely safe.",
          options: ["claims", "shows", "establishes", "proves"],
          answer: 0,
          explanation: "Claim — «утверждает (но мы не ручаемся)». Show, establish, prove означают, что факт доказан."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Which sentence is correct?",
          options: ["According to me, the argument is weak.", "On my opinion, the argument is weak.", "By my mind, the argument is weak.", "In my view, the argument is weak."],
          answer: 3,
          explanation: "According to используют только для чужого мнения. О себе — In my view / In my opinion."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "The author ___ that her data are incomplete but argues that the trend is clear.",
          answers: ["concedes", "acknowledges", "admits"],
          hint: "признаёт (уступка)",
          explanation: "Concede / acknowledge / admit — признать слабое место, прежде чем отстаивать позицию."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "As Nakamura rightly ___ out, the survey ignored rural areas.",
          answers: ["points", "pointed"],
          hint: "point out — отмечать",
          explanation: "As X rightly points out — ссылка на источник, с которым автор согласен."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "New evidence has ___ the theory that the fire was started deliberately.",
          answers: ["refuted", "disproved"],
          hint: "опровергнуть доказательствами",
          explanation: "Refute / disprove — показать, что утверждение ложно. Если просто не согласен — reject или dispute."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Высказывалось мнение, что реформа запоздала».",
          answer: "It has been argued that the reform came too late.",
          distractors: ["was", "argues"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Как показал Силва, эффект временный».",
          answer: "As Silva has shown, the effect is temporary.",
          distractors: ["it", "was"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Сопоставь глаголы с их значением.",
          pairs: [
            ["claim", "утверждать (возможно, без оснований)"],
            ["concede", "нехотя признавать"],
            ["refute", "опровергать доказательствами"],
            ["dismiss", "отмахиваться как от несерьёзного"],
            ["corroborate", "подтверждать другими данными"]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "Although critics dismissed the report as alarmist, two independent studies have since corroborated its main findings.",
          prompt: "Что произошло после публикации доклада?",
          options: ["Доклад официально отозвали", "Независимые исследования подтвердили его выводы", "Критики признали свою ошибку", "Авторы доклада изменили выводы"],
          answer: 1
        },
        {
          id: "e11",
          type: "dictation",
          audio: "The author concedes that the sample was small."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "These findings have been corroborated by two independent studies.",
          translation: "Эти результаты подтверждены двумя независимыми исследованиями."
        },
        {
          id: "e13",
          type: "speak",
          phrase: "I would argue that the premise itself is flawed.",
          translation: "Я бы сказал, что ошибочна сама исходная посылка."
        },
        {
          id: "e14",
          type: "reading",
          title: "The four-day week: what the evidence says",
          passage: "Few workplace ideas have proved as contentious as the four-day week. Its supporters contend that a shorter week improves well-being without reducing output. In an often-cited trial at a mid-sized firm, Haldane and Ortiz report that productivity remained stable while sick days fell by almost a third. As the authors themselves acknowledge, however, the trial lasted only six months, and the employees knew they were being observed.\n\nCritics have been quick to seize on these limitations. Brenner, for example, dismisses the results as a classic novelty effect: people work harder at first simply because something has changed. His argument is plausible, but it rests on the premise that the effect will fade, which he does not test.\n\nMore recent work has gone some way toward answering this objection. A two-year study by Mensah, published in a peer-reviewed journal, corroborates the earlier findings and finds no decline in output over time. Mensah does concede that the benefits were smaller in customer-facing roles, where staff could not easily compress their hours.\n\nTaken together, the evidence does not prove that a four-day week works everywhere. It does, however, suggest that the strongest objections to it are weaker than they first appeared.",
          questions: [
            {
              prompt: "What limitation of the first trial do its authors admit?",
              options: ["It included only customer-facing roles", "Productivity fell sharply", "It was short, and the staff knew they were being observed", "It was never published"],
              answer: 2
            },
            {
              prompt: "What is the reviewer's view of Brenner's argument?",
              options: ["It is reasonable but based on an untested assumption", "It has been fully proven by later studies", "It is completely absurd", "It is identical to Mensah's view"],
              answer: 0
            },
            {
              prompt: "What does Mensah's study add?",
              options: ["Proof that the four-day week works in every job", "Evidence that the effect lasts over a longer period", "A new argument against shorter weeks", "Data on sick days only"],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Глагол цитирования выдаёт твою позицию: demonstrate, show — согласие; claim, allege — сомнение; suggest — осторожность.",
        "Concede / acknowledge — признать слабое место; refute — опровергнуть доказательствами; dismiss — отмахнуться.",
        "Нельзя According to me: о себе — In my view или I would argue that…",
        "Безличные формулы: It has been argued that…, As X has shown…"
      ]
    },
    {
      id: "c2-u5-l3",
      title: "The language of presentations",
      topic: "Signposting in presentations",
      grammarRef: "discourse-markers",
      theory: "Презентацию, в отличие от текста, нельзя перечитать. Поэтому в устной речи нужны **указатели (signposting)**: они говорят слушателю, где мы, откуда пришли и куда идём.\n\n- **Начало:** I'd like to begin by… / Today I'm going to walk you through… / I've divided my talk into three parts.\n- **Переходы:** Moving on to… / This brings me to my next point. / Let's turn now to… / Having looked at X, let's consider Y.\n- **Акцент:** What I'd like to stress is… / Let me draw your attention to… / The key point here is…\n- **Графики:** As you can see from this chart… / If you look at the figures on the left…\n- **Перефразирование:** To put it another way… / In other words… / What this means in practice is…\n- **Отступление:** I'll come back to that later. / But I digress, so back to the budget.\n- **Итог:** To sum up… / So, in a nutshell… / The main takeaway is…\n- **Вопросы:** That's a really good question. / If I understand you correctly, you're asking… / I don't have the figures with me, but I'll get back to you.\n\n**Сравним с русским.** Русская деловая презентация часто звучит как доклад: «Далее рассмотрим…», «Следует отметить…». Английская — разговорнее и личнее: I, we, you, короткие фразы.\n\n**Типичная ошибка** — дословно переводить «Обратите внимание на…» как Pay attention to this slide: по-английски это звучит как приказ учителя. Мягче: I'd like to draw your attention to… или If you look at…",
      examples: [
        ["I've divided my talk into three parts.", "Я разделил выступление на три части."],
        ["This brings me to my next point.", "Это подводит меня к следующему пункту."],
        ["As you can see from this chart, sales peaked in March.", "Как видно на графике, пик продаж пришёлся на март."],
        ["To put it another way, we're spending more to earn less.", "Иначе говоря, мы тратим больше, а зарабатываем меньше."],
        ["I'll come back to that in a moment.", "Я вернусь к этому через минуту."],
        ["So, in a nutshell, the project is on track.", "Итак, если коротко, проект идёт по плану."],
        ["If I understand you correctly, you're asking about the timeline.", "Если я правильно понял, вы спрашиваете о сроках."]
      ],
      vocab: [
        { word: "signposting", ipa: "/ˈsaɪnpoʊstɪŋ/", translation: "указатели в речи (фразы-переходы)", example: "Good signposting helps the audience follow your talk." },
        { word: "handout", ipa: "/ˈhændaʊt/", translation: "раздаточный материал", example: "You'll find the figures in the handout." },
        { word: "takeaway", ipa: "/ˈteɪkəweɪ/", translation: "главный вывод (который стоит унести с собой)", example: "The main takeaway is that small changes add up." },
        { word: "to digress", ipa: "/tə daɪˈɡres/", translation: "отвлекаться от темы", example: "But I digress, so let's get back to the budget." },
        { word: "recap", ipa: "/ˈriːkæp/", translation: "краткое повторение, резюме", example: "Let me give you a quick recap of the first part." },
        { word: "to elaborate", ipa: "/tu ɪˈlæbəreɪt/", translation: "подробнее объяснить, развить мысль", example: "Could you elaborate on the second option?" },
        { word: "rapport", ipa: "/ræˈpɔːr/", translation: "контакт, взаимопонимание (с аудиторией)", example: "A good opening joke helps build rapport." },
        { word: "pitch", ipa: "/pɪtʃ/", translation: "питч, короткая презентация идеи для инвесторов", example: "She had five minutes to make her pitch." },
        { word: "the bottom line", ipa: "/ðə ˌbɑːtəm ˈlaɪn/", translation: "суть, главное", example: "The bottom line is that we need more staff." },
        { word: "segue", ipa: "/ˈseɡweɪ/", translation: "плавный переход (к другой теме)", example: "That's a perfect segue into our next topic." },
        { word: "to overrun", ipa: "/tu ˌoʊvərˈrʌn/", translation: "выйти за рамки отведённого времени", example: "I'm sorry, I've overrun a little." },
        { word: "in a nutshell", ipa: "/ɪn ə ˈnʌtʃel/", translation: "в двух словах, если коротко", example: "In a nutshell, the plan worked." },
        { word: "to field questions", ipa: "/tə ˌfiːld ˈkwestʃənz/", translation: "отвечать на вопросы (из зала)", example: "After the talk, she fielded questions for twenty minutes." }
      ],
      dialogue: {
        title: "A new delivery service",
        context: "Амара представляет проект коллегам, Йонас задаёт вопрос из зала.",
        lines: [
          { speaker: "Amara", text: "Good morning, everyone. Today I'm going to walk you through our plans for the new delivery service.", translation: "Доброе утро всем. Сегодня я расскажу вам о наших планах по новой службе доставки." },
          { speaker: "Amara", text: "I've divided my talk into three parts: the problem, the pilot and the costs.", translation: "Я разделила выступление на три части: проблема, пилотный проект и затраты." },
          { speaker: "Amara", text: "As you can see from this chart, complaints about late deliveries doubled last year.", translation: "Как видно на графике, жалоб на опоздания с доставкой в прошлом году стало вдвое больше." },
          { speaker: "Amara", text: "This brings me to the pilot. To put it simply, we tested local pick-up points in two cities.", translation: "Это подводит меня к пилотному проекту. Проще говоря, мы протестировали пункты выдачи в двух городах." },
          { speaker: "Jonas", text: "Sorry to interrupt, but how much did the pilot cost?", translation: "Простите, что перебиваю, но сколько стоил пилотный проект?" },
          { speaker: "Amara", text: "That's a fair question. I'll come back to it in the final part, if that's all right.", translation: "Справедливый вопрос. Я вернусь к нему в последней части, если вы не против." },
          { speaker: "Jonas", text: "Of course, go ahead.", translation: "Конечно, продолжайте." },
          { speaker: "Amara", text: "So, in a nutshell: fewer complaints, happier customers and, as I'll show you, lower costs.", translation: "Итак, если коротко: меньше жалоб, довольнее клиенты и, как я вам покажу, ниже затраты." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "You want to move on to the next section. What do you say?",
          options: ["This brings me my next point.", "Now goes my next point.", "This brings me to my next point.", "Let's turn to on my next point."],
          answer: 2,
          explanation: "Устойчивая формула перехода: This brings me to my next point."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which is the most natural way to direct the audience's attention to a slide?",
          options: ["I'd like to draw your attention to this figure.", "Pay attention to this figure!", "You must look at this figure now.", "Attention, this figure."],
          answer: 0,
          explanation: "Pay attention… звучит как приказ. Вежливо и естественно: I'd like to draw your attention to…"
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Someone asks a question you can't answer right now. Which reply is most appropriate?",
          options: ["That's not my problem.", "No idea. Next question.", "You should have read the handout.", "I don't have the figures with me, but I'll get back to you."],
          answer: 3,
          explanation: "Честно признать и пообещать вернуться с ответом — профессиональная стратегия."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "To put it another ___, we need to cut costs by a fifth.",
          answers: ["way"],
          hint: "«иначе говоря»",
          explanation: "To put it another way — перефразирование."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "As you can ___ from this chart, sales dropped in the spring.",
          answers: ["see"],
          hint: "«как видно на графике»",
          explanation: "As you can see from… — стандартная отсылка к слайду."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "But I ___. Let's get back to the budget.",
          answers: ["digress"],
          hint: "отвлекаться от темы",
          explanation: "But I digress — «но я отвлёкся», возврат к теме после отступления."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Я разделил выступление на три части».",
          answer: "I've divided my talk into three parts.",
          distractors: ["on", "in"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Я вернусь к этому через минуту».",
          answer: "I'll come back to that in a moment.",
          distractors: ["at", "return"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Сопоставь фразу с её функцией в презентации.",
          pairs: [
            ["To sum up…", "Подвести итог"],
            ["Moving on to…", "Перейти к новой части"],
            ["In other words…", "Перефразировать"],
            ["Let me draw your attention to…", "Выделить важное"],
            ["I'll come back to that later.", "Отложить вопрос"]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "Before we look at the costs, let me quickly recap the three main problems we discussed this morning.",
          prompt: "Что собирается сделать выступающий?",
          options: ["Сразу перейти к затратам", "Кратко повторить три проблемы, обсуждённые утром", "Ответить на вопросы зрителей", "Закончить выступление"],
          answer: 1
        },
        {
          id: "e11",
          type: "dictation",
          audio: "This brings me to my final point."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "Let me draw your attention to the figures on the left.",
          translation: "Позвольте обратить ваше внимание на цифры слева."
        },
        {
          id: "e13",
          type: "speak",
          phrase: "So, in a nutshell, the pilot was a success.",
          translation: "Итак, если коротко, пилотный проект удался."
        },
        {
          id: "e14",
          type: "reading",
          title: "Why your audience stops listening",
          passage: "Most presenters assume that people stop paying attention because the content is boring. In reality, audiences usually drift away for a simpler reason: they no longer know where they are. A written report has headings, page numbers and a table of contents. A talk has none of these unless the speaker provides them out loud.\n\nThis is why experienced presenters signpost relentlessly. At the start, they outline the structure of the talk. At every transition, they briefly recap what has been covered and announce what comes next. It may feel repetitive to the speaker, who knows the material inside out, but to a listener it is the equivalent of a map.\n\nThe second reason is overload. Slides crammed with text force people to choose between reading and listening, and most choose reading, badly. A better approach is to put a single idea on each slide and elaborate on it out loud.\n\nFinally, the question-and-answer session deserves more preparation than it usually gets. Fielding questions well builds rapport; fumbling them can undo twenty minutes of good work. If you do not know an answer, say so and promise to follow up. Nobody expects you to know everything, but everyone notices when you pretend to.",
          questions: [
            {
              prompt: "According to the text, why do audiences usually stop listening?",
              options: ["The topic is always boring", "The talk is too short", "They lose track of where they are in the talk", "They cannot see the slides"],
              answer: 2
            },
            {
              prompt: "What does the author recommend for slides?",
              options: ["One idea per slide, explained aloud", "As much text as possible", "No slides at all", "Reading every slide word for word"],
              answer: 0
            },
            {
              prompt: "What should you do if you don't know the answer to a question?",
              options: ["Change the subject quickly", "Admit it and promise to follow up", "Pretend you know", "Ask the audience to answer"],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Указатели ведут слушателя: I've divided my talk into…, Moving on to…, This brings me to…",
        "Для графиков — As you can see from…, для перефразирования — To put it another way…, In other words…",
        "Вместо Pay attention to… говори I'd like to draw your attention to…",
        "На вопрос без ответа: I don't have the figures with me, but I'll get back to you."
      ]
    }
  ]
};

export default unit;
