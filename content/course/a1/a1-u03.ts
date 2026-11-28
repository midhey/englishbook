import type { Unit } from '../../schema';

const unit: Unit = {
  id: "a1-u3",
  title: "Around me. Вокруг меня",
  description: "Описываем дом и город: there is / there are, множественное число и предлоги места.",
  lessons: [
    {
      id: "a1-u3-l1",
      title: "Мой дом: there is / there are",
      topic: "There is / there are",
      grammarRef: "there-is-there-are",
      theory: "Конструкция **there is / there are** означает «есть, находится» и помогает описать, что где стоит.\n\n- **There is** + один предмет: **There is a sofa** in the room.\n- **There are** + несколько предметов: **There are two chairs** in the kitchen.\n\nОтрицание: **There is not (isn't)** a lamp. **There are not (aren't)** any chairs.\n\nВопрос: **Is there** a bed in the room? **Are there** any windows?\n\nПорядок слов в русском другой: мы часто начинаем с места («В комнате есть диван»), а в английском сначала **There is**, потом предмет, потом место.",
      examples: [
        [
          "There is a sofa in the living room.",
          "В гостиной есть диван."
        ],
        [
          "There are two chairs in the kitchen.",
          "На кухне два стула."
        ],
        [
          "There is not a TV in my bedroom.",
          "В моей спальне нет телевизора."
        ],
        [
          "Is there a lamp in your room?",
          "В твоей комнате есть лампа?"
        ],
        [
          "Are there any windows in the bathroom?",
          "В ванной есть окна?"
        ]
      ],
      vocab: [
        {
          word: "living room",
          translation: "гостиная",
          example: "We watch films in the living room."
        },
        {
          word: "kitchen",
          translation: "кухня",
          example: "My mom is in the kitchen."
        },
        {
          word: "bedroom",
          translation: "спальня",
          example: "My bedroom is small."
        },
        {
          word: "bathroom",
          translation: "ванная комната",
          example: "The bathroom is next to the kitchen."
        },
        {
          word: "sofa",
          translation: "диван",
          example: "The cat sleeps on the sofa."
        },
        {
          word: "table",
          translation: "стол",
          example: "There is a vase on the table."
        },
        {
          word: "chair",
          translation: "стул",
          example: "Take a chair, please."
        },
        {
          word: "window",
          translation: "окно",
          example: "There is a big window here."
        },
        {
          word: "lamp",
          translation: "лампа",
          example: "The lamp is on the table."
        },
        {
          word: "bed",
          translation: "кровать",
          example: "There is a bed in the bedroom."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "There ___ a sofa in the room.",
          options: [
            "is",
            "are",
            "am"
          ],
          answer: 0,
          explanation: "Sofa — один предмет, значит there is."
        },
        {
          id: "e2",
          type: "match",
          prompt: "Соедини слово и перевод.",
          pairs: [
            [
              "kitchen",
              "кухня"
            ],
            [
              "bedroom",
              "спальня"
            ],
            [
              "bathroom",
              "ванная"
            ],
            [
              "living room",
              "гостиная"
            ],
            [
              "window",
              "окно"
            ],
            [
              "lamp",
              "лампа"
            ]
          ]
        },
        {
          id: "e3",
          type: "gap",
          prompt: "There ___ two chairs in the kitchen.",
          answers: [
            "are"
          ],
          hint: "is / are",
          explanation: "Два стула — несколько предметов, значит there are."
        },
        {
          id: "e4",
          type: "choice",
          prompt: "Какой вопрос правильный?",
          options: [
            "Is there a lamp in your room?",
            "Are there a lamp in your room?",
            "There is a lamp in your room?"
          ],
          answer: 0,
          explanation: "Lamp — один предмет, поэтому Is there, и is стоит перед there."
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение: В моей спальне есть большая кровать.",
          answer: "There is a big bed in my bedroom.",
          distractors: [
            "are"
          ]
        },
        {
          id: "e6",
          type: "listen",
          audio: "In my living room there is a sofa and two chairs. There is not a TV.",
          prompt: "Сколько стульев в гостиной?",
          options: [
            "One",
            "Two",
            "Three"
          ],
          answer: 1
        },
        {
          id: "e7",
          type: "dictation",
          audio: "There are three windows here."
        },
        {
          id: "e8",
          type: "gap",
          prompt: "There ___ not a bath in the flat, only a shower.",
          answers: [
            "is"
          ],
          hint: "is / are"
        },
        {
          id: "e9",
          type: "speak",
          phrase: "There is a table in the kitchen.",
          translation: "На кухне есть стол."
        },
        {
          id: "e10",
          type: "reading",
          title: "My new flat",
          passage: "This is my new flat. It is small, but I like it. There is a kitchen, a living room, a bedroom and a bathroom. In the kitchen there is a table and four chairs. There is a window in the kitchen, too. In the living room there is a sofa and a lamp. There are some books on the shelf. In the bedroom there is a bed and a wardrobe. There is not a TV in the bedroom. The bathroom is white, and there is a big mirror. My cat likes the sofa. I think it is the best place in the flat.",
          questions: [
            {
              prompt: "How many chairs are there in the kitchen?",
              options: [
                "Two",
                "Three",
                "Four"
              ],
              answer: 2
            },
            {
              prompt: "What is in the bedroom?",
              options: [
                "A bed and a wardrobe",
                "A sofa and a lamp",
                "A TV"
              ],
              answer: 0
            },
            {
              prompt: "Which place does the cat like?",
              options: [
                "The bed",
                "The sofa",
                "The kitchen"
              ],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "There is + один предмет, there are + несколько.",
        "Отрицание: there isn't / there aren't. Вопрос: Is there…? Are there…?",
        "Сначала говорим, что есть, а потом — где: There is a lamp on the table."
      ]
    },
    {
      id: "a1-u3-l2",
      title: "Город: много и где?",
      topic: "Множественное число и предлоги места",
      grammarRef: "plural-nouns",
      theory: "Чтобы сказать «много», к существительному обычно добавляем **-s**: book — book**s**, shop — shop**s**.\n\n- После **s, x, ch, sh** добавляем **-es**: bus — bus**es**, box — box**es**.\n- Если слово оканчивается на согласную + **y**, меняем y на **-ies**: city — cit**ies**.\n- Есть особые формы, их надо запомнить: man — **men**, woman — **women**, child — **children**, person — **people**.\n\nГде находится предмет, показывают предлоги места:\n\n- **in** — в, **on** — на, **under** — под\n- **next to** — рядом с, **near** — около\n- **between** — между, **in front of** — перед\n\nПример: The bank is **next to** the park.",
      examples: [
        [
          "There are two shops in the street.",
          "На улице два магазина."
        ],
        [
          "The children are in the park.",
          "Дети в парке."
        ],
        [
          "The book is on the table.",
          "Книга лежит на столе."
        ],
        [
          "The cat is under the chair.",
          "Кошка под стулом."
        ],
        [
          "The bank is between the shop and the park.",
          "Банк находится между магазином и парком."
        ]
      ],
      vocab: [
        {
          word: "street",
          translation: "улица",
          example: "My street is quiet."
        },
        {
          word: "shop",
          translation: "магазин",
          example: "The shop is open."
        },
        {
          word: "park",
          translation: "парк",
          example: "We walk in the park on Sunday."
        },
        {
          word: "bank",
          translation: "банк",
          example: "The bank closes at five."
        },
        {
          word: "bus stop",
          translation: "автобусная остановка",
          example: "The bus stop is near my house."
        },
        {
          word: "near",
          translation: "около, рядом",
          example: "The school is near the park."
        },
        {
          word: "next to",
          translation: "рядом с",
          example: "Sit next to me, please."
        },
        {
          word: "between",
          translation: "между",
          example: "The cafe is between two shops."
        },
        {
          word: "in front of",
          translation: "перед",
          example: "Wait in front of the bank."
        },
        {
          word: "people",
          translation: "люди",
          example: "Many people live in this city."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Выбери форму множественного числа слова city.",
          options: [
            "cities",
            "citys",
            "cityes"
          ],
          answer: 0,
          explanation: "Если слово оканчивается на согласную + y, меняем y на -ies."
        },
        {
          id: "e2",
          type: "match",
          prompt: "Соедини единственное и множественное число.",
          pairs: [
            [
              "child",
              "children"
            ],
            [
              "man",
              "men"
            ],
            [
              "box",
              "boxes"
            ],
            [
              "woman",
              "women"
            ],
            [
              "bus",
              "buses"
            ]
          ]
        },
        {
          id: "e3",
          type: "gap",
          prompt: "There are two ___ in the park. (child)",
          answers: [
            "children"
          ],
          hint: "особая форма"
        },
        {
          id: "e4",
          type: "choice",
          prompt: "The book is ___ the table. (Книга лежит на столе.)",
          options: [
            "on",
            "in",
            "under"
          ],
          answer: 0,
          explanation: "On — «на поверхности», in — «внутри», under — «под»."
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение: Банк находится рядом с парком.",
          answer: "The bank is next to the park.",
          distractors: [
            "in"
          ]
        },
        {
          id: "e6",
          type: "listen",
          audio: "The bus stop is near the bank. The shop is between the bank and the park.",
          prompt: "Где находится магазин?",
          options: [
            "Between the bank and the park",
            "Next to the bus stop",
            "In the park"
          ],
          answer: 0
        },
        {
          id: "e7",
          type: "dictation",
          audio: "The shop is near my house."
        },
        {
          id: "e8",
          type: "gap",
          prompt: "The cat is ___ the chair. I can not see it.",
          answers: [
            "under"
          ],
          hint: "под"
        },
        {
          id: "e9",
          type: "speak",
          phrase: "The children are in the park.",
          translation: "Дети в парке."
        },
        {
          id: "e10",
          type: "reading",
          title: "Maple Street",
          passage: "Maple Street is a quiet street in our town. There are two shops on the street: a bakery and a flower shop. The bakery is next to the bank. The flower shop is between the bakery and the library. Opposite the bank there is a small park. Children play there after school, and old men sit on the benches. There is a bus stop near the park. Two buses stop there every hour. There are not many cars on the street, so it is safe and calm. I live in a yellow house behind the library. I love my street.",
          questions: [
            {
              prompt: "Where is the flower shop?",
              options: [
                "Next to the bank",
                "Between the bakery and the library",
                "In the park"
              ],
              answer: 1
            },
            {
              prompt: "Who plays in the park?",
              options: [
                "Old men",
                "Bus drivers",
                "Children"
              ],
              answer: 2
            },
            {
              prompt: "Where is the bus stop?",
              options: [
                "Near the park",
                "In front of the library",
                "Behind the bank"
              ],
              answer: 0
            }
          ]
        }
      ],
      summary: [
        "Множественное число: -s, после s / x / ch / sh — -es, согласная + y — -ies.",
        "Особые формы: man — men, woman — women, child — children, person — people.",
        "Предлоги места: in, on, under, near, next to, between, in front of."
      ]
    }
  ]
};
export default unit;
