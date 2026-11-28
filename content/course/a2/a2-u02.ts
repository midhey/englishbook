import type { Unit } from '../../schema';

const unit: Unit = {
  id: "a2-u2",
  title: "Shopping and food",
  description: "Считаем продукты, просим «немного» и «много», сравниваем товары и цены.",
  lessons: [
    {
      id: "a2-u2-l1",
      title: "Some, any, much, many",
      topic: "Countable and uncountable nouns",
      grammarRef: "countable-uncountable",
      theory: "Существительные бывают **исчисляемые** (можно посчитать: an apple, two eggs) и **неисчисляемые** (нельзя посчитать по штукам: milk, rice, water, bread, money). У неисчисляемых нет множественного числа и нет a/an.\n\nКакое слово выбрать:\n\n- **some** — в утверждениях: I have some rice. We need some eggs.\n- **any** — в отрицаниях и вопросах: We do not have any milk. Do you have any apples?\n- **many** — с исчисляемыми во множественном числе: How many eggs?\n- **much** — с неисчисляемыми: How much milk?\n- **a lot of** подходит к обоим типам в утверждениях: a lot of apples, a lot of water.\n\nКогда мы предлагаем или просим, чаще говорим **some**: Would you like some tea? Can I have some water?\n\nЧтобы посчитать неисчисляемое, используем меры: **a glass of** water, **a loaf of** bread, **a bottle of** juice, **a piece of** cheese.",
      examples: [
        [
          "We need some tomatoes for the salad.",
          "Нам нужны помидоры для салата."
        ],
        [
          "There is not any sugar in the jar.",
          "В банке нет сахара."
        ],
        [
          "How much juice do you want?",
          "Сколько сока ты хочешь?"
        ],
        [
          "How many bananas are there?",
          "Сколько там бананов?"
        ],
        [
          "Would you like some soup?",
          "Хочешь супа?"
        ],
        [
          "I drink a lot of water.",
          "Я пью много воды."
        ]
      ],
      vocab: [
        {
          word: "bread",
          translation: "хлеб",
          example: "We need a loaf of bread."
        },
        {
          word: "rice",
          translation: "рис",
          example: "There is a little rice in the pot."
        },
        {
          word: "cheese",
          translation: "сыр",
          example: "Can I have some cheese, please?"
        },
        {
          word: "shopping list",
          translation: "список покупок",
          example: "My shopping list is very short today."
        },
        {
          word: "bottle",
          translation: "бутылка",
          example: "He bought a bottle of olive oil."
        },
        {
          word: "a little",
          translation: "немного (с неисчисл.)",
          example: "I only need a little salt."
        },
        {
          word: "a few",
          translation: "несколько (с исчисл.)",
          example: "She bought a few apples."
        },
        {
          word: "cash",
          translation: "наличные",
          example: "Do you pay by card or cash?"
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Which word is uncountable?",
          options: [
            "egg",
            "milk",
            "banana"
          ],
          answer: 1,
          explanation: "Молоко не считают штуками, поэтому «one milk, two milks» не говорят."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "How ___ sugar do you put in your tea?",
          options: [
            "many",
            "much",
            "any"
          ],
          answer: 1,
          explanation: "Sugar — неисчисляемое, значит how much."
        },
        {
          id: "e3",
          type: "match",
          prompt: "Подбери меру к продукту.",
          pairs: [
            [
              "a glass of",
              "water"
            ],
            [
              "a loaf of",
              "bread"
            ],
            [
              "a bottle of",
              "juice"
            ],
            [
              "a piece of",
              "cheese"
            ]
          ]
        },
        {
          id: "e4",
          type: "gap",
          prompt: "We do not have ___ eggs for the cake.",
          answers: [
            "any"
          ],
          explanation: "В отрицании используем any."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "How ___ apples are in the basket?",
          answers: [
            "many"
          ],
          explanation: "Apples можно посчитать — how many."
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери вопрос.",
          answer: "How much money do you have?",
          distractors: [
            "many"
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "Let me check the fridge. We have some cheese and a lot of eggs, but we do not have any milk.",
          prompt: "What does the speaker NOT have?",
          options: [
            "Cheese",
            "Eggs",
            "Milk"
          ],
          answer: 2
        },
        {
          id: "e8",
          type: "dictation",
          audio: "Would you like some tea?"
        },
        {
          id: "e9",
          type: "speak",
          phrase: "How much is this bottle of juice?",
          translation: "Сколько стоит эта бутылка сока?"
        }
      ],
      summary: [
        "Исчисляемые: a/an и множественное число. Неисчисляемые: без a/an (milk, rice, money).",
        "Some — в утверждениях и предложениях, any — в отрицаниях и вопросах.",
        "How many + исчисляемое, how much + неисчисляемое."
      ]
    },
    {
      id: "a2-u2-l2",
      title: "Cheaper, bigger, the best",
      topic: "Comparatives and superlatives",
      grammarRef: "comparatives",
      theory: "Чтобы сравнить два предмета, используем **сравнительную степень** (comparative), а чтобы выделить один из многих — **превосходную** (superlative).\n\n**Короткие прилагательные (1 слог):**\n\n- cheap → cheaper → the cheapest\n- big → bigger → the biggest (удваиваем согласную)\n- nice → nicer → the nicest\n\n**Слова на -y:** easy → easier → the easiest.\n\n**Длинные прилагательные (2 слога и больше):** more expensive → the most expensive, more interesting → the most interesting.\n\n**Исключения:** good → better → the best, bad → worse → the worst.\n\nПосле comparative используем **than** («чем»): This bag is cheaper than that one. Перед superlative обычно стоит **the**: It is the best cafe in town.\n\nЕсли предметы одинаковые, используем **as … as**: This shirt is as nice as that one.",
      examples: [
        [
          "This jacket is cheaper than that one.",
          "Эта куртка дешевле, чем та."
        ],
        [
          "Today is hotter than yesterday.",
          "Сегодня жарче, чем вчера."
        ],
        [
          "That is the most expensive watch in the shop.",
          "Это самые дорогие часы в магазине."
        ],
        [
          "My new phone is better than my old one.",
          "Мой новый телефон лучше старого."
        ],
        [
          "The bakery is as busy as the market.",
          "В пекарне так же людно, как на рынке."
        ]
      ],
      vocab: [
        {
          word: "cheap",
          translation: "дешёвый",
          example: "The tickets were cheap, so we bought four."
        },
        {
          word: "expensive",
          translation: "дорогой",
          example: "That restaurant is too expensive for us."
        },
        {
          word: "bargain",
          translation: "выгодная покупка",
          example: "These shoes were a real bargain."
        },
        {
          word: "size",
          translation: "размер",
          example: "Do you have this shirt in a larger size?"
        },
        {
          word: "fresh",
          translation: "свежий",
          example: "The bread is fresh and still warm."
        },
        {
          word: "receipt",
          translation: "чек",
          example: "Please keep the receipt."
        },
        {
          word: "discount",
          translation: "скидка",
          example: "There is a discount on all winter coats."
        },
        {
          word: "the worst",
          translation: "самый плохой",
          example: "That was the worst coffee I ever drank."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "A bike is ___ than a car.",
          options: [
            "cheaper",
            "more cheap",
            "cheapest"
          ],
          answer: 0,
          explanation: "Cheap — короткое прилагательное: cheap + er."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "This is the ___ cake in the shop.",
          options: [
            "better",
            "best",
            "most good"
          ],
          answer: 1,
          explanation: "Good → better → the best (исключение)."
        },
        {
          id: "e3",
          type: "match",
          prompt: "Сопоставь прилагательное и его превосходную степень.",
          pairs: [
            [
              "big",
              "the biggest"
            ],
            [
              "easy",
              "the easiest"
            ],
            [
              "expensive",
              "the most expensive"
            ],
            [
              "bad",
              "the worst"
            ]
          ]
        },
        {
          id: "e4",
          type: "gap",
          prompt: "My bag is heavier ___ yours.",
          answers: [
            "than"
          ],
          explanation: "После comparative ставим than."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Of all the shops, this one is the ___ (cheap).",
          answers: [
            "cheapest"
          ],
          hint: "cheap"
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери предложение.",
          answer: "This soup is better than that one.",
          distractors: [
            "best"
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "The blue sweater is nice, but the green one is nicer. The red one is the nicest, but it is also the most expensive.",
          prompt: "Which sweater is the most expensive?",
          options: [
            "The blue one",
            "The green one",
            "The red one"
          ],
          answer: 2
        },
        {
          id: "e8",
          type: "dictation",
          audio: "This market is cheaper than the mall."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "Fresh bread is the best breakfast.",
          translation: "Свежий хлеб — лучший завтрак."
        },
        {
          id: "e10",
          type: "reading",
          title: "Saturday at the market",
          passage: "Every Saturday, Ben and his mother go to the city market. Ben likes it more than the big supermarket because everything there is fresher and the sellers are friendlier. First, they visit the vegetable stalls. The tomatoes at the first stall are cheaper, but the tomatoes at the last stall are the sweetest, so they buy a kilo there. Then they go to the cheese stall. The old cheese is more expensive than the young one, but Ben thinks it tastes better. His mother prefers the young cheese. At the end, they buy a loaf of bread from the bakery near the gate. It is the most popular stall at the market, and there is always a long line. Ben says it is worth waiting, because the smell of warm bread is the best part of his weekend.",
          questions: [
            {
              prompt: "Why does Ben like the market more than the supermarket?",
              options: [
                "It is closer to his house.",
                "Everything is fresher and the sellers are friendlier.",
                "It is open every day."
              ],
              answer: 1
            },
            {
              prompt: "Which tomatoes do they buy?",
              options: [
                "The cheapest ones",
                "The sweetest ones",
                "The biggest ones"
              ],
              answer: 1
            },
            {
              prompt: "Which stall always has a long line?",
              options: [
                "The cheese stall",
                "The vegetable stall",
                "The bakery stall"
              ],
              answer: 2
            }
          ]
        }
      ],
      summary: [
        "Короткие прилагательные: + -er / the + -est (cheap, cheaper, the cheapest).",
        "Длинные: more / the most + прилагательное (more expensive).",
        "Исключения: good — better — the best; bad — worse — the worst. После comparative — than."
      ]
    }
  ]
};
export default unit;
