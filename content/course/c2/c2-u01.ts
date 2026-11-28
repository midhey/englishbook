import type { Unit } from '../../schema';

const unit: Unit = {
  id: "c2-u1",
  title: "Focus. Фокус и акцент",
  description: "Учимся расставлять акценты, как носитель: cleft-предложения, инверсия и вынос для стиля, эллипсис в живой речи.",
  lessons: [
    {
      id: "c2-u1-l1",
      title: "Cleft sentences: all types",
      topic: "Cleft sentences",
      grammarRef: "cleft-sentences",
      theory: "**Cleft-предложение** («расщеплённое») делит одну мысль на две части, чтобы выделить главное. В русском мы делаем это интонацией или словами «именно», «вот что», «всё, что»: *Именно Лена нашла ошибку*. В английском порядок слов жёсткий, поэтому акцент переносят в саму конструкцию.\n\n**Основные виды:**\n- **It-cleft:** It + be + выделяемое + that / who… — It was Lena who spotted the mistake.\n- **Wh-cleft:** What + клауза + be + выделяемое — What we need is a clear plan.\n- **Обратный wh-cleft:** выделяемое + be + what… — A clear plan is what we need. Очень частый разговорный вариант: That's what I meant. That's why I called.\n- **All-cleft:** All I did was ask a question. = «Я всего лишь…».\n- **С общими словами:** The reason (why)… is that…, The place where…, The person who…, The last thing I want is…\n- **Время:** It wasn't until midnight that she called. = «Только в полночь…».\n\n**Тонкости:**\n- Если выделяем действие, нужен **do**: What she did was call the police. Инфинитив здесь обычно без to.\n- What happened was (that)… выделяет всё событие целиком.\n- В it-cleft глагол согласуется с выделенным подлежащим: It's my parents who are worried (не ~~who is worried~~).\n\n**Типичная ошибка:** калька с русского «Именно это я и имел в виду» → ~~Exactly this I meant~~. Правильно: That's exactly what I meant.",
      examples: [
        ["It was Lena who spotted the mistake, not her manager.", "Ошибку заметила именно Лена, а не её начальник."],
        ["What we need now is a clear plan.", "Сейчас нам нужен прежде всего чёткий план."],
        ["A clear plan is exactly what we lack.", "Вот чего нам не хватает, так это чёткого плана."],
        ["All I did was ask a simple question.", "Я всего лишь задал простой вопрос."],
        ["It wasn't until midnight that she finally called.", "Позвонила она только в полночь."],
        ["The reason I left is that nobody listened.", "Ушёл я потому, что никто не слушал."],
        ["What happened was that the server crashed overnight.", "Случилось вот что: ночью упал сервер."]
      ],
      vocab: [
        { word: "emphasis", ipa: "/ˈemfəsɪs/", translation: "акцент, упор", example: "What she put the emphasis on was teamwork." },
        { word: "to spot", ipa: "/spɑːt/", translation: "заметить, обнаружить", example: "It was the intern who spotted the typo." },
        { word: "oversight", ipa: "/ˈoʊvərsaɪt/", translation: "недосмотр, упущение", example: "It was an oversight, not a deliberate decision." },
        { word: "to pinpoint", ipa: "/ˈpɪnpɔɪnt/", translation: "точно определить", example: "What we couldn't pinpoint was the source of the leak." },
        { word: "trigger", ipa: "/ˈtrɪɡər/", translation: "повод, спусковой крючок", example: "The trigger for the argument was a single careless email." },
        { word: "to resent", ipa: "/rɪˈzent/", translation: "возмущаться, обижаться на", example: "What I resent is the way they spoke to you." },
        { word: "to keep someone in the dark", ipa: "/ˌkiːp ˌsʌmwʌn ɪn ðə ˈdɑːrk/", translation: "держать кого-то в неведении", example: "What upset the team was that management kept them in the dark." },
        { word: "the last thing", ipa: "/ðə ˈlæst ˌθɪŋ/", translation: "меньше всего (то, чего хочется меньше всего)", example: "The last thing I want is another meeting." },
        { word: "underlying", ipa: "/ˌʌndərˈlaɪɪŋ/", translation: "глубинный, скрытый", example: "The underlying problem is a lack of trust." },
        { word: "to single out", ipa: "/ˌsɪŋɡəl ˈaʊt/", translation: "выделить (из многих)", example: "It was Omar who the judges singled out for praise." },
        { word: "in hindsight", ipa: "/ɪn ˈhaɪndsaɪt/", translation: "оглядываясь назад, задним числом", example: "In hindsight, what we should have done was wait." },
        { word: "to take the blame", ipa: "/ˌteɪk ðə ˈbleɪm/", translation: "взять вину на себя", example: "It was the director who took the blame in the end." }
      ],
      dialogue: {
        title: "What went wrong?",
        context: "Коллеги Тео и Надя обсуждают провальный запуск продукта.",
        lines: [
          { speaker: "Theo", text: "So what went wrong with the launch? Everyone's blaming the designers.", translation: "Так что пошло не так с запуском? Все валят на дизайнеров." },
          { speaker: "Nadia", text: "It wasn't the designers who let us down. It was the timeline.", translation: "Подвели нас не дизайнеры, а сроки." },
          { speaker: "Theo", text: "Meaning what, exactly?", translation: "То есть что именно?" },
          { speaker: "Nadia", text: "What happened was that marketing promised a date before the product had even been tested.", translation: "Случилось вот что: маркетинг пообещал дату, когда продукт ещё даже не протестировали." },
          { speaker: "Theo", text: "And nobody pushed back?", translation: "И никто не возразил?" },
          { speaker: "Nadia", text: "All we got was an email saying the date was final.", translation: "Всё, что мы получили, — письмо о том, что дата окончательная." },
          { speaker: "Theo", text: "That's what I don't understand. Why didn't anyone ask the engineers?", translation: "Вот этого я и не понимаю. Почему никто не спросил инженеров?" },
          { speaker: "Nadia", text: "The reason nobody asked is that nobody wanted to hear the answer.", translation: "Никто не спросил, потому что никто не хотел услышать ответ." },
          { speaker: "Theo", text: "In hindsight, the last thing we needed was a fixed date.", translation: "Если оглянуться назад, жёсткая дата была нам нужна меньше всего." },
          { speaker: "Nadia", text: "Exactly. It's the underlying culture we have to fix, not the designers.", translation: "Именно. Исправлять надо глубинную культуру, а не дизайнеров." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "___ I can't stand is people who talk during movies.",
          options: ["What", "That", "It", "Which"],
          answer: 0,
          explanation: "Wh-cleft: What I can't stand is… Подлежащее здесь — целая клауза с what."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "It's my parents who ___ most worried about the move.",
          options: ["are", "is", "am"],
          answer: 0,
          explanation: "В it-cleft глагол после who согласуется с выделенным словом: parents → are."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "It wasn't until I moved abroad ___ I understood how much I owed my teachers.",
          answers: ["that"],
          hint: "связка в конструкции It wasn't until…",
          explanation: "It wasn't until… that… = «только когда…»."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "What she did ___ resign the next morning.",
          answers: ["was"],
          hint: "глагол be в прошедшем",
          explanation: "What + клауза + was + действие без to: What she did was resign."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "A good night's sleep is exactly ___ you need right now.",
          answers: ["what"],
          hint: "обратный wh-cleft",
          explanation: "Обратный порядок: выделяемое + be + what…"
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери: «Именно это я и имел в виду».",
          answer: "That's exactly what I meant.",
          distractors: ["this", "which"]
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери: «Я всего лишь задал вопрос».",
          answer: "All I did was ask a question.",
          distractors: ["that", "asked"]
        },
        {
          id: "e8",
          type: "match",
          prompt: "Сопоставь предложения с переводом.",
          pairs: [
            ["It was Lena who called.", "Звонила именно Лена."],
            ["What I need is sleep.", "Больше всего мне нужен сон."],
            ["All I did was smile.", "Я всего лишь улыбнулся."],
            ["That's why I left.", "Вот почему я ушёл."],
            ["The last thing I want is a fight.", "Меньше всего я хочу ссоры."]
          ]
        },
        {
          id: "e9",
          type: "listen",
          audio: "Everyone thinks I quit because of the money. But that's not it. What really got to me was the commute. Two hours each way, every single day.",
          prompt: "Why did the speaker quit?",
          options: ["The long journey to work", "The low salary", "A conflict with the boss", "Too much overtime"],
          answer: 0
        },
        {
          id: "e10",
          type: "dictation",
          audio: "What surprised me most was how calm she stayed."
        },
        {
          id: "e11",
          type: "speak",
          phrase: "It was the silence that worried me.",
          translation: "Меня встревожила именно тишина."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "What I'm trying to say is that we need more time.",
          translation: "Я пытаюсь сказать, что нам нужно больше времени."
        },
        {
          id: "e13",
          type: "reading",
          title: "The cabin boy's handwriting",
          passage: "For decades, visitors to the small maritime museum in Harwick assumed that the ship's log on display had been written by the captain. It was not until last spring that anyone thought to question this. What changed everything was a routine conservation check. Ines Marlow, a part-time archivist, noticed that the handwriting in the final pages was slightly different: rounder, more careful, and in a different ink.\n\nWhat she did next was unusual for someone in her position. Instead of filing a short report, she spent three months comparing the log with letters held in private collections. The person she eventually identified was not the captain at all but his seventeen-year-old cabin boy, who had apparently taken over the log after the captain fell ill.\n\n\"The reason nobody noticed,\" Marlow explains, \"is that nobody was looking. We see what we expect to see.\" The last thing the museum wanted, she admits, was to rewrite a story it had been telling for sixty years. Yet it is the new version that visitors now line up to hear. All the museum changed was a single label, but attendance has doubled.\n\nWhat Marlow values most is not the publicity but the principle. \"It's the small, boring checks that matter,\" she says. \"That's where history hides.\"",
          questions: [
            {
              prompt: "What led to the discovery?",
              options: ["A routine conservation check", "A letter from a visitor", "A newspaper article", "A complaint from the captain's family"],
              answer: 0
            },
            {
              prompt: "Who actually wrote the final pages of the log?",
              options: ["The captain", "A young member of the crew", "Ines Marlow", "A museum guide"],
              answer: 1
            },
            {
              prompt: "What does Marlow mean by \"We see what we expect to see\"?",
              options: ["People's assumptions stopped them from noticing the difference", "The handwriting was impossible to read", "The museum hid the truth on purpose", "Visitors rarely look at the exhibits"],
              answer: 0
            }
          ]
        }
      ],
      summary: [
        "It-cleft выделяет любую часть: It was Lena who…, It wasn't until midnight that…",
        "Wh-cleft и all-cleft выносят главное в конец: What we need is…, All I did was…; для действия — do: What she did was call.",
        "Обратный порядок звучит разговорно: That's what I meant. That's why I called.",
        "«Именно это я и имел в виду» = That's exactly what I meant, а не дословная калька."
      ]
    },
    {
      id: "c2-u1-l2",
      title: "Inversion and fronting for style",
      topic: "Inversion and fronting",
      grammarRef: "inversion",
      theory: "На C1 ты уже встречал инверсию после отрицательных наречий: Never have I seen…, Not only did she… На C2 добавим приёмы, которые делают текст выразительным, почти литературным.\n\n**1. So / Such в начале + инверсия:**\n- So strong was the wind that the bridge was closed. (= The wind was so strong that…)\n- Such was the demand that tickets sold out in an hour.\n\n**2. Little / Only later / Not until в начале:**\n- Little did she know that… = Она и не подозревала, что…\n- Only later did I realize… Not until the lights came on did we see the damage.\n\n**3. Полная инверсия** (подлежащее после смыслового глагола) после обстоятельства места или направления — в описаниях и рассказах:\n- Into the room walked a tall woman in a gray coat.\n- Gone are the days when… = Прошли те времена, когда…\n- Here comes the bus. Но с местоимением инверсии нет: Here it comes.\n\n**4. Уступительный вынос с as:**\n- Strange as it may seem, he never learned to swim. = Как ни странно…\n- Much as I admire her, I can't agree. = Как бы я ею ни восхищался…\n- Try as he might, he couldn't open the door. = Как он ни старался…\n\n**5. Вынос дополнения для контраста:** Coffee I can live without; sleep I can't.\n\n**Типичные ошибки:** после Little, Only later, So… нужен вспомогательный глагол: ~~Little she knew~~ → Little did she know. А в Strange as it may seem инверсии нет вовсе: ~~Strange as may it seem~~. И не злоупотребляй: одна инверсия на абзац — стиль, пять — пародия.",
      examples: [
        ["So convincing was her argument that nobody objected.", "Её довод был настолько убедителен, что никто не возразил."],
        ["Such was the noise that we couldn't hear ourselves think.", "Шум стоял такой, что мы собственных мыслей не слышали."],
        ["Little did he know that the house had already been sold.", "Он и не подозревал, что дом уже продан."],
        ["Into the hall marched a brass band.", "В зал промаршировал духовой оркестр."],
        ["Gone are the days when a letter took a month to arrive.", "Прошли те времена, когда письмо шло месяц."],
        ["Strange as it may seem, I've never been to the ocean.", "Как ни странно, я ни разу не был на океане."],
        ["Much as I like him, I wouldn't lend him money.", "Как бы хорошо я к нему ни относился, денег я бы ему не одолжил."]
      ],
      vocab: [
        { word: "breathtaking", ipa: "/ˈbreθteɪkɪŋ/", translation: "захватывающий дух", example: "So breathtaking was the view that we forgot to take photos." },
        { word: "to dawn on", ipa: "/ˈdɔːn ɑːn/", translation: "дойти, осенить", example: "Only later did it dawn on me that she had been joking." },
        { word: "to linger", ipa: "/ˈlɪŋɡər/", translation: "задерживаться, не уходить", example: "Such was the smell of smoke that it lingered for days." },
        { word: "vivid", ipa: "/ˈvɪvɪd/", translation: "яркий, живой", example: "So vivid was the dream that I woke up in tears." },
        { word: "relentless", ipa: "/rɪˈlentləs/", translation: "непрекращающийся, неумолимый", example: "So relentless was the rain that the match was called off." },
        { word: "to emerge", ipa: "/ɪˈmɜːrdʒ/", translation: "появиться, выйти", example: "Out of the fog emerged a small fishing boat." },
        { word: "the outskirts", ipa: "/ði ˈaʊtskɜːrts/", translation: "окраина", example: "On the outskirts of the town stood an old mill." },
        { word: "for dramatic effect", ipa: "/fər drəˈmætɪk ɪˈfekt/", translation: "для драматизма, ради эффекта", example: "Writers often use inversion for dramatic effect." },
        { word: "to marvel at", ipa: "/ˈmɑːrvəl æt/", translation: "восхищаться, изумляться", example: "Much as I marvel at his talent, I find him exhausting." },
        { word: "unprecedented", ipa: "/ʌnˈpresɪdentɪd/", translation: "беспрецедентный", example: "Such was the demand that sales reached unprecedented levels." },
        { word: "to give way", ipa: "/ˌɡɪv ˈweɪ/", translation: "обрушиться, не выдержать", example: "So heavy was the snow that the roof gave way." },
        { word: "in vain", ipa: "/ɪn ˈveɪn/", translation: "напрасно, тщетно", example: "We searched for the keys in vain." }
      ],
      dialogue: {
        title: "A flat opening",
        context: "Редактор Рут обсуждает с автором Кофи первую страницу его романа.",
        lines: [
          { speaker: "Ruth", text: "I've read your opening. It's fine, but it's flat.", translation: "Я прочитала начало. Нормально, но плоско." },
          { speaker: "Kofi", text: "Flat how? \"A woman walked into the room\" is perfectly clear.", translation: "Плоско в каком смысле? «В комнату вошла женщина» — вполне ясно." },
          { speaker: "Ruth", text: "Clear, yes. Try this: \"Into the room walked a woman nobody had expected to see.\"", translation: "Ясно, да. А попробуй так: «В комнату вошла женщина, которую никто не ожидал увидеть»." },
          { speaker: "Kofi", text: "Isn't that a bit old-fashioned?", translation: "Не старомодно ли?" },
          { speaker: "Ruth", text: "Used once, it's dramatic. Used on every page, it's a parody.", translation: "Один раз — это драматично. На каждой странице — пародия." },
          { speaker: "Kofi", text: "Fair. What about the second paragraph?", translation: "Справедливо. А второй абзац?" },
          { speaker: "Ruth", text: "You wrote, \"The storm was so violent that the ferry turned back.\" Why not \"So violent was the storm that the ferry turned back\"?", translation: "У тебя: «Шторм был настолько сильным, что паром повернул назад». Почему не перевернуть: «Настолько сильным был шторм…»?" },
          { speaker: "Kofi", text: "Much as I love the sound of it, I worry readers will notice the trick.", translation: "Как бы мне ни нравилось, как это звучит, боюсь, читатели заметят приём." },
          { speaker: "Ruth", text: "Readers notice rhythm, not grammar. Trust me.", translation: "Читатели замечают ритм, а не грамматику. Поверь мне." },
          { speaker: "Kofi", text: "All right. Gone are my plain sentences, then.", translation: "Ладно. Прощайте, мои простые предложения." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "So tired ___ that she fell asleep on the train.",
          options: ["was she", "she was", "did she", "she did"],
          answer: 0,
          explanation: "So + прилагательное в начале → инверсия с be: So tired was she that…"
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which sentence is correct?",
          options: ["Little did I know what was coming.", "Little I knew what was coming.", "Little knew I what was coming.", "Little did I knew what was coming."],
          answer: 0,
          explanation: "Little + did + подлежащее + глагол в начальной форме."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Look, there's our taxi! Here ___.",
          options: ["it comes", "comes it", "does it come"],
          answer: 0,
          explanation: "С местоимением инверсии нет: Here it comes. С существительным — Here comes the taxi."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Strange as it ___ seem, she has never used a smartphone.",
          answers: ["may", "might"],
          hint: "модальный глагол",
          explanation: "Устойчивая формула: Strange as it may (might) seem… = Как ни странно…"
        },
        {
          id: "e5",
          type: "gap",
          prompt: "___ was the demand that the concert was moved to a bigger stadium.",
          answers: ["Such"],
          hint: "«такой» (одно слово)",
          explanation: "Such was + существительное + that… = «Спрос был так велик, что…»."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "Try as he ___, he couldn't remember her name.",
          answers: ["might"],
          hint: "модальный глагол, прошедшее (рассказ о прошлом)",
          explanation: "Try as he might = «Как он ни старался». В рассказе о прошлом — might."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери: «Прошли времена дешёвых перелётов».",
          answer: "Gone are the days of cheap flights.",
          distractors: ["is", "was"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери: «Только тогда я понял свою ошибку».",
          answer: "Only then did I realize my mistake.",
          distractors: ["realized"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Сопоставь вынесенные обороты с переводом.",
          pairs: [
            ["Strange as it may seem", "Как ни странно"],
            ["Much as I like her", "Как бы хорошо я к ней ни относился"],
            ["Try as she might", "Как она ни старалась"],
            ["Gone are the days", "Прошли те времена"],
            ["Little did we know", "Мы и не подозревали"]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "Such was the crowd outside the stadium that the gates were opened an hour early. Even so, many fans missed the kickoff.",
          prompt: "Why were the gates opened early?",
          options: ["Because there were so many people", "Because the match started early", "Because of bad weather", "Because the fans complained"],
          answer: 0
        },
        {
          id: "e11",
          type: "dictation",
          audio: "Never before had the village seen such a storm."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "Little did we know what was waiting for us.",
          translation: "Мы и не подозревали, что нас ждёт."
        },
        {
          id: "e13",
          type: "reading",
          title: "The night the lights went out",
          passage: "Rarely does anything happen in the village of Elmsworth. The bakery opens at seven, the bus leaves at eight, and by nine the main street is empty. So it was all the more surprising when, one November evening, every light in the valley went out at once.\n\nNot until the next morning did anyone learn the cause: a fallen tree had brought down the main power line. Such was the damage that engineers warned it might take a week to repair. Gone, suddenly, were the television, the internet and the electric kettle.\n\nWhat followed surprised everyone. Out of their houses came neighbors who had not spoken in years. In the church hall, which still had an old wood stove, appeared a long table, a dozen candles and enough soup for the whole village. Strange as it may seem, people later described that week as the best of the year.\n\nMuch as they welcomed the return of electricity, many residents felt that something had been lost when the lights came back on. Little did the power company know that its letter of apology would be framed and hung in the hall. Underneath it, someone has written in neat capitals: \"Thank you for the darkness.\"",
          questions: [
            {
              prompt: "What caused the power cut?",
              options: ["A storm damaged the church", "A tree fell on a power line", "Engineers switched off the power", "The village forgot to pay the bill"],
              answer: 1
            },
            {
              prompt: "How did people later feel about the week without electricity?",
              options: ["Mostly positive", "Furious", "Bored", "Frightened"],
              answer: 0
            },
            {
              prompt: "Why is the letter of apology hanging in the hall?",
              options: ["The residents remember that week fondly", "The company asked them to display it", "It was needed for legal reasons", "Someone wanted to complain about the company"],
              answer: 0
            }
          ]
        }
      ],
      summary: [
        "So / Such в начале требуют инверсии: So strong was the wind that…, Such was the demand that…",
        "Little did she know…, Only later did I realize… — вспомогательный глагол перед подлежащим.",
        "Полная инверсия после места и направления: Into the room walked…, Gone are the days…; но Here it comes.",
        "Уступительный вынос без инверсии: Strange as it may seem…, Much as I admire her…, Try as he might…"
      ]
    },
    {
      id: "c2-u1-l3",
      title: "Ellipsis in everyday speech",
      topic: "Ellipsis in speech",
      grammarRef: "ellipsis-substitution",
      theory: "В живой речи носители постоянно «съедают» слова, которые понятны из ситуации. Без этого речь звучит как учебник, с этим — естественно.\n\n**1. Пропуск начала фразы** — подлежащего и вспомогательного глагола:\n- (Have you) Got a minute? (Do you) Want some tea? (It) Sounds good. (I) Told you so. (Are you) Coming?\n- (I've) Been there, done that. = «Плавали, знаем».\n\n**2. Ответ вспомогательным глаголом** — смысловой не повторяем:\n- Will you help? — I would if I could.\n- You should have told me. — I know, I should have.\n- She hasn't called yet, but she might.\n\n**3. so / not вместо целой клаузы** после think, hope, expect, suppose, guess, be afraid:\n- Is it serious? — I hope not. / I'm afraid so. / I don't think so.\n- «Думаю, да» = I think so, а не ~~I think yes~~. «Надеюсь, нет» = I hope not, а не ~~I don't hope so~~.\n\n**4. Пропуск после to:** I'd love to. You don't have to. I meant to, but I forgot.\n\n**5. Короткие реакции:** So do I. / Neither have I. / Me neither (разговорное).\n\n**Важно про регистр.** Пропуск начала фразы — это разговорный стиль. В сообщении коллеге Got your email, will check нормально, в официальном письме клиенту — нет. И не обрубай ответ слишком сильно: нужен хотя бы вспомогательный глагол — Yes, I have, а не ~~Yes, I~~.",
      examples: [
        ["Got a minute? I need to run something by you.", "Есть минутка? Хочу кое-что с тобой обсудить."],
        ["Sounds good to me.", "По-моему, отлично."],
        ["\"Will it rain tomorrow?\" \"I hope not.\"", "«Завтра будет дождь?» — «Надеюсь, нет»."],
        ["\"Is she leaving?\" \"I'm afraid so.\"", "«Она уходит?» — «Боюсь, что да»."],
        ["I would if I could, but I can't.", "Я бы с радостью, но не могу."],
        ["\"Did you lock the door?\" \"I meant to.\"", "«Ты запер дверь?» — «Собирался…»"],
        ["Been there, done that.", "Плавали, знаем."]
      ],
      vocab: [
        { word: "to run something by someone", ipa: "/ˌrʌn ˈsʌmθɪŋ baɪ ˈsʌmwʌn/", translation: "обсудить что-то с кем-то, показать на одобрение", example: "Can I run an idea by you before the meeting?" },
        { word: "no worries", ipa: "/ˌnoʊ ˈwɜːriz/", translation: "без проблем, не за что", example: "\"Sorry I'm late.\" \"No worries.\"" },
        { word: "fair enough", ipa: "/ˌfer ɪˈnʌf/", translation: "справедливо, принимается", example: "\"I'd rather not say.\" \"Fair enough.\"" },
        { word: "suit yourself", ipa: "/ˌsuːt jərˈself/", translation: "как хочешь, дело твоё", example: "\"I'm not coming.\" \"Suit yourself.\"" },
        { word: "to catch up", ipa: "/ˌkætʃ ˈʌp/", translation: "пообщаться, обменяться новостями", example: "Coffee on Friday? Would love to catch up." },
        { word: "my bad", ipa: "/ˌmaɪ ˈbæd/", translation: "моя вина, мой косяк (разг.)", example: "Wrong file? My bad, sending the right one now." },
        { word: "beats me", ipa: "/ˈbiːts mi/", translation: "понятия не имею (разг.)", example: "\"Where's the remote?\" \"Beats me.\"" },
        { word: "to be up for", ipa: "/bi ˈʌp fɔːr/", translation: "быть не прочь, хотеть", example: "Up for a walk after lunch?" },
        { word: "to bail", ipa: "/beɪl/", translation: "слиться, не прийти (разг.)", example: "Sorry, I have to bail tonight; something came up." },
        { word: "heads-up", ipa: "/ˈhedz ʌp/", translation: "предупреждение заранее", example: "Thanks for the heads-up about the traffic." },
        { word: "tempting", ipa: "/ˈtemptɪŋ/", translation: "заманчивый", example: "Tempting, but I'd better not." }
      ],
      dialogue: {
        title: "Dinner at Leo's",
        context: "Соседи по квартире Майя и Свен договариваются о вечере.",
        lines: [
          { speaker: "Maya", text: "Got a sec?", translation: "Есть секунда?" },
          { speaker: "Sven", text: "Sure. What's up?", translation: "Конечно. Что такое?" },
          { speaker: "Maya", text: "Up for dinner at Leo's tonight? A few of us are going.", translation: "Пойдёшь сегодня ужинать к Лео? Мы собираемся небольшой компанией." },
          { speaker: "Sven", text: "Tempting. Is Ana coming?", translation: "Заманчиво. Ана будет?" },
          { speaker: "Maya", text: "I think so. Why, is that a problem?", translation: "Думаю, да. А что, это проблема?" },
          { speaker: "Sven", text: "Hope not. Haven't spoken since the argument.", translation: "Надеюсь, нет. Мы не разговаривали после ссоры." },
          { speaker: "Maya", text: "Want me to check with her first?", translation: "Хочешь, я сначала у неё узнаю?" },
          { speaker: "Sven", text: "Would you? Thanks for the heads-up, by the way.", translation: "Правда узнаешь? Спасибо, кстати, что предупредила." },
          { speaker: "Maya", text: "No worries. Should I tell Leo you're coming?", translation: "Не за что. Сказать Лео, что ты придёшь?" },
          { speaker: "Sven", text: "Not yet. Tell him I'll come if she doesn't mind.", translation: "Пока нет. Скажи, что приду, если она не против." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "— Is the store still open? We need milk. — I'm afraid ___. It closed at eight.",
          options: ["not", "no", "so", "it"],
          answer: 0,
          explanation: "Магазин закрыт, значит ответ отрицательный: I'm afraid not."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "How do you say «Думаю, да» in English?",
          options: ["I think so.", "I think yes.", "I think it.", "I so think."],
          answer: 0,
          explanation: "После think, hope, suppose, be afraid целую клаузу заменяет so."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "— You should have called me. — I know. I ___.",
          options: ["should have", "should", "have", "did"],
          answer: 0,
          explanation: "Повторяем вспомогательную часть без смыслового глагола: I should have (called you)."
        },
        {
          id: "e4",
          type: "choice",
          prompt: "Which reply is appropriate in a formal email to a client?",
          options: ["Got your message, will check.", "Thank you for your message. I will look into it.", "Message received, checking now."],
          answer: 1,
          explanation: "Пропуск подлежащего — разговорный стиль; в официальном письме фразы полные."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "— Are you coming to the party? — I'd love ___, but I'm working.",
          answers: ["to"],
          hint: "частица после love",
          explanation: "I'd love to (come). Глагол опускаем, частицу to оставляем."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "— Do you think it'll snow? — I hope ___. I have to drive tomorrow.",
          answers: ["not"],
          explanation: "Надеется, что снега не будет: I hope not (а не I don't hope so)."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "— Can you lend me your car? — I would if I ___, but it's at the garage.",
          answers: ["could"],
          hint: "can в нереальном условии",
          explanation: "I would (lend it) if I could (lend it)."
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери: «Я бы помог, если бы мог».",
          answer: "I would if I could.",
          distractors: ["can", "will"]
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери: «Спасибо, что предупредил».",
          answer: "Thanks for the heads-up.",
          distractors: ["of"]
        },
        {
          id: "e10",
          type: "match",
          prompt: "Сопоставь короткие реплики со значением.",
          pairs: [
            ["Beats me.", "Понятия не имею."],
            ["Fair enough.", "Справедливо, принимается."],
            ["Suit yourself.", "Как хочешь, дело твоё."],
            ["My bad.", "Моя вина."],
            ["Been there, done that.", "Плавали, знаем."]
          ]
        },
        {
          id: "e11",
          type: "listen",
          audio: "Coming to the gym later? Can't, sorry. Got a deadline. Tomorrow, then? Maybe. Depends on my boss.",
          prompt: "Will the second speaker go to the gym today?",
          options: ["No, because of work", "Yes, after work", "Yes, if the boss agrees", "Yes, with a friend"],
          answer: 0
        },
        {
          id: "e12",
          type: "dictation",
          audio: "Want some coffee before we start?"
        },
        {
          id: "e13",
          type: "speak",
          phrase: "I'd love to, but I can't tonight.",
          translation: "С радостью бы, но сегодня не могу."
        },
        {
          id: "e14",
          type: "reading",
          title: "Why we speak in fragments",
          passage: "Record any casual conversation, type it up, and you will be surprised by how little of it consists of complete sentences. \"Coming?\" \"In a sec.\" \"Coffee?\" \"Already had one.\" To a strict grammar teacher, this looks like a collection of mistakes. To a linguist, it is one of the most efficient systems humans have ever built.\n\nThe principle is simple: we leave out whatever the listener can easily recover. If we are both standing at the door with our coats on, \"Coming?\" carries exactly the same information as \"Are you coming with me?\", but it costs half the effort. Long, complete sentences are reserved for situations where the context is missing: a formal letter, a phone call to a stranger, an instruction manual.\n\nThis is why learners who always speak in perfect, complete sentences can sound oddly distant, even when their grammar is flawless. Answering \"Do you want some tea?\" with \"Yes, I would like some tea, thank you\" is correct, but it builds a small wall. \"Love some, thanks\" removes it.\n\nThere is a catch, however. Ellipsis works only when both speakers share the context. Drop too much with someone you have just met, and you will sound abrupt or confusing. The real skill is not leaving words out; it is knowing which ones your listener does not need.",
          questions: [
            {
              prompt: "According to the text, why do people leave words out?",
              options: ["Because they are tired", "Because the listener can recover them from the context", "Because grammar rules require it", "Because complete sentences are incorrect"],
              answer: 1
            },
            {
              prompt: "Why might a learner with perfect grammar sound distant?",
              options: ["They speak too quickly", "They use complete sentences even in casual talk", "They use too much slang", "They avoid answering questions"],
              answer: 1
            },
            {
              prompt: "What is the \"catch\" mentioned in the last paragraph?",
              options: ["Ellipsis is grammatically wrong", "Ellipsis works only when the context is shared", "Linguists disagree about ellipsis", "Ellipsis is used only in writing"],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "В разговоре опускают очевидное начало фразы: Got a minute? Sounds good. Want some?",
        "Отвечаем вспомогательным глаголом: I would if I could. I know, I should have.",
        "I think so / I hope not / I'm afraid so — а не I think yes и не I don't hope so.",
        "Эллипсис — разговорный стиль: в официальном письме фразы полные."
      ]
    }
  ]
};

export default unit;
