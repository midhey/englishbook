import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'wishes',
  title: "Wish и if only: сожаления и желания — I wish I knew, it's time, would rather",
  description: "Wish и if only в английском: I wish I knew, I wish I had known, wish + would, а также it's time и would rather. Формулы, примеры, ошибки и тест.",
  level: 'B2',
  intro: "Конструкция I wish… помогает сказать «жаль, что…» или «вот бы…»: пожалеть о настоящем, о прошлом или выразить раздражение чужим поведением. Главный секрет: после wish время сдвигается на шаг назад, как в условных предложениях. Те же «нереальные» формы работают и в выражениях it's time и would rather — их разберём в конце.",
  sections: [
    {
      heading: 'Wish + Past Simple: жаль, что сейчас не так',
      text: 'Чтобы пожалеть о **настоящем**, ставим после wish **Past Simple** (или Past Continuous). Прошедшая форма здесь — не про прошлое, а про нереальность.\n\nПо-русски чаще всего получается «жаль, что не…» — обрати внимание: **в английском утверждение превращается в отрицание и наоборот**. «Жаль, что у меня нет машины» = I wish I **had** a car.\n\nС to be после I/he/she/it в аккуратной речи — **were**: I wish I were taller. В разговоре допускается was.\n\nДля умения в настоящем — **could**: I wish I could swim.',
      formula: ['wish + Past Simple / Past Continuous', 'wish + could + V'],
      examples: [
        ['I wish I had more free time.', 'Жаль, что у меня мало свободного времени.'],
        ['I wish I were on vacation right now.', 'Вот бы сейчас оказаться в отпуске.'],
        ["She wishes she didn't live so far from the office.", 'Ей жаль, что она живёт так далеко от офиса.'],
        ['I wish I could play the guitar.', 'Жаль, что я не умею играть на гитаре.'],
      ],
    },
    {
      heading: 'Wish + Past Perfect: жаль, что так было в прошлом',
      text: 'Сожаление о **прошлом** — **wish + had + V3**. Изменить уже ничего нельзя, остаётся только жалеть.\n\nЕсли речь о том, что не получилось, можно использовать **could have + V3**: I wish I could have come — жаль, что я не смог прийти.',
      formula: ['wish + had + V3', 'wish + could have + V3'],
      examples: [
        ['I wish I had taken that job in Berlin.', 'Жаль, что я не согласился на ту работу в Берлине.'],
        ["He wishes he hadn't sold his old bike.", 'Он жалеет, что продал свой старый велосипед.'],
        ['I wish we had brought an umbrella.', 'Зря мы не взяли зонт.'],
        ['I wish I could have helped you more.', 'Жаль, что я не смог помочь тебе больше.'],
      ],
    },
    {
      heading: 'Wish + would: раздражение и желание перемен',
      text: '**wish + would + V** выражает недовольство тем, что **кто-то другой** (или что-то) ведёт себя так, как нам не нравится, и желание, чтобы это изменилось: I wish you would stop interrupting me.\n\nВажно:\n\n- С тем же подлежащим would не используют: не I wish I would…, а I wish I could… или I wish I + Past.\n- С глаголами состояния would не ставят: I wish you were here (а не would be here).\n- Про погоду и вещи — тоже можно: I wish it would stop raining.',
      formula: ['wish + someone + would + V'],
      examples: [
        ['I wish my neighbors would turn their music down.', 'Хоть бы соседи сделали музыку потише.'],
        ['I wish you would tell me the truth.', 'Хоть бы ты сказал мне правду.'],
        ['I wish the bus would come.', 'Скорей бы уже пришёл автобус.'],
      ],
    },
    {
      heading: 'If only: то же, но эмоциональнее',
      text: '**If only** работает по тем же правилам, что и wish, но звучит сильнее: «если бы только…», «эх, вот бы…».\n\n- If only + Past — о настоящем: If only I knew her number!\n- If only + had V3 — о прошлом: If only I had listened to you!\n- If only + would — о желаемой перемене: If only he would call!\n\nДля обычной надежды на реальное будущее используют **hope + Present/will**, а не wish: I hope you feel better soon.',
      examples: [
        ['If only I knew her number!', 'Если бы я только знал её номер!'],
        ['If only we had left five minutes earlier!', 'Эх, выйти бы нам на пять минут раньше!'],
        ['I hope you pass the exam.', 'Надеюсь, ты сдашь экзамен.'],
      ],
    },
    {
      heading: "It's time и would rather (C1)",
      text: "**It's (high / about) time + Past Simple** — «пора бы уже»: действие должно было начаться раньше, и это немного упрёк. It's time we **left**. Нейтральный вариант без упрёка — It's time **to** leave.\n\n**Would rather** — «предпочёл бы»:\n\n- о себе — **would rather + V** (без to): I'd rather stay in tonight. Отрицание: I'd rather not.\n- о другом человеке — **would rather + someone + Past Simple** (настоящее/будущее): I'd rather you **didn't** smoke here.\n- о другом в прошлом — **would rather + someone + had V3**: I'd rather you had asked me first.\n\nСравнение — **would rather … than**: I'd rather walk than wait for the bus.",
      formula: ["It's (high) time + someone + Past Simple", 'would rather + V', 'would rather + someone + Past Simple / had V3'],
      examples: [
        ["It's high time you found a proper job.", 'Тебе давно пора найти нормальную работу.'],
        ["It's late — it's time we went home.", 'Уже поздно, нам пора домой.'],
        ["I'd rather you didn't tell Mom about this.", 'Я бы предпочёл, чтобы ты не рассказывал маме об этом.'],
        ["I'd rather cook at home than eat out again.", 'Я лучше приготовлю дома, чем опять пойду в кафе.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'I wish I have a bigger apartment.',
      right: 'I wish I had a bigger apartment.',
      note: 'После wish о настоящем — Past Simple: время сдвигается на шаг назад.',
    },
    {
      wrong: "I wish I didn't go to that party yesterday.",
      right: "I wish I hadn't gone to that party yesterday.",
      note: 'Сожаление о прошлом — wish + Past Perfect (had + V3).',
    },
    {
      wrong: 'I wish I would speak French.',
      right: 'I wish I could speak French.',
      note: 'Wish + would — только о чужом поведении. О своём умении — could.',
    },
    {
      wrong: 'I wish you will get the job.',
      right: 'I hope you get the job.',
      note: 'Пожелание реального будущего — hope. Wish здесь означал бы сожаление.',
    },
    {
      wrong: "I'd rather you don't call me after ten.",
      right: "I'd rather you didn't call me after ten.",
      note: 'Would rather + другое подлежащее требует Past Simple, даже когда речь о настоящем или будущем.',
    },
  ],
  quiz: [
    {
      prompt: "I wish I ___ how to fix this — I'd do it myself.",
      options: ['know', 'knew', 'had known', 'would know'],
      answer: 1,
      explanation: 'Сожаление о настоящем: wish + Past Simple.',
    },
    {
      prompt: 'I wish I ___ to the doctor last week. Now my cough is worse.',
      options: ['went', 'would go', 'had gone', 'have gone'],
      answer: 2,
      explanation: 'Сожаление о прошлом (last week): wish + had + V3.',
    },
    {
      prompt: 'I wish my brother ___ borrowing my clothes without asking!',
      options: ['would stop', 'stops', 'will stop', 'stopped'],
      answer: 0,
      explanation: 'Раздражение из-за чужого поведения и желание, чтобы оно изменилось: wish + would + V.',
    },
    {
      prompt: '___ I had listened to your advice!',
      options: ['If', 'Only if', 'If only', 'Even if'],
      answer: 2,
      explanation: 'Эмоциональное «если бы только…» — If only + Past Perfect о прошлом.',
    },
    {
      prompt: "I ___ you enjoy your trip to Mexico!",
      options: ['wish', 'hope', 'would rather', 'wished'],
      answer: 1,
      explanation: 'Надежда на реальное будущее с Present Simple — hope. Wish + Present Simple невозможен.',
    },
    {
      prompt: "It's almost midnight. It's time the kids ___ to bed.",
      options: ['to go', 'went', 'will go', 'have gone'],
      answer: 1,
      explanation: "It's time + подлежащее + Past Simple: «пора бы уже».",
    },
    {
      prompt: "I'd rather you ___ the windows open. It's freezing.",
      options: ["don't leave", "didn't leave", "won't leave", "not leave"],
      answer: 1,
      explanation: 'Would rather + другое подлежащее + Past Simple — о настоящем или будущем.',
    },
    {
      prompt: "I'd rather ___ the train than fly.",
      options: ['to take', 'took', 'take', 'taking'],
      answer: 2,
      explanation: 'Would rather о себе — инфинитив без to.',
    },
  ],
  related: ['conditionals', 'mixed-conditionals', 'unreal-past', 'past-perfect'],
};

export default article;
