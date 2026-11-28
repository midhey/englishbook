import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'like-love-hate',
  title: 'Like, love, hate + -ing: как сказать, что тебе нравится',
  description: "Like, love, hate, enjoy, don't mind + -ing: как говорить о вкусах и хобби, правописание -ing, вопросы Do you like…?, разница с would like. Примеры и тест.",
  level: 'A1',
  intro:
    "Чтобы рассказать о хобби и вкусах, нужны глаголы **like, love, enjoy, don't mind, hate**. После них можно поставить существительное (I love **pizza**) или действие с окончанием **-ing** (I love **cooking**). Так ты сможешь сказать, что любишь танцевать, не против готовить и терпеть не можешь рано вставать.",
  sections: [
    {
      heading: 'Шкала чувств',
      text: "От «обожаю» до «терпеть не могу»:\n\n- **love** — очень люблю, обожаю\n- **like / enjoy** — нравится, люблю\n- **don't mind** — не против, нормально отношусь\n- **don't like** — не нравится\n- **hate** — ненавижу, терпеть не могу\n\nЭто обычные глаголы Present Simple: he **likes**, she **loves**, he **doesn't like**.",
      formula: ["love > like / enjoy > don't mind > don't like > hate"],
      examples: [
        ['I love chocolate ice cream.', 'Обожаю шоколадное мороженое.'],
        ['My brother likes old movies.', 'Мой брат любит старые фильмы.'],
        ["I don't mind rainy weather.", 'Я ничего не имею против дождливой погоды.'],
        ['Liz hates spiders.', 'Лиз терпеть не может пауков.'],
      ],
    },
    {
      heading: 'Глагол + -ing',
      text: "Если после like / love / hate идёт действие, к нему обычно добавляют **-ing**: I like **swimming**. По-русски — «люблю плавать», с инфинитивом, а в английском чаще -ing.\n\nПосле like, love и hate можно сказать и **to + глагол** (I like to swim) — это тоже правильно, особенно в американском английском. А вот после **enjoy** и **don't mind** — только -ing: I enjoy **reading**.",
      formula: ['like / love / hate + V-ing (или to + V)', "enjoy / don't mind + только V-ing"],
      examples: [
        ['We love going to the beach.', 'Мы обожаем ходить на пляж.'],
        ['Sam enjoys playing the drums.', 'Сэм с удовольствием играет на барабанах.'],
        ["I don't mind washing the dishes.", 'Я не против помыть посуду.'],
        ['My mom hates driving at night.', 'Мама терпеть не может водить ночью.'],
      ],
    },
    {
      heading: 'Как написать -ing',
      text: "- Обычно просто добавляем **-ing**: read → reading, play → playing\n- Немая **-e** в конце исчезает: dance → dancing, ride → riding\n- Короткий глагол на согласная–гласная–согласная — последняя буква **удваивается**: swim → swimming, run → running, shop → shopping\n- **-ie** меняется на **-y**: lie → lying",
      formula: ['cook → cooking', 'write → writing', 'sit → sitting', 'die → dying'],
      examples: [
        ['Kids love running around in the park.', 'Дети обожают бегать по парку.'],
        ['I like writing letters by hand.', 'Мне нравится писать письма от руки.'],
        ['She enjoys shopping with her friends.', 'Ей нравится ходить по магазинам с подругами.'],
      ],
    },
    {
      heading: 'Вопросы и отрицания',
      text: "Вопрос и отрицание строятся как в Present Simple — с **do / does**: **Do** you like dancing? **Does** he enjoy his job? I **don't** like waiting.\n\nКороткие ответы: Yes, I do. / No, I don't. Можно добавить, насколько: Yes, I love it!\n\nНе путай **like** и **would like**: Do you **like** coffee? — Тебе вообще нравится кофе? **Would you like** a coffee? — Хочешь кофе (сейчас)?",
      examples: [
        ['Do you like cooking? — Yes, I do. I love it!', 'Ты любишь готовить? — Да, обожаю!'],
        ['What does your sister like doing on the weekend?', 'Чем твоя сестра любит заниматься на выходных?'],
        ["Max doesn't like getting up early.", 'Макс не любит рано вставать.'],
        ['Would you like some tea? — Yes, please.', 'Хочешь чаю? — Да, пожалуйста.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'I like swim.',
      right: 'I like swimming. / I like to swim.',
      note: 'Глагол после like не ставится в голой форме: нужно -ing или to.',
    },
    {
      wrong: 'I enjoy to read.',
      right: 'I enjoy reading.',
      note: 'После enjoy возможно только -ing.',
    },
    {
      wrong: 'She like dancing.',
      right: 'She likes dancing.',
      note: 'Like — обычный глагол Present Simple: с he, she, it нужно -s.',
    },
    {
      wrong: 'I am liking pizza.',
      right: 'I like pizza.',
      note: 'Like, love, hate описывают постоянное отношение, поэтому обычно стоят в Present Simple, а не в Continuous.',
    },
    {
      wrong: 'He loves runing.',
      right: 'He loves running.',
      note: 'В коротких глаголах вида run, swim, sit последняя согласная удваивается: running.',
    },
  ],
  quiz: [
    {
      prompt: 'My dad enjoys ___ in the garden.',
      options: ['work', 'to work', 'working'],
      answer: 2,
      explanation: 'После enjoy — только -ing: enjoys working.',
    },
    {
      prompt: 'I love ___ in the sea.',
      options: ['swim', 'swimming', 'swiming'],
      answer: 1,
      explanation: 'Нужна форма -ing, и в swim последняя m удваивается: swimming.',
    },
    {
      prompt: '___ your brother like playing video games?',
      options: ['Do', 'Is', 'Does'],
      answer: 2,
      explanation: 'Your brother = he, вопрос в Present Simple строится с Does.',
    },
    {
      prompt: "Anna ___ cleaning. She thinks it's relaxing.",
      options: ["doesn't mind", "don't mind", 'hates'],
      answer: 0,
      explanation: "Уборка её расслабляет, значит она не против. С Anna (she) — doesn't mind.",
    },
    {
      prompt: 'Выбери правильное написание.',
      options: ['danceing', 'dancing', 'dansing'],
      answer: 1,
      explanation: 'Немая -e исчезает перед -ing: dance → dancing.',
    },
    {
      prompt: '___ some cake? — Yes, please!',
      options: ['Do you like', 'Would you like', 'Are you like'],
      answer: 1,
      explanation: 'Это предложение угостить прямо сейчас — Would you like…? Ответ Yes, please тоже на это указывает.',
    },
    {
      prompt: 'Tim ___ waiting in lines. It makes him angry.',
      options: ['loves', 'hates', 'enjoys'],
      answer: 1,
      explanation: 'Очереди его злят, значит он их терпеть не может — hates.',
    },
  ],
  related: ['present-simple', 'gerund-infinitive', 'would-like', 'adverbs-of-frequency'],
};

export default article;
