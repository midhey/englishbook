import type { Unit } from '../../schema';

const unit: Unit = {
  id: 'b1-u9',
  title: 'Money and quantity. Деньги и количество',
  description: 'Сравниваем цены и товары точнее, говорим «оба», «ни один», «любой» и учимся спокойно решать денежные вопросы в магазине.',
  lessons: [
    {
      id: 'b1-u9-l1',
      title: 'Much cheaper, the more… the better',
      topic: 'Усиление сравнения: much, a bit, the more… the better',
      grammarRef: 'comparatives',
      theory:
        'Сравнительную степень (cheaper, more expensive) ты уже знаешь. Теперь научимся говорить, **насколько** одно отличается от другого.\n\n' +
        '**Намного, гораздо:** much, far, a lot + сравнительная степень.\n\n' +
        '- This phone is **much cheaper** than that one.\n' +
        '- The train is **far more comfortable** than the bus.\n\n' +
        '**Чуть-чуть, немного:** a bit, a little, slightly.\n\n' +
        '- The red bag is **a bit more expensive**.\n\n' +
        '**Типичная ошибка:** хочется сказать «very cheaper» — так нельзя. Слово **very** со сравнительной степенью не ставится, нужно **much cheaper**. И не удваивай сравнение: не «more cheaper», а просто **cheaper**.\n\n' +
        '**Всё больше и больше:** повторяем сравнительную степень через and.\n\n' +
        '- Prices are getting **higher and higher**. — Цены всё растут.\n' +
        '- Rent is getting **more and more expensive**. — Аренда всё дороже.\n\n' +
        '**Чем…, тем…:** the + сравнительная степень, запятая, the + сравнительная степень. В русском «чем» и «тем» — разные слова, а в английском оба раза ставится **the**.\n\n' +
        '- **The earlier** you book, **the cheaper** the tickets are.\n' +
        '- **The more** you save, **the better** you sleep.\n\n' +
        'Короткая версия без глагола тоже живая и частая: **The sooner, the better.** — Чем раньше, тем лучше.',
      examples: [
        ['This laptop is much lighter than my old one.', 'Этот ноутбук гораздо легче моего старого.'],
        ['The train is a bit more expensive, but it is far more comfortable.', 'Поезд чуть дороже, зато намного удобнее.'],
        ['The earlier you book, the cheaper the tickets are.', 'Чем раньше бронируешь, тем дешевле билеты.'],
        ['Coffee here is slightly cheaper than downtown.', 'Кофе здесь чуть дешевле, чем в центре.'],
        ['Groceries are getting more and more expensive.', 'Продукты становятся всё дороже.'],
        ['The bigger the apartment, the higher the rent.', 'Чем больше квартира, тем выше аренда.'],
        ['Call them back. The sooner, the better.', 'Перезвони им. Чем скорее, тем лучше.'],
      ],
      vocab: [
        { word: 'price', ipa: '/praɪs/', translation: 'цена', example: 'The price includes delivery.' },
        { word: 'cost', ipa: '/kɑːst/', translation: 'стоить; стоимость', example: 'How much does this charger cost?' },
        { word: 'affordable', ipa: '/əˈfɔːrdəbəl/', translation: 'доступный по цене', example: 'We need an affordable place to live.' },
        { word: 'pricey', ipa: '/ˈpraɪsi/', translation: 'дороговатый', example: 'That café is nice but a bit pricey.' },
        { word: 'bargain', ipa: '/ˈbɑːrɡən/', translation: 'выгодная покупка', example: 'This coat was a real bargain.' },
        { word: 'worth', ipa: '/wɜːrθ/', translation: 'стоящий, достойный', example: 'The museum is worth a visit.' },
        { word: 'quality', ipa: '/ˈkwɑːləti/', translation: 'качество', example: 'The quality of these boots is excellent.' },
        { word: 'value for money', ipa: '/ˈvæljuː fər ˈmʌni/', translation: 'соотношение цены и качества', example: 'The hotel was good value for money.' },
        { word: 'brand', ipa: '/brænd/', translation: 'марка, бренд', example: 'Which brand of coffee do you buy?' },
        { word: 'discount', ipa: '/ˈdɪskaʊnt/', translation: 'скидка', example: 'Students get a ten percent discount.' },
        { word: 'compare', ipa: '/kəmˈper/', translation: 'сравнивать', example: 'Always compare prices online first.' },
        { word: 'option', ipa: '/ˈɑːpʃən/', translation: 'вариант, выбор', example: 'The cheapest option is the night bus.' },
      ],
      dialogue: {
        title: 'Which headphones?',
        context: 'Надя и Том выбирают наушники в магазине электроники.',
        lines: [
          { speaker: 'Nadia', text: "Look, these headphones are on sale. They're a lot cheaper than the ones we saw yesterday.", translation: 'Смотри, эти наушники со скидкой. Они намного дешевле тех, что мы видели вчера.' },
          { speaker: 'Tom', text: 'Yes, but the quality is much worse. Read the reviews.', translation: 'Да, но качество гораздо хуже. Почитай отзывы.' },
          { speaker: 'Nadia', text: 'Hmm. The other pair is far more expensive, though.', translation: 'Хм. Но вторые намного дороже.' },
          { speaker: 'Tom', text: "Only a bit. And they're worth it: the sound is much clearer.", translation: 'Совсем чуть-чуть. И они того стоят: звук гораздо чище.' },
          { speaker: 'Nadia', text: 'You always say: the more expensive, the better.', translation: 'Ты всегда говоришь: чем дороже, тем лучше.' },
          { speaker: 'Tom', text: 'Not always! I just think value for money matters more than the lowest price.', translation: 'Не всегда! Просто, по-моему, соотношение цены и качества важнее самой низкой цены.' },
          { speaker: 'Nadia', text: 'Fine. Headphones are getting more and more expensive every year anyway.', translation: 'Ладно. Наушники всё равно дорожают с каждым годом.' },
          { speaker: 'Tom', text: "Exactly. So the sooner you buy a good pair, the more you save.", translation: 'Вот именно. Так что чем раньше купишь хорошие, тем больше сэкономишь.' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'choice',
          prompt: 'This apartment is ___ bigger than our old one.',
          options: ['very', 'much', 'more'],
          answer: 1,
          explanation: 'Перед сравнительной степенью ставим much (far, a lot). Very со сравнительной степенью не используется, а more bigger — двойное сравнение.',
        },
        {
          id: 'e2', type: 'choice',
          prompt: '___ you practice, the better you get.',
          options: ['More', 'The more', 'The most'],
          answer: 1,
          explanation: 'Конструкция «чем…, тем…»: the more…, the better…. The ставится в обеих частях.',
        },
        {
          id: 'e3', type: 'choice',
          prompt: 'Prices in this store are getting ___.',
          options: ['higher and higher', 'more and more high', 'high and higher'],
          answer: 0,
          explanation: 'Короткое прилагательное повторяем в сравнительной степени: higher and higher. More and more — только для длинных: more and more expensive.',
        },
        {
          id: 'e4', type: 'gap',
          prompt: 'The new model is ___ more expensive than the old one, only five dollars.',
          answers: ['a bit', 'slightly', 'a little'],
          hint: 'чуть-чуть',
          explanation: 'Небольшую разницу передают a bit, a little или slightly.',
        },
        {
          id: 'e5', type: 'gap',
          prompt: 'The longer you wait, ___ more you will pay.',
          answers: ['the'],
          hint: 'чем…, тем…',
          explanation: 'Во второй части тоже нужен артикль: the longer…, the more….',
        },
        {
          id: 'e6', type: 'gap',
          prompt: 'This jacket is far ___ than that one, and the quality is the same.',
          answers: ['cheaper'],
          hint: 'cheap',
          explanation: 'Far + сравнительная степень: far cheaper — гораздо дешевле.',
        },
        {
          id: 'e7', type: 'order',
          prompt: 'Собери: «Чем больше город, тем выше аренда».',
          answer: 'The bigger the city, the higher the rent.',
          distractors: ['more'],
        },
        {
          id: 'e8', type: 'order',
          prompt: 'Собери: «Твой телефон гораздо новее моего».',
          answer: 'Your phone is much newer than mine.',
          distractors: ['very'],
        },
        {
          id: 'e9', type: 'match',
          prompt: 'Соедини выражение и перевод.',
          pairs: [
            ['much cheaper', 'намного дешевле'],
            ['slightly better', 'чуть лучше'],
            ['more and more expensive', 'всё дороже и дороже'],
            ['the sooner, the better', 'чем раньше, тем лучше'],
            ['worth it', 'того стоит'],
          ],
        },
        {
          id: 'e10', type: 'listen',
          audio: 'The blue bike costs three hundred dollars, and the red one is only a little cheaper.',
          prompt: 'Что говорят о красном велосипеде?',
          options: ['Он немного дешевле синего', 'Он намного дешевле синего', 'Он дороже синего'],
          answer: 0,
        },
        {
          id: 'e11', type: 'dictation',
          audio: 'The more you save, the less you worry.',
        },
        {
          id: 'e12', type: 'speak',
          phrase: 'This one is a lot cheaper and far better.',
          translation: 'Этот намного дешевле и гораздо лучше.',
        },
      ],
      summary: [
        'Намного: much / far / a lot + cheaper. Чуть-чуть: a bit / a little / slightly + cheaper.',
        'Very со сравнительной степенью не ставится: не very cheaper, а much cheaper.',
        'Всё больше: higher and higher, more and more expensive.',
        'Чем…, тем…: The more you save, the better you feel. The — в обеих частях.',
      ],
    },
    {
      id: 'b1-u9-l2',
      title: 'All, both, neither, either, none',
      topic: 'all, both, neither, either, none',
      grammarRef: 'quantifiers',
      theory:
        'Эти слова помогают сказать, к скольким предметам или людям относится действие. Главное — посчитать, **из скольких** выбираем: из двух или из трёх и больше.\n\n' +
        '**Из двух:**\n\n' +
        '- **both** — оба: **Both** banks are open on Saturday.\n' +
        '- **either** — любой из двух (или «ни тот, ни другой» после not): You can use **either** card. I don\'t like **either** option.\n' +
        '- **neither** — ни один из двух: **Neither** card works abroad.\n\n' +
        '**Из трёх и больше:**\n\n' +
        '- **all** — все: **All** my friends save for summer trips.\n' +
        '- **none** — ни один: **None of** the shops was open.\n\n' +
        'Перед существительным с the, my, these и местоимением ставим **of**: both **of** them, neither **of** us, none **of** my friends. После either и neither без of существительное стоит в единственном числе: neither card, either option.\n\n' +
        '**Пары-связки:** both… and (и…, и…), either… or (либо…, либо…), neither… nor (ни…, ни…).\n\n' +
        '- I have **neither** cash **nor** a card with me.\n\n' +
        '**Типичная ошибка:** в русском отрицаний бывает два («Никто из них не пришёл»), а в английском одно. Neither и none уже отрицательные, поэтому глагол остаётся утвердительным: не «Neither of them didn\'t come», а **Neither of them came.**',
      examples: [
        ['Both banks charge a monthly fee.', 'Оба банка берут ежемесячную плату.'],
        ['Neither card works abroad.', 'Ни одна из двух карт не работает за границей.'],
        ['You can pay with either card.', 'Можно заплатить любой из двух карт.'],
        ['All my friends are saving up for the summer.', 'Все мои друзья копят на лето.'],
        ['None of these accounts is free.', 'Ни один из этих счетов не бесплатный.'],
        ['I have neither cash nor a card with me.', 'У меня с собой ни наличных, ни карты.'],
        ['We can either split the bill or take turns paying.', 'Можем либо разделить счёт, либо платить по очереди.'],
      ],
      vocab: [
        { word: 'savings', ipa: '/ˈseɪvɪŋz/', translation: 'сбережения, накопления', example: 'She keeps her savings in a separate account.' },
        { word: 'account', ipa: '/əˈkaʊnt/', translation: 'счёт (в банке)', example: 'I opened a new account last week.' },
        { word: 'fee', ipa: '/fiː/', translation: 'плата, комиссия', example: 'There is no fee for this card.' },
        { word: 'interest', ipa: '/ˈɪntrəst/', translation: 'проценты (по вкладу, кредиту)', example: 'The bank pays interest every month.' },
        { word: 'loan', ipa: '/loʊn/', translation: 'кредит, заём', example: 'They took out a loan to buy a car.' },
        { word: 'salary', ipa: '/ˈsæləri/', translation: 'зарплата', example: 'His salary is paid on the first of the month.' },
        { word: 'earn', ipa: '/ɜːrn/', translation: 'зарабатывать', example: 'She earns more than her brother.' },
        { word: 'save up', ipa: '/ˌseɪv ˈʌp/', translation: 'копить (на что-то)', example: "I'm saving up for a new bike." },
        { word: 'split the bill', ipa: '/ˌsplɪt ðə ˈbɪl/', translation: 'разделить счёт', example: "Let's split the bill this time." },
        { word: 'ATM', ipa: '/ˌeɪ tiː ˈem/', translation: 'банкомат', example: 'Is there an ATM near here?' },
        { word: 'transfer', ipa: '/ˈtrænsfɜːr/', translation: 'перевод (денег)', example: 'The transfer took only a minute.' },
        { word: 'debt', ipa: '/det/', translation: 'долг', example: 'He paid off all his debts last year.' },
      ],
      dialogue: {
        title: 'Choosing a bank',
        context: 'Прия и Дэниел снимают квартиру вместе и выбирают банк для общих расходов.',
        lines: [
          { speaker: 'Priya', text: "I've compared two banks. Both offer a free card.", translation: 'Я сравнила два банка. Оба предлагают бесплатную карту.' },
          { speaker: 'Daniel', text: 'And what about fees?', translation: 'А что с комиссиями?' },
          { speaker: 'Priya', text: 'Neither bank charges a fee for transfers.', translation: 'Ни один из них не берёт комиссию за переводы.' },
          { speaker: 'Daniel', text: 'Nice. What about interest on savings?', translation: 'Отлично. А проценты на накопления?' },
          { speaker: 'Priya', text: "That's the difference. The first one pays some interest, and the second one pays none at all.", translation: 'Вот в этом и разница. Первый платит хоть какие-то проценты, а второй — вообще никаких.' },
          { speaker: 'Daniel', text: "Then let's choose the first one. Honestly, either is fine for me.", translation: 'Тогда давай выберем первый. Честно говоря, мне подходит любой.' },
          { speaker: 'Priya', text: 'All my friends use the first bank, and none of them have complained.', translation: 'Все мои друзья пользуются первым банком, и никто из них не жаловался.' },
          { speaker: 'Daniel', text: 'Great. We can both open accounts there and split the bills easily.', translation: 'Отлично. Мы оба откроем там счета и будем легко делить расходы.' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'choice',
          prompt: 'I have two credit cards, but ___ of them works abroad.',
          options: ['none', 'neither', 'either'],
          answer: 1,
          explanation: 'Карт две, и ни одна не работает — neither. None говорят о трёх и больше.',
        },
        {
          id: 'e2', type: 'choice',
          prompt: '___ of the five shops was open on Sunday.',
          options: ['Neither', 'None', 'Both'],
          answer: 1,
          explanation: 'Магазинов пять, поэтому none. Neither и both — только о двух.',
        },
        {
          id: 'e3', type: 'choice',
          prompt: 'My sister and I ___ work at the same bank.',
          options: ['both', 'all', 'neither'],
          answer: 0,
          explanation: 'Людей двое, и работают там оба — both. All говорят о трёх и больше, а neither здесь не встаёт грамматически.',
        },
        {
          id: 'e4', type: 'gap',
          prompt: 'You can pay ___ in cash or by card.',
          answers: ['either'],
          hint: 'либо… либо…',
          explanation: 'Either… or — либо…, либо….',
        },
        {
          id: 'e5', type: 'gap',
          prompt: 'He has ___ a job nor any savings.',
          answers: ['neither'],
          hint: 'ни… ни…',
          explanation: 'Neither… nor — ни…, ни…. Глагол has стоит в утвердительной форме.',
        },
        {
          id: 'e6', type: 'gap',
          prompt: 'There are six people in my team, and ___ of them earn the same salary. Every single one!',
          answers: ['all'],
          hint: 'все',
          explanation: 'Людей больше двух, и речь обо всех — all of them.',
        },
        {
          id: 'e7', type: 'order',
          prompt: 'Собери: «Ни у одного из нас (двоих) нет банковского счёта».',
          answer: 'Neither of us has a bank account.',
          distractors: ["doesn't"],
        },
        {
          id: 'e8', type: 'order',
          prompt: 'Собери: «Оба моих родителя хорошо зарабатывают».',
          answer: 'Both of my parents earn a good salary.',
          distractors: ['all'],
        },
        {
          id: 'e9', type: 'match',
          prompt: 'Соедини слово и значение.',
          pairs: [
            ['both', 'оба'],
            ['neither', 'ни один из двух'],
            ['either', 'любой из двух'],
            ['none', 'ни один из многих'],
            ['all', 'все'],
          ],
        },
        {
          id: 'e10', type: 'listen',
          audio: 'I looked at three phones today, but none of them had a good camera.',
          prompt: 'Что не понравилось говорящему?',
          options: ['У всех трёх телефонов плохая камера', 'Плохая камера только у одного телефона', 'У двух телефонов из трёх плохая камера'],
          answer: 0,
        },
        {
          id: 'e11', type: 'dictation',
          audio: 'Both of my sisters are saving up for a car.',
        },
        {
          id: 'e12', type: 'speak',
          phrase: 'Neither bank charges a fee for transfers.',
          translation: 'Ни один из двух банков не берёт комиссию за переводы.',
        },
      ],
      summary: [
        'Из двух: both (оба), either (любой), neither (ни один). Из трёх и больше: all (все), none (ни один).',
        'С the, my, these и местоимениями нужен of: both of them, none of my friends.',
        'Пары: both… and, either… or, neither… nor.',
        'Neither и none уже отрицательные: Neither of them came — без второго not.',
      ],
    },
    {
      id: 'b1-u9-l3',
      title: 'Money and shopping',
      topic: 'Деньги и покупки',
      grammarRef: 'quantifiers',
      theory:
        'В этом уроке говорим о покупках, возвратах и долгах и заодно повторяем слова количества.\n\n' +
        '**No или none?** Оба значат «ни одного», но стоят по-разному:\n\n' +
        '- **no** + существительное: I have **no** cash. — У меня нет наличных.\n' +
        '- **none** — без существительного или с of: «Any change?» — «Sorry, **none**.» / **None of** the shirts fit.\n\n' +
        '**Borrow или lend?** По-русски в обоих случаях можно сказать «занять», поэтому слова часто путают.\n\n' +
        '- **borrow** — взять в долг (деньги идут к тебе): Can I **borrow** ten dollars **from** you?\n' +
        '- **lend** — дать в долг (деньги идут от тебя): Can you **lend** me ten dollars?\n' +
        '- **owe** — быть должным: I **owe** you ten dollars.\n\n' +
        '**Afford** — позволить себе по деньгам. После него обычно идёт существительное или to + глагол: I can\'t **afford** a new car. We can\'t **afford to** eat out every day. Частая ошибка — добавить «себе»: «I can\'t afford me a car». Этого не нужно, «себе» уже внутри глагола.\n\n' +
        '**Полезные фразы на кассе и при возврате:**\n\n' +
        '- Can I pay by card / in cash?\n' +
        '- Could I have a receipt, please?\n' +
        '- I\'d like a refund. / Can I exchange it for a smaller size?\n' +
        '- It\'s faulty. It doesn\'t work.\n\n' +
        'Обрати внимание: **change** — это и «сдача», и «мелочь», а **cash** — наличные вообще.',
      examples: [
        ['I have no cash on me. Can I pay by card?', 'У меня нет с собой наличных. Можно картой?'],
        ['Can I borrow your pen for a second?', 'Можно на секунду взять твою ручку?'],
        ['Could you lend me twenty dollars until Friday?', 'Не одолжишь мне двадцать долларов до пятницы?'],
        ['I still owe my brother some money.', 'Я всё ещё должен брату немного денег.'],
        ["We can't afford a trip abroad this year.", 'В этом году мы не можем позволить себе поездку за границу.'],
        ["This kettle is faulty. I'd like a refund, please.", 'Этот чайник бракованный. Верните, пожалуйста, деньги.'],
      ],
      vocab: [
        { word: 'receipt', ipa: '/rɪˈsiːt/', translation: 'чек', example: 'Keep the receipt in case you need to return it.' },
        { word: 'refund', ipa: '/ˈriːfʌnd/', translation: 'возврат денег', example: 'They gave me a full refund.' },
        { word: 'cash', ipa: '/kæʃ/', translation: 'наличные', example: 'Do you take cash?' },
        { word: 'change', ipa: '/tʃeɪndʒ/', translation: 'сдача; мелочь', example: "Here's your change." },
        { word: 'wallet', ipa: '/ˈwɑːlɪt/', translation: 'кошелёк, бумажник', example: 'I left my wallet at home.' },
        { word: 'afford', ipa: '/əˈfɔːrd/', translation: 'позволить себе (по деньгам)', example: "I can't afford a new phone right now." },
        { word: 'borrow', ipa: '/ˈbɑːroʊ/', translation: 'брать взаймы', example: 'Can I borrow your umbrella?' },
        { word: 'lend', ipa: '/lend/', translation: 'давать взаймы', example: 'My uncle lent me some money.' },
        { word: 'owe', ipa: '/oʊ/', translation: 'быть должным', example: 'How much do I owe you?' },
        { word: 'checkout', ipa: '/ˈtʃekaʊt/', translation: 'касса (в магазине)', example: 'There was a long line at the checkout.' },
        { word: 'on sale', ipa: '/ɑːn ˈseɪl/', translation: 'со скидкой, на распродаже', example: 'These boots are on sale this week.' },
        { word: 'exchange', ipa: '/ɪksˈtʃeɪndʒ/', translation: 'обменять', example: 'Can I exchange this shirt for a bigger one?' },
        { word: 'faulty', ipa: '/ˈfɑːlti/', translation: 'бракованный, неисправный', example: 'The charger was faulty, so I took it back.' },
      ],
      dialogue: {
        title: 'Returning a kettle',
        context: 'Олег возвращает в магазин чайник, который не работает.',
        lines: [
          { speaker: 'Assistant', text: 'Hi, how can I help you?', translation: 'Здравствуйте, чем могу помочь?' },
          { speaker: 'Oleg', text: "I bought this kettle here last week, but it's faulty. It doesn't turn on.", translation: 'Я купил здесь этот чайник на прошлой неделе, но он бракованный. Не включается.' },
          { speaker: 'Assistant', text: "I'm sorry about that. Do you have the receipt?", translation: 'Очень жаль. У вас есть чек?' },
          { speaker: 'Oleg', text: 'Yes, here it is. Can I get a refund?', translation: 'Да, вот он. Можно вернуть деньги?' },
          { speaker: 'Assistant', text: 'Of course. Or you can exchange it. We have two other models, and both are on sale.', translation: 'Конечно. Или можете обменять. У нас есть ещё две модели, и обе со скидкой.' },
          { speaker: 'Oleg', text: "Thanks, but neither of them is the color I want. I'd prefer my money back.", translation: 'Спасибо, но ни одна из них не того цвета, который мне нужен. Лучше верните деньги.' },
          { speaker: 'Assistant', text: 'No problem. You paid by card, so the money will go back to the same card.', translation: 'Без проблем. Вы платили картой, так что деньги вернутся на ту же карту.' },
          { speaker: 'Oleg', text: 'How long does it usually take?', translation: 'Сколько это обычно занимает?' },
          { speaker: 'Assistant', text: 'Three to five days.', translation: 'От трёх до пяти дней.' },
          { speaker: 'Oleg', text: 'Great, thank you.', translation: 'Отлично, спасибо.' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'reading',
          title: 'My no-shopping experiment',
          passage:
            "Last year I looked at my bank statement and felt terrible. I spent much more on clothes than on food, and none of those clothes made me really happy. So I decided to try a simple experiment: for three months, I would buy only the things I really needed.\n\n" +
            "First, I made a list of all my regular expenses. Then I deleted both shopping apps from my phone. Whenever I wanted something new, I wrote it down and waited a week. Surprisingly, I forgot about most of the things on my list. A few I still wanted after seven days, so I bought them, but only if I could pay in cash.\n\n" +
            "The experiment wasn't easy. My two best friends love shopping, and neither of them understood my plan at first. But the longer I continued, the easier it became. At the end of the three months, I had enough money for a short trip to the sea.\n\n" +
            "Now my rules are less strict, but I always ask myself one question at the checkout: do I really need this, or do I just want it? — Marta",
          questions: [
            {
              prompt: 'Why did Marta start the experiment?',
              options: ["She spent a lot on clothes that didn't make her happy.", 'She lost her job and had no money.', 'Her friends asked her to save money.'],
              answer: 0,
            },
            {
              prompt: 'What did she do when she wanted to buy something?',
              options: ['She bought it at once with cash.', 'She wrote it down and waited a week.', 'She asked her friends for advice.'],
              answer: 1,
            },
            {
              prompt: 'How did her friends react at first?',
              options: ['Both of them joined her.', 'Neither of them understood the plan.', 'One of them understood the plan.'],
              answer: 1,
            },
            {
              prompt: 'What was the result of the experiment?',
              options: ['She saved enough for a short trip.', 'She stopped shopping forever.', 'She found better shopping apps.'],
              answer: 0,
            },
          ],
        },
        {
          id: 'e2', type: 'choice',
          prompt: 'Could you ___ me twenty dollars until Friday?',
          options: ['borrow', 'lend', 'owe'],
          answer: 1,
          explanation: 'Деньги идут от собеседника к тебе — он даёт в долг: lend me. Borrow — брать самому: Can I borrow…?',
        },
        {
          id: 'e3', type: 'choice',
          prompt: 'I have ___ cash on me, sorry. Can I pay by card?',
          options: ['no', 'none', 'neither'],
          answer: 0,
          explanation: 'Перед существительным (cash) ставится no. None стоит без существительного или с of.',
        },
        {
          id: 'e4', type: 'choice',
          prompt: 'I tried on four shirts, but ___ of them fit well.',
          options: ['neither', 'none', 'both'],
          answer: 1,
          explanation: 'Рубашек четыре, ни одна не подошла — none of them.',
        },
        {
          id: 'e5', type: 'gap',
          prompt: 'Keep the ___ in case you want to return the shoes.',
          answers: ['receipt'],
          hint: 'чек',
          explanation: 'Receipt — чек. Буква p не читается: /rɪˈsiːt/.',
        },
        {
          id: 'e6', type: 'gap',
          prompt: "We can't ___ a new car this year, so we'll keep the old one.",
          answers: ['afford'],
          hint: 'позволить себе',
          explanation: "Can't afford something — не можем себе позволить по деньгам.",
        },
        {
          id: 'e7', type: 'order',
          prompt: 'Собери: «Можно обменять его на размер поменьше?»',
          answer: 'Can I exchange it for a smaller size?',
          distractors: ['change'],
        },
        {
          id: 'e8', type: 'order',
          prompt: 'Собери: «Я всё ещё должен брату пятьдесят долларов».',
          answer: 'I still owe my brother fifty dollars.',
          distractors: ['lend'],
        },
        {
          id: 'e9', type: 'match',
          prompt: 'Соедини слово и перевод.',
          pairs: [
            ['receipt', 'чек'],
            ['refund', 'возврат денег'],
            ['change', 'сдача'],
            ['wallet', 'кошелёк'],
            ['checkout', 'касса'],
          ],
        },
        {
          id: 'e10', type: 'listen',
          audio: 'Yes, you can return these jeans if you have the receipt. But items on sale can only be exchanged.',
          prompt: 'Что нельзя сделать с товаром со скидкой?',
          options: ['Вернуть его и получить деньги', 'Обменять его на другой', 'Купить его картой'],
          answer: 0,
        },
        {
          id: 'e11', type: 'dictation',
          audio: 'I paid in cash and forgot my change.',
        },
        {
          id: 'e12', type: 'speak',
          phrase: "It's faulty. Could I get a refund, please?",
          translation: 'Он бракованный. Можно вернуть деньги?',
        },
      ],
      summary: [
        'No + существительное (no cash), none — отдельно или с of (none of them).',
        'Borrow — брать в долг, lend — давать в долг, owe — быть должным.',
        "Can't afford + существительное или to + глагол: can't afford a car, can't afford to travel.",
        'При возврате: receipt (чек), refund (деньги назад), exchange (обмен), faulty (бракованный).',
      ],
    },
  ],
};

export default unit;
