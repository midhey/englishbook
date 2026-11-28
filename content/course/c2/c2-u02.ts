import type { Unit } from '../../schema';

const unit: Unit = {
  id: "c2-u2",
  title: "Nuance. Оттенки смысла",
  description: "Учимся смягчать высказывания, выбирать слово с нужной окраской и понимать преуменьшение и иронию.",
  lessons: [
    {
      id: "c2-u2-l1",
      title: "Hedging and softening",
      topic: "Hedging",
      grammarRef: "hedging",
      theory: "**Хеджирование** — это «страховка» высказывания: ты оставляешь себе и собеседнику пространство, не звучишь категорично и никого не задеваешь. В русском мы тоже говорим «пожалуй», «как мне кажется», «не совсем», но в английском, особенно в деловом общении, смягчение — почти обязательная норма вежливости. Прямое This is wrong легко звучит грубо.\n\n**Основные средства:**\n- **Глаголы видимости и модальные:** It would seem that…, It appears that…, This may / might / could suggest…, Results tend to…\n- **Наречия и обороты:** arguably, presumably, to some extent, in a sense, somewhat, relatively, more or less.\n- **Отрицание вместо резкого слова:** not entirely convinced (= сомневаюсь), not the best idea (= плохая идея), not ideal, not particularly helpful.\n- **Прошедшее и продолженное время для дистанции:** I was wondering if…, I was hoping we could… — мягче, чем I want…\n- **Вопрос вместо утверждения:** Wouldn't it be better to…? Might it be worth…? Could we perhaps…?\n- **Вежливое несогласие:** I see your point, but… Correct me if I'm wrong, but… I may be missing something, but…\n\n**Типичная ошибка русскоговорящих** — переносить русскую прямоту: You are wrong. You must change it. По-английски это звучит резче, чем по-русски. Лучше: I'm not sure that's quite right. It might be worth changing.\n\nНо не перебарщивай: I would perhaps possibly suggest that it might be… — это уже неуверенность, а не вежливость. Одного-двух смягчений на фразу достаточно.",
      examples: [
        ["I'm not entirely convinced by this proposal.", "Это предложение меня не до конца убеждает."],
        ["It would seem that the figures are slightly out of date.", "Похоже, цифры немного устарели."],
        ["I was wondering if you could take a look at my draft.", "Не мог бы ты посмотреть мой черновик?"],
        ["That's arguably the most important decision we'll make this year.", "Это, пожалуй, самое важное решение в этом году."],
        ["Might it be worth asking the client first?", "Может, стоит сначала спросить клиента?"],
        ["Correct me if I'm wrong, but didn't we agree on Friday?", "Поправь меня, если я ошибаюсь, но разве мы не договорились на пятницу?"],
        ["The results tend to be less reliable with small groups.", "На маленьких группах результаты, как правило, менее надёжны."]
      ],
      vocab: [
        { word: "arguably", ipa: "/ˈɑːrɡjuəbli/", translation: "пожалуй, можно утверждать, что", example: "She is arguably the best player of her generation." },
        { word: "presumably", ipa: "/prɪˈzuːməbli/", translation: "по-видимому, надо полагать", example: "Presumably the train has been delayed again." },
        { word: "somewhat", ipa: "/ˈsʌmwʌt/", translation: "несколько, отчасти", example: "The second half of the book is somewhat weaker." },
        { word: "tentative", ipa: "/ˈtentətɪv/", translation: "предварительный, осторожный", example: "We've reached a tentative agreement." },
        { word: "to some extent", ipa: "/tə ˌsʌm ɪkˈstent/", translation: "в какой-то мере", example: "To some extent, we were all responsible." },
        { word: "reservation", ipa: "/ˌrezərˈveɪʃən/", translation: "сомнение, оговорка", example: "I have a few reservations about the timing." },
        { word: "to soften", ipa: "/ˈsɔːfən/", translation: "смягчать", example: "You might want to soften the tone of this email." },
        { word: "blunt", ipa: "/blʌnt/", translation: "прямолинейный, резкий", example: "Sorry to be blunt, but this won't work." },
        { word: "diplomatic", ipa: "/ˌdɪpləˈmætɪk/", translation: "дипломатичный", example: "That was a very diplomatic answer." },
        { word: "to come across as", ipa: "/ˌkʌm əˈkrɔːs æz/", translation: "производить впечатление", example: "The message came across as rather cold." },
        { word: "to voice concerns", ipa: "/ˌvɔɪs kənˈsɜːrnz/", translation: "высказать опасения", example: "Several parents voiced concerns about the new schedule." },
        { word: "inconclusive", ipa: "/ˌɪnkənˈkluːsɪv/", translation: "неубедительный, не дающий ясного ответа", example: "The results of the study were inconclusive." }
      ],
      dialogue: {
        title: "A few reservations",
        context: "Руководитель Хелен обсуждает с сотрудником Девом его отчёт.",
        lines: [
          { speaker: "Helen", text: "Thanks for sending the report over. I was wondering if we could go through it together.", translation: "Спасибо, что прислал отчёт. Я хотела предложить пройтись по нему вместе." },
          { speaker: "Dev", text: "Of course. Is something wrong with it?", translation: "Конечно. С ним что-то не так?" },
          { speaker: "Helen", text: "Not wrong as such. It's a solid piece of work. I just have a few reservations about the conclusion.", translation: "Не то чтобы не так. Работа добротная. Просто у меня есть некоторые сомнения насчёт вывода." },
          { speaker: "Dev", text: "Which part?", translation: "Насчёт какой части?" },
          { speaker: "Helen", text: "The data seem somewhat inconclusive, and the recommendation is fairly strong. It might come across as a little overconfident.", translation: "Данные выглядят не вполне убедительно, а рекомендация довольно категоричная. Это может показаться излишне самоуверенным." },
          { speaker: "Dev", text: "I see your point. Would it help if I added a section on the limitations?", translation: "Понимаю. Поможет, если я добавлю раздел об ограничениях?" },
          { speaker: "Helen", text: "That would be ideal. And it might be worth softening the title slightly.", translation: "Было бы идеально. И, пожалуй, стоит немного смягчить заголовок." },
          { speaker: "Dev", text: "\"A tentative case for change,\" perhaps?", translation: "Может, «Осторожные доводы в пользу перемен»?" },
          { speaker: "Helen", text: "Perfect. Presumably the board will still get the message.", translation: "Отлично. Надо полагать, совет директоров всё равно поймёт посыл." },
          { speaker: "Dev", text: "And nobody will accuse us of jumping to conclusions.", translation: "И никто не обвинит нас в поспешных выводах." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Which is the most diplomatic way to disagree in a meeting?",
          options: ["You're wrong about this.", "I'm not sure I'd entirely agree with that.", "That's nonsense.", "No, that isn't true."],
          answer: 1,
          explanation: "Not sure + entirely смягчают несогласие, остальные варианты звучат резко."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which is the most polite way to ask a colleague for help?",
          options: ["I want you to check my report.", "Check my report.", "I was wondering if you could check my report.", "You will check my report."],
          answer: 2,
          explanation: "Прошедшее продолженное (I was wondering) создаёт вежливую дистанцию."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Which word does NOT soften the statement «The plan is risky»?",
          options: ["somewhat", "slightly", "extremely", "potentially"],
          answer: 2,
          explanation: "Extremely усиливает, а не смягчает."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "The evidence is, to some ___, inconclusive.",
          answers: ["extent", "degree"],
          hint: "«в какой-то мере»",
          explanation: "To some extent / to some degree = в какой-то мере."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "It would ___ that the meeting has been postponed again.",
          answers: ["seem", "appear"],
          hint: "«похоже, что…»",
          explanation: "It would seem / appear that… — осторожное утверждение."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "I'm not ___ convinced that this is the right moment.",
          answers: ["entirely", "completely", "totally", "fully", "quite", "altogether"],
          hint: "«полностью, до конца»",
          explanation: "Not entirely convinced = сомневаюсь, но сказано мягко."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери: «Может, стоит сначала спросить её».",
          answer: "It might be worth asking her first.",
          distractors: ["must", "asked"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери: «Поправь меня, если я ошибаюсь».",
          answer: "Correct me if I'm wrong.",
          distractors: ["Correcting"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Сопоставь прямую фразу с её смягчённым вариантом.",
          pairs: [
            ["This is a bad idea.", "This may not be the best idea."],
            ["I don't like it.", "It's not really my thing."],
            ["That's wrong.", "I'm not sure that's quite right."],
            ["Do it again.", "Might it be worth another try?"],
            ["It's expensive.", "It's a bit on the pricey side."]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "I've had a look at the budget. On the whole it's fine, but I do have one or two reservations about the travel costs. They seem rather high for a team of four.",
          prompt: "What does the speaker think about the budget?",
          options: ["It's mostly fine, but travel costs may be too high", "It's completely unacceptable", "It's perfect as it is", "The team is too large"],
          answer: 0
        },
        {
          id: "e11",
          type: "dictation",
          audio: "I'm not entirely sure that's the right approach."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "I see your point, but I have a few reservations.",
          translation: "Я понимаю твою мысль, но у меня есть некоторые сомнения."
        },
        {
          id: "e13",
          type: "reading",
          title: "Re: Proposal for a four-day week",
          passage: "Dear Sam,\n\nThank you for your proposal on the four-day working week. It is clearly the result of a great deal of thought, and I can see why the idea appeals to the team.\n\nThat said, I do have one or two reservations. The pilot results you mention are, to some extent, encouraging, but they come from a relatively small group, and presumably that group volunteered because they were already enthusiastic. I would be somewhat cautious about drawing firm conclusions from them.\n\nI am also not entirely convinced that our clients would be comfortable with reduced availability on Fridays. Some of them, as you know, tend to be rather demanding. It might be worth speaking to two or three of our larger clients before we go any further.\n\nNone of this is to say that the idea is without merit. On the contrary, I think it deserves serious discussion, and I would be happy to put it on the agenda for next month's board meeting, perhaps as a limited trial rather than a company-wide change.\n\nCould you perhaps prepare a short summary of the risks and how you would address them? That would help me make the strongest possible case.\n\nBest wishes,\nMaria",
          questions: [
            {
              prompt: "What is Maria's overall attitude to the proposal?",
              options: ["She rejects it completely", "She is interested but cautious", "She wants to start immediately", "She thinks it is a joke"],
              answer: 1
            },
            {
              prompt: "Why does she doubt the pilot results?",
              options: ["The group was small and possibly biased", "The data were falsified", "The pilot lasted too long", "Clients took part in it"],
              answer: 0
            },
            {
              prompt: "What does she ask Sam to do?",
              options: ["Withdraw the proposal", "Contact every client", "Summarize the risks and possible solutions", "Organize the board meeting"],
              answer: 2
            }
          ]
        }
      ],
      summary: [
        "Смягчаем утверждения: It would seem that…, arguably, to some extent, somewhat, tend to.",
        "Отрицание вместо резкого слова: not entirely convinced, not the best idea.",
        "Вежливые просьбы и несогласие: I was wondering if…, Might it be worth…?, I see your point, but…",
        "Русская прямота в английском звучит резко, но и пять смягчений подряд — перебор."
      ]
    },
    {
      id: "c2-u2-l2",
      title: "Connotation and near synonyms",
      topic: "Connotation",
      grammarRef: "connotation",
      theory: "**Коннотация** — эмоциональная окраска слова поверх его прямого значения. Slim, thin, skinny и scrawny описывают одно и то же телосложение, но первое — комплимент, а последнее — почти оскорбление. На C2 точность — это не знание «правильного» слова, а выбор слова с нужным оттенком.\n\n**Три оттенка:**\n- **Положительный:** slim, thrifty, confident, determined, inquisitive, youthful, renowned.\n- **Нейтральный:** thin, careful with money, self-assured, firm, interested, young, well known.\n- **Отрицательный:** skinny, stingy, arrogant, stubborn, nosy, childish, notorious.\n\n**Пары, которые путают русскоговорящие:**\n- **famous / notorious:** notorious — «печально известный» (a notorious fraudster), а не просто «знаменитый».\n- **childlike / childish:** childlike wonder — детская непосредственность (хорошо); childish behavior — ребячество (плохо).\n- **assertive / pushy:** assertive — уверенно отстаивающий своё (одобрение), pushy — навязчивый, напористый.\n- **economical / cheap:** an economical car — экономичная; a cheap suit часто значит «дешёвый и плохой».\n- **smell / scent / stench:** нейтрально, приятно, отвратительно.\n\n**Как это работает в тексте.** Журналисты и политики выбирают слова ради эффекта: protesters или rioters, a bold reform или a reckless gamble. Один и тот же факт можно подать как успех или как провал.\n\n**Совет:** когда учишь синоним, сразу отмечай его окраску (+ / 0 / −) и типичную сочетаемость. Хороший словарь с примерами покажет это лучше, чем голый перевод.",
      examples: [
        ["She's not stingy, just careful with money.", "Она не скупая, просто бережливая."],
        ["He's a notorious liar, so don't believe a word.", "Он отъявленный лжец, не верь ни единому слову."],
        ["Her childlike curiosity made her a brilliant scientist.", "Детское любопытство сделало её блестящим учёным."],
        ["Stop being so childish and apologize.", "Хватит ребячиться, извинись."],
        ["You need to be assertive in negotiations, not pushy.", "На переговорах нужно быть уверенным, а не навязчивым."],
        ["The newspaper called the plan a reckless gamble.", "Газета назвала план безрассудной авантюрой."]
      ],
      vocab: [
        { word: "thrifty", ipa: "/ˈθrɪfti/", translation: "бережливый (+)", example: "My thrifty grandmother never threw anything away." },
        { word: "stingy", ipa: "/ˈstɪndʒi/", translation: "скупой, жадный (−)", example: "He's too stingy to buy anyone a coffee." },
        { word: "notorious", ipa: "/noʊˈtɔːriəs/", translation: "печально известный (−)", example: "This road is notorious for accidents." },
        { word: "renowned", ipa: "/rɪˈnaʊnd/", translation: "прославленный, именитый (+)", example: "The city is renowned for its architecture." },
        { word: "assertive", ipa: "/əˈsɜːrtɪv/", translation: "уверенный, умеющий отстоять своё (+)", example: "She became more assertive after the training." },
        { word: "pushy", ipa: "/ˈpʊʃi/", translation: "навязчивый, напористый (−)", example: "The salesman was so pushy that we left the store." },
        { word: "inquisitive", ipa: "/ɪnˈkwɪzətɪv/", translation: "любознательный (+)", example: "Inquisitive children ask endless questions." },
        { word: "nosy", ipa: "/ˈnoʊzi/", translation: "любопытный, сующий нос в чужие дела (−)", example: "Our nosy neighbor always knows who visits us." },
        { word: "childlike", ipa: "/ˈtʃaɪldlaɪk/", translation: "по-детски непосредственный (+)", example: "He looked at the sea with childlike delight." },
        { word: "childish", ipa: "/ˈtʃaɪldɪʃ/", translation: "ребяческий, инфантильный (−)", example: "Slamming the door was a childish thing to do." },
        { word: "scent", ipa: "/sent/", translation: "аромат (+)", example: "The scent of fresh bread filled the street." },
        { word: "stench", ipa: "/stentʃ/", translation: "вонь, смрад (−)", example: "The stench from the river was unbearable." },
        { word: "reckless", ipa: "/ˈrekləs/", translation: "безрассудный (−)", example: "He was fined for reckless driving." }
      ],
      dialogue: {
        title: "The new manager",
        context: "Друзья Грейс и Малик обсуждают нового руководителя Малика.",
        lines: [
          { speaker: "Grace", text: "So what's the new manager like?", translation: "Ну и какая новая начальница?" },
          { speaker: "Malik", text: "Honestly? A bit pushy. She wants everything done yesterday.", translation: "Честно? Напористая. Ей всё нужно было ещё вчера." },
          { speaker: "Grace", text: "Pushy, or just assertive? They're not the same thing.", translation: "Напористая или просто уверенная в себе? Это не одно и то же." },
          { speaker: "Malik", text: "Fair point. She's direct, I'll give her that. And very inquisitive.", translation: "Справедливо. Прямая, этого не отнять. И очень любознательная." },
          { speaker: "Grace", text: "Inquisitive sounds nice. Last week you'd have said nosy.", translation: "«Любознательная» звучит мило. На прошлой неделе ты бы сказал «везде суёт нос»." },
          { speaker: "Malik", text: "Last week she read my emails over my shoulder. That was nosy.", translation: "На прошлой неделе она читала мою почту у меня через плечо. Вот это было «суёт нос»." },
          { speaker: "Grace", text: "And the budget cuts? People are calling her stingy.", translation: "А урезанный бюджет? Её называют жадной." },
          { speaker: "Malik", text: "I'd say thrifty. The company was losing money, and someone had to act.", translation: "Я бы сказал «бережливая». Компания теряла деньги, кто-то должен был действовать." },
          { speaker: "Grace", text: "Listen to you! A week ago she was a notorious tyrant.", translation: "Ты только послушай себя! Неделю назад она была «печально известной тиранкой»." },
          { speaker: "Malik", text: "People change. Or maybe it's just my vocabulary.", translation: "Люди меняются. А может, меняется только мой словарный запас." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "He spends almost nothing on himself and saves for his children's education. Which word presents him positively?",
          options: ["stingy", "thrifty", "mean", "tight-fisted"],
          answer: 1,
          explanation: "Thrifty — бережливый (+); остальные три слова — «жадный» с осуждением."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "The town is ___ for its terrible traffic jams.",
          options: ["notorious", "renowned", "celebrated", "acclaimed"],
          answer: 0,
          explanation: "О плохом говорят notorious; renowned, celebrated, acclaimed — только о хорошем."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Which word has a negative connotation?",
          options: ["slim", "slender", "scrawny", "lean"],
          answer: 2,
          explanation: "Scrawny — тощий, костлявый (−). Slim, slender, lean звучат одобрительно."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Grown adults arguing over a parking space? It was so ___.",
          answers: ["childish"],
          hint: "«по-детски глупо», прилагательное от child (−)",
          explanation: "Childish — ребяческий (−), childlike — непосредственный (+)."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "The garden was filled with the sweet ___ of roses.",
          answers: ["scent"],
          hint: "«аромат», начинается на s, не smell",
          explanation: "Scent — приятный запах; stench — вонь; smell — нейтрально."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "You need to be more ___ in meetings: say what you think and stand by it.",
          answers: ["assertive"],
          hint: "уверенно отстаивающий своё (+), начинается на a",
          explanation: "Assertive — одобрительное слово, в отличие от pushy или aggressive."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери: «Она скорее бережливая, чем скупая».",
          answer: "She is thrifty rather than stingy.",
          distractors: ["notorious"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери: «Хватит ребячиться».",
          answer: "Stop being so childish.",
          distractors: ["childlike"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Подбери к нейтральному слову его «отрицательного двойника».",
          pairs: [
            ["interested", "nosy"],
            ["thin", "scrawny"],
            ["firm", "stubborn"],
            ["careful with money", "stingy"],
            ["self-assured", "arrogant"]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "The critic described the restaurant's new menu as bold. Then she added that bold is not always a compliment, and that some of the dishes were simply strange.",
          prompt: "What is the critic's opinion of the menu?",
          options: ["Mixed: adventurous but sometimes odd", "Entirely positive", "Entirely negative", "Boring and predictable"],
          answer: 0
        },
        {
          id: "e11",
          type: "dictation",
          audio: "He is not stubborn, just very determined."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "She's not nosy, she's just naturally inquisitive.",
          translation: "Она не суёт нос в чужие дела, она просто от природы любознательная."
        },
        {
          id: "e13",
          type: "reading",
          title: "Two headlines, one event",
          passage: "On a Tuesday morning, around three hundred people gathered outside city hall to oppose plans for a new highway. By the evening, two local newspapers had covered the same event in strikingly different ways.\n\nThe first ran the headline \"Residents Take a Stand for Green Spaces.\" Its report described the crowd as \"determined families\" and quoted a retired teacher who called the plan \"a reckless gamble with our children's health.\" The city's official statement was summarized in a single sentence near the end.\n\nThe second paper chose \"Protest Brings Downtown to a Standstill.\" Here the same people were \"activists,\" their chanting was \"noisy,\" and the delay to commuters received three paragraphs. The mayor was described as \"firm\" and \"pragmatic,\" while the retired teacher did not appear at all.\n\nNeither article contained a single false statement. Both reported the number of people, the time and the location accurately. What differed was the choice of words, and the choice of what to leave out. A family is sympathetic; an activist may or may not be. Firm suggests strength; the same behavior could just as easily have been called stubborn.\n\nMedia researchers call this framing. Once you start noticing it, you will find it everywhere: in advertising, in politics and, if you are honest, in the way you describe your own colleagues.",
          questions: [
            {
              prompt: "What is the main point of the text?",
              options: ["One newspaper lied about the protest", "Word choice can shape how the same facts are perceived", "Protests usually cause traffic problems", "The city approved the highway"],
              answer: 1
            },
            {
              prompt: "Which newspaper seems more sympathetic to the protesters?",
              options: ["The first", "The second", "Both equally", "Neither"],
              answer: 0
            },
            {
              prompt: "Which negative alternative to \"firm\" does the author mention?",
              options: ["stubborn", "pragmatic", "determined", "noisy"],
              answer: 0
            }
          ]
        }
      ],
      summary: [
        "У близких синонимов разная окраска: thrifty (+) / careful with money (0) / stingy (−).",
        "Notorious — «печально известный», childish — «ребяческий», pushy — «навязчивый»: это не комплименты.",
        "Выбор слова — это позиция: protesters или rioters, firm или stubborn.",
        "Учи синонимы вместе с пометкой + / 0 / − и примером."
      ]
    },
    {
      id: "c2-u2-l3",
      title: "Understatement and irony",
      topic: "Understatement and irony",
      grammarRef: "connotation",
      theory: "**Преуменьшение (understatement)** — сказать меньше, чем есть, чтобы на самом деле подчеркнуть. Это одна из самых узнаваемых черт английской речи, особенно британской. Если после трёх часов под ливнем человек говорит It was a bit damp, он не сообщает о лёгкой сырости, а шутит.\n\n**Типичные приёмы преуменьшения:**\n- **a bit / slightly / rather + очевидно сильное:** It's a bit of a problem (= серьёзная проблема). I was slightly annoyed (= был в бешенстве).\n- **not + противоположное (литота):** not bad (= хорошо), not the brightest idea (= глупость), not unlike (= очень похоже), not exactly cheap (= дорого).\n- **О провале:** It could have gone better. I've had better days.\n\n**Ирония** — сказать противоположное тому, что думаешь, в расчёте на то, что собеседник поймёт по ситуации и тону:\n- Great, just what I needed. (сломалась машина)\n- Well, that went well. (после неудачи)\n- Lovely weather for a picnic. (под проливным дождём)\n\n**Сарказм** — ирония, цель которой задеть: Oh, you're early — only forty minutes late today.\n\n**Почему это важно русскоговорящим.** Мы склонны понимать слова буквально: not bad кажется слабой похвалой, а для англичанина это может быть высокая оценка. И наоборот: That's an interesting idea в устах начальника нередко значит «нет». Ориентируйся на контекст, интонацию и на то, как реплика соотносится с ситуацией.\n\n**Осторожно:** ирония плохо переживает переписку. В письме малознакомому коллеге лучше говорить прямо или явно показать, что шутишь.",
      examples: [
        ["To be honest, the exam was a bit of a disaster.", "Если честно, экзамен был полной катастрофой."],
        ["It's not exactly cheap, is it?", "Недёшево, правда?"],
        ["Your cooking's not bad at all.", "Ты очень даже неплохо готовишь."],
        ["Oh great, the printer's broken again. Just what I needed.", "Ну отлично, принтер опять сломался. Только этого мне не хватало."],
        ["Well, that could have gone better.", "Да уж, могло пройти и получше."],
        ["I've had better days.", "Бывали дни и получше."],
        ["His plan was, to put it mildly, not unlike mine.", "Его план был, мягко говоря, очень похож на мой."]
      ],
      vocab: [
        { word: "understatement", ipa: "/ˈʌndərˌsteɪtmənt/", translation: "преуменьшение", example: "\"A bit windy\" was an understatement: the roof blew off." },
        { word: "irony", ipa: "/ˈaɪrəni/", translation: "ирония", example: "The irony is that the fire station burned down." },
        { word: "sarcastic", ipa: "/sɑːrˈkæstɪk/", translation: "саркастичный, язвительный", example: "There's no need to be sarcastic; I said I was sorry." },
        { word: "tongue-in-cheek", ipa: "/ˌtʌŋ ɪn ˈtʃiːk/", translation: "шутливый, не всерьёз", example: "The article was written in a tongue-in-cheek style." },
        { word: "deadpan", ipa: "/ˈdedpæn/", translation: "с невозмутимым лицом, без тени улыбки", example: "She told the joke completely deadpan." },
        { word: "to put it mildly", ipa: "/tə ˌpʊt ɪt ˈmaɪldli/", translation: "мягко говоря", example: "The hotel was, to put it mildly, disappointing." },
        { word: "to take something literally", ipa: "/tə ˌteɪk ˌsʌmθɪŋ ˈlɪtərəli/", translation: "понимать что-то буквально", example: "Don't take everything he says so literally." },
        { word: "dry humor", ipa: "/ˌdraɪ ˈhjuːmər/", translation: "сухой юмор (шутка с серьёзным видом)", example: "It took me months to get used to her dry humor." },
        { word: "a bit of a", ipa: "/ə ˈbɪt əv ə/", translation: "довольно, тот ещё (смягчение)", example: "The kitchen is a bit of a mess." },
        { word: "to tease", ipa: "/tiːz/", translation: "подшучивать, дразнить", example: "Don't worry, he's only teasing you." },
        { word: "downpour", ipa: "/ˈdaʊnpɔːr/", translation: "ливень", example: "We got caught in a downpour on the way home." },
        { word: "mishap", ipa: "/ˈmɪshæp/", translation: "неудача, мелкое происшествие", example: "Apart from a minor mishap with the luggage, the trip went well." }
      ],
      dialogue: {
        title: "How did it go?",
        context: "Арджун спрашивает коллегу Клэр о её презентации.",
        lines: [
          { speaker: "Arjun", text: "How did the presentation go?", translation: "Как прошла презентация?" },
          { speaker: "Claire", text: "Oh, brilliantly. The projector died, I forgot my notes, and the CEO fell asleep.", translation: "О, блестяще. Проектор сдох, я забыла записи, а гендиректор уснул." },
          { speaker: "Arjun", text: "Seriously? That sounds like a bit of a disaster.", translation: "Серьёзно? Похоже на ту ещё катастрофу." },
          { speaker: "Claire", text: "Just a minor mishap, really. Nothing a new career won't fix.", translation: "Так, мелкая неприятность. Ничего такого, что не исправит новая профессия." },
          { speaker: "Arjun", text: "You're joking, right? You're not actually quitting?", translation: "Ты шутишь, да? Ты же не увольняешься на самом деле?" },
          { speaker: "Claire", text: "Of course I'm joking. Don't take everything so literally.", translation: "Конечно, шучу. Не понимай всё так буквально." },
          { speaker: "Arjun", text: "Sorry. Your dry humor still throws me off sometimes.", translation: "Прости. Твой сухой юмор меня до сих пор иногда сбивает с толку." },
          { speaker: "Claire", text: "To be fair, the second half wasn't bad. The CEO even woke up for the questions.", translation: "Справедливости ради, вторая половина была неплохой. Гендиректор даже проснулся к вопросам." },
          { speaker: "Arjun", text: "\"Wasn't bad\" from you means it was actually good, doesn't it?", translation: "«Неплохой» в твоих устах ведь значит, что всё было хорошо?" },
          { speaker: "Claire", text: "Now you're getting it.", translation: "Вот теперь ты начинаешь понимать." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "After a ten-hour flight delay, a passenger says: «Well, that was a fun start to the vacation.» What does she mean?",
          options: ["She enjoyed the delay", "The start of the trip was unpleasant", "She likes airports", "She is looking forward to the flight"],
          answer: 1,
          explanation: "Это ирония: слова противоположны ситуации."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Your friend has just won a national award. Which reply is an understatement?",
          options: ["That's absolutely incredible!", "Not bad, not bad at all.", "You're the best in the world!", "I can't believe it!"],
          answer: 1,
          explanation: "Not bad at all — сдержанная форма, которая на деле означает высокую оценку."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "«It's not exactly cheap» means…",
          options: ["It's quite expensive", "It's very cheap", "It's free", "The price is exactly right"],
          answer: 0,
          explanation: "Not exactly + прилагательное — вежливый способ сказать противоположное."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Calling the storm \"a light shower\" would be an ___.",
          answers: ["understatement"],
          hint: "«преуменьшение»",
          explanation: "Understatement — когда сказано заметно слабее, чем есть на самом деле."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "The food was, to put it ___, disappointing.",
          answers: ["mildly"],
          hint: "«мягко говоря»",
          explanation: "To put it mildly = мягко говоря."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "Don't take it ___; he was only teasing you.",
          answers: ["literally"],
          hint: "«буквально»",
          explanation: "Take something literally — понимать буквально."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери: «Да уж, могло пройти и получше».",
          answer: "Well, that could have gone better.",
          distractors: ["good"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери: «Это была та ещё катастрофа».",
          answer: "It was a bit of a disaster.",
          distractors: ["some"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Сопоставь фразу с тем, что на самом деле имеют в виду.",
          pairs: [
            ["Not bad at all.", "Очень хорошо."],
            ["It's a bit of a problem.", "Это серьёзная проблема."],
            ["I've had better days.", "Сегодня ужасный день."],
            ["That's an interesting idea. (начальник)", "Скорее всего, это не пройдёт."],
            ["Just what I needed. (что-то сломалось)", "Только этого не хватало."]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "So the car broke down on the highway, it started pouring, and my phone was dead. Lovely start to the weekend, really.",
          prompt: "How does the speaker feel about the start of the weekend?",
          options: ["Frustrated", "Delighted", "Indifferent", "Relieved"],
          answer: 0
        },
        {
          id: "e11",
          type: "dictation",
          audio: "He said it with a completely deadpan face."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "Oh, great. Just what I needed.",
          translation: "Ну отлично. Только этого мне не хватало."
        },
        {
          id: "e13",
          type: "reading",
          title: "Reading between the lines",
          passage: "When Katya moved from Moscow to Manchester to work as a software engineer, she expected the technical side to be the hardest part. It wasn't. What really confused her during the first months was the way her colleagues talked about problems.\n\nIn her second week, a critical server failed and the whole team stayed until midnight. The next morning her manager wrote in the team chat: \"Bit of a bumpy evening, thanks all.\" Katya assumed the incident was considered minor. She was surprised, then, when a long review meeting appeared in her calendar.\n\nThe opposite happened with praise. After she fixed a bug that had puzzled everyone for weeks, a senior developer looked at her code and said, \"Not bad.\" Katya spent the evening wondering what she had done wrong. Only later did a friendly colleague explain that, from that particular developer, \"not bad\" was close to a standing ovation.\n\nIrony took even longer. When a colleague spilled coffee over his keyboard and announced, \"Well, this is going brilliantly,\" Katya politely asked what was going well.\n\nA year later, she is fluent in the code. \"The rule is simple,\" she says, deadpan. \"If they say it's a slight problem, start panicking. If they say it's not bad, celebrate. And if they say something is interesting, it's probably dead.\"",
          questions: [
            {
              prompt: "What did Katya find most difficult at first?",
              options: ["The technical work", "Understanding how colleagues talked about problems and praise", "The weather in Manchester", "Working late"],
              answer: 1
            },
            {
              prompt: "What did the senior developer's \"Not bad\" actually mean?",
              options: ["Her code had serious errors", "He was very impressed", "He had not read the code", "He wanted her to rewrite it"],
              answer: 1
            },
            {
              prompt: "Why did Katya ask what was \"going well\"?",
              options: ["She took an ironic remark literally", "She wanted to tease her colleague", "She had not seen the coffee", "She was being sarcastic"],
              answer: 0
            }
          ]
        }
      ],
      summary: [
        "Understatement говорит меньше, чтобы подчеркнуть: a bit of a problem = серьёзная проблема, not bad = хорошо.",
        "Литота (not + противоположное): not exactly cheap, not the brightest idea, not unlike.",
        "Ирония — противоположное сказанному: Great, just what I needed. Понимай по ситуации и тону.",
        "В переписке с малознакомыми людьми с иронией осторожнее: она легко читается буквально."
      ]
    }
  ]
};

export default unit;
