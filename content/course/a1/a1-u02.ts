import type { Unit } from '../../schema';

const unit: Unit = {
  id: "a1-u2",
  title: "My day. Мой день",
  description: "Рассказываем о привычках: Present Simple, время и артикли a / an / the.",
  lessons: [
    {
      id: "a1-u2-l1",
      title: "Что я делаю каждый день",
      topic: "Present Simple",
      grammarRef: "present-simple",
      theory: "Present Simple рассказывает о том, что мы делаем регулярно: каждый день, обычно, всегда.\n\nС **I, you, we, they** глагол не меняется: **I get up** at seven.\n\nС **he, she, it** к глаголу добавляем **-s** (**-es**, если он оканчивается на -o, -ch, -sh: goes, watches): **She gets up** at seven.\n\nОтрицание: **do not (don't)** и **does not (doesn't)** + обычный глагол. После doesn't -s уже не нужна: **He doesn't like tea.**\n\nВопрос: **Do** you work here? **Does** she work here?\n\nЧасто используем слова **always** (всегда), **usually** (обычно), **every day** (каждый день).",
      examples: [
        [
          "I get up at seven.",
          "Я встаю в семь."
        ],
        [
          "She works in a bank.",
          "Она работает в банке."
        ],
        [
          "We don't watch TV in the morning.",
          "Мы не смотрим телевизор утром."
        ],
        [
          "Does he drink coffee?",
          "Он пьёт кофе?"
        ],
        [
          "They usually go to bed at eleven.",
          "Они обычно ложатся спать в одиннадцать."
        ]
      ],
      vocab: [
        {
          word: "get up",
          translation: "вставать",
          example: "I get up early on Monday."
        },
        {
          word: "have breakfast",
          translation: "завтракать",
          example: "We have breakfast together."
        },
        {
          word: "go to work",
          translation: "идти на работу",
          example: "He goes to work by bus."
        },
        {
          word: "work",
          translation: "работать",
          example: "My mother works in a school."
        },
        {
          word: "study",
          translation: "учиться, изучать",
          example: "I study English every day."
        },
        {
          word: "cook dinner",
          translation: "готовить ужин",
          example: "She cooks dinner at six."
        },
        {
          word: "go to bed",
          translation: "ложиться спать",
          example: "I go to bed at eleven."
        },
        {
          word: "drink",
          translation: "пить",
          example: "Ben drinks tea in the evening."
        },
        {
          word: "usually",
          translation: "обычно",
          example: "I usually walk to school."
        },
        {
          word: "every day",
          translation: "каждый день",
          example: "They play football every day."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "He ___ coffee every morning.",
          options: [
            "drink",
            "drinks",
            "drinking"
          ],
          answer: 1,
          explanation: "С he / she / it в Present Simple к глаголу добавляем -s: drinks."
        },
        {
          id: "e2",
          type: "match",
          prompt: "Соедини выражение с переводом.",
          pairs: [
            [
              "get up",
              "вставать"
            ],
            [
              "have breakfast",
              "завтракать"
            ],
            [
              "go to work",
              "идти на работу"
            ],
            [
              "cook dinner",
              "готовить ужин"
            ],
            [
              "go to bed",
              "ложиться спать"
            ]
          ]
        },
        {
          id: "e3",
          type: "gap",
          prompt: "My sister ___ in a bank. (work)",
          answers: [
            "works"
          ],
          hint: "work + -s"
        },
        {
          id: "e4",
          type: "choice",
          prompt: "She ___ like tea.",
          options: [
            "doesn't",
            "don't",
            "isn't"
          ],
          answer: 0,
          explanation: "С she нужно doesn't, а глагол после него остаётся без -s: she doesn't like."
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение: Они ездят в школу на автобусе.",
          answer: "They go to school by bus.",
          distractors: [
            "goes"
          ]
        },
        {
          id: "e6",
          type: "listen",
          audio: "Every day Ben gets up early. He drinks coffee, reads the news, and goes to work by bike.",
          prompt: "Как Бен добирается до работы?",
          options: [
            "By bike",
            "By bus",
            "By car"
          ],
          answer: 0
        },
        {
          id: "e7",
          type: "dictation",
          audio: "My brother studies English every day."
        },
        {
          id: "e8",
          type: "gap",
          prompt: "___ you watch TV in the evening?",
          answers: [
            "Do"
          ],
          hint: "вопросительное слово-помощник"
        },
        {
          id: "e9",
          type: "speak",
          phrase: "I usually go to bed at eleven.",
          translation: "Я обычно ложусь спать в одиннадцать."
        },
        {
          id: "e10",
          type: "reading",
          title: "A day with Nina",
          passage: "Nina is a baker. She gets up at five o'clock every morning. She does not eat breakfast at home. She goes to the bakery by bike, and she makes bread there. The bakery opens at seven. Many people come and buy fresh bread. Nina works until two o'clock. Then she goes home and has lunch with her cat. In the afternoon she reads books or walks in the park. She does not watch TV. In the evening she cooks a simple dinner and calls her mother. Nina goes to bed early, at nine o'clock, because her day starts very early.",
          questions: [
            {
              prompt: "How does Nina go to the bakery?",
              options: [
                "By bus",
                "By bike",
                "On foot"
              ],
              answer: 1
            },
            {
              prompt: "What does Nina do in the afternoon?",
              options: [
                "She works",
                "She watches TV",
                "She reads or walks"
              ],
              answer: 2
            },
            {
              prompt: "When does Nina go to bed?",
              options: [
                "At nine o'clock",
                "At five o'clock",
                "At two o'clock"
              ],
              answer: 0
            }
          ]
        }
      ],
      summary: [
        "I / you / we / they + глагол; he / she / it + глагол с -s.",
        "Отрицание: don't / doesn't + глагол без -s.",
        "Вопрос: Do you…? Does she…? Ответ не нужно менять глагол."
      ]
    },
    {
      id: "a1-u2-l2",
      title: "Который час? Артикли a, an, the",
      topic: "Время и артикли",
      grammarRef: "articles",
      theory: "Время: **What time is it?** — **It is seven o'clock** (ровно семь), **half past seven** (половина восьмого, 7:30), **quarter past seven** (7:15). Во сколько что-то происходит, говорим с **at**: **at nine o'clock**.\n\nАртикли показывают, о каком предмете речь.\n\n- **a / an** — один из многих, предмет упоминается впервые. **An** ставим перед гласным звуком: **an apple**, **an umbrella**; **a** — перед согласным: **a book**.\n- **the** — конкретный предмет, понятный из ситуации или уже упомянутый: **Open the window, please.**\n\nПо-русски артиклей нет, поэтому сначала спрашивай себя: «какой-то» (a / an) или «этот самый» (the)?",
      examples: [
        [
          "It is half past seven.",
          "Сейчас половина восьмого."
        ],
        [
          "The lesson starts at nine o'clock.",
          "Урок начинается в девять часов."
        ],
        [
          "I have an apple and a sandwich.",
          "У меня есть яблоко и бутерброд."
        ],
        [
          "She is a doctor.",
          "Она врач."
        ],
        [
          "Close the door, please.",
          "Закрой дверь, пожалуйста."
        ]
      ],
      vocab: [
        {
          word: "o'clock",
          translation: "ровно… часов",
          example: "It is six o'clock."
        },
        {
          word: "half past",
          translation: "половина (после часа)",
          example: "It is half past two."
        },
        {
          word: "quarter past",
          translation: "пятнадцать минут после часа",
          example: "We meet at quarter past ten."
        },
        {
          word: "morning",
          translation: "утро",
          example: "I run in the morning."
        },
        {
          word: "afternoon",
          translation: "день (после полудня)",
          example: "We have a lesson in the afternoon."
        },
        {
          word: "evening",
          translation: "вечер",
          example: "We eat dinner in the evening."
        },
        {
          word: "early",
          translation: "рано",
          example: "My dad gets up early."
        },
        {
          word: "late",
          translation: "поздно, с опозданием",
          example: "Sorry, I am late."
        },
        {
          word: "lesson",
          translation: "урок",
          example: "Today the lesson is easy."
        },
        {
          word: "lunch",
          translation: "обед",
          example: "We have lunch at one o'clock."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "I have ___ apple for lunch.",
          options: [
            "a",
            "an",
            "the"
          ],
          answer: 1,
          explanation: "Apple начинается с гласного звука, поэтому an."
        },
        {
          id: "e2",
          type: "match",
          prompt: "Соедини время цифрами и словами.",
          pairs: [
            [
              "7:00",
              "seven o'clock"
            ],
            [
              "7:30",
              "half past seven"
            ],
            [
              "7:15",
              "quarter past seven"
            ],
            [
              "12:00",
              "twelve o'clock"
            ],
            [
              "3:30",
              "half past three"
            ]
          ]
        },
        {
          id: "e3",
          type: "gap",
          prompt: "She is ___ teacher.",
          answers: [
            "a"
          ],
          hint: "a / an / the",
          explanation: "Teacher — «какой-то учитель», слово начинается с согласного: a."
        },
        {
          id: "e4",
          type: "choice",
          prompt: "Сейчас 8:30. Что ты скажешь?",
          options: [
            "It is half past eight.",
            "It is eight o'clock.",
            "It is half past nine."
          ],
          answer: 0,
          explanation: "Half past eight — это «половина после восьми», то есть 8:30."
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение: Урок начинается в девять часов.",
          answer: "The lesson starts at nine o'clock.",
          distractors: [
            "an"
          ]
        },
        {
          id: "e6",
          type: "listen",
          audio: "The English lesson is at half past four. Please do not be late.",
          prompt: "Во сколько урок?",
          options: [
            "4:30",
            "4:15",
            "5:30"
          ],
          answer: 0
        },
        {
          id: "e7",
          type: "dictation",
          audio: "I have an apple and a banana."
        },
        {
          id: "e8",
          type: "gap",
          prompt: "Open ___ window, please. It is hot.",
          answers: [
            "the"
          ],
          hint: "конкретное окно",
          explanation: "Говорящие знают, о каком окне речь, поэтому the."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "The shop opens at nine o'clock.",
          translation: "Магазин открывается в девять часов."
        },
        {
          id: "e10",
          type: "reading",
          title: "Sam's cafe",
          passage: "Sam has a small cafe in the city. The cafe opens at half past seven. At eight o'clock a young man comes in and orders a coffee and an egg sandwich. At noon, many students come for lunch. They like the soup, and they always ask for a glass of water. In the afternoon the cafe is quiet. Sam reads a newspaper and listens to the radio. At quarter past five a woman buys a cake for her daughter. The cafe closes at six o'clock. Then Sam cleans the tables and goes home. He is tired but happy.",
          questions: [
            {
              prompt: "When does the cafe open?",
              options: [
                "At half past seven",
                "At seven o'clock",
                "At eight o'clock"
              ],
              answer: 0
            },
            {
              prompt: "What does the young man order?",
              options: [
                "Soup",
                "A coffee and an egg sandwich",
                "A cake"
              ],
              answer: 1
            },
            {
              prompt: "What does the woman buy?",
              options: [
                "A newspaper",
                "A coffee",
                "A cake"
              ],
              answer: 2
            }
          ]
        }
      ],
      summary: [
        "o'clock — ровно, half past — половина, quarter past — пятнадцать минут. Время с at.",
        "a / an — «какой-то» (an перед гласным звуком), the — «тот самый».",
        "Перед профессией ставим a / an: She is a doctor."
      ]
    }
  ]
};
export default unit;
