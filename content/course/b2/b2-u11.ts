import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b2-u11",
  title: "Saying it shorter. Говорим короче",
  description: "Учимся отвечать коротко и естественно (So do I, I hope not), точно сравнивать (far better, the sooner the better) и спорить об экологии.",
  lessons: [
    {
      id: "b2-u11-l1",
      title: "So do I, neither can I, I hope not: эллипсис и замена",
      topic: "Эллипсис и замена: so, neither, do",
      grammarRef: "ellipsis-substitution",
      theory: "Носители английского редко повторяют целое предложение. Вместо этого они используют вспомогательный глагол или короткие слова-заменители. Это звучит естественно, а полные повторы — книжно и тяжело.\n\n**«Я тоже» / «Я тоже нет».** После so и neither идёт вспомогательный глагол, а потом подлежащее:\n\n- I love jazz. — So do I.\n- I've never been to Asia. — Neither have I. (или Me neither.)\n- I can't swim. — Neither can I.\n- She was late. — So was I.\n\nВспомогательный глагол должен совпадать с временем исходной фразы: am → am, did → did, have → have, can → can.\n\n**Короткие ответы:** Have you finished? — Yes, I have. We should leave. — Yes, we should. Повторять весь глагол не нужно.\n\n**Do / did вместо глагола:** He said he'd call, and he did. I don't eat meat, but my sister does.\n\n**So / not вместо целого придаточного** после think, hope, suppose, be afraid, guess: Will it rain? — I hope not. Is he coming? — I think so / I don't think so. Is it serious? — I'm afraid so.\n\n**One / ones вместо существительного:** I don't like these shoes. Can I see the black ones?\n\n**Типичные ошибки русскоговорящих:**\n\n- «Я тоже не» → ✗ So don't I / ✗ Me too not → Neither do I / Me neither.\n- ✗ I think yes → I think so. ✗ I hope it → I hope so.\n- ✗ I don't think → I don't think so (без so ответ звучит обрубленным).\n- ✗ So I do (в ответ «я тоже») → So do I: сначала глагол, потом подлежащее.",
      examples: [
        ["I'm starving. — So am I.", "Я умираю с голоду. — Я тоже."],
        ["I didn't understand a word. — Neither did I.", "Я не понял ни слова. — Я тоже."],
        ["Will the shop be open on Sunday? — I doubt it.", "Магазин будет открыт в воскресенье? — Сомневаюсь."],
        ["Is the flight delayed? — I'm afraid so.", "Рейс задерживается? — Боюсь, что да."],
        ["She promised to text me, and she did.", "Она обещала написать мне — и написала."],
        ["Which cake would you like? — The chocolate one, please.", "Какой торт тебе? — Шоколадный, пожалуйста."]
      ],
      vocab: [
        { word: "exactly", ipa: "/ɪɡˈzæktli/", translation: "именно, вот-вот", example: "So you want to quit? — Exactly." },
        { word: "absolutely", ipa: "/ˌæbsəˈluːtli/", translation: "абсолютно, конечно", example: "Can I join you? — Absolutely!" },
        { word: "me neither", ipa: "/ˌmiː ˈniːðər/", translation: "я тоже нет", example: "I don't like horror films. — Me neither." },
        { word: "same here", ipa: "/ˌseɪm ˈhɪr/", translation: "у меня так же, я тоже", example: "I'm so tired today. — Same here." },
        { word: "fair enough", ipa: "/ˌfer ɪˈnʌf/", translation: "справедливо, резонно", example: "I can't come because I'm sick. — Fair enough." },
        { word: "I suppose so", ipa: "/aɪ səˌpoʊz ˈsoʊ/", translation: "наверное, да; пожалуй", example: "Is it worth the money? — I suppose so." },
        { word: "I'm afraid not", ipa: "/aɪm əˌfreɪd ˈnɑːt/", translation: "боюсь, что нет", example: "Are there any tickets left? — I'm afraid not." },
        { word: "not necessarily", ipa: "/ˌnɑːt ˌnesəˈserəli/", translation: "не обязательно", example: "Is the expensive one better? — Not necessarily." },
        { word: "likewise", ipa: "/ˈlaɪkwaɪz/", translation: "взаимно; так же", example: "Nice to meet you. — Likewise." },
        { word: "you bet", ipa: "/ˌjuː ˈbet/", translation: "ещё бы, конечно", example: "Are you coming to the concert? — You bet!" },
        { word: "I doubt it", ipa: "/aɪ ˈdaʊt ɪt/", translation: "сомневаюсь", example: "Will he apologize? — I doubt it." },
        { word: "the other way around", ipa: "/ði ˌʌðər ˌweɪ əˈraʊnd/", translation: "наоборот", example: "I thought she called him, but it was the other way around." }
      ],
      dialogue: {
        title: "Lunch break",
        context: "Коллеги Оливер и Фатима обедают и болтают о работе и выходных.",
        lines: [
          { speaker: "Oliver", text: "I'm so tired. I didn't sleep well last night.", translation: "Я так устал. Плохо спал этой ночью." },
          { speaker: "Fatima", text: "Neither did I. The neighbors had a party until two.", translation: "Я тоже. У соседей до двух была вечеринка." },
          { speaker: "Oliver", text: "Is the meeting still at three?", translation: "Совещание всё ещё в три?" },
          { speaker: "Fatima", text: "I'm afraid so. And it'll be a long one.", translation: "Боюсь, что да. И оно будет длинным." },
          { speaker: "Oliver", text: "Great. Do you think they'll talk about the new project?", translation: "Отлично. Думаешь, будут говорить о новом проекте?" },
          { speaker: "Fatima", text: "I hope not. I haven't read the documents yet.", translation: "Надеюсь, что нет. Я ещё не читала документы." },
          { speaker: "Oliver", text: "Me neither. But Sam has, so he can explain.", translation: "Я тоже. Но Сэм прочитал, так что он может объяснить." },
          { speaker: "Fatima", text: "Fair enough. Are you going hiking this weekend?", translation: "Справедливо. Пойдёшь в поход на выходных?" },
          { speaker: "Oliver", text: "You bet. Want to come?", translation: "Ещё бы. Хочешь с нами?" },
          { speaker: "Fatima", text: "I'd love to, but I promised my mom I'd help her move.", translation: "С удовольствием бы, но я обещала маме помочь с переездом." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "I've never been to Asia. — ___",
          options: ["So have I.", "Neither do I.", "Neither have I.", "So I have."],
          answer: 2,
          explanation: "Отрицательная фраза в Present Perfect → Neither have I."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "I'm exhausted. — ___",
          options: ["So do I.", "So am I.", "Neither am I.", "So I do."],
          answer: 1,
          explanation: "В исходной фразе am → So am I."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Will Marta come to the party? — ___ She's still sick.",
          options: ["I think so.", "I don't think.", "I don't think so.", "I think not so."],
          answer: 2,
          explanation: "Она болеет — значит, скорее нет: I don't think so. Без so ответ неполный."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Kate can speak Japanese, and ___ can her brother.",
          answers: ["so"],
          hint: "тоже",
          explanation: "Утвердительная фраза → so + вспомогательный глагол + подлежащее."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "I didn't enjoy the film, and neither ___ my friends.",
          answers: ["did"],
          hint: "вспомогательный глагол",
          explanation: "В первой части didn't → neither did."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "Do you think it'll rain tomorrow? — I hope ___. We're having a picnic.",
          answers: ["not"],
          hint: "надеюсь, что нет",
          explanation: "I hope not — «надеюсь, что нет». Не I don't hope."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "I don't like these shoes. Can I see the black ___?",
          answers: ["ones"],
          hint: "замена существительного во множественном числе",
          explanation: "Ones заменяет shoes, чтобы не повторять слово."
        },
        {
          id: "e8",
          type: "gap",
          prompt: "He said he would fix the sink, and he ___. It works perfectly now.",
          answers: ["did"],
          hint: "одно слово: «и сделал»",
          explanation: "Did заменяет fixed the sink."
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери предложение: «Она не ест мясо, и её муж тоже».",
          answer: "She doesn't eat meat, and neither does her husband.",
          distractors: ["so", "do"]
        },
        {
          id: "e10",
          type: "match",
          prompt: "Подбери короткий ответ «я тоже».",
          pairs: [
            ["I love spicy food.", "So do I."],
            ["I can't drive.", "Neither can I."],
            ["I'm going to the gym.", "So am I."],
            ["I haven't seen it.", "Neither have I."],
            ["I went there last year.", "So did I."]
          ]
        },
        {
          id: "e11",
          type: "listen",
          audio: "I really didn't like the new manager at first. — Neither did I, but she's actually very kind once you get to know her.",
          prompt: "Что второй собеседник думает о новой начальнице?",
          options: [
            "Она понравилась ему с первого дня.",
            "Сначала она ему не понравилась, но на самом деле она добрая.",
            "Она ему до сих пор не нравится."
          ],
          answer: 1
        },
        {
          id: "e12",
          type: "dictation",
          audio: "I don't think so, but I hope I'm wrong."
        },
        {
          id: "e13",
          type: "speak",
          phrase: "I'm afraid not, but maybe next time.",
          translation: "Боюсь, что нет, но, может, в следующий раз."
        }
      ],
      summary: [
        "«Я тоже»: So + вспомогательный глагол + подлежащее (So do I, So was I). «Я тоже нет»: Neither do I / Me neither.",
        "Вспомогательный глагол берём из исходной фразы: can → can, have → have, did → did.",
        "I think so / I don't think so, I hope so / I hope not, I'm afraid so / I'm afraid not.",
        "Do / did и one / ones заменяют глагол и существительное, чтобы не повторяться."
      ]
    },
    {
      id: "b2-u11-l2",
      title: "Far better, a bit, the sooner the better: точные сравнения",
      topic: "Сравнения: far better, a bit, the … the",
      grammarRef: "comparatives",
      theory: "Сравнительную степень ты уже знаешь: bigger, more expensive, better. На уровне B2 важно сказать, **насколько** одно отличается от другого.\n\n**Большая разница:** much, far, a lot, considerably, significantly (официальнее), way (разговорное) + сравнительная степень: far better, much cheaper, a lot more comfortable, considerably faster.\n\n**Маленькая разница:** a bit, a little, slightly: a bit smaller, slightly more expensive.\n\n**Even** — «ещё» (когда и так было много): Yesterday was hot, but today is even hotter.\n\n**As … as с уточнением:**\n\n- just as good — точно такой же хороший;\n- nearly / almost as fast — почти такой же быстрый;\n- not quite as big — не совсем такой большой;\n- nowhere near as cheap — гораздо дороже, «даже близко не такой дешёвый»;\n- twice / three times as expensive as — в два / три раза дороже.\n\n**The …, the …** — «чем…, тем…»: The sooner, the better. The more you read, the more you learn. The bigger the city, the higher the rent. В обеих частях — the + сравнительная степень.\n\n**Типичные ошибки русскоговорящих:**\n\n- «Очень лучше» → ✗ very better → much / far better. Very со сравнительной степенью не сочетается.\n- ✗ more better, ✗ more cheaper — сравнительную степень нельзя удваивать.\n- ✗ The more I practice, the more I am confident → the more confident I am. Прилагательное идёт сразу после the more.\n- ✗ two times more expensive — встречается, но в аккуратной речи лучше twice as expensive as.",
      examples: [
        ["The train is far more comfortable than the bus.", "Поезд гораздо удобнее автобуса."],
        ["This laptop is slightly heavier, but the screen is much better.", "Этот ноутбук чуть тяжелее, но экран намного лучше."],
        ["The second flat is nowhere near as spacious as the first.", "Вторая квартира и близко не такая просторная, как первая."],
        ["Rent in the center is twice as high as in the suburbs.", "Аренда в центре в два раза выше, чем в пригороде."],
        ["The longer you wait, the harder it gets.", "Чем дольше ждёшь, тем сложнее становится."],
        ["The new version is just as reliable, and it's even cheaper.", "Новая версия такая же надёжная, да ещё и дешевле."]
      ],
      vocab: [
        { word: "considerably", ipa: "/kənˈsɪdərəbli/", translation: "значительно, заметно", example: "Prices have risen considerably this year." },
        { word: "slightly", ipa: "/ˈslaɪtli/", translation: "слегка, немного", example: "The blue jacket is slightly longer." },
        { word: "significantly", ipa: "/sɪɡˈnɪfɪkəntli/", translation: "существенно", example: "The new engine is significantly quieter." },
        { word: "nowhere near", ipa: "/ˈnoʊwer ˌnɪr/", translation: "далеко не; даже близко не", example: "The sequel is nowhere near as funny as the first film." },
        { word: "affordable", ipa: "/əˈfɔːrdəbəl/", translation: "доступный по цене", example: "We're looking for an affordable apartment near the park." },
        { word: "spacious", ipa: "/ˈspeɪʃəs/", translation: "просторный", example: "The kitchen is bright and spacious." },
        { word: "reliable", ipa: "/rɪˈlaɪəbəl/", translation: "надёжный", example: "I need a reliable car for long trips." },
        { word: "crowded", ipa: "/ˈkraʊdɪd/", translation: "переполненный, людный", example: "The subway is crowded in the morning." },
        { word: "commute", ipa: "/kəˈmjuːt/", translation: "дорога на работу и обратно", example: "My commute takes forty minutes each way." },
        { word: "rent", ipa: "/rent/", translation: "арендная плата", example: "The rent includes heating and internet." },
        { word: "upgrade", ipa: "/ˈʌpɡreɪd/", translation: "улучшение, переход на новую версию", example: "The new phone is a big upgrade." },
        { word: "trade-off", ipa: "/ˈtreɪd ˌɔːf/", translation: "компромисс (чем-то жертвуешь ради другого)", example: "A bigger flat means a longer commute. It's a trade-off." }
      ],
      dialogue: {
        title: "Which apartment?",
        context: "Ханна и Диего выбирают между двумя квартирами, которые посмотрели сегодня.",
        lines: [
          { speaker: "Hannah", text: "So, what do you think? I liked the one on Maple Street.", translation: "Ну, что думаешь? Мне понравилась квартира на Мейпл-стрит." },
          { speaker: "Diego", text: "Me too. It's far more spacious than the other one.", translation: "Мне тоже. Она гораздо просторнее второй." },
          { speaker: "Hannah", text: "But the rent is a bit higher. About a hundred dollars more.", translation: "Но аренда немного выше. Примерно на сто долларов." },
          { speaker: "Diego", text: "True. On the other hand, the commute would be much shorter.", translation: "Верно. С другой стороны, дорога на работу была бы намного короче." },
          { speaker: "Hannah", text: "And the street is nowhere near as noisy.", translation: "И улица далеко не такая шумная." },
          { speaker: "Diego", text: "The kitchen in the second place was slightly newer, though.", translation: "Правда, кухня во второй квартире была чуть поновее." },
          { speaker: "Hannah", text: "Slightly. It's a trade-off I can live with.", translation: "Чуть-чуть. С таким компромиссом я могу жить." },
          { speaker: "Diego", text: "Then let's call the landlord. The sooner we sign, the better.", translation: "Тогда давай позвоним хозяину. Чем быстрее подпишем, тем лучше." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "This phone is ___ better than my old one.",
          options: ["very", "far", "more", "too"],
          answer: 1,
          explanation: "Very и more со сравнительной степенью не сочетаются. Far better — гораздо лучше."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "The new room is only ___ bigger — maybe two square meters.",
          options: ["much", "a lot", "slightly", "far"],
          answer: 2,
          explanation: "Слово only и разница в два метра указывают на маленькую разницу — slightly."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "The more you practice, ___.",
          options: ["the more easy it gets", "the easier it gets", "easier it gets", "the more it gets easier"],
          answer: 1,
          explanation: "Во второй части тоже the + сравнительная степень: the easier it gets."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "The bus is cheap, but it's nowhere near ___ fast as the train.",
          answers: ["as"],
          hint: "такой же … как",
          explanation: "Nowhere near as … as — «далеко не такой… как»."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Today is cold, but tomorrow will be ___ colder.",
          answers: ["even", "still"],
          hint: "ещё (холоднее)",
          explanation: "Even + сравнительная степень — «ещё более»."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "Rent here is ___ as high as in our hometown: we pay double.",
          answers: ["twice"],
          hint: "в два раза",
          explanation: "Twice as … as — в два раза больше."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "___ sooner we leave, the sooner we'll get there.",
          answers: ["The"],
          hint: "чем…, тем…",
          explanation: "Конструкция the …, the … начинается с the в обеих частях."
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Новая модель значительно надёжнее».",
          answer: "The new model is considerably more reliable.",
          distractors: ["very", "than"]
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери предложение: «Чем больше город, тем дольше дорога на работу».",
          answer: "The bigger the city, the longer the commute.",
          distractors: ["more", "is"]
        },
        {
          id: "e10",
          type: "match",
          prompt: "Соедини выражение с переводом.",
          pairs: [
            ["much better", "намного лучше"],
            ["slightly better", "чуть-чуть лучше"],
            ["even better", "ещё лучше"],
            ["nowhere near as good", "далеко не так хорошо"],
            ["just as good", "точно так же хорошо"]
          ]
        },
        {
          id: "e11",
          type: "listen",
          audio: "The flat on Elm Street is a bit smaller, but it's far cheaper and much closer to my office.",
          prompt: "Что говорят о квартире на Элм-стрит?",
          options: [
            "Она намного больше и дороже.",
            "Она чуть меньше, но гораздо дешевле и ближе к работе.",
            "Она чуть дороже, но ближе к работе."
          ],
          answer: 1
        },
        {
          id: "e12",
          type: "dictation",
          audio: "The more I read, the more I want to travel."
        },
        {
          id: "e13",
          type: "speak",
          phrase: "It's far more affordable than I expected.",
          translation: "Это гораздо доступнее, чем я ожидал."
        },
        {
          id: "e14",
          type: "reading",
          title: "Two wheels or four?",
          passage: "When Lucas started his new job across town, he faced a simple question: drive or cycle? He decided to test both for a month and keep notes.\n\nDriving turned out to be slightly faster on paper. The route was eleven kilometers, and on a good day the car took twenty-five minutes. But good days were rare. In rush hour the roads were so crowded that the journey often took nearly twice as long. Parking near the office was also far more expensive than he had expected.\n\nCycling took about thirty-five minutes, and the time hardly changed. 'The bike is nowhere near as comfortable when it rains,' Lucas admits. 'But it's much more reliable. I know exactly when I'll arrive.' He also noticed that the more he cycled, the better he slept, and by the end of the month he felt considerably fitter.\n\nThe money made the final decision easy. Fuel and parking cost him around two hundred dollars a month, while the bike cost almost nothing after a small upgrade to the brakes. Lucas now drives only when he has to carry something heavy.",
          questions: [
            { prompt: "What was the main problem with driving?", options: ["The car often broke down.", "Traffic made the journey unpredictable.", "The route was too long."], answer: 1 },
            { prompt: "What did Lucas like about cycling?", options: ["It was always faster than the car.", "It was more comfortable in the rain.", "He always knew when he would arrive."], answer: 2 },
            { prompt: "When does Lucas use the car now?", options: ["When he has to carry something heavy.", "Every Monday and Friday.", "Only when it rains."], answer: 0 }
          ]
        }
      ],
      summary: [
        "Большая разница: much / far / a lot / considerably + сравнительная степень. Маленькая: a bit / slightly.",
        "Even — «ещё»: even colder. Very с bigger, better не сочетается.",
        "Nowhere near as … as, not quite as … as, twice as … as.",
        "Чем…, тем…: The sooner, the better; The more you read, the more you learn."
      ]
    },
    {
      id: "b2-u11-l3",
      title: "Ecology: discussion. Экология: дискуссия",
      topic: "Эллипсис в дискуссии",
      grammarRef: "ellipsis-substitution",
      theory: "В живой дискуссии люди постоянно соглашаются, возражают и уточняют — и почти никогда не повторяют чужую мысль целиком. Короткие формы делают речь быстрой и естественной.\n\n**Согласиться или возразить вспомогательным глаголом:**\n\n- We should fly less. — Yes, we should. / I'm not sure we should.\n- Plastic bags are banned here. — No, they aren't. Not anymore.\n- Did the city plant new trees? — It did, but not enough.\n\n**So / not вместо целой мысли:** Will they close the factory? — I hope not. Is the river polluted? — I'm afraid so. Do you think it'll work? — I doubt it.\n\n**If so / if not** — «если да / если нет»: The new law may pass next month. If so, single-use cups will disappear.\n\n**Do so** — официальная замена повтора действия: The company promised to cut emissions, but it hasn't done so.\n\n**to без глагола:** Would you like to join the clean-up? — I'd love to, but I'm busy. (Не повторяем join the clean-up, но to оставляем.)\n\n**Типичные ошибки:**\n\n- ✗ I'd love, but… → I'd love to, but… Частица to в таком ответе обязательна.\n- ✗ If yes, … → If so, …\n- ✗ I think yes / I think no → I think so / I don't think so.\n- В споре вежливо смягчай: I see your point, but… / Not necessarily. Короткое No, it isn't! звучит резко.",
      examples: [
        ["We need more cycle lanes. — We certainly do.", "Нам нужно больше велодорожек. — Это уж точно."],
        ["Is the lake safe for swimming? — I'm afraid not.", "В озере безопасно купаться? — Боюсь, что нет."],
        ["The tax might go up. If so, people will drive less.", "Налог может вырасти. Если так, люди будут меньше ездить на машинах."],
        ["Would you sign the petition? — I already have.", "Ты подпишешь петицию? — Уже подписал."],
        ["They said they would recycle the old phones, and they did so.", "Они обещали отправить старые телефоны на переработку — и сделали это."],
        ["Do you want to come to the tree planting? — I'd love to.", "Хочешь прийти на посадку деревьев? — С удовольствием."]
      ],
      vocab: [
        { word: "carbon footprint", ipa: "/ˌkɑːrbən ˈfʊtprɪnt/", translation: "углеродный след", example: "Eating less meat can reduce your carbon footprint." },
        { word: "emissions", ipa: "/iˈmɪʃənz/", translation: "выбросы", example: "The factory has cut its emissions by half." },
        { word: "renewable", ipa: "/rɪˈnuːəbəl/", translation: "возобновляемый", example: "The town gets most of its power from renewable sources." },
        { word: "recycle", ipa: "/ˌriːˈsaɪkəl/", translation: "перерабатывать, сдавать в переработку", example: "We recycle glass, paper and plastic." },
        { word: "single-use", ipa: "/ˌsɪŋɡəl ˈjuːs/", translation: "одноразовый", example: "Single-use cups are banned at the festival." },
        { word: "landfill", ipa: "/ˈlændfɪl/", translation: "свалка, полигон отходов", example: "Most of our trash still ends up in landfill." },
        { word: "sustainable", ipa: "/səˈsteɪnəbəl/", translation: "устойчивый, экологичный", example: "They only use sustainable materials." },
        { word: "climate change", ipa: "/ˈklaɪmət ˌtʃeɪndʒ/", translation: "изменение климата", example: "Climate change affects farmers first." },
        { word: "endangered", ipa: "/ɪnˈdeɪndʒərd/", translation: "находящийся под угрозой исчезновения", example: "Snow leopards are an endangered species." },
        { word: "pollution", ipa: "/pəˈluːʃən/", translation: "загрязнение", example: "Air pollution is worst in winter." },
        { word: "deforestation", ipa: "/diːˌfɔːrɪˈsteɪʃən/", translation: "вырубка лесов", example: "Deforestation destroys the homes of many animals." },
        { word: "biodegradable", ipa: "/ˌbaɪoʊdɪˈɡreɪdəbəl/", translation: "биоразлагаемый", example: "These bags are fully biodegradable." }
      ],
      dialogue: {
        title: "Should we close the center to cars?",
        context: "Инес и Каллум — участники школьного дебатного клуба. Они спорят, нужно ли закрыть центр города для машин.",
        lines: [
          { speaker: "Inés", text: "I think the city center should be closed to cars. The pollution is terrible.", translation: "Я считаю, что центр города надо закрыть для машин. Загрязнение ужасное." },
          { speaker: "Callum", text: "It is, but would people still come to the shops?", translation: "Так и есть, но будут ли люди по-прежнему ходить в магазины?" },
          { speaker: "Inés", text: "I think so. In other cities, they did.", translation: "Думаю, да. В других городах ходили." },
          { speaker: "Callum", text: "Maybe. But what about older people who can't walk far?", translation: "Возможно. А как же пожилые люди, которые не могут далеко ходить?" },
          { speaker: "Inés", text: "Fair point. The city could add free electric buses. If so, nobody would be left out.", translation: "Справедливо. Город мог бы пустить бесплатные электробусы. Тогда никто не останется в стороне." },
          { speaker: "Callum", text: "Would the council pay for them, though? I doubt it.", translation: "Только заплатит ли за них городской совет? Сомневаюсь." },
          { speaker: "Inés", text: "They promised to cut emissions last year and haven't done so. This is their chance.", translation: "В прошлом году они обещали сократить выбросы и так этого и не сделали. Вот их шанс." },
          { speaker: "Callum", text: "Okay, I see your point. Will you write the speech?", translation: "Ладно, понимаю твою мысль. Напишешь речь?" },
          { speaker: "Inés", text: "I'd love to. You can do the research.", translation: "С удовольствием. А ты займёшься исследованием." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "match",
          prompt: "Соедини слово с переводом.",
          pairs: [
            ["emissions", "выбросы"],
            ["landfill", "свалка"],
            ["single-use", "одноразовый"],
            ["endangered", "под угрозой исчезновения"],
            ["renewable", "возобновляемый"]
          ]
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Are they going to ban single-use plastic? — I think ___.",
          options: ["it", "so", "that", "yes"],
          answer: 1,
          explanation: "После think в коротком ответе — so: I think so."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Would you like to join the beach clean-up on Saturday? — I'd love ___, but I'm working.",
          options: ["it", "so", "to", "that"],
          answer: 2,
          explanation: "После would love / would like в коротком ответе остаётся to."
        },
        {
          id: "e4",
          type: "choice",
          prompt: "We all need to fly less. — Yes, we ___.",
          options: ["need", "are", "will", "do"],
          answer: 3,
          explanation: "Need здесь обычный глагол в Present Simple, поэтому короткий ответ — Yes, we do."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "The factory might close. If ___, hundreds of people will lose their jobs.",
          answers: ["so"],
          hint: "если да",
          explanation: "If so — «если так», заменяет if the factory closes."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "Will the river be clean by July? If ___, we'll have to cancel the swimming race.",
          answers: ["not"],
          hint: "если нет",
          explanation: "If not — «если нет»."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "I never buy bottled water, but my roommate ___ — every single day.",
          answers: ["does"],
          hint: "одно слово вместо buys bottled water",
          explanation: "Does заменяет buys bottled water."
        },
        {
          id: "e8",
          type: "gap",
          prompt: "Is the air pollution getting worse? — I'm afraid ___. The latest figures are terrible.",
          answers: ["so"],
          hint: "боюсь, что да",
          explanation: "I'm afraid so — «боюсь, что да»."
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери предложение: «Правительство обещало сократить выбросы, но так этого и не сделало».",
          answer: "The government promised to reduce emissions but hasn't done so.",
          distractors: ["that", "did"]
        },
        {
          id: "e10",
          type: "listen",
          audio: "Do you think electric cars are the answer? — Partly. They're cleaner, but if we really want to cut emissions, we need better public transport too.",
          prompt: "Что думает второй собеседник?",
          options: [
            "Электромобили бесполезны.",
            "Одних электромобилей недостаточно, нужен и хороший общественный транспорт.",
            "Достаточно перейти на электромобили."
          ],
          answer: 1
        },
        {
          id: "e11",
          type: "dictation",
          audio: "I hope so, but I doubt it will happen soon."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "I see your point, but I don't think so.",
          translation: "Понимаю твою мысль, но я так не думаю."
        },
        {
          id: "e13",
          type: "reading",
          title: "The town that said no to plastic",
          passage: "Five years ago, the small coastal town of Port Elwin had a problem. Every summer, thousands of tourists arrived, and so did tons of single-use plastic. Cups, bags and straws ended up on the beach, in the sea and, eventually, in landfill.\n\nA group of high school students decided to act. They started a petition asking local businesses to stop using plastic packaging. Many owners were skeptical. 'Will customers pay more for paper cups?' one café owner asked. 'I doubt it.'\n\nThe students offered a deal: they would design reusable cups with the town's name on them and sell them to tourists as souvenirs. If the cups sold well, cafés would give a discount to anyone who brought one. They did, and the idea spread quickly. Within two summers, almost every café in town had joined.\n\nNot everyone was happy. Some visitors complained that biodegradable bags broke too easily, and a few shops quietly went back to plastic. Nevertheless, the amount of trash collected on the beach fell by more than half. Other towns along the coast have asked the students for advice, and several have already done so.",
          questions: [
            { prompt: "Who started the campaign?", options: ["The town council.", "A café owner.", "Some high school students."], answer: 2 },
            { prompt: "How did the students make the cups popular?", options: ["They sold them as souvenirs and cafés gave discounts.", "They gave them away for free at the beach.", "They made plastic cups illegal."], answer: 0 },
            { prompt: "What was one problem with the change?", options: ["The cups were too expensive.", "Some biodegradable bags broke too easily.", "Tourists stopped coming to the town."], answer: 1 }
          ]
        }
      ],
      summary: [
        "Соглашайся и возражай вспомогательным глаголом: Yes, we should. / It did, but…",
        "If so / if not — «если да / если нет»; do so — «сделать это».",
        "I'd love to, but… — to остаётся, глагол опускается.",
        "Смягчай несогласие: I see your point, but… / Not necessarily."
      ]
    }
  ]
};

export default unit;
