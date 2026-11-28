import type { Unit } from '../../schema';

const unit: Unit = {
  id: "c2-u1",
  title: "Focus",
  description: "Как расставлять акценты: cleft sentences, номинализация и выбор регистра.",
  lessons: [
    {
      id: "c2-u1-l1",
      title: "Cleft sentences",
      topic: "Cleft sentences",
      grammarRef: "cleft-sentences",
      theory: "**Cleft sentence** («расщеплённое» предложение) разбивает одну мысль на две части, чтобы поставить в центр внимания самое важное. Обычная фраза She won me over with her honesty нейтральна; It was her honesty that won me over говорит: именно честность, а не что-то другое.\n\n**It-cleft:** It + be + выделяемая часть + that / who + остальное.\n- It was her honesty, not her talent, that won me over.\n- It was Priya who found the error.\n- It wasn't until the third interview that they mentioned the salary.\n\n**Wh-cleft (pseudo-cleft):** What / All / The thing / The reason + … + be + выделяемая часть.\n- What I need is a quiet week without meetings.\n- All she wanted was to be left alone.\n- The thing that bothers me is the lack of transparency.\n- The reason he resigned was that nobody listened to him.\n\n**Нюансы:**\n- После What-клаузы глагол be согласуется с выделяемой частью: What I need is time, но What I need are more hours.\n- Если выделяем действие, используем do: What she did was (to) apologise. All I did was ask.\n- «Дело не в том, что…» — It's not that I mind; it's just that I'm tired.\n- В устной речи that иногда пропускают: It was Tom (that) I met.\n\n**Зачем это нужно.** В разговоре cleft заменяет интонационное выделение, а в письме позволяет расставить акценты без курсива и восклицаний. Это один из самых элегантных способов звучать как носитель.\n\nСлушай, как в речи используют What I mean is…, The point is… Это те же расщеплённые конструкции, только сокращённые.",
      examples: [
        [
          "It was her honesty, not her talent, that won me over.",
          "Меня покорила именно её честность, а не талант."
        ],
        [
          "What I need is a quiet week without meetings.",
          "Мне нужна тихая неделя без совещаний."
        ],
        [
          "It wasn't until the third interview that they mentioned the salary.",
          "Только на третьем собеседовании они заговорили о зарплате."
        ],
        [
          "All she wanted was to be left alone.",
          "Всё, чего она хотела, это чтобы её оставили в покое."
        ],
        [
          "The thing that bothers me is the lack of transparency.",
          "Меня беспокоит именно недостаток прозрачности."
        ],
        [
          "It's not that I mind; it's just that I'm exhausted.",
          "Дело не в том, что я против, просто я вымотан."
        ]
      ],
      vocab: [
        {
          word: "transparency",
          translation: "прозрачность, открытость",
          example: "What the public wants is transparency about how decisions are made."
        },
        {
          word: "scrutiny",
          translation: "пристальное изучение",
          example: "It was the scrutiny of the press that forced the minister to resign."
        },
        {
          word: "tenacity",
          translation: "упорство",
          example: "What she lacks in experience she makes up for in tenacity."
        },
        {
          word: "to undermine",
          translation: "подрывать",
          example: "It is constant criticism that undermines confidence."
        },
        {
          word: "candour",
          translation: "откровенность",
          example: "It was his candour that people found so disarming."
        },
        {
          word: "pivotal",
          translation: "ключевой, решающий",
          example: "The thing that proved pivotal was an anonymous letter."
        },
        {
          word: "to win someone over",
          translation: "расположить к себе",
          example: "It was the final speech that won the audience over."
        },
        {
          word: "ulterior motive",
          translation: "скрытый мотив",
          example: "All he wanted was to help; there was no ulterior motive."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "___ annoyed me was not the delay but the lack of any explanation.",
          options: [
            "What",
            "It",
            "That",
            "Which"
          ],
          answer: 0,
          explanation: "Wh-cleft: What annoyed me was… Подлежащее — целая клауза с what."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which sentence is a cleft sentence that emphasises the person?",
          options: [
            "It was Priya who found the error.",
            "Priya found the error quickly.",
            "The error was found by someone.",
            "Priya, who is careful, found the error."
          ],
          answer: 0
        },
        {
          id: "e3",
          type: "gap",
          prompt: "It was only when the music stopped ___ I realised how late it was.",
          answers: [
            "that"
          ],
          hint: "соединительное слово it-cleft"
        },
        {
          id: "e4",
          type: "gap",
          prompt: "What the committee failed to appreciate ___ the scale of the problem.",
          answers: [
            "was"
          ],
          hint: "глагол to be, прошедшее"
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение.",
          answer: "What I admire most is her refusal to compromise.",
          distractors: [
            "it",
            "that"
          ]
        },
        {
          id: "e6",
          type: "match",
          prompt: "Сопоставь предложения с переводом.",
          pairs: [
            [
              "What I need is time.",
              "Мне нужно именно время."
            ],
            [
              "It was the tone that hurt.",
              "Задел именно тон."
            ],
            [
              "All I did was ask.",
              "Я всего лишь спросил."
            ],
            [
              "The person to blame is me.",
              "Винить нужно меня."
            ],
            [
              "It's not that I mind.",
              "Дело не в том, что я против."
            ]
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "You seem upset about the merger. It isn't the merger itself that bothers me. What worries me is how it was announced. Meaning? Nobody told us. We learnt it from the news. All I wanted was a bit of respect.",
          prompt: "What is the speaker's real complaint?",
          options: [
            "The way the staff were informed",
            "The merger itself",
            "The loss of their job",
            "The news coverage"
          ],
          answer: 0
        },
        {
          id: "e8",
          type: "dictation",
          audio: "What I really need is a long holiday."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "It was the ending that disappointed me.",
          translation: "Меня разочаровала именно концовка."
        },
        {
          id: "e10",
          type: "reading",
          title: "Interview: a translator on what gets lost",
          passage: "Interviewer: People assume translation is a matter of finding the right words. Is it?\n\nMarta Kowal: That is precisely what people assume, and it is rarely what matters. What a translator really does is rebuild an effect. It isn't the words that carry a joke; it is the timing. If you keep every word and lose the timing, you have kept nothing.\n\nInterviewer: Can you give an example?\n\nKowal: Take a novel I translated last year. In the original, it was the narrator's understatement that made the reader laugh. She describes a flood as \"a slight inconvenience\". An accurate English rendering existed, but it was flat. What I did was exaggerate the calm, almost to the point of absurdity, and suddenly the page came alive.\n\nInterviewer: Isn't that unfaithful?\n\nKowal: That depends on what you are being faithful to. All I owe the author is the experience she intended, not the sentences she happened to write. It was a lesson I learnt the hard way: my first published translation was word perfect and, frankly, unreadable. The reviewer's verdict was that it read like a manual for a dishwasher. It stung, but what that review taught me was invaluable. Fidelity is not the same as faithfulness. Readers forgive a free translation. What they never forgive is a dull one.",
          questions: [
            {
              prompt: "According to Kowal, what is most important in translating a joke?",
              options: [
                "Choosing every word accurately",
                "Recreating the timing and effect",
                "Explaining the humour in a footnote",
                "Keeping the sentences the same length"
              ],
              answer: 1
            },
            {
              prompt: "Why does she mention the dishwasher manual?",
              options: [
                "To show how an overly literal translation can read",
                "To advertise a product",
                "To criticise the reviewer unfairly",
                "To compare two novels"
              ],
              answer: 0
            },
            {
              prompt: "What can we infer about her view of \"free\" translation?",
              options: [
                "She considers it unprofessional.",
                "She believes it is acceptable if it preserves the intended experience.",
                "She thinks it should be avoided at all costs.",
                "She has never done it."
              ],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "It-cleft выделяет любую часть предложения: It was her honesty that won me over; It wasn't until… that…",
        "Wh-cleft (What I need is…, All she wanted was…) выносит главное в конец; для действий используй do: What she did was apologise.",
        "Cleft заменяет интонационное ударение и делает акцент без курсива и восклицаний."
      ]
    },
    {
      id: "c2-u1-l2",
      title: "Nominalisation and register",
      topic: "Nominalisation and register",
      theory: "**Номинализация** — превращение глагола или прилагательного в существительное: decide → decision, fail → failure, rapid → rapidity. В формальных текстах (отчёты, статьи, деловые письма) мы часто заменяем действие «предметом», потому что так предложение становится плотнее и безличнее.\n\nСравни:\n- Неформально: The government failed to act, which angered voters.\n- Формально: The government's failure to act angered voters.\n\nТипичные суффиксы: -tion / -sion (decision), -ment (development), -ure (failure), -ance / -ence (reliance), -ity (flexibility), -ness (awareness).\n\n**Регистр** — степень формальности языка. Один и тот же смысл можно выразить по-разному:\n- find out → ascertain\n- get in touch with → contact\n- put up with → tolerate\n- go up → increase\n- sort out → resolve\n- I'm afraid we are unable to accommodate your request vs. Sorry, no can do.\n\n**Как выбирать.** Спроси себя: кто читатель и что на кону? Письмо клиенту, научная статья, резюме требуют формальности; сообщение другу или заметка коллеге могут быть неформальными. Смешение регистров в одном тексте (например, formal vocabulary в сочетании с gonna) выглядит нелепо.\n\n**Ловушка.** Избыток номинализаций делает текст тяжёлым: The implementation of the utilisation of resources… Если предложение трудно читать вслух, верни глагол.\n\nОсвой оба направления: умей «поднять» регистр, когда нужно, и «опустить», когда важна теплота и живость.",
      examples: [
        [
          "The rise in unemployment prompted a review of policy.",
          "Рост безработицы побудил к пересмотру политики."
        ],
        [
          "The government's failure to act angered voters.",
          "Бездействие правительства разгневало избирателей."
        ],
        [
          "I'm afraid we are unable to accommodate your request.",
          "К сожалению, мы не можем удовлетворить вашу просьбу."
        ],
        [
          "We'd better get a move on or we'll miss the train.",
          "Нам лучше поторопиться, а то опоздаем на поезд."
        ],
        [
          "Failure to comply may result in termination of the contract.",
          "Невыполнение условий может привести к расторжению договора."
        ],
        [
          "Her refusal to cooperate delayed the investigation.",
          "Её отказ сотрудничать затянул расследование."
        ]
      ],
      vocab: [
        {
          word: "pertinent",
          translation: "уместный, относящийся к делу",
          example: "Please include only pertinent details in your report."
        },
        {
          word: "notwithstanding",
          translation: "несмотря на",
          example: "Notwithstanding the delay, the launch was a success."
        },
        {
          word: "to accommodate",
          translation: "удовлетворить, вместить",
          example: "We regret that we cannot accommodate late requests."
        },
        {
          word: "to constitute",
          translation: "составлять, представлять собой",
          example: "Such behaviour would constitute a breach of contract."
        },
        {
          word: "to refrain from",
          translation: "воздерживаться от",
          example: "Passengers are asked to refrain from using mobile phones."
        },
        {
          word: "to ascertain",
          translation: "выяснить, удостовериться",
          example: "The inspector tried to ascertain the cause of the fire."
        },
        {
          word: "to get a move on",
          translation: "поторапливаться",
          example: "Get a move on, or we will be late."
        },
        {
          word: "to sort out",
          translation: "разобраться, уладить",
          example: "Don't worry, I'll sort it out with the bank tomorrow."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Which sentence is the most formal?",
          options: [
            "We need to find out why prices went up.",
            "An investigation into the rise in prices is required.",
            "We gotta check why prices shot up.",
            "Let's look into why prices are up."
          ],
          answer: 1,
          explanation: "Номинализации (investigation, rise) и пассивная структура делают фразу формальной."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Choose the nominalised version of: \"The manager failed to respond, which worried the team.\"",
          options: [
            "The manager's failure to respond worried the team.",
            "The manager responded failing the team.",
            "The team worried the manager failed.",
            "Failing, the manager responded to the team."
          ],
          answer: 0
        },
        {
          id: "e3",
          type: "gap",
          prompt: "Employees opposed the plan. → There was widespread ___ to the plan.",
          answers: [
            "opposition"
          ],
          hint: "существительное от oppose"
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Visitors are kindly requested to ___ from touching the exhibits.",
          answers: [
            "refrain"
          ],
          hint: "формальное «воздерживаться»"
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение.",
          answer: "Her refusal to cooperate delayed the investigation.",
          distractors: [
            "refused",
            "delaying"
          ]
        },
        {
          id: "e6",
          type: "match",
          prompt: "Сопоставь разговорное выражение и формальный эквивалент.",
          pairs: [
            [
              "find out",
              "ascertain"
            ],
            [
              "get in touch with",
              "contact"
            ],
            [
              "put up with",
              "tolerate"
            ],
            [
              "go up",
              "increase"
            ],
            [
              "sort out",
              "resolve"
            ]
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "Hi, this is Claire from Harlow and Pryce. I'm afraid we won't be able to accommodate your request for an extension. That said, should you wish to discuss alternatives, please get in touch by Friday. Notwithstanding the delay, we do appreciate your patience. Thanks, bye.",
          prompt: "What can we infer about Claire's message?",
          options: [
            "It is courteous but firm, with a formal core and a casual ending.",
            "It is angry and rude.",
            "It grants the extension.",
            "It is a purely casual chat."
          ],
          answer: 0
        },
        {
          id: "e8",
          type: "dictation",
          audio: "Failure to comply may result in termination."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "Prompt payment would be greatly appreciated.",
          translation: "Мы будем очень признательны за своевременную оплату."
        },
        {
          id: "e10",
          type: "reading",
          title: "The slow death of plain speaking",
          passage: "Last week I received an email informing me that \"the implementation of the proposed restructuring will necessitate a reassessment of departmental resource allocation.\" After three readings, I believe it meant that somebody was going to lose a desk. I may be wrong. That is rather the point.\n\nThere is a theory that people hide behind abstract nouns the way medieval knights hid behind visors. Nominalisation allows the author to remove the person from the sentence. Nobody decides; a decision is made. Nobody fails; there is a failure of process. The effect is a prose style so smooth and so passive that responsibility slides off it like rain from a window.\n\nTo be fair, formal language has legitimate uses. A legal contract cannot afford to sound casual, and a scientific report is right to put findings before personalities. The problem arises when we use the register of the contract to deliver the news of the redundancy. Readers sense the evasion at once. They may not know the word nominalisation, but they know when they are being managed.\n\nThe cure is not slang. Nobody wants a letter from the bank that says, \"Sorry, no can do.\" It is rather to ask, before pressing send, whether a human being would say this aloud to another human being. If the answer is no, restore the verb, restore the person, and say who is doing what to whom. The result will be shorter, warmer and, quite possibly, more honest.",
          questions: [
            {
              prompt: "What is the writer's main criticism?",
              options: [
                "Formal language should be banned.",
                "Abstract, impersonal wording can disguise who is responsible.",
                "Emails are too short.",
                "Slang is better than formal English."
              ],
              answer: 1
            },
            {
              prompt: "What does the knights-and-visors comparison suggest?",
              options: [
                "Abstract nouns can work as a protective shield for the writer.",
                "Medieval language was more precise.",
                "Managers enjoy history.",
                "Visors made knights dishonest."
              ],
              answer: 0
            },
            {
              prompt: "What tone does the writer adopt?",
              options: [
                "Wry and gently critical",
                "Furious and personal",
                "Dry and purely academic",
                "Nostalgic and sad"
              ],
              answer: 0
            }
          ]
        }
      ],
      summary: [
        "Номинализация (decide → decision) делает речь формальной и безличной, но избыток номинализаций утяжеляет текст.",
        "Выбирай регистр по читателю: find out / ascertain, put up with / tolerate, sort out / resolve.",
        "Не смешивай регистры в одном тексте и возвращай глагол, если фраза трудно читается вслух."
      ]
    }
  ]
};
export default unit;
