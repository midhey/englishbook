import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'can-could',
  title: "Can и could: умею, могу, можно — правило и примеры",
  description: "Can и could в английском: умение, возможность, разрешение и просьбы, отрицание can't, вопросы Can I…? Could you…?, ошибки и тест.",
  level: 'A1',
  intro:
    "**Can** — один из первых модальных глаголов, который стоит выучить. Им мы говорим, что умеем или можем что-то сделать, спрашиваем разрешения и просим о помощи. **Could** — его прошедшая форма («мог, умел») и заодно самый вежливый способ попросить.",
  sections: [
    {
      heading: 'Форма: can + глагол без to',
      text: "Can одинаков для всех лиц: I can, she can, they can — **никакого -s**. После него идёт глагол в начальной форме **без to**.\n\nОтрицание: **cannot** (пишется слитно) или коротко **can't**. Вопрос: Can ставим перед подлежащим, вспомогательный do не нужен.\n\nКороткие ответы: Yes, I **can**. / No, she **can't**.\n\nПроизношение: в утверждении can звучит слабо — /kən/, а can't всегда ударное — /kænt/. Поэтому на слух различай их по ударению.",
      formula: ['подлежащее + can + V', "подлежащее + can't (cannot) + V", 'Can + подлежащее + V ...?'],
      examples: [
        ['My grandmother can speak three languages.', 'Моя бабушка говорит на трёх языках.'],
        ["I can't find my keys.", 'Не могу найти ключи.'],
        ['Can you drive?', 'Ты умеешь водить машину?'],
        ["— Can Tom come to the party? — No, he can't.", '— Том сможет прийти на вечеринку? — Нет, не сможет.'],
      ],
    },
    {
      heading: 'Умение и возможность',
      text: "Русские «умею» и «могу» в английском чаще всего передаются одним словом **can**:\n\n- **умение**: I can swim. — Я умею плавать.\n- **возможность**: You can buy tickets online. — Билеты можно купить онлайн.\n\nОчень частое употребление в городе — как куда-то добраться. **You can go by bus / by metro / by taxi** или **on foot** (пешком). Заметь: **by** + транспорт без артикля, но **on foot**.",
      examples: [
        ['You can get to the airport by train.', 'До аэропорта можно доехать на поезде.'],
        ["The museum is close, so you can go on foot.", 'Музей близко, так что можно дойти пешком.'],
        ["We can't park here — it's a bus stop.", 'Здесь нельзя парковаться — это остановка.'],
        ['Can you see the tower from your window?', 'Тебе видно башню из окна?'],
      ],
    },
    {
      heading: 'Разрешение и просьбы: Can I…? Can you…?',
      text: "**Can I…?** — спрашиваем разрешения: «Можно мне…?». **Can you…?** — просим собеседника что-то сделать.\n\n**Could** в просьбах звучит мягче и вежливее, чем can. Это не прошедшее время, а просто более вежливая форма: **Could you** help me? **Could I** ask a question?\n\nОтвечать на просьбу удобно так: **Sure. / Of course. / Sorry, I can't.**\n\nА вот чтобы попросить разрешения, could подходит, но **ответ** на такую просьбу — с can: «Could I sit here?» — «Yes, of course you **can**».",
      examples: [
        ['Can I pay by card?', 'Можно расплатиться картой?'],
        ['Can you show me the way to the station?', 'Покажете мне дорогу к вокзалу?'],
        ['Could you speak a bit more slowly, please?', 'Не могли бы вы говорить чуть медленнее?'],
        ['— Could I open the window? — Yes, of course you can.', '— Можно я открою окно? — Да, конечно.'],
        ["You can't take photos in this room.", 'В этом зале фотографировать нельзя.'],
      ],
    },
    {
      heading: 'Could: умел и мог в прошлом',
      text: "**Could** — это ещё и прошедшее время от can, когда речь об **общем умении** в прошлом: «в детстве я умел…». Отрицание — **couldn't**: «не мог, не получалось».\n\nОсторожно: когда речь об **одном конкретном** успешном случае в прошлом, could в утверждении обычно не используют. Говорят просто глагол в прошедшем времени или **managed to**: We **found** the hotel. / We **managed to** find the hotel. А вот couldn't подходит и для одного случая: I **couldn't** sleep last night.",
      formula: ['подлежащее + could + V', "подлежащее + couldn't + V", 'Could + подлежащее + V ...?'],
      examples: [
        ['When I was six, I could read well.', 'В шесть лет я уже хорошо читал.'],
        ["My dad couldn't swim as a child.", 'Папа в детстве не умел плавать.'],
        ["I couldn't sleep last night — it was too hot.", 'Я не мог уснуть прошлой ночью — было слишком жарко.'],
        ['Could you ride a bike at five?', 'Ты умел кататься на велосипеде в пять лет?'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'I can to play the piano.',
      right: 'I can play the piano.',
      note: 'После can и could глагол идёт без to.',
    },
    {
      wrong: 'She cans cook very well.',
      right: 'She can cook very well.',
      note: 'Can не меняется по лицам: у него не бывает окончания -s.',
    },
    {
      wrong: 'Do you can help me?',
      right: 'Can you help me?',
      note: 'В вопросе can сам выходит вперёд, do / does с ним не используют.',
    },
    {
      wrong: "He don't can come today.",
      right: "He can't come today.",
      note: "Отрицание — can't или cannot (слитно). Don't с can не сочетается.",
    },
    {
      wrong: 'We can go there by the bus.',
      right: 'We can go there by bus.',
      note: 'После by транспорт идёт без артикля: by bus, by car, by train. Но пешком — on foot.',
    },
  ],
  quiz: [
    {
      prompt: 'My little brother ___ count to a hundred.',
      options: ['cans', 'can', 'can to'],
      answer: 1,
      explanation: 'Can одинаков для всех лиц, а глагол после него — без to.',
    },
    {
      prompt: '___ you swim?',
      options: ['Do', 'Can', 'Are'],
      answer: 1,
      explanation: 'Вопрос об умении — Can + подлежащее + глагол. Do с can не используется.',
    },
    {
      prompt: "— Can your sister ski? — No, she ___.",
      options: ["can't", "doesn't", "isn't"],
      answer: 0,
      explanation: "Короткий ответ повторяет модальный глагол: No, she can't.",
    },
    {
      prompt: "When I was ten, I ___ run very fast.",
      options: ['can', 'could', 'cans'],
      answer: 1,
      explanation: 'Общее умение в прошлом — could.',
    },
    {
      prompt: '___ you tell me the time, please?',
      options: ['Could', 'Do', 'Are'],
      answer: 0,
      explanation: 'Вежливая просьба — Could you…? Do и are здесь грамматически не подходят.',
    },
    {
      prompt: "The office is near, so I usually go there ___.",
      options: ['by foot', 'on foot', 'with foot'],
      answer: 1,
      explanation: 'Пешком — on foot. С транспортом используем by: by bus, by car.',
    },
    {
      prompt: "It was very noisy, and I ___ hear the teacher.",
      options: ["couldn't", "can't", "don't could"],
      answer: 0,
      explanation: "Речь о прошлом (was), поэтому отрицание couldn't.",
    },
  ],
  related: ['modal-verbs', 'imperatives', 'would-like', 'have-to'],
};

export default article;
