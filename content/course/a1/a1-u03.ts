import type { Unit } from '../../schema';

const unit: Unit = {
  id: "a1-u3",
  title: "My family. Моя семья",
  description: "Рассказываем о семье и родственниках: my, your, his, her, притяжательный 's и have got.",
  lessons: [
    {
      id: "a1-u3-l1",
      title: "my, your, his, her",
      topic: "Притяжательные местоимения",
      grammarRef: "possessives",
      theory: "Чтобы сказать «чей», в английском есть пара к каждому местоимению:\n\n- I → **my** (мой)\n- you → **your** (твой, ваш)\n- he → **his** (его)\n- she → **her** (её)\n- it → **its** (его, её — о предмете или животном)\n- we → **our** (наш)\n- they → **their** (их)\n\nЭти слова не меняются: **my** brother, **my** sister, **my** parents — в отличие от русского «мой, моя, мои».\n\n**his или her** — смотрим на владельца, а не на предмет: Anna and **her** brother (брат Анны), Tom and **his** sister (сестра Тома).\n\n**Нет слова «свой».** По-русски: «Она любит свою маму», «Я взял свою сумку». По-английски «свой» всегда превращается в конкретное слово: **her** mom, **my** bag.\n\n**Артикль не нужен:** «the my mother» — ошибка. Правильно просто **my mother**.\n\n**Не путай на письме** слова, которые звучат одинаково:\n\n- **its** (его, её) — **it's** (= it is);\n- **their** (их) — **they're** (= they are);\n- **your** (твой) — **you're** (= you are).\n\nБыстрая проверка: если можно подставить «it is», «they are», «you are» — нужен апостроф.",
      examples: [
        ["This is my mom.", "Это моя мама."],
        ["What's your name?", "Как тебя зовут?"],
        ["Tom and his sister are twins.", "Том и его сестра — близнецы."],
        ["Anna is with her husband.", "Анна со своим мужем."],
        ["Our parents are teachers.", "Наши родители — учителя."],
        ["Their baby is six months old.", "Их малышу шесть месяцев."],
        ["The dog is happy. Its name is Bim.", "Собака довольна. Её зовут Бим."]
      ],
      vocab: [
        { word: "family", ipa: "/ˈfæməli/", translation: "семья", example: "This is my family." },
        { word: "mother", ipa: "/ˈmʌðər/", translation: "мать", example: "Her mother is a doctor." },
        { word: "father", ipa: "/ˈfɑːðər/", translation: "отец", example: "His father is from Kyiv." },
        { word: "mom", ipa: "/mɑːm/", translation: "мама", example: "My mom is at work." },
        { word: "dad", ipa: "/dæd/", translation: "папа", example: "Is your dad at home?" },
        { word: "parents", ipa: "/ˈperənts/", translation: "родители", example: "Our parents are in Spain." },
        { word: "brother", ipa: "/ˈbrʌðər/", translation: "брат", example: "Her brother is a student." },
        { word: "sister", ipa: "/ˈsɪstər/", translation: "сестра", example: "My sister is twenty." },
        { word: "son", ipa: "/sʌn/", translation: "сын", example: "Their son is a baby." },
        { word: "daughter", ipa: "/ˈdɔːtər/", translation: "дочь", example: "His daughter is very smart." },
        { word: "husband", ipa: "/ˈhʌzbənd/", translation: "муж", example: "Her husband is an engineer." },
        { word: "wife", ipa: "/waɪf/", translation: "жена", example: "His wife is from Italy." },
        { word: "baby", ipa: "/ˈbeɪbi/", translation: "малыш, младенец", example: "Their baby is so cute!" }
      ],
      dialogue: {
        title: "Family photos",
        context: "Юки показывает подруге Саре фото на телефоне.",
        lines: [
          { speaker: "Sara", text: "Is this your family?", translation: "Это твоя семья?" },
          { speaker: "Yuki", text: "Yes, it is. This is my mom, and this is my dad.", translation: "Да. Это моя мама, а это папа." },
          { speaker: "Sara", text: "Your mom is very young!", translation: "Твоя мама такая молодая!" },
          { speaker: "Yuki", text: "Ha, thanks! And this is my sister, Emi. That's her husband, Ken.", translation: "Ха, спасибо! А это моя сестра Эми. А это её муж, Кен." },
          { speaker: "Sara", text: "Is that their baby?", translation: "Это их малыш?" },
          { speaker: "Yuki", text: "Yes! His name is Haru. He's one.", translation: "Да! Его зовут Хару. Ему год." },
          { speaker: "Sara", text: "He's so cute! And is that your dog?", translation: "Какой милый! А это ваша собака?" },
          { speaker: "Yuki", text: "Yes, that's our dog. Its name is Mochi.", translation: "Да, это наша собака. Её зовут Моти." },
          { speaker: "Sara", text: "Mochi! What a great name!", translation: "Моти! Какое классное имя!" }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "This is Anna. ___ brother is a doctor.",
          options: ["His", "Her", "Its"],
          answer: 1,
          explanation: "Брат Анны — владелец женщина, значит her."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "This is Mark. ___ wife is from Spain.",
          options: ["His", "Her", "Their"],
          answer: 0,
          explanation: "Жена Марка — владелец мужчина, значит his."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "We're brothers. ___ parents are teachers.",
          answers: ["Our"],
          hint: "we → ?",
          explanation: "we → our: наши родители."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Ken and Emi are married. ___ son is one.",
          answers: ["Their"],
          hint: "they → ?",
          explanation: "they → their: их сын. Не путай с they're (= they are)."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Hi! What's ___ name? (твоё)",
          answers: ["your"],
          hint: "you → ?",
          explanation: "you → your: твоё имя."
        },
        {
          id: "e6",
          type: "match",
          prompt: "Соедини местоимение и слово «чей».",
          pairs: [
            ["I", "my"],
            ["you", "your"],
            ["he", "his"],
            ["she", "her"],
            ["we", "our"],
            ["they", "their"]
          ]
        },
        {
          id: "e7",
          type: "choice",
          prompt: "Look at that bird! ___ wings are blue.",
          options: ["It's", "Its", "Their"],
          answer: 1,
          explanation: "Крылья птицы — its. It's значит it is."
        },
        {
          id: "e8",
          type: "choice",
          prompt: "Как сказать «Это моя мама»?",
          options: ["This is the my mom.", "This is my mom.", "This is mine mom."],
          answer: 1,
          explanation: "С my артикль не нужен."
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери предложение: «Их дочь — врач».",
          answer: "Their daughter is a doctor.",
          distractors: ["They're"]
        },
        {
          id: "e10",
          type: "listen",
          audio: "Hi, I'm Lucas. This is my wife, Clara, and these are our children, Ben and Ruby.",
          prompt: "Как зовут жену Лукаса?",
          options: ["Ruby", "Clara", "Ben"],
          answer: 1
        },
        {
          id: "e11",
          type: "dictation",
          audio: "Our parents are at home today."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "This is my mom, and this is my dad.",
          translation: "Это моя мама, а это мой папа."
        },
        {
          id: "e13",
          type: "reading",
          title: "Dana's family",
          passage: "Hello! My name is Dana. I'm thirty, and I'm a nurse. This is my family. My husband is Omar. His family is from Egypt, but he's from Chicago. We aren't rich, but we're very happy. Our son is Adam. He's six, and his favorite color is green. Our daughter is Lina. She's a baby, and her eyes are big and brown. My parents are in Florida. Their house is near the sea.",
          questions: [
            { prompt: "Where is Omar from?", options: ["Egypt", "Chicago", "Florida"], answer: 1 },
            { prompt: "Who is Lina?", options: ["A baby", "A nurse", "Dana's mom"], answer: 0 },
            { prompt: "What is Adam's favorite color?", options: ["Brown", "Blue", "Green"], answer: 2 }
          ]
        }
      ],
      summary: [
        "my, your, his, her, its, our, their — не меняются по родам и числам.",
        "his / her выбираем по владельцу: Anna and her brother.",
        "Русское «свой» = конкретное слово: She loves her mom.",
        "its ≠ it's, their ≠ they're, your ≠ you're."
      ]
    },
    {
      id: "a1-u3-l2",
      title: "Притяжательный 's",
      topic: "Притяжательный 's",
      grammarRef: "possessives",
      theory: "По-русски мы говорим «машина папы» или «папина машина». В английском о людях обычно говорят так: **владелец + 's + предмет**:\n\n- my dad**'s** car — машина моего папы;\n- Anna**'s** brother — брат Анны;\n- my sister**'s** son — сын моей сестры.\n\nПорядок обратный русскому: сначала **чей**, потом **что**. Вариант «the car of my dad» звучит неестественно — так о людях не говорят.\n\n**Если владельцев несколько** и слово уже кончается на -s, ставим только апостроф: my parent**s'** house — дом моих родителей. Сравни: my parent**'s** house — дом одного из родителей.\n\nУ неправильного множественного числа — обычное 's: the **children's** room, **people's** names.\n\n**Осторожно: 's бывает разным.**\n\n- **Anna's** bag — сумка Анны (чья?);\n- **Anna's** at home — Анна дома (= Anna **is**).\n\nОтличить легко: если после 's идёт предмет — это принадлежность, если «дома», «врач», «устала» — это is.\n\nСемейные слова тоже удобно объяснять через 's: my mom's sister is my **aunt**, my aunt's son is my **cousin**.\n\n**Типичная ошибка:** забыть 's — «my brother wife». Правильно: **my brother's wife**.",
      examples: [
        ["This is my dad's car.", "Это папина машина."],
        ["Anna's brother is a pilot.", "Брат Анны — пилот."],
        ["My parents' house is small.", "Дом моих родителей маленький."],
        ["The children's room is blue.", "Детская комната голубая."],
        ["Uncle Tony is my mom's brother.", "Дядя Тони — мамин брат."],
        ["Leo is my sister's son.", "Лео — сын моей сестры."]
      ],
      vocab: [
        { word: "grandmother", ipa: "/ˈɡrænmʌðər/", translation: "бабушка", example: "My grandmother is eighty." },
        { word: "grandfather", ipa: "/ˈɡrænfɑːðər/", translation: "дедушка", example: "His grandfather is a farmer." },
        { word: "grandparents", ipa: "/ˈɡrænperənts/", translation: "бабушка и дедушка", example: "My grandparents are in Tula." },
        { word: "grandson", ipa: "/ˈɡrænsʌn/", translation: "внук", example: "Their grandson is a student." },
        { word: "granddaughter", ipa: "/ˈɡrændɔːtər/", translation: "внучка", example: "She's my grandmother's favorite granddaughter." },
        { word: "aunt", ipa: "/ænt/", translation: "тётя", example: "My aunt is a singer." },
        { word: "uncle", ipa: "/ˈʌŋkəl/", translation: "дядя", example: "Uncle Tony is my mom's brother." },
        { word: "cousin", ipa: "/ˈkʌzən/", translation: "двоюродный брат, двоюродная сестра", example: "My cousin is from Omsk." },
        { word: "niece", ipa: "/niːs/", translation: "племянница", example: "My niece is three." },
        { word: "nephew", ipa: "/ˈnefjuː/", translation: "племянник", example: "Leo is my nephew." },
        { word: "twins", ipa: "/twɪnz/", translation: "близнецы, двойняшки", example: "Mia and Lily are twins." },
        { word: "relatives", ipa: "/ˈrelətɪvz/", translation: "родственники", example: "All my relatives are here." }
      ],
      dialogue: {
        title: "A big family party",
        context: "Пола привела своего парня Ника на семейный праздник и рассказывает, кто есть кто.",
        lines: [
          { speaker: "Nick", text: "Wow, a big party! Who's that man?", translation: "Ого, большой праздник! А кто тот мужчина?" },
          { speaker: "Paula", text: "That's Uncle Tony. He's my mom's brother.", translation: "Это дядя Тони. Он мамин брат." },
          { speaker: "Nick", text: "And the woman with him?", translation: "А женщина рядом с ним?" },
          { speaker: "Paula", text: "That's Aunt Gina, Tony's wife.", translation: "Это тётя Джина, жена Тони." },
          { speaker: "Nick", text: "Are those two girls their daughters?", translation: "Те две девочки — их дочери?" },
          { speaker: "Paula", text: "Yes. They're twins, Mia and Lily. They're my cousins.", translation: "Да. Это близняшки, Миа и Лили. Мои двоюродные сёстры." },
          { speaker: "Nick", text: "And who's the boy in the red T-shirt?", translation: "А мальчик в красной футболке?" },
          { speaker: "Paula", text: "That's Leo, my sister's son. He's my nephew.", translation: "Это Лео, сын моей сестры. Мой племянник." },
          { speaker: "Nick", text: "So many relatives! Where are your grandparents?", translation: "Сколько родственников! А где твои бабушка с дедушкой?" },
          { speaker: "Paula", text: "Over there. Today is Grandpa's birthday. He's eighty!", translation: "Вон там. Сегодня у дедушки день рождения. Ему восемьдесят!" }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Как сказать «машина моего папы»?",
          options: ["my dad car", "my dad's car", "my car's dad"],
          answer: 1,
          explanation: "Сначала владелец с 's, потом предмет: my dad's car."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Как сказать «дом моих родителей»?",
          options: ["my parents's house", "my parents' house", "my parent's house"],
          answer: 1,
          explanation: "parents уже кончается на -s, поэтому только апостроф: parents'. А parent's — это «одного родителя»."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "Kate is my ___ wife. (жена моего брата)",
          answers: ["brother's"],
          hint: "brother + ?",
          explanation: "Чья жена? Брата: my brother's wife."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "This is the ___ room. (комната детей)",
          answers: ["children's"],
          hint: "children + ?",
          explanation: "children не кончается на -s, поэтому обычное 's: children's."
        },
        {
          id: "e5",
          type: "match",
          prompt: "Соедини слово и перевод.",
          pairs: [
            ["aunt", "тётя"],
            ["uncle", "дядя"],
            ["cousin", "двоюродный брат или сестра"],
            ["niece", "племянница"],
            ["nephew", "племянник"],
            ["twins", "близнецы"]
          ]
        },
        {
          id: "e6",
          type: "choice",
          prompt: "Что значит 's в предложении «Anna's at home»?",
          options: ["Это is: «Анна дома».", "Это принадлежность: «дом Анны»."],
          answer: 0,
          explanation: "После 's нет предмета, есть «at home» — значит, это сокращение от is."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "My uncle's son is my ___.",
          answers: ["cousin"],
          hint: "кто это?",
          explanation: "Сын дяди — двоюродный брат, cousin."
        },
        {
          id: "e8",
          type: "gap",
          prompt: "My sister's daughter is my ___.",
          answers: ["niece"],
          hint: "кто это?",
          explanation: "Дочь сестры — племянница, niece."
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери предложение: «Это машина моей бабушки».",
          answer: "This is my grandmother's car.",
          distractors: ["of"]
        },
        {
          id: "e10",
          type: "listen",
          audio: "Meet Sam. He's my aunt's son, so he's my cousin. He's a doctor in Boston.",
          prompt: "Кем Сэм приходится говорящему?",
          options: ["Дядя", "Двоюродный брат", "Племянник"],
          answer: 1
        },
        {
          id: "e11",
          type: "dictation",
          audio: "My aunt's house is very big."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "He's my mom's brother, my uncle.",
          translation: "Он мамин брат, мой дядя."
        },
        {
          id: "e13",
          type: "reading",
          title: "Grandma's birthday",
          passage: "Today is my grandmother's birthday. She's seventy-five! The party is at my parents' house, and all our relatives are here. My uncle Victor is in the kitchen. He's my dad's brother, and he's a great cook. His wife, Aunt Rita, is a singer. Their twins, Max and Mia, are my cousins. They're only five. My sister's son, Kostya, is here too. He's my nephew, and he's eleven. Grandpa's present for Grandma is a small white dog. Grandma is very happy!",
          questions: [
            { prompt: "Where is the party?", options: ["At a café", "At the writer's parents' house", "At Aunt Rita's house"], answer: 1 },
            { prompt: "Who is Victor?", options: ["The writer's uncle", "The writer's cousin", "The writer's nephew"], answer: 0 },
            { prompt: "What is Grandpa's present?", options: ["A cake", "A song", "A dog"], answer: 2 }
          ]
        }
      ],
      summary: [
        "Чей + 's + что: my dad's car, Anna's brother.",
        "Несколько владельцев на -s — только апостроф: my parents' house.",
        "children's, people's — обычное 's.",
        "Anna's bag — принадлежность; Anna's at home — это is."
      ]
    },
    {
      id: "a1-u3-l3",
      title: "Моя семья: have got",
      topic: "Have got",
      grammarRef: "have-got",
      theory: "По-русски мы говорим «**У меня есть** сестра». В английском конструкция другая: подлежащее — сам человек, а глагол — **have got** («иметь»): **I've got a sister.** Дословно «Я имею сестру».\n\nФормы:\n\n- I / you / we / they **have got** (I've got, they've got);\n- he / she / it **has got** (he's got, she's got).\n\n**Отрицание:** I **haven't got** a car. She **hasn't got** a pet.\n\n**Вопрос:** have / has встаёт на первое место, got остаётся после подлежащего:\n\n- **Have** you **got** a brother? — Yes, I **have**. / No, I **haven't**.\n- **Has** she **got** a dog? — Yes, she **has**. / No, she **hasn't**.\n\nВ кратком ответе got не повторяем.\n\n**Осторожно с 's:** he's got = he **has** got, а he's tired = he **is** tired.\n\nHave got — разговорный вариант, особенно популярный в Британии. Американцы чаще говорят просто **I have a sister / Do you have a car?** Это тоже правильно, такие вопросы с do ты разберёшь в следующем юните.\n\nПолезное о семье: **an only child** — единственный ребёнок, **an older brother** — старший брат, **a younger sister** — младшая сестра.\n\n**Типичная ошибка:** «He have got», «She has got not». Правильно: **He has got**, **She hasn't got**.",
      examples: [
        ["I've got an older brother.", "У меня есть старший брат."],
        ["She's got two cats.", "У неё две кошки."],
        ["We haven't got a car.", "У нас нет машины."],
        ["Have you got a pet? Yes, I have.", "У тебя есть питомец? Да."],
        ["Has he got a bike? No, he hasn't.", "У него есть велосипед? Нет."],
        ["I'm an only child.", "Я единственный ребёнок в семье."]
      ],
      vocab: [
        { word: "pet", ipa: "/pet/", translation: "домашний питомец", example: "Have you got a pet?" },
        { word: "dog", ipa: "/dɔːɡ/", translation: "собака", example: "We've got a big dog." },
        { word: "cat", ipa: "/kæt/", translation: "кошка, кот", example: "She's got two cats." },
        { word: "parrot", ipa: "/ˈpærət/", translation: "попугай", example: "My parrot is very loud." },
        { word: "only child", ipa: "/ˈoʊnli ˈtʃaɪld/", translation: "единственный ребёнок", example: "I'm an only child." },
        { word: "older", ipa: "/ˈoʊldər/", translation: "старший (по возрасту)", example: "I've got an older sister." },
        { word: "younger", ipa: "/ˈjʌŋɡər/", translation: "младший", example: "Has he got a younger brother?" },
        { word: "car", ipa: "/kɑːr/", translation: "машина, автомобиль", example: "They haven't got a car." },
        { word: "bike", ipa: "/baɪk/", translation: "велосипед", example: "I've got a red bike." },
        { word: "house", ipa: "/haʊs/", translation: "дом", example: "My grandparents have got a house." },
        { word: "apartment", ipa: "/əˈpɑːrtmənt/", translation: "квартира", example: "We've got a small apartment." },
        { word: "yard", ipa: "/jɑːrd/", translation: "двор (у дома)", example: "Their house has got a big yard." }
      ],
      dialogue: {
        title: "Brothers, sisters and pets",
        context: "Матео и Зои — новые одноклассники. Они знакомятся на перемене.",
        lines: [
          { speaker: "Mateo", text: "Have you got any brothers or sisters?", translation: "У тебя есть братья или сёстры?" },
          { speaker: "Zoe", text: "Yes, I have. I've got an older brother and a younger sister. What about you?", translation: "Да. У меня есть старший брат и младшая сестра. А у тебя?" },
          { speaker: "Mateo", text: "No, I haven't. I'm an only child.", translation: "Нет. Я единственный ребёнок." },
          { speaker: "Zoe", text: "Have you got a pet?", translation: "А домашний питомец есть?" },
          { speaker: "Mateo", text: "Yes, I've got a parrot. He's very loud!", translation: "Да, у меня есть попугай. Он очень громкий!" },
          { speaker: "Zoe", text: "Cool! We've got two cats and a dog. Our house is like a zoo.", translation: "Класс! А у нас две кошки и собака. Наш дом как зоопарк." },
          { speaker: "Mateo", text: "Has your brother got a car?", translation: "А у твоего брата есть машина?" },
          { speaker: "Zoe", text: "No, he hasn't. He's got a bike.", translation: "Нет. У него велосипед." },
          { speaker: "Mateo", text: "Me too! Have you got a bike?", translation: "У меня тоже! А у тебя есть велосипед?" },
          { speaker: "Zoe", text: "Yes, a red one!", translation: "Да, красный!" }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "She ___ got two brothers.",
          options: ["have", "has", "is"],
          answer: 1,
          explanation: "he / she / it — has got."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "— Have you got a pet? — No, I ___.",
          options: ["haven't", "haven't got", "am not"],
          answer: 0,
          explanation: "Краткий ответ повторяет глагол вопроса, а got не повторяем: No, I haven't."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "We ___ got a car. (У нас нет машины.)",
          answers: ["haven't"],
          hint: "отрицание",
          explanation: "we — have got, отрицание haven't got."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "___ your sister got a bike?",
          answers: ["Has"],
          hint: "have или has",
          explanation: "your sister = she, поэтому Has… got?"
        },
        {
          id: "e5",
          type: "gap",
          prompt: "My grandparents ___ got a house with a big yard. (У бабушки с дедушкой есть дом…)",
          answers: ["have"],
          hint: "have или has",
          explanation: "grandparents = they, поэтому have got."
        },
        {
          id: "e6",
          type: "match",
          prompt: "Соедини предложение и перевод.",
          pairs: [
            ["I've got a dog.", "У меня есть собака."],
            ["He's got a cat.", "У него есть кошка."],
            ["We haven't got a car.", "У нас нет машины."],
            ["Has she got a pet?", "У неё есть питомец?"],
            ["They've got a parrot.", "У них есть попугай."]
          ]
        },
        {
          id: "e7",
          type: "choice",
          prompt: "Что значит 's в предложении «He's got a bike»?",
          options: ["is", "has"],
          answer: 1,
          explanation: "После 's идёт got — значит, это has got."
        },
        {
          id: "e8",
          type: "choice",
          prompt: "Как сказать «Я единственный ребёнок в семье»?",
          options: ["I'm an only child.", "I'm only child.", "I've got only child."],
          answer: 0,
          explanation: "an only child — устойчивое выражение, с артиклем."
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери вопрос: «У тебя есть старший брат?»",
          answer: "Have you got an older brother?",
          distractors: ["a", "Do"]
        },
        {
          id: "e10",
          type: "listen",
          audio: "I've got a younger sister, but I haven't got a brother. We've got a dog called Bruno.",
          prompt: "Что есть у говорящего?",
          options: ["Брат и собака", "Младшая сестра и собака", "Старшая сестра и кошка"],
          answer: 1
        },
        {
          id: "e11",
          type: "dictation",
          audio: "Has your brother got a car?"
        },
        {
          id: "e12",
          type: "speak",
          phrase: "I've got an older brother and a cat.",
          translation: "У меня есть старший брат и кошка."
        },
        {
          id: "e13",
          type: "reading",
          title: "My friend Alisha",
          passage: "My best friend is Alisha. She's from Mumbai, but now she's in Seattle. She's got a big family: two older brothers and a younger sister. Her brothers are in India. Her sister, Priya, is a student. Alisha's parents have got a small apartment in the city, but they haven't got a car. They've got bikes! Alisha has got a pet too, a gray cat called Smoky. I'm an only child, so her big family is really fun for me.",
          questions: [
            { prompt: "How many brothers has Alisha got?", options: ["Two", "One", "Three"], answer: 0 },
            { prompt: "Have Alisha's parents got a car?", options: ["Yes, they have.", "No, they haven't."], answer: 1 },
            { prompt: "What is Smoky?", options: ["A parrot", "A dog", "A cat"], answer: 2 }
          ]
        }
      ],
      summary: [
        "«У меня есть» = I've got; he / she / it has got.",
        "Отрицание: haven't got / hasn't got.",
        "Вопрос: Have you got…? Has she got…? Ответ: Yes, I have. / No, she hasn't.",
        "he's got = he has got; he's tired = he is tired."
      ]
    }
  ]
};

export default unit;
