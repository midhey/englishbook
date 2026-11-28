import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "future-time-clauses",
  title: "Future time clauses: when, as soon as, until + Present вместо will",
  description: "Придаточные времени о будущем: when, as soon as, until, before, after + Present Simple вместо will. Present Perfect в придаточных, ошибки и тест.",
  level: "B1",
  intro: "Когда говоришь о будущем и в предложении есть when, as soon as, until, before, after, ставь в эту часть настоящее время, а не will: «Позвоню, когда приеду» — I'll call you when I arrive. По-русски в обеих частях будущее, поэтому эта ошибка у нас одна из самых частых. Правило то же, что и для if в First Conditional.",
  sections: [
    {
      heading: "Главное правило: в придаточном нет will",
      text: "Предложение состоит из двух частей: **главной** (там будущее: will, going to, повелительное наклонение) и **придаточного времени** (после when, as soon as и т. п.). В придаточном стоит **Present Simple**, хотя смысл — будущий.\n\nЧасти можно менять местами. Если придаточное идёт первым, ставим запятую.",
      formula: [
        "will + V … when / as soon as / until + Present Simple",
        "When + Present Simple, will + V",
      ],
      examples: [
        ["I'll text you when I get home.", "Я напишу тебе, когда доберусь до дома."],
        ["When the guests arrive, we'll open the cake.", "Когда придут гости, мы разрежем торт."],
        ["Lock the door before you leave.", "Запри дверь, перед тем как уйдёшь."],
        ["She's going to travel after she finishes school.", "Она собирается путешествовать, после того как окончит школу."],
      ],
    },
    {
      heading: "Союзы времени: when, as soon as, until и другие",
      text: "Все эти слова работают по одному правилу:\n\n- **when** — когда;\n- **as soon as** — как только;\n- **until / till** — пока не, до тех пор, пока (отрицание уже внутри!);\n- **before / after** — до того как / после того как;\n- **once** — как только, после того как;\n- **by the time** — к тому времени, как;\n- **while** — пока, в то время как.\n\nОсобенно коварен **until**: русское «пока не придёт» переводится утвердительно — until she comes.",
      examples: [
        ["Call me as soon as you hear any news.", "Позвони мне, как только услышишь новости."],
        ["We'll wait here until the rain stops.", "Мы подождём здесь, пока не кончится дождь."],
        ["Once you sign the form, you can start.", "Как только подпишешь форму, можешь начинать."],
        ["By the time you wake up, I'll be on the plane.", "К тому времени, как ты проснёшься, я буду в самолёте."],
      ],
    },
    {
      heading: "Present Perfect в придаточном: «когда закончу»",
      text: "Если нужно подчеркнуть, что одно действие **завершится раньше** другого, в придаточном ставят **Present Perfect**. Особенно часто — после when, as soon as, after, until, once.\n\nЧасто Present Simple тоже возможен, но Present Perfect делает акцент: «сначала закончу, потом…».",
      formula: ["when / as soon as / after + have / has + V3, will + V"],
      examples: [
        ["I'll lend you the book when I've finished it.", "Я дам тебе книгу, когда дочитаю её."],
        ["You can go out as soon as you've done your homework.", "Можешь идти гулять, как только сделаешь уроки."],
        ["Don't decide until you've seen the apartment.", "Не принимай решения, пока не увидишь квартиру."],
      ],
    },
    {
      heading: "Когда will всё-таки можно: when в вопросе",
      text: "Правило касается только **придаточных времени**. Если when — вопросительное слово («когда?») или вводит дополнение («не знаю, когда…»), will ставится как обычно.\n\n- When will you be back? — прямой вопрос.\n- I don't know when he'll be back. — «не знаю, когда» (это не условие времени, а что именно я не знаю).\n- I'll tell you when he's back. — «скажу, когда он вернётся» (придаточное времени, без will).",
      examples: [
        ["When will the results be ready?", "Когда будут готовы результаты?"],
        ["Nobody knows when the new station will open.", "Никто не знает, когда откроется новая станция."],
        ["I'll let you know when the results are ready.", "Я сообщу тебе, когда будут готовы результаты."],
      ],
    },
    {
      heading: "Планы на жизнь и карьеру",
      text: "Придаточные времени удобны, когда рассказываешь о планах: что сделаешь после учёбы, когда накопишь денег, как только найдёшь работу. Главная часть может быть с will, going to, might или с Present Continuous для договорённостей.",
      examples: [
        ["After I graduate, I'm going to work abroad for a year.", "После того как окончу университет, я собираюсь год поработать за границей."],
        ["When I've saved enough, I might open a small café.", "Когда накоплю достаточно, может быть, открою маленькое кафе."],
        ["I won't change jobs until I find something better.", "Я не буду менять работу, пока не найду что-то получше."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "I'll call you when I will arrive.",
      right: "I'll call you when I arrive.",
      note: "В придаточном времени о будущем ставится Present Simple, will только в главной части.",
    },
    {
      wrong: "We'll wait until he doesn't come.",
      right: "We'll wait until he comes.",
      note: "Until уже значит «пока не», поэтому глагол после него утвердительный.",
    },
    {
      wrong: "As soon as she will get the letter, she will reply.",
      right: "As soon as she gets the letter, she will reply.",
      note: "As soon as подчиняется тому же правилу, что и when: без will.",
    },
    {
      wrong: "I don't know when she comes back.",
      right: "I don't know when she'll come back.",
      note: "Здесь when — не союз времени, а начало вопроса «когда?», который стал частью предложения. Будущее выражаем обычным will.",
    },
  ],
  quiz: [
    {
      prompt: "I'll send you the photos as soon as I ___ home.",
      options: ["will get", "get", "got", "am getting"],
      answer: 1,
      explanation: "После as soon as в значении будущего — Present Simple.",
    },
    {
      prompt: "When you ___ Lisa, give her my best wishes.",
      options: ["will see", "see", "would see", "saw"],
      answer: 1,
      explanation: "Придаточное времени о будущем: Present Simple, а главная часть — повелительное наклонение.",
    },
    {
      prompt: "Let's stay inside until the storm ___.",
      options: ["won't pass", "will pass", "doesn't pass", "passes"],
      answer: 3,
      explanation: "Until = «пока не», отрицание уже в нём. Нужен утвердительный Present Simple.",
    },
    {
      prompt: "You can borrow my laptop after I ___ my essay.",
      options: ["have finished", "will finish", "will have finished", "would finish"],
      answer: 0,
      explanation: "Подчёркиваем, что сначала закончу: Present Perfect в придаточном. Will после after не ставится.",
    },
    {
      prompt: "When ___ the new bridge open?",
      options: ["does", "will", "is", "has"],
      answer: 1,
      explanation: "Это прямой вопрос «когда?», а не придаточное времени, поэтому будущее с will.",
    },
    {
      prompt: "Before she ___ to Canada, she will sell her car.",
      options: ["will move", "moves", "moved", "would move"],
      answer: 1,
      explanation: "Before — союз времени, в придаточном Present Simple.",
    },
    {
      prompt: "By the time we ___ at the party, everyone will have left.",
      options: ["arrive", "will arrive", "arrived", "would arrive"],
      answer: 0,
      explanation: "By the time — тоже союз времени: в придаточной части Present Simple.",
    },
  ],
  related: ["future-forms", "conditionals", "present-perfect"],
};

export default article;
