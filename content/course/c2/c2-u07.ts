import type { Unit } from '../../schema';

const unit: Unit = {
  id: "c2-u7",
  kind: "film",
  title: "Кино. Английский по фильмам",
  description: "Восемь классических и интеллектуальных фильмов — от «Гражданина Кейна» до «Оппенгеймера»: риторика, подтекст, коннотация и редкая лексика.",
  lessons: [
    {
      id: "c2-u7-l1",
      title: "Citizen Kane (1941)",
      topic: "Film vocabulary: the press, power and legacy",
      grammarRef: "cleft-sentences",
      theory: "**О фильме.** «Гражданин Кейн» (Citizen Kane, 1941) — драма Орсона Уэллса, который в 25 лет взялся за фильм как режиссёр, соавтор сценария, продюсер и исполнитель главной роли. Газетный магнат Чарльз Фостер Кейн умирает в своём огромном поместье, произнеся одно-единственное слово — «Rosebud». Репортёр кинохроники Джерри Томпсон получает задание выяснить, что оно значило, и опрашивает тех, кто знал Кейна: бывшего друга Джедидайю Лиланда, преданного управляющего мистера Бернстайна, вторую жену Сьюзан. Каждый рассказывает своего Кейна, и портрет складывается из противоречивых воспоминаний. Разгадку мы, разумеется, не раскроем.\n\n**Зачем смотреть на C2.** Фильм регулярно называют одним из величайших в истории кино. Его язык — газетный и ораторский: громкие лозунги, предвыборные речи, ирония и недомолвки. Обрати внимание, как разные люди описывают одни и те же поступки Кейна: для одного это щедрость, для другого — тщеславие. Это идеальный материал для темы коннотации.\n\n**Что на уроке:**\n- лексика прессы, богатства и власти: tycoon, circulation, amass a fortune;\n- cleft-предложения для ретроспективного рассказа: What nobody understood was…, It was Leland who…;\n- оценочные синонимы: drive, ambition, megalomania.\n\n**Совет:** cleft-предложение помогает выделить главное, как интонация в русском: It wasn't the money that mattered to him — «важны ему были вовсе не деньги».",
      examples: [
        ["What Thompson has to find out is the meaning of a single word.", "Томпсону предстоит выяснить, что значит одно-единственное слово."],
        ["It was Leland who knew Kane better than anyone.", "Именно Лиланд знал Кейна лучше всех."],
        ["The young tycoon turned a dull newspaper into a sensation.", "Молодой магнат превратил скучную газету в сенсацию."],
        ["In retrospect, his early idealism looks almost touching.", "Оглядываясь назад, его ранний идеализм кажется почти трогательным."],
        ["Kane amassed a fortune but never quite found what he was looking for.", "Кейн сколотил состояние, но так и не нашёл того, что искал."],
        ["Each witness remembers a different man.", "Каждый свидетель помнит другого человека."],
        ["Toward the end of his life, Kane lived like a recluse on his vast estate.", "К концу жизни Кейн жил затворником в своём огромном поместье."]
      ],
      vocab: [
        { word: "tycoon", ipa: "/taɪˈkuːn/", translation: "магнат", example: "The newspaper tycoon bought paintings and statues by the crate." },
        { word: "newsreel", ipa: "/ˈnuːzriːl/", translation: "кинохроника", example: "The film opens with a newsreel about Kane's life." },
        { word: "circulation", ipa: "/ˌsɜːrkjəˈleɪʃən/", translation: "тираж (газеты)", example: "Under Kane, the paper's circulation soared." },
        { word: "to amass a fortune", ipa: "/tu əˈmæs ə ˈfɔːrtʃən/", translation: "сколотить состояние", example: "He amassed a fortune before he turned forty." },
        { word: "recluse", ipa: "/ˈrekluːs/", translation: "затворник", example: "The once sociable publisher became a recluse." },
        { word: "estate", ipa: "/ɪˈsteɪt/", translation: "поместье", example: "His estate was so large it had its own zoo." },
        { word: "enigmatic", ipa: "/ˌenɪɡˈmætɪk/", translation: "загадочный", example: "His last word was as enigmatic as the man himself." },
        { word: "to squander", ipa: "/ˈskwɑːndər/", translation: "растранжирить, растратить впустую", example: "Did he squander his talent or simply outgrow his ideals?" },
        { word: "disillusioned", ipa: "/ˌdɪsɪˈluːʒənd/", translation: "разочарованный", example: "His oldest friend grew disillusioned with him." },
        { word: "legacy", ipa: "/ˈleɡəsi/", translation: "наследие", example: "What kind of legacy does a man like Kane leave behind?" },
        { word: "megalomania", ipa: "/ˌmeɡəloʊˈmeɪniə/", translation: "мания величия", example: "Some call it vision; others call it megalomania." },
        { word: "in retrospect", ipa: "/ɪn ˈretrəspekt/", translation: "оглядываясь назад, задним числом", example: "In retrospect, the warning signs were everywhere." }
      ],
      phrases: [
        ["There's more to him than meets the eye.", "Он не так прост, как кажется."],
        ["Everyone remembers him differently.", "Каждый помнит его по-своему."],
        ["Let's piece it together.", "Давай сложим картину по кусочкам."],
        ["The truth lies somewhere in between.", "Правда где-то посередине."]
      ],
      dialogue: {
        title: "A word nobody understands",
        context: "Репортёр Томпсон приходит к мистеру Бернстайну, многолетнему управляющему Кейна. Сцена придумана для курса.",
        lines: [
          { speaker: "Thompson", text: "Thank you for seeing me, Mr. Bernstein. What I'm trying to find out is what that last word meant.", translation: "Спасибо, что приняли меня, мистер Бернстайн. Я пытаюсь понять, что значило то последнее слово." },
          { speaker: "Bernstein", text: "You and half the country, young man. Have you considered that it might mean nothing at all?", translation: "Вы и ещё полстраны, молодой человек. А вы не допускаете, что оно вообще ничего не значит?" },
          { speaker: "Thompson", text: "I have. But it was the last thing he said, and people don't usually waste their last words.", translation: "Допускаю. Но это было последнее, что он сказал, а последние слова обычно на ветер не бросают." },
          { speaker: "Bernstein", text: "Mr. Kane was a man who lost almost everything he had. Perhaps it was something he lost.", translation: "Мистер Кейн был человеком, который потерял почти всё, что имел. Может, это что-то из потерянного." },
          { speaker: "Thompson", text: "Your colleagues describe him as ruthless. Is that fair?", translation: "Ваши коллеги называют его безжалостным. Это справедливо?" },
          { speaker: "Bernstein", text: "Ruthless? I'd say determined. It's a matter of who's telling the story.", translation: "Безжалостным? Я бы сказал — целеустремлённым. Всё зависит от того, кто рассказывает." },
          { speaker: "Thompson", text: "Then who should I be talking to?", translation: "Тогда с кем мне стоит поговорить?" },
          { speaker: "Bernstein", text: "Try Leland. It was Leland who knew him before the money changed everything.", translation: "Попробуйте Лиланда. Именно он знал его до того, как деньги всё изменили." },
          { speaker: "Thompson", text: "And if Leland doesn't know either?", translation: "А если и Лиланд не знает?" },
          { speaker: "Bernstein", text: "Then you'll have learned what the rest of us learned long ago: nobody ever really knew him.", translation: "Тогда вы поймёте то, что мы все поняли давным-давно: по-настоящему его не знал никто." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "In the film, the reporter Thompson tries to find out…",
          options: ["what Kane's last word meant", "who killed Kane", "where Kane hid his money", "why Kane sold his newspaper"],
          answer: 0,
          explanation: "Завязка фильма — поиски смысла последнего слова Кейна."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which word describes Kane's ambition in the most negative way?",
          options: ["drive", "determination", "megalomania", "aspiration"],
          answer: 2,
          explanation: "Megalomania — «мания величия», явно отрицательная окраска; остальные нейтральны или положительны."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Which sentence is a cleft sentence?",
          options: ["Kane bought the newspaper in his twenties.", "What Kane wanted was to be loved.", "Kane, who was very rich, wanted to be loved.", "Kane wanted to be loved by everyone."],
          answer: 1,
          explanation: "What… was… — псевдорасщеплённое предложение, оно выделяет «быть любимым». Третий вариант — обычное определительное придаточное."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "It ___ Leland who first saw through Kane's promises.",
          answers: ["was"],
          hint: "cleft-предложение, прошедшее время",
          explanation: "It was + выделяемое слово + who/that… — «именно Лиланд»."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "In ___, his early success was the beginning of his downfall.",
          answers: ["retrospect", "hindsight"],
          hint: "«оглядываясь назад»",
          explanation: "In retrospect / in hindsight — «задним числом, оглядываясь назад»."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "Under Kane, the paper's ___ rose from a few thousand to hundreds of thousands of copies.",
          answers: ["circulation"],
          hint: "«тираж»",
          explanation: "Тираж газеты — circulation."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери: «Объяснить никто не мог только его последнее слово».",
          answer: "What nobody could explain was his last word.",
          distractors: ["who", "explained"]
        },
        {
          id: "e8",
          type: "match",
          prompt: "Сопоставь слово и перевод.",
          pairs: [
            ["tycoon", "магнат"],
            ["recluse", "затворник"],
            ["newsreel", "кинохроника"],
            ["legacy", "наследие"],
            ["estate", "поместье"]
          ]
        },
        {
          id: "e9",
          type: "listen",
          audio: "Thompson spoke to five people who had known Kane. Each of them was certain they understood him, and yet no two accounts agreed. By the end, what Thompson had was not an answer but a collection of contradictions.",
          prompt: "What did Thompson end up with?",
          options: ["A clear explanation of Kane's last word", "Contradictory accounts of Kane", "A confession from Kane's friend", "Kane's private diary"],
          answer: 1
        },
        {
          id: "e10",
          type: "dictation",
          audio: "Each witness remembered a completely different man."
        },
        {
          id: "e11",
          type: "speak",
          phrase: "There's more to him than meets the eye.",
          translation: "Он не так прост, как кажется."
        },
        {
          id: "e12",
          type: "reading",
          title: "A portrait in fragments",
          passage: "When Citizen Kane opened in 1941, few people could have predicted that it would one day top lists of the greatest films ever made. Its director, Orson Welles, had come from radio and theater, and he approached cinema with the confidence of someone who did not yet know which rules were supposed to be unbreakable.\n\nThe story is deceptively simple. Charles Foster Kane, a newspaper tycoon who has amassed an enormous fortune, dies alone on his vast estate, uttering a single enigmatic word. A reporter is sent to discover what it meant. What follows is not a conventional biography but a series of interviews, each offering a different version of the man. To his business manager, Kane was a loyal and generous employer; to his oldest friend, he was an idealist who gradually betrayed his own principles; to his second wife, he was a controlling and lonely figure.\n\nIt is precisely this refusal to give a single, authoritative account that makes the film feel so modern. Viewers are invited to weigh the evidence themselves, much as a jury might. The famous final word becomes less a puzzle to be solved than a reminder that a life cannot be summed up in a headline.\n\nWelles also drew attention for his visual style: deep focus, dramatic low angles and ceilings that make rooms feel oppressive. Yet what audiences tend to remember is the human question at the center of the story: can money buy the one thing a person truly wants?",
          questions: [
            {
              prompt: "How is Kane's life presented in the film?",
              options: ["Through one reliable narrator", "Through several conflicting accounts", "Through Kane's own diary", "Through newspaper articles only"],
              answer: 1
            },
            {
              prompt: "According to the text, what makes the film feel modern?",
              options: ["Its use of color", "Its refusal to give one authoritative version", "Its happy ending", "Its short running time"],
              answer: 1
            },
            {
              prompt: "What does the author suggest about the famous last word?",
              options: ["It is mainly a reminder that a life can't be reduced to a headline", "It is a code that the reporter breaks", "It is the name of Kane's newspaper", "It has no connection to the rest of the story"],
              answer: 0
            }
          ]
        }
      ],
      summary: [
        "Citizen Kane (1941), Orson Welles: репортёр восстанавливает жизнь магната по рассказам тех, кто его знал.",
        "Лексика: tycoon, circulation, amass a fortune, recluse, legacy, in retrospect.",
        "Cleft-предложения выделяют главное: What nobody understood was…, It was Leland who…",
        "Одни и те же поступки можно назвать determined или ruthless — выбор слова задаёт оценку."
      ],
      sources: [{ title: "Wikipedia: Citizen Kane", url: "https://en.wikipedia.org/wiki/Citizen_Kane", license: "CC BY-SA 4.0" }]
    },
    {
      id: "c2-u7-l2",
      title: "12 Angry Men (1957)",
      topic: "Film vocabulary: juries, evidence and persuasion",
      grammarRef: "subjunctive",
      theory: "**О фильме.** «12 разгневанных мужчин» (12 Angry Men, 1957) — судебная драма, дебют Сидни Люмета в большом кино. Почти весь фильм — одна комната в нью-йоркском суде в душный летний день. Двенадцать присяжных должны решить судьбу восемнадцатилетнего юноши, обвиняемого в убийстве отца. Решение должно быть единогласным, и на кону жизнь человека. Все уверены, что дело ясное, — кроме присяжного номер 8 (Генри Фонда), архитектора, который голосует «не виновен» просто потому, что хочет сначала всё обсудить. Чем кончится спор, мы не скажем.\n\n**Зачем смотреть на C2.** Это учебник аргументации: как сомневаться вслух, не обвиняя; как разбирать улики; как предрассудки маскируются под «здравый смысл». Слушай, как присяжный 8 смягчает свои реплики и задаёт вопросы вместо утверждений, а самые громкие спорщики, наоборот, говорят категорично и переходят на личности.\n\n**Что на уроке:**\n- юридическая лексика: verdict, unanimous, reasonable doubt, testimony;\n- сослагательное наклонение для требований и рекомендаций: It is essential that every juror be heard. I insist that we look at the evidence again.;\n- приёмы убеждения и вежливого несогласия.\n\n**Типичная ошибка:** после insist, demand, essential, vital в формальном английском глагол стоит в базовой форме без -s: It's vital that he **have** a fair hearing, а не has.",
      examples: [
        ["The jury must reach a unanimous verdict.", "Присяжные должны вынести единогласный вердикт."],
        ["Juror 8 is the only one to vote not guilty at first.", "Поначалу присяжный номер 8 единственный голосует «не виновен»."],
        ["It is essential that every piece of evidence be examined.", "Крайне важно, чтобы каждая улика была изучена."],
        ["He insists that the others take the case seriously.", "Он настаивает, чтобы остальные отнеслись к делу серьёзно."],
        ["The testimony of an eyewitness is not always reliable.", "Показания очевидца не всегда надёжны."],
        ["Prejudice, not evidence, drives some of the jurors.", "Некоторыми присяжными движут предрассудки, а не улики."]
      ],
      vocab: [
        { word: "jury", ipa: "/ˈdʒʊri/", translation: "присяжные, суд присяжных", example: "The jury retires to a small, stuffy room." },
        { word: "juror", ipa: "/ˈdʒʊrər/", translation: "присяжный", example: "Each juror is known only by a number." },
        { word: "verdict", ipa: "/ˈvɜːrdɪkt/", translation: "вердикт", example: "Most of them want to deliver a verdict within minutes." },
        { word: "unanimous", ipa: "/juˈnænɪməs/", translation: "единогласный", example: "The decision has to be unanimous." },
        { word: "defendant", ipa: "/dɪˈfendənt/", translation: "подсудимый", example: "The defendant is barely eighteen." },
        { word: "reasonable doubt", ipa: "/ˈriːzənəbəl ˈdaʊt/", translation: "обоснованное сомнение", example: "He only wants to know if there is reasonable doubt." },
        { word: "testimony", ipa: "/ˈtestəmoʊni/", translation: "показания", example: "Two witnesses gave testimony against the boy." },
        { word: "eyewitness", ipa: "/ˈaɪwɪtnəs/", translation: "очевидец", example: "How much can an eyewitness really see at night?" },
        { word: "to deliberate", ipa: "/dɪˈlɪbəreɪt/", translation: "совещаться, обдумывать", example: "The jurors deliberate for hours in the heat." },
        { word: "holdout", ipa: "/ˈhoʊldaʊt/", translation: "тот, кто не соглашается с большинством", example: "As the only holdout, he faces open hostility." },
        { word: "prejudice", ipa: "/ˈpredʒədɪs/", translation: "предубеждение, предрассудок", example: "One juror's prejudice becomes impossible to ignore." },
        { word: "circumstantial", ipa: "/ˌsɜːrkəmˈstænʃəl/", translation: "косвенный (об уликах)", example: "Much of the evidence turns out to be circumstantial." },
        { word: "burden of proof", ipa: "/ˈbɜːrdən əv ˈpruːf/", translation: "бремя доказательства", example: "The burden of proof lies with the prosecution, not the defendant." }
      ],
      phrases: [
        ["Let's not rush to judgment.", "Давайте не будем спешить с выводами."],
        ["Hear me out.", "Выслушайте меня."],
        ["I'm not saying he's innocent. I'm saying I'm not sure.", "Я не говорю, что он невиновен. Я говорю, что не уверен."],
        ["Can we really be certain?", "Можем ли мы быть по-настоящему уверены?"],
        ["Let's stick to the facts.", "Давайте держаться фактов."]
      ],
      dialogue: {
        title: "One vote against eleven",
        context: "Комната присяжных, первые минуты обсуждения. Присяжный 3 раздражён, присяжный 8 настаивает на разговоре. Сцена придумана для курса.",
        lines: [
          { speaker: "Juror 3", text: "Eleven to one. Are you seriously going to keep us here all afternoon?", translation: "Одиннадцать против одного. Вы что, всерьёз собираетесь держать нас тут весь день?" },
          { speaker: "Juror 8", text: "I'm not trying to keep anyone. I just think it's essential that we talk about it first.", translation: "Я никого не держу. Просто считаю, что сначала необходимо всё обсудить." },
          { speaker: "Juror 3", text: "Talk about what? Two witnesses saw it. The case is closed.", translation: "Что обсуждать? Двое свидетелей всё видели. Дело закрыто." },
          { speaker: "Juror 8", text: "Maybe. But a boy's life is at stake. Doesn't he deserve an hour of our time?", translation: "Может быть. Но на кону жизнь парня. Неужели он не заслуживает часа нашего времени?" },
          { speaker: "Juror 3", text: "So you think he's innocent?", translation: "Значит, вы считаете, что он невиновен?" },
          { speaker: "Juror 8", text: "I don't know. That's the point. If there's reasonable doubt, the law demands that we say so.", translation: "Не знаю. В этом-то и дело. Если есть обоснованное сомнение, закон требует, чтобы мы это признали." },
          { speaker: "Juror 3", text: "Doubt? You heard the testimony. What more do you want?", translation: "Сомнение? Вы слышали показания. Чего вам ещё надо?" },
          { speaker: "Juror 8", text: "I'd like us to look at it again, piece by piece, as if we were hearing it for the first time.", translation: "Я бы хотел, чтобы мы разобрали всё заново, по пунктам, как будто слышим впервые." },
          { speaker: "Juror 3", text: "Fine. One hour. And then we vote.", translation: "Ладно. Час. А потом голосуем." },
          { speaker: "Juror 8", text: "That's all I'm asking.", translation: "Больше я ни о чём не прошу." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Why does Juror 8 vote not guilty at the start?",
          options: ["He is sure the boy is innocent", "He wants the jury to discuss the case first", "He knows the defendant personally", "He wants to go home early"],
          answer: 1,
          explanation: "Он не утверждает, что парень невиновен, — он хочет сначала обсудить улики."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which sentence uses the subjunctive correctly?",
          options: ["It is vital that he has a fair hearing.", "It is vital that he have a fair hearing.", "It is vital that he had a fair hearing.", "It is vital that he having a fair hearing."],
          answer: 1,
          explanation: "После It is vital that… в формальном стиле — сослагательное наклонение: базовая форма have."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Evidence that suggests a fact indirectly, without proving it, is…",
          options: ["circumstantial", "unanimous", "eyewitness", "deliberate"],
          answer: 0,
          explanation: "Circumstantial evidence — косвенные улики."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "The judge reminds them that the verdict must be ___.",
          answers: ["unanimous"],
          hint: "«единогласным»",
          explanation: "Unanimous — единогласный."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Juror 8 insists that the knife ___ examined again.",
          answers: ["be"],
          hint: "сослагательное наклонение, глагол to be",
          explanation: "Insist that + подлежащее + базовая форма: the knife be examined."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "The burden of ___ lies with the prosecution.",
          answers: ["proof"],
          hint: "«бремя доказательства»",
          explanation: "The burden of proof — бремя доказательства."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери: «Он требует, чтобы каждого присяжного выслушали».",
          answer: "He demands that every juror be heard.",
          distractors: ["is", "hears"]
        },
        {
          id: "e8",
          type: "match",
          prompt: "Сопоставь слово и определение.",
          pairs: [
            ["verdict", "the decision a jury reaches"],
            ["defendant", "the person accused in court"],
            ["testimony", "what a witness says in court"],
            ["holdout", "someone who refuses to agree with the majority"],
            ["prejudice", "an opinion formed without fair reason"]
          ]
        },
        {
          id: "e9",
          type: "listen",
          audio: "I'm not asking you to change your vote. I'm asking you to consider whether a witness who saw everything through the windows of a passing train could be completely certain of what she saw.",
          prompt: "What is the speaker questioning?",
          options: ["Whether the witness was honest", "Whether the witness could be sure of what she saw", "Whether the train was on time", "Whether the jury should vote again immediately"],
          answer: 1
        },
        {
          id: "e10",
          type: "dictation",
          audio: "If there's reasonable doubt, we have to say so."
        },
        {
          id: "e11",
          type: "speak",
          phrase: "I'm not saying he's innocent. I'm saying I'm not sure.",
          translation: "Я не говорю, что он невиновен. Я говорю, что не уверен."
        },
        {
          id: "e12",
          type: "reading",
          title: "Twelve men in a room",
          passage: "There are films that dazzle with spectacle, and there are films that hold an audience with nothing but conversation. 12 Angry Men, Sidney Lumet's first feature, belongs firmly to the second kind. Almost the entire story unfolds in a single jury room on one of the hottest days of the year, and yet the tension rarely lets up.\n\nThe premise is stark. A teenage boy stands accused of killing his father, and the jury's verdict must be unanimous. At the first vote, eleven men are ready to convict. Only Juror 8, an architect, raises his hand for not guilty. He does not claim that the boy is innocent; he simply insists that a decision of such gravity be preceded by a proper discussion.\n\nWhat makes the film so instructive is not the question of guilt but the anatomy of persuasion. Juror 8 rarely makes bold assertions. Instead, he asks questions, concedes small points and invites the others to test the evidence themselves. His opponents, by contrast, rely on volume, impatience and, in some cases, open prejudice. Lumet's camera gradually moves closer to the faces, so that the room seems to shrink as the pressure builds.\n\nDecades later, the film is still shown to law students and managers alike. Its lesson is uncomfortable but enduring: certainty is often less a matter of evidence than of temperament, and it takes considerable courage to be the only person in the room who says, quietly, that he is not sure.",
          questions: [
            {
              prompt: "What does Juror 8 insist on?",
              options: ["An immediate second vote", "A proper discussion before the decision", "Calling new witnesses", "Leaving the room"],
              answer: 1
            },
            {
              prompt: "How do his opponents mainly try to win the argument?",
              options: ["By careful questions", "By new evidence", "By volume, impatience and prejudice", "By quoting the law"],
              answer: 2
            },
            {
              prompt: "What lesson does the author draw from the film?",
              options: ["Juries should be abolished", "Certainty often depends on temperament rather than evidence", "Architects make the best jurors", "Hot weather makes people honest"],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "12 Angry Men (1957), Sidney Lumet: один присяжный против одиннадцати, вердикт должен быть единогласным.",
        "Лексика суда: verdict, unanimous, defendant, testimony, reasonable doubt, burden of proof.",
        "Сослагательное наклонение: insist / demand / it is essential that + базовая форма (be, have, take).",
        "Убеждает не громкость, а вопросы и уступки: Hear me out. Can we really be certain?"
      ],
      sources: [{ title: "Wikipedia: 12 Angry Men (1957 film)", url: "https://en.wikipedia.org/wiki/12_Angry_Men_(1957_film)", license: "CC BY-SA 4.0" }]
    },
    {
      id: "c2-u7-l3",
      title: "Amadeus (1984)",
      topic: "Film vocabulary: genius, envy and mediocrity",
      grammarRef: "unreal-past",
      theory: "**О фильме.** «Амадей» (Amadeus, 1984) — эпическая драма Милоша Формана по пьесе Питера Шеффера, который сам написал сценарий. Пьеса, в свою очередь, выросла из пушкинского «Моцарта и Сальери». 1823 год: состарившийся придворный композитор Антонио Сальери попадает в лечебницу и утверждает, что погубил Моцарта. Молодой священник, отец Фоглер, приходит выслушать его исповедь, и Сальери рассказывает свою историю: как он, благочестивый и трудолюбивый, всю жизнь молил о таланте, а Бог щедро одарил вульгарного, смешливого юношу Вольфганга. Важно: перед нами **ненадёжный рассказчик**, и фильм — не исторический документ, а история зависти.\n\n**Зачем смотреть на C2.** Это фильм о словах не меньше, чем о музыке. Сальери говорит изысканно, с горькой иронией и самоуничижением; Моцарт — дерзко и по-детски. Контраст регистров — отличная тренировка слуха. И конечно, музыка Моцарта звучит почти в каждой сцене.\n\n**Что на уроке:**\n- лексика таланта и соперничества: prodigy, mediocrity, patron, commission;\n- нереальное прошлое для сожалений: If only I had been given…, I wish I could…, as if he had written it without effort;\n- оттенки: envy и jealousy, gifted и talented.\n\n**Совет:** envy — «хочу то, что есть у тебя», jealousy — чаще «боюсь потерять своё» (в отношениях). Сальери испытывает именно envy.",
      examples: [
        ["Salieri speaks of Mozart as if he were both a miracle and an insult.", "Сальери говорит о Моцарте так, будто тот одновременно чудо и оскорбление."],
        ["If only I had been given half his talent!", "Если бы мне дали хотя бы половину его таланта!"],
        ["Mozart writes music as though it cost him no effort at all.", "Моцарт пишет музыку так, словно ему это ничего не стоит."],
        ["The emperor was the most powerful patron in Vienna.", "Император был самым влиятельным покровителем в Вене."],
        ["Salieri dreads being remembered as a mediocrity.", "Сальери боится, что его запомнят как посредственность."],
        ["Mozart had been a child prodigy, touring Europe with his father.", "Моцарт был вундеркиндом и ездил с отцом по Европе."]
      ],
      vocab: [
        { word: "prodigy", ipa: "/ˈprɑːdədʒi/", translation: "вундеркинд", example: "As a child prodigy, Mozart performed for kings." },
        { word: "mediocrity", ipa: "/ˌmiːdiˈɑːkrəti/", translation: "посредственность", example: "Salieri fears that history will remember him as a mediocrity." },
        { word: "court composer", ipa: "/ˈkɔːrt kəmˈpoʊzər/", translation: "придворный композитор", example: "As court composer, Salieri enjoys status and security." },
        { word: "patron", ipa: "/ˈpeɪtrən/", translation: "покровитель, меценат", example: "Without a wealthy patron, a composer could barely survive." },
        { word: "commission", ipa: "/kəˈmɪʃən/", translation: "заказ (на произведение)", example: "A mysterious commission arrives for a requiem." },
        { word: "virtuoso", ipa: "/ˌvɜːrtʃuˈoʊsoʊ/", translation: "виртуоз", example: "He improvises at the keyboard like a true virtuoso." },
        { word: "effortless", ipa: "/ˈefərtləs/", translation: "лёгкий, без видимых усилий", example: "What torments Salieri is how effortless it all seems." },
        { word: "vulgar", ipa: "/ˈvʌlɡər/", translation: "вульгарный, грубый", example: "Mozart's vulgar jokes shock the court." },
        { word: "to confess", ipa: "/kənˈfes/", translation: "исповедоваться, признаваться", example: "The old man agrees to confess to the young priest." },
        { word: "unreliable narrator", ipa: "/ˌʌnrɪˈlaɪəbəl ˈnæreɪtər/", translation: "ненадёжный рассказчик", example: "Salieri is a classic unreliable narrator." },
        { word: "rivalry", ipa: "/ˈraɪvəlri/", translation: "соперничество", example: "The rivalry exists mostly in Salieri's head." },
        { word: "to resent", ipa: "/rɪˈzent/", translation: "негодовать, затаить обиду", example: "He resents a God who seems to mock him." }
      ],
      phrases: [
        ["Some people make it look easy.", "Некоторым всё даётся легко."],
        ["Credit where credit's due.", "Отдадим должное."],
        ["Talent isn't everything.", "Талант — это ещё не всё."],
        ["It's just not fair.", "Это просто несправедливо."]
      ],
      dialogue: {
        title: "A confession",
        context: "Лечебница, 1823 год. Старый Сальери разговаривает с отцом Фоглером. Сцена придумана для курса.",
        lines: [
          { speaker: "Father Vogler", text: "I'm told you wish to confess, Signor Salieri.", translation: "Мне сказали, что вы хотите исповедоваться, синьор Сальери." },
          { speaker: "Salieri", text: "Confess? Perhaps. Or perhaps I simply want someone to listen before it's too late.", translation: "Исповедоваться? Возможно. А может, мне просто нужно, чтобы кто-то выслушал, пока не поздно." },
          { speaker: "Father Vogler", text: "Then tell me what troubles you.", translation: "Тогда расскажите, что вас мучает." },
          { speaker: "Salieri", text: "All my life I asked for one thing: to serve God through music. I worked, I prayed, I was obedient.", translation: "Всю жизнь я просил об одном: служить Богу музыкой. Я трудился, молился, был послушен." },
          { speaker: "Father Vogler", text: "And was your prayer not answered? You became court composer.", translation: "И разве ваша молитва не была услышана? Вы стали придворным композитором." },
          { speaker: "Salieri", text: "It was answered, Father. Just not for me. It was answered for a giggling boy who wrote masterpieces as if he were copying them down.", translation: "Услышана, отче. Только не для меня. Для хихикающего мальчишки, который писал шедевры так, будто просто переписывал их." },
          { speaker: "Father Vogler", text: "You speak of him with great bitterness.", translation: "Вы говорите о нём с большой горечью." },
          { speaker: "Salieri", text: "If only I had been given a fraction of his gift, I would have been grateful. Instead I was given just enough to recognize it.", translation: "Будь у меня хотя бы крупица его дара, я был бы благодарен. А мне дали ровно столько, чтобы его распознать." },
          { speaker: "Father Vogler", text: "Envy is a heavy burden to carry for so long.", translation: "Зависть — тяжкая ноша, если нести её так долго." },
          { speaker: "Salieri", text: "Heavier than you can imagine. Sit down, Father. It's a long story.", translation: "Тяжелее, чем вы можете представить. Присаживайтесь, отче. История долгая." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "How is the story in Amadeus told?",
          options: ["By Mozart in his letters", "By the old Salieri to a young priest", "By Mozart's wife after his death", "By a modern historian"],
          answer: 1,
          explanation: "Сальери рассказывает историю отцу Фоглеру в виде воспоминаний."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Salieri wants what Mozart has. The precise word for his feeling is…",
          options: ["envy", "jealousy", "pity", "nostalgia"],
          answer: 0,
          explanation: "Envy — желание иметь то, что есть у другого. Jealousy — страх потерять своё, обычно в отношениях."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Choose the correct sentence.",
          options: ["If only I have been born with his gift!", "If only I had been born with his gift!", "If only I would be born with his gift!", "If only I was being born with his gift!"],
          answer: 1,
          explanation: "Сожаление о прошлом: If only + Past Perfect."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "He plays as though he ___ composed the piece years ago.",
          answers: ["had"],
          hint: "нереальное прошлое после as though",
          explanation: "As though + Past Perfect: будто бы сочинил это давно (на деле — нет)."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "As a child ___, Mozart had performed for the crowned heads of Europe.",
          answers: ["prodigy"],
          hint: "«вундеркинд»",
          explanation: "Child prodigy — вундеркинд."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "A stranger in a mask offers Mozart a ___ to write a requiem.",
          answers: ["commission"],
          hint: "«заказ»",
          explanation: "Commission — заказ на произведение искусства."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери: «Хотел бы я, чтобы мне дали хоть часть его таланта».",
          answer: "I wish I had been given some of his talent.",
          distractors: ["have", "would"]
        },
        {
          id: "e8",
          type: "match",
          prompt: "Сопоставь слово и перевод.",
          pairs: [
            ["prodigy", "вундеркинд"],
            ["patron", "покровитель"],
            ["virtuoso", "виртуоз"],
            ["rivalry", "соперничество"],
            ["effortless", "без видимых усилий"]
          ]
        },
        {
          id: "e9",
          type: "listen",
          audio: "What tormented him was not that the young man was talented. Many people were talented. It was that the music seemed to arrive fully formed, without a single correction, as if someone else were dictating it.",
          prompt: "What tormented the speaker most?",
          options: ["The young man's rudeness", "That the music came so effortlessly", "That nobody liked the music", "The young man's poverty"],
          answer: 1
        },
        {
          id: "e10",
          type: "dictation",
          audio: "He writes music as if it costs him nothing.",
          alternatives: ["He writes music as if it cost him nothing."]
        },
        {
          id: "e11",
          type: "speak",
          phrase: "Talent isn't everything, but it certainly helps.",
          translation: "Талант — это ещё не всё, но он определённо помогает."
        },
        {
          id: "e12",
          type: "reading",
          title: "Genius and its witness",
          passage: "It would be a mistake to watch Amadeus as a history lesson. Peter Shaffer, who adapted his own stage play for Miloš Forman's film, was never interested in what actually happened between Mozart and Salieri. The rumor that the older composer had poisoned the younger one had circulated in Vienna for years, and Pushkin had already turned it into a short tragedy. Shaffer took the legend and asked a different question: what would it feel like to be talented enough to recognize genius, but not talented enough to possess it?\n\nThe answer is Salieri, played with extraordinary subtlety by F. Murray Abraham. He is respected, comfortably employed and admired at court. By any reasonable standard, his life is a success. Yet the arrival of Mozart, a giggling and often tactless young man, turns that success into a daily humiliation. Salieri can hear, better than almost anyone, how perfect the music is, and that very ability becomes his curse.\n\nCrucially, everything we see is filtered through Salieri's memory, and he is hardly an impartial witness. He wants us to believe that he was locked in a cosmic struggle with God, with Mozart as the weapon. Whether he truly did anything to harm his rival is left deliberately ambiguous.\n\nWhat makes the film universal is that few viewers are Mozarts. Most of us, at some point, have stood next to someone whose gifts seemed effortless and felt that quiet, corrosive question: why them and not me?",
          questions: [
            {
              prompt: "What question was Shaffer mainly interested in?",
              options: ["Whether Salieri really poisoned Mozart", "How it feels to recognize genius without having it", "How Mozart composed his operas", "Why Vienna loved music"],
              answer: 1
            },
            {
              prompt: "Why does the author call Salieri's ability a curse?",
              options: ["He cannot hear music well", "He hears exactly how perfect Mozart's music is", "He has lost his job at court", "He is forced to play Mozart's music"],
              answer: 1
            },
            {
              prompt: "According to the text, why does the film feel universal?",
              options: ["Everyone loves classical music", "Most people have envied someone more gifted", "It is historically accurate", "It has a happy ending"],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Amadeus (1984), Miloš Forman: история зависти Сальери к Моцарту, рассказанная ненадёжным рассказчиком.",
        "Лексика: prodigy, mediocrity, patron, commission, virtuoso, rivalry, resent.",
        "Сожаления и нереальность: If only I had been…, I wish I had…, as if / as though + прошедшее.",
        "Envy — хочу чужое, jealousy — боюсь потерять своё."
      ],
      sources: [{ title: "Wikipedia: Amadeus (film)", url: "https://en.wikipedia.org/wiki/Amadeus_(film)", license: "CC BY-SA 4.0" }]
    },
    {
      id: "c2-u7-l4",
      title: "No Country for Old Men (2007)",
      topic: "Film vocabulary: fate, chance and pursuit",
      grammarRef: "modal-perfects",
      theory: "**О фильме.** «Старикам тут не место» (No Country for Old Men, 2007) — неовестерн и криминальный триллер Джоэла и Итана Коэнов по роману Кормака Маккарти. Западный Техас, 1980 год. Охотник и ветеран Вьетнама Ллуэлин Мосс натыкается в пустыне на следы сорвавшейся сделки и забирает чемоданчик с двумя миллионами долларов. За деньгами отправляют наёмника Антона Чигура — человека пугающе спокойного и почти неуязвимого. А пожилой шериф Эд Том Белл пытается понять, что происходит с миром, который он больше не узнаёт. Финал не раскрываем: он и без того вызывает споры.\n\n**Зачем смотреть на C2.** Персонажи говорят мало, медленно и с южным акцентом — но каждая фраза нагружена подтекстом. Это идеальная школа «сдержанной» речи: угроза без единого грубого слова, тревога, выраженная одной шуткой. Обрати внимание на монологи шерифа Белла: в них много усталой иронии и размышлений о том, что могло бы быть иначе.\n\n**Что на уроке:**\n- лексика погони, судьбы и случая: pursuit, relentless, fate, on the run;\n- модальные перфекты для догадок и сожалений: He should have left the money. He must have known. It might have ended differently.;\n- слова для описания стиля: laconic, ominous, sparse.\n\n**Совет:** must have done — уверенная догадка о прошлом, can't have done — уверенное отрицание, should have done — упрёк или сожаление.",
      examples: [
        ["Moss should have left the briefcase where he found it.", "Моссу следовало оставить чемоданчик там, где он его нашёл."],
        ["He must have known that someone would come looking for the money.", "Он наверняка понимал, что за деньгами кто-нибудь придёт."],
        ["The sheriff feels weary and out of place in a changing world.", "Шериф чувствует себя усталым и чужим в меняющемся мире."],
        ["The pursuit is relentless, and Moss is always one step ahead — or behind.", "Погоня неумолима, и Мосс всегда на шаг впереди — или позади."],
        ["The characters are laconic: they rarely say more than they need to.", "Персонажи немногословны: они редко говорят больше необходимого."],
        ["Chance seems to decide more than anyone's plans.", "Случай, похоже, решает больше, чем чьи-либо планы."]
      ],
      vocab: [
        { word: "hitman", ipa: "/ˈhɪtmæn/", translation: "наёмный убийца", example: "The hitman is calm, patient and almost impossible to reason with." },
        { word: "briefcase", ipa: "/ˈbriːfkeɪs/", translation: "чемоданчик, портфель", example: "The briefcase holds two million dollars." },
        { word: "pursuit", ipa: "/pərˈsuːt/", translation: "погоня, преследование", example: "Most of the film is one long pursuit across Texas." },
        { word: "relentless", ipa: "/rɪˈlentləs/", translation: "неумолимый, безжалостный", example: "His pursuer is relentless." },
        { word: "fate", ipa: "/feɪt/", translation: "судьба, рок", example: "Is it fate or just bad luck?" },
        { word: "on the run", ipa: "/ɑːn ðə ˈrʌn/", translation: "в бегах", example: "Moss spends days on the run, moving from motel to motel." },
        { word: "sheriff", ipa: "/ˈʃerɪf/", translation: "шериф", example: "The sheriff is close to retirement." },
        { word: "weary", ipa: "/ˈwɪri/", translation: "усталый, утомлённый", example: "He speaks in a weary, ironic voice." },
        { word: "ominous", ipa: "/ˈɑːmɪnəs/", translation: "зловещий", example: "An ominous silence hangs over the empty motel." },
        { word: "laconic", ipa: "/ləˈkɑːnɪk/", translation: "лаконичный, немногословный", example: "Westerns are full of laconic heroes." },
        { word: "sparse", ipa: "/spɑːrs/", translation: "скудный, скупой", example: "The film uses sparse dialogue and almost no music." },
        { word: "in over one's head", ipa: "/ɪn ˌoʊvər wʌnz ˈhed/", translation: "влипнуть, ввязаться в то, что не по силам", example: "Moss is in over his head, but he refuses to admit it." }
      ],
      phrases: [
        ["You're in over your head.", "Ты ввязался в то, что тебе не по зубам."],
        ["Some things you can't outrun.", "От некоторых вещей не убежишь."],
        ["Times have changed.", "Времена изменились."],
        ["Keep your head down.", "Не высовывайся."]
      ],
      dialogue: {
        title: "Too late to give it back",
        context: "Шериф Белл разговаривает с Карлой Джин, женой Мосса, и просит помочь найти её мужа, пока не поздно. Сцена придумана для курса.",
        lines: [
          { speaker: "Bell", text: "Ma'am, I'm not here to arrest anybody. I'm here because I think your husband is in trouble.", translation: "Мэм, я не собираюсь никого арестовывать. Я пришёл, потому что, по-моему, ваш муж в беде." },
          { speaker: "Carla Jean", text: "Llewelyn can take care of himself, Sheriff.", translation: "Ллуэлин сам о себе позаботится, шериф." },
          { speaker: "Bell", text: "I don't doubt it. But the man looking for him isn't the kind you reason with.", translation: "Не сомневаюсь. Но человек, который его ищет, не из тех, с кем можно договориться." },
          { speaker: "Carla Jean", text: "You make it sound like he's already lost.", translation: "Вы говорите так, будто он уже проиграл." },
          { speaker: "Bell", text: "Not yet. But he should have called us the day he found that case.", translation: "Пока нет. Но ему следовало позвонить нам в тот же день, когда он нашёл этот чемодан." },
          { speaker: "Carla Jean", text: "Maybe he thought nobody would miss it.", translation: "Может, он думал, что никто не хватится." },
          { speaker: "Bell", text: "He can't have believed that. Not for one minute. People don't leave that kind of money lying around.", translation: "Не мог он в это верить. Ни минуты. Такие деньги просто так не бросают." },
          { speaker: "Carla Jean", text: "So what do I do?", translation: "И что мне делать?" },
          { speaker: "Bell", text: "If he calls, tell him it's not too late. Tell him I'll meet him anywhere he likes.", translation: "Если позвонит, скажите, что ещё не поздно. Скажите, что я встречусь с ним где угодно." },
          { speaker: "Carla Jean", text: "And if it is too late?", translation: "А если всё-таки поздно?" },
          { speaker: "Bell", text: "Then I'll have been wrong about a lot of things. It wouldn't be the first time.", translation: "Тогда, значит, я во многом ошибался. Не в первый раз." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "What sets the plot in motion?",
          options: ["Moss is hired by the sheriff", "Moss finds a case of money in the desert", "Moss robs a bank", "Moss witnesses a crime in town"],
          answer: 1,
          explanation: "Мосс находит чемоданчик с деньгами на месте сорвавшейся сделки."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "«Он не мог этого не знать» — which sentence expresses this?",
          options: ["He should have known.", "He must have known.", "He might have known.", "He needn't have known."],
          answer: 1,
          explanation: "Must have done — уверенная догадка о прошлом. Should have — упрёк, might have — неуверенное предположение."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Which adjective best describes speech that uses very few words?",
          options: ["laconic", "verbose", "ominous", "relentless"],
          answer: 0,
          explanation: "Laconic — немногословный. Verbose — наоборот, многословный."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "He ___ have taken the money. It brought him nothing but trouble.",
          answers: ["shouldn't", "should not"],
          hint: "«не следовало»",
          explanation: "Shouldn't have done — сожаление о том, что было сделано."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "After taking the money, Moss is on the ___ for the rest of the film.",
          answers: ["run"],
          hint: "«в бегах»",
          explanation: "On the run — в бегах."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "The sheriff sounds ___ and a little bitter, like a man who has seen too much.",
          answers: ["weary", "tired", "exhausted", "worn out", "world-weary"],
          hint: "«усталый»",
          explanation: "Weary — книжное «усталый, утомлённый»; подходят и tired, exhausted."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери: «Это могло закончиться совсем иначе».",
          answer: "It might have ended very differently.",
          distractors: ["must", "ending"]
        },
        {
          id: "e8",
          type: "match",
          prompt: "Сопоставь слово и перевод.",
          pairs: [
            ["pursuit", "погоня"],
            ["fate", "судьба"],
            ["ominous", "зловещий"],
            ["relentless", "неумолимый"],
            ["sparse", "скупой, скудный"]
          ]
        },
        {
          id: "e9",
          type: "listen",
          audio: "The sheriff has been doing this job for decades. He used to think he understood the people he dealt with. Now he isn't so sure, and part of him wonders whether it's time to step aside.",
          prompt: "How does the sheriff feel?",
          options: ["Excited about a new case", "Uncertain and thinking about leaving his job", "Angry with his colleagues", "Confident that he will win"],
          answer: 1
        },
        {
          id: "e10",
          type: "dictation",
          audio: "He should have left the money where he found it."
        },
        {
          id: "e11",
          type: "speak",
          phrase: "You're in over your head, and you know it.",
          translation: "Ты ввязался не в своё дело, и сам это знаешь."
        },
        {
          id: "e12",
          type: "reading",
          title: "A western without heroes",
          passage: "On paper, No Country for Old Men has all the ingredients of a classic western: a vast, empty landscape, a stolen fortune, a lone pursuer and an aging lawman. Yet Joel and Ethan Coen, adapting Cormac McCarthy's novel, use these familiar elements to unsettle rather than reassure the audience.\n\nThe story begins with a choice. Llewelyn Moss, a welder and Vietnam veteran out hunting in West Texas, stumbles upon the aftermath of a deal gone wrong and walks away with a case full of cash. It is a decision that any viewer might understand, and that almost any viewer, in hindsight, would advise him against. From that moment, he is pursued by a man who seems to operate by a private logic of his own, indifferent to pleas, bargains or reason.\n\nWhat is striking is how little the characters say. The dialogue is sparse, the soundtrack almost silent, and much of the tension comes from waiting: a door that may or may not open, a phone that may or may not ring. The film trusts its audience to fill the silences.\n\nAt its heart, however, is Sheriff Ed Tom Bell, played by Tommy Lee Jones. He is not the hero who arrives in time; he is a man who suspects that the world has changed faster than he can follow. His quiet reflections give the film its title and its melancholy. Rarely has a thriller been so concerned with what it means to grow old.",
          questions: [
            {
              prompt: "How do the Coens use the elements of a western?",
              options: ["To comfort the audience", "To unsettle the audience", "To make a comedy", "To tell a love story"],
              answer: 1
            },
            {
              prompt: "Where does much of the film's tension come from?",
              options: ["Loud music", "Long speeches", "Silence and waiting", "Car chases in the city"],
              answer: 2
            },
            {
              prompt: "How is Sheriff Bell described?",
              options: ["As a classic action hero", "As a man struggling with a world that has changed", "As the main villain", "As a young and ambitious officer"],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "No Country for Old Men (2007), Joel and Ethan Coen: найденные деньги, неумолимая погоня и усталый шериф.",
        "Лексика: pursuit, relentless, fate, on the run, ominous, laconic, in over one's head.",
        "Модальные перфекты: must have (наверняка), can't have (не мог), should have (следовало), might have (возможно).",
        "Сдержанная речь может звучать страшнее крика: подтекст важнее слов."
      ],
      sources: [{ title: "Wikipedia: No Country for Old Men (film)", url: "https://en.wikipedia.org/wiki/No_Country_for_Old_Men_(film)", license: "CC BY-SA 4.0" }]
    },
    {
      id: "c2-u7-l5",
      title: "The Imitation Game (2014)",
      topic: "Film vocabulary: codes, secrecy and war",
      grammarRef: "inversion",
      theory: "**О фильме.** «Игра в имитацию» (The Imitation Game, 2014) — биографический триллер Мортена Тильдума по сценарию Грэма Мура, основанный на биографии «Алан Тьюринг: Энигма» Эндрю Ходжеса. Вторая мировая война: блестящий и неуживчивый математик Алан Тьюринг (Бенедикт Камбербэтч) попадает в Блетчли-парк, где британские шифровальщики пытаются взломать немецкую «Энигму». Настройки машины меняются каждый день, и ручной перебор безнадёжен, поэтому Тьюринг строит собственную дешифровальную машину, которую в фильме называют «Кристофер». Рядом с ним — талантливая Джоан Кларк (Кира Найтли) и команда, которая поначалу едва его выносит. Историю обрамляет полицейское расследование начала 1950-х.\n\n**Зачем смотреть на C2.** Британская интеллектуальная речь в чистом виде: сухой юмор, понимание с полуслова, вежливость, за которой прячется колкость. Тьюринг, наоборот, понимает всё буквально и не считывает подтекст — на этом построены многие сцены. Помни, что это художественный фильм: в Википедии отмечено, что многие эпизоды и персонажи вымышлены или сильно изменены.\n\n**Что на уроке:**\n- лексика шифров и секретности: cipher, decrypt, classified, crack a code;\n- инверсия для драматического эффекта: Never had they faced such a problem. Only by building a machine could they win.;\n- слова-характеристики: eccentric, ingenious, abrasive.\n\n**Совет:** после Only by…, Not until…, Never… в начале предложения идёт вопросительный порядок слов: Only then **did they** realize…",
      examples: [
        ["The Enigma settings changed every single day.", "Настройки «Энигмы» менялись каждый день."],
        ["Never had the codebreakers faced a problem of this scale.", "Никогда ещё шифровальщикам не приходилось решать задачу такого масштаба."],
        ["Only by building a machine could Turing hope to keep up.", "Только построив машину, Тьюринг мог надеяться успевать."],
        ["The work at Bletchley Park was strictly classified.", "Работа в Блетчли-парке была строго засекречена."],
        ["Joan Clarke was recruited after solving a fiendish crossword.", "Джоан Кларк пригласили в команду после того, как она решила зверски трудный кроссворд."],
        ["His colleagues found him arrogant, but they could not deny he was ingenious.", "Коллеги считали его высокомерным, но не могли не признать его гениальность."],
        ["Not until much later did the public learn what had happened there.", "Лишь гораздо позже общество узнало, что там происходило."]
      ],
      vocab: [
        { word: "codebreaker", ipa: "/ˈkoʊdˌbreɪkər/", translation: "дешифровщик, взломщик кодов", example: "The codebreakers worked in wooden huts in the countryside." },
        { word: "cipher", ipa: "/ˈsaɪfər/", translation: "шифр", example: "The German cipher was considered unbreakable." },
        { word: "to decrypt", ipa: "/diːˈkrɪpt/", translation: "расшифровывать", example: "They had less than a day to decrypt each message." },
        { word: "to crack a code", ipa: "/tu ˈkræk ə ˈkoʊd/", translation: "взломать код", example: "Cracking the code by hand would take years." },
        { word: "classified", ipa: "/ˈklæsɪfaɪd/", translation: "засекреченный", example: "Everything they did was classified for decades." },
        { word: "intercepted", ipa: "/ˌɪntərˈseptɪd/", translation: "перехваченный", example: "Piles of intercepted messages arrived every morning." },
        { word: "eccentric", ipa: "/ɪkˈsentrɪk/", translation: "эксцентричный, чудаковатый", example: "Turing is portrayed as brilliant but eccentric." },
        { word: "ingenious", ipa: "/ɪnˈdʒiːniəs/", translation: "гениальный, остроумный (о решении)", example: "It was an ingenious way to narrow down the possibilities." },
        { word: "abrasive", ipa: "/əˈbreɪsɪv/", translation: "резкий, неприятный в общении", example: "His abrasive manner made him few friends at first." },
        { word: "to recruit", ipa: "/rɪˈkruːt/", translation: "набирать, вербовать", example: "They recruited people who were good at puzzles." },
        { word: "wartime", ipa: "/ˈwɔːrtaɪm/", translation: "военное время", example: "Wartime secrecy shaped every part of their lives." },
        { word: "breakthrough", ipa: "/ˈbreɪkθruː/", translation: "прорыв", example: "The team waited months for a breakthrough." }
      ],
      phrases: [
        ["This stays between us.", "Это останется между нами."],
        ["We're running out of time.", "У нас заканчивается время."],
        ["Two heads are better than one.", "Одна голова хорошо, а две лучше."],
        ["Let's look at it from a different angle.", "Давай посмотрим на это под другим углом."]
      ],
      dialogue: {
        title: "Another day, another key",
        context: "Блетчли-парк, раннее утро. Джоан Кларк и Хью Александер обсуждают работу и характер Тьюринга. Сцена придумана для курса.",
        lines: [
          { speaker: "Hugh", text: "Midnight again, and we're back to zero. Whatever we found yesterday is useless now.", translation: "Снова полночь, и мы опять на нуле. Всё, что нашли вчера, теперь бесполезно." },
          { speaker: "Joan", text: "Which is exactly why Alan wants a machine. No team of people could keep up with this by hand.", translation: "Именно поэтому Алан и хочет машину. Ни одна команда людей не успеет делать это вручную." },
          { speaker: "Hugh", text: "I don't doubt that he's clever. I just wish he were a little less unbearable.", translation: "Я не сомневаюсь, что он умён. Просто хотелось бы, чтобы он был чуть менее невыносим." },
          { speaker: "Joan", text: "He isn't trying to be rude. He simply says what he thinks, and he assumes everyone else does too.", translation: "Он не пытается грубить. Он просто говорит, что думает, и считает, что все остальные поступают так же." },
          { speaker: "Hugh", text: "Well, rarely have I met anyone so convinced he's the only person in the room who matters.", translation: "Что ж, редко я встречал человека, настолько уверенного, что в комнате важен только он." },
          { speaker: "Joan", text: "Then help him prove it. Only by working together will we get anywhere.", translation: "Тогда помогите ему это доказать. Только вместе мы чего-то добьёмся." },
          { speaker: "Hugh", text: "And if his machine never works?", translation: "А если его машина так и не заработает?" },
          { speaker: "Joan", text: "Then we'll have lost a few months. But if it does, we might save more lives than anyone will ever know.", translation: "Тогда мы потеряем несколько месяцев. А если заработает, мы, возможно, спасём больше жизней, чем кто-либо когда-нибудь узнает." },
          { speaker: "Hugh", text: "And we won't be allowed to tell a soul.", translation: "И нам нельзя будет рассказать ни одной живой душе." },
          { speaker: "Joan", text: "That's the job. Now, shall we get back to it?", translation: "Такая работа. Ну что, вернёмся к делу?" }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Why couldn't the codebreakers solve Enigma by hand?",
          options: ["The messages were in Latin", "The settings changed every day", "They had no intercepted messages", "The machine was destroyed"],
          answer: 1,
          explanation: "Ежедневная смена настроек делала ручной перебор безнадёжным."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Choose the correct sentence.",
          options: ["Only then they realized how close they were.", "Only then did they realize how close they were.", "Only then they did realize how close they were.", "Only then realized they how close they were."],
          answer: 1,
          explanation: "После Only then в начале предложения нужна инверсия со вспомогательным глаголом: did they realize."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Information that the government keeps officially secret is…",
          options: ["classified", "intercepted", "decrypted", "eccentric"],
          answer: 0,
          explanation: "Classified — засекреченный."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Never ___ they worked on a problem this difficult.",
          answers: ["had"],
          hint: "инверсия, Past Perfect",
          explanation: "Never + had + подлежащее + V3: Never had they worked…"
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Cracking the ___ by hand would have taken years.",
          answers: ["code", "cipher", "codes", "ciphers"],
          hint: "«код, шифр»",
          explanation: "Crack a code / a cipher — взломать шифр."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "His colleagues found him rude and ___, but they respected his mind.",
          answers: ["abrasive", "arrogant", "difficult", "eccentric"],
          hint: "«неприятный в общении, резкий»",
          explanation: "Abrasive — резкий, «колючий» в общении; подходят и arrogant, difficult."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери: «Только построив машину, они могли победить».",
          answer: "Only by building a machine could they win.",
          distractors: ["did", "built"]
        },
        {
          id: "e8",
          type: "match",
          prompt: "Сопоставь слово и определение.",
          pairs: [
            ["cipher", "a secret system for writing messages"],
            ["breakthrough", "a sudden important discovery"],
            ["to recruit", "to find and bring new people into a team"],
            ["ingenious", "very clever and original"],
            ["to decrypt", "to turn a coded message into plain text"]
          ]
        },
        {
          id: "e9",
          type: "listen",
          audio: "Every message we intercept tells us something, but only if we can read it before the day is over. By tomorrow morning, the settings will have changed and all our work will have to begin again.",
          prompt: "What is the main problem the speaker describes?",
          options: ["There are too few messages", "Their work becomes useless when the settings change", "Nobody can intercept messages", "The team refuses to work at night"],
          answer: 1
        },
        {
          id: "e10",
          type: "dictation",
          audio: "Only by working together will we get anywhere."
        },
        {
          id: "e11",
          type: "speak",
          phrase: "This stays between us. Nobody else can know.",
          translation: "Это останется между нами. Больше никто не должен знать."
        },
        {
          id: "e12",
          type: "reading",
          title: "Secrets in the countryside",
          passage: "For decades after the Second World War, very few people knew what had taken place at Bletchley Park, a country estate north of London. Behind its unremarkable fences, thousands of mathematicians, linguists, chess players and crossword enthusiasts worked to decrypt enemy communications. Their efforts remained classified long after the war, and many of them never told even their families what they had done.\n\nThe Imitation Game, directed by Morten Tyldum, brings this hidden world to the screen through the figure of Alan Turing. The film portrays him as brilliant, socially awkward and frequently abrasive, a man more comfortable with logic than with small talk. His central insight is that a problem created by a machine might best be solved by another machine. Persuading his superiors to fund such an unorthodox idea, however, proves almost as difficult as the mathematics.\n\nThe film is framed by a police investigation in the early 1950s, which gradually reveals how little the postwar world knew, or wished to know, about the man in front of it. This structure allows the story to move between the urgency of wartime and the quieter injustice that followed.\n\nHistorians have pointed out that the film takes considerable liberties: some characters are composites, and certain dramatic conflicts are invented. Viewers would therefore do well to treat it as an interpretation rather than a record. Even so, few films have done more to make Turing's name widely known.",
          questions: [
            {
              prompt: "Why did few people know about Bletchley Park for decades?",
              options: ["It was destroyed in the war", "The work there remained classified", "It was located abroad", "Nobody worked there"],
              answer: 1
            },
            {
              prompt: "What is Turing's central insight in the film?",
              options: ["A machine-made problem might be solved by a machine", "More people should be hired", "The enemy should be asked for the key", "The messages should be ignored"],
              answer: 0
            },
            {
              prompt: "What does the author advise viewers to do?",
              options: ["Treat the film as a precise historical record", "Treat the film as an interpretation", "Avoid the film entirely", "Watch only the wartime scenes"],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "The Imitation Game (2014), Morten Tyldum: Алан Тьюринг и взлом «Энигмы» в Блетчли-парке; это художественная интерпретация.",
        "Лексика: codebreaker, cipher, decrypt, crack a code, classified, breakthrough, ingenious, abrasive.",
        "Инверсия для эффекта: Never had they…, Only by building… could they…, Not until… did…",
        "После отрицательного или ограничительного слова в начале — вопросительный порядок слов."
      ],
      sources: [{ title: "Wikipedia: The Imitation Game", url: "https://en.wikipedia.org/wiki/The_Imitation_Game", license: "CC BY-SA 4.0" }]
    },
    {
      id: "c2-u7-l6",
      title: "Spotlight (2015)",
      topic: "Film vocabulary: investigative journalism",
      grammarRef: "hedging",
      theory: "**О фильме.** «В центре внимания» (Spotlight, 2015) — биографическая драма Тома Маккарти, который написал сценарий вместе с Джошем Сингером. Бостон, 2001 год. В газету The Boston Globe приходит новый главный редактор Марти Бэрон и просит небольшую команду журналистов-расследователей «Спотлайт» во главе с Уолтером «Робби» Робинсоном вернуться к старой теме: обвинениям в адрес священников местной архиепархии и подозрениям, что церковное руководство годами скрывало проблему. Журналисты Майк Резендес, Саша Пфайффер и Мэтт Кэрролл ищут источники, поднимают архивы и судебные документы. Фильм говорит о тяжёлой теме сдержанно, без подробностей, — в центре не преступления, а работа журналистов и молчание целого города.\n\n**Зачем смотреть на C2.** Это фильм о точности формулировок. Журналисты постоянно взвешивают слова: allegedly, reportedly, we can't confirm that yet. Обрати внимание, как они говорят с источниками и юристами: осторожно, с оговорками, но настойчиво. Ни одного лишнего пафоса.\n\n**Что на уроке:**\n- лексика расследования: source, allegation, corroborate, on the record, cover-up;\n- хеджирование в журналистике: allegedly, it appears that, sources suggest;\n- разница между on the record и off the record.\n\n**Совет:** allegedly и reportedly защищают автора: факт ещё не доказан, и журналист это честно показывает.",
      examples: [
        ["The new editor asks the team to take another look at an old story.", "Новый редактор просит команду ещё раз взглянуть на старую историю."],
        ["Each allegation has to be corroborated by at least two sources.", "Каждое обвинение должно подтверждаться как минимум двумя источниками."],
        ["Some people agree to talk, but only off the record.", "Некоторые соглашаются говорить, но только не для печати."],
        ["It appears that the problem was known for years.", "Похоже, о проблеме знали годами."],
        ["The reporters spend weeks going through court documents.", "Журналисты неделями изучают судебные документы."],
        ["What they uncover is not one case but a systemic cover-up.", "Они раскрывают не единичный случай, а систематическое сокрытие."]
      ],
      vocab: [
        { word: "investigative", ipa: "/ɪnˈvestɪɡeɪtɪv/", translation: "расследовательский", example: "Spotlight is the paper's investigative team." },
        { word: "allegation", ipa: "/ˌæləˈɡeɪʃən/", translation: "обвинение (ещё не доказанное)", example: "The allegations had been reported before, but nobody followed up." },
        { word: "allegedly", ipa: "/əˈledʒɪdli/", translation: "предположительно, якобы", example: "The documents were allegedly sealed by the court." },
        { word: "to corroborate", ipa: "/kəˈrɑːbəreɪt/", translation: "подтверждать (другими данными)", example: "They needed a second source to corroborate the story." },
        { word: "on the record", ipa: "/ɑːn ðə ˈrekərd/", translation: "официально, под запись (для печати)", example: "Will you say that on the record?" },
        { word: "off the record", ipa: "/ɔːf ðə ˈrekərd/", translation: "не для печати", example: "He spoke to them off the record." },
        { word: "cover-up", ipa: "/ˈkʌvərʌp/", translation: "сокрытие, замалчивание", example: "The story was not about one person but about a cover-up." },
        { word: "systemic", ipa: "/sɪˈstemɪk/", translation: "системный", example: "They realized the problem was systemic." },
        { word: "newsroom", ipa: "/ˈnuːzruːm/", translation: "редакция (помещение)", example: "The newsroom goes quiet when the editor walks in." },
        { word: "to sit on a story", ipa: "/tu ˈsɪt ɑːn ə ˈstɔːri/", translation: "придерживать материал, не публиковать", example: "They decided to sit on the story until it was complete." },
        { word: "scoop", ipa: "/skuːp/", translation: "сенсационный материал, эксклюзив", example: "A rival paper might get the scoop first." },
        { word: "paper trail", ipa: "/ˈpeɪpər treɪl/", translation: "документальный след", example: "The paper trail led to the archives." }
      ],
      phrases: [
        ["We need a second source.", "Нам нужен второй источник."],
        ["Let's not get ahead of ourselves.", "Давайте не будем забегать вперёд."],
        ["Follow the paper trail.", "Иди по документальному следу."],
        ["Can I quote you on that?", "Можно мне на вас сослаться?"]
      ],
      dialogue: {
        title: "Not ready yet",
        context: "Редакция газеты. Майк Резендес хочет публиковать материал, Робби Робинсон считает, что рано. Сцена придумана для курса.",
        lines: [
          { speaker: "Mike", text: "We've got enough, Robby. If we wait any longer, someone else is going to run it.", translation: "У нас достаточно, Робби. Если ещё подождём, это опубликует кто-нибудь другой." },
          { speaker: "Robby", text: "Possibly. But what we've got right now is a handful of names. That's a story about individuals.", translation: "Возможно. Но сейчас у нас горстка имён. Это история про отдельных людей." },
          { speaker: "Mike", text: "And that's not enough?", translation: "И этого мало?" },
          { speaker: "Robby", text: "Not if the real story is the system. We need to show that people at the top knew.", translation: "Мало, если настоящая история — про систему. Надо показать, что наверху знали." },
          { speaker: "Mike", text: "We have someone who says they knew.", translation: "У нас есть человек, который говорит, что знали." },
          { speaker: "Robby", text: "Off the record. And one source isn't corroboration. It would appear we're close, but close won't hold up.", translation: "Не для печати. А один источник — это не подтверждение. Похоже, мы близко, но «близко» не выдержит проверки." },
          { speaker: "Mike", text: "So we just sit on it?", translation: "Так что, просто придерживаем?" },
          { speaker: "Robby", text: "We keep digging. Go back to the court records. Somewhere there's a paper trail.", translation: "Продолжаем копать. Возвращайся к судебным материалам. Где-то должен быть документальный след." },
          { speaker: "Mike", text: "And if the other paper beats us to it?", translation: "А если другая газета нас опередит?" },
          { speaker: "Robby", text: "Then they'll have a scoop, and we'll have the whole story. I can live with that.", translation: "Тогда у них будет сенсация, а у нас — вся история целиком. Меня это устраивает." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Who asks the Spotlight team to return to the story?",
          options: ["A rival newspaper", "The newly arrived editor", "The city's mayor", "A police detective"],
          answer: 1,
          explanation: "Новый главный редактор Марти Бэрон просит команду вернуться к теме."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "A source says: «You can use the information, but don't name me or quote me.» This is…",
          options: ["on the record", "off the record", "a scoop", "a cover-up"],
          answer: 1,
          explanation: "Off the record — информация не для печати и без ссылки на источник."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Which sentence is the most cautious, as a careful reporter would write it?",
          options: ["The official hid the files.", "The official allegedly hid the files.", "Everyone knows the official hid the files.", "The official obviously hid the files."],
          answer: 1,
          explanation: "Allegedly показывает, что факт ещё не доказан; остальные варианты утверждают категорично."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "We can't publish this until another source can ___ it.",
          answers: ["corroborate", "confirm", "verify"],
          hint: "«подтвердить»",
          explanation: "Corroborate — подтвердить независимыми данными."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "It ___ that the problem had been known for years.",
          answers: ["appears", "seems", "appeared", "seemed", "would appear", "would seem"],
          hint: "«похоже, что…»",
          explanation: "It appears / seems (that)… — осторожное утверждение."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "The editors decided to ___ on the story until every fact was checked.",
          answers: ["sit"],
          hint: "«придержать материал»",
          explanation: "Sit on a story — не публиковать, придерживать."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери: «Похоже, мы близко, но этого недостаточно».",
          answer: "It would appear we're close, but that isn't enough.",
          distractors: ["appears", "seems"]
        },
        {
          id: "e8",
          type: "match",
          prompt: "Сопоставь слово и перевод.",
          pairs: [
            ["allegation", "обвинение"],
            ["cover-up", "сокрытие"],
            ["scoop", "эксклюзив"],
            ["newsroom", "редакция"],
            ["paper trail", "документальный след"]
          ]
        },
        {
          id: "e9",
          type: "listen",
          audio: "I understand you want to run it tomorrow. But right now we have one source who won't go on the record and a lot of educated guesses. Give me two more weeks.",
          prompt: "Why does the speaker want to wait?",
          options: ["The story is not interesting enough", "The evidence is not yet strong enough", "The editor is on vacation", "The paper has no space tomorrow"],
          answer: 1
        },
        {
          id: "e10",
          type: "dictation",
          audio: "We need a second source before we publish."
        },
        {
          id: "e11",
          type: "speak",
          phrase: "Let's not get ahead of ourselves. We need more evidence.",
          translation: "Давайте не будем забегать вперёд. Нам нужно больше доказательств."
        },
        {
          id: "e12",
          type: "reading",
          title: "The slow work of the truth",
          passage: "Films about journalism often favor dramatic moments: a reporter shouting into a phone, presses roaring into life, a villain unmasked at the last minute. Spotlight, directed by Tom McCarthy, deliberately resists most of these temptations. Its heroes spend their days in cramped offices, archives and doorways, asking polite questions and being politely refused.\n\nThe film follows the Boston Globe's small investigative team as it reopens a story that had surfaced before but had never been pursued in depth. Prompted by a new editor who is, crucially, an outsider to the city, the reporters begin to suspect that the issue is not a few isolated cases but something systemic, and that powerful institutions may have preferred silence to scandal.\n\nWhat gives the film its quiet force is its insistence on method. Every allegation must be corroborated; every source must be weighed; a single unverified claim could undermine months of work. The script is full of the careful, hedged language of professional reporting, and the tension comes less from danger than from doubt: are we sure enough to print this?\n\nThe film is equally interested in the community around the story. Several characters come to realize that the information had been within reach for years, and that they, too, had failed to look closely. It is this uncomfortable self-examination, rather than any triumph, that lingers. Spotlight suggests that institutions rarely change because of one heroic act; they change because someone was patient enough to check the facts.",
          questions: [
            {
              prompt: "How does Spotlight differ from many films about journalism?",
              options: ["It is full of action and chases", "It avoids dramatic clichés and focuses on everyday work", "It is a comedy", "It shows only the editors"],
              answer: 1
            },
            {
              prompt: "Where does the film's tension mainly come from?",
              options: ["Physical danger", "Doubt about whether the facts are solid enough", "A love story", "A rivalry between two editors"],
              answer: 1
            },
            {
              prompt: "What does the film suggest about how institutions change?",
              options: ["Through one heroic act", "Through patient fact-checking", "Through luck", "They never change"],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Spotlight (2015), Tom McCarthy: команда The Boston Globe расследует, как институты годами замалчивали проблему.",
        "Лексика: allegation, allegedly, corroborate, on / off the record, cover-up, paper trail, scoop.",
        "Хеджирование в журналистике: allegedly, reportedly, it appears that, sources suggest.",
        "Факт не публикуют, пока его не подтвердил второй источник."
      ],
      sources: [{ title: "Wikipedia: Spotlight (film)", url: "https://en.wikipedia.org/wiki/Spotlight_(film)", license: "CC BY-SA 4.0" }]
    },
    {
      id: "c2-u7-l7",
      title: "Arrival (2016)",
      topic: "Film vocabulary: language, contact and perception",
      grammarRef: "cleft-sentences",
      theory: "**О фильме.** «Прибытие» (Arrival, 2016) — научно-фантастическая драма Дени Вильнёва по сценарию Эрика Хайссерера, основанная на повести Теда Чана «История твоей жизни». Над Землёй одновременно появляются двенадцать инопланетных кораблей. Армия США приглашает лингвиста Луизу Бэнкс (Эми Адамс) и физика Иэна Доннелли (Джереми Реннер), чтобы понять, чего хотят пришельцы, — их называют гептаподами. Говорить с ними невозможно, но они пишут: круглыми логограммами, где один знак передаёт целую мысль. Пока Луиза учит их язык, страны всё хуже понимают друг друга, и напряжение растёт. Чем закончится контакт, не скажем: фильм лучше смотреть, ничего не зная заранее.\n\n**Зачем смотреть на C2.** Это редкий фильм, где лингвистика — главная интрига. В нём звучит идея, известная как гипотеза Сепира — Уорфа: язык, на котором мы думаем, влияет на то, как мы воспринимаем мир. Речь героев точная и спокойная, много терминов, но всё объясняется по ходу действия. Обрати внимание, как Луиза спорит с военными: почему нельзя сразу спросить «зачем вы прилетели?».\n\n**Что на уроке:**\n- лексика языка и коммуникации: linguist, logogram, decipher, ambiguity, fluency;\n- cleft-предложения, чтобы подчеркнуть главное в споре: What we need is…, It's the word «weapon» that worries me.;\n- коннотация: hostile, wary, curious.\n\n**Совет:** All we need is… тоже cleft-конструкция: «всё, что нам нужно, — это…».",
      examples: [
        ["Twelve ships appear over different parts of the world.", "Двенадцать кораблей появляются над разными частями света."],
        ["What Louise needs first is a shared basic vocabulary.", "Сначала Луизе нужен общий базовый словарь."],
        ["It's the ambiguity of a single word that could start a war.", "Именно двусмысленность одного слова может развязать войну."],
        ["The heptapods write in circular logograms.", "Гептаподы пишут круглыми логограммами."],
        ["Each symbol expresses a whole idea rather than a single sound.", "Каждый символ передаёт целую мысль, а не отдельный звук."],
        ["The more fluent she becomes, the more her perception seems to change.", "Чем свободнее она владеет языком, тем сильнее, кажется, меняется её восприятие."]
      ],
      vocab: [
        { word: "linguist", ipa: "/ˈlɪŋɡwɪst/", translation: "лингвист", example: "The army brings in a linguist to talk to the visitors." },
        { word: "heptapod", ipa: "/ˈheptəpɑːd/", translation: "гептапод (семиногое существо)", example: "The heptapods appear behind a glass-like screen." },
        { word: "logogram", ipa: "/ˈlɔːɡəɡræm/", translation: "логограмма (знак-слово)", example: "Each logogram looks like a ring of ink." },
        { word: "spacecraft", ipa: "/ˈspeɪskræft/", translation: "космический корабль", example: "The spacecraft hovers silently above a field in Montana." },
        { word: "to decipher", ipa: "/dɪˈsaɪfər/", translation: "расшифровать, разобрать", example: "It takes weeks to decipher even simple statements." },
        { word: "ambiguity", ipa: "/ˌæmbɪˈɡjuːəti/", translation: "двусмысленность, неоднозначность", example: "One word's ambiguity could be fatal." },
        { word: "hostile", ipa: "/ˈhɑːstəl/", translation: "враждебный", example: "Some governments assume the visitors are hostile." },
        { word: "wary", ipa: "/ˈweri/", translation: "настороженный", example: "The military is wary of every new message." },
        { word: "perception", ipa: "/pərˈsepʃən/", translation: "восприятие", example: "Learning the language alters her perception." },
        { word: "fluency", ipa: "/ˈfluːənsi/", translation: "беглость, свободное владение", example: "Fluency comes faster than anyone expected." },
        { word: "to misinterpret", ipa: "/ˌmɪsɪnˈtɜːrprət/", translation: "неверно истолковать", example: "It is easy to misinterpret a word with several meanings." },
        { word: "nonlinear", ipa: "/ˌnɑːnˈlɪniər/", translation: "нелинейный", example: "Their writing is nonlinear: it has no beginning or end." }
      ],
      phrases: [
        ["Let's start with the basics.", "Начнём с азов."],
        ["Something got lost in translation.", "Что-то потерялось при переводе."],
        ["Words matter.", "Слова имеют значение."],
        ["We need to slow down and listen.", "Нам нужно притормозить и выслушать."]
      ],
      dialogue: {
        title: "Why we can't just ask",
        context: "Лагерь военных у корабля. Полковник Уэбер торопит Луизу, Иэн поддерживает её. Сцена придумана для курса.",
        lines: [
          { speaker: "Weber", text: "Dr. Banks, I need one answer: what do they want? Just ask them.", translation: "Доктор Бэнкс, мне нужен один ответ: чего они хотят? Просто спросите их." },
          { speaker: "Louise", text: "I wish it were that simple, Colonel. What you're asking for is a full sentence, and we don't have one yet.", translation: "Если бы всё было так просто, полковник. Вы просите целое предложение, а у нас пока нет ни одного." },
          { speaker: "Weber", text: "It's three words.", translation: "Это три слова." },
          { speaker: "Louise", text: "Three words they don't know. Do they understand what a question is? Do they see us as individuals or as one group?", translation: "Три слова, которых они не знают. Понимают ли они, что такое вопрос? Видят ли они нас как отдельных людей или как одну группу?" },
          { speaker: "Ian", text: "She's right. If they misinterpret the question, whatever they answer will be meaningless.", translation: "Она права. Если они неправильно поймут вопрос, любой их ответ ничего не будет значить." },
          { speaker: "Weber", text: "Other countries are moving faster.", translation: "Другие страны продвигаются быстрее." },
          { speaker: "Louise", text: "And that's exactly what worries me. It's speed, not silence, that causes misunderstandings.", translation: "Именно это меня и тревожит. Недопонимание рождает спешка, а не молчание." },
          { speaker: "Weber", text: "How long do you need?", translation: "Сколько вам нужно времени?" },
          { speaker: "Louise", text: "Long enough to build a vocabulary we both trust. All I'm asking for is time.", translation: "Достаточно, чтобы составить словарь, которому доверяем и мы, и они. Всё, о чём я прошу, — время." },
          { speaker: "Weber", text: "Time is the one thing I can't promise you.", translation: "Время — единственное, чего я не могу вам обещать." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "How do the heptapods communicate with the humans?",
          options: ["Through spoken English", "Through circular written symbols", "Through music", "Through mathematics only"],
          answer: 1,
          explanation: "Гептаподы пишут круглыми логограммами."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which sentence is a cleft sentence?",
          options: ["Louise needs more time.", "What Louise needs is more time.", "Louise, who needs time, is tired.", "Louise needed time yesterday."],
          answer: 1,
          explanation: "What… is… выделяет главное — время."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Which word has the most negative connotation when describing the visitors?",
          options: ["curious", "unfamiliar", "hostile", "silent"],
          answer: 2,
          explanation: "Hostile — враждебный, явно отрицательная оценка."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "It's speed, not silence, ___ causes misunderstandings.",
          answers: ["that", "which"],
          hint: "cleft-предложение It's… ___ …",
          explanation: "It is X that… — выделение подлежащего; в разговорной речи встречается и which."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "One word can have several meanings, and this ___ could be dangerous.",
          answers: ["ambiguity"],
          hint: "«двусмысленность»",
          explanation: "Ambiguity — двусмысленность."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "It took weeks to ___ even the simplest message.",
          answers: ["decipher", "decode", "understand", "translate", "interpret"],
          hint: "«расшифровать»",
          explanation: "Decipher — разобрать, расшифровать непонятный текст."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери: «Всё, о чём я прошу, — это время».",
          answer: "All I'm asking for is time.",
          distractors: ["What", "are"]
        },
        {
          id: "e8",
          type: "match",
          prompt: "Сопоставь слово и определение.",
          pairs: [
            ["linguist", "a person who studies language"],
            ["logogram", "a sign that stands for a word or idea"],
            ["wary", "careful because of possible danger"],
            ["fluency", "the ability to speak a language easily"],
            ["to misinterpret", "to understand something wrongly"]
          ]
        },
        {
          id: "e9",
          type: "listen",
          audio: "Before we ask why they came, we have to be sure they understand what a question is, and that the word we use for you means all of us, not just the people in this room.",
          prompt: "What is the speaker's main point?",
          options: ["The visitors should be asked immediately", "Basic concepts must be clear before asking the big question", "The visitors are clearly dangerous", "Only the military should talk to them"],
          answer: 1
        },
        {
          id: "e10",
          type: "dictation",
          audio: "Language shapes the way we see the world."
        },
        {
          id: "e11",
          type: "speak",
          phrase: "We need to slow down and listen before we act.",
          translation: "Нам нужно притормозить и выслушать, прежде чем действовать."
        },
        {
          id: "e12",
          type: "reading",
          title: "Science fiction about grammar",
          passage: "Most films about alien contact are, at bottom, films about fear. The visitors arrive, cities burn, and humanity survives through courage and firepower. Arrival, directed by Denis Villeneuve and adapted from a novella by Ted Chiang, takes a strikingly different view. Its central question is not how to defeat the visitors but how to understand them.\n\nWhen twelve vast vessels appear above different points on the globe, the American military turns to Louise Banks, a linguist, and Ian Donnelly, a physicist. The creatures, nicknamed heptapods, do not speak in any way humans can reproduce. They do, however, write, producing circular logograms in which a single symbol can express an entire thought. Learning this script becomes the film's main source of suspense.\n\nWhat makes Arrival so unusual is how seriously it treats the slow, methodical work of language learning. Louise insists on beginning with the most basic vocabulary, arguing that a hasty question could easily be misinterpreted. Around her, governments grow impatient and suspicious of one another, and the risk of conflict rises not because of the aliens but because of human miscommunication.\n\nThe film also explores the idea that the language we speak may shape the way we think. As Louise becomes more fluent, her perception appears to shift in ways the audience only gradually comes to understand. It would be unfair to say more. It is enough to note that rarely has a science fiction film made grammar feel so emotional.",
          questions: [
            {
              prompt: "How does Arrival differ from many alien contact films?",
              options: ["It focuses on understanding rather than fighting", "It has more battle scenes", "It takes place on another planet", "It has no human characters"],
              answer: 0
            },
            {
              prompt: "Why does Louise insist on starting with basic vocabulary?",
              options: ["She is not sure the aliens can write", "A hasty question could be misinterpreted", "The military orders her to", "She does not want to work quickly"],
              answer: 1
            },
            {
              prompt: "According to the text, what increases the risk of conflict?",
              options: ["The aliens' weapons", "Human miscommunication and suspicion", "Bad weather", "A lack of linguists"],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Arrival (2016), Denis Villeneuve: лингвист Луиза Бэнкс учит язык гептаподов, пока мир на грани конфликта.",
        "Лексика: linguist, logogram, decipher, ambiguity, perception, fluency, misinterpret, wary.",
        "Cleft-предложения в споре: What we need is…, It's speed that…, All I'm asking for is…",
        "Hostile, wary, curious — разная степень недоверия: выбирай слово точно."
      ],
      sources: [{ title: "Wikipedia: Arrival (film)", url: "https://en.wikipedia.org/wiki/Arrival_(film)", license: "CC BY-SA 4.0" }]
    },
    {
      id: "c2-u7-l8",
      title: "Oppenheimer (2023)",
      topic: "Film vocabulary: science, power and responsibility",
      grammarRef: "mixed-conditionals",
      theory: "**О фильме.** «Оппенгеймер» (Oppenheimer, 2023) — эпический биографический триллер Кристофера Нолана по биографии «Американский Прометей» Кая Берда и Мартина Шервина. Это история физика-теоретика Роберта Оппенгеймера (Киллиан Мёрфи), который во время Второй мировой возглавил лабораторию в Лос-Аламосе в рамках Манхэттенского проекта. Рядом с ним — жена Китти (Эмили Блант), генерал Лесли Гровс (Мэтт Дэймон), руководивший проектом от армии, и чиновник Льюис Страусс (Роберт Дауни-младший). Кульминация первой половины — испытание «Тринити» в июле 1945 года. Фильм нелинейный: цветные эпизоды показывают события глазами Оппенгеймера, чёрно-белые — более «объективный» взгляд; сюжет переплетается со слушаниями 1954 года о его допуске к секретным работам и со слушаниями по кандидатуре Страусса в 1959 году.\n\n**Зачем смотреть на C2.** Речь здесь — научная, политическая и юридическая одновременно: допросы, формулировки, намёки и полуправда. Многие сцены — это слушания, где важно не что сказано, а как: кто перебивает, кто уклоняется от ответа.\n\n**Что на уроке:**\n- лексика науки и власти: chain reaction, fission, security clearance, hearing, testify;\n- смешанные условные предложения о выборе и последствиях: If he hadn't led the project, he wouldn't be so famous today.;\n- слова для моральной оценки: remorse, scrutiny, moral dilemma.\n\n**Совет:** смешанное условное соединяет прошлое и настоящее: If + Past Perfect, … would + глагол (now).",
      examples: [
        ["Oppenheimer was chosen to lead the laboratory at Los Alamos.", "Оппенгеймера выбрали руководить лабораторией в Лос-Аламосе."],
        ["The Trinity test in July 1945 was the first nuclear detonation in history.", "Испытание «Тринити» в июле 1945 года стало первым ядерным взрывом в истории."],
        ["If he hadn't accepted the job, his name wouldn't be so well known today.", "Если бы он не согласился на эту работу, его имя не было бы так известно сегодня."],
        ["Years later, his security clearance came under intense scrutiny.", "Спустя годы его допуск к секретным работам подвергся пристальной проверке."],
        ["Several former colleagues were asked to testify at the hearing.", "Нескольких бывших коллег вызвали дать показания на слушаниях."],
        ["The film presents his choices as a profound moral dilemma.", "Фильм показывает его выбор как глубокую моральную дилемму."]
      ],
      vocab: [
        { word: "theoretical physicist", ipa: "/ˌθiːəˈretɪkəl ˈfɪzɪsɪst/", translation: "физик-теоретик", example: "He was a theoretical physicist, not an engineer." },
        { word: "chain reaction", ipa: "/ˈtʃeɪn riˈækʃən/", translation: "цепная реакция", example: "The whole project depended on controlling a chain reaction." },
        { word: "fission", ipa: "/ˈfɪʃən/", translation: "деление (ядра)", example: "The discovery of fission changed physics overnight." },
        { word: "detonation", ipa: "/ˌdetəˈneɪʃən/", translation: "взрыв, детонация", example: "Nobody could be sure what the detonation would do." },
        { word: "security clearance", ipa: "/sɪˈkjʊrəti ˈklɪrəns/", translation: "допуск к секретной информации", example: "His security clearance was questioned in 1954." },
        { word: "hearing", ipa: "/ˈhɪrɪŋ/", translation: "слушание", example: "The hearing took place in a small, crowded room." },
        { word: "to testify", ipa: "/ˈtestɪfaɪ/", translation: "давать показания", example: "Old friends were called to testify about his past." },
        { word: "to revoke", ipa: "/rɪˈvoʊk/", translation: "отзывать, аннулировать", example: "The board had the power to revoke a clearance." },
        { word: "remorse", ipa: "/rɪˈmɔːrs/", translation: "раскаяние, угрызения совести", example: "Did he feel remorse, or only responsibility?" },
        { word: "scrutiny", ipa: "/ˈskruːtəni/", translation: "пристальное внимание, проверка", example: "Every word he had said came under scrutiny." },
        { word: "moral dilemma", ipa: "/ˈmɔːrəl dɪˈlemə/", translation: "моральная дилемма", example: "The scientists faced a moral dilemma with no easy answer." },
        { word: "arms race", ipa: "/ˈɑːrmz reɪs/", translation: "гонка вооружений", example: "Many feared that the bomb would start an arms race." }
      ],
      phrases: [
        ["There's no going back now.", "Пути назад уже нет."],
        ["The stakes couldn't be higher.", "Ставки выше некуда."],
        ["Who gets to decide?", "А кто вправе решать?"],
        ["We'll have to live with the consequences.", "Нам придётся жить с последствиями."]
      ],
      dialogue: {
        title: "Before the test",
        context: "Лос-Аламос, за несколько дней до испытания. Генерал Гровс и Оппенгеймер говорят о рисках и ответственности. Сцена придумана для курса.",
        lines: [
          { speaker: "Groves", text: "Washington wants a date, Robert. Not a range of dates. A date.", translation: "Вашингтону нужна дата, Роберт. Не «примерно тогда-то». Конкретная дата." },
          { speaker: "Oppenheimer", text: "They'll have one. But I won't pretend we understand everything that could happen.", translation: "Будет им дата. Но я не стану делать вид, что мы понимаем всё, что может произойти." },
          { speaker: "Groves", text: "Your people have run the numbers a hundred times.", translation: "Твои люди сто раз всё пересчитали." },
          { speaker: "Oppenheimer", text: "And the numbers are reassuring. It's what comes after the test that keeps me up at night.", translation: "И цифры обнадёживают. Спать мне не даёт то, что будет после испытания." },
          { speaker: "Groves", text: "That's not your department. Your job is to make it work.", translation: "Это не твоя забота. Твоя работа — чтобы всё сработало." },
          { speaker: "Oppenheimer", text: "If I believed that, I wouldn't have brought these people here. They came because they thought they could have a say.", translation: "Если бы я так считал, я бы не собрал здесь этих людей. Они приехали, потому что думали, что их мнение что-то значит." },
          { speaker: "Groves", text: "They'll have their say after we've won.", translation: "Выскажутся, когда мы победим." },
          { speaker: "Oppenheimer", text: "By then, the decisions will have been made by someone else.", translation: "К тому времени решения уже примет кто-то другой." },
          { speaker: "Groves", text: "That's how it works, Robert. Scientists build; politicians decide.", translation: "Так всё устроено, Роберт. Учёные строят, политики решают." },
          { speaker: "Oppenheimer", text: "Then I hope history judges both of us fairly.", translation: "Тогда надеюсь, что история рассудит нас обоих справедливо." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "What do the black-and-white scenes in the film represent?",
          options: ["Dreams", "A more objective perspective", "Events before Oppenheimer was born", "Scenes set in Europe"],
          answer: 1,
          explanation: "Цветные сцены — субъективный взгляд Оппенгеймера, чёрно-белые — более «объективный»."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Choose the correct mixed conditional.",
          options: ["If he hadn't led the project, he wouldn't be so famous now.", "If he didn't lead the project, he wouldn't have been so famous now.", "If he hasn't led the project, he won't be so famous now.", "If he wouldn't lead the project, he isn't so famous now."],
          answer: 0,
          explanation: "Прошлое условие (hadn't led) + настоящее следствие (wouldn't be now)."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "A deep feeling of guilt about something you have done is…",
          options: ["remorse", "scrutiny", "clearance", "fission"],
          answer: 0,
          explanation: "Remorse — раскаяние, угрызения совести."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "If the test had failed, the world ___ be a very different place today.",
          answers: ["would", "might", "could"],
          hint: "смешанное условное: следствие в настоящем",
          explanation: "If + Past Perfect, would / might / could + глагол — следствие в настоящем."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "In 1954, a special board examined whether he should keep his security ___.",
          answers: ["clearance"],
          hint: "«допуск»",
          explanation: "Security clearance — допуск к секретной информации."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "Many of his former colleagues were called to ___ at the hearing.",
          answers: ["testify", "give evidence", "appear", "speak"],
          hint: "«дать показания»",
          explanation: "Testify — давать показания."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери: «Если бы он отказался, его жизнь сейчас была бы спокойнее».",
          answer: "If he had refused, his life would be quieter now.",
          alternatives: ["If he had refused, his life now would be quieter.", "If he had refused, now his life would be quieter."],
          distractors: ["will", "refuses"]
        },
        {
          id: "e8",
          type: "match",
          prompt: "Сопоставь слово и перевод.",
          pairs: [
            ["chain reaction", "цепная реакция"],
            ["arms race", "гонка вооружений"],
            ["hearing", "слушание"],
            ["to revoke", "аннулировать"],
            ["scrutiny", "пристальная проверка"]
          ]
        },
        {
          id: "e9",
          type: "listen",
          audio: "The calculations suggest the device will work. What none of us can calculate is what governments will do once they know such a weapon exists.",
          prompt: "What worries the speaker most?",
          options: ["That the device won't work", "How governments will use the knowledge", "That the calculations are wrong", "The cost of the project"],
          answer: 1
        },
        {
          id: "e10",
          type: "dictation",
          audio: "There's no going back once the test is over."
        },
        {
          id: "e11",
          type: "speak",
          phrase: "We'll have to live with the consequences of this decision.",
          translation: "Нам придётся жить с последствиями этого решения."
        },
        {
          id: "e12",
          type: "reading",
          title: "A biography in fragments",
          passage: "Christopher Nolan has built a career on films that bend time, and Oppenheimer is no exception. Rather than tell the physicist's life from beginning to end, the film moves between several periods at once: his early years as a brilliant but restless theoretical physicist, his leadership of the laboratory at Los Alamos, and, much later, two hearings in which his past is examined with unforgiving scrutiny.\n\nThe structure is not a gimmick. By cutting between the race to build the bomb and the closed rooms where his loyalty is later questioned, Nolan forces the audience to see the same choices from different angles. A decision that seemed urgent and even heroic in wartime looks very different under the cold light of a postwar investigation. Scenes in color convey Oppenheimer's own experience, while black-and-white sequences offer a more detached point of view.\n\nAt the center of the film is the Trinity test of July 1945, the first detonation of a nuclear weapon. Nolan stages it not as a triumph but as a moment of awe mixed with dread. What the scientists have achieved is extraordinary; what it means for the world is far less clear.\n\nThe film refuses to give a simple verdict on its subject. Oppenheimer is portrayed as ambitious, charismatic, evasive and, at times, deeply troubled. Whether he felt remorse, or merely an overwhelming sense of responsibility, is left for the viewer to decide. Had the film offered an easy answer, it would almost certainly be less haunting.",
          questions: [
            {
              prompt: "How is the story structured?",
              options: ["Strictly in chronological order", "It moves between several periods of his life", "It covers only the Trinity test", "It is told by Oppenheimer's children"],
              answer: 1
            },
            {
              prompt: "How does Nolan present the Trinity test?",
              options: ["As a simple victory", "As awe mixed with dread", "As a comic scene", "As a failure"],
              answer: 1
            },
            {
              prompt: "What does the author say about the film's view of Oppenheimer?",
              options: ["It clearly condemns him", "It presents him as a flawless hero", "It avoids a simple verdict", "It ignores his personality"],
              answer: 2
            }
          ]
        }
      ],
      summary: [
        "Oppenheimer (2023), Christopher Nolan: физик во главе Лос-Аламоса, испытание «Тринити» и послевоенные слушания.",
        "Лексика: chain reaction, fission, detonation, security clearance, hearing, testify, remorse, scrutiny.",
        "Смешанные условные: If he hadn't led the project, he wouldn't be so famous now.",
        "Цвет — взгляд героя, чёрно-белое — взгляд со стороны: структура фильма тоже говорит."
      ],
      sources: [{ title: "Wikipedia: Oppenheimer (film)", url: "https://en.wikipedia.org/wiki/Oppenheimer_(film)", license: "CC BY-SA 4.0" }]
    },
  ],
};

export default unit;
