import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b1-u3",
  title: "Work, study and how things are made",
  description: "Описываем процессы и говорим о работе и учёбе: passive voice и полезная лексика.",
  lessons: [
    {
      id: "b1-u3-l1",
      title: "How is it made? Passive voice",
      topic: "Passive voice (present and past)",
      grammarRef: "passive-voice",
      theory: "В **пассивном залоге** (passive voice) важно само действие или его результат, а не тот, кто его выполняет. Мы часто используем его, когда исполнитель неизвестен, очевиден или неважен.\n\nФормула: **to be + третья форма глагола (V3)**.\n\n- **Present passive:** am / is / are + V3 — *English is spoken in many countries.*\n- **Past passive:** was / were + V3 — *The bridge was built in 1932.*\n\nОтрицание и вопрос строятся через глагол *be*:\n\n- The windows **aren't cleaned** every day.\n- **Was** the letter **sent** yesterday?\n\nЕсли нужно назвать исполнителя, используем **by**: *The frames are painted by robots.* Но чаще всего by опускают.\n\nПассив особенно полезен, когда рассказываем о производстве, правилах и новостях:\n\n- Cheese **is made** from milk.\n- These cookies **were baked** this morning.\n\nНе забывай про неправильные глаголы: *make — made, build — built, write — written, sell — sold.*\n\nПодсказка: если в русском предложении можно сказать «это делается» или «это было сделано», скорее всего, нужен passive.",
      examples: [
        [
          "Cheese is made from milk.",
          "Сыр делают из молока."
        ],
        [
          "The bridge was built in 1932.",
          "Мост построили в 1932 году."
        ],
        [
          "The windows are cleaned every Friday.",
          "Окна моют каждую пятницу."
        ],
        [
          "These cookies were baked this morning.",
          "Это печенье испекли сегодня утром."
        ],
        [
          "Was the package delivered on time?",
          "Посылку доставили вовремя?"
        ]
      ],
      vocab: [
        {
          word: "factory",
          translation: "фабрика, завод",
          example: "The factory is on the edge of town."
        },
        {
          word: "produce",
          translation: "производить",
          example: "The farm produces fresh eggs."
        },
        {
          word: "ingredient",
          translation: "ингредиент",
          example: "Flour is the main ingredient of bread."
        },
        {
          word: "export",
          translation: "экспортировать",
          example: "The country exports tea and coffee."
        },
        {
          word: "deliver",
          translation: "доставлять",
          example: "The books were delivered on Monday."
        },
        {
          word: "machine",
          translation: "машина, станок",
          example: "The machine cuts the wood very fast."
        },
        {
          word: "bake",
          translation: "печь (в духовке)",
          example: "I bake bread on Sundays."
        },
        {
          word: "raw material",
          translation: "сырьё",
          example: "Wood is a common raw material."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "English ___ in many countries around the world.",
          options: [
            "speaks",
            "is spoken",
            "was spoken"
          ],
          answer: 1,
          explanation: "Обычный факт сейчас: is/are + V3."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "The old bridge ___ in 1932.",
          options: [
            "was built",
            "is built",
            "built"
          ],
          answer: 0,
          explanation: "Конкретное время в прошлом: was/were + V3."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "Cheese is ___ from milk.",
          answers: [
            "made"
          ],
          hint: "make — made"
        },
        {
          id: "e4",
          type: "gap",
          prompt: "These cookies ___ baked yesterday.",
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
              "ingredient",
              "ингредиент"
            ],
            [
              "factory",
              "фабрика"
            ],
            [
              "produce",
              "производить"
            ],
            [
              "export",
              "экспортировать"
            ],
            [
              "raw material",
              "сырьё"
            ]
          ]
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери предложение.",
          answer: "The letters were delivered this morning.",
          distractors: [
            "are"
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "Guide: This factory was opened in 1998. Today, about two thousand bicycles are made here every week. The frames are painted by robots, but the wheels are checked by hand.",
          prompt: "How are the wheels checked?",
          options: [
            "By robots",
            "By hand",
            "They are not checked"
          ],
          answer: 1
        },
        {
          id: "e8",
          type: "dictation",
          audio: "The windows are cleaned every Friday."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "This bread was baked this morning.",
          translation: "Этот хлеб испекли сегодня утром."
        },
        {
          id: "e10",
          type: "reading",
          title: "From beans to bars",
          passage: "Have you ever wondered how a chocolate bar is made? The story begins on farms in warm countries. Cocoa beans are grown inside large pods, and the pods are picked by hand. After that, the beans are taken out and left in the sun for about a week. During this time, they change color and develop their flavor. Then the beans are packed into sacks and shipped to factories all over the world. At the factory, the beans are cleaned, roasted and crushed. The result is a thick, dark paste. Sugar and milk are added to the paste, and the mixture is stirred for many hours in huge machines until it becomes smooth. Next, the warm chocolate is poured into molds. The molds are cooled, and the bars are removed and wrapped in paper. Finally, the wrapped bars are put in boxes and delivered to shops. The whole process takes several weeks, so the next time you eat a piece of chocolate, remember how far its ingredients have traveled.",
          questions: [
            {
              prompt: "How are the cocoa pods picked?",
              options: [
                "By machine",
                "By hand",
                "By robots"
              ],
              answer: 1
            },
            {
              prompt: "What happens to the beans in the sun?",
              options: [
                "They develop their flavor",
                "They are crushed",
                "They are wrapped in paper"
              ],
              answer: 0
            },
            {
              prompt: "What is added to the dark paste?",
              options: [
                "Water and salt",
                "Sugar and milk",
                "Flour and eggs"
              ],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Passive = to be + V3: is made, was built, are cleaned, were delivered.",
        "Используем, когда важно действие, а не тот, кто его делает. Исполнителя вводим через by.",
        "Вопрос и отрицание строим через be: Was it sent? It wasn't sent."
      ]
    },
    {
      id: "b1-u3-l2",
      title: "Work and study life",
      topic: "Work and study vocabulary",
      grammarRef: "passive-voice",
      theory: "Рассказывая о работе и учёбе, нам нужны устойчивые сочетания. Вот самые полезные группы слов.\n\n**Работа:**\n- **apply for a job** — подать заявку на вакансию;\n- **be hired / be promoted / be fired** — быть принятым, повышенным, уволенным;\n- **a colleague, a manager, a salary, a deadline, a schedule**.\n\n**Учёба:**\n- **attend a lecture**, **take notes** — конспектировать;\n- **pass / fail an exam** — сдать / не сдать экзамен;\n- **graduate from university** — окончить университет;\n- **get a degree** — получить диплом.\n\nОбрати внимание на предлоги: *apply **for** a job*, *graduate **from** a university*, *good **at** maths*.\n\nМногие рабочие фразы естественно звучат в пассиве, потому что исполнитель неважен или понятен из контекста:\n\n- All new employees **are trained** for two weeks.\n- I **was hired** three months ago.\n- Applications **are checked** by the manager.\n\nИ ещё одна мелочь: **make** и **do** в рабочей лексике различаются: *make a decision, make a mistake*, но *do homework, do research*.\n\nПоставь себе маленькую цель: на этой неделе расскажи по-английски о своём рабочем дне тремя-четырьмя фразами.",
      examples: [
        [
          "I want to apply for a job at the bank.",
          "Я хочу подать заявку на работу в банке."
        ],
        [
          "She graduated from university in 2020.",
          "Она окончила университет в 2020 году."
        ],
        [
          "All new employees are trained for two weeks.",
          "Всех новых сотрудников обучают две недели."
        ],
        [
          "He was promoted last month.",
          "В прошлом месяце его повысили."
        ],
        [
          "I take notes during every lecture.",
          "Я конспектирую каждую лекцию."
        ]
      ],
      vocab: [
        {
          word: "apply for",
          translation: "подавать заявку на",
          example: "She applied for three jobs this week."
        },
        {
          word: "hire",
          translation: "нанимать",
          example: "The company hired five new people."
        },
        {
          word: "colleague",
          translation: "коллега",
          example: "My colleague helped me with the report."
        },
        {
          word: "salary",
          translation: "зарплата",
          example: "The salary is paid on the 10th."
        },
        {
          word: "deadline",
          translation: "крайний срок",
          example: "We must meet the deadline."
        },
        {
          word: "degree",
          translation: "степень, диплом",
          example: "He has a degree in biology."
        },
        {
          word: "lecture",
          translation: "лекция",
          example: "The lecture starts at nine."
        },
        {
          word: "take notes",
          translation: "делать записи",
          example: "It's easier to remember if you take notes."
        },
        {
          word: "fail an exam",
          translation: "провалить экзамен",
          example: "He failed the exam but tried again."
        },
        {
          word: "schedule",
          translation: "расписание, график",
          example: "My schedule is full on Tuesdays."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "She ___ the exam, so she has to take it again.",
          options: [
            "passed",
            "failed",
            "applied"
          ],
          answer: 1
        },
        {
          id: "e2",
          type: "choice",
          prompt: "He was ___ last month and now manages a small team.",
          options: [
            "promoted",
            "fired",
            "graduated"
          ],
          answer: 0
        },
        {
          id: "e3",
          type: "gap",
          prompt: "I am going to ___ for a job at the bank.",
          answers: [
            "apply"
          ],
          hint: "подать заявку"
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Our manager is strict about the ___. Reports must be finished by Friday.",
          answers: [
            "deadline"
          ],
          hint: "крайний срок"
        },
        {
          id: "e5",
          type: "match",
          prompt: "Подбери перевод.",
          pairs: [
            [
              "colleague",
              "коллега"
            ],
            [
              "salary",
              "зарплата"
            ],
            [
              "degree",
              "диплом, степень"
            ],
            [
              "lecture",
              "лекция"
            ],
            [
              "schedule",
              "расписание"
            ]
          ]
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери предложение.",
          answer: "All new employees are trained for two weeks.",
          distractors: [
            "trains"
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "Anna: How was your first week at the new job? Tom: Good! I was introduced to the whole team, and my schedule was explained. But I haven't got my salary details yet.",
          prompt: "What hasn't Tom received yet?",
          options: [
            "His schedule",
            "His salary details",
            "An introduction to the team"
          ],
          answer: 1
        },
        {
          id: "e8",
          type: "dictation",
          audio: "I take notes during every lecture."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "I was hired three months ago.",
          translation: "Меня приняли на работу три месяца назад."
        },
        {
          id: "e10",
          type: "reading",
          title: "Work and study together",
          passage: "Nina is twenty-two, and her days are very full. In the morning she attends lectures at the university, where she is studying graphic design. She takes careful notes, because the exams are not easy, and last term she failed one of them. She took it again in January and passed, which made her really proud. In the afternoon, Nina works part-time at a small advertising agency. She applied for the job last autumn, and after two interviews she was hired. Her colleagues are friendly, and her manager is patient, although he is strict about deadlines. New employees are trained for two weeks, and during that time Nina was shown how to use all the programs. The salary is not large, but it helps her pay for her room. Of course, she sometimes feels tired, and her schedule leaves little time for friends. \"I plan my week every Sunday,\" she says. \"That is the only way to survive.\" After she graduates next summer, she hopes the agency will offer her a full-time position. If it does, she will probably say yes.",
          questions: [
            {
              prompt: "What happened to Nina last term?",
              options: [
                "She failed an exam",
                "She was promoted",
                "She was fired"
              ],
              answer: 0
            },
            {
              prompt: "How long are new employees trained?",
              options: [
                "One week",
                "Two weeks",
                "Two months"
              ],
              answer: 1
            },
            {
              prompt: "What does Nina hope for after graduation?",
              options: [
                "A year of travel",
                "A full-time position at the agency",
                "A new degree"
              ],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Apply for a job, graduate from university, take notes, pass or fail an exam — запоминай вместе с предлогами.",
        "Be hired, be promoted, be trained — пассив отлично подходит для рассказа о работе.",
        "Говори о своём дне простыми фразами: это лучший способ закрепить слова."
      ]
    }
  ]
};
export default unit;
