import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b1-u2",
  title: "What if",
  description: "Говорим о возможном и невозможном, даём советы и обсуждаем правила: условные предложения и модальные глаголы.",
  lessons: [
    {
      id: "b1-u2-l1",
      title: "If it rains... First and second conditionals",
      topic: "First and second conditionals",
      grammarRef: "conditionals",
      theory: "Условные предложения состоят из двух частей: условие (**if**) и результат.\n\n**First conditional** — реальная ситуация, которая вполне может случиться в будущем:\n\n- **If** + present simple, **will** + глагол\n- If it **rains** tomorrow, we **will stay** at home.\n\nВажно: после *if* не ставим will, даже если речь о будущем.\n\n**Second conditional** — воображаемая или маловероятная ситуация в настоящем или будущем:\n\n- **If** + past simple, **would** + глагол\n- If I **had** more time, I **would take** a language course.\n\nЗдесь past simple не говорит о прошлом, это просто «грамматика нереальности». Поэтому в second conditional говорят **If I were you** (а не *was*), когда даёшь совет.\n\nЕсли условие стоит в начале, после него ставится запятая. Если главная часть идёт первой, запятая не нужна: *I would buy a boat if I won the lottery.*\n\nСлово **unless** значит «если только не»: *Unless you hurry, you will miss the train.*\n\nПопробуй сначала спросить себя: «Это реально или просто фантазия?» Ответ подскажет, какую форму выбрать.",
      examples: [
        [
          "If the weather is good, we will have a picnic.",
          "Если погода будет хорошей, мы устроим пикник."
        ],
        [
          "I will call you if I am late.",
          "Я позвоню тебе, если опоздаю."
        ],
        [
          "If I had a garden, I would grow tomatoes.",
          "Если бы у меня был сад, я бы выращивал помидоры."
        ],
        [
          "What would you do if you were the boss?",
          "Что бы ты сделал, если бы был начальником?"
        ],
        [
          "Unless you hurry, you will miss the train.",
          "Если ты не поторопишься, то опоздаешь на поезд."
        ]
      ],
      vocab: [
        {
          word: "unless",
          translation: "если только не",
          example: "We will go out unless it snows."
        },
        {
          word: "probably",
          translation: "вероятно",
          example: "I will probably be late."
        },
        {
          word: "lottery",
          translation: "лотерея",
          example: "He bought a lottery ticket for fun."
        },
        {
          word: "deadline",
          translation: "крайний срок",
          example: "The deadline is next Monday."
        },
        {
          word: "afford",
          translation: "позволить себе (по деньгам)",
          example: "I can't afford a new laptop."
        },
        {
          word: "cancel",
          translation: "отменять",
          example: "They cancelled the concert because of the storm."
        },
        {
          word: "forecast",
          translation: "прогноз",
          example: "The forecast says it will be sunny."
        },
        {
          word: "raise",
          translation: "повышение зарплаты",
          example: "She asked her boss for a raise."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "If it rains tomorrow, we ___ at home.",
          options: [
            "stay",
            "will stay",
            "would stay"
          ],
          answer: 1,
          explanation: "Реальная ситуация: if + present simple, will + глагол."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "If I had more free time, I ___ a language course.",
          options: [
            "will take",
            "would take",
            "took"
          ],
          answer: 1,
          explanation: "Воображаемая ситуация: if + past simple, would + глагол."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "If you ___ hard, you will pass the exam.",
          answers: [
            "study",
            "work"
          ],
          hint: "present simple"
        },
        {
          id: "e4",
          type: "gap",
          prompt: "If she ___ a car, she would drive to work.",
          answers: [
            "had"
          ],
          hint: "past simple от have"
        },
        {
          id: "e5",
          type: "match",
          prompt: "Подбери перевод.",
          pairs: [
            [
              "unless",
              "если только не"
            ],
            [
              "deadline",
              "крайний срок"
            ],
            [
              "afford",
              "позволить себе"
            ],
            [
              "forecast",
              "прогноз"
            ],
            [
              "cancel",
              "отменять"
            ]
          ]
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери предложение.",
          answer: "I would buy a boat if I won the lottery.",
          distractors: [
            "will"
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "Anna: Are you coming to the picnic on Saturday? Tom: If the weather is good, I will come. If it rains, I will stay home and finish my project.",
          prompt: "What will Tom do if it rains?",
          options: [
            "Come to the picnic anyway",
            "Stay home and work",
            "Go to the cinema"
          ],
          answer: 1
        },
        {
          id: "e8",
          type: "dictation",
          audio: "I will call you if I am late."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "What would you do if you were rich?",
          translation: "Что бы ты делал, если бы был богат?"
        },
        {
          id: "e10",
          type: "reading",
          title: "Lena's decision",
          passage: "Lena has lived in a small town all her life, and now she has a choice to make. A software company in Berlin has offered her a job. The salary is much higher than her current one, and she would learn a lot from her new colleagues. However, she would have to leave her family and friends. \"If I take the job, I will have to find a flat quickly,\" she told her sister. \"And if I stay, I will probably wonder about it for years.\" Her sister gave her some advice. \"If I were you, I would visit Berlin first. You can talk to the team and see the city. Unless you try, you won't know.\" Lena liked the idea. She is going to fly there next week for two days. If she feels at home, she will accept the offer. If she doesn't, she will stay and ask her boss for a raise instead. \"Either way, I will know I chose carefully,\" she says. Her mother is less sure, but she has promised to help whatever Lena decides.",
          questions: [
            {
              prompt: "What will Lena do first?",
              options: [
                "Accept the offer",
                "Visit Berlin for two days",
                "Ask for a raise"
              ],
              answer: 1
            },
            {
              prompt: "What does Lena's sister think?",
              options: [
                "Lena should visit the city first",
                "Lena must stay home",
                "Lena should accept at once"
              ],
              answer: 0
            },
            {
              prompt: "What will Lena do if she does not feel at home in Berlin?",
              options: [
                "Move anyway",
                "Stay and ask for a raise",
                "Change her job"
              ],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Реальное условие: If + present simple, will + глагол. После if не ставим will.",
        "Воображаемое условие: If + past simple, would + глагол. В советах: If I were you...",
        "Unless = if not: Unless you hurry, you will miss the train."
      ]
    },
    {
      id: "b1-u2-l2",
      title: "You should, you must, you might: modal verbs",
      topic: "Modal verbs: advice, obligation, possibility",
      grammarRef: "modal-verbs",
      theory: "Модальные глаголы выражают отношение говорящего: совет, обязанность, возможность. После них идёт глагол **без to** и без окончаний.\n\n**Совет:**\n- **should / shouldn't** — «стоит / не стоит»: You **should** drink more water.\n- **ought to** — похоже на should, звучит чуть формальнее.\n\n**Обязанность и запрет:**\n- **must / have to** — «нужно, обязан»: You **have to** show your ticket.\n- **mustn't** — «нельзя»: You **mustn't** use your phone during the exam.\n- **don't have to** — «не обязан» (можно, но не нужно): You **don't have to** come early.\n\nОбрати внимание: *mustn't* и *don't have to* значат совершенно разное!\n\n**Возможность:**\n- **might / may / could** — «возможно»: It **might** rain later. She **could** be at the gym.\n\nВ прошедшем времени для must используют **had to**: *I had to wait for an hour.*\n\nВопросы строим так: **Should** I call him? **Do** I **have to** go? Modal-глаголы не принимают do/does.\n\nЕсли сомневаешься, чем заменить: совет — should, жёсткое правило — must или have to.",
      examples: [
        [
          "You should talk to your teacher.",
          "Тебе стоит поговорить с учителем."
        ],
        [
          "You mustn't park in front of the gate.",
          "Нельзя парковаться перед воротами."
        ],
        [
          "We don't have to wear a uniform on Fridays.",
          "По пятницам нам не обязательно носить форму."
        ],
        [
          "Take an umbrella. It might rain later.",
          "Возьми зонт. Позже может пойти дождь."
        ],
        [
          "Do I have to book a table?",
          "Мне нужно бронировать столик?"
        ]
      ],
      vocab: [
        {
          word: "advice",
          translation: "совет",
          example: "Can I give you some advice?"
        },
        {
          word: "rule",
          translation: "правило",
          example: "The main rule is to be polite."
        },
        {
          word: "allowed",
          translation: "разрешённый",
          example: "Pets are not allowed in the hotel."
        },
        {
          word: "necessary",
          translation: "необходимый",
          example: "It isn't necessary to pay in cash."
        },
        {
          word: "possible",
          translation: "возможный",
          example: "It is possible that she forgot."
        },
        {
          word: "certificate",
          translation: "сертификат, справка",
          example: "You need a medical certificate."
        },
        {
          word: "nervous",
          translation: "нервничающий",
          example: "I always feel nervous before interviews."
        },
        {
          word: "arrive",
          translation: "прибывать",
          example: "Please arrive ten minutes early."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "You ___ use your phone during the exam.",
          options: [
            "mustn't",
            "don't have to",
            "might not"
          ],
          answer: 0,
          explanation: "Mustn't — запрет."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "You look tired. You ___ go to bed early.",
          options: [
            "should",
            "mustn't",
            "would"
          ],
          answer: 0
        },
        {
          id: "e3",
          type: "gap",
          prompt: "It's Sunday, so we ___ have to get up early.",
          answers: [
            "don't",
            "do not"
          ],
          hint: "не обязаны",
          explanation: "Don't have to — нет необходимости."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Take an umbrella. It ___ rain later.",
          answers: [
            "might",
            "may",
            "could"
          ],
          hint: "возможность"
        },
        {
          id: "e5",
          type: "match",
          prompt: "Подбери значение.",
          pairs: [
            [
              "should",
              "стоит (совет)"
            ],
            [
              "must",
              "обязан"
            ],
            [
              "mustn't",
              "нельзя"
            ],
            [
              "don't have to",
              "не обязан"
            ],
            [
              "might",
              "возможно"
            ]
          ]
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери предложение.",
          answer: "You should drink more water.",
          distractors: [
            "must to"
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "Tom: I have a job interview tomorrow and I am nervous. Anna: You should arrive ten minutes early, and you shouldn't wear jeans. Tom: Do I have to bring my certificates? Anna: No, you don't have to. But you might need a pen.",
          prompt: "What shouldn't Tom do?",
          options: [
            "Wear jeans",
            "Arrive early",
            "Bring a pen"
          ],
          answer: 0
        },
        {
          id: "e8",
          type: "dictation",
          audio: "You mustn't park in front of the gate."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "You should talk to your teacher.",
          translation: "Тебе стоит поговорить с учителем."
        },
        {
          id: "e10",
          type: "reading",
          title: "Welcome to the community library",
          passage: "Welcome to the Riverside Library! Here are a few things you need to know before your first visit. Membership is free for everyone who lives in the district, but you have to show an ID card or a utility bill when you sign up. You don't have to pay anything for borrowing books, and you can take up to six at a time. You should return them within three weeks. If you need more time, you can renew them online, so you don't have to come back to the library. The reading room is a quiet place. You mustn't talk loudly or take phone calls there, but you may whisper if you need to ask something. Drinks with lids are allowed, although you shouldn't eat at the computers. If you are visiting with small children, you might like the story corner on the second floor. Storytelling takes place every Saturday at eleven. The library is closed on Mondays, so you ought to check the opening hours on our website before you come. We hope you enjoy your time here and find something wonderful to read.",
          questions: [
            {
              prompt: "What do new members have to show?",
              options: [
                "A library card",
                "An ID card or a utility bill",
                "A reading list"
              ],
              answer: 1
            },
            {
              prompt: "What mustn't people do in the reading room?",
              options: [
                "Whisper",
                "Take phone calls",
                "Read quietly"
              ],
              answer: 1
            },
            {
              prompt: "When is the library closed?",
              options: [
                "On Saturdays",
                "On Sundays",
                "On Mondays"
              ],
              answer: 2
            }
          ]
        }
      ],
      summary: [
        "Совет — should / shouldn't. Правило — must / have to. Запрет — mustn't.",
        "Don't have to значит «не обязан», а mustn't — «нельзя».",
        "Возможность — might, may, could. После модальных глагол без to."
      ]
    }
  ]
};
export default unit;
