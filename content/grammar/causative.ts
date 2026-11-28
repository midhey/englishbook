import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'causative',
  title: 'Causative: have something done, get something done — «мне сделали»',
  description: 'Каузатив в английском: have / get something done, have someone do, get someone to do, make и let. Формулы, примеры, частые ошибки и тест.',
  level: 'B2',
  intro: 'Каузатив (causative) нужен, когда действие делаешь не ты сам, а кто-то другой по твоей просьбе или за деньги: «я подстригся» в парикмахерской, «мы починили машину» в сервисе. По-русски мы часто говорим так, будто сделали это сами, а в английском важно показать, что работу выполнил специалист: I had my hair cut. Ещё каузатив описывает неприятности, которые с нами случились: She had her bag stolen.',
  sections: [
    {
      heading: 'Have something done: услуги',
      text: 'Главная формула: **have + объект + V3**. Сначала то, над чем работают, потом третья форма глагола.\n\n- I cut my hair. — я сам себя подстриг.\n- I had my hair cut. — меня подстригли (в салоне).\n\nHave здесь — обычный глагол, поэтому он изменяется по временам, а вопросы и отрицания строятся с do/does/did: Did you have your car washed? I don\'t have my nails done.\n\nТого, кто выполнил работу, можно назвать через **by**: We had the kitchen designed by a local artist.',
      formula: ['have + object + V3', 'Did + subject + have + object + V3?'],
      examples: [
        ['I had my phone screen replaced last week.', 'На прошлой неделе мне заменили экран телефона.'],
        ["We're having the windows cleaned tomorrow.", 'Завтра нам будут мыть окна.'],
        ['How often do you have your eyes checked?', 'Как часто ты проверяешь зрение?'],
        ["She's just had her portrait painted by a famous artist.", 'Известный художник только что написал её портрет.'],
      ],
    },
    {
      heading: 'Все времена',
      text: 'Меняется только have, а объект и V3 остаются на месте:\n\n- Present Simple: I have my car serviced every year.\n- Present Continuous: I\'m having my car serviced.\n- Past Simple: I had my car serviced.\n- Present Perfect: I\'ve had my car serviced.\n- Future: I\'ll have my car serviced. / I\'m going to have…\n- Модальные: You should have your car serviced.\n- Инфинитив и герундий: I need to have… / I hate having…',
      examples: [
        ['You should have that tooth looked at.', 'Тебе стоит показать этот зуб врачу.'],
        ["I'm going to have my jacket shortened.", 'Я собираюсь укоротить куртку в ателье.'],
        ['I hate having my photo taken.', 'Терпеть не могу, когда меня фотографируют.'],
      ],
    },
    {
      heading: 'Get something done: разговорный вариант',
      text: '**get + объект + V3** значит то же самое, но звучит разговорнее. Часто get подчёркивает усилие или срочность: We need to get the roof fixed before winter.\n\nВ просьбах и командах get очень естественен: Get your hair cut! — Сходи подстригись!\n\nТакже get something done может значить «сделать самому, справиться»: I finally got my essay finished.',
      formula: ['get + object + V3'],
      examples: [
        ['Where did you get your bike repaired?', 'Где тебе починили велосипед?'],
        ['We need to get the documents translated by Friday.', 'Нам нужно перевести документы к пятнице.'],
        ["Let's get this done before lunch.", 'Давай закончим это до обеда.'],
      ],
    },
    {
      heading: 'Неприятности: had something stolen',
      text: 'Тот же каузатив описывает то, что **случилось с нами** против нашей воли: кража, поломка, отказ.\n\n- He had his wallet stolen on the subway. — У него украли кошелёк в метро.\n- They had their flight canceled. — Им отменили рейс.\n\nЗдесь никто ничего не заказывал — просто так английский рассказывает о событии с точки зрения пострадавшего.',
      examples: [
        ['Mark had his bike stolen outside the library.', 'У Марка украли велосипед у библиотеки.'],
        ['We had our flight canceled at the last minute.', 'Нам в последний момент отменили рейс.'],
        ['She had her application rejected twice.', 'Ей дважды отклонили заявку.'],
      ],
    },
    {
      heading: 'Have someone do, get someone to do, make и let',
      text: 'Если нужно назвать **исполнителя**, формулы другие:\n\n- **have + человек + V** (без to) — поручить, попросить по работе: I\'ll have my assistant call you.\n- **get + человек + to V** — уговорить, добиться: I got my brother to help me move.\n- **make + человек + V** (без to) — заставить: The coach made us run ten laps.\n- **let + человек + V** (без to) — разрешить: My parents let me stay up late.\n\nВ пассиве make получает to: We were made to wait for an hour.',
      formula: ['have + someone + V', 'get + someone + to V', 'make / let + someone + V'],
      examples: [
        ["I'll have the receptionist book you a taxi.", 'Я попрошу администратора вызвать вам такси.'],
        ['I finally got my son to clean his room.', 'Я наконец уговорила сына убраться в комнате.'],
        ['The teacher made us rewrite the essay.', 'Учитель заставил нас переписать эссе.'],
        ["My boss let me leave early on Friday.", 'Начальник отпустил меня в пятницу пораньше.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'I cut my hair yesterday at the salon.',
      right: 'I had my hair cut yesterday at the salon.',
      note: 'Если тебя подстриг мастер, нужен каузатив. I cut my hair значит «я подстригся сам».',
    },
    {
      wrong: 'I had cut my hair.',
      right: 'I had my hair cut.',
      note: 'Порядок важен: have + объект + V3. «I had cut my hair» — это Past Perfect «я (сам) подстриг волосы».',
    },
    {
      wrong: 'We need to have repaired the roof.',
      right: 'We need to have the roof repaired.',
      note: 'Объект ставится между have и V3.',
    },
    {
      wrong: 'I got my friend help me with the move.',
      right: 'I got my friend to help me with the move.',
      note: 'После get + человек нужен инфинитив с to. Без to — после have, make и let.',
    },
    {
      wrong: 'Have you had your car wash?',
      right: 'Have you had your car washed?',
      note: 'После объекта — третья форма (V3), а не начальная.',
    },
  ],
  quiz: [
    {
      prompt: 'My laptop is broken, so I need to have it ___.',
      options: ['repair', 'repaired', 'repairing', 'to repair'],
      answer: 1,
      explanation: 'Have + объект + V3: have it repaired.',
    },
    {
      prompt: 'I ___ my teeth checked twice a year.',
      options: ['have', 'am', 'do', 'make'],
      answer: 0,
      explanation: 'Регулярная услуга — have + объект + V3 в Present Simple.',
    },
    {
      prompt: 'Where ___ your nails done? They look amazing!',
      options: ['did you have', 'had you', 'have you', 'were you'],
      answer: 0,
      explanation: 'Have в каузативе — смысловой глагол, вопрос в прошлом строится с did.',
    },
    {
      prompt: 'Olga ___ her passport stolen while she was on vacation.',
      options: ['was', 'had', 'made', 'let'],
      answer: 1,
      explanation: 'Неприятное событие с нами — have + объект + V3: had her passport stolen.',
    },
    {
      prompt: "I'll ___ my secretary send you the contract.",
      options: ['get', 'have', 'make to', 'let to'],
      answer: 1,
      explanation: 'Поручение исполнителю без to: have + человек + V. Get потребовал бы to send.',
    },
    {
      prompt: 'It took an hour, but I finally got my dad ___ me the car.',
      options: ['lend', 'to lend', 'lent', 'lending'],
      answer: 1,
      explanation: 'Get + человек + to V — «уговорить кого-то сделать».',
    },
    {
      prompt: 'We were made ___ our bags at the entrance.',
      options: ['leave', 'leaving', 'to leave', 'left'],
      answer: 2,
      explanation: 'В пассиве make требует инфинитива с to: be made to do.',
    },
  ],
  related: ['passive-voice', 'gerund-infinitive', 'past-perfect'],
};

export default article;
