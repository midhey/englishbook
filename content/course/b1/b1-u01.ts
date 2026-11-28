import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b1-u1",
  title: "Experiences",
  description: "Рассказываем о жизненном опыте и о том, что происходило в прошлом: present perfect, past simple, past continuous.",
  lessons: [
    {
      id: "b1-u1-l1",
      title: "Have you ever...? Present perfect or past simple",
      topic: "Present perfect vs past simple",
      grammarRef: "present-perfect",
      theory: "Когда мы говорим о прошлом, нужно выбрать: **past simple** или **present perfect**. Главный вопрос: названо ли конкретное время?\n\n**Past simple** — действие закончено в определённый момент: *yesterday, last year, in 2019, two days ago*. Мы знаем, когда это случилось.\n\n**Present perfect** (have/has + третья форма глагола) — важен результат или опыт к настоящему моменту, а время не названо или ещё не закончилось: *ever, never, already, yet, just, recently, today*.\n\nС периодом, который длится до сих пор, используем **for** (как долго) и **since** (с какого момента):\n\n- I have lived here **for** five years.\n- I have lived here **since** 2020.\n\nПолезная схема: сначала спрашиваем опыт (**Have you ever been to Rome?**), а когда выясняем подробности, переходим на past simple (**When did you go? Did you like it?**).\n\nСлова **been** и **gone** различаются: *She has been to Paris* — она там побывала и вернулась; *She has gone to Paris* — она уехала и сейчас там.\n\nНе волнуйся, если сначала будешь путаться: найди в предложении слово-подсказку, и выбор станет проще.",
      examples: [
        [
          "I have visited three countries this year.",
          "В этом году я побывал в трёх странах."
        ],
        [
          "We visited Lisbon last summer.",
          "Прошлым летом мы были в Лиссабоне."
        ],
        [
          "Have you ever tried octopus?",
          "Ты когда-нибудь пробовал осьминога?"
        ],
        [
          "She has worked here since March.",
          "Она работает здесь с марта."
        ],
        [
          "My brother has just called me.",
          "Мне только что позвонил брат."
        ]
      ],
      vocab: [
        {
          word: "experience",
          translation: "опыт",
          example: "Teaching kids is a great experience."
        },
        {
          word: "abroad",
          translation: "за границей",
          example: "My cousin has studied abroad twice."
        },
        {
          word: "ever",
          translation: "когда-либо",
          example: "Have you ever met a famous person?"
        },
        {
          word: "never",
          translation: "никогда",
          example: "I have never seen snow in person."
        },
        {
          word: "already",
          translation: "уже",
          example: "They have already left the office."
        },
        {
          word: "yet",
          translation: "ещё; уже (в вопросах)",
          example: "I haven't read the message yet."
        },
        {
          word: "recently",
          translation: "недавно",
          example: "We have recently moved to a new flat."
        },
        {
          word: "since",
          translation: "с (какого-то момента)",
          example: "He has played the guitar since he was ten."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "I ___ to Italy twice in my life.",
          options: [
            "went",
            "have been",
            "was going"
          ],
          answer: 1,
          explanation: "Время не названо, важен опыт, поэтому present perfect."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "We ___ the new museum last Sunday.",
          options: [
            "have visited",
            "visited",
            "have been visiting"
          ],
          answer: 1,
          explanation: "Last Sunday — конкретное время, нужен past simple."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "My neighbor has lived in Kazan ___ 2019.",
          answers: [
            "since"
          ],
          hint: "с какого момента",
          explanation: "Since + точка отсчёта (год, месяц, день)."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Have you ___ tried Georgian food?",
          answers: [
            "ever"
          ],
          hint: "когда-либо",
          explanation: "В вопросах об опыте используем ever."
        },
        {
          id: "e5",
          type: "match",
          prompt: "Подбери перевод к каждому слову.",
          pairs: [
            [
              "never",
              "никогда"
            ],
            [
              "already",
              "уже"
            ],
            [
              "recently",
              "недавно"
            ],
            [
              "abroad",
              "за границей"
            ],
            [
              "since",
              "с (момента)"
            ]
          ]
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери предложение.",
          answer: "I have never eaten sushi.",
          distractors: [
            "ate"
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "Anna: Have you ever been to Prague? Tom: Yes, I went there in 2021. We stayed for a week and walked everywhere.",
          prompt: "When did Tom visit Prague?",
          options: [
            "In 2021",
            "Last week",
            "He has never been there"
          ],
          answer: 0
        },
        {
          id: "e8",
          type: "dictation",
          audio: "I have just finished my report."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "Have you ever lost your keys?",
          translation: "Ты когда-нибудь терял ключи?"
        },
        {
          id: "e10",
          type: "reading",
          title: "Maya's big plan",
          passage: "Maya is twenty-eight and works as a nurse in Leeds. She loves traveling, but she has never taken a long vacation. Instead, she has visited many places on short trips. She has been to Spain three times, and she has seen the mountains of Wales more often than she can count. Last year she went to Norway for four days. She took a night train, walked along a fjord and tried smoked fish for the first time. \"It was cold, but I loved every minute,\" she says. Since then, she has saved a little money every month. Her plan is to visit Japan next spring. She has already bought a guidebook, and she has started learning basic phrases, but she hasn't booked her flights yet. Her friend Dan has been to Japan twice. He has promised to send her a list of his favorite small towns. Maya has never eaten real ramen in Tokyo, so that is the first thing on her list. \"I have waited a long time for this trip,\" she says. \"I want to do it properly.\"",
          questions: [
            {
              prompt: "What has Maya never done?",
              options: [
                "Taken a long vacation",
                "Visited Spain",
                "Traveled by train"
              ],
              answer: 0
            },
            {
              prompt: "When did Maya go to Norway?",
              options: [
                "Last year",
                "Next spring",
                "Three years ago"
              ],
              answer: 0
            },
            {
              prompt: "What has Maya not done yet?",
              options: [
                "Bought a guidebook",
                "Booked her flights",
                "Started learning phrases"
              ],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Есть конкретное время (yesterday, in 2019, last week) — past simple.",
        "Опыт или результат без времени (ever, never, already, just) — present perfect: have/has + V3.",
        "For — как долго, since — с какого момента."
      ]
    },
    {
      id: "b1-u1-l2",
      title: "What were you doing? Past continuous",
      topic: "Past continuous",
      grammarRef: "past-continuous",
      theory: "**Past continuous** показывает, что действие было в процессе в какой-то момент прошлого. Форма: **was / were + глагол с -ing**.\n\n- I **was cooking** at six o'clock.\n- They **were watching** TV all evening.\n- She **wasn't sleeping** when I called.\n- **Were** you **working** yesterday at noon?\n\nЭто время часто используется в паре с past simple. Длинное действие (фон) — past continuous, короткое событие, которое его прервало, — past simple:\n\n- I **was walking** home when it **started** to rain.\n\nСлова-связки: **while** (пока) обычно стоит перед длинным действием, **when** — перед коротким событием.\n\n- **While** we **were eating**, the lights went out.\n- We were eating **when** the lights went out.\n\nЕсли два длинных действия шли одновременно, оба ставим в past continuous: *While I was cooking, he was setting the table.*\n\nИ ещё: past continuous описывает обстановку в рассказе — погоду, шум, настроение. Благодаря этому история звучит живо.\n\nГлаголы состояния (know, like, want) обычно в continuous не употребляем.",
      examples: [
        [
          "I was cooking dinner when the phone rang.",
          "Я готовил ужин, когда зазвонил телефон."
        ],
        [
          "At nine last night we were watching a film.",
          "Вчера в девять вечера мы смотрели фильм."
        ],
        [
          "While she was driving, her son was sleeping.",
          "Пока она вела машину, её сын спал."
        ],
        [
          "It wasn't raining when we left.",
          "Дождя не было, когда мы вышли."
        ],
        [
          "What were you doing at eight?",
          "Что ты делал в восемь?"
        ]
      ],
      vocab: [
        {
          word: "suddenly",
          translation: "вдруг",
          example: "Suddenly, the door opened."
        },
        {
          word: "meanwhile",
          translation: "тем временем",
          example: "Meanwhile, the kids were playing outside."
        },
        {
          word: "while",
          translation: "пока",
          example: "Don't talk while I am working."
        },
        {
          word: "notice",
          translation: "замечать",
          example: "I didn't notice the sign."
        },
        {
          word: "asleep",
          translation: "спящий",
          example: "The baby was asleep on the sofa."
        },
        {
          word: "noise",
          translation: "шум",
          example: "There was a strange noise in the kitchen."
        },
        {
          word: "ring",
          translation: "звонить (о телефоне, звонке)",
          example: "The bell rang at noon."
        },
        {
          word: "power cut",
          translation: "отключение электричества",
          example: "We had a power cut last night."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "At nine o'clock last night, I ___ a film.",
          options: [
            "watched",
            "was watching",
            "have watched"
          ],
          answer: 1,
          explanation: "Действие шло в конкретный момент прошлого."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "While we ___ dinner, the lights went out.",
          options: [
            "ate",
            "were eating",
            "are eating"
          ],
          answer: 1
        },
        {
          id: "e3",
          type: "gap",
          prompt: "She was reading a book ___ I came in.",
          answers: [
            "when"
          ],
          hint: "короткое событие",
          explanation: "When ставим перед коротким действием."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "They ___ playing football when it started to rain.",
          answers: [
            "were"
          ],
          hint: "was или were?"
        },
        {
          id: "e5",
          type: "match",
          prompt: "Подбери перевод.",
          pairs: [
            [
              "while",
              "пока"
            ],
            [
              "suddenly",
              "вдруг"
            ],
            [
              "meanwhile",
              "тем временем"
            ],
            [
              "notice",
              "замечать"
            ],
            [
              "asleep",
              "спящий"
            ]
          ]
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери предложение.",
          answer: "I was waiting for the bus when you called.",
          distractors: [
            "am"
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "Tom: Why didn't you answer my call? Anna: Sorry, I was cooking dinner and the music was loud. I only saw your message later.",
          prompt: "What was Anna doing when Tom called?",
          options: [
            "Cooking dinner",
            "Sleeping",
            "Driving home"
          ],
          answer: 0
        },
        {
          id: "e8",
          type: "dictation",
          audio: "What were you doing at eight?"
        },
        {
          id: "e9",
          type: "speak",
          phrase: "I was walking home when it rained.",
          translation: "Я шёл домой, когда пошёл дождь."
        },
        {
          id: "e10",
          type: "reading",
          title: "The night of the power cut",
          passage: "Last Friday evening was strange in our building. At about eight o'clock I was cooking pasta, and my roommate Ivan was practicing the guitar in the next room. Outside, it was raining heavily and the wind was blowing hard. Suddenly, everything went dark. The music stopped, the fridge stopped humming, and for a moment nobody said anything. Then I heard Ivan laughing. \"Are you still cooking?\" he asked. I was standing in the kitchen with a spoon in my hand, and I could not see the pot at all. We found two candles and a flashlight. While Ivan was looking for matches, I was calling the neighbors on the floor above. They were sitting on the stairs with a lamp and a deck of cards. We joined them, and soon half of the building was playing cards by candlelight. The lights came back at ten, just when we were starting a new game. Nobody was happy to stop, to be honest. It was one of the best evenings we have had in that old building.",
          questions: [
            {
              prompt: "What was Ivan doing before the power cut?",
              options: [
                "Playing the guitar",
                "Cooking pasta",
                "Calling the neighbors"
              ],
              answer: 0
            },
            {
              prompt: "What were the neighbors doing on the stairs?",
              options: [
                "Cooking",
                "Playing cards",
                "Sleeping"
              ],
              answer: 1
            },
            {
              prompt: "How did people feel when the lights came back?",
              options: [
                "They were angry",
                "They did not want to stop playing",
                "They went to bed at once"
              ],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Past continuous: was/were + V-ing — действие шло в определённый момент прошлого.",
        "Длинное действие — past continuous, короткое событие — past simple: I was walking when it started to rain.",
        "While — перед длинным действием, when — перед коротким событием."
      ]
    }
  ]
};
export default unit;
