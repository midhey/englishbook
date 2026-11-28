import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b2-u9",
  title: "Linking ideas. Связываем мысли",
  description: "Учимся противопоставлять, объяснять цель и результат с помощью although, despite, however, so that, therefore и обсуждаем образование.",
  lessons: [
    {
      id: "b2-u9-l1",
      title: "Although, despite, however: контраст",
      topic: "although, despite, however",
      grammarRef: "linking-words",
      theory: "Когда две мысли противоречат друг другу, по-русски мы говорим «хотя», «несмотря на», «однако». В английском у каждого слова своя грамматика — и это важнее перевода.\n\n**Although / though / even though + полное предложение** (подлежащее + глагол). Even though звучит сильнее: «даже несмотря на то что».\n\n- Although it was raining, we went for a walk.\n- We went for a walk even though it was raining.\n\n**Despite / in spite of + существительное или -ing.** После них не может стоять полное предложение.\n\n- Despite the rain, we went for a walk.\n- In spite of feeling tired, she finished the report.\n- Если очень хочется предложение: despite the fact that it was raining.\n\n**However** — связка между двумя предложениями. Обычно стоит в начале второго предложения и отделяется запятой: The hotel was expensive. However, the service was excellent. Близкие по смыслу и более книжные — nevertheless, nonetheless («тем не менее»).\n\n**Типичные ошибки русскоговорящих:**\n\n- «Хотя…, но…» — в русском нормально, а в английском although и but вместе не ставят: ✗ Although he was tired, but he worked → Although he was tired, he worked.\n- ✗ Despite it was cold → Despite the cold / Although it was cold.\n- ✗ Despite of the cold — of после despite не нужен (только in spite of).\n\nПодсказка: посмотри, что идёт после пропуска. Есть подлежащее и глагол — although. Только существительное или -ing — despite.",
      examples: [
        ["Although the flat is small, it gets a lot of sunlight.", "Хотя квартира маленькая, в ней много солнца."],
        ["Despite the delay, we made it to the wedding on time.", "Несмотря на задержку, мы успели на свадьбу вовремя."],
        ["In spite of having no experience, Nina got the job.", "Несмотря на отсутствие опыта, Нина получила эту работу."],
        ["Even though I set two alarms, I overslept.", "Хоть я и поставил два будильника, я всё равно проспал."],
        ["The plan sounded great. However, nobody wanted to pay for it.", "План звучал отлично. Однако платить за него никто не хотел."],
        ["The film got bad reviews. Nevertheless, it was a huge hit.", "Фильм получил плохие отзывы. Тем не менее он стал огромным хитом."]
      ],
      vocab: [
        { word: "argument", ipa: "/ˈɑːrɡjəmənt/", translation: "довод, аргумент", example: "Her main argument was that the bus is cheaper." },
        { word: "evidence", ipa: "/ˈevɪdəns/", translation: "доказательства, факты", example: "There is little evidence that the new rule works." },
        { word: "drawback", ipa: "/ˈdrɔːbæk/", translation: "минус, недостаток", example: "The only drawback of the job is the long commute." },
        { word: "benefit", ipa: "/ˈbenɪfɪt/", translation: "польза, плюс", example: "One benefit of cycling is that you never get stuck in traffic." },
        { word: "nevertheless", ipa: "/ˌnevərðəˈles/", translation: "тем не менее", example: "It was a risky idea. Nevertheless, we decided to try." },
        { word: "admit", ipa: "/ədˈmɪt/", translation: "признавать", example: "I have to admit that your plan is better than mine." },
        { word: "reluctant", ipa: "/rɪˈlʌktənt/", translation: "неохотный; не желающий", example: "He was reluctant to change his routine." },
        { word: "point of view", ipa: "/ˌpɔɪnt əv ˈvjuː/", translation: "точка зрения", example: "From my point of view, the price is fair." },
        { word: "compromise", ipa: "/ˈkɑːmprəmaɪz/", translation: "компромисс", example: "After a long talk, we reached a compromise." },
        { word: "convincing", ipa: "/kənˈvɪnsɪŋ/", translation: "убедительный", example: "Despite her convincing smile, nobody believed her." },
        { word: "on the other hand", ipa: "/ˌɑːn ði ˈʌðər ˌhænd/", translation: "с другой стороны", example: "The city is noisy. On the other hand, there is always something to do." },
        { word: "obstacle", ipa: "/ˈɑːbstəkəl/", translation: "препятствие", example: "Money was the biggest obstacle to her plans." }
      ],
      dialogue: {
        title: "Should I take the job?",
        context: "Прия получила предложение о работе в маленьком городе и советуется с соседом по квартире Томасом.",
        lines: [
          { speaker: "Priya", text: "They offered me the job in Burlington. Although the salary is great, I'm not sure I want to move.", translation: "Мне предложили работу в Берлингтоне. Хотя зарплата отличная, я не уверена, что хочу переезжать." },
          { speaker: "Tomás", text: "Why not? Despite being small, it's supposed to be a lovely town.", translation: "Почему нет? Говорят, хоть он и небольшой, город очень приятный." },
          { speaker: "Priya", text: "It is. However, I don't know a single person there.", translation: "Так и есть. Однако я там не знаю ни одного человека." },
          { speaker: "Tomás", text: "You didn't know anyone here either, and look at you now.", translation: "Здесь ты тоже никого не знала, а посмотри на себя сейчас." },
          { speaker: "Priya", text: "True. Even though I complained a lot, the first year was fun.", translation: "Верно. Хоть я и много жаловалась, первый год был весёлым." },
          { speaker: "Tomás", text: "So what's the real obstacle?", translation: "Так в чём настоящее препятствие?" },
          { speaker: "Priya", text: "I'd miss our Friday dinners. In spite of the mess you leave in the kitchen.", translation: "Мне будет не хватать наших пятничных ужинов. Несмотря на бардак, который ты оставляешь на кухне." },
          { speaker: "Tomás", text: "I admit that's a strong argument. Nevertheless, I think you should go.", translation: "Признаю, довод серьёзный. И всё же я думаю, тебе стоит поехать." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "___ the heavy traffic, Marcus arrived on time.",
          options: ["Although", "Despite", "However", "Even though"],
          answer: 1,
          explanation: "После пропуска только существительное (the heavy traffic), без глагола — нужен despite."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "___ she had studied all night, Lena failed the test.",
          options: ["Despite", "In spite of", "Although", "However"],
          answer: 2,
          explanation: "После пропуска полное предложение (she had studied) — нужен although."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Какое предложение правильное?",
          options: [
            "Although he was tired, but he went to work.",
            "Although he was tired, he went to work.",
            "Despite he was tired, he went to work.",
            "Despite of being tired, he went to work."
          ],
          answer: 1,
          explanation: "Although и but вместе не ставят; despite не используется с полным предложением и без of."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "The hotel was cheap. ___, the rooms were spotless.",
          answers: ["However", "Nevertheless", "Nonetheless", "Still"],
          hint: "однако",
          explanation: "Связка между двумя отдельными предложениями — however (или nevertheless)."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Despite ___ exhausted, Omar finished the report.",
          answers: ["feeling", "being"],
          hint: "feel",
          explanation: "После despite глагол ставится в форме -ing: despite feeling."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "We enjoyed the trip ___ the fact that it rained every day.",
          answers: ["despite", "in spite of"],
          hint: "несмотря на",
          explanation: "Despite / in spite of the fact that + предложение."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Хотя было поздно, они продолжали разговаривать».",
          answer: "Although it was late, they kept talking.",
          distractors: ["but", "despite"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Несмотря на шум, малыш хорошо спал».",
          answer: "Despite the noise, the baby slept well.",
          distractors: ["of", "although"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Соедини связку с переводом.",
          pairs: [
            ["although", "хотя"],
            ["despite", "несмотря на"],
            ["however", "однако"],
            ["even though", "даже несмотря на то что"],
            ["nevertheless", "тем не менее"]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "Although the museum was free, very few people visited it last winter.",
          prompt: "Что сказано о музее?",
          options: [
            "Он был платным, поэтому туда никто не ходил.",
            "Вход был бесплатным, но посетителей было мало.",
            "Его закрыли на всю зиму."
          ],
          answer: 1
        },
        {
          id: "e11",
          type: "dictation",
          audio: "Despite the cold, we had a picnic by the lake."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "Even though I was nervous, I spoke clearly.",
          translation: "Хоть я и нервничал, я говорил чётко."
        },
        {
          id: "e13",
          type: "reading",
          title: "Learning to swim at sixty",
          passage: "When Galina retired, she made a surprising decision: she would finally learn to swim. Although she had grown up near a lake, she had always been afraid of deep water. Her children were supportive. However, her friends thought the idea was a little silly. 'Why bother at your age?' one of them asked.\n\nDespite her fear, Galina signed up for lessons at the local pool. The first weeks were hard. Even though the instructor was patient, she refused to let go of the side of the pool. She felt embarrassed, too, because most of the other learners were seven years old. One little boy even offered to lend her his armbands.\n\nNevertheless, she kept going twice a week. Slowly, the water stopped feeling like an enemy. By the end of the spring, she could swim a full length without stopping. Although she is still not fast, she now swims every morning before breakfast.\n\n'People think courage means not being afraid,' Galina says. 'In fact, it means being afraid and doing it anyway. My friends laughed at first. However, two of them have joined the class this year.'",
          questions: [
            { prompt: "Why hadn't Galina learned to swim before?", options: ["She lived far from any water.", "She was afraid of deep water.", "She never had enough free time."], answer: 1 },
            { prompt: "What made the first weeks difficult?", options: ["She wouldn't let go of the side of the pool.", "The instructor was impatient with her.", "The lessons were too expensive."], answer: 0 },
            { prompt: "How did her friends react in the end?", options: ["They still think it's silly.", "They stopped talking to her.", "Two of them started taking lessons too."], answer: 2 }
          ]
        }
      ],
      summary: [
        "Although / even though + подлежащее и глагол: Although it was late, …",
        "Despite / in spite of + существительное или -ing: Despite the rain, … / Despite feeling tired, …",
        "However — между двумя предложениями, с запятой: … . However, …",
        "Не ставь but после although и of после despite."
      ]
    },
    {
      id: "b2-u9-l2",
      title: "So that, in order to, therefore: цель и результат",
      topic: "so that, in order to, therefore",
      grammarRef: "linking-words",
      theory: "Русское «чтобы» в английском передаётся по-разному — в зависимости от того, что идёт дальше.\n\n**Цель + глагол: to / in order to / so as to.** Если подлежащее то же самое, достаточно инфинитива: I got up early to catch the bus. In order to и so as to — чуть официальнее. Отрицание: **in order not to / so as not to**: She whispered so as not to wake the baby.\n\n**Цель + новое подлежащее: so that.** После so that идёт полное предложение, обычно с can / could / will / would: I'll send you the map so that you can find us. She spoke slowly so that everyone could understand.\n\n**Результат: so, therefore, as a result, consequently.** So — разговорное, соединяет части одного предложения: It was late, so we took a taxi. Therefore, as a result, consequently — более книжные, обычно начинают новое предложение: The bridge was closed. As a result, we were two hours late.\n\n**Типичные ошибки:**\n\n- ✗ I came for to see you, ✗ I came for see you → I came to see you. «Для того чтобы» с глаголом — это to, а не for.\n- Не путай **so that** (цель: чтобы) и **so** (результат: поэтому). We left early so that we could get good seats — цель. We left early, so we got good seats — результат.\n- Therefore — не «чтобы», а «поэтому, следовательно».\n\nСовет: спроси себя «зачем?» — это цель (to, so that). «И что из этого вышло?» — результат (so, therefore).",
      examples: [
        ["I'm saving money to buy a new laptop.", "Я коплю деньги, чтобы купить новый ноутбук."],
        ["We booked in advance in order to get a discount.", "Мы забронировали заранее, чтобы получить скидку."],
        ["He wrote it down so as not to forget.", "Он записал это, чтобы не забыть."],
        ["I'll leave the light on so that you can find the door.", "Я оставлю свет включённым, чтобы ты смог найти дверь."],
        ["The budget was cut. Therefore, the festival will be shorter this year.", "Бюджет урезали. Поэтому фестиваль в этом году будет короче."],
        ["There was a water shortage. As a result, the pools were closed.", "Была нехватка воды. В результате бассейны закрыли."]
      ],
      vocab: [
        { word: "deadline", ipa: "/ˈdedlaɪn/", translation: "крайний срок, дедлайн", example: "We worked all weekend to meet the deadline." },
        { word: "consequently", ipa: "/ˈkɑːnsəkwentli/", translation: "следовательно, в итоге", example: "He missed the train and consequently missed the interview." },
        { word: "as a result", ipa: "/æz ə rɪˈzʌlt/", translation: "в результате", example: "The road was icy. As a result, there were several accidents." },
        { word: "purpose", ipa: "/ˈpɜːrpəs/", translation: "цель, назначение", example: "The purpose of the meeting is to choose a date." },
        { word: "avoid", ipa: "/əˈvɔɪd/", translation: "избегать", example: "We left at six in order to avoid the rush hour." },
        { word: "in advance", ipa: "/ˌɪn ədˈvæns/", translation: "заранее", example: "Please buy your tickets in advance." },
        { word: "budget", ipa: "/ˈbʌdʒɪt/", translation: "бюджет", example: "Our budget for the event is very small." },
        { word: "reduce", ipa: "/rɪˈduːs/", translation: "сокращать, уменьшать", example: "They turned off the lights to reduce costs." },
        { word: "shortage", ipa: "/ˈʃɔːrtɪdʒ/", translation: "нехватка, дефицит", example: "There is a shortage of teachers in rural areas." },
        { word: "volunteer", ipa: "/ˌvɑːlənˈtɪr/", translation: "волонтёр, доброволец", example: "We need ten volunteers to set up the tables." },
        { word: "fundraiser", ipa: "/ˈfʌndreɪzər/", translation: "благотворительная акция, сбор средств", example: "The school held a fundraiser to buy new books." },
        { word: "attract", ipa: "/əˈtrækt/", translation: "привлекать", example: "Bright posters attract more visitors." }
      ],
      dialogue: {
        title: "Planning the fundraiser",
        context: "Два родителя-волонтёра, Грейс и Дэниел, планируют школьную благотворительную ярмарку.",
        lines: [
          { speaker: "Grace", text: "We need to raise two thousand dollars so that the kids can go on the science trip.", translation: "Нам нужно собрать две тысячи долларов, чтобы дети смогли поехать на научную экскурсию." },
          { speaker: "Daniel", text: "That's a lot. We should start early in order to attract more people.", translation: "Это немало. Нужно начать пораньше, чтобы привлечь больше людей." },
          { speaker: "Grace", text: "Agreed. Last year we put up posters only a week before. As a result, hardly anyone came.", translation: "Согласна. В прошлом году мы повесили афиши всего за неделю. В итоге почти никто не пришёл." },
          { speaker: "Daniel", text: "Our budget is tiny, so let's ask the bakery to donate cakes.", translation: "Бюджет у нас крошечный, так что давай попросим пекарню пожертвовать торты." },
          { speaker: "Grace", text: "Good idea. And let's sell tickets in advance so as not to handle cash on the day.", translation: "Хорошая мысль. И давай продавать билеты заранее, чтобы не возиться с наличными в тот день." },
          { speaker: "Daniel", text: "We'll also need volunteers. I'll email the other parents tonight.", translation: "Ещё понадобятся волонтёры. Сегодня вечером напишу остальным родителям." },
          { speaker: "Grace", text: "Great. The deadline for the trip payment is March first. Therefore, the fair has to be in February.", translation: "Отлично. Оплатить поездку нужно до первого марта. Поэтому ярмарка должна быть в феврале." },
          { speaker: "Daniel", text: "February it is. I'll book the hall tomorrow.", translation: "Значит, февраль. Завтра забронирую зал." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Nadia saved money every month ___ she could buy a car.",
          options: ["in order to", "therefore", "so that", "for"],
          answer: 2,
          explanation: "Дальше идёт подлежащее и глагол (she could buy) — нужен so that."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "I'm leaving now ___ miss the last train.",
          options: ["in order not to", "so that not", "therefore not", "for not"],
          answer: 0,
          explanation: "Отрицательная цель с глаголом: in order not to / so as not to + глагол."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Какое предложение правильное?",
          options: [
            "I came here for to see you.",
            "I came here for see you.",
            "I came here to see you.",
            "I came here so that see you."
          ],
          answer: 2,
          explanation: "Цель с глаголом — просто to + глагол. For перед глаголом в этом значении не ставится."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "We whispered so as ___ to wake the baby.",
          answers: ["not"],
          hint: "чтобы НЕ",
          explanation: "So as not to + глагол — «чтобы не»."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "The road was closed. ___, we had to take a long detour.",
          answers: ["Therefore", "Consequently", "So", "Thus", "Hence"],
          hint: "поэтому (одно слово)",
          explanation: "Результат в начале нового предложения: Therefore / Consequently."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "She wrote the address down ___ she wouldn't forget it.",
          answers: ["so that", "so", "in order that"],
          hint: "чтобы (дальше подлежащее)",
          explanation: "Перед подлежащим и глаголом цель выражает so that."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Он взял такси, чтобы сэкономить время».",
          answer: "He took a taxi in order to save time.",
          distractors: ["for", "that"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Говори громче, чтобы все тебя слышали».",
          answer: "Speak louder so that everyone can hear you.",
          distractors: ["therefore", "for"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Соедини связку с её значением.",
          pairs: [
            ["in order to", "чтобы (+ глагол)"],
            ["so that", "чтобы (+ подлежащее и глагол)"],
            ["so as not to", "чтобы не"],
            ["therefore", "поэтому, следовательно"],
            ["as a result", "в результате"]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "The library now opens at seven so that students can study before their morning classes.",
          prompt: "Зачем библиотека теперь открывается в семь?",
          options: [
            "Чтобы успевать убирать помещения.",
            "Потому что так решили преподаватели.",
            "Чтобы студенты могли позаниматься до утренних пар."
          ],
          answer: 2
        },
        {
          id: "e11",
          type: "dictation",
          audio: "We left early in order to avoid the traffic."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "I set an alarm so that I wouldn't oversleep.",
          translation: "Я поставил будильник, чтобы не проспать."
        },
        {
          id: "e13",
          type: "reading",
          title: "A library on a lamppost",
          passage: "Two years ago, Carmen noticed that the children on her street had almost nothing to read. The nearest public library was forty minutes away by bus, and many families couldn't afford new books. Therefore, she decided to bring the library to them.\n\nShe built a small wooden box with a glass door and fixed it to a lamppost outside her house. In order to fill it, she gave away her own children's old books and put a note on the box: 'Take a book, leave a book.' She also painted it bright yellow so that people would notice it from across the road.\n\nAt first, the box stayed half empty. Then a local newspaper wrote about it. As a result, neighbors started bringing bags of books, and a printing company donated two hundred new ones. Now there are four boxes in the area, and volunteers check them every week so as to keep them tidy.\n\n'The point isn't the books themselves,' Carmen says. 'It's the conversations. People stop to choose something and end up talking to each other.' Her next goal is a box on every street in town by next summer.",
          questions: [
            { prompt: "Why did Carmen start the project?", options: ["The children nearby had very few books.", "The public library had closed.", "A newspaper asked her to do it."], answer: 0 },
            { prompt: "Why did she paint the box yellow?", options: ["Yellow was her favorite color.", "So that people would notice it.", "To protect the wood from rain."], answer: 1 },
            { prompt: "What happened after the newspaper article?", options: ["Someone stole the box.", "The project was stopped.", "People started bringing lots of books."], answer: 2 }
          ]
        }
      ],
      summary: [
        "Цель + глагол: to / in order to / so as to; «чтобы не» — in order not to / so as not to.",
        "Цель + новое подлежащее: so that + can / could / will / would.",
        "Результат: so (в одном предложении), therefore / as a result / consequently (в начале нового).",
        "Никогда не говори for to see или for see — только to see."
      ]
    },
    {
      id: "b2-u9-l3",
      title: "Education and society: образование и общество",
      topic: "Связки в рассуждении об образовании",
      grammarRef: "linking-words",
      theory: "В этом уроке мы соединяем все связки, чтобы рассуждать о серьёзной теме — об образовании. Хорошее рассуждение по-английски строится из коротких ясных шагов, и связки показывают читателю, куда ты ведёшь.\n\n**Добавить мысль:** moreover, furthermore, in addition, what is more. Ставятся в начале предложения с запятой: Moreover, the course is free.\n\n**Противопоставить:** although / even though + предложение; despite / in spite of + существительное или -ing; however, nevertheless — между предложениями; on the other hand — когда сравниваешь две стороны.\n\n**Цель:** to / in order to + глагол; so that + подлежащее.\n\n**Результат:** so, therefore, as a result, consequently.\n\n**Как это звучит вместе:** University education is expensive. However, it often leads to better jobs. Moreover, students build useful contacts. Therefore, many families borrow money in order to pay the fees.\n\n**Типичные ошибки:**\n\n- Связка в начале каждого предложения делает текст тяжёлым. Используй 2–3 связки на абзац, не больше.\n- On the other hand без предварительного on the one hand допустимо, но оно должно противопоставлять две стороны одного вопроса, а не просто добавлять информацию. «Кроме того» — это moreover, а не on the other hand.\n- Не путай **moreover** («более того», добавление) и **however** («однако», контраст) — по-русски их иногда переводят похоже из-за порядка в тексте.",
      examples: [
        ["Although tuition is free, students still pay for housing.", "Хотя обучение бесплатное, студенты всё равно платят за жильё."],
        ["Many teenagers drop out in order to support their families.", "Многие подростки бросают школу, чтобы помогать семье."],
        ["The course is short. Moreover, it's completely online.", "Курс короткий. Более того, он полностью онлайн."],
        ["Despite winning a scholarship, she couldn't afford to move.", "Несмотря на то что она получила стипендию, переезд был ей не по карману."],
        ["Remote learning is flexible. On the other hand, it can feel lonely.", "Дистанционное обучение гибкое. С другой стороны, может быть одиноко."],
        ["Literacy rates rose quickly. As a result, more people found skilled jobs.", "Уровень грамотности быстро вырос. В результате больше людей нашли квалифицированную работу."]
      ],
      vocab: [
        { word: "tuition fees", ipa: "/tuˈɪʃən fiːz/", translation: "плата за обучение", example: "Tuition fees have doubled in ten years." },
        { word: "scholarship", ipa: "/ˈskɑːlərʃɪp/", translation: "стипендия (грант на обучение)", example: "She won a scholarship to study engineering." },
        { word: "curriculum", ipa: "/kəˈrɪkjələm/", translation: "учебная программа", example: "Coding is now part of the school curriculum." },
        { word: "compulsory", ipa: "/kəmˈpʌlsəri/", translation: "обязательный", example: "Physical education is compulsory until the age of sixteen." },
        { word: "vocational", ipa: "/voʊˈkeɪʃənəl/", translation: "профессиональный (о практическом обучении)", example: "He chose a vocational course in carpentry." },
        { word: "inequality", ipa: "/ˌɪnɪˈkwɑːləti/", translation: "неравенство", example: "Free schools help reduce inequality." },
        { word: "literacy", ipa: "/ˈlɪtərəsi/", translation: "грамотность", example: "The program improved adult literacy in the region." },
        { word: "drop out", ipa: "/ˌdrɑːp ˈaʊt/", translation: "бросить учёбу", example: "He dropped out of college after the first year." },
        { word: "access", ipa: "/ˈækses/", translation: "доступ", example: "Every child should have access to good teachers." },
        { word: "graduate", ipa: "/ˈɡrædʒuət/", translation: "выпускник (вуза)", example: "Many graduates struggle to find their first job." },
        { word: "moreover", ipa: "/mɔːrˈoʊvər/", translation: "более того, кроме того", example: "The course is cheap. Moreover, it's taught by experts." },
        { word: "opportunity", ipa: "/ˌɑːpərˈtuːnəti/", translation: "возможность, шанс", example: "Studying abroad was a great opportunity for her." }
      ],
      dialogue: {
        title: "Free university for everyone?",
        context: "Студенты Айко и Бенджамин готовятся к дебатам и обсуждают, должно ли высшее образование быть бесплатным.",
        lines: [
          { speaker: "Aiko", text: "I think university should be free. Tuition fees keep many talented kids out.", translation: "Я считаю, что университет должен быть бесплатным. Из-за платы за обучение многие талантливые ребята остаются за бортом." },
          { speaker: "Benjamin", text: "Although I agree in principle, someone still has to pay for it.", translation: "Хотя в принципе я согласен, кто-то всё равно должен за это платить." },
          { speaker: "Aiko", text: "Sure, taxpayers would. However, graduates usually earn more, so they pay more tax later.", translation: "Конечно, налогоплательщики. Однако выпускники обычно зарабатывают больше, поэтому потом платят больше налогов." },
          { speaker: "Benjamin", text: "Fair point. On the other hand, not everyone needs a degree. Vocational courses are just as valuable.", translation: "Справедливо. С другой стороны, не всем нужен диплом. Профессиональные курсы не менее ценны." },
          { speaker: "Aiko", text: "Then make those free too! Moreover, it would reduce inequality.", translation: "Тогда пусть и они будут бесплатными! К тому же это уменьшило бы неравенство." },
          { speaker: "Benjamin", text: "Maybe. Despite all the scholarships, poorer students still drop out more often.", translation: "Возможно. Несмотря на все стипендии, студенты из бедных семей по-прежнему чаще бросают учёбу." },
          { speaker: "Aiko", text: "Exactly. Therefore, free tuition alone isn't enough. They need help with housing too.", translation: "Именно. Поэтому одного бесплатного обучения мало. Им нужна помощь и с жильём." },
          { speaker: "Benjamin", text: "Okay, you've convinced me. Let's use that in our opening speech.", translation: "Ладно, ты меня убедила. Давай вставим это во вступительную речь." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "match",
          prompt: "Соедини слово с переводом.",
          pairs: [
            ["scholarship", "стипендия на обучение"],
            ["tuition fees", "плата за обучение"],
            ["compulsory", "обязательный"],
            ["drop out", "бросить учёбу"],
            ["curriculum", "учебная программа"]
          ]
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Many students work part-time ___ pay their tuition fees.",
          options: ["therefore", "to", "despite", "so that"],
          answer: 1,
          explanation: "Цель + глагол (pay) — to / in order to."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "___ the school is small, it offers a wide range of subjects.",
          options: ["Despite", "However", "Although", "Therefore"],
          answer: 2,
          explanation: "Дальше полное предложение (the school is small) — although."
        },
        {
          id: "e4",
          type: "choice",
          prompt: "The village had no high school. ___, teenagers had to travel two hours a day.",
          options: ["As a result", "Although", "Despite", "In order to"],
          answer: 0,
          explanation: "Второе предложение — следствие первого: as a result."
        },
        {
          id: "e5",
          type: "choice",
          prompt: "The course is free. ___, it's very flexible: you can study whenever you like.",
          options: ["However", "Moreover", "Although", "Despite"],
          answer: 1,
          explanation: "Вторая мысль добавляет ещё один плюс, а не противоречит первой, — moreover."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "Online courses are cheap and flexible. ___, many learners never finish them.",
          answers: ["However", "Nevertheless", "Nonetheless", "Still", "Yet"],
          hint: "однако",
          explanation: "Контраст между двумя предложениями — however."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "In many countries, school is ___ until the age of sixteen: every child has to attend.",
          answers: ["compulsory", "mandatory", "obligatory"],
          hint: "обязательный",
          explanation: "Compulsory — обязательный (по закону)."
        },
        {
          id: "e8",
          type: "gap",
          prompt: "Despite ___ a scholarship, Ahmed still had to work in the evenings.",
          answers: ["winning"],
          hint: "win",
          explanation: "После despite — форма -ing: despite winning."
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери предложение: «Она бросила колледж, чтобы открыть своё дело».",
          answer: "She dropped out of college in order to start a business.",
          distractors: ["for", "therefore"]
        },
        {
          id: "e10",
          type: "listen",
          audio: "Since the city introduced free school lunches, attendance has gone up. As a result, teachers say students concentrate better in the afternoon.",
          prompt: "Что изменилось после введения бесплатных обедов?",
          options: [
            "Ученики стали чаще ходить в школу и лучше сосредотачиваться.",
            "Учителя стали получать больше денег.",
            "Уроки после обеда отменили."
          ],
          answer: 0
        },
        {
          id: "e11",
          type: "dictation",
          audio: "Although the fees are high, the course is worth it."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "Every child should have access to a good education.",
          translation: "У каждого ребёнка должен быть доступ к хорошему образованию."
        },
        {
          id: "e13",
          type: "reading",
          title: "Learning that pays",
          passage: "For decades, teenagers in many countries heard the same message: go to university, or you will fail. As a result, vocational schools gained a poor reputation. Parents saw them as a second choice for students with low grades.\n\nToday, however, this picture is changing. In several countries, there is a serious shortage of electricians, plumbers and nurses. Consequently, employers are offering high salaries and paying for training in order to attract young people. Moreover, many vocational students start earning while they are still learning, so they finish with no debt at all.\n\nOn the other hand, critics warn that choosing a trade at fifteen is too early. Although some students know exactly what they want, others need time to discover their interests. Furthermore, jobs change fast, and a narrow skill may become less useful in twenty years.\n\nSome schools have found a compromise. Students spend three days a week in classrooms and two days at a company. Therefore, they get general knowledge and real experience at the same time. Despite being new, these programs already have long waiting lists, and many parents who once doubted vocational training are now asking how to sign their children up.",
          questions: [
            { prompt: "How did parents use to see vocational schools?", options: ["As the best option for top students.", "As a second-class choice.", "As too expensive."], answer: 1 },
            { prompt: "Why are employers paying for training?", options: ["Because there aren't enough skilled workers.", "Because the law says they must.", "Because universities asked them to."], answer: 0 },
            { prompt: "What is the critics' main worry?", options: ["Vocational courses are too long.", "The salaries are too low.", "Fifteen may be too young to choose a trade."], answer: 2 }
          ]
        }
      ],
      summary: [
        "Добавить: moreover, furthermore, in addition. Противопоставить: although, despite, however, on the other hand.",
        "Цель: to / in order to + глагол, so that + подлежащее. Результат: so, therefore, as a result.",
        "Не перегружай текст: две-три связки на абзац достаточно.",
        "Moreover — «более того» (добавление), however — «однако» (контраст)."
      ]
    }
  ]
};

export default unit;
