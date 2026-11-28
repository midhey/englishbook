import type { Unit } from '../../schema';

const unit: Unit = {
  id: "a1-u8",
  title: "Food and drink. Еда и напитки",
  description: "Говорим о продуктах с a, some и any, вежливо просим с I'd like и заказываем еду в кафе.",
  lessons: [
    {
      id: "a1-u8-l1",
      title: "Продукты: a, some, any",
      topic: "Исчисляемые и неисчисляемые: a, some, any",
      grammarRef: "countable-uncountable",
      theory: "В английском все существительные делятся на две группы.\n\n**Исчисляемые** — то, что можно посчитать поштучно: an apple, two apples; an egg, six eggs; a tomato, three tomatoes. С ними работают **a / an** и множественное число.\n\n**Неисчисляемые** — вещества и массы: water, milk, bread, rice, butter, sugar, meat. У них **нет** a / an и **нет** окончания -s: milk (не a milk и не milks).\n\n**Ловушка для русскоговорящих — bread.** «Купи хлеб» или «два хлеба» по-русски звучит нормально, но в английском bread неисчисляемое. Нельзя сказать a bread или two breads. Нужно уточнить: a loaf of bread (буханка), a piece of bread (кусок).\n\n**some и any** — «немного, какое-то количество». На русский часто вообще не переводятся.\n\n- **some** — в утвердительных предложениях: There's **some** milk in the fridge. I need **some** eggs.\n- **any** — в вопросах и отрицаниях: Is there **any** milk? We don't have **any** eggs.\n\nsome и any подходят и к неисчисляемым (some milk), и к исчисляемым во множественном числе (some eggs). А с одним исчисляемым предметом — a / an: I need **an** onion.\n\n**Типичная ошибка:** We don't have some bread. В отрицании нужно any: We don't have **any** bread.",
      examples: [
        ["I need an onion and some tomatoes.", "Мне нужны луковица и немного помидоров."],
        ["There's some milk in the fridge.", "В холодильнике есть молоко."],
        ["We don't have any bread.", "У нас нет хлеба."],
        ["Are there any eggs?", "Яйца есть?"],
        ["Is there any sugar?", "Сахар есть?"],
        ["I eat an apple every day.", "Я каждый день съедаю яблоко."]
      ],
      vocab: [
        { word: "apple", ipa: "/ˈæpəl/", translation: "яблоко", example: "This apple is very sweet." },
        { word: "egg", ipa: "/eɡ/", translation: "яйцо", example: "I have two eggs for breakfast." },
        { word: "tomato", ipa: "/təˈmeɪtoʊ/", translation: "помидор", example: "Put a tomato in the salad." },
        { word: "banana", ipa: "/bəˈnænə/", translation: "банан", example: "Monkeys love bananas." },
        { word: "onion", ipa: "/ˈʌnjən/", translation: "лук, луковица", example: "Cut an onion, please." },
        { word: "bread", ipa: "/bred/", translation: "хлеб", example: "We need some bread." },
        { word: "milk", ipa: "/mɪlk/", translation: "молоко", example: "Do you take milk in your coffee?" },
        { word: "cheese", ipa: "/tʃiːz/", translation: "сыр", example: "I love bread with cheese." },
        { word: "rice", ipa: "/raɪs/", translation: "рис", example: "We often have rice with fish." },
        { word: "butter", ipa: "/ˈbʌtər/", translation: "сливочное масло", example: "There isn't any butter left." },
        { word: "sugar", ipa: "/ˈʃʊɡər/", translation: "сахар", example: "No sugar for me, thanks." },
        { word: "meat", ipa: "/miːt/", translation: "мясо", example: "My sister doesn't eat meat." },
        { word: "water", ipa: "/ˈwɑːtər/", translation: "вода", example: "Drink some water." }
      ],
      dialogue: {
        title: "Pancakes for breakfast",
        context: "Вечер. Пола и Ник проверяют, что есть дома, и составляют список покупок.",
        lines: [
          { speaker: "Paula", text: "Pancakes for breakfast tomorrow?", translation: "Блинчики завтра на завтрак?" },
          { speaker: "Nick", text: "Good idea! What do we need?", translation: "Отличная мысль! Что нам нужно?" },
          { speaker: "Paula", text: "Eggs, milk, flour and some butter. Are there any eggs?", translation: "Яйца, молоко, мука и немного масла. Яйца есть?" },
          { speaker: "Nick", text: "Yes, there are some eggs in the fridge. Six, I think.", translation: "Да, в холодильнике есть яйца. Штук шесть, по-моему." },
          { speaker: "Paula", text: "Good. Is there any milk?", translation: "Хорошо. А молоко есть?" },
          { speaker: "Nick", text: "No, there isn't any milk. And we don't have any butter.", translation: "Нет, молока нет. И масла тоже нет." },
          { speaker: "Paula", text: "OK, so we need milk and butter. And some bananas for the pancakes.", translation: "Ладно, значит, нужны молоко и масло. И бананы к блинчикам." },
          { speaker: "Nick", text: "And sugar?", translation: "А сахар?" },
          { speaker: "Paula", text: "There's some sugar on the shelf. That's fine.", translation: "Сахар на полке есть. Его хватит." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "There isn't ___ milk in the fridge.",
          options: ["some", "any", "a"],
          answer: 1,
          explanation: "В отрицании — any. A с молоком не используется: оно неисчисляемое."
        },
        {
          id: "e2",
          type: "match",
          prompt: "Соедини слово и перевод.",
          pairs: [
            ["egg", "яйцо"],
            ["onion", "лук"],
            ["butter", "сливочное масло"],
            ["rice", "рис"],
            ["sugar", "сахар"],
            ["meat", "мясо"]
          ]
        },
        {
          id: "e3",
          type: "gap",
          prompt: "I eat ___ apple every morning.",
          answers: ["an"],
          hint: "a / an",
          explanation: "Apple начинается с гласного звука, поэтому an."
        },
        {
          id: "e4",
          type: "choice",
          prompt: "Какое слово неисчисляемое?",
          options: ["egg", "tomato", "bread"],
          answer: 2,
          explanation: "Bread в английском не считают поштучно: нельзя сказать a bread или two breads."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "There's ___ cheese on the table.",
          answers: ["some"],
          hint: "some / any",
          explanation: "Утвердительное предложение — some."
        },
        {
          id: "e6",
          type: "choice",
          prompt: "Are there ___ bananas?",
          options: ["any", "a", "an"],
          answer: 0,
          explanation: "Вопрос с множественным числом — any. A / an — только с одним предметом."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: У нас нет риса.",
          answer: "We don't have any rice.",
          distractors: ["some"]
        },
        {
          id: "e8",
          type: "choice",
          prompt: "Выбери правильное предложение.",
          options: ["Can I have a bread?", "There is some bread.", "I need two breads."],
          answer: 1,
          explanation: "Bread неисчисляемое: some bread, а не a bread или breads."
        },
        {
          id: "e9",
          type: "listen",
          audio: "Let's see. We have some eggs and some cheese, but there isn't any milk and there aren't any tomatoes.",
          prompt: "Чего нет дома?",
          options: ["Яиц и сыра", "Молока и помидоров", "Сыра и молока"],
          answer: 1
        },
        {
          id: "e10",
          type: "dictation",
          audio: "There isn't any sugar in my tea."
        },
        {
          id: "e11",
          type: "reading",
          title: "Kevin's fridge",
          passage: "Kevin is a student, and he lives alone. On Sunday his mom visits him and opens the fridge. She is not happy. There is some cheese, and there are two eggs. There is some orange juice, too. But there isn't any meat, there aren't any vegetables, and there isn't any milk. In the kitchen there is a big bag of rice and some sugar, but there isn't any bread. Kevin thinks rice and eggs are a good dinner. His mom doesn't agree. They go to the supermarket together.",
          questions: [
            {
              prompt: "How many eggs are there in the fridge?",
              options: ["Two", "Six", "There aren't any eggs."],
              answer: 0
            },
            {
              prompt: "What isn't there in the fridge?",
              options: ["Cheese", "Juice", "Milk"],
              answer: 2
            },
            {
              prompt: "What is there in the kitchen?",
              options: ["Bread and butter", "Rice and sugar", "Meat and vegetables"],
              answer: 1
            }
          ]
        },
        {
          id: "e12",
          type: "order",
          prompt: "Собери вопрос: В холодильнике есть молоко?",
          answer: "Is there any milk in the fridge?",
          distractors: ["are"]
        },
        {
          id: "e13",
          type: "speak",
          phrase: "There are some eggs and some butter.",
          translation: "Есть яйца и немного масла."
        },
        {
          id: "e14",
          type: "speak",
          phrase: "We don't have any bread.",
          translation: "У нас нет хлеба."
        }
      ],
      summary: [
        "Исчисляемые (an apple, two eggs) — с a / an и -s; неисчисляемые (milk, rice, bread) — без них.",
        "bread неисчисляемое: some bread, a piece of bread, но не a bread.",
        "some — в утверждениях, any — в вопросах и отрицаниях.",
        "We don't have any milk. Are there any eggs?"
      ]
    },
    {
      id: "a1-u8-l2",
      title: "Вежливая просьба: I'd like…",
      topic: "I'd like / Would you like…?",
      grammarRef: "would-like",
      theory: "**I'd like** — это сокращение от **I would like**, «я бы хотел(а)». Так вежливо просят что-то в кафе, в магазине, в гостях.\n\n**Как строить:**\n\n- I'd like + существительное: I'd like **a cup of tea**, please.\n- I'd like + **to** + глагол: I'd like **to order**, please.\n\nФорма одна для всех лиц: she'd like, they'd like (без -s).\n\n**Предложить что-то — Would you like…?**\n\n- **Would you like** some coffee? — Хочешь кофе?\n- Ответы: **Yes, please.** / **No, thank you.**\n\nОбрати внимание: в предложениях-угощениях говорят **some**, хотя это вопрос: Would you like **some** cake? Ведь мы ждём ответа «да».\n\n**I like или I'd like?** Это главная ловушка.\n\n- **I like** coffee. — Я люблю кофе (вообще, всегда).\n- **I'd like** a coffee. — Я бы хотел кофе (сейчас).\n\nЕсли в кафе сказать I like coffee, официант поймёт, что ты делишься вкусами, а не заказываешь.\n\n**Почему не I want?** Прямое I want a coffee в просьбе звучит резковато, как «Хочу кофе!». I'd like — нейтрально и вежливо.\n\n**Ёмкости:** a **cup** of tea (чашка), a **glass** of water (стакан), a **bottle** of juice (бутылка), a **piece** of cake (кусок).",
      examples: [
        ["I'd like a cup of coffee, please.", "Чашку кофе, пожалуйста."],
        ["Would you like some tea? — Yes, please.", "Хочешь чаю? — Да, пожалуйста."],
        ["Would you like a cookie? — No, thank you.", "Печенье будешь? — Нет, спасибо."],
        ["I'd like to order a sandwich.", "Я бы хотел заказать сэндвич."],
        ["She'd like a glass of water.", "Она бы хотела стакан воды."],
        ["I like coffee, but now I'd like some juice.", "Вообще я люблю кофе, но сейчас хочу сока."]
      ],
      vocab: [
        { word: "coffee", ipa: "/ˈkɑːfi/", translation: "кофе", example: "I drink coffee every morning." },
        { word: "tea", ipa: "/tiː/", translation: "чай", example: "Would you like some tea?" },
        { word: "juice", ipa: "/dʒuːs/", translation: "сок", example: "Orange juice, please." },
        { word: "sandwich", ipa: "/ˈsænwɪtʃ/", translation: "сэндвич, бутерброд", example: "I have a sandwich for lunch." },
        { word: "cookie", ipa: "/ˈkʊki/", translation: "печенье", example: "These cookies are homemade." },
        { word: "cup", ipa: "/kʌp/", translation: "чашка", example: "A cup of tea, please." },
        { word: "glass", ipa: "/ɡlæs/", translation: "стакан", example: "Can I have a glass of water?" },
        { word: "bottle", ipa: "/ˈbɑːtəl/", translation: "бутылка", example: "There's a bottle of milk in the fridge." },
        { word: "piece", ipa: "/piːs/", translation: "кусок, кусочек", example: "Would you like a piece of pie?" },
        { word: "hungry", ipa: "/ˈhʌŋɡri/", translation: "голодный", example: "I'm hungry. Let's eat!" },
        { word: "thirsty", ipa: "/ˈθɜːrsti/", translation: "испытывающий жажду", example: "I'm thirsty. Is there any water?" },
        { word: "of course", ipa: "/əv ˈkɔːrs/", translation: "конечно", example: "Of course you can sit here." }
      ],
      dialogue: {
        title: "A guest",
        context: "Хиро пришёл в гости к подруге Лоре.",
        lines: [
          { speaker: "Laura", text: "Come in, Hiro! Would you like something to drink?", translation: "Заходи, Хиро! Хочешь что-нибудь выпить?" },
          { speaker: "Hiro", text: "Yes, please. I'm really thirsty.", translation: "Да, пожалуйста. Очень хочется пить." },
          { speaker: "Laura", text: "Would you like some juice or a glass of water?", translation: "Сока или стакан воды?" },
          { speaker: "Hiro", text: "I'd like some orange juice, please.", translation: "Апельсинового сока, пожалуйста." },
          { speaker: "Laura", text: "Here you are. Are you hungry? Would you like a sandwich?", translation: "Держи. Ты голодный? Хочешь сэндвич?" },
          { speaker: "Hiro", text: "No, thank you. But I'd like a cookie!", translation: "Нет, спасибо. А вот печенье съел бы!" },
          { speaker: "Laura", text: "Of course. And would you like a cup of tea later?", translation: "Конечно. А чашку чая попозже?" },
          { speaker: "Hiro", text: "That would be great.", translation: "Было бы здорово." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "В кафе: «Я бы хотел чашку чая».",
          options: ["I like a cup of tea.", "I'd like a cup of tea.", "I'm like a cup of tea."],
          answer: 1,
          explanation: "Вежливая просьба — I'd like. I like — «я люблю вообще»."
        },
        {
          id: "e2",
          type: "match",
          prompt: "Соедини слово и перевод.",
          pairs: [
            ["cup", "чашка"],
            ["glass", "стакан"],
            ["bottle", "бутылка"],
            ["piece", "кусок"],
            ["hungry", "голодный"],
            ["thirsty", "хочет пить"]
          ]
        },
        {
          id: "e3",
          type: "gap",
          prompt: "___ you like some cake?",
          answers: ["Would"],
          hint: "вежливое предложение",
          explanation: "Предложение-угощение: Would you like…?"
        },
        {
          id: "e4",
          type: "gap",
          prompt: "I'd like a ___ of water, please.",
          answers: ["glass"],
          hint: "стакан"
        },
        {
          id: "e5",
          type: "choice",
          prompt: "Would you like a cookie? — ___",
          options: ["Yes, please.", "Yes, I like.", "Yes, I do like."],
          answer: 0,
          explanation: "На угощение отвечаем Yes, please или No, thank you."
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери предложение: Я бы хотел заказать сэндвич.",
          answer: "I'd like to order a sandwich.",
          distractors: ["want"]
        },
        {
          id: "e7",
          type: "choice",
          prompt: "Чем отличаются I like tea и I'd like tea?",
          options: ["Ничем", "I like — люблю вообще, I'd like — хочу сейчас", "I like — вежливее"],
          answer: 1
        },
        {
          id: "e8",
          type: "listen",
          audio: "Hi! I'd like a piece of chocolate cake and a cup of coffee, please. No sugar, thank you.",
          prompt: "Что заказал посетитель?",
          options: ["Торт и кофе", "Торт и чай", "Кофе с сахаром"],
          answer: 0
        },
        {
          id: "e9",
          type: "dictation",
          audio: "Would you like a glass of juice?"
        },
        {
          id: "e10",
          type: "gap",
          prompt: "My son is ___. He'd like a sandwich.",
          answers: ["hungry"],
          hint: "голодный"
        },
        {
          id: "e11",
          type: "reading",
          title: "Coffee break",
          passage: "Every day at eleven there is a coffee break at Lily's office. Today it is Lily's turn to get the drinks, so she asks everyone what they would like. Mark would like a cup of black coffee. Olga doesn't drink coffee, so she'd like some green tea. Sam is very hungry, and he'd like a sandwich and a cookie. Jenny is thirsty. She'd like a bottle of cold water. Lily would like a piece of apple cake. Everybody is happy!",
          questions: [
            {
              prompt: "What would Olga like?",
              options: ["Black coffee", "Green tea", "Water"],
              answer: 1
            },
            {
              prompt: "Who is hungry?",
              options: ["Sam", "Jenny", "Mark"],
              answer: 0
            },
            {
              prompt: "What would Lily like?",
              options: ["A cookie", "A sandwich", "A piece of apple cake"],
              answer: 2
            }
          ]
        },
        {
          id: "e12",
          type: "order",
          prompt: "Собери вопрос: Хочешь чаю?",
          answer: "Would you like some tea?",
          distractors: ["Do"]
        },
        {
          id: "e13",
          type: "speak",
          phrase: "I'd like a cup of coffee, please.",
          translation: "Чашку кофе, пожалуйста."
        },
        {
          id: "e14",
          type: "speak",
          phrase: "Would you like a piece of cake?",
          translation: "Хочешь кусочек торта?"
        }
      ],
      summary: [
        "I'd like = I would like — вежливое «я бы хотел»: I'd like a cup of tea, please.",
        "I'd like to + глагол: I'd like to order.",
        "Предложить: Would you like some…? — Yes, please. / No, thank you.",
        "I like — люблю вообще, I'd like — хочу сейчас."
      ]
    },
    {
      id: "a1-u8-l3",
      title: "В кафе: меню и заказ",
      topic: "В кафе: заказ еды",
      grammarRef: "would-like",
      theory: "В кафе пригодится всё, что ты уже знаешь: I'd like, some / any и Can I…?\n\n**Как обычно идёт разговор:**\n\n- Попросить меню: **Can I see the menu, please?**\n- Официант (waiter или server) спросит: **Are you ready to order?** — Готовы заказать?\n- Заказать: **I'd like** the chicken soup, please. Или: **Can I have** a green salad, please?\n- Уточнить: **Is there any** meat in this salad?\n- Попросить счёт: **Can I have the check, please?**\n\n**Части обеда:** soup (суп), salad (салат), **main course** (основное блюдо), **dessert** (десерт). Например: For my main course, I'd like the fish.\n\n**Американские слова.** Счёт в ресторане в США — **check** (в Британии — bill). **Tip** — чаевые: в США их обычно оставляют, примерно 15–20% от суммы.\n\n**Типичная ошибка русскоговорящих** — заказывать дословно, как по-русски: Give me a salad. По-английски это звучит грубо, как приказ. Вежливо: **I'd like** a salad, please или **Can I have** a salad, please?\n\n**dessert или desert?** Десерт — d**e**ss**e**rt, с двумя s и ударением на второй слог: /dɪˈzɜːrt/. А desert с одной s — пустыня.\n\nИ не забывай **please** и **thank you**: в англоязычных странах их говорят очень часто, даже в самых простых ситуациях.",
      examples: [
        ["Can I see the menu, please?", "Можно меню, пожалуйста?"],
        ["Are you ready to order?", "Вы готовы сделать заказ?"],
        ["I'd like the chicken soup, please.", "Мне куриный суп, пожалуйста."],
        ["For dessert, I'd like ice cream.", "На десерт — мороженое."],
        ["Is there any meat in this salad?", "В этом салате есть мясо?"],
        ["Can we have the check, please?", "Можно нам счёт, пожалуйста?"]
      ],
      vocab: [
        { word: "menu", ipa: "/ˈmenjuː/", translation: "меню", example: "The menu is on the wall." },
        { word: "waiter", ipa: "/ˈweɪtər/", translation: "официант", example: "The waiter brings our drinks." },
        { word: "order", ipa: "/ˈɔːrdər/", translation: "заказывать; заказ", example: "Are you ready to order?" },
        { word: "soup", ipa: "/suːp/", translation: "суп", example: "The soup is hot." },
        { word: "salad", ipa: "/ˈsæləd/", translation: "салат", example: "I'd like a green salad." },
        { word: "chicken", ipa: "/ˈtʃɪkɪn/", translation: "курица", example: "The chicken comes with rice." },
        { word: "fish", ipa: "/fɪʃ/", translation: "рыба", example: "The fish is fresh today." },
        { word: "main course", ipa: "/ˌmeɪn ˈkɔːrs/", translation: "основное блюдо", example: "What would you like for your main course?" },
        { word: "dessert", ipa: "/dɪˈzɜːrt/", translation: "десерт", example: "Let's have dessert!" },
        { word: "check", ipa: "/tʃek/", translation: "счёт (в ресторане)", example: "Can I have the check, please?" },
        { word: "tip", ipa: "/tɪp/", translation: "чаевые", example: "We leave a tip for the waiter." },
        { word: "vegetarian", ipa: "/ˌvedʒəˈteriən/", translation: "вегетарианец; вегетарианский", example: "Is there a vegetarian dish on the menu?" }
      ],
      dialogue: {
        title: "At the cafe",
        context: "Клара ужинает в кафе и делает заказ.",
        lines: [
          { speaker: "Waiter", text: "Good evening! Here's the menu. Would you like something to drink?", translation: "Добрый вечер! Вот меню. Что-нибудь будете пить?" },
          { speaker: "Clara", text: "Yes, a glass of apple juice, please.", translation: "Да, стакан яблочного сока, пожалуйста." },
          { speaker: "Waiter", text: "Are you ready to order?", translation: "Готовы сделать заказ?" },
          { speaker: "Clara", text: "I think so. I'm vegetarian. Is there any meat in the tomato soup?", translation: "Кажется, да. Я вегетарианка. В томатном супе есть мясо?" },
          { speaker: "Waiter", text: "No, there isn't. It's just tomatoes, onions and cream.", translation: "Нет. Только помидоры, лук и сливки." },
          { speaker: "Clara", text: "Great, I'd like the tomato soup, then. And a green salad.", translation: "Отлично, тогда томатный суп. И зелёный салат." },
          { speaker: "Waiter", text: "Would you like a dessert?", translation: "Десерт желаете?" },
          { speaker: "Clara", text: "Not now, thank you. Maybe later.", translation: "Пока нет, спасибо. Может, позже." },
          { speaker: "Clara", text: "Excuse me! Can I have the check, please?", translation: "Извините! Можно счёт, пожалуйста?" },
          { speaker: "Waiter", text: "Of course. Here you are.", translation: "Конечно. Пожалуйста." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Как в американском кафе попросить счёт?",
          options: ["Can I have the check, please?", "Can I have the menu, please?", "Can I have the tip, please?"],
          answer: 0,
          explanation: "Счёт в США — check. Menu — меню, tip — чаевые."
        },
        {
          id: "e2",
          type: "match",
          prompt: "Соедини слово и перевод.",
          pairs: [
            ["soup", "суп"],
            ["dessert", "десерт"],
            ["waiter", "официант"],
            ["chicken", "курица"],
            ["fish", "рыба"],
            ["tip", "чаевые"]
          ]
        },
        {
          id: "e3",
          type: "gap",
          prompt: "Are you ready to ___?",
          answers: ["order"],
          hint: "сделать заказ"
        },
        {
          id: "e4",
          type: "choice",
          prompt: "Как вежливо заказать салат?",
          options: ["Give me a salad.", "I'd like a salad, please.", "I like a salad, please."],
          answer: 1,
          explanation: "Give me звучит как приказ, а I like — «я люблю». Вежливо: I'd like…, please."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "I'm ___. I don't eat meat or fish.",
          answers: ["vegetarian", "a vegetarian"],
          hint: "вегетарианец"
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери вопрос: Можно посмотреть меню, пожалуйста?",
          answer: "Can I see the menu, please?",
          distractors: ["Do"]
        },
        {
          id: "e7",
          type: "listen",
          audio: "For my main course I'd like the fish, and for dessert, the chocolate ice cream, please.",
          prompt: "Что гость заказал на десерт?",
          options: ["Рыбу", "Шоколадное мороженое", "Салат"],
          answer: 1
        },
        {
          id: "e8",
          type: "dictation",
          audio: "Can we have the check, please?"
        },
        {
          id: "e9",
          type: "choice",
          prompt: "In the US, people usually leave a ___ for the waiter.",
          options: ["tip", "check", "menu"],
          answer: 0,
          explanation: "Tip — чаевые, их оставляют официанту."
        },
        {
          id: "e10",
          type: "reading",
          title: "Dinner at Rosie's",
          passage: "Rosie's is a small cafe near the river. The menu is short, but the food is great. Tonight Ahmed and his wife, Lena, are there for dinner. Lena is vegetarian, so she orders the mushroom soup and a big salad. Ahmed would like the chicken with rice. The waiter, Tom, is very friendly. For dessert they would like one piece of cheesecake and two spoons. At the end Ahmed asks for the check. Dinner is forty dollars, and he leaves a tip of eight dollars.",
          questions: [
            {
              prompt: "What does Lena order?",
              options: ["Chicken with rice", "Mushroom soup and a salad", "Fish"],
              answer: 1
            },
            {
              prompt: "What do they have for dessert?",
              options: ["Ice cream", "One piece of cheesecake", "Apple cake"],
              answer: 1
            },
            {
              prompt: "How much is the tip?",
              options: ["Eight dollars", "Forty dollars", "Ten dollars"],
              answer: 0
            }
          ]
        },
        {
          id: "e11",
          type: "gap",
          prompt: "For my ___ course, I'd like the chicken.",
          answers: ["main"],
          hint: "основное (блюдо)"
        },
        {
          id: "e12",
          type: "order",
          prompt: "Собери предложение: Мне куриный суп, пожалуйста.",
          answer: "I'd like the chicken soup, please.",
          distractors: ["want"]
        },
        {
          id: "e13",
          type: "speak",
          phrase: "Are you ready to order?",
          translation: "Вы готовы сделать заказ?"
        },
        {
          id: "e14",
          type: "speak",
          phrase: "I'd like the fish and a green salad, please.",
          translation: "Мне рыбу и зелёный салат, пожалуйста."
        }
      ],
      summary: [
        "Can I see the menu, please? — Are you ready to order? — I'd like…, please.",
        "Вместо Give me… говорим I'd like… или Can I have…?",
        "Счёт в США — check, чаевые — tip.",
        "dessert (десерт) — с двумя s, desert — пустыня."
      ]
    }
  ]
};
export default unit;
