import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "present-perfect-continuous",
  title: "Present Perfect Continuous: формула, for и since, отличие от Present Perfect",
  description: "Present Perfect Continuous: формула have been + -ing, for и since, вопросы и отрицания, разница с Present Perfect, частые ошибки и тест.",
  level: "B1",
  intro: "Present Perfect Continuous рассказывает о действии, которое началось в прошлом и длится до сих пор (или только что закончилось и его следы видны). По-русски мы обычно говорим просто в настоящем: «Я учу английский уже два года». В английском здесь нужно have been + -ing, и чаще всего рядом стоят for или since.",
  sections: [
    {
      heading: "Формула: have been + глагол с -ing",
      text: "Время собирается из трёх частей: **have/has** + **been** + **глагол с -ing**. Has — для he, she, it, have — для всех остальных.\n\nВ разговоре have и has почти всегда сокращаются: I've been, she's been.",
      formula: [
        "I / you / we / they + have been + V-ing",
        "he / she / it + has been + V-ing",
        "Отрицание: have / has + not + been + V-ing",
        "Вопрос: Have / Has + подлежащее + been + V-ing?",
      ],
      examples: [
        ["I've been learning to drive since March.", "Я учусь водить с марта."],
        ["Nora has been working at the bakery for six years.", "Нора работает в пекарне уже шесть лет."],
        ["We haven't been sleeping well lately.", "В последнее время мы плохо спим."],
        ["How long have you been waiting?", "Сколько ты уже ждёшь?"],
      ],
    },
    {
      heading: "for и since: сколько длится и с какого момента",
      text: "Эти два слова — главные спутники времени.\n\n- **for** + отрезок времени: for ten minutes, for two years, for ages.\n- **since** + точка отсчёта: since Monday, since 2019, since I moved here.\n\nВопрос о длительности задаём с **How long…?** Русское «уже» отдельным словом обычно не переводится: его смысл и так заложен во времени.",
      formula: ["for + период (for three hours)", "since + момент (since nine o'clock)"],
      examples: [
        ["It's been snowing for three hours.", "Снег идёт уже три часа."],
        ["They've been living in Denver since they got married.", "Они живут в Денвере с тех пор, как поженились."],
        ["How long has Leo been playing the drums?", "Сколько Лео уже играет на барабанах?"],
      ],
    },
    {
      heading: "Видимый результат: «чем ты занимался?»",
      text: "Второе употребление — действие только что закончилось (или прервалось), а его следы видны сейчас: мокрые волосы, усталость, беспорядок. Здесь важен сам процесс, а не результат.",
      examples: [
        ["Your eyes are red. Have you been crying?", "У тебя красные глаза. Ты плакала?"],
        ["I'm exhausted — I've been cleaning the garage all morning.", "Я без сил: всё утро разбирал гараж."],
        ["The ground is wet. It's been raining.", "Земля мокрая. Шёл дождь."],
      ],
    },
    {
      heading: "Present Perfect или Present Perfect Continuous?",
      text: "**Present Perfect** (have + V3) отвечает на вопрос «сколько сделано, что готово». **Present Perfect Continuous** — «как долго длится процесс».\n\n- I've written three emails. (результат: три письма готовы)\n- I've been writing emails all day. (процесс: весь день этим занят)\n\nЕсли называешь количество (three, five pages, twice), нужен Present Perfect. Если длительность (all day, for hours) — чаще Continuous.\n\nГлаголы состояния (know, like, believe, own, understand) в Continuous не ставят: I've known her for years, а не I've been knowing.",
      examples: [
        ["Sam has read four chapters.", "Сэм прочитал четыре главы."],
        ["Sam has been reading since lunch.", "Сэм читает с обеда."],
        ["I've had this bike for ten years.", "У меня этот велосипед уже десять лет."],
      ],
    },
    {
      heading: "Достижения и долгие усилия",
      text: "Удобная связка в рассказе о себе: Continuous показывает, как долго ты к чему-то шёл, а Present Perfect — чего уже добился.\n\nВ некоторых глаголах (live, work, study, teach) разница почти исчезает: I've lived here for five years и I've been living here for five years значат одно и то же. Continuous звучит чуть более «временно» и живо.",
      examples: [
        ["I've been training for months, and I've finally run a marathon!", "Я тренировался несколько месяцев и наконец пробежал марафон!"],
        ["She's been saving for a long time, so she's bought a car.", "Она долго копила и вот купила машину."],
        ["We've been working on this app since spring.", "Мы работаем над этим приложением с весны."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "I study English for three years.",
      right: "I've been studying English for three years.",
      note: "Русское «учу уже три года» — настоящее время, но в английском действие, которое длится до сих пор, требует Present Perfect (Continuous).",
    },
    {
      wrong: "She has been working here since five years.",
      right: "She has been working here for five years.",
      note: "С периодом времени — for, а since только с точкой отсчёта (since 2020, since Monday).",
    },
    {
      wrong: "I've been knowing him since school.",
      right: "I've known him since school.",
      note: "Know — глагол состояния, в Continuous он не употребляется.",
    },
    {
      wrong: "I've been writing five reports today.",
      right: "I've written five reports today.",
      note: "Когда называем количество готового, нужен Present Perfect, а не Continuous.",
    },
    {
      wrong: "How long are you waiting here?",
      right: "How long have you been waiting here?",
      note: "Вопрос «сколько уже?» про длящееся действие задаётся в Present Perfect Continuous.",
    },
  ],
  quiz: [
    {
      prompt: "We ___ for the bus for twenty minutes, and it still isn't here.",
      options: ["are waiting", "have been waiting", "waited", "wait"],
      answer: 1,
      explanation: "Действие началось в прошлом и продолжается сейчас, есть for + период: Present Perfect Continuous.",
    },
    {
      prompt: "Mila has been playing the violin ___ she was seven.",
      options: ["for", "since", "from", "during"],
      answer: 1,
      explanation: "После пропуска — момент начала (she was seven), поэтому since.",
    },
    {
      prompt: "I've been working in this office ___ two years.",
      options: ["since", "for", "ago", "from"],
      answer: 1,
      explanation: "Two years — отрезок времени, с ним употребляется for.",
    },
    {
      prompt: "Your hands are covered in paint! What ___?",
      options: ["have you been doing", "have you done", "are you doing", "did you do"],
      answer: 0,
      explanation: "Видимые следы недавнего процесса (краска на руках) — Present Perfect Continuous.",
    },
    {
      prompt: "Tom ___ three cups of coffee this morning.",
      options: ["has been drinking", "has drunk", "is drinking", "drinks"],
      answer: 1,
      explanation: "Названо количество (three cups) — это результат, поэтому Present Perfect.",
    },
    {
      prompt: "I ___ Anna since we were at college.",
      options: ["have been knowing", "am knowing", "have known", "know"],
      answer: 2,
      explanation: "Know — глагол состояния, в Continuous не ставится; длительность до сих пор передаёт Present Perfect.",
    },
    {
      prompt: "How long ___ she been learning Japanese?",
      options: ["did", "is", "have", "has"],
      answer: 3,
      explanation: "Вопрос в Present Perfect Continuous строится с has для she: How long has she been…?",
    },
  ],
  related: ["present-perfect", "present-continuous", "stative-verbs"],
};

export default article;
