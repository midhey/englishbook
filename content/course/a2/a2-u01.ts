import type { Unit } from '../../schema';

const unit: Unit = {
  id: "a2-u1",
  title: "Right now and yesterday",
  description: "Что происходит сейчас, что происходит обычно и что случилось вчера.",
  lessons: [
    {
      id: "a2-u1-l1",
      title: "Now or every day?",
      topic: "Present Continuous vs Present Simple",
      grammarRef: "present-continuous",
      theory: "Мы используем **Present Simple**, когда говорим о привычках, расписании и фактах: что происходит обычно. Мы используем **Present Continuous**, когда говорим о том, что происходит прямо сейчас или в этот период времени.\n\n**Present Continuous** = am / is / are + глагол с -ing:\n\n- I am cooking. — Я готовлю (сейчас).\n- She is not working today. — Она сегодня не работает.\n- Are they waiting for us? — Они нас ждут?\n\nСлова-подсказки для Present Simple: **always, usually, every day, often, never**. Для Present Continuous: **now, at the moment, today, right now, Look!, Listen!**\n\nОбрати внимание: глаголы состояния (**know, like, want, need, love**) обычно не используются в Continuous. Мы говорим «I know the answer», а не «I am knowing».\n\nПравописание: write → writing (убираем -e), sit → sitting (удваиваем согласную), play → playing.",
      examples: [
        [
          "Mia usually drinks tea, but today she is drinking coffee.",
          "Мия обычно пьёт чай, но сегодня она пьёт кофе."
        ],
        [
          "I am waiting for the bus right now.",
          "Я жду автобус прямо сейчас."
        ],
        [
          "We play football every Sunday.",
          "Мы играем в футбол каждое воскресенье."
        ],
        [
          "Look! It is snowing.",
          "Смотри! Идёт снег."
        ],
        [
          "He does not like spicy food.",
          "Он не любит острую еду."
        ]
      ],
      vocab: [
        {
          word: "at the moment",
          translation: "в данный момент",
          example: "My brother is sleeping at the moment."
        },
        {
          word: "usually",
          translation: "обычно",
          example: "I usually get up at seven."
        },
        {
          word: "wait for",
          translation: "ждать",
          example: "We are waiting for the train."
        },
        {
          word: "neighbor",
          translation: "сосед",
          example: "My neighbor is painting his fence."
        },
        {
          word: "rain",
          translation: "идти (о дожде); дождь",
          example: "It is raining, so take an umbrella."
        },
        {
          word: "busy",
          translation: "занятой",
          example: "I cannot talk now, I am busy."
        },
        {
          word: "repair",
          translation: "чинить",
          example: "Dad is repairing the old bike."
        },
        {
          word: "sometimes",
          translation: "иногда",
          example: "Sometimes we eat dinner in the garden."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Look! The baby ___.",
          options: [
            "sleeps",
            "is sleeping",
            "sleep"
          ],
          answer: 1,
          explanation: "Look! — это подсказка: действие происходит прямо сейчас."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "My sister ___ to work by bus every day.",
          options: [
            "is going",
            "go",
            "goes"
          ],
          answer: 2,
          explanation: "Every day — привычка, значит Present Simple. С she добавляем -es."
        },
        {
          id: "e3",
          type: "match",
          prompt: "Сопоставь слова-подсказки с переводом.",
          pairs: [
            [
              "right now",
              "прямо сейчас"
            ],
            [
              "every day",
              "каждый день"
            ],
            [
              "at the moment",
              "в данный момент"
            ],
            [
              "usually",
              "обычно"
            ]
          ]
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Listen! The neighbors ___ loud music.",
          answers: [
            "are playing"
          ],
          hint: "play",
          explanation: "Listen! — действие идёт сейчас: are + playing."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Tom ___ coffee in the morning, but he likes tea in the evening.",
          answers: [
            "drinks"
          ],
          hint: "drink",
          explanation: "Привычка: Present Simple, к he добавляем -s."
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери предложение.",
          answer: "They are not watching TV now.",
          distractors: [
            "does"
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "Hello, Anna. I am at the park with my dog. It is sunny, and we are walking by the lake.",
          prompt: "Where is the speaker now?",
          options: [
            "At home",
            "At the park",
            "At school"
          ],
          answer: 1
        },
        {
          id: "e8",
          type: "dictation",
          audio: "My father is repairing the car."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "I usually walk, but today I am driving.",
          translation: "Обычно я хожу пешком, но сегодня я за рулём."
        }
      ],
      summary: [
        "Present Simple — привычки и факты: always, usually, every day.",
        "Present Continuous (am/is/are + -ing) — то, что происходит сейчас: now, at the moment, Look!",
        "Глаголы like, know, want, need обычно не ставим в Continuous."
      ]
    },
    {
      id: "a2-u1-l2",
      title: "What did you do yesterday?",
      topic: "Past Simple",
      grammarRef: "past-simple",
      theory: "**Past Simple** — это простое прошедшее время. Оно рассказывает о законченных действиях в прошлом: вчера, на прошлой неделе, два года назад.\n\n**Правильные глаголы** получают окончание **-ed**: walk → walked, clean → cleaned. Если глагол оканчивается на -e, добавляем только -d (like → liked). Если на согласную + y, меняем y на i (study → studied).\n\n**Неправильные глаголы** нужно запомнить: go → went, see → saw, buy → bought, eat → ate, have → had, make → made.\n\nОтрицание и вопрос строятся с помощью **did** — и тогда основной глагол возвращается в начальную форму:\n\n- I did not (didn't) call him.\n- Did you see the film? — Yes, I did.\n\nСлова-подсказки: **yesterday, last night, last week, two days ago, in 2019**.\n\nГлагол **to be** в прошлом — **was / were**, и там did не нужен: I was tired. Were you at home?",
      examples: [
        [
          "Yesterday I cleaned my room and watched a film.",
          "Вчера я убрался в комнате и посмотрел фильм."
        ],
        [
          "We went to the market two days ago.",
          "Мы ходили на рынок два дня назад."
        ],
        [
          "She did not buy the red jacket.",
          "Она не купила красную куртку."
        ],
        [
          "Did you see Max last night?",
          "Ты видел Макса вчера вечером?"
        ],
        [
          "The test was easy.",
          "Тест был лёгким."
        ]
      ],
      vocab: [
        {
          word: "yesterday",
          translation: "вчера",
          example: "Yesterday we visited my grandmother."
        },
        {
          word: "ago",
          translation: "тому назад",
          example: "I moved here three years ago."
        },
        {
          word: "last night",
          translation: "прошлой ночью, вчера вечером",
          example: "I slept badly last night."
        },
        {
          word: "visit",
          translation: "навещать, посещать",
          example: "They visited a small museum in the town."
        },
        {
          word: "lose",
          translation: "терять",
          example: "He lost his keys on the way home."
        },
        {
          word: "forget",
          translation: "забывать",
          example: "I forgot my umbrella at the cafe."
        },
        {
          word: "finish",
          translation: "заканчивать",
          example: "She finished her homework before dinner."
        },
        {
          word: "weekend",
          translation: "выходные",
          example: "We had a quiet weekend at home."
        },
        {
          word: "invite",
          translation: "приглашать",
          example: "Lena invited us to her birthday party."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "We ___ a great film last Friday.",
          options: [
            "see",
            "saw",
            "seen"
          ],
          answer: 1,
          explanation: "See — неправильный глагол: see → saw."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "She ___ study for the exam yesterday.",
          options: [
            "did not",
            "was not",
            "does not"
          ],
          answer: 0,
          explanation: "Отрицание в Past Simple: did not + глагол в начальной форме."
        },
        {
          id: "e3",
          type: "match",
          prompt: "Найди форму прошедшего времени.",
          pairs: [
            [
              "go",
              "went"
            ],
            [
              "buy",
              "bought"
            ],
            [
              "eat",
              "ate"
            ],
            [
              "study",
              "studied"
            ],
            [
              "make",
              "made"
            ]
          ]
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Last weekend my friends ___ me to a picnic.",
          answers: [
            "invited"
          ],
          hint: "invite",
          explanation: "Правильный глагол на -e: добавляем только -d."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Did you ___ the keys on the table?",
          answers: [
            "leave"
          ],
          hint: "leave",
          explanation: "После did глагол возвращается в начальную форму."
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери вопрос.",
          answer: "Did you finish your work yesterday?",
          distractors: [
            "finished"
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "Last Saturday I got up late. Then I cleaned the kitchen and called my aunt. In the evening, I went to the cinema with Pete.",
          prompt: "What did the speaker do in the evening?",
          options: [
            "Cleaned the kitchen",
            "Called an aunt",
            "Went to the cinema"
          ],
          answer: 2
        },
        {
          id: "e8",
          type: "dictation",
          audio: "We did not see the sign."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "I forgot my phone at home yesterday.",
          translation: "Вчера я забыл телефон дома."
        },
        {
          id: "e10",
          type: "reading",
          title: "A rainy Sunday",
          passage: "Last Sunday it rained all day, so Nora stayed at home. In the morning she made pancakes for her little brother, and they ate them with honey. Then she cleaned the living room and found an old photo album under the sofa. She looked at the pictures for an hour. In one photo, her grandfather stood next to a very small blue car. Nora called him and asked about it. He laughed and said that he bought that car in 1985 and drove it for ten years. In the afternoon, Nora wrote a long letter to her friend in Canada. She did not go out, but she did not feel bored. In the evening, the rain stopped, and she walked to the mailbox with her letter.",
          questions: [
            {
              prompt: "Why did Nora stay at home?",
              options: [
                "She was ill.",
                "It rained all day.",
                "She had a test."
              ],
              answer: 1
            },
            {
              prompt: "What did Nora find under the sofa?",
              options: [
                "A photo album",
                "A blue car",
                "A letter"
              ],
              answer: 0
            },
            {
              prompt: "What did Nora do in the evening?",
              options: [
                "She called her grandfather.",
                "She made pancakes.",
                "She took her letter to the mailbox."
              ],
              answer: 2
            }
          ]
        }
      ],
      summary: [
        "Правильные глаголы: + -ed (walked, liked, studied). Неправильные — выучить (go → went).",
        "Вопрос и отрицание: did / did not + начальная форма глагола.",
        "Подсказки: yesterday, last week, ago. Глагол to be: was / were."
      ]
    }
  ]
};
export default unit;
