import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'imperatives',
  title: "Повелительное наклонение (Imperative): Turn left, Don't stop, Let's go",
  description: "Повелительное наклонение в английском: как давать указания и объяснять дорогу, отрицание с don't, вежливое please, let's, ошибки и тест.",
  level: 'A1',
  intro:
    "**Imperative** — повелительное наклонение. С ним мы просим, советуем, предупреждаем, даём инструкции и объясняем дорогу: «Поверни налево», «Не забудь ключи», «Давай пойдём в парк». В английском это одна из самых простых форм: берёшь глагол — и всё готово.",
  sections: [
    {
      heading: 'Форма: просто глагол',
      text: "Повелительное наклонение — это глагол в начальной форме **без to** и обычно без подлежащего. В русском есть «иди» и «идите», а в английском форма одна — и для одного человека, и для нескольких, и для друга, и для незнакомца.\n\nОтрицание строим с **don't** (do not) + глагол. Даже с to be: **Be** quiet! **Don't be** late!",
      formula: ['V (+ ...)!', "Don't + V (+ ...)!", 'Be + прилагательное! / Don\'t be + прилагательное!'],
      examples: [
        ['Close the window, please.', 'Закрой окно, пожалуйста.'],
        ['Wait here for a minute.', 'Подождите здесь минутку.'],
        ["Don't touch the paint — it's still wet.", 'Не трогай краску — она ещё не высохла.'],
        ["Be careful on the stairs.", 'Осторожно на лестнице.'],
        ["Don't be shy, come in!", 'Не стесняйся, заходи!'],
      ],
    },
    {
      heading: 'Как объяснить дорогу',
      text: "Объяснять дорогу в городе — самая частая ситуация для повелительного наклонения. Полезные фразы:\n\n- **go straight (on)** — иди прямо\n- **turn left / turn right** — поверни налево / направо\n- **take the first / second street on the left** — сверни на первую / вторую улицу налево\n- **go past** the bank — пройди мимо банка\n- **cross** the road — перейди дорогу\n- **go along** the river — иди вдоль реки\n\nОбрати внимание: **turn left**, а не «turn to left» и не «turn on left».",
      formula: ['Go straight on. → Turn left at the ... → It\'s on your right.'],
      examples: [
        ['Go straight on and turn right at the traffic lights.', 'Иди прямо и на светофоре поверни направо.'],
        ['Take the second street on the left.', 'Сверни на вторую улицу налево.'],
        ['Go past the post office, and the pharmacy is on your right.', 'Пройди мимо почты — аптека будет справа.'],
        ['Cross the bridge and walk for five minutes.', 'Перейди мост и пройди минут пять.'],
      ],
    },
    {
      heading: 'Вежливость: please и «смягчители»',
      text: "Сам по себе императив звучит прямо. Это нормально для инструкций, указаний дороги и общения с близкими. Когда просишь о чём-то незнакомого человека, добавь **please** — в начале или в конце фразы.\n\nДля по-настоящему вежливой просьбы англичане чаще используют вопрос: **Can you / Could you** open the door? Об этом — в статье про can и could.\n\n**Always** и **never** можно ставить перед императивом: **Never** leave your bag on the bus.",
      examples: [
        ['Please sit down.', 'Садитесь, пожалуйста.'],
        ['Call me when you get home, please.', 'Позвони мне, когда доберёшься домой, пожалуйста.'],
        ['Always lock the back door at night.', 'Всегда запирай заднюю дверь на ночь.'],
        ['Never cross the street on a red light.', 'Никогда не переходи улицу на красный свет.'],
      ],
    },
    {
      heading: "Let's: предлагаем сделать вместе",
      text: "Когда предлагаешь что-то сделать **вместе** («давай(те)…»), используй **Let's** (= let us) + глагол без to. Отрицание: **Let's not** + глагол.\n\nОтвечать на такое предложение можно так: **Good idea!** / **OK, let's.** / **Sorry, I can't.**",
      formula: ["Let's + V", "Let's not + V"],
      examples: [
        ["Let's take a taxi — it's raining.", 'Давай возьмём такси — идёт дождь.'],
        ["Let's meet at the cinema at seven.", 'Давай встретимся у кинотеатра в семь.'],
        ["Let's not argue about it.", 'Давай не будем из-за этого спорить.'],
      ],
    },
    {
      heading: 'Где ещё встречается императив',
      text: "- **инструкции и рецепты**: Cut the onion. Add some salt.\n- **предупреждения и знаки**: Watch out! Keep off the grass. Do not enter.\n- **советы**: Try the soup — it's great.\n- **пожелания**: Have a nice day! Enjoy your meal!\n\nНа табличках часто пишут полную форму **Do not** вместо don't — так звучит официальнее.",
      examples: [
        ['Mix the eggs with the milk.', 'Смешайте яйца с молоком.'],
        ['Watch out! A car is coming.', 'Осторожно! Едет машина.'],
        ['Have a great weekend!', 'Хороших выходных!'],
        ['Do not park in front of the gate.', 'Не парковаться перед воротами.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'Not open the door!',
      right: "Don't open the door!",
      note: "Отрицание в повелительном наклонении всегда с don't (do not), а не просто not.",
    },
    {
      wrong: "Don't nervous!",
      right: "Don't be nervous!",
      note: 'Nervous, late, shy — это прилагательные, им нужен глагол be: Be quiet! Don\'t be late!',
    },
    {
      wrong: 'Turn to left at the bank.',
      right: 'Turn left at the bank.',
      note: 'После turn слова left и right идут без предлога: turn left, turn right.',
    },
    {
      wrong: "Let's to go home.",
      right: "Let's go home.",
      note: "После let's глагол без to.",
    },
    {
      wrong: 'To take the bus number five.',
      right: 'Take the bus number five.',
      note: 'В повелительном наклонении частица to не нужна: глагол стоит в самом начале.',
    },
  ],
  quiz: [
    {
      prompt: '___ the door, please. It\'s cold in here.',
      options: ['Closes', 'Close', 'To close'],
      answer: 1,
      explanation: 'Повелительное наклонение — глагол в начальной форме без to и без -s: Close.',
    },
    {
      prompt: '___ your phone in class, please.',
      options: ["Don't use", 'Not use', "Doesn't use"],
      answer: 0,
      explanation: "Отрицание в императиве — don't + глагол. Doesn't здесь не бывает: подлежащего нет.",
    },
    {
      prompt: "Don't ___ late for the train!",
      options: ['are', 'be', 'to be'],
      answer: 1,
      explanation: "Late — прилагательное, поэтому нужен глагол be в начальной форме: Don't be late.",
    },
    {
      prompt: 'Go straight on and turn ___ at the church.',
      options: ['to right', 'on right', 'right'],
      answer: 2,
      explanation: 'Turn right / turn left — без предлога.',
    },
    {
      prompt: "It's a lovely day. ___ have lunch in the park!",
      options: ["Let's", 'Lets us', "Let's to"],
      answer: 0,
      explanation: "Предложение сделать вместе — Let's + глагол без to.",
    },
    {
      prompt: 'Как сказать «Давай не будем ждать»?',
      options: ["Let's don't wait.", "Let's not wait.", "Not let's wait."],
      answer: 1,
      explanation: "Отрицательная форма let's — Let's not + глагол.",
    },
    {
      prompt: 'Как по-английски «Садитесь, пожалуйста» (обращаясь к нескольким людям)?',
      options: ['Sit down, please.', 'Sits down, please.', 'Sitting down, please.'],
      answer: 0,
      explanation: 'В английском одна форма и для «садись», и для «садитесь» — глагол в начальной форме: Sit down.',
    },
  ],
  related: ['can-could', 'prepositions-of-place', 'prepositions-of-movement', 'modal-verbs'],
};

export default article;
