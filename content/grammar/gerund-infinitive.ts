import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "gerund-infinitive",
  title: "Герундий и инфинитив: -ing или to + глагол, правила и список глаголов",
  description: "Когда после глагола нужен герундий (-ing), а когда инфинитив (to do): списки глаголов, глаголы с разным смыслом (stop, remember, try). С тестом.",
  level: "B2",
  intro: "Если за одним глаголом следует другой, в английском он принимает одну из двух форм: герундий (enjoy swimming) или инфинитив (want to swim). Выбор определяет первый глагол, и русский язык тут не помощник, ведь мы говорим одинаково: «люблю плавать». Хорошая новость: у каждой группы глаголов есть свои закономерности, и их можно выучить.",
  sections: [
    {
      heading: "Глаголы + герундий (-ing)",
      text: "Герундий образуется добавлением -ing и звучит как существительное: «плавание», «чтение». После этих глаголов всегда ставим -ing:\n\n**enjoy, finish, avoid, mind, suggest, keep, practise, admit, deny, consider, imagine, miss, risk, give up, can't help, look forward to**.\n\nТакже герундий нужен **после предлогов**: interested in learning, good at cooking, thinking about moving. И в роли подлежащего: Swimming is great exercise.\n\nПосле look forward to, be used to, get used to частица to — это предлог, поэтому дальше идёт -ing.",
      examples: [
        ["I enjoy walking in the rain.", "Мне нравится гулять под дождём."],
        ["She avoided answering the question.", "Она избегала ответа на вопрос."],
        ["We're thinking about moving to Kazan.", "Мы думаем о переезде в Казань."],
        ["I'm looking forward to seeing you.", "Жду не дождусь встречи с тобой."],
      ],
    },
    {
      heading: "Глаголы + инфинитив (to + V)",
      text: "После этих глаголов используем инфинитив с to:\n\n**want, need, decide, hope, plan, promise, agree, refuse, learn, manage, afford, expect, offer, seem, appear**.\n\nТакже инфинитив используют:\n- **цель**: I went to the shop to buy bread;\n- **после прилагательных**: happy to help, easy to learn;\n- **после вопросительных слов**: I don't know what to do;\n- **с объектом**: want / ask / tell / allow + кого + to V: She wants me to come.\n\nПосле модальных глаголов и let/make инфинитив без to: She made me laugh. They let us go.",
      examples: [
        ["He decided to quit his job.", "Он решил уволиться с работы."],
        ["I can't afford to buy a new car.", "Я не могу позволить себе новую машину."],
        ["She asked me to wait outside.", "Она попросила меня подождать снаружи."],
        ["I use this app to learn new words.", "Я использую это приложение, чтобы учить слова."],
      ],
    },
    {
      heading: "Глаголы, после которых можно оба варианта",
      text: "**Без изменения смысла:** love, like, hate, prefer, begin, start, continue. I like swimming = I like to swim. Но would like / would love / would prefer — только с инфинитивом: I'd like to go.\n\n**С изменением смысла:**\n- **stop** + -ing — прекратить действие: He stopped smoking. **stop** + to V — остановиться, чтобы сделать: He stopped to smoke.\n- **remember / forget** + -ing — помнить (забыть) то, что было: I remember locking the door. + to V — помнить (забыть) сделать: Remember to lock the door.\n- **try** + -ing — попробовать как эксперимент: Try restarting it. + to V — стараться: I tried to open the window.\n- **regret**, **go on**, **mean** — тоже меняют смысл.",
      examples: [
        ["I stopped to buy coffee on the way.", "Я остановился, чтобы купить кофе по дороге."],
        ["I stopped buying coffee and started drinking tea.", "Я перестал покупать кофе и начал пить чай."],
        ["Don't forget to call your mum.", "Не забудь позвонить маме."],
        ["I'll never forget meeting her for the first time.", "Я никогда не забуду, как впервые с ней встретился."],
        ["Try adding some salt.", "Попробуй добавить немного соли."],
      ],
    },
    {
      heading: "Как запоминать и не путаться",
      text: "Практические советы:\n\n- учи глаголы вместе с моделью: **enjoy doing**, **decide to do**;\n- глаголы **завершённости и избегания** (finish, avoid, quit, give up) обычно с -ing;\n- глаголы **намерения, планов и желаний** (want, hope, plan, decide) — с to;\n- **после предлога** — только -ing;\n- в сомнении смотри в словарь: хорошие словари показывают модель управления.\n\nНе переживай, если спутаешь: носитель поймёт, а привычка придёт с практикой.",
      examples: [
        ["He gave up trying after three attempts.", "Он бросил попытки после трёх неудач."],
        ["She hopes to study in Canada.", "Она надеется учиться в Канаде."],
        ["Thanks for helping me!", "Спасибо, что помог мне!"],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "I enjoy to read books.",
      right: "I enjoy reading books.",
      note: "После enjoy, finish, avoid, mind, suggest — только герундий.",
    },
    {
      wrong: "She decided going home.",
      right: "She decided to go home.",
      note: "После decide, want, hope, plan, promise — инфинитив с to.",
    },
    {
      wrong: "I'm interested to learn Italian.",
      right: "I'm interested in learning Italian.",
      note: "После предлога всегда герундий.",
    },
    {
      wrong: "I look forward to see you.",
      right: "I look forward to seeing you.",
      note: "В look forward to частица to — предлог, поэтому дальше -ing.",
    },
    {
      wrong: "My boss made me to stay late.",
      right: "My boss made me stay late.",
      note: "После make и let (в значении «заставить» и «позволить») инфинитив без to.",
    },
  ],
  quiz: [
    {
      prompt: "She suggested ___ a taxi.",
      options: ["to take", "taking", "take", "to taking"],
      answer: 1,
      explanation: "После suggest всегда герундий.",
    },
    {
      prompt: "We can't afford ___ a bigger flat.",
      options: ["renting", "rent", "to rent", "to renting"],
      answer: 2,
      explanation: "Afford требует инфинитива с to.",
    },
    {
      prompt: "I stopped ___ at the gas station because the tank was empty.",
      options: ["to buy fuel", "buying fuel", "buy fuel", "to buying fuel"],
      answer: 0,
      explanation: "Остановился, чтобы сделать что-то (цель): stop + to V.",
    },
    {
      prompt: "Remember ___ the lights when you leave.",
      options: ["turning off", "to turn off", "turn off", "to turning off"],
      answer: 1,
      explanation: "Не забыть сделать в будущем: remember + to V.",
    },
    {
      prompt: "He's good at ___ people laugh.",
      options: ["make", "to make", "making", "made"],
      answer: 2,
      explanation: "После предлога at нужен герундий.",
    },
    {
      prompt: "The teacher let us ___ early.",
      options: ["to leave", "leaving", "leave", "to leaving"],
      answer: 2,
      explanation: "После let инфинитив без to.",
    },
  ],
  related: ["modal-verbs", "reported-speech", "future-forms"],
};

export default article;
