import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b2-u1",
  title: "Stories",
  description: "Past Perfect, повествовательные времена и слова-связки, чтобы твой рассказ звучал живо и логично.",
  lessons: [
    {
      id: "b2-u1-l1",
      title: "Before it happened: Past Perfect",
      topic: "Past Perfect",
      grammarRef: "past-perfect",
      theory: "**Past Perfect** показывает действие, которое произошло раньше другого прошлого действия или раньше определённого момента в прошлом. Это «прошлое в прошлом».\n\n**Форма:** had + причастие прошедшего времени (V3). Для всех лиц одинаково: I had left, she had left, they had left. Отрицание: had not (hadn't) + V3. Вопрос: Had + подлежащее + V3?\n\nКогда его использовать:\n\n- чтобы показать порядок событий: сначала одно, потом другое («Когда я пришёл, фильм уже начался»);\n- чтобы объяснить причину прошлой ситуации: «Он был уставшим, потому что не спал всю ночь»;\n- после when, by the time, before, after, as soon as, когда нужно подчеркнуть, что одно действие закончилось раньше другого;\n- с already, just, never, ever, yet — так же, как в Present Perfect, но в прошлом.\n\n**Важно:** если события идут строго друг за другом и порядок очевиден из слов after или before, Past Simple тоже допустим: After she finished, she left. Но Past Perfect делает связь яснее.\n\nНе ставь Past Perfect там, где второго прошлого действия или момента нет. Просто рассказ о прошлом — это Past Simple. И помни: Past Perfect нужен не «для красоты», а когда ты хочешь прояснить, что было раньше.\n\nМаленький совет: представь две точки на линии времени. Какая из них раньше — для той и нужен had + V3.",
      examples: [
        [
          "By the time we reached the station, the train had left.",
          "Когда мы добрались до станции, поезд уже ушёл."
        ],
        [
          "I realized I had left my wallet at the office.",
          "Я понял, что оставил кошелёк в офисе."
        ],
        [
          "She had never seen snow before she moved to Oslo.",
          "Она никогда не видела снега до переезда в Осло."
        ],
        [
          "Had you met him before the conference?",
          "Ты встречался с ним до конференции?"
        ],
        [
          "They hadn't eaten all day, so they were starving.",
          "Они ничего не ели весь день, поэтому ужасно проголодались."
        ]
      ],
      vocab: [
        {
          word: "set off",
          translation: "отправляться в путь",
          example: "We set off at dawn to avoid the traffic."
        },
        {
          word: "run out of",
          translation: "у кого-то закончился (запас)",
          example: "The driver had run out of fuel in the middle of nowhere."
        },
        {
          word: "fall behind schedule",
          translation: "отставать от графика",
          example: "The project had fallen behind schedule after the storm."
        },
        {
          word: "turn out",
          translation: "оказаться",
          example: "The shortcut turned out to be much longer."
        },
        {
          word: "by the time",
          translation: "к тому времени как",
          example: "By the time he apologized, I had stopped caring."
        },
        {
          word: "make it",
          translation: "успеть, добраться",
          example: "We barely made it to the gate before it closed."
        },
        {
          word: "in the end",
          translation: "в конце концов",
          example: "In the end, nobody remembered who had started the argument."
        },
        {
          word: "overslept",
          translation: "проспал(а)",
          example: "I had overslept, so I skipped breakfast."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "When Dana got to the cinema, the film ___ already started.",
          options: [
            "had",
            "has",
            "was",
            "did"
          ],
          answer: 0,
          explanation: "Фильм начался раньше, чем Дана пришла: нужен Past Perfect (had started)."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which sentence explains the reason correctly?",
          options: [
            "I didn't recognize him because he has changed a lot.",
            "I didn't recognize him because he had changed a lot.",
            "I didn't recognize him because he was change a lot.",
            "I didn't recognize him because he changing a lot."
          ],
          answer: 1,
          explanation: "Изменения произошли раньше момента, когда ты его не узнал, поэтому had changed."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "By the time the guests arrived, Mia ___ cooking and was relaxing on the sofa.",
          hint: "finish",
          answers: [
            "had finished"
          ],
          explanation: "Готовка закончилась раньше прихода гостей: had + finished."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "We missed the start of the concert because we ___ the wrong bus.",
          hint: "take",
          answers: [
            "had taken"
          ],
          explanation: "Take — неправильный глагол: take, took, taken."
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение.",
          answer: "She had never flown before that trip.",
          distractors: [
            "has",
            "fly"
          ]
        },
        {
          id: "e6",
          type: "match",
          prompt: "Сопоставь выражение и перевод.",
          pairs: [
            [
              "set off",
              "отправляться в путь"
            ],
            [
              "run out of",
              "у кого-то закончилось"
            ],
            [
              "turn out",
              "оказаться"
            ],
            [
              "make it",
              "успеть добраться"
            ],
            [
              "by the time",
              "к тому времени как"
            ]
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "When Tom opened the door, the cat had already eaten his dinner.",
          prompt: "What had happened before Tom opened the door?",
          options: [
            "The cat had eaten Tom's dinner.",
            "Tom had fed the cat.",
            "The cat had run away.",
            "Tom had cooked dinner."
          ],
          answer: 0
        },
        {
          id: "e8",
          type: "dictation",
          audio: "They had already left when I called."
        },
        {
          id: "e9",
          type: "reading",
          title: "The last ferry",
          passage: "Marta had planned the trip for months. She had booked a cabin on a small island, packed light, and downloaded every map she could find. But on the morning of her departure, everything started to go wrong. Her alarm had not gone off because her phone had run out of battery during the night, and by the time she woke up, the bus to the port had already left. She called a taxi, which got stuck in traffic after an accident had closed the main road. When she finally reached the harbor, the ticket office was empty. An old man who was repairing a rope told her that the last ferry of the day had departed twenty minutes earlier. Marta sat down on her suitcase, close to tears. Then the man smiled and said that his nephew had a fishing boat and was planning to cross the strait at sunset. He did not promise anything, but he made a phone call. Two hours later, Marta was sitting between boxes of fish and bright orange life jackets, watching the lights of the island grow bigger. She had missed the ferry, and she arrived tired and smelling of the sea. Yet later she admitted that the crossing had been the best part of the whole holiday. Nobody on a big ferry, she said, would ever have given her a story like that one.",
          questions: [
            {
              prompt: "Why did the alarm not go off?",
              options: [
                "Marta had forgotten to set it.",
                "The phone battery had died.",
                "Marta had turned it off.",
                "The phone had broken."
              ],
              answer: 1
            },
            {
              prompt: "Why was the ticket office empty when Marta arrived?",
              options: [
                "It was a public holiday.",
                "The old man had closed it.",
                "The last ferry had already gone, so nobody was working there.",
                "There were no tickets left."
              ],
              answer: 2
            },
            {
              prompt: "What can we infer about how Marta felt about the trip afterwards?",
              options: [
                "She regretted missing the ferry.",
                "She was angry with the old man.",
                "She decided never to travel again.",
                "She valued the unexpected experience more than the ordinary journey."
              ],
              answer: 3
            }
          ]
        }
      ],
      summary: [
        "Past Perfect = had + V3: действие раньше другого прошлого действия.",
        "Нужны две точки в прошлом: без второй точки хватит Past Simple.",
        "Типичные сигналы: by the time, before, already, never… before."
      ]
    },
    {
      id: "b2-u1-l2",
      title: "Telling a story: narrative tenses and linking words",
      topic: "Narrative tenses and linking words",
      grammarRef: "past-continuous",
      theory: "Хороший рассказ в прошлом обычно держится на трёх временах, и у каждого своя роль.\n\n- **Past Simple** — главные события, цепочка действий: She opened the door and saw a letter.\n- **Past Continuous** — фон и действие в процессе, которое прервали: It was raining, and I was walking home when my phone rang.\n- **Past Perfect** — то, что случилось ещё раньше: I had forgotten my umbrella.\n\nПодумай так: Past Simple двигает сюжет вперёд, Past Continuous рисует декорации, Past Perfect — флешбэк.\n\n**Слова-связки** помогают слушателю не потеряться:\n\n- порядок: first, then, after that, eventually, in the end;\n- одновременность: while, as, meanwhile;\n- внезапность: suddenly, all of a sudden;\n- контраст: although, even though (+ подлежащее и глагол), despite и in spite of (+ существительное или -ing), however и nevertheless (отдельное предложение, после них запятая).\n\n**Типичная ошибка:** although и despite нельзя соединять с but в том же предложении. Правильно: Although it was late, we kept walking. Неправильно: Although it was late, but we kept walking.\n\nЕщё один совет: when обычно идёт с коротким действием (when the phone rang), а while и as — с длинным (while I was cooking). Пробуй рассказать о своём вчерашнем дне, используя хотя бы три разные связки.",
      examples: [
        [
          "I was walking home when it started to rain.",
          "Я шёл домой, когда начался дождь."
        ],
        [
          "Despite the heavy rain, the match went ahead.",
          "Несмотря на сильный дождь, матч состоялся."
        ],
        [
          "Although we had planned everything, something went wrong.",
          "Хотя мы всё спланировали, что-то пошло не так."
        ],
        [
          "While Ana was packing, her brother was looking for the tickets.",
          "Пока Ана собирала вещи, её брат искал билеты."
        ],
        [
          "We argued for an hour. Eventually, we agreed to share the cost.",
          "Мы спорили час. В конце концов, мы согласились разделить расходы."
        ]
      ],
      vocab: [
        {
          word: "all of a sudden",
          translation: "внезапно",
          example: "All of a sudden, the music stopped."
        },
        {
          word: "eventually",
          translation: "в итоге, со временем",
          example: "Eventually, the engine started again."
        },
        {
          word: "meanwhile",
          translation: "тем временем",
          example: "Meanwhile, the kids were building a fort in the garden."
        },
        {
          word: "nevertheless",
          translation: "тем не менее",
          example: "It was risky. Nevertheless, we went ahead."
        },
        {
          word: "as soon as",
          translation: "как только",
          example: "As soon as she saw him, she burst out laughing."
        },
        {
          word: "in spite of",
          translation: "несмотря на",
          example: "In spite of the delay, we enjoyed the trip."
        },
        {
          word: "turn up",
          translation: "появиться, прийти",
          example: "Nobody expected him to turn up so late."
        },
        {
          word: "gradually",
          translation: "постепенно",
          example: "Gradually, the noise in the hall died down."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "I was walking home ___ it started to rain.",
          options: [
            "while",
            "when",
            "during",
            "although"
          ],
          answer: 1,
          explanation: "When вводит короткое прервавшее действие (it started to rain)."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "___ the heavy rain, the match went ahead.",
          options: [
            "Despite",
            "Although",
            "However",
            "Because"
          ],
          answer: 0,
          explanation: "Despite + существительное (the heavy rain). После although нужно целое предложение."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "She was very tired. ___, she stayed up to finish the report.",
          answers: [
            "however",
            "nevertheless"
          ],
          hint: "контраст, отдельное предложение"
        },
        {
          id: "e4",
          type: "gap",
          prompt: "___ we were setting the table, Leo was burning the sauce.",
          answers: [
            "while",
            "as"
          ],
          hint: "одновременные действия"
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение.",
          answer: "Although it was late, we kept walking.",
          distractors: [
            "despite",
            "but"
          ]
        },
        {
          id: "e6",
          type: "match",
          prompt: "Сопоставь слово-связку и перевод.",
          pairs: [
            [
              "although",
              "хотя"
            ],
            [
              "however",
              "однако"
            ],
            [
              "meanwhile",
              "тем временем"
            ],
            [
              "eventually",
              "в конце концов"
            ],
            [
              "as soon as",
              "как только"
            ],
            [
              "in spite of",
              "несмотря на"
            ]
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "I was cooking dinner when the lights went out, so I finished by candlelight.",
          prompt: "What was the speaker doing when the lights went out?",
          options: [
            "Reading a book",
            "Cooking dinner",
            "Lighting candles",
            "Watching a film"
          ],
          answer: 1
        },
        {
          id: "e8",
          type: "dictation",
          audio: "Although we had planned everything, it rained."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "Suddenly the door opened and everyone fell silent.",
          translation: "Внезапно дверь открылась, и все замолчали."
        }
      ],
      summary: [
        "Past Simple двигает сюжет, Past Continuous рисует фон, Past Perfect показывает «что было раньше».",
        "Although + предложение, despite + существительное или -ing; but рядом с although не нужен.",
        "Связки first, then, eventually, meanwhile делают рассказ понятным и плавным."
      ]
    }
  ]
};
export default unit;
