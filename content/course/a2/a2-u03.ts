import type { Unit } from '../../schema';

const unit: Unit = {
  id: "a2-u3",
  title: "Plans",
  description: "Говорим о планах, договорённостях и поездках.",
  lessons: [
    {
      id: "a2-u3-l1",
      title: "Going to, will or now-plans?",
      topic: "Future forms",
      grammarRef: "future-forms",
      theory: "В английском есть несколько способов говорить о будущем. На уровне A2 нужны три.\n\n**1. be going to + глагол** — план или намерение, которое мы уже решили:\n\n- I am going to learn French this year.\n- They are going to move in May.\n\nТакже going to используем, когда по признакам ясно, что случится: Look at the clouds! It is going to rain.\n\n**2. will + глагол** — решение в момент речи, обещание, предложение помощи, предположение:\n\n- It is cold. I will close the window.\n- I will call you tomorrow, I promise.\n\n**3. Present Continuous** — договорённость, которая уже назначена (время и место известны):\n\n- I am meeting Kate at six. (Мы уже договорились.)\n- We are flying to Rome on Friday.\n\nОтрицание: will not (won't), am/is/are not going to. Слова-подсказки: **tomorrow, next week, soon, tonight, in two days**.",
      examples: [
        [
          "I am going to paint my room this weekend.",
          "Я собираюсь покрасить комнату на выходных."
        ],
        [
          "Wait a second, I will help you with that bag.",
          "Секунду, я помогу тебе с этой сумкой."
        ],
        [
          "We are visiting my uncle on Saturday.",
          "Мы едем к моему дяде в субботу (договорились)."
        ],
        [
          "Look out! You are going to fall!",
          "Осторожно! Ты сейчас упадёшь!"
        ],
        [
          "I will not forget your birthday.",
          "Я не забуду о твоём дне рождения."
        ]
      ],
      vocab: [
        {
          word: "plan",
          translation: "план; планировать",
          example: "What is your plan for tonight?"
        },
        {
          word: "tomorrow",
          translation: "завтра",
          example: "I have a dentist appointment tomorrow."
        },
        {
          word: "next week",
          translation: "на следующей неделе",
          example: "Our new neighbors move in next week."
        },
        {
          word: "promise",
          translation: "обещать; обещание",
          example: "I promise I will be on time."
        },
        {
          word: "appointment",
          translation: "встреча, запись (к врачу)",
          example: "She has an appointment at ten o'clock."
        },
        {
          word: "maybe",
          translation: "может быть",
          example: "Maybe we will walk to the park later."
        },
        {
          word: "decide",
          translation: "решать",
          example: "We decided to stay at home."
        },
        {
          word: "soon",
          translation: "скоро",
          example: "The movie starts soon."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Look at that big wave! We ___ wet.",
          options: [
            "are going to get",
            "will not get",
            "get"
          ],
          answer: 0,
          explanation: "Видим признаки, что это случится — going to."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "\"I do not have a pen.\" — \"Here, I ___ you mine.\"",
          options: [
            "am lending",
            "will lend",
            "lend"
          ],
          answer: 1,
          explanation: "Решение в момент речи — will."
        },
        {
          id: "e3",
          type: "match",
          prompt: "Сопоставь ситуацию и форму.",
          pairs: [
            [
              "a plan you made last week",
              "be going to"
            ],
            [
              "an offer to help right now",
              "will"
            ],
            [
              "a meeting at 6 p.m. you arranged",
              "Present Continuous"
            ]
          ]
        },
        {
          id: "e4",
          type: "gap",
          prompt: "My cousin ___ going to study medicine next year.",
          answers: [
            "is"
          ],
          explanation: "He/she/it → is going to."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "I am sure you ___ like this film. It is very funny.",
          answers: [
            "will"
          ],
          explanation: "Предположение о будущем — will."
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери предложение.",
          answer: "We are going to visit our grandparents tomorrow.",
          distractors: [
            "will"
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "Next week is going to be busy. On Monday I am meeting my boss, on Wednesday I have a dentist appointment, and on Friday I am flying to Berlin.",
          prompt: "What is the speaker doing on Friday?",
          options: [
            "Meeting the boss",
            "Going to the dentist",
            "Flying to Berlin"
          ],
          answer: 2
        },
        {
          id: "e8",
          type: "dictation",
          audio: "I will call you tomorrow, I promise."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "We are meeting at the station at six.",
          translation: "Мы встречаемся на вокзале в шесть."
        }
      ],
      summary: [
        "Be going to — заранее принятое решение или очевидный прогноз.",
        "Will — решение в момент речи, обещание, предложение помощи.",
        "Present Continuous + время — уже назначенная встреча или поездка."
      ]
    },
    {
      id: "a2-u3-l2",
      title: "Ready for the trip",
      topic: "Travel vocabulary and plans",
      grammarRef: "future-forms",
      theory: "Когда мы готовимся к поездке, нам нужны слова о билетах, транспорте и отелях и несколько готовых фраз.\n\nПолезные глаголы поездки: **book** (бронировать), **pack** (собирать вещи), **check in** (регистрироваться), **arrive** (прибывать), **leave** (уезжать), **miss** (опоздать на транспорт).\n\nЧасто мы говорим о планах так:\n\n- We are going to **book** a hotel near the beach.\n- My flight **leaves** at nine. (Расписание — Present Simple.)\n- I am **packing** tonight.\n\nОбрати внимание: для расписаний транспорта (поезд, самолёт, сеанс в кино) англичане часто используют **Present Simple**, даже если речь о будущем: The train leaves at 7:15.\n\nПредлоги: **by** train / bus / plane, но **on** foot; **at** the airport / the station; **in** a hotel.\n\nВопросы в поездке: «What time does the bus leave?», «Where can I buy a ticket?», «How long is the flight?»",
      examples: [
        [
          "We are going to book a room for three nights.",
          "Мы собираемся забронировать номер на три ночи."
        ],
        [
          "The train leaves at 7:15 tomorrow.",
          "Поезд отправляется завтра в 7:15."
        ],
        [
          "I am packing my suitcase tonight.",
          "Сегодня вечером я собираю чемодан."
        ],
        [
          "Where can I buy a ticket to the museum?",
          "Где можно купить билет в музей?"
        ],
        [
          "We travel by train because it is relaxing.",
          "Мы едем на поезде, потому что это расслабляет."
        ]
      ],
      vocab: [
        {
          word: "ticket",
          translation: "билет",
          example: "I have already bought the train ticket."
        },
        {
          word: "luggage",
          translation: "багаж",
          example: "Your luggage is too heavy."
        },
        {
          word: "passport",
          translation: "паспорт (заграничный)",
          example: "Do not forget your passport at home."
        },
        {
          word: "book a hotel",
          translation: "забронировать отель",
          example: "We booked a hotel near the old town."
        },
        {
          word: "departure",
          translation: "отправление",
          example: "The departure time is 6:40 a.m."
        },
        {
          word: "arrive",
          translation: "прибывать",
          example: "The bus arrives at noon."
        },
        {
          word: "pack",
          translation: "собирать вещи",
          example: "I will pack my bag in the morning."
        },
        {
          word: "delay",
          translation: "задержка",
          example: "There is a one-hour delay because of the fog."
        },
        {
          word: "sightseeing",
          translation: "осмотр достопримечательностей",
          example: "We are going sightseeing on the first day."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "You need this document to fly to another country.",
          options: [
            "a receipt",
            "a passport",
            "a menu"
          ],
          answer: 1
        },
        {
          id: "e2",
          type: "choice",
          prompt: "The train ___ at 9:30 tomorrow morning.",
          options: [
            "leaves",
            "is leaving to",
            "will leaves"
          ],
          answer: 0,
          explanation: "Расписание транспорта — Present Simple."
        },
        {
          id: "e3",
          type: "match",
          prompt: "Сопоставь слова и переводы.",
          pairs: [
            [
              "luggage",
              "багаж"
            ],
            [
              "ticket",
              "билет"
            ],
            [
              "delay",
              "задержка"
            ],
            [
              "arrive",
              "прибывать"
            ],
            [
              "sightseeing",
              "осмотр достопримечательностей"
            ]
          ]
        },
        {
          id: "e4",
          type: "gap",
          prompt: "We are going to ___ a hotel near the beach.",
          answers: [
            "book"
          ],
          hint: "забронировать"
        },
        {
          id: "e5",
          type: "gap",
          prompt: "We usually travel ___ train because it is comfortable.",
          answers: [
            "by"
          ],
          explanation: "By train / by bus / by plane."
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери вопрос.",
          answer: "What time does the bus leave?",
          distractors: [
            "will"
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "Attention, please. Flight twenty-two to Madrid has a delay of forty minutes. The new departure time is a quarter past six.",
          prompt: "What is the new departure time?",
          options: [
            "6:15",
            "6:40",
            "2:40"
          ],
          answer: 0
        },
        {
          id: "e8",
          type: "dictation",
          audio: "Do not forget your passport and tickets."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "Where can I buy a ticket to the museum?",
          translation: "Где можно купить билет в музей?"
        },
        {
          id: "e10",
          type: "reading",
          title: "A trip to the sea",
          passage: "Next month Lisa and her husband Dan are going to travel to a small town by the sea. They have already booked a cozy hotel near the beach for five nights. Their train leaves at 8:20 on Friday morning, so they are going to get up very early. Lisa is packing a big bag with swimsuits, sunscreen, and two books, but Dan thinks she is taking too much luggage. On the first day, they are going to go sightseeing in the old part of the town. Then, on Saturday, they are meeting Dan's friend Jack, who lives there. Jack promised that he will show them the best fish restaurant. The weather forecast says it will be sunny all week, so Lisa is very happy. She hopes that the trip will be quiet and relaxing.",
          questions: [
            {
              prompt: "How long are Lisa and Dan going to stay at the hotel?",
              options: [
                "Three nights",
                "Five nights",
                "Seven nights"
              ],
              answer: 1
            },
            {
              prompt: "When does their train leave?",
              options: [
                "At 8:20 on Friday",
                "At 8:20 on Saturday",
                "At 2:00 on Friday"
              ],
              answer: 0
            },
            {
              prompt: "What will Jack show them?",
              options: [
                "The old part of the town",
                "The best fish restaurant",
                "His new hotel"
              ],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Слова поездки: ticket, passport, luggage, book, pack, arrive, delay.",
        "Расписание транспорта — Present Simple (The train leaves at 8:20).",
        "By train / bus / plane, но on foot; at the station; in a hotel."
      ]
    }
  ]
};
export default unit;
