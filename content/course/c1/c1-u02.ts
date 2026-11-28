import type { Unit } from '../../schema';

const unit: Unit = {
  id: "c1-u2",
  title: "Hypotheticals",
  description: "Смешанные условные, инвертированное if, сожаления и пожелания.",
  lessons: [
    {
      id: "c1-u2-l1",
      title: "Mixed conditionals and inverted if",
      topic: "Mixed conditionals",
      grammarRef: "mixed-conditionals",
      theory: "Обычные условные предложения связывают условие и результат в одном времени. **Смешанные условные** соединяют разные временные планы, когда прошлое влияет на настоящее или наоборот.\n\n**Прошлое условие → настоящий результат:** if + Past Perfect, would + инфинитив. If I had taken that job in Lisbon, I would be living by the sea now.\n\n**Настоящее (постоянное) условие → прошлый результат:** if + Past Simple, would have + Participle II. If she weren't so stubborn, she would have accepted help last year.\n\nВ формальной речи if часто убирают и используют **инверсию**:\n- **Had** I known… = If I had known… (третий тип и смешанные)\n- **Were** he more careful… = If he were more careful…\n- **Should** you need anything… = If you need anything… (возможное будущее)\n\nОтрицание при инверсии строится с not после подлежащего: Had we not missed the train, we would be there by now. Стягивать hadn't в начале такой конструкции не принято.\n\n**Что полезно помнить.** В гипотетическом смысле в разговорной речи допустимо и was (If I was you), но в письменном и экзаменационном английском выбирай were. Кроме того, **If it weren't for / But for** значит «если бы не»: But for your help, we would still be lost.\n\nГлавное: сначала определи, к какому времени относится условие, потом к какому результат. Подбери форму для каждой части отдельно.",
      examples: [
        [
          "If I had taken that job in Lisbon, I would be living by the sea now.",
          "Если бы я принял ту работу в Лиссабоне, сейчас жил бы у моря."
        ],
        [
          "If she weren't so stubborn, she would have accepted help last year.",
          "Не будь она так упряма, в прошлом году приняла бы помощь."
        ],
        [
          "Had I known about the delay, I would have booked another flight.",
          "Знай я о задержке, забронировал бы другой рейс."
        ],
        [
          "Were he more careful, he wouldn't have lost the files.",
          "Будь он внимательнее, не потерял бы файлы."
        ],
        [
          "Should you need anything, just call reception.",
          "Если вам что-то понадобится, звоните на ресепшен."
        ],
        [
          "But for your advice, we would still be lost.",
          "Если бы не ваш совет, мы бы до сих пор плутали."
        ]
      ],
      vocab: [
        {
          word: "hindsight",
          translation: "взгляд из будущего, «задним умом»",
          example: "With hindsight, we should have left much earlier."
        },
        {
          word: "in retrospect",
          translation: "оглядываясь назад",
          example: "In retrospect, the warning signs were obvious."
        },
        {
          word: "a missed opportunity",
          translation: "упущенная возможность",
          example: "Turning down the grant was a missed opportunity."
        },
        {
          word: "to foresee",
          translation: "предвидеть",
          example: "Nobody could have foreseen how quickly the market would collapse."
        },
        {
          word: "inevitable",
          translation: "неизбежный",
          example: "Given the weather, the cancellation was inevitable."
        },
        {
          word: "to seize an opportunity",
          translation: "ухватиться за возможность",
          example: "If she hadn't seized the opportunity, she wouldn't be running her own studio now."
        },
        {
          word: "stubborn",
          translation: "упрямый",
          example: "He is far too stubborn to ask for directions."
        },
        {
          word: "come to think of it",
          translation: "если подумать",
          example: "Come to think of it, I did see him leaving early."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "If I ___ harder at school, I would have a better job now.",
          options: [
            "studied",
            "had studied",
            "would study",
            "would have studied"
          ],
          answer: 1,
          explanation: "Условие в прошлом (Past Perfect), результат в настоящем (would + инфинитив)."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which sentence means the same as \"Had they warned us, we would have left earlier\"?",
          options: [
            "If they had warned us, we would have left earlier.",
            "If they warned us, we would leave earlier.",
            "If they hadn't warned us, we would have left earlier.",
            "They warned us, so we left earlier."
          ],
          answer: 0
        },
        {
          id: "e3",
          type: "gap",
          prompt: "If Maya ___ so shy, she would have asked for the promotion last year.",
          answers: [
            "weren't",
            "wasn't"
          ],
          hint: "to be, отрицание, Past Simple"
        },
        {
          id: "e4",
          type: "gap",
          prompt: "___ you require further information, please contact our office.",
          answers: [
            "Should"
          ],
          hint: "формальное «если вдруг»"
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение.",
          answer: "Had she left earlier she would not be stuck in traffic now.",
          distractors: [
            "if",
            "has"
          ]
        },
        {
          id: "e6",
          type: "match",
          prompt: "Сопоставь выражения с переводом.",
          pairs: [
            [
              "Were I you",
              "На твоём месте"
            ],
            [
              "Had I known",
              "Знай я об этом"
            ],
            [
              "Should you need",
              "Если вдруг вам понадобится"
            ],
            [
              "If it weren't for",
              "Если бы не"
            ],
            [
              "in retrospect",
              "оглядываясь назад"
            ]
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "Do you ever regret not moving abroad? Sometimes. If I'd accepted that offer in Oslo, I'd probably be fluent in Norwegian by now. But you'd have missed meeting Tom. True. Had I gone, we'd never have met, and I wouldn't be so happy today. So, no, not really.",
          prompt: "What does the speaker conclude?",
          options: [
            "Staying was ultimately the right decision.",
            "Moving abroad would have been better.",
            "Learning Norwegian is too difficult.",
            "Tom should move to Oslo."
          ],
          answer: 0
        },
        {
          id: "e8",
          type: "dictation",
          audio: "Had we left sooner we would be home by now."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "If we hadn't met I wouldn't be here.",
          translation: "Если бы мы не встретились, меня бы здесь не было."
        },
        {
          id: "e10",
          type: "reading",
          title: "Interview: the road not taken",
          passage: "Interviewer: Looking back, is there a decision you would change?\n\nDr Voss: Several, though I try not to dwell. If I had accepted the posting in Nairobi in my thirties, I would probably be a rather different person now, perhaps a more adventurous one. Instead I stayed in the capital because my father was ill. Had I known how little time he had left, I might have chosen the same, but I would have chosen it more consciously.\n\nInterviewer: Is that what regret means to you?\n\nDr Voss: Regret is a fair word, though I prefer \"unfinished business\". Were I to give advice to young diplomats, it would be this: nobody can calculate every outcome. Should you find yourself paralysed by the fear of choosing wrongly, remember that not choosing is also a choice, and usually the poorest one.\n\nInterviewer: You sound at peace with it.\n\nDr Voss: Not entirely. If I weren't so stubborn, I would have written to my old mentor years ago. He died last spring, and I never told him how much he mattered. That one stings. But for him, I would never have joined the service at all. So I try to pass on what he gave me, which is probably the closest thing to an apology I can manage now. And yes, I do sometimes wonder what Nairobi would have been like. I suspect I'd have loved it, and I suspect I'd have missed home.",
          questions: [
            {
              prompt: "Why did Dr Voss turn down the posting in Nairobi?",
              options: [
                "She disliked travelling",
                "Her father was ill",
                "She was offered another job",
                "Her mentor advised against it"
              ],
              answer: 1
            },
            {
              prompt: "What does Dr Voss suggest about indecision?",
              options: [
                "It is safer than making a mistake.",
                "Avoiding a choice is itself a choice, and often a poor one.",
                "It is the mark of a good diplomat.",
                "It is impossible to avoid."
              ],
              answer: 1
            },
            {
              prompt: "What can we infer about her relationship with her mentor?",
              options: [
                "They quarrelled seriously.",
                "She is sorry she never thanked him properly.",
                "He disapproved of her career.",
                "She barely remembers him."
              ],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Смешанное условное: прошлое условие даёт настоящий результат (had done → would do), или наоборот (were → would have done).",
        "В формальной речи if заменяют инверсией: Had I known…, Were he…, Should you need…",
        "If it weren't for / But for — «если бы не»: удобно для благодарностей и объяснений."
      ]
    },
    {
      id: "c1-u2-l2",
      title: "Wishes, regrets and \"it's time\"",
      topic: "Wish, if only, it's time, would rather",
      theory: "Когда мы хотим выразить сожаление или недовольство, английский сдвигает время на шаг назад, как и в условных предложениях. Прошедшее время здесь описывает **нереальность**, а не прошлое.\n\n**wish / if only + Past Simple** — сожаление о настоящем: I wish I could speak Italian. If only I lived closer.\n\n**wish / if only + Past Perfect** — сожаление о прошлом: If only I had listened to her advice. I wish we had never sold the house.\n\n**wish + would** — раздражение, желание изменить чужое поведение (не своё): I wish you wouldn't leave your shoes in the hallway. Для самого себя would не используют: нельзя I wish I would stop worrying, говорим I wish I could stop worrying.\n\n**It's (high / about) time + Past Simple** — «давно пора»: It's high time we left. Смысл настоящий или будущий, форма прошедшая.\n\n**would rather + подлежащее + Past Simple** — предпочтение, чтобы другой что-то сделал или не сделал: I'd rather you didn't mention it. Если подлежащее одно, остаётся инфинитив: I'd rather stay.\n\n**as if / as though + Past** — «как будто»: She acts as though she owned the place.\n\nВ форме to be допустимо were для всех лиц (I wish I were taller), но в разговорной речи часто слышишь was.\n\nТакие конструкции звучат живо и эмоционально, поэтому они незаменимы в рассказах о себе, письмах и интервью.",
      examples: [
        [
          "I wish I could speak Italian; it would make travelling so much easier.",
          "Хотел бы я говорить по-итальянски, это сильно упростило бы поездки."
        ],
        [
          "If only I had listened to her advice.",
          "Если бы только я послушал её совета."
        ],
        [
          "It's high time we left; the last bus goes at eleven.",
          "Давно пора уходить, последний автобус в одиннадцать."
        ],
        [
          "I'd rather you didn't mention it to anyone.",
          "Я бы предпочёл, чтобы ты никому об этом не говорил."
        ],
        [
          "I wish you wouldn't leave your shoes in the hallway.",
          "Хотелось бы, чтобы ты не оставлял обувь в коридоре."
        ],
        [
          "She acts as though she owned the place.",
          "Она ведёт себя так, будто хозяйка здесь она."
        ]
      ],
      vocab: [
        {
          word: "wishful thinking",
          translation: "принятие желаемого за действительное",
          example: "Expecting the train to be on time is wishful thinking."
        },
        {
          word: "high time",
          translation: "давно пора",
          example: "It's high time the council fixed that road."
        },
        {
          word: "would rather",
          translation: "предпочёл бы",
          example: "I'd rather you told me the truth now than later."
        },
        {
          word: "to nag",
          translation: "пилить, донимать",
          example: "I wish my brother wouldn't nag me about my diet."
        },
        {
          word: "wistful",
          translation: "с тихой грустью",
          example: "She gave a wistful smile at the old photographs."
        },
        {
          word: "to make amends",
          translation: "загладить вину",
          example: "He sent flowers to make amends for forgetting the birthday."
        },
        {
          word: "to lament",
          translation: "сокрушаться",
          example: "Critics lament that nobody reads long articles any more."
        },
        {
          word: "to dwell on",
          translation: "зацикливаться на",
          example: "There is no point dwelling on what might have been."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "It's high time you ___ your own decisions.",
          options: [
            "make",
            "made",
            "will make",
            "have made"
          ],
          answer: 1,
          explanation: "It's (high) time + Past Simple: форма прошедшая, смысл настоящий."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "I wish my neighbours ___ so much noise at night. (It really annoys me.)",
          options: [
            "wouldn't make",
            "don't make",
            "haven't made",
            "won't make"
          ],
          answer: 0,
          explanation: "Для раздражения чужим поведением используем wish + would."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "If only I ___ taken the earlier train; now we are late.",
          answers: [
            "had"
          ],
          hint: "сожаление о прошлом"
        },
        {
          id: "e4",
          type: "gap",
          prompt: "I'd rather you ___ smoke in the flat.",
          answers: [
            "didn't"
          ],
          hint: "отрицание, Past Simple"
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение.",
          answer: "She talks as though she had met every celebrity.",
          distractors: [
            "has",
            "will"
          ]
        },
        {
          id: "e6",
          type: "match",
          prompt: "Сопоставь выражения с переводом.",
          pairs: [
            [
              "wishful thinking",
              "принятие желаемого за действительное"
            ],
            [
              "high time",
              "давно пора"
            ],
            [
              "would rather",
              "предпочёл бы"
            ],
            [
              "make amends",
              "загладить вину"
            ],
            [
              "wistful",
              "с тихой грустью"
            ]
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "I wish I'd kept up the piano. When I was twelve, I hated practising, and Mum, bless her, said I could stop. Now I sit through concerts thinking, if only I'd carried on. It's about time I did something about it, so I've booked lessons. I'd rather start badly at forty than never start at all.",
          prompt: "What can we infer about the speaker?",
          options: [
            "Regrets giving up piano but is now taking action",
            "Dislikes concerts and music",
            "Is blaming their mother for the situation",
            "Plans to become a professional pianist"
          ],
          answer: 0
        },
        {
          id: "e8",
          type: "dictation",
          audio: "I wish I had never sold that guitar."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "It's high time we started the meeting.",
          translation: "Давно пора начинать встречу."
        },
        {
          id: "e10",
          type: "reading",
          title: "In defence of wishful thinking",
          passage: "We are usually told to be realistic, as though wishing were a kind of laziness. I have never quite believed it. Every invention I can name began with someone muttering, \"I wish there were a way to do this.\" If nobody had wished for a quicker road, we would still be walking.\n\nOf course, there is a difference between wishing and hoping, and the language knows it. When I say \"I wish I had more time\", I am confessing that I have not; when I say \"I hope I have time\", I am still negotiating with the future. The first is a small, honest act of mourning. The second is a plan.\n\nThe trouble starts when wishes turn into complaints. \"I wish he would listen\" is harmless once. Repeated every day for ten years, it becomes a habit that allows us to avoid the difficult conversation. It is high time we noticed the difference between a wish that moves us and a wish that merely soothes us.\n\nI would rather meet someone who regrets a few things than someone who claims to regret nothing. The first has at least looked at their own life. If only more of us did that without flinching. So here is my modest proposal: keep the wishes, but give each one a deadline. Wishes with deadlines have a curious way of turning into appointments in the diary, and appointments, unlike wishes, tend to get kept by someone.",
          questions: [
            {
              prompt: "What is the writer's attitude towards wishing?",
              options: [
                "It is a harmful form of laziness.",
                "It can be valuable, as long as it leads somewhere.",
                "It is something only inventors should do.",
                "It is always the same as hoping."
              ],
              answer: 1
            },
            {
              prompt: "According to the writer, what is the difference between wishing and hoping?",
              options: [
                "Wishing admits a present lack; hoping is still open to the future.",
                "Wishing is formal; hoping is informal.",
                "Wishing is about the past only.",
                "There is no real difference."
              ],
              answer: 0
            },
            {
              prompt: "What is the tone of the final suggestion?",
              options: [
                "Angry",
                "Light and slightly humorous",
                "Completely serious and academic",
                "Hopeless"
              ],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "wish / if only + Past Simple — о настоящем; + Past Perfect — о прошлом; + would — раздражение чужим поведением.",
        "It's (high) time и would rather + подлежащее требуют Past Simple при настоящем смысле.",
        "as if / as though + Past показывает нереальность: She acts as though she owned the place."
      ]
    }
  ]
};
export default unit;
