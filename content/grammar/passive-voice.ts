import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "passive-voice",
  title: "Passive Voice: страдательный залог в английском с примерами",
  description: "Страдательный залог (Passive Voice) просто: формула be + V3 во всех временах, когда использовать, by-агент и частые ошибки. Примеры и тест.",
  level: "B1",
  intro: "В активном залоге подлежащее само совершает действие («Курьер доставил посылку»). В пассивном (страдательном) на первом месте то, что получает действие («Посылку доставили»). Мы используем passive, когда исполнитель неизвестен, неважен или очевиден, а также в новостях, инструкциях и научных текстах.",
  sections: [
    {
      heading: "Как образуется Passive Voice",
      text: "Общая формула: **to be в нужном времени + третья форма глагола (V3)**.\n\nКак перейти от актива к пассиву:\n- объект активного предложения становится подлежащим;\n- глагол to be меняется по времени, а смысловой глагол ставится в V3;\n- исполнитель (если нужен) вводится предлогом **by**.\n\nВремя действия определяет только форма to be, поэтому достаточно уверенно знать, как to be выглядит в нужном времени.",
      formula: [
        "Present Simple:  am / is / are + V3",
        "Past Simple:  was / were + V3",
        "Present Perfect:  have / has been + V3",
        "Future Simple:  will be + V3",
        "Present Continuous:  am / is / are being + V3",
        "Модальные:  can / must / should + be + V3",
      ],
      examples: [
        ["English is spoken all over the world.", "На английском говорят по всему миру."],
        ["The bridge was built in 1998.", "Мост был построен в 1998 году."],
        ["The documents have been signed.", "Документы подписаны."],
        ["The results will be announced on Friday.", "Результаты объявят в пятницу."],
      ],
    },
    {
      heading: "Когда нужен пассив",
      text: "**1. Исполнитель неизвестен:** My bike was stolen (кто украл — не знаем).\n\n**2. Исполнитель неважен или очевиден:** The suspect was arrested (понятно, что полицией).\n\n**3. Важнее результат или объект:** The old theatre has been restored.\n\n**4. Официальный или нейтральный стиль:** инструкции, новости, объявления, научные статьи.\n\nКогда исполнитель всё же важен, добавляем by: The song was written by my friend.",
      examples: [
        ["My wallet was stolen on the metro.", "Мой кошелёк украли в метро."],
        ["Visitors are not allowed to feed the animals.", "Посетителям не разрешается кормить животных."],
        ["This novel was written by a young author.", "Этот роман написал молодой автор."],
      ],
    },
    {
      heading: "Пассив в разных временах: сравнение",
      text: "Смотри, как одно и то же предложение выглядит в активе и пассиве:\n\n- Active (Past Simple): A famous chef cooked the dinner.\n- Passive: The dinner was cooked by a famous chef.\n\nОбрати внимание на **Present Continuous** и **Present Perfect**: в пассиве у них появляется being и been соответственно. Past Continuous в пассиве: was being built.\n\nПассив редко используется с Future Continuous и Perfect Continuous — такие формы звучат тяжело, их лучше заменять активом.",
      examples: [
        ["The road is being repaired right now.", "Дорогу сейчас ремонтируют."],
        ["The house was being painted when we arrived.", "Дом красили, когда мы приехали."],
        ["The problem has been solved.", "Проблема решена."],
      ],
    },
    {
      heading: "Особенности: два объекта, непереходные глаголы и get",
      text: "Некоторые глаголы имеют два объекта (give, send, show, tell). Пассив можно строить от любого, но чаще начинаем с человека: She was given a gift (Ей подарили подарок).\n\nНепереходные глаголы (happen, arrive, die, sleep, go) в пассиве не употребляются, потому что у них нет объекта: «The accident was happened» — ошибка.\n\nВ разговорной речи вместо be часто используют **get** для неожиданных или нежелательных событий: He got fired. My phone got stolen.\n\nПассив с модальными: The form must be signed (Форму нужно подписать).",
      examples: [
        ["She was offered a new job last month.", "Ей предложили новую работу в прошлом месяце."],
        ["The accident happened at night.", "Авария случилась ночью."],
        ["The window must be closed before you leave.", "Окно нужно закрыть перед уходом."],
        ["Our team got beaten in the final.", "Нашу команду разгромили в финале."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "The window broke by the wind.",
      right: "The window was broken by the wind.",
      note: "В пассиве обязательны to be и V3. Без was получается активное предложение, которое по смыслу не подходит.",
    },
    {
      wrong: "The accident was happened yesterday.",
      right: "The accident happened yesterday.",
      note: "Happen, arrive, die, sleep не имеют объекта, поэтому пассива у них нет.",
    },
    {
      wrong: "The letter was wrote by Anna.",
      right: "The letter was written by Anna.",
      note: "В пассиве нужна третья форма глагола: write — wrote — written.",
    },
    {
      wrong: "The cake was eaten with my sister.",
      right: "The cake was eaten by my sister.",
      note: "Исполнитель действия вводится предлогом by, а не with (with — это инструмент: cut with a knife).",
    },
  ],
  quiz: [
    {
      prompt: "This church ___ in the 15th century.",
      options: ["built", "was built", "is built", "has built"],
      answer: 1,
      explanation: "Past Simple Passive: was/were + V3. Церковь строили в XV веке: was built.",
    },
    {
      prompt: "The new rules ___ next week.",
      options: ["will announce", "are announcing", "will be announced", "will announced"],
      answer: 2,
      explanation: "Правила объявят (кто-то объявит): Future Passive, will be + V3.",
    },
    {
      prompt: "Look! The streets ___ by workers right now.",
      options: ["clean", "are being cleaned", "are cleaned", "have cleaned"],
      answer: 1,
      explanation: "Действие происходит сейчас: Present Continuous Passive, are being + V3.",
    },
    {
      prompt: "Our car ___ yet.",
      options: ["hasn't been repaired", "wasn't repaired", "isn't repairing", "hasn't repaired"],
      answer: 0,
      explanation: "Слово yet — маркер Present Perfect: hasn't been repaired.",
    },
    {
      prompt: "Какое предложение правильное?",
      options: ["The film was seen by million people.", "The meeting was happened at noon.", "The cake was baked by my grandmother.", "A lot of money stolen from the shop."],
      answer: 2,
      explanation: "В верном предложении есть was и V3 baked, исполнитель введён предлогом by.",
    },
    {
      prompt: "The form ___ before Friday.",
      options: ["must sign", "must be signed", "must been signed", "must signed"],
      answer: 1,
      explanation: "С модальным глаголом пассив строится так: must + be + V3.",
    },
  ],
  related: ["past-simple", "present-perfect", "modal-verbs"],
};

export default article;
