import type { Unit } from '../../schema';

const unit: Unit = {
  id: "c1-u1",
  title: "Emphasis and style",
  description: "Инверсия после отрицательных наречий, вынос слов вперёд и маркеры, которые организуют мысль.",
  lessons: [
    {
      id: "c1-u1-l1",
      title: "Inversion after negative adverbials",
      topic: "Inversion",
      grammarRef: "inversion",
      theory: "В формальной и письменной речи, а также в яркой устной, мы выносим отрицательное или ограничительное выражение в начало предложения. Тогда за ним **меняется порядок слов**: вспомогательный (или модальный) глагол встаёт перед подлежащим, как в вопросе. Смысл тот же, но фраза звучит сильнее и торжественнее.\n\nПосле таких выражений нужна инверсия:\n- **Never / Rarely / Seldom / Little** — Never have I seen such a quiet city.\n- **Not only … (but also)** — Not only did she finish early, but she also helped the others.\n- **No sooner … than / Hardly (Scarcely) … when** — No sooner had we sat down than the lights went out.\n- **Only after / Only when / Not until** — Only after the results came out did he understand the problem.\n- **Under no circumstances / On no account / At no point** — Under no circumstances should the door be left open.\n\n**Как строить.** Если в обычном предложении нет вспомогательного глагола, добавляем do / does / did: She rarely complains → Rarely does she complain. С Present Perfect и Past Perfect переставляем have / had: Never had I felt so lost.\n\n**Частая ловушка.** Инверсия касается только главной части. В предложении Not until the guests had left did she notice the window обратный порядок слов стоит во второй части (did she notice), а не в придаточной (the guests had left).\n\nНе злоупотребляй: одна-две такие конструкции в тексте создают эффект, десять подряд звучат как пародия на викторианский роман.",
      examples: [
        [
          "Never have I seen such a quiet city.",
          "Никогда я не видел такого тихого города."
        ],
        [
          "Not only did she finish early, but she also helped the others.",
          "Она не только закончила раньше, но и помогла остальным."
        ],
        [
          "Hardly had we sat down when the lights went out.",
          "Мы едва успели сесть, как погас свет."
        ],
        [
          "Only after the results came out did he understand the problem.",
          "Лишь когда вышли результаты, он понял проблему."
        ],
        [
          "Under no circumstances should the door be left open.",
          "Ни при каких обстоятельствах дверь не должна оставаться открытой."
        ],
        [
          "Rarely does a film manage to be both funny and honest.",
          "Редко когда фильму удаётся быть одновременно смешным и честным."
        ]
      ],
      vocab: [
        {
          word: "seldom",
          translation: "редко",
          example: "Seldom do you meet someone so generous with their time."
        },
        {
          word: "scarcely",
          translation: "едва, с трудом",
          example: "Scarcely had the speech begun when people started to leave."
        },
        {
          word: "on no account",
          translation: "ни в коем случае",
          example: "On no account must you open the package before Friday."
        },
        {
          word: "at no point",
          translation: "ни в какой момент",
          example: "At no point did the manager admit that the plan had failed."
        },
        {
          word: "unprecedented",
          translation: "беспрецедентный",
          example: "Never has the city faced such an unprecedented heatwave."
        },
        {
          word: "commendable",
          translation: "похвальный",
          example: "Not only was her effort commendable, it was also remarkably consistent."
        },
        {
          word: "to cast doubt on",
          translation: "ставить под сомнение",
          example: "The new evidence casts doubt on the original findings."
        },
        {
          word: "to take for granted",
          translation: "считать само собой разумеющимся",
          example: "Rarely do we stop to think how much we take for granted."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "___ had she opened the door than the cat dashed in.",
          options: [
            "No sooner",
            "Hardly",
            "Not only",
            "Only then"
          ],
          answer: 0,
          explanation: "Пара «no sooner … than» (едва … как) требует than; «hardly» сочетается с when."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which sentence is correct?",
          options: [
            "Never I have felt so relieved.",
            "Never have I felt so relieved.",
            "Never I did feel so relieved.",
            "Never have felt I so relieved."
          ],
          answer: 1,
          explanation: "После Never вспомогательный глагол стоит перед подлежащим: have I felt."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "Not until the guests had left ___ she notice the broken window.",
          answers: [
            "did"
          ],
          hint: "Past Simple, вспомогательный глагол",
          explanation: "Инверсия во второй части: did she notice."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Rarely ___ a politician admit a mistake so openly.",
          answers: [
            "does"
          ],
          hint: "Present Simple, третье лицо"
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение.",
          answer: "Only after midnight did the storm begin to ease.",
          distractors: [
            "does",
            "had"
          ]
        },
        {
          id: "e6",
          type: "match",
          prompt: "Сопоставь выражения с переводом.",
          pairs: [
            [
              "no sooner … than",
              "едва … как"
            ],
            [
              "on no account",
              "ни в коем случае"
            ],
            [
              "not until",
              "только после того как"
            ],
            [
              "little did I know",
              "я и не подозревал"
            ],
            [
              "seldom",
              "редко"
            ]
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "So, how was the interview? Honestly, I'm not sure. Not only did they keep me waiting for forty minutes, but nobody apologised either. Oh dear. And then, no sooner had I started my presentation than the manager's phone rang. He answered it. Never have I felt so ignored.",
          prompt: "How does the speaker most likely feel about the interview?",
          options: [
            "Disrespected",
            "Excited",
            "Relieved",
            "Confused"
          ],
          answer: 0
        },
        {
          id: "e8",
          type: "dictation",
          audio: "Never before had she felt so completely at home."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "Rarely do we get a chance like this.",
          translation: "Нам редко выпадает такой шанс."
        },
        {
          id: "e10",
          type: "reading",
          title: "The tyranny of the instant reply",
          passage: "There was a time when a letter could sit on the hall table for three days without anyone feeling guilty. Not any more. Rarely does a message now arrive without an invisible stopwatch attached to it, and seldom do we stop to ask who started the clock. I have a colleague, a capable man, who apologises if he takes more than an hour to answer an email. An hour! Never have I seen anyone so thoroughly trained by a machine.\n\nThe strange thing is that nobody actually demands this speed. Not once has a client told me that my reply was too slow, yet I catch myself composing answers at red lights and in queues, as if my worth depended on it. Only when I switched off my notifications for a week did I notice how much of my attention had been rented out to strangers. At no point during that week did anything terrible happen. A few people were mildly surprised; one was relieved.\n\nNone of this is to say that speed is always the enemy. In a real emergency, a quick answer is worth more than a perfect one. But no sooner do we treat every message as an emergency than genuine emergencies become impossible to recognise. Little did the inventors of email imagine that we would use it to turn conversation into a race. Perhaps the radical act, these days, is simply to answer tomorrow.",
          questions: [
            {
              prompt: "What is the writer's main argument?",
              options: [
                "Email should be banned from workplaces.",
                "The pressure to reply instantly is mostly self-imposed and does us little good.",
                "Clients expect much faster replies than before.",
                "Slow replies are always more professional."
              ],
              answer: 1
            },
            {
              prompt: "Why does the writer describe his colleague?",
              options: [
                "To criticise a lazy employee",
                "To show how thoroughly people have been conditioned to hurry",
                "To praise an excellent worker",
                "To prove that emails are urgent"
              ],
              answer: 1
            },
            {
              prompt: "What does \"the radical act\" in the last sentence suggest about the writer's tone?",
              options: [
                "Angry and bitter",
                "Gently provocative and a little ironic",
                "Completely neutral",
                "Nostalgic and sad"
              ],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Отрицательное или ограничительное выражение в начале фразы вызывает инверсию: Never have I…, Not only did she…",
        "Нет вспомогательного глагола — добавь do / does / did; с perfect переставляй have / had.",
        "Используй приём точечно: две-три конструкции на текст, иначе звучит искусственно."
      ]
    },
    {
      id: "c1-u1-l2",
      title: "Fronting and discourse markers",
      topic: "Fronting and discourse markers",
      theory: "**Fronting** — это вынос слова или группы слов в начало предложения, чтобы подчеркнуть его или связать с предыдущей мыслью. Английский порядок слов жёсткий, поэтому такой вынос сразу заметен и придаёт речи стиль.\n\nОсновные модели:\n- **So + прилагательное + глагол + подлежащее … that** — So exhausted was she that she fell asleep standing up.\n- **Such + be + существительное … that** — Such was the noise that nobody heard the alarm.\n- **Прилагательное / наречие + as + подлежащее + глагол** (уступка) — Strange as it may seem, I enjoyed the delay.\n- **Место + глагол + подлежащее** — Beside the window stood an old oak desk. Здесь подлежащее идёт после глагола.\n\nВторая половина урока — **discourse markers**, слова, которые показывают, как связаны мысли:\n- **Admittedly** — признаю, что… (уступка)\n- **That said / Mind you** — тем не менее, правда, надо сказать (поворот в мысли)\n- **By and large** — в целом, по большей части\n- **To put it bluntly** — если говорить прямо\n- **A case in point** — показательный пример\n\nМаркеры работают как дорожные знаки: Admittedly, … That said, … позволяют сначала уступить собеседнику, а затем вернуть разговор в свою сторону. Это признак зрелой аргументации, поэтому такие слова так любят в эссе и на собеседованиях.\n\nПроверь себя: после вынесенного слова должен быть слышен «вопросный» порядок (was she, stood a desk). Если его нет, фразу стоит перестроить.",
      examples: [
        [
          "So exhausted was she that she fell asleep standing up.",
          "Она так устала, что заснула стоя."
        ],
        [
          "Such was the noise that nobody heard the alarm.",
          "Шум был такой, что никто не услышал сигнал тревоги."
        ],
        [
          "Strange as it may seem, I actually enjoyed the delay.",
          "Как ни странно, задержка мне даже понравилась."
        ],
        [
          "Admittedly, the plan is risky; that said, doing nothing is riskier.",
          "Признаю, план рискованный; но бездействие ещё рискованнее."
        ],
        [
          "Beside the window stood an old oak desk.",
          "У окна стоял старый дубовый стол."
        ],
        [
          "By and large, the staff were happy with the changes.",
          "В целом сотрудники остались довольны переменами."
        ]
      ],
      vocab: [
        {
          word: "admittedly",
          translation: "признаться, надо признать",
          example: "Admittedly, I should have asked before borrowing the car."
        },
        {
          word: "that said",
          translation: "тем не менее",
          example: "The food was average; that said, the view was unforgettable."
        },
        {
          word: "mind you",
          translation: "впрочем, правда",
          example: "It rained all week. Mind you, we spent most of it indoors anyway."
        },
        {
          word: "by and large",
          translation: "в целом, по большей части",
          example: "By and large, people prefer a straight answer."
        },
        {
          word: "to put it bluntly",
          translation: "если говорить прямо",
          example: "To put it bluntly, the project is out of money."
        },
        {
          word: "a case in point",
          translation: "показательный пример",
          example: "The old bridge is a case in point: nobody maintained it for decades."
        },
        {
          word: "for what it's worth",
          translation: "за что купил, за что продаю",
          example: "For what it's worth, I think you made the right call."
        },
        {
          word: "all things considered",
          translation: "учитывая всё",
          example: "All things considered, the trip went remarkably smoothly."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "___ was the demand that the tickets sold out within an hour.",
          options: [
            "Such",
            "So",
            "Very",
            "Too"
          ],
          answer: 0,
          explanation: "Such + be + существительное (the demand): Such was the demand that…"
        },
        {
          id: "e2",
          type: "choice",
          prompt: "The hotel was lovely. ___, the breakfast was a bit disappointing.",
          options: [
            "That said",
            "Therefore",
            "As a result",
            "Likewise"
          ],
          answer: 0,
          explanation: "That said вводит оговорку, смягчающую предыдущую мысль."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "So tired ___ he that he forgot his own address.",
          answers: [
            "was"
          ],
          hint: "глагол to be, прошедшее время"
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Tempting ___ it was, I turned the offer down.",
          answers: [
            "as"
          ],
          explanation: "Adjective + as + подлежащее + глагол: уступительный оборот («как ни заманчиво это было»)."
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение.",
          answer: "Such was her talent that nobody doubted she would succeed.",
          distractors: [
            "so",
            "is"
          ]
        },
        {
          id: "e6",
          type: "match",
          prompt: "Сопоставь маркеры с функцией.",
          pairs: [
            [
              "admittedly",
              "признаю (уступка)"
            ],
            [
              "that said",
              "тем не менее"
            ],
            [
              "by and large",
              "в целом"
            ],
            [
              "to put it bluntly",
              "если говорить прямо"
            ],
            [
              "a case in point",
              "показательный пример"
            ]
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "The new gallery is, by and large, impressive. Admittedly, the entrance fee is steep, and the café is overpriced. That said, so powerful is the main exhibition that most visitors forget about both. Mind you, I went on a quiet Tuesday. On a crowded weekend, I suspect, I'd have been far less forgiving.",
          prompt: "What can we infer about the speaker's visit?",
          options: [
            "It was made more pleasant by the lack of crowds.",
            "The speaker was annoyed by the exhibition.",
            "The speaker visited on a busy weekend.",
            "The speaker thinks the café is excellent."
          ],
          answer: 0
        },
        {
          id: "e8",
          type: "dictation",
          audio: "So convincing was his argument that nobody objected."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "Strange as it may seem, I actually agree.",
          translation: "Как ни странно, я на самом деле согласен."
        },
        {
          id: "e10",
          type: "reading",
          title: "On being bad at small talk",
          passage: "I have never been good at small talk. Put me in a room with strangers and a plate of lukewarm canapés, and I will find the one bookshelf and study it as though it held the secret of life. For years I treated this as a defect, something to be corrected like a limp. Tempting as it was to blame my upbringing, I accepted that the problem lay elsewhere: I simply could not see the point of conversations designed to say nothing.\n\nThen a friend, a retired nurse with a gift for putting people at ease, offered a different view. Small talk, she said, is not about information. It is a handshake made of words, a way of signalling that you mean no harm. So gentle is the content that nobody is expected to remember it; so important is the signal that its absence is noticed immediately.\n\nAdmittedly, I remain unconvinced that the weather deserves quite so much attention. That said, I have started to listen differently. Behind the remark about the traffic, there is often an invitation: a person testing whether I am safe to talk to. By and large, I now respond, and, to my surprise, the second or third exchange is frequently far more interesting than I expected. Mind you, I still check the bookshelf first. Old habits die hard, and some of them are worth keeping. A good book, after all, is the best conversation starter of all, provided someone else has read it.",
          questions: [
            {
              prompt: "What changed the writer's attitude to small talk?",
              options: [
                "A book about conversation",
                "A friend's explanation of its social purpose",
                "A bad experience at a party",
                "A job as a nurse"
              ],
              answer: 1
            },
            {
              prompt: "What does the \"handshake made of words\" metaphor imply?",
              options: [
                "Small talk is formal and rigid.",
                "Small talk mainly shows goodwill rather than passes on facts.",
                "Small talk is physically tiring.",
                "Small talk should be avoided."
              ],
              answer: 1
            },
            {
              prompt: "What is the overall tone of the text?",
              options: [
                "Bitter and defensive",
                "Self-deprecating and good-humoured",
                "Formal and academic",
                "Angry and sarcastic"
              ],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "So / Such / «adjective + as» выносят акцент вперёд и требуют инверсии: So tired was he…, Such was the noise…",
        "Admittedly и That said позволяют уступить и тут же вернуть мысль в свою сторону.",
        "By and large, to put it bluntly, a case in point — готовые блоки, которые делают аргументацию связной."
      ]
    }
  ]
};
export default unit;
