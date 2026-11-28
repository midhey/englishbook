import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'present-continuous',
  title: 'Present Continuous: правило, формулы и примеры',
  description: 'Present Continuous простыми словами: как образуется (am/is/are + V-ing), когда использовать, правила написания -ing, отличие от Present Simple и тест.',
  level: 'A2',
  intro:
    '**Present Continuous** (длительное настоящее) показывает действие, которое происходит **прямо сейчас** или в текущий период времени: «Я сейчас готовлю ужин», «В этом месяце он учит испанский». Ещё это время используют для твёрдых планов на ближайшее будущее.',
  sections: [
    {
      heading: 'Как образуется: to be + V-ing',
      text: 'Время состоит из двух частей: глагол **to be** (am / is / are) и основной глагол с окончанием **-ing**.\n\nПравила добавления -ing:\n\n- обычно просто **-ing**: work → working\n- глагол на немое **-e** теряет e: make → making, write → writing\n- короткий глагол «согласная + гласная + согласная» удваивает последнюю согласную: run → running, sit → sitting, swim → swimming\n- глагол на **-ie** → **-ying**: lie → lying, die → dying',
      formula: ['I + am + V-ing', 'he / she / it + is + V-ing', 'you / we / they + are + V-ing'],
      examples: [
        ['I am writing an email.', 'Я пишу письмо.'],
        ['She is making tea.', 'Она заваривает чай.'],
        ['The kids are running in the yard.', 'Дети бегают во дворе.'],
        ["We're sitting in the garden.", 'Мы сидим в саду.'],
      ],
    },
    {
      heading: 'Отрицания и вопросы',
      text: 'В отрицании ставим **not** после to be: I\'m not, he isn\'t, they aren\'t. В вопросе переставляем to be перед подлежащим. Вспомогательное do/does здесь не нужно.\n\nКороткие ответы: Yes, I am. / No, she isn\'t.',
      formula: ['I\'m not / isn\'t / aren\'t + V-ing', 'Am / Is / Are + подлежащее + V-ing ...?', 'What + is / are + подлежащее + V-ing ...?'],
      examples: [
        ["He isn't listening to me.", 'Он меня не слушает.'],
        ['Are you waiting for someone?', 'Ты кого-то ждёшь?'],
        ['What is Mia doing now?', 'Что сейчас делает Мия?'],
        ["They aren't playing football today.", 'Сегодня они не играют в футбол.'],
      ],
    },
    {
      heading: 'Когда используем Present Continuous',
      text: 'Используем это время для:\n\n- **действия в момент речи**: Be quiet, the baby is sleeping.\n- **временной ситуации** (не навсегда): I\'m staying with friends this week.\n- **развивающихся изменений**: The weather is getting colder.\n- **договорённых планов на ближайшее будущее**: We\'re meeting Dan at six tonight.\n\nСлова-маркеры: **now, right now, at the moment, today, this week, currently, these days**. Также подсказки вроде Look! / Listen!',
      examples: [
        ['Listen! Someone is knocking at the door.', 'Послушай! Кто-то стучит в дверь.'],
        ["I'm reading a long novel at the moment.", 'Сейчас я читаю толстый роман.'],
        ['Prices are going up.', 'Цены растут.'],
        ["We're flying to Rome on Friday.", 'В пятницу мы летим в Рим.'],
      ],
    },
    {
      heading: 'Глаголы, которые обычно не используют в Continuous',
      text: 'Глаголы состояния, чувств и мнений обычно используются в Present Simple, даже если речь о «сейчас»: **know, understand, want, need, like, love, hate, believe, belong, have** (в значении «иметь»), **see / hear** (в значении «воспринимать»).\n\nНельзя: I am knowing the answer. Правильно: I know the answer.\n\nНо некоторые глаголы меняют значение: I **have** a car (у меня есть) — I\'m **having** lunch (обедаю).',
      examples: [
        ['I want some water.', 'Я хочу воды.'],
        ["She doesn't understand this rule.", 'Она не понимает это правило.'],
        ["We're having dinner right now.", 'Мы сейчас ужинаем.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'I reading now.',
      right: 'I am reading now.',
      note: 'Нельзя пропускать am/is/are: форма -ing без to be не образует время.',
    },
    {
      wrong: 'She is write a letter.',
      right: 'She is writing a letter.',
      note: 'После to be глагол должен иметь окончание -ing.',
    },
    {
      wrong: 'I am wanting a coffee.',
      right: 'I want a coffee.',
      note: 'Глаголы желания, знания и чувств (want, know, love, need) обычно не употребляются в Continuous.',
    },
    {
      wrong: 'Do you working now?',
      right: 'Are you working now?',
      note: 'В вопросе Present Continuous нужен to be, а не do.',
    },
    {
      wrong: 'He is runing to the bus.',
      right: 'He is running to the bus.',
      note: 'У коротких глаголов с одной гласной перед согласной последняя согласная удваивается.',
    },
  ],
  quiz: [
    {
      prompt: 'Look! The dog ___ in the river.',
      options: ['swims', 'is swimming', 'swimming'],
      answer: 1,
      explanation: 'Look! указывает на действие в момент речи. Нужна форма is swimming, и m удваивается.',
    },
    {
      prompt: 'My parents ___ TV at the moment.',
      options: ['watch', 'are watching', 'is watching'],
      answer: 1,
      explanation: 'At the moment — маркер Present Continuous. Parents — множественное число, поэтому are.',
    },
    {
      prompt: 'Как будет «Он не спит»?',
      options: ["He doesn't sleeping.", "He isn't sleeping.", "He not is sleeping."],
      answer: 1,
      explanation: 'Отрицание: is not (isn\'t) + V-ing.',
    },
    {
      prompt: '___ you waiting for the bus?',
      options: ['Do', 'Is', 'Are'],
      answer: 2,
      explanation: 'С you нужно are. Вспомогательное do в этом времени не используется.',
    },
    {
      prompt: 'Выбери верное предложение.',
      options: ['I am knowing his name.', 'I know his name.', 'I am know his name.'],
      answer: 1,
      explanation: 'Know — глагол состояния, его обычно используют в Present Simple.',
    },
    {
      prompt: 'Write → ___ (V-ing)',
      options: ['writeing', 'writting', 'writing'],
      answer: 2,
      explanation: 'Немое -e в конце отбрасываем перед -ing: writing.',
    },
  ],
  related: ['present-simple', 'to-be', 'future-forms'],
};

export default article;
