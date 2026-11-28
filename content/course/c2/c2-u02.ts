import type { Unit } from '../../schema';

const unit: Unit = {
  id: "c2-u2",
  title: "Nuance",
  description: "Идиомы и фразовые глаголы, смягчение высказываний и тонкие оттенки значения.",
  lessons: [
    {
      id: "c2-u2-l1",
      title: "Idioms and idiomatic phrasal verbs",
      topic: "Idioms and phrasal verbs",
      theory: "**Идиома** — устойчивое выражение, значение которого нельзя вывести из отдельных слов: bite the bullet не про пули, а про «стиснуть зубы и сделать неприятное». **Идиоматический фразовый глагол** (fall through, brush off, come across) тоже работает как единое целое.\n\nКак учить идиомы так, чтобы они работали:\n- **Учи в предложениях**, а не списками. Идиома живёт в контексте: We'll have to play it by ear = у нас нет плана, будем действовать по обстановке.\n- **Следи за формой.** Многие идиомы застыли: нельзя «bite a bullet» или «at a face value». Артикли и предлоги меняют смысл.\n- **Различай регистр.** Burn the midnight oil звучит литературно, а a bit of a long shot — разговорно. Cross that bridge when we come to it подойдёт и в переговорах, и в чате.\n- **Не пересаливай.** Две идиомы в абзаце — украшение, пять — карикатура. Носители часто используют идиому как подмигивание: «ты же понимаешь, о чём я».\n\n**Фразовые глаголы с идиоматическим значением:**\n- fall through — сорваться (о сделке, планах)\n- brush off / brush aside — отмахнуться\n- come across — наткнуться; произвести впечатление\n- play down — преуменьшать\n- drum up — собрать, привлечь (поддержку)\n- wind up — оказаться, закончить\n\n**Разделяемость:** у переходных фразовых глаголов существительное можно поставить в середину (brush the criticism off), а местоимение обязательно: brush it off.\n\nПереводить идиомы буквально нельзя, ищи функциональный эквивалент: at face value — «за чистую монету».",
      examples: [
        [
          "He's been burning the midnight oil to meet the deadline.",
          "Он засиживается допоздна, чтобы успеть к сроку."
        ],
        [
          "Don't take it at face value; there's more to the story.",
          "Не принимай это за чистую монету, там есть подробности."
        ],
        [
          "The negotiations fell through at the last minute.",
          "Переговоры сорвались в последнюю минуту."
        ],
        [
          "She brushed off the criticism with a shrug.",
          "Она отмахнулась от критики пожатием плеч."
        ],
        [
          "It's a bit of a long shot, but it might work.",
          "Затея маловероятная, но может сработать."
        ],
        [
          "We have no schedule, so we'll just play it by ear.",
          "У нас нет расписания, будем действовать по обстановке."
        ]
      ],
      vocab: [
        {
          word: "to burn the midnight oil",
          translation: "работать допоздна",
          example: "The whole team burned the midnight oil before the launch."
        },
        {
          word: "at face value",
          translation: "за чистую монету",
          example: "I would not take his promises at face value."
        },
        {
          word: "to fall through",
          translation: "сорваться, не состояться",
          example: "Our holiday plans fell through when the airline went bust."
        },
        {
          word: "to brush off",
          translation: "отмахнуться",
          example: "He brushed off every offer of help."
        },
        {
          word: "a long shot",
          translation: "маловероятная затея",
          example: "Applying for the job was a long shot, but she got it."
        },
        {
          word: "to play it by ear",
          translation: "действовать по обстановке",
          example: "I haven't planned the evening; let's play it by ear."
        },
        {
          word: "to bite the bullet",
          translation: "стиснуть зубы и сделать",
          example: "I finally bit the bullet and booked the dentist."
        },
        {
          word: "to drum up support",
          translation: "заручиться поддержкой",
          example: "She spent weeks drumming up support for the campaign."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "The deal looked certain, but at the last moment it ___.",
          options: [
            "fell through",
            "fell over",
            "fell for",
            "fell back"
          ],
          answer: 0,
          explanation: "Fall through = сорваться, не состояться."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "If you take a claim \"with a pinch of salt\", you ___.",
          options: [
            "believe it completely",
            "doubt it somewhat",
            "find it delicious",
            "ignore it rudely"
          ],
          answer: 1
        },
        {
          id: "e3",
          type: "gap",
          prompt: "I know it's unpleasant, but we'll just have to bite the ___.",
          answers: [
            "bullet"
          ],
          hint: "идиома: «стиснуть зубы»"
        },
        {
          id: "e4",
          type: "gap",
          prompt: "She brushed ___ his apology and walked away.",
          answers: [
            "off",
            "aside"
          ],
          hint: "отмахнуться"
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение.",
          answer: "Nobody knew the schedule so we played it by ear.",
          distractors: [
            "play",
            "plays"
          ]
        },
        {
          id: "e6",
          type: "match",
          prompt: "Сопоставь идиомы с переводом.",
          pairs: [
            [
              "a long shot",
              "маловероятная затея"
            ],
            [
              "burn the midnight oil",
              "работать допоздна"
            ],
            [
              "at face value",
              "за чистую монету"
            ],
            [
              "the elephant in the room",
              "очевидная, но замалчиваемая проблема"
            ],
            [
              "on the fence",
              "не определившийся"
            ]
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "How did the pitch go? Honestly, it was touch and go. The projector died, so I had to wing it. Brave. Foolhardy, more like. But the client loved the improvisation, and we got the contract by the skin of our teeth.",
          prompt: "How does the speaker feel about the pitch in hindsight?",
          options: [
            "Relieved, but aware it was risky",
            "Proud that everything went to plan",
            "Angry with the client",
            "Embarrassed about losing the contract"
          ],
          answer: 0
        },
        {
          id: "e8",
          type: "dictation",
          audio: "We'll cross that bridge when we come to it."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "That's easier said than done.",
          translation: "Легко сказать, да трудно сделать."
        },
        {
          id: "e10",
          type: "reading",
          title: "My grandmother's proverbs",
          passage: "My grandmother learnt English at fifty, mostly from the radio, and she collected idioms the way other people collect stamps. She never quite mastered them. She would announce that it was \"raining cats and dogs\" and then, a minute later, that we should \"not look a gift horse in the mouth\" about a perfectly ordinary umbrella. We loved her for it, even as we winced.\n\nIt took me years to understand why she clung to them. For her, an idiom was not decoration; it was proof of belonging. To say that someone was \"on the fence\" or that a plan had \"fallen through\" meant she had crossed a border that no grammar book could help her cross. The grammar was easy. The music was hard.\n\nI think of her whenever I teach advanced students, who are often a little too keen on idioms. They arrive with lists, and they scatter phrases through their essays like confetti. I tell them what nobody told her: that an idiom is a pinch of spice, not the meal, and that the best ones go unnoticed because they fit so naturally. Yet I never want to dampen the instinct. Behind every misplaced proverb there is someone who wants to sound like the people around them.\n\nShe died last winter. At the funeral someone said that she had left us in good hands. My grandmother would have been delighted, though she would certainly have said we were \"out of the woods.\"",
          questions: [
            {
              prompt: "Why did the grandmother collect idioms?",
              options: [
                "She had to pass an exam.",
                "They made her feel she belonged in the language.",
                "She wanted to teach them.",
                "She disliked grammar books."
              ],
              answer: 1
            },
            {
              prompt: "What does \"the grammar was easy. The music was hard\" imply?",
              options: [
                "She disliked music.",
                "Mastering rhythm and natural usage is harder than learning rules.",
                "She was good at grammar tests.",
                "Idioms have no grammar."
              ],
              answer: 1
            },
            {
              prompt: "What is the writer's attitude towards her grandmother's mistakes?",
              options: [
                "Embarrassed and critical",
                "Affectionate and amused",
                "Indifferent",
                "Resentful"
              ],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Идиомы учи в целых предложениях и не меняй их форму: bite the bullet, at face value.",
        "Идиоматические фразовые глаголы (fall through, brush off, drum up) работают как единое целое; местоимение ставится в середину: brush it off.",
        "Одна-две идиомы на абзац — украшение; больше — перебор."
      ]
    },
    {
      id: "c2-u2-l2",
      title: "Hedging, softening and connotation",
      topic: "Hedging and connotation",
      theory: "**Hedging** (хеджирование) — смягчение утверждений, чтобы не звучать слишком категорично, особенно в споре, науке и вежливом общении. По-русски это «кажется», «пожалуй», «в некоторой степени». В английском такие приёмы обязательны для делового и академического тона.\n\nКак смягчать:\n- **Вводные глаголы:** It would seem / appear that…, This suggests that…\n- **Модальные и наречия:** may, might, arguably, somewhat, to some extent, rather, fairly.\n- **Отрицательное смягчение:** That's not entirely accurate (вместо That's wrong), I'm not convinced that…\n- **Вежливые просьбы:** I was wondering whether you might…, Would you mind if…\n- **Вводные формулы:** With respect, …, If I may, …, To be fair, …\n\n**Коннотация** — эмоциональная окраска слова. Слова могут иметь одно значение, но разный оттенок:\n- thrifty (бережливый, одобрительно) vs. stingy (скупой, осуждающе)\n- assertive (уверенный, настойчивый) vs. pushy (навязчивый)\n- slim (стройный) vs. skinny (худой, неприятно)\n- curious (любознательный) vs. nosy (любопытный не в меру)\n\nСуществует ещё **эвфемизм** — мягкое слово вместо резкого: passed away вместо died, between jobs вместо unemployed.\n\n**Практический совет.** Прежде чем сказать нечто резкое, подбери смягчитель; прежде чем использовать эмоциональное слово, проверь его коннотацию в словаре примеров. Ошибка в оттенке может превратить комплимент в оскорбление.\n\nНо не перестарайся: цепочка из трёх смягчителей подряд (It might perhaps seem somewhat…) звучит неуверенно и утомляет.",
      examples: [
        [
          "It would appear that the figures are somewhat optimistic.",
          "Похоже, цифры несколько оптимистичны."
        ],
        [
          "I was wondering whether you might have a moment to look at this.",
          "Не найдётся ли у вас минутки взглянуть на это?"
        ],
        [
          "With respect, I'm not convinced that's entirely accurate.",
          "При всём уважении, я не уверен, что это совсем верно."
        ],
        [
          "She is assertive, whereas he is merely pushy.",
          "Она напориста в хорошем смысле, а он просто навязчив."
        ],
        [
          "The proposal is, to a certain extent, flawed.",
          "Предложение в некоторой степени несовершенно."
        ],
        [
          "He's thrifty; his brother is plain stingy.",
          "Он бережлив, а его брат просто скуп."
        ]
      ],
      vocab: [
        {
          word: "tentative",
          translation: "предварительный, осторожный",
          example: "We reached a tentative agreement, subject to approval."
        },
        {
          word: "arguably",
          translation: "можно утверждать",
          example: "It is arguably the best film of the decade."
        },
        {
          word: "somewhat",
          translation: "несколько, отчасти",
          example: "The results were somewhat disappointing."
        },
        {
          word: "assertive",
          translation: "уверенный, настойчивый",
          example: "Being assertive is not the same as being aggressive."
        },
        {
          word: "pushy",
          translation: "навязчивый, напористый (неодобрительно)",
          example: "The salesman was so pushy that we left the shop."
        },
        {
          word: "thrifty",
          translation: "бережливый",
          example: "My grandmother was thrifty and never wasted food."
        },
        {
          word: "stingy",
          translation: "скупой",
          example: "He is too stingy to leave a tip."
        },
        {
          word: "connotation",
          translation: "коннотация, оттенок значения",
          example: "The word \"cheap\" has a negative connotation in this context."
        },
        {
          word: "euphemism",
          translation: "эвфемизм",
          example: "\"Let go\" is a common euphemism for \"dismissed\"."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Which is the most tactful way to disagree with a colleague?",
          options: [
            "That's wrong.",
            "I'm not entirely convinced that's the whole picture.",
            "You clearly have not read the report.",
            "Nobody agrees with you."
          ],
          answer: 1,
          explanation: "Отрицание плюс смягчитель (not entirely convinced) оставляет собеседнику возможность сохранить лицо."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which word carries the most negative connotation?",
          options: [
            "slender",
            "skinny",
            "slim",
            "lean"
          ],
          answer: 1,
          explanation: "Skinny обычно подразумевает «слишком худой» и звучит неодобрительно."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "It would ___ that the deadline has been missed.",
          answers: [
            "seem",
            "appear"
          ],
          hint: "вводный глагол-смягчитель"
        },
        {
          id: "e4",
          type: "gap",
          prompt: "I'm not ___ sure that I agree with that conclusion.",
          answers: [
            "entirely",
            "quite",
            "totally",
            "completely",
            "fully",
            "altogether",
            "wholly"
          ],
          hint: "смягчение: «не совсем»"
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение.",
          answer: "I was wondering whether you could possibly lend me a hand.",
          distractors: [
            "wonder",
            "can"
          ]
        },
        {
          id: "e6",
          type: "match",
          prompt: "Сопоставь слова с оттенком значения.",
          pairs: [
            [
              "thrifty",
              "бережливый (одобрительно)"
            ],
            [
              "stingy",
              "скупой (осуждающе)"
            ],
            [
              "assertive",
              "настойчивый (одобрительно)"
            ],
            [
              "pushy",
              "навязчивый (неодобрительно)"
            ],
            [
              "arguably",
              "можно утверждать"
            ]
          ]
        },
        {
          id: "e7",
          type: "listen",
          audio: "Thanks for the draft. It's a solid start, and the second section is arguably the strongest. I did wonder whether the introduction might be a touch long, though. Perhaps we could trim it a little? Otherwise, I'd say it's nearly there.",
          prompt: "What does the manager really think about the introduction?",
          options: [
            "It should be shortened",
            "It is perfect as it is",
            "It should be rewritten completely",
            "It is the strongest part"
          ],
          answer: 0
        },
        {
          id: "e8",
          type: "dictation",
          audio: "It would seem that we may have misjudged him."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "With respect, I see it rather differently.",
          translation: "При всём уважении, я вижу это несколько иначе."
        },
        {
          id: "e10",
          type: "reading",
          title: "The art of the soft no",
          passage: "The English are often accused of being unable to say no. That is not quite fair. They can say it perfectly well; they simply prefer to do so in a code that outsiders find impossible to crack. \"That's an interesting idea\" often means that it will never be mentioned again. \"I'll bear it in mind\" means no. \"With the greatest respect\" means you are about to be told, firmly, that you are wrong.\n\nThe code is not designed to deceive. It is designed to protect the relationship while delivering unwelcome news. A flat refusal creates a loser; a hedged refusal lets everyone leave with their dignity. When a manager says that the report is \"somewhat ambitious\", she is not praising its ambition. She is giving you an opportunity to withdraw it without anyone having said the word failure.\n\nThere is, of course, a cost. Anyone who takes these phrases at face value can walk away believing that a plan has been approved when it has been quietly buried. Colleagues from more direct cultures sometimes feel they are being managed rather than informed. I have seen entire meetings end with each side certain that it had won.\n\nThe skill, then, is to be fluent in both directions. Learn to decode the gentle phrases, but also learn when clarity is kinder than courtesy. A sentence such as \"I'm afraid that won't be possible\" can be soft and still unambiguous. That, arguably, is the highest form of the art.",
          questions: [
            {
              prompt: "What does \"I'll bear it in mind\" usually mean in this context?",
              options: [
                "Yes, definitely",
                "No, politely",
                "Maybe later",
                "I did not hear you"
              ],
              answer: 1
            },
            {
              prompt: "According to the writer, why is the code used?",
              options: [
                "To deceive colleagues",
                "To protect the relationship while refusing",
                "To save time",
                "To sound more formal"
              ],
              answer: 1
            },
            {
              prompt: "What is the writer's final recommendation?",
              options: [
                "Always be blunt.",
                "Avoid hedging entirely.",
                "Combine softness with clarity.",
                "Learn only the direct phrases."
              ],
              answer: 2
            }
          ]
        }
      ],
      summary: [
        "Смягчай категоричность: It would seem that…, not entirely, to some extent, arguably, I was wondering whether…",
        "Слова с близким значением могут иметь разную окраску: thrifty / stingy, assertive / pushy, slim / skinny.",
        "Не перестарайся со смягчителями: мягкий отказ всё равно должен быть понятным."
      ]
    }
  ]
};
export default unit;
