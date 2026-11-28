import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b2-u3",
  title: "Habits and choices",
  description: "Герундий и инфинитив, устойчивые сочетания и фразовые глаголы — всё, что делает речь о планах и привычках естественной.",
  lessons: [
    {
      id: "b2-u3-l1",
      title: "Gerund or infinitive?",
      topic: "Gerund and infinitive",
      grammarRef: "gerund-infinitive",
      theory: "После многих глаголов следующий глагол принимает определённую форму. Это нужно запоминать группами.\n\n**+ герундий (-ing):** enjoy, avoid, finish, keep, mind, suggest, admit, deny, consider, practice. I enjoy swimming. They avoided talking about money.\n\n**+ инфинитив (to):** decide, hope, plan, manage, refuse, promise, afford, agree, learn, offer. She decided to quit her job.\n\n**После предлогов** всегда герундий: She is good at drawing. Thanks for helping.\n\n**Глаголы, меняющие смысл:**\n\n- **remember / forget + -ing** — помнить (не забыть) о прошлом: I remember locking the door (я помню, что запер). **+ to** — не забыть выполнить: Remember to lock the door;\n- **stop + -ing** — прекратить: He stopped smoking. **stop + to** — остановиться, чтобы сделать: He stopped to buy a coffee;\n- **try + -ing** — попробовать как эксперимент: Try adding salt. **try + to** — приложить усилия: I tried to open the window, but it was stuck;\n- **regret + -ing** — жалеть о сделанном: I regret telling him. **regret + to** — с сожалением сообщать: We regret to inform you.\n\n**Без изменения смысла:** begin, start, continue, like, love, hate, prefer — допустимы обе формы, хотя нюансы бывают (I like swimming как удовольствие, I like to swim каждое утро как привычка).\n\nСовет: учи глаголы вместе с примером, а не списком. Фраза She avoided answering запомнится лучше, чем «avoid + -ing».",
      examples: [
        [
          "I enjoy swimming in the sea early in the morning.",
          "Я люблю плавать в море рано утром."
        ],
        [
          "She decided to quit her job.",
          "Она решила уволиться."
        ],
        [
          "I remember locking the door, so it cannot be open.",
          "Я помню, что запер дверь, так что она не может быть открыта."
        ],
        [
          "On the way, Jo stopped to buy a coffee.",
          "По дороге Джо остановился, чтобы купить кофе."
        ],
        [
          "Try adding a little lemon juice.",
          "Попробуй добавить немного лимонного сока."
        ]
      ],
      vocab: [
        {
          word: "give up",
          translation: "бросить (привычку), сдаться",
          example: "He gave up smoking two years ago."
        },
        {
          word: "cope with",
          translation: "справляться с",
          example: "She copes with stress by running."
        },
        {
          word: "look forward to",
          translation: "с нетерпением ждать",
          example: "I look forward to meeting you."
        },
        {
          word: "be used to",
          translation: "привыкнуть к",
          example: "I am used to waking up early."
        },
        {
          word: "can't help",
          translation: "не мочь не",
          example: "I can't help laughing at his jokes."
        },
        {
          word: "afford",
          translation: "позволить себе (финансово)",
          example: "We cannot afford to travel this year."
        },
        {
          word: "manage",
          translation: "суметь, справиться",
          example: "She managed to finish before midnight."
        },
        {
          word: "habit",
          translation: "привычка",
          example: "Checking my phone has become a bad habit."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "I enjoy ___ in the sea early in the morning.",
          options: [
            "swimming",
            "to swim",
            "swim",
            "to swimming"
          ],
          answer: 0,
          explanation: "После enjoy идёт герундий."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "She decided ___ her job.",
          options: [
            "quitting",
            "to quit",
            "quit",
            "for quitting"
          ],
          answer: 1,
          explanation: "После decide идёт инфинитив с to."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "I clearly remember ___ the front door this morning, so I didn't leave it open.",
          hint: "lock",
          answers: [
            "locking"
          ],
          explanation: "Remember + -ing — помнить о прошлом действии."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "On the way to work, Jo stopped ___ a coffee.",
          hint: "buy",
          answers: [
            "to buy"
          ],
          explanation: "Stop + to-infinitive: остановиться, чтобы сделать."
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение.",
          answer: "They avoided talking about money.",
          distractors: [
            "to talk"
          ]
        },
        {
          id: "e6",
          type: "match",
          prompt: "Сопоставь фразу и её смысл.",
          pairs: [
            [
              "I remember meeting her.",
              "Я помню, что встречался с ней."
            ],
            [
              "I remembered to meet her.",
              "Я не забыл встретиться с ней."
            ],
            [
              "Try adding salt.",
              "Попробуй добавить соль (для проверки)."
            ],
            [
              "Try to add salt.",
              "Постарайся добавить соль."
            ],
            [
              "He stopped smoking.",
              "Он бросил курить."
            ],
            [
              "He stopped to smoke.",
              "Он остановился, чтобы покурить."
            ]
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "I regret telling him the secret. He told everyone.",
          prompt: "How does the speaker feel?",
          options: [
            "Sorry about telling the secret",
            "Happy to share the news",
            "Angry with everyone",
            "Surprised by the secret"
          ],
          answer: 0
        },
        {
          id: "e8",
          type: "dictation",
          audio: "She promised to call me tomorrow."
        },
        {
          id: "e9",
          type: "reading",
          title: "Quitting the phone",
          passage: "Last spring, Jonas realized that he could not finish a meal without checking his phone. He kept scrolling through news during breakfast, he avoided talking to his flatmates in the evening, and he could not stop refreshing his email, even at midnight. He decided to change his habits, but the first attempts failed. He tried to leave the phone in another room, and within ten minutes he was searching the flat for it. Then a friend suggested trying a different approach: instead of banning the phone completely, he should simply stop using it in the bedroom and at the table. Jonas bought an old alarm clock for two dollars and promised to charge his phone in the hall every night. The first week was hard. He kept reaching for the empty pillow beside him and could not help feeling a little anxious. But by the third week he noticed something surprising. He had started reading novels again, and he remembered to call his grandmother every Sunday. He still checks his phone many times a day, and he admits that he will never give it up entirely. However, he no longer regrets losing those endless hours online. What he does regret is not changing sooner. Most of all, he is looking forward to a quiet summer, when he plans to spend the weekends walking in the hills without any signal at all.",
          questions: [
            {
              prompt: "Why did Jonas's first attempt fail?",
              options: [
                "He lost his phone.",
                "He could not stay away from the phone for even ten minutes.",
                "His flatmates took the phone away.",
                "He had no alarm clock."
              ],
              answer: 1
            },
            {
              prompt: "What was his friend's advice?",
              options: [
                "Sell the phone",
                "Stop using it completely",
                "Limit phone use in specific places",
                "Switch it off at midnight only"
              ],
              answer: 2
            },
            {
              prompt: "What can we infer about Jonas now?",
              options: [
                "He has completely stopped using the phone.",
                "He is unhappy about his new routine.",
                "He is calmer and uses his free time better, but still uses the phone.",
                "He plans to buy a new phone."
              ],
              answer: 2
            }
          ]
        }
      ],
      summary: [
        "Enjoy, avoid, suggest + -ing; decide, hope, manage, refuse + to-infinitive; после предлогов — только -ing.",
        "Remember, stop, try, regret меняют смысл: -ing — про прошлое или эксперимент, to — про цель или будущее.",
        "Учи глаголы в готовых фразах: так форма запоминается сама."
      ]
    },
    {
      id: "b2-u3-l2",
      title: "Words that go together: collocations and phrasal verbs",
      topic: "Collocations and phrasal verbs",
      theory: "Англичане не говорят «do a decision» или «make a homework». Некоторые слова просто «дружат» друг с другом — это **collocations (устойчивые сочетания)**. Их нужно учить целиком.\n\n**Часто путают make и do:**\n\n- **make** — создавать результат: make a decision, make a mistake, make progress, make an effort, make a suggestion;\n- **do** — выполнять действие или задачу: do homework, do the dishes, do research, do your best, do someone a favor.\n\n**Другие полезные сочетания:** take a risk, catch a cold, pay attention, keep a promise, reach an agreement, raise a question, meet a deadline.\n\n**Фразовые глаголы (phrasal verbs)** состоят из глагола и частицы, а значение часто не угадать по отдельным словам:\n\n- **give up** — бросить, сдаться;\n- **come up with** — придумать (идею, план);\n- **put off** — откладывать;\n- **cut down on** — сокращать потребление;\n- **take up** — начать заниматься (хобби);\n- **catch up on** — наверстать;\n- **stick to** — придерживаться (плана, правила).\n\n**Грамматика:** некоторые фразовые глаголы разделяются, когда дополнение — местоимение: put it off (не put off it). Многие неразделяемые: look after the kids, come up with an idea. После put off, give up, cut down on идёт герундий: put off calling, give up smoking.\n\nХороший способ запомнить — завести маленький словарик со своими примерами и перечитывать его раз в неделю.",
      examples: [
        [
          "She finally made a decision about the job.",
          "Она наконец приняла решение насчёт работы."
        ],
        [
          "Don't put off calling the dentist any longer.",
          "Не откладывай больше звонок стоматологу."
        ],
        [
          "I'm trying to cut down on sugar.",
          "Я пытаюсь сократить потребление сахара."
        ],
        [
          "We need to come up with a better plan.",
          "Нам нужно придумать план получше."
        ],
        [
          "He took up painting after he retired.",
          "Он увлёкся рисованием после выхода на пенсию."
        ]
      ],
      vocab: [
        {
          word: "make an effort",
          translation: "приложить усилия",
          example: "He made an effort to learn everyone's name."
        },
        {
          word: "take a risk",
          translation: "рискнуть",
          example: "Sometimes you have to take a risk to grow."
        },
        {
          word: "meet a deadline",
          translation: "уложиться в срок",
          example: "We worked all weekend to meet the deadline."
        },
        {
          word: "keep a promise",
          translation: "сдержать обещание",
          example: "She always keeps her promises."
        },
        {
          word: "stick to",
          translation: "придерживаться",
          example: "It is hard to stick to a diet in winter."
        },
        {
          word: "catch up on",
          translation: "наверстать, догнать",
          example: "I need to catch up on my sleep."
        },
        {
          word: "look into",
          translation: "изучить, разобраться",
          example: "The company will look into the complaint."
        },
        {
          word: "carry out",
          translation: "выполнять, проводить",
          example: "Researchers carried out a survey in ten cities."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "She finally ___ a decision about the job.",
          options: [
            "did",
            "made",
            "gave",
            "set"
          ],
          answer: 1,
          explanation: "Устойчивое сочетание: make a decision."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "We need to ___ with a better plan.",
          options: [
            "come up",
            "put up",
            "go up",
            "take up"
          ],
          answer: 0,
          explanation: "Come up with = придумать."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "I'm trying to cut ___ on sugar.",
          answers: [
            "down"
          ]
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Don't put ___ calling the dentist any longer.",
          answers: [
            "off"
          ],
          explanation: "Put off = откладывать; дальше идёт герундий."
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение.",
          answer: "I'm going to stick to my plan.",
          distractors: [
            "up",
            "for"
          ]
        },
        {
          id: "e6",
          type: "match",
          prompt: "Сопоставь фразовый глагол и перевод.",
          pairs: [
            [
              "give up",
              "бросить, сдаться"
            ],
            [
              "come up with",
              "придумать"
            ],
            [
              "put off",
              "откладывать"
            ],
            [
              "cut down on",
              "сокращать потребление"
            ],
            [
              "take up",
              "начать заниматься (хобби)"
            ],
            [
              "catch up on",
              "наверстать"
            ]
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "I gave up sugar last year, but I took up running instead.",
          prompt: "What did the speaker start doing?",
          options: [
            "Eating sugar",
            "Running",
            "Cooking",
            "Swimming"
          ],
          answer: 1
        },
        {
          id: "e8",
          type: "dictation",
          audio: "We came up with a plan."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "I need to cut down on coffee.",
          translation: "Мне нужно сократить потребление кофе."
        }
      ],
      summary: [
        "Make — результат (a decision, a mistake), do — действие или задача (homework, research).",
        "Фразовые глаголы учи целиком: give up, come up with, put off, cut down on, take up.",
        "После put off, give up, cut down on идёт герундий."
      ]
    }
  ]
};
export default unit;
