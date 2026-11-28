import type { Unit } from '../../schema';

const unit: Unit = {
  id: 'a2-u12',
  title: 'Nature and the world. Природа и мир',
  description: 'Учимся уточнять с помощью who, which, that, задавать вопросы к подлежащему и говорить о животных, природе и погоде.',
  lessons: [
    {
      id: 'a2-u12-l1',
      title: 'An animal that lives in the ocean',
      topic: 'Relative clauses: who, which, that',
      grammarRef: 'relative-clauses',
      theory: `Определительные придаточные помогают уточнить, **о ком или о чём** речь, — как русское «который».

- **who** — о людях: A vet is a doctor **who** helps animals. — Ветеринар — это врач, который лечит животных.
- **which** — о животных и предметах: This is the river **which** flows through our town.
- **that** — и о людях, и о вещах, в разговоре очень частое: The bear **that** lives in this zoo is very old.

Придаточное стоит **сразу после слова**, которое оно описывает: The girl who won the race is my cousin. — Девочка, которая выиграла забег, — моя двоюродная сестра.

**Не повторяй местоимение.** Who / which / that уже заменяет «его», «её», «это», поэтому второе слово не нужно:
- ✗ The book which I read it was great.
- ✓ The book which I read was great.

Если за who/which/that идёт другое подлежащее, это слово можно опустить: the photo (that) I took. Но когда оно само подлежащее, опускать нельзя: the man **who lives** next door.

**Типичная ошибка:** «the man which…». О людях говорим **who** или **that**. И в отличие от русского, перед who/which/that в таких предложениях запятую обычно не ставим.`,
      examples: [
        ['A whale is an animal that lives in the ocean.', 'Кит — это животное, которое живёт в океане.'],
        ['The man who works at the zoo feeds the penguins every morning.', 'Мужчина, который работает в зоопарке, каждое утро кормит пингвинов.'],
        ['This is the tree which my grandpa planted fifty years ago.', 'Это дерево, которое мой дедушка посадил пятьдесят лет назад.'],
        ['I have a friend who studies volcanoes.', 'У меня есть друг, который изучает вулканы.'],
        ['Bees are insects that make honey.', 'Пчёлы — это насекомые, которые делают мёд.'],
        ['The lake that we visited was very clean.', 'Озеро, в котором мы побывали, было очень чистым.'],
      ],
      vocab: [
        { word: 'whale', ipa: '/weɪl/', translation: 'кит', example: 'The blue whale is the biggest animal on Earth.' },
        { word: 'bee', ipa: '/biː/', translation: 'пчела', example: 'A bee landed on my sandwich.' },
        { word: 'insect', ipa: '/ˈɪnsekt/', translation: 'насекомое', example: 'Ants are tiny insects that work together.' },
        { word: 'bear', ipa: '/ber/', translation: 'медведь', example: 'Bears sleep for most of the winter.' },
        { word: 'wolf', ipa: '/wʊlf/', translation: 'волк', example: 'We heard a wolf in the forest at night.' },
        { word: 'eagle', ipa: '/ˈiːɡəl/', translation: 'орёл', example: 'An eagle has very good eyes.' },
        { word: 'dolphin', ipa: '/ˈdɑːlfɪn/', translation: 'дельфин', example: 'Dolphins are very clever.' },
        { word: 'nest', ipa: '/nest/', translation: 'гнездо', example: "There's a bird's nest in our tree." },
        { word: 'hunt', ipa: '/hʌnt/', translation: 'охотиться', example: 'Owls hunt at night.' },
        { word: 'feed', ipa: '/fiːd/', translation: 'кормить', example: "Please don't feed the animals." },
        { word: 'wild', ipa: '/waɪld/', translation: 'дикий', example: 'There are wild horses in these hills.' },
        { word: 'vet', ipa: '/vet/', translation: 'ветеринар', example: 'We took our cat to the vet.' },
        { word: 'zookeeper', ipa: '/ˈzuːkiːpər/', translation: 'смотритель в зоопарке', example: 'The zookeeper who looks after the lions is called Sam.' },
      ],
      dialogue: {
        title: 'At the zoo',
        context: 'Арджун разговаривает с Хлоей, сотрудницей зоопарка, у вольера со снежным барсом.',
        lines: [
          { speaker: 'Arjun', text: "Excuse me, what's that animal that looks like a big cat?", translation: 'Простите, а что это за зверь, похожий на большую кошку?' },
          { speaker: 'Chloe', text: "That's a snow leopard. It's a cat that lives high in the mountains.", translation: 'Это снежный барс. Это кошка, которая живёт высоко в горах.' },
          { speaker: 'Arjun', text: "Wow. And who's the man who's feeding it?", translation: 'Ого. А кто тот мужчина, который его кормит?' },
          { speaker: 'Chloe', text: "That's Victor. He's the zookeeper who looks after all our big cats.", translation: 'Это Виктор. Он смотритель, который ухаживает за всеми нашими большими кошками.' },
          { speaker: 'Arjun', text: 'What does it eat?', translation: 'А что он ест?' },
          { speaker: 'Chloe', text: 'Meat. In the wild, snow leopards hunt animals that live on the rocks, like wild goats.', translation: 'Мясо. В дикой природе снежные барсы охотятся на животных, которые живут на скалах, — например, на диких коз.' },
          { speaker: 'Arjun', text: 'Is it dangerous?', translation: 'Он опасный?' },
          { speaker: 'Chloe', text: "It can be. But it's a shy animal which usually stays away from people.", translation: 'Может быть. Но это застенчивый зверь, который обычно держится подальше от людей.' },
          { speaker: 'Arjun', text: "Can I take a photo of the one that's sleeping?", translation: 'Можно сфотографировать того, который спит?' },
          { speaker: 'Chloe', text: "Of course — just don't use a flash.", translation: 'Конечно — только без вспышки.' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'A vet is a doctor ___ treats animals.',
          options: ['who', 'which', 'what'],
          answer: 0,
          explanation: 'Doctor — человек, поэтому who.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'Bees are insects ___ make honey.',
          options: ['who', 'which', 'what'],
          answer: 1,
          explanation: 'Насекомые — не люди, поэтому which.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Какое предложение правильное?',
          options: ['The bird which I saw it was blue.', 'The bird which I saw was blue.', 'The bird who I saw it was blue.'],
          answer: 1,
          explanation: 'Which уже заменяет «её», второе it не нужно.',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: 'I have a cousin ___ works at the zoo.',
          answers: ['who', 'that'],
          hint: 'который (о человеке)',
          explanation: 'О человеке — who или that.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'This is the river ___ goes through our village.',
          answers: ['which', 'that'],
          hint: 'которая (о реке)',
          explanation: 'О предмете — which или that.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'Eagles are birds ___ hunt during the day.',
          answers: ['which', 'that'],
          hint: 'которые (о птицах)',
          explanation: 'О животных — which или that.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: 'The woman ___ found the injured fox called the vet.',
          answers: ['who', 'that'],
          hint: 'которая (о женщине)',
          explanation: 'О человеке — who или that. Здесь who — подлежащее, опустить его нельзя.',
        },
        {
          id: 'e8',
          type: 'order',
          prompt: 'Собери предложение: «Дельфин — это животное, которое живёт в море».',
          answer: 'A dolphin is an animal that lives in the sea.',
          distractors: ['who'],
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери предложение: «Мужчина, который кормит медведей, очень смелый».',
          answer: 'The man who feeds the bears is very brave.',
          distractors: ['which'],
        },
        {
          id: 'e10',
          type: 'match',
          prompt: 'Соедини слово с определением.',
          pairs: [
            ['a vet', 'a doctor who helps animals'],
            ['a nest', 'a home which birds build'],
            ['a zookeeper', 'a person who looks after animals at a zoo'],
            ['an insect', 'a small animal that has six legs'],
            ['a whale', 'a very big animal that lives in the ocean'],
          ],
        },
        {
          id: 'e11',
          type: 'listen',
          audio: "Hi everyone, I'm Lucy. I'm a scientist who studies wolves. I spend most of the year in a small house that stands in the middle of a forest in Canada. The wolves that live near my house aren't dangerous, but they're very shy.",
          prompt: 'What does Lucy study?',
          options: ['Bears', 'Wolves', 'Birds'],
          answer: 1,
        },
        {
          id: 'e12',
          type: 'dictation',
          audio: 'Bees are insects that make honey.',
          alternatives: ['Bees are insects which make honey.'],
        },
        {
          id: 'e13',
          type: 'speak',
          phrase: 'I have a friend who loves wild animals.',
          translation: 'У меня есть друг, который обожает диких животных.',
        },
        {
          id: 'e14',
          type: 'reading',
          title: 'The bird that came back',
          passage:
            "For many years there were no white-tailed eagles in Scotland. Hunters killed the last one in 1918. Then, in 1975, scientists brought some young eagles from Norway and let them go on a small island called Rum. It wasn't easy. The birds that arrived first didn't have any babies for years. But the scientists who worked on the project didn't give up. Today there are more than a hundred pairs of these huge birds in Scotland. People who visit the west coast can sometimes see them over the sea. Some farmers aren't happy, because they say the eagles take young sheep. But most people are proud of the bird that came back.",
          questions: [
            { prompt: 'Where did the young eagles come from?', options: ['Norway', 'Canada', 'Scotland'], answer: 0 },
            { prompt: 'What happened at first?', options: ['The birds had a lot of babies.', "The birds didn't have babies.", 'The birds flew back to Norway.'], answer: 1 },
            { prompt: 'Why are some farmers unhappy?', options: ['The eagles are noisy.', 'They say the eagles take young sheep.', 'Tourists come to their farms.'], answer: 1 },
          ],
        },
      ],
      summary: [
        'who — о людях, which — о животных и предметах, that — о тех и других.',
        'Придаточное стоит сразу после слова: the man who lives next door.',
        'Не повторяй местоимение: the book which I read (без it).',
      ],
    },
    {
      id: 'a2-u12-l2',
      title: 'Who discovered it?',
      topic: 'Subject questions',
      grammarRef: 'subject-questions',
      theory: `Обычно вопрос в Present или Past Simple строится с do / does / did: What **did** Anna find? — Что нашла Анна?

Но если мы спрашиваем **о самом подлежащем** — кто или что совершил действие, — вспомогательный глагол **не нужен**, и порядок слов как в утвердительном предложении:
- **Who found** the map? — Anna found the map. (Кто нашёл карту?)
- **What happened**? — Что случилось?
- **Which team won**? — Какая команда выиграла?
- **How many people live** here? — Сколько людей здесь живёт?

Сравни:
- **Who called** you? — Кто тебе звонил? (who — подлежащее)
- **Who did** you **call**? — Кому ты звонил? (подлежащее — you)

В настоящем времени после who и what глагол стоит в форме третьего лица: Who **lives** in this house? — даже если ответ «два брата».

**Типичная ошибка:** «Who did discover America?» вместо **Who discovered America?** В русском вопросе «Кто открыл Америку?» нет никакого вспомогательного слова — и в английском тоже, когда спрашиваешь о подлежащем. Did нужен, только если подлежащее — другое слово: What **did** Columbus discover?`,
      examples: [
        ['Who invented the telephone?', 'Кто изобрёл телефон?'],
        ['What happened to the old bridge?', 'Что случилось со старым мостом?'],
        ['Which river flows through Paris?', 'Какая река протекает через Париж?'],
        ['How many people live in Iceland?', 'Сколько людей живёт в Исландии?'],
        ['Who did you meet on your trip?', 'С кем ты познакомился в поездке?'],
        ['What causes earthquakes?', 'Что вызывает землетрясения?'],
        ['Who lives in that tiny house by the lake?', 'Кто живёт в том крошечном домике у озера?'],
      ],
      vocab: [
        { word: 'discover', ipa: '/dɪˈskʌvər/', translation: 'открыть, обнаружить', example: 'Who discovered this island?' },
        { word: 'invent', ipa: '/ɪnˈvent/', translation: 'изобрести', example: 'Who invented the bicycle?' },
        { word: 'explorer', ipa: '/ɪkˈsplɔːrər/', translation: 'исследователь, путешественник', example: 'The explorer crossed the mountains on foot.' },
        { word: 'continent', ipa: '/ˈkɑːntənənt/', translation: 'континент', example: 'Africa is a huge continent.' },
        { word: 'ocean', ipa: '/ˈoʊʃən/', translation: 'океан', example: 'The Pacific is the largest ocean in the world.' },
        { word: 'earthquake', ipa: '/ˈɜːrθkweɪk/', translation: 'землетрясение', example: 'The earthquake woke everyone up.' },
        { word: 'volcano', ipa: '/vɑːlˈkeɪnoʊ/', translation: 'вулкан', example: 'Iceland has a lot of active volcanoes.' },
        { word: 'population', ipa: '/ˌpɑːpjəˈleɪʃən/', translation: 'население', example: 'The population of our town is small.' },
        { word: 'capital', ipa: '/ˈkæpətəl/', translation: 'столица', example: "What's the capital of Canada?" },
        { word: 'flow', ipa: '/floʊ/', translation: 'течь', example: 'The river flows into the sea.' },
        { word: 'happen', ipa: '/ˈhæpən/', translation: 'случаться, происходить', example: 'What happened here?' },
        { word: 'cause', ipa: '/kɔːz/', translation: 'вызывать, быть причиной', example: 'Strong winds caused a lot of damage.' },
        { word: 'reach', ipa: '/riːtʃ/', translation: 'достичь, добраться', example: 'Two climbers reached the top of the mountain.' },
      ],
      dialogue: {
        title: 'Quiz time',
        context: 'Нора проверяет на друге Феликсе викторину по географии, которую сама сделала.',
        lines: [
          { speaker: 'Nora', text: 'OK, first question. Who reached the South Pole first?', translation: 'Так, первый вопрос. Кто первым добрался до Южного полюса?' },
          { speaker: 'Felix', text: 'Hmm… was it Amundsen?', translation: 'Хм… Амундсен?' },
          { speaker: 'Nora', text: 'Correct! His team got there in 1911.', translation: 'Правильно! Его команда добралась туда в 1911 году.' },
          { speaker: 'Felix', text: 'Easy. Next one?', translation: 'Легко. Дальше?' },
          { speaker: 'Nora', text: 'Which ocean is the biggest?', translation: 'Какой океан самый большой?' },
          { speaker: 'Felix', text: 'The Pacific. Everyone knows that!', translation: 'Тихий. Это все знают!' },
          { speaker: 'Nora', text: 'Fine, a harder one. What causes most earthquakes?', translation: 'Ладно, посложнее. Что вызывает большинство землетрясений?' },
          { speaker: 'Felix', text: 'Huge pieces of rock that move deep under the ground.', translation: 'Огромные пласты горных пород, которые движутся глубоко под землёй.' },
          { speaker: 'Nora', text: 'Wow! Who taught you that?', translation: 'Ого! Кто тебя этому научил?' },
          { speaker: 'Felix', text: 'My sister. She studies volcanoes, and she tells me everything.', translation: 'Сестра. Она изучает вулканы и всё мне рассказывает.' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'Who ___ the light bulb?',
          options: ['did invent', 'invented', 'does invented'],
          answer: 1,
          explanation: 'Спрашиваем о подлежащем (кто изобрёл) — без did.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'What ___ at the party last night?',
          options: ['happened', 'did happen', 'did it happen'],
          answer: 0,
          explanation: 'What здесь подлежащее — вспомогательный глагол не нужен.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: "Выбери вопрос к ответу: 'Mila called me.'",
          options: ['Who called you?', 'Who did you call?', 'Who did call you?'],
          answer: 0,
          explanation: 'Звонила Мила — она подлежащее, поэтому без did.',
        },
        {
          id: 'e4',
          type: 'choice',
          prompt: "Выбери вопрос к ответу: 'I called Mila.'",
          options: ['Who called you?', 'Who did you call?', 'Who you called?'],
          answer: 1,
          explanation: 'Подлежащее — I (you в вопросе), спрашиваем о дополнении — нужен did.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'Who ___ in this old house? — An artist lives there.',
          answers: ['lives'],
          hint: 'live',
          explanation: 'Вопрос к подлежащему в Present Simple — глагол с -s.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'What ___ the earthquake last year?',
          answers: ['caused'],
          hint: 'cause',
          explanation: 'What — подлежащее, прошедшее время: caused без did.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: 'How many students ___ the test yesterday? — Twelve.',
          answers: ['passed'],
          hint: 'pass',
          explanation: 'How many students — подлежащее, поэтому просто passed.',
        },
        {
          id: 'e8',
          type: 'gap',
          prompt: 'What ___ you find in the cave? — Some old coins.',
          answers: ['did'],
          hint: 'вспомогательный глагол',
          explanation: 'Подлежащее — you, значит нужен did.',
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери вопрос: «Кто открыл этот остров?»',
          answer: 'Who discovered this island?',
          distractors: ['did'],
        },
        {
          id: 'e10',
          type: 'order',
          prompt: 'Собери вопрос: «Какая команда выиграла матч?»',
          answer: 'Which team won the match?',
          distractors: ['did'],
        },
        {
          id: 'e11',
          type: 'match',
          prompt: 'Соедини вопрос с ответом.',
          pairs: [
            ['Who called you?', 'My boss called me.'],
            ['Who did you call?', 'I called my boss.'],
            ['What fell off the table?', 'A glass fell off it.'],
            ['What did you drop?', 'I dropped a glass.'],
          ],
        },
        {
          id: 'e12',
          type: 'listen',
          audio: 'Here is an interesting fact. In 1953, two men reached the top of Mount Everest for the first time: Edmund Hillary from New Zealand and Tenzing Norgay from Nepal. They climbed the last part together.',
          prompt: 'Who reached the top of Everest first?',
          options: ['Edmund Hillary alone', 'Tenzing Norgay alone', 'Hillary and Tenzing together'],
          answer: 2,
        },
        {
          id: 'e13',
          type: 'dictation',
          audio: 'Who lives in the house by the river?',
        },
        {
          id: 'e14',
          type: 'speak',
          phrase: 'What happened to your phone?',
          translation: 'Что случилось с твоим телефоном?',
        },
        {
          id: 'e15',
          type: 'reading',
          title: 'Who discovered penicillin?',
          passage:
            "In 1928, a Scottish scientist called Alexander Fleming came back to his lab in London after a summer holiday. He looked at some old dishes on his desk and noticed something strange. There was a green mold in one of them, and around it the bacteria were dead. What killed them? Fleming studied the mold and found the answer: it made a substance that stopped bacteria. He called it penicillin. But Fleming didn't turn it into a medicine. Who did that? Two other scientists, Howard Florey and Ernst Chain, did it years later. In 1945 all three men received the Nobel Prize. Today penicillin saves millions of lives.",
          questions: [
            { prompt: 'What did Fleming notice in the dish?', options: ['A green mold', 'A dead insect', 'A new medicine'], answer: 0 },
            { prompt: 'Who turned penicillin into a medicine?', options: ['Fleming alone', 'Florey and Chain', 'Nobody'], answer: 1 },
            { prompt: 'When did the three scientists get the Nobel Prize?', options: ['In 1928', 'In 1945', 'Last year'], answer: 1 },
          ],
        },
      ],
      summary: [
        'Вопрос к подлежащему — без do/does/did: Who called you? What happened?',
        'Вопрос к дополнению — с do/does/did: Who did you call?',
        'В настоящем времени после who/what — глагол с -s: Who lives here?',
      ],
    },
    {
      id: 'a2-u12-l3',
      title: 'Animals, nature and weather',
      topic: 'Nature and weather',
      grammarRef: 'relative-clauses',
      theory: `В этом уроке говорим о природе и погоде и повторяем who / which / that.

**Природа:** a desert, a rainforest, a waterfall, a cave, a coast, an island. С названиями пустынь, рек и океанов нужен the: the Sahara, the Amazon, the Pacific.

**Погода.** Существительное и прилагательное часто похожи:
- rain → rainy, sun → sunny, wind → windy, fog → foggy, cloud → cloudy, storm → stormy
- **thunder** — гром, **lightning** — молния, **a heatwave** — сильная жара

Погоду описываем через **it**: It's windy. It's snowing. По-русски говорим «Холодно», «Идёт дождь» без подлежащего, а в английском it обязательно. **Типичная ошибка:** «Is cold today» вместо **It's cold today.**

**Придаточные помогают давать определения** — так удобно объяснить слово, которое забыл:
- A desert is a place **which** gets very little rain.
- A storm chaser is a person **who** follows storms.
- It's an animal **that** can change its color.

**Endangered animals** — животные под угрозой исчезновения. Их нужно защищать: We must protect them.`,
      examples: [
        ['A rainforest is a forest that gets a lot of rain.', 'Тропический лес — это лес, где выпадает много дождей.'],
        ["It was so foggy that we couldn't see the road.", 'Был такой туман, что мы не видели дорогу.'],
        ['We hid in a cave during the storm.', 'Во время грозы мы спрятались в пещере.'],
        ['The Sahara is a desert which covers a huge part of North Africa.', 'Сахара — пустыня, которая занимает огромную часть Северной Африки.'],
        ['Polar bears are endangered animals that need our help.', 'Белые медведи — исчезающий вид, им нужна наша помощь.'],
        ['There was thunder and lightning all night.', 'Всю ночь гремел гром и сверкали молнии.'],
        ['My uncle is a photographer who takes pictures of waterfalls.', 'Мой дядя — фотограф, который снимает водопады.'],
      ],
      vocab: [
        { word: 'desert', ipa: '/ˈdezərt/', translation: 'пустыня', example: 'It hardly ever rains in the desert.' },
        { word: 'rainforest', ipa: '/ˈreɪnfɔːrɪst/', translation: 'тропический лес', example: 'Thousands of animals live in the rainforest.' },
        { word: 'waterfall', ipa: '/ˈwɑːtərfɔːl/', translation: 'водопад', example: 'We swam under a small waterfall.' },
        { word: 'cave', ipa: '/keɪv/', translation: 'пещера', example: 'Bats live in this cave.' },
        { word: 'coast', ipa: '/koʊst/', translation: 'побережье', example: 'They have a house on the coast.' },
        { word: 'storm', ipa: '/stɔːrm/', translation: 'буря, гроза', example: 'The storm broke a lot of trees.' },
        { word: 'thunder', ipa: '/ˈθʌndər/', translation: 'гром', example: 'Our dog hides under the bed when it hears thunder.' },
        { word: 'lightning', ipa: '/ˈlaɪtnɪŋ/', translation: 'молния', example: 'Lightning hit the old tree.' },
        { word: 'foggy', ipa: '/ˈfɑːɡi/', translation: 'туманный', example: "It's too foggy to drive fast." },
        { word: 'heatwave', ipa: '/ˈhiːtweɪv/', translation: 'сильная жара, волна жары', example: 'Nobody slept well during the heatwave.' },
        { word: 'endangered', ipa: '/ɪnˈdeɪndʒərd/', translation: 'находящийся под угрозой исчезновения', example: 'Tigers are endangered animals.' },
        { word: 'protect', ipa: '/prəˈtekt/', translation: 'защищать', example: 'We need to protect our forests.' },
        { word: 'temperature', ipa: '/ˈtemprətʃər/', translation: 'температура', example: 'The temperature drops at night.' },
      ],
      dialogue: {
        title: 'At the visitor center',
        context: 'Турист Хьюго спрашивает у смотрительницы национального парка Майи, куда сходить.',
        lines: [
          { speaker: 'Hugo', text: 'Good morning! Is it safe to walk to the waterfall today?', translation: 'Доброе утро! Сегодня безопасно идти к водопаду?' },
          { speaker: 'Maya', text: "This morning, yes. But the forecast says there'll be a storm in the afternoon.", translation: 'Утром — да. Но по прогнозу днём будет гроза.' },
          { speaker: 'Hugo', text: 'A storm? With thunder and lightning?', translation: 'Гроза? С громом и молниями?' },
          { speaker: 'Maya', text: "Probably. If you hear thunder, come back here. And don't stand under tall trees.", translation: 'Скорее всего. Если услышите гром, возвращайтесь сюда. И не стойте под высокими деревьями.' },
          { speaker: 'Hugo', text: 'Got it. Is there anything special on the way?', translation: 'Понял. А по дороге есть что-нибудь интересное?' },
          { speaker: 'Maya', text: 'There\'s a cave which is home to hundreds of bats. And look for the little frogs that live near the river — they\'re endangered.', translation: 'Есть пещера, в которой живут сотни летучих мышей. И поищите маленьких лягушек, которые живут у реки, — они под угрозой исчезновения.' },
          { speaker: 'Hugo', text: 'Can I take photos of them?', translation: 'Их можно фотографировать?' },
          { speaker: 'Maya', text: "Sure, but don't touch them. We're trying to protect them.", translation: 'Конечно, но не трогайте. Мы стараемся их защитить.' },
          { speaker: 'Hugo', text: 'Of course. Thanks for your help!', translation: 'Конечно. Спасибо за помощь!' },
          { speaker: 'Maya', text: 'Enjoy your walk — and come back before two!', translation: 'Хорошей прогулки — и возвращайтесь до двух!' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'match',
          prompt: 'Соедини слово с переводом.',
          pairs: [
            ['desert', 'пустыня'],
            ['cave', 'пещера'],
            ['waterfall', 'водопад'],
            ['coast', 'побережье'],
            ['thunder', 'гром'],
            ['lightning', 'молния'],
          ],
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: '___ very foggy this morning. Drive carefully!',
          options: ["It's", 'Is', "There's"],
          answer: 0,
          explanation: "Погоду описываем через it: It's foggy.",
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'A rainforest is a forest ___ gets a lot of rain.',
          options: ['who', 'that', 'what'],
          answer: 1,
          explanation: 'О предмете — that или which. Who — только о людях.',
        },
        {
          id: 'e4',
          type: 'choice',
          prompt: 'A storm chaser is a person ___ follows storms and takes photos of them.',
          options: ['which', 'who', 'what'],
          answer: 1,
          explanation: 'О человеке — who.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: "There's a lot of wind today. It's very ___.",
          answers: ['windy'],
          hint: 'wind → прилагательное',
          explanation: 'Wind + -y = windy.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'Snow leopards are ___ animals, so we must protect them.',
          answers: ['endangered'],
          hint: 'под угрозой исчезновения',
          explanation: 'Endangered — находящийся под угрозой исчезновения.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: 'The ___ is very high today — almost forty degrees!',
          answers: ['temperature'],
          hint: 'температура',
          explanation: 'Temperature — температура. Обрати внимание на написание.',
        },
        {
          id: 'e8',
          type: 'gap',
          prompt: 'The man ___ saved the dog from the river got a medal.',
          answers: ['who', 'that'],
          hint: 'который',
          explanation: 'О человеке — who или that.',
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери предложение: «Это озеро, которое никогда не замерзает».',
          answer: 'This is the lake which never freezes.',
          distractors: ['who'],
        },
        {
          id: 'e10',
          type: 'order',
          prompt: 'Собери предложение: «Было слишком ветрено, чтобы идти под парусом».',
          answer: 'It was too windy to go sailing.',
          distractors: ['Is'],
        },
        {
          id: 'e11',
          type: 'listen',
          audio: "And now the weather. Tomorrow will start sunny and warm, but in the afternoon strong winds will bring heavy rain and thunderstorms to the coast. If you're planning a trip to the beach, go in the morning.",
          prompt: 'When is the best time to go to the beach tomorrow?',
          options: ['In the morning', 'In the afternoon', 'In the evening'],
          answer: 0,
        },
        {
          id: 'e12',
          type: 'dictation',
          audio: 'Tigers are endangered animals that need our help.',
          alternatives: ['Tigers are endangered animals which need our help.'],
        },
        {
          id: 'e13',
          type: 'speak',
          phrase: "It's very foggy, so drive slowly.",
          translation: 'Очень туманно, так что езжай медленно.',
        },
        {
          id: 'e14',
          type: 'reading',
          title: 'A postcard from Costa Rica',
          passage:
            "Hi Grandma! Greetings from the rainforest! It's hot and very wet here — it rains almost every afternoon, usually with loud thunder. Yesterday our guide, a woman who knows every bird in the forest, took us to a waterfall which is nearly fifty meters high. We swam in the cold water under it. Then we saw a sloth, an animal that moves so slowly that plants grow on its fur! Some of the frogs that live here are tiny and bright red. Our guide says many of them are endangered because people cut down the forest. Tomorrow we're going to the coast to watch sea turtles. I miss you! Love, Ellie",
          questions: [
            { prompt: 'What is the weather usually like in the afternoon?', options: ['Sunny and dry', 'Rainy, with thunder', 'Foggy and cold'], answer: 1 },
            { prompt: 'What is special about the sloth?', options: ['It swims very fast.', 'Plants grow on its fur.', "It's bright red."], answer: 1 },
            { prompt: 'Why are many frogs endangered?', options: ['People cut down the forest.', 'It rains too much.', 'Turtles eat them.'], answer: 0 },
          ],
        },
      ],
      summary: [
        "Погоду описываем через it: It's windy, It's snowing.",
        'rain → rainy, wind → windy, fog → foggy, storm → stormy.',
        'Объясняй слова через who / which / that: A desert is a place which gets little rain.',
        'Endangered animals — животные под угрозой исчезновения; их нужно protect.',
      ],
    },
  ],
};

export default unit;
