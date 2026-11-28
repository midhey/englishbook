import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'present-simple',
  title: 'Present Simple: правило, формулы и примеры',
  description: 'Present Simple простыми словами: когда использовать, как образуются утверждения, отрицания и вопросы, окончание -s, слова-маркеры, ошибки и тест.',
  level: 'A1',
  intro:
    '**Present Simple** — простое настоящее время. Мы используем его, когда говорим о привычках, регулярных действиях, расписаниях и фактах, которые верны всегда: «Я хожу в спортзал по вторникам», «Вода кипит при 100 градусах». Это первое время, которое стоит выучить как следует.',
  sections: [
    {
      heading: 'Утверждения: глагол и окончание -s',
      text: 'Для I, you, we, they берём глагол в начальной форме. Для he, she, it (и любого одного человека, предмета) добавляем окончание **-s / -es**.\n\nПравила написания:\n\n- обычно просто **-s**: work → works\n- после -s, -sh, -ch, -x, -o добавляем **-es**: watch → watches, go → goes\n- согласная + y → **-ies**: study → studies\n- гласная + y → просто -s: play → plays\n- особая форма: have → **has**',
      formula: ['I / you / we / they + V', 'he / she / it + V-s / V-es'],
      examples: [
        ['I walk to work every day.', 'Я хожу на работу пешком каждый день.'],
        ['My brother plays the guitar.', 'Мой брат играет на гитаре.'],
        ['She studies in the evening.', 'Она учится по вечерам.'],
        ['The bus goes past our house.', 'Автобус проезжает мимо нашего дома.'],
      ],
    },
    {
      heading: 'Отрицание: do not / does not',
      text: 'Для отрицания нужен вспомогательный глагол **do / does** + **not**. После does основной глагол **без -s**: окончание уже «перешло» к вспомогательному.\n\nСокращения: do not → **don\'t**, does not → **doesn\'t**.',
      formula: ['I / you / we / they + don\'t + V', 'he / she / it + doesn\'t + V'],
      examples: [
        ["I don't drink coffee in the evening.", 'Я не пью кофе вечером.'],
        ["He doesn't like fish.", 'Он не любит рыбу.'],
        ["Our neighbours don't have a car.", 'У наших соседей нет машины.'],
      ],
    },
    {
      heading: 'Вопросы: Do / Does в начале',
      text: 'В общем вопросе (на «да/нет») ставим **Do** или **Does** перед подлежащим. Основной глагол снова без -s.\n\nКороткие ответы: Yes, I do. / No, she doesn\'t.\n\nВ специальном вопросе вопросительное слово идёт перед do/does: **Where** do you live? **What time** does the film start?',
      formula: ['Do + I / you / we / they + V ...?', 'Does + he / she / it + V ...?', 'Where / What / When + do / does + подлежащее + V ...?'],
      examples: [
        ['Do you speak Italian?', 'Ты говоришь по-итальянски?'],
        ['Does Lucy work on Saturdays?', 'Люси работает по субботам?'],
        ['What time does the shop close?', 'Во сколько закрывается магазин?'],
        ['Where do they usually eat lunch?', 'Где они обычно обедают?'],
      ],
    },
    {
      heading: 'Когда используем Present Simple',
      text: 'Present Simple нужен для:\n\n- **привычек и повторяющихся действий**: I check my mail every morning.\n- **постоянных фактов**: The sun rises in the east.\n- **состояний** (love, know, want, need, live): My aunt lives in Kazan.\n- **расписаний** (поезда, фильмы, уроки): The train leaves at 7:15.\n\nСлова-маркеры: **always, usually, often, sometimes, rarely, never, every day / week, on Mondays, in the morning**.\n\nНаречия частоты (always, never и др.) стоят **перед** основным глаголом, но **после** to be: She **often** reads. She **is often** late.',
      examples: [
        ['I usually take a shower before breakfast.', 'Обычно я принимаю душ перед завтраком.'],
        ['Water freezes at zero degrees.', 'Вода замерзает при нуле градусов.'],
        ['The concert starts at eight.', 'Концерт начинается в восемь.'],
        ['He is never late for class.', 'Он никогда не опаздывает на урок.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'She work in a bank.',
      right: 'She works in a bank.',
      note: 'В 3-м лице единственного числа к глаголу нужно добавить -s: she works, he plays, it goes.',
    },
    {
      wrong: "He doesn't likes tea.",
      right: "He doesn't like tea.",
      note: 'После does/doesn\'t окончание -s не нужно — оно уже есть в does.',
    },
    {
      wrong: 'Do she speak English?',
      right: 'Does she speak English?',
      note: 'С he / she / it в вопросе нужно does, а не do.',
    },
    {
      wrong: 'I am go to school every day.',
      right: 'I go to school every day.',
      note: 'В Present Simple не нужен to be перед основным глаголом. Конструкция am/is/are + глагол — это уже другое время.',
    },
    {
      wrong: 'I go always to the gym on Monday.',
      right: 'I always go to the gym on Monday.',
      note: 'Наречие частоты ставим перед основным глаголом.',
    },
  ],
  quiz: [
    {
      prompt: 'My cousin ___ tennis on Sundays.',
      options: ['play', 'plays', 'is play'],
      answer: 1,
      explanation: 'My cousin = he, поэтому к глаголу добавляем -s: plays.',
    },
    {
      prompt: 'We ___ meat very often.',
      options: ["doesn't eat", "don't eat", "don't eats"],
      answer: 1,
      explanation: 'С we нужно don\'t, а основной глагол остаётся в начальной форме.',
    },
    {
      prompt: '___ your sister live near you?',
      options: ['Do', 'Is', 'Does'],
      answer: 2,
      explanation: 'Your sister = she, значит в вопросе нужно Does, а глагол live — без -s.',
    },
    {
      prompt: 'Как правильно: «Он изучает историю»?',
      options: ['He studys history.', 'He studies history.', 'He study history.'],
      answer: 1,
      explanation: 'Согласная + y → меняем y на -ies: studies.',
    },
    {
      prompt: 'Где правильно стоит always?',
      options: ['She always is happy.', 'She is always happy.', 'Always she is happy.'],
      answer: 1,
      explanation: 'Наречия частоты стоят после глагола to be и перед основными глаголами.',
    },
    {
      prompt: 'The film ___ at 9 p.m., so we have time.',
      options: ['starts', 'start', 'is start'],
      answer: 0,
      explanation: 'Расписание — типичное использование Present Simple. The film = it, поэтому starts.',
    },
  ],
  related: ['to-be', 'present-continuous', 'past-simple'],
};

export default article;
