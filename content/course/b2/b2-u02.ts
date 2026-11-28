import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b2-u2",
  title: "What people say",
  description: "Косвенная речь и придаточные определительные: пересказываем чужие слова и уточняем, о ком или о чём речь.",
  lessons: [
    {
      id: "b2-u2-l1",
      title: "Reporting what was said",
      topic: "Reported speech",
      grammarRef: "reported-speech",
      theory: "Когда мы пересказываем чужие слова, мы обычно «сдвигаем время на шаг назад», если вводящий глагол стоит в прошедшем (said, told, asked).\n\n- am/is/are → was/were: «I am tired» → She said she was tired.\n- Present Simple → Past Simple: «I like it» → He said he liked it.\n- Present Perfect и Past Simple → Past Perfect: «I have finished» → She said she had finished.\n- will → would, can → could, may → might.\n\nМеняются и слова-указатели: today → that day, tomorrow → the next day, yesterday → the day before, here → there, now → then.\n\n**Вопросы.** Порядок слов становится прямым, вспомогательные do/does/did исчезают, вопросительного знака нет. Общие вопросы вводятся через **if / whether**: «Do you smoke?» → He asked if I smoked. Специальные — через вопросительное слово: «Where do you live?» → She asked where I lived.\n\n**Say и tell.** Tell всегда требует адресата: He told me that… Say обычно без него: He said that…\n\n**Глаголы пересказа** делают речь точнее и короче:\n\n- suggest + -ing: She suggested going early;\n- promise, refuse, offer, threaten + to-infinitive;\n- admit, deny + -ing или that-предложение;\n- warn, advise, remind + кто-то + to-infinitive: He warned us not to touch it.\n\nЕсли ситуация всё ещё актуальна, время можно не сдвигать: She said she lives in Rome (и это до сих пор так). Главное — сохранить смысл.",
      examples: [
        [
          "'I am working late,' Ana said. → Ana said that she was working late.",
          "Ана сказала, что работает допоздна."
        ],
        [
          "'Where do you live?' he asked me. → He asked me where I lived.",
          "Он спросил меня, где я живу."
        ],
        [
          "'Have you seen my keys?' she asked. → She asked if I had seen her keys.",
          "Она спросила, не видел ли я её ключи."
        ],
        [
          "Tom admitted breaking the window.",
          "Том признался, что разбил окно."
        ],
        [
          "The guide warned us not to feed the animals.",
          "Гид предупредил нас не кормить животных."
        ]
      ],
      vocab: [
        {
          word: "admit",
          translation: "признавать",
          example: "She admitted that she had made a mistake."
        },
        {
          word: "insist on",
          translation: "настаивать на",
          example: "He insisted on paying for dinner."
        },
        {
          word: "warn",
          translation: "предупреждать",
          example: "The sign warned drivers about the icy road."
        },
        {
          word: "deny",
          translation: "отрицать",
          example: "The mayor denied taking the money."
        },
        {
          word: "point out",
          translation: "указать, обратить внимание",
          example: "She pointed out that the deadline had passed."
        },
        {
          word: "announce",
          translation: "объявлять",
          example: "The airline announced that the flight was delayed."
        },
        {
          word: "complain",
          translation: "жаловаться",
          example: "Guests complained that the room was too noisy."
        },
        {
          word: "reassure",
          translation: "успокаивать, заверять",
          example: "The nurse reassured him that it was nothing serious."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "'I am working late,' Ana said. → Ana said that she ___ working late.",
          options: [
            "was",
            "is",
            "has been",
            "will be"
          ],
          answer: 0,
          explanation: "Am/is/are сдвигается на шаг назад: was/were."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "'Where do you live?' he asked me. → He asked me where I ___.",
          options: [
            "lived",
            "do live",
            "live",
            "did live"
          ],
          answer: 0,
          explanation: "В косвенном вопросе нет do/did, а глагол идёт в Past Simple: where I lived."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "'I will call you tomorrow,' Ben said. → Ben said he ___ call me the next day.",
          answers: [
            "would"
          ]
        },
        {
          id: "e4",
          type: "gap",
          prompt: "'Have you seen my keys?' she asked. → She asked if I ___ seen her keys.",
          answers: [
            "had"
          ],
          explanation: "Present Perfect сдвигается в Past Perfect."
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение.",
          answer: "He asked me whether I had finished.",
          distractors: [
            "did",
            "have"
          ]
        },
        {
          id: "e6",
          type: "match",
          prompt: "Сопоставь глагол пересказа и перевод.",
          pairs: [
            [
              "admit",
              "признавать"
            ],
            [
              "suggest",
              "предлагать"
            ],
            [
              "warn",
              "предупреждать"
            ],
            [
              "promise",
              "обещать"
            ],
            [
              "refuse",
              "отказываться"
            ],
            [
              "insist",
              "настаивать"
            ]
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "The manager told us that the meeting had been moved to Thursday.",
          prompt: "When is the meeting now?",
          options: [
            "On Tuesday",
            "On Wednesday",
            "On Thursday",
            "On Friday"
          ],
          answer: 2
        },
        {
          id: "e8",
          type: "dictation",
          audio: "She admitted that she had forgotten the password."
        },
        {
          id: "e9",
          type: "reading",
          title: "After the match",
          passage: "After Saturday's final, our school reporter, Lena, cornered the coach in the corridor. She asked him whether he was disappointed with the result. He said that he was proud of the team, although he admitted that they had played badly in the first half. Lena asked why he had changed the goalkeeper at half-time. The coach explained that the original goalkeeper had hurt his hand, but he added that nobody had told the crowd, so people had probably been confused. Then she wanted to know if he would stay for another season. He laughed and told her that he had not decided yet, but he promised to announce his plans before the summer. When she asked what the team needed most, he pointed out that the students had never really supported them in the way other schools did. He insisted that this was not a complaint; it was simply a fact. He then warned her not to print that part before he had spoken to the captain. Lena nodded politely, switched off her recorder and thought for a moment. She had promised nothing about the headline, and the quote about the crowd was far too good to lose. In the end, she wrote an article titled 'Nobody Cheered Loudly Enough', and the whole school read it by Monday morning.",
          questions: [
            {
              prompt: "Why had the goalkeeper been changed at half-time?",
              options: [
                "He had played badly.",
                "He had injured his hand.",
                "The coach wanted a surprise.",
                "The crowd had asked for it."
              ],
              answer: 1
            },
            {
              prompt: "What had the coach asked Lena not to do?",
              options: [
                "Publish his comments about the crowd before speaking to the captain.",
                "Ask him about next season.",
                "Record the interview.",
                "Mention the goalkeeper."
              ],
              answer: 0
            },
            {
              prompt: "What does the ending suggest about Lena?",
              options: [
                "She followed the coach's warning exactly.",
                "She chose a good story over what the coach had requested.",
                "She forgot about the quote.",
                "She disliked the school team."
              ],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "После said/told/asked время сдвигается назад: am → was, will → would, have done → had done.",
        "В косвенных вопросах прямой порядок слов, без do/did и знака вопроса; общие вопросы — через if/whether.",
        "Точные глаголы пересказа (admit, warn, promise, suggest) заменяют длинные конструкции."
      ]
    },
    {
      id: "b2-u2-l2",
      title: "Who, which, whose: relative clauses",
      topic: "Relative clauses",
      grammarRef: "relative-clauses",
      theory: "**Придаточные определительные** отвечают на вопрос «какой?» и уточняют существительное.\n\n**Слова-связки:**\n\n- **who / that** — для людей: The woman who lives upstairs is a pilot;\n- **which / that** — для вещей: The laptop which broke was new;\n- **whose** — принадлежность: That's the girl whose bike was stolen;\n- **where** — места, **when** — время: the café where we met, the day when I moved.\n\n**Defining (определяющие)** придаточные нужны, чтобы понять, о ком или о чём речь. Запятых нет, можно использовать that. Если местоимение — дополнение, его можно опустить: The book (that) I borrowed was fantastic.\n\n**Non-defining (поясняющие)** добавляют дополнительную информацию. Их выделяют запятыми, использовать that нельзя, а местоимение опускать нельзя: My brother, who lives in Leeds, is a chef. Если убрать такую часть, смысл главного предложения остаётся понятным.\n\n**Сравни:**\n\n- My sister who lives in Spain is a nurse (у меня несколько сестёр, речь об одной из них);\n- My sister, who lives in Spain, is a nurse (сестра одна, и о ней дополнительно сказано).\n\n**Предлоги** обычно стоят в конце в разговорной речи: The man I was talking to. В формальной — перед which/whom: The man to whom I was talking.\n\nПоясняющее придаточное может относиться ко всему предложению: He passed the exam, which surprised everyone.",
      examples: [
        [
          "The woman who lives upstairs is a pilot.",
          "Женщина, которая живёт этажом выше, — пилот."
        ],
        [
          "My brother, who lives in Leeds, is a chef.",
          "Мой брат, который живёт в Лидсе, — повар."
        ],
        [
          "That's the girl whose bike was stolen.",
          "Это девочка, у которой украли велосипед."
        ],
        [
          "The café where we first met has closed down.",
          "Кафе, где мы впервые встретились, закрылось."
        ],
        [
          "He passed the exam, which surprised everyone.",
          "Он сдал экзамен, что всех удивило."
        ]
      ],
      vocab: [
        {
          word: "neighbor",
          translation: "сосед",
          example: "Our neighbor, who works nights, sleeps until noon."
        },
        {
          word: "owner",
          translation: "владелец",
          example: "The owner, whose dog barks all day, apologized."
        },
        {
          word: "tenant",
          translation: "арендатор, жилец",
          example: "The tenant who rented the flat before us left a plant."
        },
        {
          word: "apartment block",
          translation: "многоквартирный дом",
          example: "The apartment block where I live has a tiny garden."
        },
        {
          word: "run into",
          translation: "случайно встретить",
          example: "I ran into a colleague who used to work with me."
        },
        {
          word: "turn out to be",
          translation: "оказаться",
          example: "The noise turned out to be a broken pipe."
        },
        {
          word: "be famous for",
          translation: "быть известным благодаря",
          example: "The town, which is famous for its cheese, is tiny."
        },
        {
          word: "recommend",
          translation: "рекомендовать",
          example: "This is the restaurant that my colleague recommended."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "The woman ___ lives upstairs is a pilot.",
          options: [
            "who",
            "whose",
            "which",
            "where"
          ],
          answer: 0,
          explanation: "Для человека в роли подлежащего: who (или that)."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "My brother, ___ lives in Leeds, is a chef.",
          options: [
            "that",
            "who",
            "which",
            "whose"
          ],
          answer: 1,
          explanation: "В поясняющем придаточном (с запятыми) that использовать нельзя."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "That's the girl ___ bike was stolen last week.",
          answers: [
            "whose"
          ],
          hint: "принадлежность"
        },
        {
          id: "e4",
          type: "gap",
          prompt: "The café ___ we first met has closed down.",
          answers: [
            "where",
            "in which"
          ],
          hint: "место"
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение.",
          answer: "The book that I borrowed was fantastic.",
          distractors: [
            "whose",
            "where"
          ]
        },
        {
          id: "e6",
          type: "match",
          prompt: "Сопоставь слово и его роль.",
          pairs: [
            [
              "who",
              "относится к людям"
            ],
            [
              "which",
              "относится к вещам"
            ],
            [
              "whose",
              "показывает принадлежность"
            ],
            [
              "where",
              "относится к месту"
            ],
            [
              "when",
              "относится ко времени"
            ]
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "My neighbor, who works nights, sleeps until noon.",
          prompt: "What do we learn about the neighbor?",
          options: [
            "He works at night.",
            "He is retired.",
            "He wakes up early.",
            "He lives abroad."
          ],
          answer: 0
        },
        {
          id: "e8",
          type: "dictation",
          audio: "The house where I grew up is gone."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "The person who called you left a message.",
          translation: "Человек, который тебе звонил, оставил сообщение."
        }
      ],
      summary: [
        "Who/that — люди, which/that — вещи, whose — принадлежность, where/when — место и время.",
        "Определяющие придаточные без запятых; поясняющие — с запятыми и без that.",
        "В определяющем придаточном местоимение-дополнение можно опустить: The book I borrowed."
      ]
    }
  ]
};
export default unit;
