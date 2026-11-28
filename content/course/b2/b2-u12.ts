import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b2-u12",
  title: "Words and writing. Слова и письмо",
  description: "Учимся образовывать слова с помощью приставок и суффиксов, писать официальные письма и эссе-мнение.",
  lessons: [
    {
      id: "b2-u12-l1",
      title: "Prefixes and suffixes: словообразование",
      topic: "Словообразование: приставки и суффиксы",
      grammarRef: "word-formation",
      theory: "Одно знакомое слово может дать тебе ещё пять: из honest получаются dishonest, honesty, honestly. Знание приставок и суффиксов быстро расширяет словарь и помогает угадывать значение новых слов.\n\n**Приставки со значением «не»:**\n\n- un- — самая частая: unhappy, unreliable, unnecessary;\n- in- — incorrect, inexpensive;\n- im- — перед p, m, b: impossible, impatient, immature;\n- il- — перед l: illegal, illogical;\n- ir- — перед r: irresponsible, irregular;\n- dis- — dishonest, disagree, dislike.\n\n**Другие приставки:** mis- — неправильно (misunderstand, misspell); re- — снова (rewrite, rebuild); over- — слишком (overestimate, overcooked); under- — недостаточно (underpaid, underestimate).\n\n**Суффиксы существительных:** -ness (kindness, awareness), -ment (improvement, agreement), -tion / -sion (decision, education), -ity (creativity, possibility).\n\n**Суффиксы прилагательных:** -ful «полный» и -less «без» (useful / useless, meaningful / meaningless), -able / -ible (affordable, flexible), -ive (creative), -al (cultural).\n\n**Глаголы:** -ize (realize, modernize), -en (strengthen, widen, shorten).\n\n**Типичные ошибки русскоговорящих:**\n\n- Не каждое прилагательное принимает un-: ✗ unpossible → impossible, ✗ unlegal → illegal. Если не уверен — проверь в словаре.\n- При -ness и -ly буква y меняется на i: happy → happiness, easy → easily.\n- Приставка не меняет написание корня: mis + spell = misspell (две s), un + necessary = unnecessary (две n), ir + responsible = irresponsible (две r).",
      examples: [
        ["It's impossible to finish this by Friday.", "Закончить это к пятнице невозможно."],
        ["Driving without a license is illegal.", "Водить без прав незаконно."],
        ["Sorry, I think I misunderstood the task.", "Прости, кажется, я неправильно понял задание."],
        ["We seriously underestimated the cost of the repairs.", "Мы сильно недооценили стоимость ремонта."],
        ["Her creativity impressed the whole team.", "Её креативность впечатлила всю команду."],
        ["The new rules aim to strengthen online safety.", "Новые правила направлены на то, чтобы усилить безопасность в интернете."]
      ],
      vocab: [
        { word: "unreliable", ipa: "/ˌʌnrɪˈlaɪəbəl/", translation: "ненадёжный", example: "The old bus is so unreliable that I always leave early." },
        { word: "impatient", ipa: "/ɪmˈpeɪʃənt/", translation: "нетерпеливый", example: "Don't be so impatient — the water is almost boiling." },
        { word: "illegal", ipa: "/ɪˈliːɡəl/", translation: "незаконный", example: "It's illegal to use your phone while driving." },
        { word: "irresponsible", ipa: "/ˌɪrɪˈspɑːnsəbəl/", translation: "безответственный", example: "Leaving the door unlocked was irresponsible." },
        { word: "dishonest", ipa: "/dɪsˈɑːnɪst/", translation: "нечестный", example: "It would be dishonest to hide the problem from the client." },
        { word: "misunderstand", ipa: "/ˌmɪsʌndərˈstænd/", translation: "неправильно понять", example: "Please don't misunderstand me — I like your idea." },
        { word: "overestimate", ipa: "/ˌoʊvərˈestɪmeɪt/", translation: "переоценить", example: "Many people overestimate how much they can do in a day." },
        { word: "improvement", ipa: "/ɪmˈpruːvmənt/", translation: "улучшение", example: "Your essay shows a real improvement." },
        { word: "awareness", ipa: "/əˈwernəs/", translation: "осведомлённость, понимание", example: "The campaign raised awareness of mental health." },
        { word: "creativity", ipa: "/ˌkriːeɪˈtɪvəti/", translation: "креативность, творческие способности", example: "Good teachers encourage creativity." },
        { word: "strengthen", ipa: "/ˈstreŋkθən/", translation: "укреплять, усиливать", example: "Swimming helps to strengthen your back." },
        { word: "meaningless", ipa: "/ˈmiːnɪŋləs/", translation: "бессмысленный", example: "Without context, these numbers are meaningless." }
      ],
      dialogue: {
        title: "Editing an article",
        context: "Редактор школьной газеты Айви помогает Матео поправить его первую статью.",
        lines: [
          { speaker: "Ivy", text: "Your article is great, Mateo. I just have a few small notes.", translation: "Статья отличная, Матео. У меня только пара мелких замечаний." },
          { speaker: "Mateo", text: "Sure, go ahead. I'm not very confident about my vocabulary.", translation: "Конечно, давай. Я не очень уверен в своём словарном запасе." },
          { speaker: "Ivy", text: "Here you wrote 'unpossible'. It should be 'impossible'.", translation: "Вот здесь ты написал «unpossible». Нужно «impossible»." },
          { speaker: "Mateo", text: "Oh no. Why isn't it 'un'?", translation: "О нет. А почему не «un»?" },
          { speaker: "Ivy", text: "Before p, m and b we usually use 'im'. Same with 'impatient'.", translation: "Перед p, m и b обычно ставится «im». Как в «impatient»." },
          { speaker: "Mateo", text: "Got it. Anything else?", translation: "Понял. Что-нибудь ещё?" },
          { speaker: "Ivy", text: "You use 'good' six times. Maybe say 'a real improvement' instead of 'a good change'?", translation: "Ты шесть раз используешь «good». Может, вместо «a good change» написать «a real improvement»?" },
          { speaker: "Mateo", text: "That sounds much better. I underestimated how hard editing is!", translation: "Звучит гораздо лучше. Я недооценил, насколько сложно редактировать!" }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "You can't park here — it's ___.",
          options: ["unlegal", "illegal", "inlegal", "dislegal"],
          answer: 1,
          explanation: "Перед l приставка il-: illegal."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Sorry, I ___ your question. Could you repeat it?",
          options: ["disunderstood", "ununderstood", "misunderstood", "overunderstood"],
          answer: 2,
          explanation: "Mis- означает «неправильно»: misunderstood — неправильно понял."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "We ___ how long the trip would take: it took twice as long as we planned.",
          options: ["overestimated", "underestimated", "disestimated"],
          answer: 1,
          explanation: "Поездка заняла больше времени, чем думали, — значит, мы недооценили (under-)."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Leaving the children alone at home was very ___.",
          answers: ["irresponsible"],
          hint: "responsible → противоположное",
          explanation: "Перед r — приставка ir-: irresponsible (две r)."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Regular exercise can ___ your bones.",
          answers: ["strengthen"],
          hint: "strong → глагол",
          explanation: "Суффикс -en образует глагол: strong → strengthen."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "The campaign raised public ___ of the problem.",
          answers: ["awareness"],
          hint: "aware → существительное",
          explanation: "Суффикс -ness: aware → awareness."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "There has been a huge ___ in her English since September.",
          answers: ["improvement"],
          hint: "improve → существительное",
          explanation: "Суффикс -ment: improve → improvement."
        },
        {
          id: "e8",
          type: "gap",
          prompt: "Money can't buy ___.",
          answers: ["happiness"],
          hint: "happy → существительное",
          explanation: "При -ness буква y меняется на i: happiness."
        },
        {
          id: "e9",
          type: "gap",
          prompt: "Without any context, this number is completely ___.",
          answers: ["meaningless"],
          hint: "meaning → прилагательное «бессмысленный»",
          explanation: "Суффикс -less означает «без»: meaningless."
        },
        {
          id: "e10",
          type: "order",
          prompt: "Собери предложение: «Его нечестный ответ привёл к недоразумению».",
          answer: "His dishonest answer led to a misunderstanding.",
          distractors: ["unhonest", "misunderstand"]
        },
        {
          id: "e11",
          type: "match",
          prompt: "Соедини приставку с её значением.",
          pairs: [
            ["re-", "снова, заново"],
            ["mis-", "неправильно"],
            ["over-", "слишком"],
            ["under-", "недостаточно"],
            ["un-", "не-"]
          ]
        },
        {
          id: "e12",
          type: "listen",
          audio: "Our new manager is quite impatient. She expects results immediately and hates long explanations.",
          prompt: "Какая новая начальница?",
          options: ["Нечестная.", "Нетерпеливая.", "Ненадёжная."],
          answer: 1
        },
        {
          id: "e13",
          type: "dictation",
          audio: "It was irresponsible and completely unnecessary."
        },
        {
          id: "e14",
          type: "speak",
          phrase: "I think you've slightly misunderstood me.",
          translation: "Кажется, ты меня немного неправильно понял."
        }
      ],
      summary: [
        "«Не»: un-, in-, im- (перед p, m, b), il- (перед l), ir- (перед r), dis-.",
        "mis- — неправильно, re- — снова, over- — слишком, under- — недостаточно.",
        "Существительные: -ness, -ment, -tion, -ity. Прилагательные: -ful, -less, -able, -ive. Глаголы: -ize, -en.",
        "Приставка не меняет корень: unnecessary, misspell, irresponsible."
      ]
    },
    {
      id: "b2-u12-l2",
      title: "Formal letters: официальные письма",
      topic: "Формальные письма и связки",
      grammarRef: "linking-words",
      theory: "Официальное письмо (жалоба, запрос, заявка) строится по понятной схеме. Чем точнее ты ей следуешь, тем серьёзнее к письму отнесутся.\n\n**Структура:**\n\n- Обращение: Dear Ms. Patel, (если знаешь фамилию) / Dear Sir or Madam, (если нет).\n- Первое предложение — цель письма: I am writing to inquire about… / to complain about… / to apply for…\n- Основная часть — по абзацу на мысль, со связками.\n- Просьба: I would be grateful if you could… / Could you please…\n- Завершение: I look forward to hearing from you.\n- Подпись: в американском письме — Sincerely, или Best regards, и имя. (В британском — Yours sincerely / Yours faithfully.)\n\n**Формальные связки вместо разговорных:**\n\n- also → in addition, furthermore;\n- but → however;\n- so → therefore, consequently;\n- first, second → firstly, secondly.\n\n**Формальные слова вместо разговорных:** get → receive, ask for → request, say sorry → apologize, tell → inform, need → require, buy → purchase.\n\n**Чего избегать:** сокращений (I am, а не I'm), восклицательных знаков, слов вроде really, super, stuff.\n\n**Типичные ошибки русскоговорящих:**\n\n- ✗ I look forward to hear from you → to hearing: to здесь предлог, после него -ing.\n- ✗ I want to know… → I would like to know… Want в письме звучит требовательно.\n- ✗ Dear Sir or Madam! → после обращения ставится запятая, а не восклицательный знак, как в русском «Уважаемый…!».",
      examples: [
        ["I am writing to complain about the delivery service.", "Пишу вам, чтобы пожаловаться на службу доставки."],
        ["I would be grateful if you could send me a full refund.", "Буду признателен, если вы вернёте мне полную сумму."],
        ["Furthermore, nobody answered my emails.", "Кроме того, на мои письма никто не ответил."],
        ["Please find attached a copy of my receipt.", "Во вложении — копия моего чека."],
        ["We apologize for any inconvenience this may have caused.", "Приносим извинения за возможные неудобства."],
        ["I look forward to hearing from you.", "С нетерпением жду вашего ответа."]
      ],
      vocab: [
        { word: "regarding", ipa: "/rɪˈɡɑːrdɪŋ/", translation: "относительно, по поводу", example: "I am writing regarding my recent order." },
        { word: "inquiry", ipa: "/ˈɪŋkwəri/", translation: "запрос", example: "Thank you for your inquiry about our summer courses." },
        { word: "enclose", ipa: "/ɪnˈkloʊz/", translation: "прилагать (к письму)", example: "I enclose a copy of my passport." },
        { word: "refund", ipa: "/ˈriːfʌnd/", translation: "возврат денег", example: "I would like a full refund." },
        { word: "complaint", ipa: "/kəmˈpleɪnt/", translation: "жалоба", example: "We take every complaint seriously." },
        { word: "furthermore", ipa: "/ˈfɜːrðərmɔːr/", translation: "кроме того, более того", example: "The room was dirty. Furthermore, the heating did not work." },
        { word: "in addition", ipa: "/ˌɪn əˈdɪʃən/", translation: "кроме того, вдобавок", example: "In addition, I would like to ask about parking." },
        { word: "grateful", ipa: "/ˈɡreɪtfəl/", translation: "благодарный, признательный", example: "I would be grateful for your help." },
        { word: "inconvenience", ipa: "/ˌɪnkənˈviːniəns/", translation: "неудобство", example: "We are sorry for the inconvenience." },
        { word: "request", ipa: "/rɪˈkwest/", translation: "просить, запрашивать; просьба", example: "I would like to request a copy of the contract." },
        { word: "attach", ipa: "/əˈtætʃ/", translation: "прикреплять, прилагать (файл)", example: "I have attached my résumé to this email." },
        { word: "sincerely", ipa: "/sɪnˈsɪrli/", translation: "искренне (в подписи письма — «С уважением»)", example: "Sincerely, Laura Bennett" }
      ],
      dialogue: {
        title: "A letter of complaint",
        context: "Официальное письмо: Роберт Окафор жалуется в интернет-магазин на заказ.",
        lines: [
          { speaker: "", text: "Dear Sir or Madam,", translation: "Уважаемые господа!" },
          { speaker: "", text: "I am writing to complain about an order I placed on your website on May 3.", translation: "Пишу, чтобы пожаловаться на заказ, который я сделал на вашем сайте третьего мая." },
          { speaker: "", text: "Firstly, the desk arrived two weeks later than promised.", translation: "Во-первых, стол доставили на две недели позже обещанного." },
          { speaker: "", text: "Furthermore, two of the legs were damaged, and one screw was missing.", translation: "Кроме того, две ножки были повреждены, а одного винта не хватало." },
          { speaker: "", text: "I contacted your customer service twice. However, I have not received a reply.", translation: "Я дважды обращался в службу поддержки. Однако ответа так и не получил." },
          { speaker: "", text: "I would be grateful if you could arrange a collection and issue a full refund.", translation: "Буду признателен, если вы организуете возврат товара и вернёте всю сумму." },
          { speaker: "", text: "Please find attached photos of the damage and a copy of my receipt.", translation: "Во вложении фотографии повреждений и копия чека." },
          { speaker: "", text: "I look forward to hearing from you. Sincerely, Robert Okafor", translation: "Жду вашего ответа. С уважением, Роберт Окафор" }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "I look forward to ___ from you.",
          options: ["hear", "hearing", "be hearing", "heard"],
          answer: 1,
          explanation: "To в look forward to — предлог, поэтому дальше -ing."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Какой вариант подходит для официального письма?",
          options: [
            "Can you just send me my money back?",
            "Send my money back, please!",
            "I would be grateful if you could issue a refund."
          ],
          answer: 2,
          explanation: "I would be grateful if you could… — вежливая официальная просьба."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "The parcel arrived two weeks late. ___, two of the plates were broken.",
          options: ["However", "Furthermore", "Therefore", "Despite"],
          answer: 1,
          explanation: "Вторая проблема добавляется к первой — furthermore («кроме того»)."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "I am writing ___ complain about the service I received.",
          answers: ["to"],
          hint: "чтобы",
          explanation: "I am writing to + глагол — цель письма."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "I am writing ___ your advertisement in Tuesday's newspaper.",
          answers: ["regarding", "concerning", "about"],
          hint: "относительно (одно слово)",
          explanation: "Regarding — официальное «по поводу, относительно»."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "We apologize for any ___ this may cause.",
          answers: ["inconvenience"],
          hint: "неудобство",
          explanation: "Устойчивая фраза: apologize for any inconvenience."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "Please find ___ a copy of my receipt.",
          answers: ["attached", "enclosed"],
          hint: "приложенную (к письму)",
          explanation: "Please find attached / enclosed — «во вложении»."
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Я был бы признателен, если бы вы ответили в ближайшее время».",
          answer: "I would be grateful if you could reply soon.",
          distractors: ["will", "want"]
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери предложение: «С нетерпением жду вашего ответа».",
          answer: "I look forward to hearing from you.",
          distractors: ["hear", "for"]
        },
        {
          id: "e10",
          type: "match",
          prompt: "Подбери официальную замену разговорному слову.",
          pairs: [
            ["get", "receive"],
            ["ask for", "request"],
            ["say sorry", "apologize"],
            ["but", "however"],
            ["buy", "purchase"]
          ]
        },
        {
          id: "e11",
          type: "listen",
          audio: "Hello, I'm calling about my order. The jacket I received is the wrong size, so I'd like to return it and get my money back, not an exchange.",
          prompt: "Чего хочет покупатель?",
          options: [
            "Обменять куртку на другой размер.",
            "Получить скидку на следующий заказ.",
            "Вернуть куртку и получить деньги назад."
          ],
          answer: 2
        },
        {
          id: "e12",
          type: "dictation",
          audio: "I am writing to request further information."
        },
        {
          id: "e13",
          type: "speak",
          phrase: "I would be grateful for a prompt reply.",
          translation: "Буду признателен за скорый ответ."
        },
        {
          id: "e14",
          type: "reading",
          title: "A letter of inquiry",
          passage: "Dear Ms. Lindqvist,\n\nI am writing to inquire about the evening pottery course advertised on your website. I am a complete beginner, and I am particularly interested in the ten-week program that starts in September. I have some experience with drawing and painting, but I have never worked with clay before.\n\nFirstly, I would like to know whether all materials are included in the course fee. The website mentions clay and tools, but it does not say anything about firing the finished pieces in the kiln. In addition, could you please tell me how many students there are in each group? I learn best in small classes.\n\nI would also be grateful if you could inform me about payment options. I work part-time and would therefore prefer to pay in two or three installments rather than all at once. If this is not possible, I would still like to reserve a place.\n\nFinally, I have a minor back problem, so I would like to ask whether the studio has chairs with back support.\n\nThank you for your time. I look forward to hearing from you.\n\nSincerely,\nTheo Marchetti",
          questions: [
            { prompt: "What is the main purpose of the letter?", options: ["To complain about a course.", "To ask for information about a course.", "To cancel a reservation."], answer: 1 },
            { prompt: "Why does Theo want to pay in installments?", options: ["He works part-time.", "The course is very expensive.", "He might not finish the course."], answer: 0 },
            { prompt: "What will Theo do if installments are not possible?", options: ["Choose a different studio.", "Wait until next year.", "Still reserve a place."], answer: 2 }
          ]
        }
      ],
      summary: [
        "Начни с цели: I am writing to inquire about / complain about / apply for…",
        "Формальные связки: in addition, furthermore, however, therefore, firstly.",
        "Вежливая просьба: I would be grateful if you could… Завершение: I look forward to hearing from you.",
        "Никаких сокращений и восклицательных знаков; в американском письме подпись Sincerely,"
      ]
    },
    {
      id: "b2-u12-l3",
      title: "Opinion essay: эссе-мнение",
      topic: "Эссе-мнение и словообразование",
      grammarRef: "word-formation",
      theory: "Эссе-мнение — это текст, где ты отвечаешь на спорный вопрос и доказываешь свою позицию. На экзаменах уровня B2 его пишут почти всегда.\n\n**Структура из четырёх-пяти абзацев:**\n\n- **Введение:** перескажи вопрос своими словами и чётко назови позицию: In my view, … / I firmly believe that …\n- **Аргументы:** один абзац — одна мысль. Начинай с Firstly, … / Furthermore, … и подкрепляй примером.\n- **Контраргумент:** Some people argue that … However, … Покажи, что видишь другую сторону, и объясни, почему ты с ней не согласен.\n- **Вывод:** To sum up, … / In conclusion, … Повтори позицию другими словами, без новых аргументов.\n\n**Словообразование делает текст взрослее.** Сравни: Because people depend on phones so much, they can't concentrate. → Our growing dependence on phones harms our concentration. Существительные (dependence, concentration, distraction, unemployment) звучат строже, чем целые предложения с глаголами. Полезные пары: depend → dependence, distract → distraction, employ → (un)employment, harm → harmful / harmless, deny → undeniable, justify → justification, effective → effectiveness.\n\n**Типичные ошибки русскоговорящих:**\n\n- ✗ In my opinion, I think… — двойное «по-моему». Выбери одно.\n- ✗ dependance → dependence (через e).\n- Не пиши It's, don't, can't — в эссе только полные формы.\n- Не начинай предложение с And или But — замени на In addition или However.",
      examples: [
        ["In my view, homework should be optional for young children.", "По-моему, домашние задания для младших школьников должны быть необязательными."],
        ["I firmly believe that the advantages outweigh the disadvantages.", "Я твёрдо убеждён, что преимущества перевешивают недостатки."],
        ["Some people argue that the ban is unfair.", "Некоторые утверждают, что запрет несправедлив."],
        ["It is undeniable that technology has changed the way we learn.", "Нельзя отрицать, что технологии изменили то, как мы учимся."],
        ["Our dependence on cars is harmful to the environment.", "Наша зависимость от машин вредит окружающей среде."],
        ["To sum up, a total ban would be difficult to justify.", "Подводя итог, полный запрет было бы трудно обосновать."]
      ],
      vocab: [
        { word: "in my view", ipa: "/ɪn ˌmaɪ ˈvjuː/", translation: "по моему мнению", example: "In my view, the law should be changed." },
        { word: "firmly", ipa: "/ˈfɜːrmli/", translation: "твёрдо", example: "I firmly believe that education should be free." },
        { word: "outweigh", ipa: "/ˌaʊtˈweɪ/", translation: "перевешивать", example: "The benefits clearly outweigh the risks." },
        { word: "widespread", ipa: "/ˈwaɪdspred/", translation: "широко распространённый", example: "Remote work has become widespread." },
        { word: "controversial", ipa: "/ˌkɑːntrəˈvɜːrʃəl/", translation: "спорный, неоднозначный", example: "The new tax is highly controversial." },
        { word: "to sum up", ipa: "/tə ˌsʌm ˈʌp/", translation: "подводя итог", example: "To sum up, both options have their drawbacks." },
        { word: "undeniable", ipa: "/ˌʌndɪˈnaɪəbəl/", translation: "неоспоримый", example: "Her talent is undeniable." },
        { word: "justify", ipa: "/ˈdʒʌstɪfaɪ/", translation: "оправдывать, обосновывать", example: "How can they justify such high prices?" },
        { word: "unemployment", ipa: "/ˌʌnɪmˈplɔɪmənt/", translation: "безработица", example: "Unemployment fell for the third year in a row." },
        { word: "dependence", ipa: "/dɪˈpendəns/", translation: "зависимость", example: "We need to reduce our dependence on oil." },
        { word: "harmful", ipa: "/ˈhɑːrmfəl/", translation: "вредный", example: "Some cleaning products are harmful to pets." },
        { word: "counterargument", ipa: "/ˈkaʊntərˌɑːrɡjəmənt/", translation: "контраргумент", example: "A good essay always deals with the main counterargument." }
      ],
      dialogue: {
        title: "Planning an essay",
        context: "Надя и Кваме готовятся к экзамену и вместе планируют эссе на тему «Нужно ли запретить телефоны в школах?».",
        lines: [
          { speaker: "Nadia", text: "So, the question is: should phones be banned in schools? What's your position?", translation: "Итак, вопрос: нужно ли запретить телефоны в школах? Какая у тебя позиция?" },
          { speaker: "Kwame", text: "I'd say yes. Phones are a constant distraction in class.", translation: "Я бы сказал «да». Телефоны постоянно отвлекают на уроках." },
          { speaker: "Nadia", text: "Good. That's your first argument. What's the second?", translation: "Хорошо. Это первый аргумент. А второй?" },
          { speaker: "Kwame", text: "Our dependence on screens is harmful to sleep and mood. There's a lot of research on that.", translation: "Наша зависимость от экранов вредна для сна и настроения. Об этом много исследований." },
          { speaker: "Nadia", text: "Nice. Now you need a counterargument.", translation: "Отлично. Теперь нужен контраргумент." },
          { speaker: "Kwame", text: "Some people argue that parents need to contact their kids in an emergency.", translation: "Некоторые утверждают, что родителям нужно связываться с детьми в экстренных случаях." },
          { speaker: "Nadia", text: "And your answer to that?", translation: "И что ты на это ответишь?" },
          { speaker: "Kwame", text: "Students could leave phones at reception. That way the ban is easy to justify.", translation: "Ученики могли бы оставлять телефоны на вахте. Тогда запрет легко обосновать." },
          { speaker: "Nadia", text: "Perfect. Just remember: no contractions and no 'In my opinion, I think'.", translation: "Идеально. Только помни: никаких сокращений и никаких «In my opinion, I think»." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "match",
          prompt: "Соедини слово с переводом.",
          pairs: [
            ["outweigh", "перевешивать"],
            ["widespread", "широко распространённый"],
            ["controversial", "спорный"],
            ["justify", "обосновывать"],
            ["counterargument", "контраргумент"]
          ]
        },
        {
          id: "e2",
          type: "choice",
          prompt: "In my view, the benefits clearly ___ the drawbacks.",
          options: ["outweigh", "overweigh", "weigh out", "outweight"],
          answer: 0,
          explanation: "Outweigh — «перевешивать». Остальные варианты — несуществующие или с другим значением."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Какое предложение подходит для эссе?",
          options: [
            "In my opinion, I think phones are harmful.",
            "In my view, phones can be harmful in the classroom.",
            "Phones are super bad, I'm sure!"
          ],
          answer: 1,
          explanation: "Первый вариант — двойное «по-моему», третий — разговорный. Второй — нейтральный и чёткий."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Our ___ on smartphones is growing every year.",
          answers: ["dependence"],
          hint: "depend → существительное",
          explanation: "Depend → dependence (через e)."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Too much screen time can be ___ to children's sleep.",
          answers: ["harmful"],
          hint: "harm → прилагательное",
          explanation: "Суффикс -ful: harm → harmful (вредный)."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "It is ___ that technology has changed education.",
          answers: ["undeniable"],
          hint: "deny → «неоспоримый»",
          explanation: "un- + deny + -able: undeniable (y меняется на i)."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "Youth ___ is a serious problem in many regions.",
          answers: ["unemployment"],
          hint: "employ → «безработица»",
          explanation: "un- + employ + -ment: unemployment."
        },
        {
          id: "e8",
          type: "gap",
          prompt: "For many teenagers, phones are a constant source of ___ in class.",
          answers: ["distraction"],
          hint: "distract → существительное",
          explanation: "Суффикс -ion: distract → distraction."
        },
        {
          id: "e9",
          type: "gap",
          prompt: "The decision was highly ___: half the parents supported it, and half were furious.",
          answers: ["controversial"],
          hint: "controversy → прилагательное",
          explanation: "Controversy → controversial (спорный)."
        },
        {
          id: "e10",
          type: "order",
          prompt: "Собери предложение: «Подводя итог, преимущества перевешивают недостатки».",
          answer: "To sum up, the advantages outweigh the disadvantages.",
          distractors: ["overweigh", "more"]
        },
        {
          id: "e11",
          type: "listen",
          audio: "Some people argue that phones help students find information quickly. However, I firmly believe that the distraction they cause is far more serious.",
          prompt: "Какова позиция говорящего?",
          options: [
            "Телефоны больше мешают, чем помогают.",
            "Телефоны помогают учиться быстрее.",
            "У него нет определённого мнения."
          ],
          answer: 0
        },
        {
          id: "e12",
          type: "dictation",
          audio: "The benefits clearly outweigh the drawbacks."
        },
        {
          id: "e13",
          type: "speak",
          phrase: "In my view, this argument is not convincing.",
          translation: "По-моему, этот аргумент неубедителен."
        },
        {
          id: "e14",
          type: "reading",
          title: "Should phones be banned in schools?",
          passage: "Smartphones have become so widespread that most teenagers now carry one everywhere, including the classroom. Some schools have responded by banning them completely. In my view, a ban during lessons is fully justified.\n\nFirstly, phones are a powerful source of distraction. Even when a phone is silent, a student may check it dozens of times in a single lesson. As a result, concentration suffers, and lessons become far less effective. Teachers also waste valuable time asking students to put their devices away.\n\nFurthermore, our growing dependence on screens is harmful to young people's well-being. Many teenagers stay online late into the night, and the lack of sleep affects both their mood and their grades. A few phone-free hours every day can help them build healthier habits.\n\nSome people argue that a ban is unfair because parents need to reach their children in an emergency. This concern is understandable. However, schools can easily solve it by keeping phones at reception, where they are available if a real problem occurs.\n\nTo sum up, although phones are useful tools, the advantages of a classroom ban clearly outweigh the disadvantages. Students deserve a place where they can focus without constant interruptions.",
          questions: [
            { prompt: "What is the writer's opinion?", options: ["Phones should be allowed everywhere.", "Phones should be banned during lessons.", "Schools should give every student a phone."], answer: 1 },
            { prompt: "Which argument against the ban does the writer mention?", options: ["Parents need to contact children in an emergency.", "Phones are useful for homework.", "Bans are too expensive to organize."], answer: 0 },
            { prompt: "How does the writer answer that argument?", options: ["By saying parents worry too much.", "By saying emergencies never happen at school.", "By suggesting phones are kept at reception."], answer: 2 }
          ]
        }
      ],
      summary: [
        "Структура: введение с позицией → аргументы → контраргумент и ответ на него → вывод.",
        "Полезные фразы: In my view, I firmly believe, Some people argue that… However, To sum up.",
        "Существительные (dependence, distraction, unemployment) делают текст строже и короче.",
        "В эссе — без сокращений, без And / But в начале предложения и без In my opinion, I think."
      ]
    }
  ]
};

export default unit;
