import type { Unit } from '../../schema';

const unit: Unit = {
  id: "a1-u1",
  title: "Hello! Я и ты",
  description: "Знакомимся: глагол to be, местоимения, приветствия и числа до двадцати.",
  lessons: [
    {
      id: "a1-u1-l1",
      title: "Я, ты, он: глагол to be",
      topic: "Глагол to be",
      grammarRef: "to-be",
      theory: "Глагол **to be** («быть») нужен почти в каждом английском предложении. По-русски мы говорим «Я студент», а по-английски обязательно добавляем глагол: **I am a student**.\n\nФормы в настоящем времени:\n\n- I **am**\n- he / she / it **is**\n- you / we / they **are**\n\nВ разговоре формы обычно сокращают: I'm, she's, we're.\n\nЧтобы задать вопрос, ставим глагол на первое место: **Are you a teacher?** Для отрицания добавляем **not**: **He is not (isn't) at home.**\n\nМестоимения: I — я, you — ты / вы, he — он, she — она, it — оно (о предметах и животных), we — мы, they — они.",
      examples: [
        [
          "I am Anna.",
          "Я Анна."
        ],
        [
          "You are my friend.",
          "Ты мой друг."
        ],
        [
          "He is from Spain.",
          "Он из Испании."
        ],
        [
          "She is not a teacher.",
          "Она не учитель."
        ],
        [
          "Are they at school?",
          "Они в школе?"
        ]
      ],
      vocab: [
        {
          word: "hello",
          translation: "привет, здравствуйте",
          example: "Hello, my name is Olga."
        },
        {
          word: "goodbye",
          translation: "до свидания",
          example: "Goodbye, see you tomorrow."
        },
        {
          word: "name",
          translation: "имя, название",
          example: "My name is Ben."
        },
        {
          word: "student",
          translation: "студент, ученик",
          example: "She is a student."
        },
        {
          word: "teacher",
          translation: "учитель",
          example: "Our teacher is kind."
        },
        {
          word: "friend",
          translation: "друг, подруга",
          example: "Tom is my friend."
        },
        {
          word: "from",
          translation: "из, от",
          example: "We are from Russia."
        },
        {
          word: "country",
          translation: "страна",
          example: "Canada is a big country."
        },
        {
          word: "happy",
          translation: "счастливый, довольный",
          example: "I am happy today."
        },
        {
          word: "at home",
          translation: "дома",
          example: "My parents are at home."
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Выбери форму to be: I ___ a student.",
          options: [
            "am",
            "is",
            "are"
          ],
          answer: 0,
          explanation: "С местоимением I всегда используется am: I am."
        },
        {
          id: "e2",
          type: "match",
          prompt: "Подбери русский перевод местоимения.",
          pairs: [
            [
              "I",
              "я"
            ],
            [
              "you",
              "ты / вы"
            ],
            [
              "he",
              "он"
            ],
            [
              "she",
              "она"
            ],
            [
              "we",
              "мы"
            ],
            [
              "they",
              "они"
            ]
          ]
        },
        {
          id: "e3",
          type: "gap",
          prompt: "She ___ from Italy.",
          answers: [
            "is"
          ],
          hint: "to be",
          explanation: "С he / she / it используем is."
        },
        {
          id: "e4",
          type: "choice",
          prompt: "Какой вопрос правильный?",
          options: [
            "Are you happy?",
            "You are happy?",
            "Is you happy?"
          ],
          answer: 0,
          explanation: "В вопросе to be идёт перед местоимением, а с you всегда нужна форма are."
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение: Мои друзья дома.",
          answer: "My friends are at home.",
          distractors: [
            "is"
          ]
        },
        {
          id: "e6",
          type: "listen",
          audio: "Hello! My name is Tom. I am from Canada.",
          prompt: "Откуда Том?",
          options: [
            "From Canada",
            "From Spain",
            "From England"
          ],
          answer: 0
        },
        {
          id: "e7",
          type: "dictation",
          audio: "She is my teacher."
        },
        {
          id: "e8",
          type: "gap",
          prompt: "We ___ not at school today.",
          answers: [
            "are"
          ],
          hint: "to be",
          explanation: "С we, you, they используем are."
        },
        {
          id: "e9",
          type: "speak",
          phrase: "Nice to meet you. I am Max.",
          translation: "Приятно познакомиться. Я Макс."
        },
        {
          id: "e10",
          type: "reading",
          title: "Meet Lena",
          passage: "Hello! My name is Lena. I am twenty-five years old. I am from Poland, but now I am in London. I am a nurse. My brother is a student. His name is Peter. He is twenty-one. Peter and I are very good friends. On Sunday we are at home. Our mother is a teacher, and our father is a driver. They are in Poland. They are happy, and we are happy too. Today the weather is nice, and the park is near my flat.",
          questions: [
            {
              prompt: "Where is Lena from?",
              options: [
                "Poland",
                "London",
                "Spain"
              ],
              answer: 0
            },
            {
              prompt: "What is Peter?",
              options: [
                "A nurse",
                "A student",
                "A driver"
              ],
              answer: 1
            },
            {
              prompt: "Where are Lena's parents?",
              options: [
                "In London",
                "In the park",
                "In Poland"
              ],
              answer: 2
            }
          ]
        }
      ],
      summary: [
        "Формы to be: I am, he / she / it is, you / we / they are.",
        "Вопрос: глагол на первое место — Are you…? Is she…?",
        "Отрицание: добавь not — is not (isn't), are not (aren't)."
      ]
    },
    {
      id: "a1-u1-l2",
      title: "Привет! Приветствия и числа",
      topic: "Приветствия и числа",
      grammarRef: "to-be",
      theory: "Вот несколько фраз, которые понадобятся в первую минуту знакомства:\n\n- **Hello! / Hi!** — Привет!\n- **Good morning / afternoon / evening** — Доброе утро / добрый день / добрый вечер\n- **How are you?** — Как дела? Ответ: **I am fine, thank you.**\n- **What is your name?** — Как тебя зовут?\n- **How old are you?** — Сколько тебе лет? Ответ: **I am twenty.**\n\nОбрати внимание: возраст по-английски тоже говорим с глаголом to be (I **am** twenty), а слово «лет» можно не добавлять.\n\nЧисла: 1 one, 2 two, 3 three, 4 four, 5 five, 6 six, 7 seven, 8 eight, 9 nine, 10 ten, 11 eleven, 12 twelve, 13 thirteen, 15 fifteen, 20 twenty.",
      examples: [
        [
          "Good morning! How are you?",
          "Доброе утро! Как дела?"
        ],
        [
          "I am fine, thank you.",
          "У меня всё хорошо, спасибо."
        ],
        [
          "What is your name?",
          "Как тебя зовут?"
        ],
        [
          "How old are you? I am fifteen.",
          "Сколько тебе лет? Мне пятнадцать."
        ],
        [
          "My phone number is five, two, seven.",
          "Мой номер телефона — пять, два, семь."
        ]
      ],
      vocab: [
        {
          word: "good morning",
          translation: "доброе утро",
          example: "Good morning, Mr. Smith!"
        },
        {
          word: "good evening",
          translation: "добрый вечер",
          example: "Good evening, everyone."
        },
        {
          word: "please",
          translation: "пожалуйста (просьба)",
          example: "Sit down, please."
        },
        {
          word: "thank you",
          translation: "спасибо",
          example: "Thank you for your help."
        },
        {
          word: "how old",
          translation: "сколько лет",
          example: "How old is your sister?"
        },
        {
          word: "five",
          translation: "пять",
          example: "I have five books."
        },
        {
          word: "ten",
          translation: "десять",
          example: "The lesson is ten minutes long."
        },
        {
          word: "twelve",
          translation: "двенадцать",
          example: "My brother is twelve."
        },
        {
          word: "twenty",
          translation: "двадцать",
          example: "There are twenty students here."
        },
        {
          word: "number",
          translation: "число, номер",
          example: "What is your phone number?"
        }
      ],
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Что ты скажешь, когда встречаешь друга утром?",
          options: [
            "Good morning!",
            "Good night!",
            "Goodbye!"
          ],
          answer: 0,
          explanation: "Good night говорят перед сном, goodbye — при расставании."
        },
        {
          id: "e2",
          type: "match",
          prompt: "Соедини число и цифру.",
          pairs: [
            [
              "three",
              "3"
            ],
            [
              "seven",
              "7"
            ],
            [
              "eleven",
              "11"
            ],
            [
              "fifteen",
              "15"
            ],
            [
              "twenty",
              "20"
            ]
          ]
        },
        {
          id: "e3",
          type: "gap",
          prompt: "How ___ are you? — I am twelve.",
          answers: [
            "old"
          ],
          hint: "возраст"
        },
        {
          id: "e4",
          type: "choice",
          prompt: "Выбери подходящий ответ на вопрос «How are you?»",
          options: [
            "I am fine, thank you.",
            "I am Anna.",
            "I am ten."
          ],
          answer: 0,
          explanation: "How are you? — это «Как дела?», а не «Как тебя зовут?» и не «Сколько лет?»."
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери предложение: Мне пятнадцать лет.",
          answer: "I am fifteen years old.",
          distractors: [
            "is"
          ]
        },
        {
          id: "e6",
          type: "listen",
          audio: "Hi! I am Kate. I am fourteen, and my brother is nine.",
          prompt: "Сколько лет брату Кейт?",
          options: [
            "9",
            "14",
            "19"
          ],
          answer: 0
        },
        {
          id: "e7",
          type: "dictation",
          audio: "Good morning, how are you?"
        },
        {
          id: "e8",
          type: "gap",
          prompt: "— Thank you! — You are ___.",
          answers: [
            "welcome"
          ],
          hint: "пожалуйста (в ответ на «спасибо»)"
        },
        {
          id: "e9",
          type: "speak",
          phrase: "Hello! How are you today?",
          translation: "Привет! Как дела сегодня?"
        },
        {
          id: "e10",
          type: "reading",
          title: "At the language club",
          passage: "Mia is at a language club. A man at the desk says, \"Good morning! What is your name?\" \"Good morning. My name is Mia.\" \"How old are you, Mia?\" \"I am nineteen.\" \"Thank you. Is this your phone number?\" \"No, it is not. My number is two, one, seven, four, eight.\" \"Great! Welcome to the club, Mia. The first class is in room twelve.\" \"Thank you very much. Goodbye!\" \"Goodbye, Mia. Have a nice day!\" Mia is happy. She is a new student, and she is ready for her first class.",
          questions: [
            {
              prompt: "How old is Mia?",
              options: [
                "Nineteen",
                "Eighteen",
                "Twelve"
              ],
              answer: 0
            },
            {
              prompt: "Which room is the first class in?",
              options: [
                "Room seven",
                "Room twelve",
                "Room nine"
              ],
              answer: 1
            },
            {
              prompt: "Who is Mia?",
              options: [
                "A teacher",
                "A man at the desk",
                "A new student"
              ],
              answer: 2
            }
          ]
        }
      ],
      summary: [
        "Hello! и Hi! — для знакомых, Good morning / evening — вежливее.",
        "Возраст: I am fifteen (глагол to be + число).",
        "Числа 1–20: one, two, three… twelve… twenty."
      ]
    }
  ]
};
export default unit;
