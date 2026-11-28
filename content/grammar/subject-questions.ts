import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "subject-questions",
  title: "Вопросы к подлежащему: Who called? What happened? — без do и did",
  description: "Вопросы к подлежащему в английском: Who called? What happened? Почему без do, does, did, разница с вопросом к дополнению, примеры, ошибки и тест.",
  level: "A2",
  intro: "Вопрос к подлежащему задают, когда не знают, **кто** или **что** совершил действие: Who broke the window? What happened? В таких вопросах порядок слов прямой, как в утверждении, а вспомогательные do, does, did не нужны. Это одно из немногих мест, где английский вопрос строится проще, чем обычно.",
  sections: [
    {
      heading: "Как строится вопрос к подлежащему",
      text: "Вопросительное слово (**who, what, which, whose, how many**) встаёт на место подлежащего, а остальное предложение не меняется.\n\n- Anna called. → **Who called?**\n- Something happened. → **What happened?**\n\nГлагол стоит в обычной форме нужного времени: в настоящем с who / what — как с he / she (окончание -s), в прошедшем — вторая форма.",
      formula: ["Who / What + verb + …?", "Who lives here? What made that noise?"],
      examples: [
        ["Who lives in that old house?", "Кто живёт в том старом доме?"],
        ["What happened to your phone?", "Что случилось с твоим телефоном?"],
        ["Who ate my sandwich?", "Кто съел мой бутерброд?"],
        ["What makes you happy?", "Что делает тебя счастливым?"],
      ],
    },
    {
      heading: "Вопрос к подлежащему и вопрос к дополнению",
      text: "Сравни два вопроса с who:\n\n- **Who called Max?** — Кто позвонил Максу? (ответ: Anna called Max — Анна — подлежащее)\n- **Who did Max call?** — Кому позвонил Макс? (ответ: Max called Anna — Анна — дополнение)\n\nВ вопросе к **дополнению** нужен вспомогательный глагол (do, does, did) и обратный порядок. В вопросе к **подлежащему** — нет.\n\nПодсказка: если в русском вопросе слово «кто» или «что» стоит в именительном падеже и само делает действие — do не нужен.",
      formula: ["Subject: Who saw you?", "Object: Who did you see?"],
      examples: [
        ["Who invited Tom? — Kate invited him.", "Кто пригласил Тома? — Кейт его пригласила."],
        ["Who did Tom invite? — He invited Kate.", "Кого пригласил Том? — Он пригласил Кейт."],
        ["What woke you up? — The thunder.", "Что тебя разбудило? — Гром."],
        ["What did you see? — A huge owl.", "Что ты увидел? — Огромную сову."],
      ],
    },
    {
      heading: "Which, whose, how many в роли подлежащего",
      text: "Вопросительное слово может стоять вместе с существительным — и всё это вместе будет подлежащим:\n\n- **Which bus** goes to the zoo?\n- **Whose dog** is barking?\n- **How many people** live in this city?\n\nПорядок тот же: без do / does / did.",
      examples: [
        ["Which animal runs the fastest?", "Какое животное бегает быстрее всех?"],
        ["Whose phone is ringing?", "Чей телефон звонит?"],
        ["How many students passed the test?", "Сколько студентов сдали тест?"],
      ],
    },
    {
      heading: "Время и число глагола",
      text: "Вопрос к подлежащему работает в любом времени:\n\n- Present Simple: Who **knows** the answer?\n- Past Simple: Who **told** you?\n- Present Continuous: What **is happening**?\n- Present Perfect: Who **has taken** my pen?\n- Будущее: Who **will help** me?\n\nПосле who и what глагол обычно в **единственном** числе, даже если ответ во множественном: Who wants pizza? — We all do!",
      examples: [
        ["Who is making all that noise?", "Кто так шумит?"],
        ["What has changed since last year?", "Что изменилось с прошлого года?"],
        ["Who wants more tea?", "Кто хочет ещё чаю?"],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "Who did call you last night?",
      right: "Who called you last night?",
      note: "Who — подлежащее (кто позвонил), поэтому did не нужен.",
    },
    {
      wrong: "What did happen at the meeting?",
      right: "What happened at the meeting?",
      note: "What здесь — подлежащее. Вспомогательный глагол не ставится.",
    },
    {
      wrong: "Who know the way to the station?",
      right: "Who knows the way to the station?",
      note: "В настоящем времени после who глагол стоит как с he / she: с окончанием -s.",
    },
    {
      wrong: "Who you saw at the party?",
      right: "Who did you see at the party?",
      note: "Здесь who — дополнение (кого ты видел), поэтому нужен did и обратный порядок.",
    },
  ],
  quiz: [
    {
      prompt: "Who ___ this beautiful picture?",
      options: ["paints did", "painted", "did painted", "was paint"],
      answer: 1,
      explanation: "Вопрос к подлежащему (кто нарисовал): прямой порядок и Past Simple без did.",
    },
    {
      prompt: "What ___ to the old bridge? It's gone!",
      options: ["did happened", "happened", "was happen", "happen did"],
      answer: 1,
      explanation: "What — подлежащее, поэтому просто happened.",
    },
    {
      prompt: "Who ___ in the flat upstairs?",
      options: ["does lives", "live", "lives", "do live"],
      answer: 2,
      explanation: "Вопрос к подлежащему в настоящем: глагол с -s, без does.",
    },
    {
      prompt: "Who ___ you meet at the airport?",
      options: ["did", "do", "was", "has"],
      answer: 0,
      explanation: "Здесь who — дополнение (кого ты встретил), подлежащее — you. Нужен did.",
    },
    {
      prompt: "Which team ___ the match yesterday?",
      options: ["did won", "won", "win", "winned"],
      answer: 1,
      explanation: "Which team — подлежащее, действие в прошлом: won.",
    },
    {
      prompt: "How many people ___ to the concert last night?",
      options: ["came", "did came", "come", "comed"],
      answer: 0,
      explanation: "How many people — подлежащее, вспомогательный did не нужен: came.",
    },
    {
      prompt: "What ___ you laugh so much?",
      options: ["did made", "made", "makes did", "make"],
      answer: 1,
      explanation: "What — подлежащее (что заставило тебя смеяться), поэтому просто made.",
    },
  ],
  related: ["question-words", "past-simple", "present-simple", "relative-clauses"],
};

export default article;
