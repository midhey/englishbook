import type { Unit } from '../../schema';

const unit: Unit = {
  id: 'a2-u9',
  title: 'Describing things. Описываем мир',
  description: 'Учимся говорить, как что-то происходит, различать bored и boring и делиться мнением о фильмах и книгах.',
  lessons: [
    {
      id: 'a2-u9-l1',
      title: 'Slowly, carefully, well',
      topic: 'Adverbs of manner',
      grammarRef: 'adverbs-of-manner',
      theory: `Прилагательное описывает **человека или предмет**: a quick runner, a careful driver. Наречие образа действия описывает **действие** — как кто-то что-то делает: He runs quickly. She drives carefully.

Чаще всего наречие = прилагательное + **-ly**:
- quick → quickly, slow → slowly, quiet → quietly
- -y → -ily: easy → easily, happy → happily
- -le → -ly: gentle → gently, terrible → terribly
- -ful → -fully: careful → carefully

**Исключения**, которые надо запомнить: good → **well**, а fast, hard, late, early не меняются: He works hard. She arrived late. Слова hardly и lately тоже есть, но значат другое: hardly — «едва», lately — «в последнее время».

**Где ставить.** Наречие обычно идёт после глагола или после дополнения: She speaks English well. По-русски можно сказать «хорошо говорит по-английски», а в английском между глаголом и дополнением наречие не ставим: не «She speaks well English».

**После глаголов-связок** be, look, feel, sound, smell, taste нужно прилагательное: You look tired. The soup smells good. Сравни: She looks **happy** (выглядит счастливой) и She smiled **happily** (радостно улыбнулась).

**Типичная ошибка:** «He plays good». Good — «хороший», а «хорошо» — **well**: He plays well.`,
      examples: [
        ['Please drive carefully — the road is wet.', 'Пожалуйста, веди осторожно — дорога мокрая.'],
        ['My grandma speaks slowly and clearly.', 'Бабушка говорит медленно и чётко.'],
        ['Leo is a fast swimmer. He swims really fast.', 'Лео быстро плавает. Правда очень быстро.'],
        ['You sang beautifully last night!', 'Ты вчера прекрасно пела!'],
        ['Nadia works hard, but she never gets home late.', 'Надя много работает, но домой никогда не приходит поздно.'],
        ['The children opened the door quietly.', 'Дети тихонько открыли дверь.'],
        ["She doesn't cook well, but her cakes look amazing.", 'Готовит она так себе, но торты у неё выглядят потрясающе.'],
      ],
      vocab: [
        { word: 'carefully', ipa: '/ˈkerfəli/', translation: 'осторожно, внимательно', example: 'Read the instructions carefully.' },
        { word: 'quietly', ipa: '/ˈkwaɪətli/', translation: 'тихо', example: 'The cat walked quietly into the kitchen.' },
        { word: 'loudly', ipa: '/ˈlaʊdli/', translation: 'громко', example: "Our neighbor's dog barks loudly at night." },
        { word: 'clearly', ipa: '/ˈklɪrli/', translation: 'чётко, ясно', example: 'Could you speak more clearly, please?' },
        { word: 'politely', ipa: '/pəˈlaɪtli/', translation: 'вежливо', example: 'The waiter answered politely.' },
        { word: 'suddenly', ipa: '/ˈsʌdənli/', translation: 'вдруг, внезапно', example: 'Suddenly the lights went out.' },
        { word: 'easily', ipa: '/ˈiːzəli/', translation: 'легко', example: 'Max passed the test easily.' },
        { word: 'gently', ipa: '/ˈdʒentli/', translation: 'мягко, бережно', example: 'Hold the kitten gently.' },
        { word: 'badly', ipa: '/ˈbædli/', translation: 'плохо', example: 'I slept badly last night.' },
        { word: 'patiently', ipa: '/ˈpeɪʃəntli/', translation: 'терпеливо', example: 'Ella waited patiently for her turn.' },
      ],
      dialogue: {
        title: 'A driving lesson',
        context: 'Роза берёт урок вождения у инструктора мистера Хейла.',
        lines: [
          { speaker: 'Mr. Hale', text: 'OK, Rosa. Start the engine and drive slowly to the corner.', translation: 'Так, Роза. Заводи двигатель и медленно езжай до угла.' },
          { speaker: 'Rosa', text: 'Like this? Am I doing it right?', translation: 'Вот так? Я правильно делаю?' },
          { speaker: 'Mr. Hale', text: "Yes, you're doing well. Now turn left — gently, please.", translation: 'Да, у тебя хорошо получается. Теперь налево — плавно, пожалуйста.' },
          { speaker: 'Rosa', text: 'Sorry! I always turn the wheel too quickly.', translation: 'Простите! Я всегда слишком резко кручу руль.' },
          { speaker: 'Mr. Hale', text: "Don't worry. Just breathe and watch the road carefully.", translation: 'Не волнуйся. Просто дыши и внимательно смотри на дорогу.' },
          { speaker: 'Rosa', text: 'That cyclist is riding really fast.', translation: 'Тот велосипедист едет очень быстро.' },
          { speaker: 'Mr. Hale', text: 'Then we wait patiently. Good. You stopped perfectly.', translation: 'Тогда терпеливо ждём. Хорошо. Ты идеально остановилась.' },
          { speaker: 'Rosa', text: 'Really? My brother says I drive terribly.', translation: 'Правда? Брат говорит, что я ужасно вожу.' },
          { speaker: 'Mr. Hale', text: "Your brother is wrong. You're a careful driver.", translation: 'Брат ошибается. Ты аккуратный водитель.' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'Tom is a careful driver. He drives ___.',
          options: ['careful', 'carefully', 'care'],
          answer: 1,
          explanation: 'Описываем действие (как он водит) — нужно наречие carefully.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'Your English is very good. You speak English very ___.',
          options: ['good', 'well', 'goodly'],
          answer: 1,
          explanation: 'Наречие от good — well. Слова goodly в этом значении нет.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'This soup smells ___. Can I try some?',
          options: ['nice', 'nicely'],
          answer: 0,
          explanation: 'Smell здесь глагол-связка («пахнет»), после него нужно прилагательное.',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: 'The baby is sleeping. Please talk ___.',
          answers: ['quietly'],
          hint: 'quiet',
          explanation: 'Как говорить? Наречие: quiet → quietly.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'Mark is a hard worker. He works very ___.',
          answers: ['hard'],
          hint: 'hard',
          explanation: 'Hard — исключение: наречие совпадает с прилагательным. Hardly значит «едва».',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'The test was simple, so I passed it ___.',
          answers: ['easily'],
          hint: 'easy',
          explanation: 'Easy заканчивается на -y, поэтому y → i: easily.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: 'The train arrived ___, so we missed the start of the concert.',
          answers: ['late'],
          hint: 'late',
          explanation: 'Late — исключение, наречие без -ly. Lately значит «в последнее время».',
        },
        {
          id: 'e8',
          type: 'order',
          prompt: 'Собери предложение: «Она очень хорошо говорит по-испански».',
          answer: 'She speaks Spanish very well.',
          distractors: ['good'],
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери предложение: «Старик медленно подошёл к двери».',
          answer: 'The old man walked slowly to the door.',
          alternatives: ['The old man slowly walked to the door.'],
          distractors: ['slow'],
        },
        {
          id: 'e10',
          type: 'match',
          prompt: 'Соедини наречие с переводом.',
          pairs: [
            ['quietly', 'тихо'],
            ['loudly', 'громко'],
            ['gently', 'бережно'],
            ['suddenly', 'вдруг'],
            ['badly', 'плохо'],
            ['politely', 'вежливо'],
          ],
        },
        {
          id: 'e11',
          type: 'listen',
          audio: "Hi, it's Ben. I'm calling about my new guitar teacher. She explains everything clearly and patiently, so I'm learning fast. But she speaks very quietly, and sometimes I can't hear her.",
          prompt: 'What is the problem with the teacher?',
          options: ['She speaks too fast.', 'She speaks very quietly.', "She isn't patient."],
          answer: 1,
        },
        {
          id: 'e12',
          type: 'dictation',
          audio: 'The children played happily in the garden.',
        },
        {
          id: 'e13',
          type: 'speak',
          phrase: 'Please drive carefully, the road is wet.',
          translation: 'Пожалуйста, веди осторожно, дорога мокрая.',
        },
        {
          id: 'e14',
          type: 'reading',
          title: 'A very slow Saturday',
          passage:
            "Every morning Sam gets up quickly, eats his breakfast fast and runs to the bus stop. But last Saturday was different. He woke up late and stayed in bed for a long time. Then he made coffee slowly and drank it quietly by the window. Outside, it rained heavily, and people hurried past with their umbrellas. Sam smiled. He didn't need to go anywhere. In the afternoon he cooked lunch carefully, with his grandmother's old recipe, and it tasted wonderful. “I should live like this more often,” he thought. On Monday, of course, he ran to the bus stop again.",
          questions: [
            { prompt: 'What does Sam usually do in the morning?', options: ['He gets up late.', 'He hurries to the bus stop.', 'He cooks lunch.'], answer: 1 },
            { prompt: 'How did Sam drink his coffee on Saturday?', options: ['Quickly, at the bus stop', 'Slowly, by the window', 'With his grandmother'], answer: 1 },
            { prompt: 'What was the weather like on Saturday?', options: ['It was sunny.', 'It rained a lot.', 'It snowed.'], answer: 1 },
          ],
        },
      ],
      summary: [
        'Наречие отвечает на вопрос «как?» и описывает действие: quick → quickly, easy → easily.',
        'Исключения: good → well; fast, hard, late, early не меняются.',
        'Наречие ставим после глагола или дополнения: She speaks English well.',
        'После look, feel, smell, taste, sound — прилагательное: You look tired.',
      ],
    },
    {
      id: 'a2-u9-l2',
      title: 'Bored or boring?',
      topic: '-ed / -ing adjectives',
      grammarRef: 'ed-ing-adjectives',
      theory: `Многие прилагательные о чувствах бывают в двух формах — на **-ed** и на **-ing**. Они образованы от глаголов: bore (наскучить), interest, tire, excite, surprise, confuse, annoy, embarrass.

- **-ed** — что **чувствует** человек: I'm bored. — Мне скучно. She's interested in art. — Ей интересно искусство.
- **-ing** — какой предмет, ситуация или человек, то есть **что вызывает** чувство: The lesson is boring. — Урок скучный. This book is interesting.

Простая проверка: -ed — «что я чувствую», -ing — «какое это». The trip was tiring, so we were tired. — Поездка была утомительной, поэтому мы устали.

Человек тоже может быть -ing, если он вызывает это чувство у других: My uncle is very boring. — С дядей очень скучно. Our new teacher is amazing. — Новый учитель потрясающий.

**Типичная ошибка русскоговорящих:** «I am boring», когда хотят сказать «мне скучно». Но I'm boring значит «я зануда»! Правильно: **I'm bored**. Так же неверно «I'm interesting in music» — нужно **I'm interested in music**.

Запомни предлоги: interested **in**, excited **about**, bored **with**, surprised **by**.`,
      examples: [
        ['I was so bored that I fell asleep.', 'Мне было так скучно, что я уснул.'],
        ['The museum tour was really interesting.', 'Экскурсия по музею была очень интересной.'],
        ['Are you excited about the trip?', 'Ждёшь поездку?'],
        ['The news was surprising, and everyone was surprised.', 'Новость была неожиданной, и все удивились.'],
        ["These instructions are confusing. I'm confused.", 'Инструкция запутанная. Я ничего не понимаю.'],
        ["It was an exhausting day — I'm exhausted.", 'День был изматывающий — я без сил.'],
      ],
      vocab: [
        { word: 'bored', ipa: '/bɔːrd/', translation: 'скучающий (мне скучно)', example: 'The kids were bored on the long drive.' },
        { word: 'boring', ipa: '/ˈbɔːrɪŋ/', translation: 'скучный', example: 'The meeting was long and boring.' },
        { word: 'interested', ipa: '/ˈɪntrəstɪd/', translation: 'заинтересованный (мне интересно)', example: 'Kate is interested in old photos.' },
        { word: 'interesting', ipa: '/ˈɪntrəstɪŋ/', translation: 'интересный', example: "That's an interesting idea!" },
        { word: 'excited', ipa: '/ɪkˈsaɪtɪd/', translation: 'взволнованный, в предвкушении', example: "We're so excited about the concert." },
        { word: 'exciting', ipa: '/ɪkˈsaɪtɪŋ/', translation: 'захватывающий', example: 'The last game of the season was really exciting.' },
        { word: 'tiring', ipa: '/ˈtaɪərɪŋ/', translation: 'утомительный', example: 'Moving house is very tiring.' },
        { word: 'surprised', ipa: '/sərˈpraɪzd/', translation: 'удивлённый', example: 'I was surprised when he called me.' },
        { word: 'confusing', ipa: '/kənˈfjuːzɪŋ/', translation: 'запутанный, непонятный', example: 'The map was confusing, so we got lost.' },
        { word: 'annoyed', ipa: '/əˈnɔɪd/', translation: 'раздражённый', example: "Dad gets annoyed when we're late." },
        { word: 'embarrassed', ipa: '/ɪmˈbærəst/', translation: 'смущённый (мне неловко)', example: 'I felt embarrassed when I forgot her name.' },
        { word: 'amazing', ipa: '/əˈmeɪzɪŋ/', translation: 'потрясающий', example: 'The view from the top was amazing.' },
      ],
      dialogue: {
        title: 'After the science festival',
        context: 'Омар спрашивает подругу Джейд, как прошёл научный фестиваль.',
        lines: [
          { speaker: 'Omar', text: 'Hi, Jade! How was the science festival?', translation: 'Привет, Джейд! Как научный фестиваль?' },
          { speaker: 'Jade', text: "Amazing! I was really surprised — it wasn't boring at all.", translation: 'Потрясающе! Я даже удивилась — было совсем не скучно.' },
          { speaker: 'Omar', text: 'Really? Last year I was so bored there.', translation: 'Правда? В прошлом году мне там было ужасно скучно.' },
          { speaker: 'Jade', text: 'This year they had robots. The kids were so excited.', translation: 'В этом году там были роботы. Дети были в восторге.' },
          { speaker: 'Omar', text: 'And the talks? Were they interesting?', translation: 'А лекции? Интересные были?' },
          { speaker: 'Jade', text: "One was a bit confusing. I didn't understand much.", translation: 'Одна была немного запутанной. Я мало что поняла.' },
          { speaker: 'Omar', text: 'You sound tired.', translation: 'Голос у тебя усталый.' },
          { speaker: 'Jade', text: 'I am. Six hours on my feet — it was very tiring!', translation: 'Так и есть. Шесть часов на ногах — очень утомительно!' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'The film was so long. I was ___.',
          options: ['bored', 'boring'],
          answer: 0,
          explanation: 'Говорим о том, что я чувствовал, — форма на -ed.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: "This book is very ___. I can't stop reading it.",
          options: ['interested', 'interesting'],
          answer: 1,
          explanation: 'Книга вызывает интерес — форма на -ing.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Как сказать «Мне скучно»?',
          options: ["I'm boring.", "I'm bored.", "I'm bore."],
          answer: 1,
          explanation: "I'm boring — «я зануда». Свои чувства — через -ed.",
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: "We're really ___ about our holiday in Spain!",
          answers: ['excited'],
          hint: 'excite',
          explanation: 'Наши чувства — -ed. После excited идёт предлог about.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'The instructions were very ___, so I asked for help.',
          answers: ['confusing'],
          hint: 'confuse',
          explanation: 'Инструкция сама запутывает — форма на -ing.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'Ivan felt ___ when he dropped his tray in the school cafeteria.',
          answers: ['embarrassed'],
          hint: 'embarrass',
          explanation: 'Чувство человека — -ed. Обрати внимание на двойные r и s.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: 'Is your sister ___ in music?',
          answers: ['interested'],
          hint: 'interest',
          explanation: 'Interested in — «интересуется чем-то».',
        },
        {
          id: 'e8',
          type: 'order',
          prompt: 'Собери вопрос: «Тебе интересна история?»',
          answer: 'Are you interested in history?',
          distractors: ['interesting'],
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери предложение: «Конец фильма был очень захватывающим».',
          answer: 'The end of the film was very exciting.',
          distractors: ['excited'],
        },
        {
          id: 'e10',
          type: 'match',
          prompt: 'Соедини фразу с переводом.',
          pairs: [
            ["I'm tired.", 'Я устал.'],
            ["It's tiring.", 'Это утомительно.'],
            ["I'm annoyed.", 'Я раздражён.'],
            ["It's annoying.", 'Это раздражает.'],
            ["I'm surprised.", 'Я удивлён.'],
            ["It's surprising.", 'Это удивительно.'],
          ],
        },
        {
          id: 'e11',
          type: 'listen',
          audio: "My new job is interesting, and my colleagues are friendly. The only problem is the journey. I spend three hours a day on trains, and it's really tiring.",
          prompt: 'How does the speaker feel about the new job?',
          options: ['The work is boring.', 'The work is interesting, but the journey is tiring.', 'The colleagues are annoying.'],
          answer: 1,
        },
        {
          id: 'e12',
          type: 'dictation',
          audio: 'I was so embarrassed that my face turned red.',
        },
        {
          id: 'e13',
          type: 'speak',
          phrase: "I'm not bored, I'm just a little tired.",
          translation: 'Мне не скучно, я просто немного устал.',
        },
        {
          id: 'e14',
          type: 'reading',
          title: 'One trip, two opinions',
          passage:
            "Last weekend two friends, Pablo and Greta, went on a boat trip around the lakes. Here is what they wrote afterwards. Pablo: “What an amazing day! The lakes were beautiful, and the guide told us lots of interesting stories. I was excited the whole time and took about a hundred photos.” Greta: “Honestly, I was disappointed. The boat was slow, the weather was cold, and the guide's stories were boring for me — I know the history of this place well. By the afternoon I was tired and annoyed. The only good part was the lunch on the island.” Same trip — two very different opinions!",
          questions: [
            { prompt: 'How did Pablo feel during the trip?', options: ['Bored', 'Excited', 'Annoyed'], answer: 1 },
            { prompt: "Why were the guide's stories boring for Greta?", options: ['She already knew the history.', "She couldn't hear the guide.", 'The stories were too short.'], answer: 0 },
            { prompt: 'What did Greta like?', options: ['The photos', 'The weather', 'The lunch'], answer: 2 },
          ],
        },
      ],
      summary: [
        '-ed — что чувствует человек: I\'m bored, I\'m interested.',
        '-ing — что вызывает чувство: The film is boring, the book is interesting.',
        "Не говори «I'm boring», если тебе скучно: это значит «я зануда».",
        'Предлоги: interested in, excited about, bored with.',
      ],
    },
    {
      id: 'a2-u9-l3',
      title: 'What did you think of it?',
      topic: 'Films and books: giving opinions',
      grammarRef: 'ed-ing-adjectives',
      theory: `Говорить о фильмах и книгах — отличная тренировка: пригодится всё, что мы прошли в юните, — прилагательные на -ed/-ing и наречия.

**Как спросить мнение:**
- What did you think of the film? — Как тебе фильм?
- What's it about? — О чём он?
- Would you recommend it? — Посоветуешь?

**Как ответить:**
- I thought it was brilliant / quite good / a bit boring.
- It's about a young doctor in New York. — Он про молодого врача в Нью-Йорке.
- The acting was great, but the plot was predictable.
- I'd definitely recommend it. / I wouldn't recommend it.

**Усилители** ставим перед прилагательным: really, very, quite, a bit. **A bit** — только с «негативными» словами: a bit boring, a bit long (не «a bit amazing»). А с сильными словами — amazing, awful, brilliant — **very** не используют: говорят **absolutely amazing** или **really awful**.

**Типичная ошибка:** «The film was very interested» или «I was interesting in the film». Помни: фильм — interesting, а я — interested. И ещё: по-русски можно сказать «Фильм — скучный», а в английском глагол обязателен: The film **was** boring.`,
      examples: [
        ['What did you think of the new superhero film?', 'Как тебе новый фильм про супергероев?'],
        ['I thought it was a bit long, but the acting was brilliant.', 'По-моему, длинновато, но актёры играли блестяще.'],
        ["It's a love story set in Paris.", 'Это история любви, действие происходит в Париже.'],
        ['The ending was really surprising.', 'Финал был очень неожиданным.'],
        ["I wouldn't recommend this book — it's quite boring.", 'Не советую эту книгу — она довольно скучная.'],
        ['The main character is a shy teenager.', 'Главный герой — застенчивый подросток.'],
      ],
      vocab: [
        { word: 'plot', ipa: '/plɑːt/', translation: 'сюжет', example: 'The plot is simple, but the characters are great.' },
        { word: 'ending', ipa: '/ˈendɪŋ/', translation: 'концовка, финал', example: 'I loved the happy ending.' },
        { word: 'main character', ipa: '/ˌmeɪn ˈkærəktər/', translation: 'главный герой', example: 'The main character is a ten-year-old girl.' },
        { word: 'review', ipa: '/rɪˈvjuː/', translation: 'рецензия, отзыв', example: 'The film got great reviews.' },
        { word: 'recommend', ipa: '/ˌrekəˈmend/', translation: 'советовать, рекомендовать', example: 'Can you recommend a good book?' },
        { word: 'comedy', ipa: '/ˈkɑːmədi/', translation: 'комедия', example: 'Let\'s watch a comedy tonight.' },
        { word: 'novel', ipa: '/ˈnɑːvəl/', translation: 'роман', example: 'She is writing her first novel.' },
        { word: 'predictable', ipa: '/prɪˈdɪktəbəl/', translation: 'предсказуемый', example: 'The story was too predictable.' },
        { word: 'brilliant', ipa: '/ˈbrɪljənt/', translation: 'блестящий, великолепный', example: 'What a brilliant idea!' },
        { word: 'awful', ipa: '/ˈɔːfəl/', translation: 'ужасный', example: 'The music in the film was awful.' },
        { word: 'scary', ipa: '/ˈskeri/', translation: 'страшный', example: "I can't watch scary films at night." },
        { word: 'acting', ipa: '/ˈæktɪŋ/', translation: 'актёрская игра', example: 'The acting was the best part of the film.' },
      ],
      dialogue: {
        title: 'Leaving the cinema',
        context: 'Мэй и Дэниел выходят из кинотеатра и обсуждают фильм.',
        lines: [
          { speaker: 'Daniel', text: 'So, what did you think of it?', translation: 'Ну, как тебе?' },
          { speaker: 'Mei', text: 'Honestly? I was a bit disappointed. The plot was so predictable.', translation: 'Честно? Я немного разочарована. Сюжет такой предсказуемый.' },
          { speaker: 'Daniel', text: 'Really? I thought it was exciting. That car chase was amazing!', translation: 'Правда? А по-моему, было захватывающе. Погоня — просто потрясающая!' },
          { speaker: 'Mei', text: 'The car chase was fun, I agree. But the main character was boring.', translation: 'Погоня была классная, согласна. Но главный герой скучный.' },
          { speaker: 'Daniel', text: "Maybe. The acting wasn't brilliant.", translation: 'Может быть. Актёры играли не блестяще.' },
          { speaker: 'Mei', text: 'And the ending! I guessed it after ten minutes.', translation: 'А финал! Я угадала его через десять минут.' },
          { speaker: 'Daniel', text: "OK, so you wouldn't recommend it?", translation: 'Ладно, значит, ты бы его не посоветовала?' },
          { speaker: 'Mei', text: "Not really. Read the novel instead — it's much more interesting.", translation: 'Не особо. Лучше прочитай роман — он намного интереснее.' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'match',
          prompt: 'Соедини слово с переводом.',
          pairs: [
            ['plot', 'сюжет'],
            ['ending', 'концовка'],
            ['review', 'рецензия'],
            ['comedy', 'комедия'],
            ['novel', 'роман'],
            ['scary', 'страшный'],
          ],
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: "Sorry, I don't watch horror films. They're too ___ for me.",
          options: ['scary', 'scared'],
          answer: 0,
          explanation: 'Фильм вызывает страх — scary. Scared — «испуганный» (о человеке).',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Какой вопрос спрашивает мнение о фильме?',
          options: ['What did you think of the film?', 'What time is the film?', 'Where is the film on?'],
          answer: 0,
          explanation: 'What did you think of…? — «Как тебе…?»',
        },
        {
          id: 'e4',
          type: 'choice',
          prompt: 'The film was ___ amazing — the best one this year!',
          options: ['a bit', 'absolutely', 'very'],
          answer: 1,
          explanation: 'С сильными словами вроде amazing используют absolutely или really, а не very. A bit — только с негативными словами.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'I guessed the ending after ten minutes. The plot was very ___.',
          answers: ['predictable'],
          hint: 'предсказуемый',
          explanation: 'Predictable — предсказуемый.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: "Have you read this book? I'd really ___ it — it's great.",
          answers: ['recommend'],
          hint: 'посоветовать',
          explanation: "I'd recommend it — я бы посоветовал. Одна c и две m.",
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: 'The actors played ___, so the story felt real.',
          answers: ['brilliantly'],
          hint: 'brilliant → наречие',
          explanation: 'Как играли? Нужно наречие: brilliant → brilliantly.',
        },
        {
          id: 'e8',
          type: 'gap',
          prompt: "I was so ___ by the ending that I said 'Wow!' out loud.",
          answers: ['surprised'],
          hint: 'surprise',
          explanation: 'Моё чувство — форма на -ed: surprised by.',
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери вопрос: «Как тебе книга?»',
          answer: 'What did you think of the book?',
          distractors: ['about'],
        },
        {
          id: 'e10',
          type: 'order',
          prompt: 'Собери предложение: «Я бы не советовал этот фильм».',
          answer: "I wouldn't recommend this film.",
          distractors: ["doesn't"],
        },
        {
          id: 'e11',
          type: 'listen',
          audio: 'Tonight on Movie Talk: the new comedy everyone is talking about. The jokes are funny and the actors are great, but the film is too long. Two and a half hours for a comedy? That is a bit tiring.',
          prompt: 'What is the problem with the comedy?',
          options: ["It isn't funny.", 'The actors are bad.', "It's too long."],
          answer: 2,
        },
        {
          id: 'e12',
          type: 'dictation',
          audio: 'The plot was predictable, but the acting was brilliant.',
        },
        {
          id: 'e13',
          type: 'speak',
          phrase: 'To be honest, I thought it was a bit boring.',
          translation: 'Честно говоря, мне показалось, что было скучновато.',
        },
        {
          id: 'e14',
          type: 'reading',
          title: 'Book club notes',
          passage:
            "Every month our book club reads one novel and meets at the café on Green Street. This month's book was The Silent Island, a story about a young scientist. She lives alone on a small island for a year and studies birds. Most members loved it. Pedro said the descriptions of the sea were beautiful, and Alla was surprised by the ending — she didn't expect it at all. But not everyone was happy. Kevin found the first half slow and a bit boring. “Nothing happens for a hundred pages!” he said. In the end, eight people out of ten said they would recommend the book. Next month we're reading a comedy — we all need a laugh!",
          questions: [
            { prompt: 'What is the novel about?', options: ['A scientist on an island', 'A café on Green Street', 'A sailor and his family'], answer: 0 },
            { prompt: 'What did Kevin think of the first half?', options: ['It was surprising.', 'It was slow.', 'It was scary.'], answer: 1 },
            { prompt: 'How many members would recommend the book?', options: ['All of them', 'Eight', 'Two'], answer: 1 },
          ],
        },
      ],
      summary: [
        'Спросить мнение: What did you think of it? Would you recommend it?',
        'Ответить: I thought it was brilliant / quite good / a bit boring.',
        'A bit — с негативными словами; с amazing, awful, brilliant — absolutely или really, не very.',
        'Фильм boring, а мне bored: -ing — про сам фильм, -ed — про мои чувства.',
      ],
    },
  ],
};

export default unit;
