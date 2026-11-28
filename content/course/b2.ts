import type { LevelCourse } from '../schema';

// American spelling throughout this file.
const course: LevelCourse = {
  level: 'B2',
  title: 'B2 — Уверенный средний уровень',
  description:
    'Рассказываем истории в прошедшем времени, пересказываем чужие слова, уточняем мысль придаточными и говорим о привычках и выборе, не путаясь в формах глаголов.',
  units: [
    /* ===================== UNIT 1 ===================== */
    {
      id: 'b2-u1',
      title: 'Stories',
      description: 'Past Perfect, повествовательные времена и слова-связки, чтобы твой рассказ звучал живо и логично.',
      lessons: [
        {
          id: 'b2-u1-l1',
          title: 'Before it happened: Past Perfect',
          topic: 'Past Perfect',
          grammarRef: 'past-perfect',
          theory: `**Past Perfect** показывает действие, которое произошло раньше другого прошлого действия или раньше определённого момента в прошлом. Это «прошлое в прошлом».

**Форма:** had + причастие прошедшего времени (V3). Для всех лиц одинаково: I had left, she had left, they had left. Отрицание: had not (hadn't) + V3. Вопрос: Had + подлежащее + V3?

Когда его использовать:

- чтобы показать порядок событий: сначала одно, потом другое («Когда я пришёл, фильм уже начался»);
- чтобы объяснить причину прошлой ситуации: «Он был уставшим, потому что не спал всю ночь»;
- после when, by the time, before, after, as soon as, когда нужно подчеркнуть, что одно действие закончилось раньше другого;
- с already, just, never, ever, yet — так же, как в Present Perfect, но в прошлом.

**Важно:** если события идут строго друг за другом и порядок очевиден из слов after или before, Past Simple тоже допустим: After she finished, she left. Но Past Perfect делает связь яснее.

Не ставь Past Perfect там, где второго прошлого действия или момента нет. Просто рассказ о прошлом — это Past Simple. И помни: Past Perfect нужен не «для красоты», а когда ты хочешь прояснить, что было раньше.

Маленький совет: представь две точки на линии времени. Какая из них раньше — для той и нужен had + V3.`,
          examples: [
            ['By the time we reached the station, the train had left.', 'Когда мы добрались до станции, поезд уже ушёл.'],
            ['I realized I had left my wallet at the office.', 'Я понял, что оставил кошелёк в офисе.'],
            ['She had never seen snow before she moved to Oslo.', 'Она никогда не видела снега до переезда в Осло.'],
            ['Had you met him before the conference?', 'Ты встречался с ним до конференции?'],
            ["They hadn't eaten all day, so they were starving.", 'Они ничего не ели весь день, поэтому ужасно проголодались.'],
          ],
          vocab: [
            { word: 'set off', translation: 'отправляться в путь', example: 'We set off at dawn to avoid the traffic.' },
            { word: 'run out of', translation: 'у кого-то закончился (запас)', example: 'The driver had run out of fuel in the middle of nowhere.' },
            { word: 'fall behind schedule', translation: 'отставать от графика', example: 'The project had fallen behind schedule after the storm.' },
            { word: 'turn out', translation: 'оказаться', example: 'The shortcut turned out to be much longer.' },
            { word: 'by the time', translation: 'к тому времени как', example: 'By the time he apologized, I had stopped caring.' },
            { word: 'make it', translation: 'успеть, добраться', example: 'We barely made it to the gate before it closed.' },
            { word: 'in the end', translation: 'в конце концов', example: 'In the end, nobody remembered who had started the argument.' },
            { word: 'overslept', translation: 'проспал(а)', example: 'I had overslept, so I skipped breakfast.' },
          ],
          exercises: [
            {
              id: 'e1',
              type: 'choice',
              prompt: 'When Dana got to the cinema, the film ___ already started.',
              options: ['had', 'has', 'was', 'did'],
              answer: 0,
              explanation: 'Фильм начался раньше, чем Дана пришла: нужен Past Perfect (had started).',
            },
            {
              id: 'e2',
              type: 'choice',
              prompt: 'Which sentence explains the reason correctly?',
              options: [
                "I didn't recognize him because he has changed a lot.",
                "I didn't recognize him because he had changed a lot.",
                "I didn't recognize him because he was change a lot.",
                "I didn't recognize him because he changing a lot.",
              ],
              answer: 1,
              explanation: 'Изменения произошли раньше момента, когда ты его не узнал, поэтому had changed.',
            },
            {
              id: 'e3',
              type: 'gap',
              prompt: 'By the time the guests arrived, Mia ___ cooking and was relaxing on the sofa.',
              hint: 'finish',
              answers: ['had finished'],
              explanation: 'Готовка закончилась раньше прихода гостей: had + finished.',
            },
            {
              id: 'e4',
              type: 'gap',
              prompt: 'We missed the start of the concert because we ___ the wrong bus.',
              hint: 'take',
              answers: ['had taken'],
              explanation: 'Take — неправильный глагол: take, took, taken.',
            },
            {
              id: 'e5',
              type: 'order',
              prompt: 'Собери предложение.',
              answer: 'She had never flown before that trip.',
              distractors: ['has', 'fly'],
            },
            {
              id: 'e6',
              type: 'match',
              prompt: 'Сопоставь выражение и перевод.',
              pairs: [
                ['set off', 'отправляться в путь'],
                ['run out of', 'у кого-то закончилось'],
                ['turn out', 'оказаться'],
                ['make it', 'успеть добраться'],
                ['by the time', 'к тому времени как'],
              ],
            },
            {
              id: 'e7',
              type: 'listen',
              audio: 'When Tom opened the door, the cat had already eaten his dinner.',
              prompt: 'What had happened before Tom opened the door?',
              options: ['The cat had eaten Tom\'s dinner.', 'Tom had fed the cat.', 'The cat had run away.', 'Tom had cooked dinner.'],
              answer: 0,
            },
            {
              id: 'e8',
              type: 'dictation',
              audio: 'They had already left when I called.',
            },
            {
              id: 'e9',
              type: 'reading',
              title: 'The last ferry',
              passage: `Marta had planned the trip for months. She had booked a cabin on a small island, packed light, and downloaded every map she could find. But on the morning of her departure, everything started to go wrong. Her alarm had not gone off because her phone had run out of battery during the night, and by the time she woke up, the bus to the port had already left. She called a taxi, which got stuck in traffic after an accident had closed the main road. When she finally reached the harbor, the ticket office was empty. An old man who was repairing a rope told her that the last ferry of the day had departed twenty minutes earlier. Marta sat down on her suitcase, close to tears. Then the man smiled and said that his nephew had a fishing boat and was planning to cross the strait at sunset. He did not promise anything, but he made a phone call. Two hours later, Marta was sitting between boxes of fish and bright orange life jackets, watching the lights of the island grow bigger. She had missed the ferry, and she arrived tired and smelling of the sea. Yet later she admitted that the crossing had been the best part of the whole holiday. Nobody on a big ferry, she said, would ever have given her a story like that one.`,
              questions: [
                {
                  prompt: 'Why did the alarm not go off?',
                  options: ['Marta had forgotten to set it.', 'The phone battery had died.', 'Marta had turned it off.', 'The phone had broken.'],
                  answer: 1,
                },
                {
                  prompt: 'Why was the ticket office empty when Marta arrived?',
                  options: [
                    'It was a public holiday.',
                    'The old man had closed it.',
                    'The last ferry had already gone, so nobody was working there.',
                    'There were no tickets left.',
                  ],
                  answer: 2,
                },
                {
                  prompt: 'What can we infer about how Marta felt about the trip afterwards?',
                  options: [
                    'She regretted missing the ferry.',
                    'She was angry with the old man.',
                    'She decided never to travel again.',
                    'She valued the unexpected experience more than the ordinary journey.',
                  ],
                  answer: 3,
                },
              ],
            },
          ],
          summary: [
            'Past Perfect = had + V3: действие раньше другого прошлого действия.',
            'Нужны две точки в прошлом: без второй точки хватит Past Simple.',
            'Типичные сигналы: by the time, before, already, never… before.',
          ],
        },
        {
          id: 'b2-u1-l2',
          title: 'Telling a story: narrative tenses and linking words',
          topic: 'Narrative tenses and linking words',
          grammarRef: 'past-continuous',
          theory: `Хороший рассказ в прошлом обычно держится на трёх временах, и у каждого своя роль.

- **Past Simple** — главные события, цепочка действий: She opened the door and saw a letter.
- **Past Continuous** — фон и действие в процессе, которое прервали: It was raining, and I was walking home when my phone rang.
- **Past Perfect** — то, что случилось ещё раньше: I had forgotten my umbrella.

Подумай так: Past Simple двигает сюжет вперёд, Past Continuous рисует декорации, Past Perfect — флешбэк.

**Слова-связки** помогают слушателю не потеряться:

- порядок: first, then, after that, eventually, in the end;
- одновременность: while, as, meanwhile;
- внезапность: suddenly, all of a sudden;
- контраст: although, even though (+ подлежащее и глагол), despite и in spite of (+ существительное или -ing), however и nevertheless (отдельное предложение, после них запятая).

**Типичная ошибка:** although и despite нельзя соединять с but в том же предложении. Правильно: Although it was late, we kept walking. Неправильно: Although it was late, but we kept walking.

Ещё один совет: when обычно идёт с коротким действием (when the phone rang), а while и as — с длинным (while I was cooking). Пробуй рассказать о своём вчерашнем дне, используя хотя бы три разные связки.`,
          examples: [
            ['I was walking home when it started to rain.', 'Я шёл домой, когда начался дождь.'],
            ['Despite the heavy rain, the match went ahead.', 'Несмотря на сильный дождь, матч состоялся.'],
            ['Although we had planned everything, something went wrong.', 'Хотя мы всё спланировали, что-то пошло не так.'],
            ['While Ana was packing, her brother was looking for the tickets.', 'Пока Ана собирала вещи, её брат искал билеты.'],
            ['We argued for an hour. Eventually, we agreed to share the cost.', 'Мы спорили час. В конце концов, мы согласились разделить расходы.'],
          ],
          vocab: [
            { word: 'all of a sudden', translation: 'внезапно', example: 'All of a sudden, the music stopped.' },
            { word: 'eventually', translation: 'в итоге, со временем', example: 'Eventually, the engine started again.' },
            { word: 'meanwhile', translation: 'тем временем', example: 'Meanwhile, the kids were building a fort in the garden.' },
            { word: 'nevertheless', translation: 'тем не менее', example: 'It was risky. Nevertheless, we went ahead.' },
            { word: 'as soon as', translation: 'как только', example: 'As soon as she saw him, she burst out laughing.' },
            { word: 'in spite of', translation: 'несмотря на', example: 'In spite of the delay, we enjoyed the trip.' },
            { word: 'turn up', translation: 'появиться, прийти', example: 'Nobody expected him to turn up so late.' },
            { word: 'gradually', translation: 'постепенно', example: 'Gradually, the noise in the hall died down.' },
          ],
          exercises: [
            {
              id: 'e1',
              type: 'choice',
              prompt: 'I was walking home ___ it started to rain.',
              options: ['while', 'when', 'during', 'although'],
              answer: 1,
              explanation: 'When вводит короткое прервавшее действие (it started to rain).',
            },
            {
              id: 'e2',
              type: 'choice',
              prompt: '___ the heavy rain, the match went ahead.',
              options: ['Despite', 'Although', 'However', 'Because'],
              answer: 0,
              explanation: 'Despite + существительное (the heavy rain). После although нужно целое предложение.',
            },
            {
              id: 'e3',
              type: 'gap',
              prompt: 'She was very tired. ___, she stayed up to finish the report.',
              answers: ['however', 'nevertheless'],
              hint: 'контраст, отдельное предложение',
            },
            {
              id: 'e4',
              type: 'gap',
              prompt: '___ we were setting the table, Leo was burning the sauce.',
              answers: ['while', 'as'],
              hint: 'одновременные действия',
            },
            {
              id: 'e5',
              type: 'order',
              prompt: 'Собери предложение.',
              answer: 'Although it was late, we kept walking.',
              distractors: ['despite', 'but'],
            },
            {
              id: 'e6',
              type: 'match',
              prompt: 'Сопоставь слово-связку и перевод.',
              pairs: [
                ['although', 'хотя'],
                ['however', 'однако'],
                ['meanwhile', 'тем временем'],
                ['eventually', 'в конце концов'],
                ['as soon as', 'как только'],
                ['in spite of', 'несмотря на'],
              ],
            },
            {
              id: 'e7',
              type: 'listen',
              audio: 'I was cooking dinner when the lights went out, so I finished by candlelight.',
              prompt: 'What was the speaker doing when the lights went out?',
              options: ['Reading a book', 'Cooking dinner', 'Lighting candles', 'Watching a film'],
              answer: 1,
            },
            {
              id: 'e8',
              type: 'dictation',
              audio: 'Although we had planned everything, it rained.',
            },
            {
              id: 'e9',
              type: 'speak',
              phrase: 'Suddenly the door opened and everyone fell silent.',
              translation: 'Внезапно дверь открылась, и все замолчали.',
            },
          ],
          summary: [
            'Past Simple двигает сюжет, Past Continuous рисует фон, Past Perfect показывает «что было раньше».',
            'Although + предложение, despite + существительное или -ing; but рядом с although не нужен.',
            'Связки first, then, eventually, meanwhile делают рассказ понятным и плавным.',
          ],
        },
      ],
    },

    /* ===================== UNIT 2 ===================== */
    {
      id: 'b2-u2',
      title: 'What people say',
      description: 'Косвенная речь и придаточные определительные: пересказываем чужие слова и уточняем, о ком или о чём речь.',
      lessons: [
        {
          id: 'b2-u2-l1',
          title: 'Reporting what was said',
          topic: 'Reported speech',
          grammarRef: 'reported-speech',
          theory: `Когда мы пересказываем чужие слова, мы обычно «сдвигаем время на шаг назад», если вводящий глагол стоит в прошедшем (said, told, asked).

- am/is/are → was/were: «I am tired» → She said she was tired.
- Present Simple → Past Simple: «I like it» → He said he liked it.
- Present Perfect и Past Simple → Past Perfect: «I have finished» → She said she had finished.
- will → would, can → could, may → might.

Меняются и слова-указатели: today → that day, tomorrow → the next day, yesterday → the day before, here → there, now → then.

**Вопросы.** Порядок слов становится прямым, вспомогательные do/does/did исчезают, вопросительного знака нет. Общие вопросы вводятся через **if / whether**: «Do you smoke?» → He asked if I smoked. Специальные — через вопросительное слово: «Where do you live?» → She asked where I lived.

**Say и tell.** Tell всегда требует адресата: He told me that… Say обычно без него: He said that…

**Глаголы пересказа** делают речь точнее и короче:

- suggest + -ing: She suggested going early;
- promise, refuse, offer, threaten + to-infinitive;
- admit, deny + -ing или that-предложение;
- warn, advise, remind + кто-то + to-infinitive: He warned us not to touch it.

Если ситуация всё ещё актуальна, время можно не сдвигать: She said she lives in Rome (и это до сих пор так). Главное — сохранить смысл.`,
          examples: [
            ["'I am working late,' Ana said. → Ana said that she was working late.", 'Ана сказала, что работает допоздна.'],
            ["'Where do you live?' he asked me. → He asked me where I lived.", 'Он спросил меня, где я живу.'],
            ["'Have you seen my keys?' she asked. → She asked if I had seen her keys.", 'Она спросила, не видел ли я её ключи.'],
            ['Tom admitted breaking the window.', 'Том признался, что разбил окно.'],
            ['The guide warned us not to feed the animals.', 'Гид предупредил нас не кормить животных.'],
          ],
          vocab: [
            { word: 'admit', translation: 'признавать', example: 'She admitted that she had made a mistake.' },
            { word: 'insist on', translation: 'настаивать на', example: 'He insisted on paying for dinner.' },
            { word: 'warn', translation: 'предупреждать', example: 'The sign warned drivers about the icy road.' },
            { word: 'deny', translation: 'отрицать', example: 'The mayor denied taking the money.' },
            { word: 'point out', translation: 'указать, обратить внимание', example: 'She pointed out that the deadline had passed.' },
            { word: 'announce', translation: 'объявлять', example: 'The airline announced that the flight was delayed.' },
            { word: 'complain', translation: 'жаловаться', example: 'Guests complained that the room was too noisy.' },
            { word: 'reassure', translation: 'успокаивать, заверять', example: 'The nurse reassured him that it was nothing serious.' },
          ],
          exercises: [
            {
              id: 'e1',
              type: 'choice',
              prompt: "'I am working late,' Ana said. → Ana said that she ___ working late.",
              options: ['was', 'is', 'has been', 'will be'],
              answer: 0,
              explanation: 'Am/is/are сдвигается на шаг назад: was/were.',
            },
            {
              id: 'e2',
              type: 'choice',
              prompt: "'Where do you live?' he asked me. → He asked me where I ___.",
              options: ['lived', 'do live', 'live', 'did live'],
              answer: 0,
              explanation: 'В косвенном вопросе нет do/did, а глагол идёт в Past Simple: where I lived.',
            },
            {
              id: 'e3',
              type: 'gap',
              prompt: "'I will call you tomorrow,' Ben said. → Ben said he ___ call me the next day.",
              answers: ['would'],
            },
            {
              id: 'e4',
              type: 'gap',
              prompt: "'Have you seen my keys?' she asked. → She asked if I ___ seen her keys.",
              answers: ['had'],
              explanation: 'Present Perfect сдвигается в Past Perfect.',
            },
            {
              id: 'e5',
              type: 'order',
              prompt: 'Собери предложение.',
              answer: 'He asked me whether I had finished.',
              distractors: ['did', 'have'],
            },
            {
              id: 'e6',
              type: 'match',
              prompt: 'Сопоставь глагол пересказа и перевод.',
              pairs: [
                ['admit', 'признавать'],
                ['suggest', 'предлагать'],
                ['warn', 'предупреждать'],
                ['promise', 'обещать'],
                ['refuse', 'отказываться'],
                ['insist', 'настаивать'],
              ],
            },
            {
              id: 'e7',
              type: 'listen',
              audio: 'The manager told us that the meeting had been moved to Thursday.',
              prompt: 'When is the meeting now?',
              options: ['On Tuesday', 'On Wednesday', 'On Thursday', 'On Friday'],
              answer: 2,
            },
            {
              id: 'e8',
              type: 'dictation',
              audio: 'She admitted that she had forgotten the password.',
            },
            {
              id: 'e9',
              type: 'reading',
              title: 'After the match',
              passage: `After Saturday's final, our school reporter, Lena, cornered the coach in the corridor. She asked him whether he was disappointed with the result. He said that he was proud of the team, although he admitted that they had played badly in the first half. Lena asked why he had changed the goalkeeper at half-time. The coach explained that the original goalkeeper had hurt his hand, but he added that nobody had told the crowd, so people had probably been confused. Then she wanted to know if he would stay for another season. He laughed and told her that he had not decided yet, but he promised to announce his plans before the summer. When she asked what the team needed most, he pointed out that the students had never really supported them in the way other schools did. He insisted that this was not a complaint; it was simply a fact. He then warned her not to print that part before he had spoken to the captain. Lena nodded politely, switched off her recorder and thought for a moment. She had promised nothing about the headline, and the quote about the crowd was far too good to lose. In the end, she wrote an article titled 'Nobody Cheered Loudly Enough', and the whole school read it by Monday morning.`,
              questions: [
                {
                  prompt: 'Why had the goalkeeper been changed at half-time?',
                  options: ['He had played badly.', 'He had injured his hand.', 'The coach wanted a surprise.', 'The crowd had asked for it.'],
                  answer: 1,
                },
                {
                  prompt: 'What had the coach asked Lena not to do?',
                  options: [
                    'Publish his comments about the crowd before speaking to the captain.',
                    'Ask him about next season.',
                    'Record the interview.',
                    'Mention the goalkeeper.',
                  ],
                  answer: 0,
                },
                {
                  prompt: 'What does the ending suggest about Lena?',
                  options: [
                    'She followed the coach\'s warning exactly.',
                    'She chose a good story over what the coach had requested.',
                    'She forgot about the quote.',
                    'She disliked the school team.',
                  ],
                  answer: 1,
                },
              ],
            },
          ],
          summary: [
            'После said/told/asked время сдвигается назад: am → was, will → would, have done → had done.',
            'В косвенных вопросах прямой порядок слов, без do/did и знака вопроса; общие вопросы — через if/whether.',
            'Точные глаголы пересказа (admit, warn, promise, suggest) заменяют длинные конструкции.',
          ],
        },
        {
          id: 'b2-u2-l2',
          title: 'Who, which, whose: relative clauses',
          topic: 'Relative clauses',
          grammarRef: 'relative-clauses',
          theory: `**Придаточные определительные** отвечают на вопрос «какой?» и уточняют существительное.

**Слова-связки:**

- **who / that** — для людей: The woman who lives upstairs is a pilot;
- **which / that** — для вещей: The laptop which broke was new;
- **whose** — принадлежность: That's the girl whose bike was stolen;
- **where** — места, **when** — время: the café where we met, the day when I moved.

**Defining (определяющие)** придаточные нужны, чтобы понять, о ком или о чём речь. Запятых нет, можно использовать that. Если местоимение — дополнение, его можно опустить: The book (that) I borrowed was fantastic.

**Non-defining (поясняющие)** добавляют дополнительную информацию. Их выделяют запятыми, использовать that нельзя, а местоимение опускать нельзя: My brother, who lives in Leeds, is a chef. Если убрать такую часть, смысл главного предложения остаётся понятным.

**Сравни:**

- My sister who lives in Spain is a nurse (у меня несколько сестёр, речь об одной из них);
- My sister, who lives in Spain, is a nurse (сестра одна, и о ней дополнительно сказано).

**Предлоги** обычно стоят в конце в разговорной речи: The man I was talking to. В формальной — перед which/whom: The man to whom I was talking.

Поясняющее придаточное может относиться ко всему предложению: He passed the exam, which surprised everyone.`,
          examples: [
            ['The woman who lives upstairs is a pilot.', 'Женщина, которая живёт этажом выше, — пилот.'],
            ['My brother, who lives in Leeds, is a chef.', 'Мой брат, который живёт в Лидсе, — повар.'],
            ["That's the girl whose bike was stolen.", 'Это девочка, у которой украли велосипед.'],
            ['The café where we first met has closed down.', 'Кафе, где мы впервые встретились, закрылось.'],
            ['He passed the exam, which surprised everyone.', 'Он сдал экзамен, что всех удивило.'],
          ],
          vocab: [
            { word: 'neighbor', translation: 'сосед', example: 'Our neighbor, who works nights, sleeps until noon.' },
            { word: 'owner', translation: 'владелец', example: 'The owner, whose dog barks all day, apologized.' },
            { word: 'tenant', translation: 'арендатор, жилец', example: 'The tenant who rented the flat before us left a plant.' },
            { word: 'apartment block', translation: 'многоквартирный дом', example: 'The apartment block where I live has a tiny garden.' },
            { word: 'run into', translation: 'случайно встретить', example: 'I ran into a colleague who used to work with me.' },
            { word: 'turn out to be', translation: 'оказаться', example: 'The noise turned out to be a broken pipe.' },
            { word: 'be famous for', translation: 'быть известным благодаря', example: 'The town, which is famous for its cheese, is tiny.' },
            { word: 'recommend', translation: 'рекомендовать', example: 'This is the restaurant that my colleague recommended.' },
          ],
          exercises: [
            {
              id: 'e1',
              type: 'choice',
              prompt: 'The woman ___ lives upstairs is a pilot.',
              options: ['who', 'whose', 'which', 'where'],
              answer: 0,
              explanation: 'Для человека в роли подлежащего: who (или that).',
            },
            {
              id: 'e2',
              type: 'choice',
              prompt: 'My brother, ___ lives in Leeds, is a chef.',
              options: ['that', 'who', 'which', 'whose'],
              answer: 1,
              explanation: 'В поясняющем придаточном (с запятыми) that использовать нельзя.',
            },
            {
              id: 'e3',
              type: 'gap',
              prompt: "That's the girl ___ bike was stolen last week.",
              answers: ['whose'],
              hint: 'принадлежность',
            },
            {
              id: 'e4',
              type: 'gap',
              prompt: 'The café ___ we first met has closed down.',
              answers: ['where', 'in which'],
              hint: 'место',
            },
            {
              id: 'e5',
              type: 'order',
              prompt: 'Собери предложение.',
              answer: 'The book that I borrowed was fantastic.',
              distractors: ['whose', 'where'],
            },
            {
              id: 'e6',
              type: 'match',
              prompt: 'Сопоставь слово и его роль.',
              pairs: [
                ['who', 'относится к людям'],
                ['which', 'относится к вещам'],
                ['whose', 'показывает принадлежность'],
                ['where', 'относится к месту'],
                ['when', 'относится ко времени'],
              ],
            },
            {
              id: 'e7',
              type: 'listen',
              audio: 'My neighbor, who works nights, sleeps until noon.',
              prompt: 'What do we learn about the neighbor?',
              options: ['He works at night.', 'He is retired.', 'He wakes up early.', 'He lives abroad.'],
              answer: 0,
            },
            {
              id: 'e8',
              type: 'dictation',
              audio: 'The house where I grew up is gone.',
            },
            {
              id: 'e9',
              type: 'speak',
              phrase: 'The person who called you left a message.',
              translation: 'Человек, который тебе звонил, оставил сообщение.',
            },
          ],
          summary: [
            'Who/that — люди, which/that — вещи, whose — принадлежность, where/when — место и время.',
            'Определяющие придаточные без запятых; поясняющие — с запятыми и без that.',
            'В определяющем придаточном местоимение-дополнение можно опустить: The book I borrowed.',
          ],
        },
      ],
    },

    /* ===================== UNIT 3 ===================== */
    {
      id: 'b2-u3',
      title: 'Habits and choices',
      description: 'Герундий и инфинитив, устойчивые сочетания и фразовые глаголы — всё, что делает речь о планах и привычках естественной.',
      lessons: [
        {
          id: 'b2-u3-l1',
          title: 'Gerund or infinitive?',
          topic: 'Gerund and infinitive',
          grammarRef: 'gerund-infinitive',
          theory: `После многих глаголов следующий глагол принимает определённую форму. Это нужно запоминать группами.

**+ герундий (-ing):** enjoy, avoid, finish, keep, mind, suggest, admit, deny, consider, practice. I enjoy swimming. They avoided talking about money.

**+ инфинитив (to):** decide, hope, plan, manage, refuse, promise, afford, agree, learn, offer. She decided to quit her job.

**После предлогов** всегда герундий: She is good at drawing. Thanks for helping.

**Глаголы, меняющие смысл:**

- **remember / forget + -ing** — помнить (не забыть) о прошлом: I remember locking the door (я помню, что запер). **+ to** — не забыть выполнить: Remember to lock the door;
- **stop + -ing** — прекратить: He stopped smoking. **stop + to** — остановиться, чтобы сделать: He stopped to buy a coffee;
- **try + -ing** — попробовать как эксперимент: Try adding salt. **try + to** — приложить усилия: I tried to open the window, but it was stuck;
- **regret + -ing** — жалеть о сделанном: I regret telling him. **regret + to** — с сожалением сообщать: We regret to inform you.

**Без изменения смысла:** begin, start, continue, like, love, hate, prefer — допустимы обе формы, хотя нюансы бывают (I like swimming как удовольствие, I like to swim каждое утро как привычка).

Совет: учи глаголы вместе с примером, а не списком. Фраза She avoided answering запомнится лучше, чем «avoid + -ing».`,
          examples: [
            ['I enjoy swimming in the sea early in the morning.', 'Я люблю плавать в море рано утром.'],
            ['She decided to quit her job.', 'Она решила уволиться.'],
            ['I remember locking the door, so it cannot be open.', 'Я помню, что запер дверь, так что она не может быть открыта.'],
            ['On the way, Jo stopped to buy a coffee.', 'По дороге Джо остановился, чтобы купить кофе.'],
            ['Try adding a little lemon juice.', 'Попробуй добавить немного лимонного сока.'],
          ],
          vocab: [
            { word: 'give up', translation: 'бросить (привычку), сдаться', example: 'He gave up smoking two years ago.' },
            { word: 'cope with', translation: 'справляться с', example: 'She copes with stress by running.' },
            { word: 'look forward to', translation: 'с нетерпением ждать', example: 'I look forward to meeting you.' },
            { word: 'be used to', translation: 'привыкнуть к', example: 'I am used to waking up early.' },
            { word: 'can\'t help', translation: 'не мочь не', example: "I can't help laughing at his jokes." },
            { word: 'afford', translation: 'позволить себе (финансово)', example: 'We cannot afford to travel this year.' },
            { word: 'manage', translation: 'суметь, справиться', example: 'She managed to finish before midnight.' },
            { word: 'habit', translation: 'привычка', example: 'Checking my phone has become a bad habit.' },
          ],
          exercises: [
            {
              id: 'e1',
              type: 'choice',
              prompt: 'I enjoy ___ in the sea early in the morning.',
              options: ['swimming', 'to swim', 'swim', 'to swimming'],
              answer: 0,
              explanation: 'После enjoy идёт герундий.',
            },
            {
              id: 'e2',
              type: 'choice',
              prompt: 'She decided ___ her job.',
              options: ['quitting', 'to quit', 'quit', 'for quitting'],
              answer: 1,
              explanation: 'После decide идёт инфинитив с to.',
            },
            {
              id: 'e3',
              type: 'gap',
              prompt: "I clearly remember ___ the front door this morning, so I didn't leave it open.",
              hint: 'lock',
              answers: ['locking'],
              explanation: 'Remember + -ing — помнить о прошлом действии.',
            },
            {
              id: 'e4',
              type: 'gap',
              prompt: 'On the way to work, Jo stopped ___ a coffee.',
              hint: 'buy',
              answers: ['to buy'],
              explanation: 'Stop + to-infinitive: остановиться, чтобы сделать.',
            },
            {
              id: 'e5',
              type: 'order',
              prompt: 'Собери предложение.',
              answer: 'They avoided talking about money.',
              distractors: ['to talk'],
            },
            {
              id: 'e6',
              type: 'match',
              prompt: 'Сопоставь фразу и её смысл.',
              pairs: [
                ['I remember meeting her.', 'Я помню, что встречался с ней.'],
                ['I remembered to meet her.', 'Я не забыл встретиться с ней.'],
                ['Try adding salt.', 'Попробуй добавить соль (для проверки).'],
                ['Try to add salt.', 'Постарайся добавить соль.'],
                ['He stopped smoking.', 'Он бросил курить.'],
                ['He stopped to smoke.', 'Он остановился, чтобы покурить.'],
              ],
            },
            {
              id: 'e7',
              type: 'listen',
              audio: 'I regret telling him the secret. He told everyone.',
              prompt: 'How does the speaker feel?',
              options: ['Sorry about telling the secret', 'Happy to share the news', 'Angry with everyone', 'Surprised by the secret'],
              answer: 0,
            },
            {
              id: 'e8',
              type: 'dictation',
              audio: 'She promised to call me tomorrow.',
            },
            {
              id: 'e9',
              type: 'reading',
              title: 'Quitting the phone',
              passage: `Last spring, Jonas realized that he could not finish a meal without checking his phone. He kept scrolling through news during breakfast, he avoided talking to his flatmates in the evening, and he could not stop refreshing his email, even at midnight. He decided to change his habits, but the first attempts failed. He tried to leave the phone in another room, and within ten minutes he was searching the flat for it. Then a friend suggested trying a different approach: instead of banning the phone completely, he should simply stop using it in the bedroom and at the table. Jonas bought an old alarm clock for two dollars and promised to charge his phone in the hall every night. The first week was hard. He kept reaching for the empty pillow beside him and could not help feeling a little anxious. But by the third week he noticed something surprising. He had started reading novels again, and he remembered to call his grandmother every Sunday. He still checks his phone many times a day, and he admits that he will never give it up entirely. However, he no longer regrets losing those endless hours online. What he does regret is not changing sooner. Most of all, he is looking forward to a quiet summer, when he plans to spend the weekends walking in the hills without any signal at all.`,
              questions: [
                {
                  prompt: 'Why did Jonas\'s first attempt fail?',
                  options: [
                    'He lost his phone.',
                    'He could not stay away from the phone for even ten minutes.',
                    'His flatmates took the phone away.',
                    'He had no alarm clock.',
                  ],
                  answer: 1,
                },
                {
                  prompt: 'What was his friend\'s advice?',
                  options: [
                    'Sell the phone',
                    'Stop using it completely',
                    'Limit phone use in specific places',
                    'Switch it off at midnight only',
                  ],
                  answer: 2,
                },
                {
                  prompt: 'What can we infer about Jonas now?',
                  options: [
                    'He has completely stopped using the phone.',
                    'He is unhappy about his new routine.',
                    'He is calmer and uses his free time better, but still uses the phone.',
                    'He plans to buy a new phone.',
                  ],
                  answer: 2,
                },
              ],
            },
          ],
          summary: [
            'Enjoy, avoid, suggest + -ing; decide, hope, manage, refuse + to-infinitive; после предлогов — только -ing.',
            'Remember, stop, try, regret меняют смысл: -ing — про прошлое или эксперимент, to — про цель или будущее.',
            'Учи глаголы в готовых фразах: так форма запоминается сама.',
          ],
        },
        {
          id: 'b2-u3-l2',
          title: 'Words that go together: collocations and phrasal verbs',
          topic: 'Collocations and phrasal verbs',
          theory: `Англичане не говорят «do a decision» или «make a homework». Некоторые слова просто «дружат» друг с другом — это **collocations (устойчивые сочетания)**. Их нужно учить целиком.

**Часто путают make и do:**

- **make** — создавать результат: make a decision, make a mistake, make progress, make an effort, make a suggestion;
- **do** — выполнять действие или задачу: do homework, do the dishes, do research, do your best, do someone a favor.

**Другие полезные сочетания:** take a risk, catch a cold, pay attention, keep a promise, reach an agreement, raise a question, meet a deadline.

**Фразовые глаголы (phrasal verbs)** состоят из глагола и частицы, а значение часто не угадать по отдельным словам:

- **give up** — бросить, сдаться;
- **come up with** — придумать (идею, план);
- **put off** — откладывать;
- **cut down on** — сокращать потребление;
- **take up** — начать заниматься (хобби);
- **catch up on** — наверстать;
- **stick to** — придерживаться (плана, правила).

**Грамматика:** некоторые фразовые глаголы разделяются, когда дополнение — местоимение: put it off (не put off it). Многие неразделяемые: look after the kids, come up with an idea. После put off, give up, cut down on идёт герундий: put off calling, give up smoking.

Хороший способ запомнить — завести маленький словарик со своими примерами и перечитывать его раз в неделю.`,
          examples: [
            ['She finally made a decision about the job.', 'Она наконец приняла решение насчёт работы.'],
            ["Don't put off calling the dentist any longer.", 'Не откладывай больше звонок стоматологу.'],
            ["I'm trying to cut down on sugar.", 'Я пытаюсь сократить потребление сахара.'],
            ['We need to come up with a better plan.', 'Нам нужно придумать план получше.'],
            ["He took up painting after he retired.", 'Он увлёкся рисованием после выхода на пенсию.'],
          ],
          vocab: [
            { word: 'make an effort', translation: 'приложить усилия', example: 'He made an effort to learn everyone\'s name.' },
            { word: 'take a risk', translation: 'рискнуть', example: 'Sometimes you have to take a risk to grow.' },
            { word: 'meet a deadline', translation: 'уложиться в срок', example: 'We worked all weekend to meet the deadline.' },
            { word: 'keep a promise', translation: 'сдержать обещание', example: 'She always keeps her promises.' },
            { word: 'stick to', translation: 'придерживаться', example: 'It is hard to stick to a diet in winter.' },
            { word: 'catch up on', translation: 'наверстать, догнать', example: 'I need to catch up on my sleep.' },
            { word: 'look into', translation: 'изучить, разобраться', example: 'The company will look into the complaint.' },
            { word: 'carry out', translation: 'выполнять, проводить', example: 'Researchers carried out a survey in ten cities.' },
          ],
          exercises: [
            {
              id: 'e1',
              type: 'choice',
              prompt: 'She finally ___ a decision about the job.',
              options: ['did', 'made', 'gave', 'set'],
              answer: 1,
              explanation: 'Устойчивое сочетание: make a decision.',
            },
            {
              id: 'e2',
              type: 'choice',
              prompt: 'We need to ___ with a better plan.',
              options: ['come up', 'put up', 'go up', 'take up'],
              answer: 0,
              explanation: 'Come up with = придумать.',
            },
            {
              id: 'e3',
              type: 'gap',
              prompt: "I'm trying to cut ___ on sugar.",
              answers: ['down'],
            },
            {
              id: 'e4',
              type: 'gap',
              prompt: "Don't put ___ calling the dentist any longer.",
              answers: ['off'],
              explanation: 'Put off = откладывать; дальше идёт герундий.',
            },
            {
              id: 'e5',
              type: 'order',
              prompt: 'Собери предложение.',
              answer: "I'm going to stick to my plan.",
              distractors: ['up', 'for'],
            },
            {
              id: 'e6',
              type: 'match',
              prompt: 'Сопоставь фразовый глагол и перевод.',
              pairs: [
                ['give up', 'бросить, сдаться'],
                ['come up with', 'придумать'],
                ['put off', 'откладывать'],
                ['cut down on', 'сокращать потребление'],
                ['take up', 'начать заниматься (хобби)'],
                ['catch up on', 'наверстать'],
              ],
            },
            {
              id: 'e7',
              type: 'listen',
              audio: 'I gave up sugar last year, but I took up running instead.',
              prompt: 'What did the speaker start doing?',
              options: ['Eating sugar', 'Running', 'Cooking', 'Swimming'],
              answer: 1,
            },
            {
              id: 'e8',
              type: 'dictation',
              audio: 'We came up with a plan.',
            },
            {
              id: 'e9',
              type: 'speak',
              phrase: 'I need to cut down on coffee.',
              translation: 'Мне нужно сократить потребление кофе.',
            },
          ],
          summary: [
            'Make — результат (a decision, a mistake), do — действие или задача (homework, research).',
            'Фразовые глаголы учи целиком: give up, come up with, put off, cut down on, take up.',
            'После put off, give up, cut down on идёт герундий.',
          ],
        },
      ],
    },
  ],
};

export default course;
