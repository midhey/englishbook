import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "adverbs-of-manner",
  title: "Наречия образа действия: quick или quickly, good или well",
  description: "Наречия образа действия в английском: как образовать quickly, happily, well, fast, hard. Прилагательное или наречие, место в предложении, ошибки и тест.",
  level: "A2",
  intro: "Наречия образа действия отвечают на вопрос «как?»: как человек говорит, водит, работает. Прилагательное описывает существительное (a quick lunch), а наречие — глагол (she eats quickly). Большинство наречий образуются с помощью -ly, но есть важные исключения вроде well, fast и hard.",
  sections: [
    {
      heading: "Прилагательное или наречие?",
      text: "**Прилагательное** описывает человека или предмет и стоит перед существительным или после be: a careful driver, he is careful.\n\n**Наречие** описывает действие, то есть глагол: he drives carefully.\n\nПо-русски разница похожа: «осторожный водитель» — «водит осторожно».",
      formula: ["adjective + noun: a slow train", "verb + adverb: the train moves slowly"],
      examples: [
        ["She is a quiet person. She speaks quietly.", "Она тихий человек. Она говорит тихо."],
        ["He's a careful driver. He drives carefully.", "Он аккуратный водитель. Он водит аккуратно."],
        ["The test was easy. I passed it easily.", "Тест был лёгким. Я легко его сдал."],
      ],
    },
    {
      heading: "Как образовать наречие: -ly",
      text: "Чаще всего к прилагательному добавляется **-ly**: slow → slowly, sad → sadly, polite → politely.\n\nОсобые случаи написания:\n\n- согласная + y → **-ily**: happy → happily, easy → easily, angry → angrily;\n- -le → **-ly**: gentle → gently, terrible → terribly, comfortable → comfortably;\n- -ic → **-ically**: automatic → automatically, dramatic → dramatically;\n- full → **fully**.",
      formula: ["adjective + -ly", "-y → -ily, -le → -ly, -ic → -ically"],
      examples: [
        ["The baby is sleeping peacefully.", "Малыш мирно спит."],
        ["The kids played happily in the garden.", "Дети весело играли в саду."],
        ["Please close the door gently.", "Пожалуйста, закрой дверь аккуратно."],
      ],
    },
    {
      heading: "Исключения: well, fast, hard, late",
      text: "- **good → well**: She is a good singer. She sings **well**.\n- **fast, hard, early, late, straight** — наречие совпадает с прилагательным: a fast car — he drives fast; hard work — she works hard.\n\nОсторожно с ловушками: **hardly** значит «едва, почти не», а **lately** — «в последнее время». Это не наречия от hard и late в привычном смысле.\n\nА некоторые слова на -ly — прилагательные: friendly, lovely, lonely, ugly. Наречия от них нет, говорят in a friendly way.",
      examples: [
        ["You did really well in the interview.", "Ты отлично выступил на собеседовании."],
        ["He works hard every day.", "Он усердно работает каждый день."],
        ["I can hardly hear you.", "Я тебя почти не слышу."],
        ["She smiled at me in a friendly way.", "Она дружелюбно мне улыбнулась."],
      ],
    },
    {
      heading: "Где стоит наречие",
      text: "Наречие образа действия обычно стоит **после глагола** или **после дополнения**, если оно есть. Между глаголом и дополнением его не ставят.\n\n- She speaks English **fluently**. (не She speaks fluently English)\n- He opened the box **carefully**.\n\nПосле глаголов-связок, которые описывают состояние, — **прилагательное**, а не наречие: look, feel, sound, smell, taste, seem. You look **tired**. The soup smells **good**. I feel **bad**.",
      formula: ["verb + object + adverb", "look / feel / sound + adjective"],
      examples: [
        ["He plays the guitar beautifully.", "Он красиво играет на гитаре."],
        ["Read the instructions carefully.", "Внимательно прочитай инструкцию."],
        ["Your idea sounds great.", "Твоя идея звучит отлично."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "She speaks English very good.",
      right: "She speaks English very well.",
      note: "Good — прилагательное. Описывая действие, используем наречие well.",
    },
    {
      wrong: "He drives very careful.",
      right: "He drives very carefully.",
      note: "Drive — глагол, поэтому нужно наречие с -ly.",
    },
    {
      wrong: "I speak fluently French.",
      right: "I speak French fluently.",
      note: "Наречие не ставят между глаголом и дополнением: сначала дополнение, потом наречие.",
    },
    {
      wrong: "I work very hardly.",
      right: "I work very hard.",
      note: "Hard — уже наречие. Hardly значит «почти не».",
    },
    {
      wrong: "This cake tastes deliciously.",
      right: "This cake tastes delicious.",
      note: "После taste, smell, look, feel, sound в значении «каков на вкус / на вид» — прилагательное.",
    },
  ],
  quiz: [
    {
      prompt: "Please speak ___. The baby is asleep.",
      options: ["quiet", "quietly", "quietness", "more quiet"],
      answer: 1,
      explanation: "Описываем действие (speak), поэтому нужно наречие quietly.",
    },
    {
      prompt: "My brother is a ___ cook.",
      options: ["good", "well", "goodly", "nicely"],
      answer: 0,
      explanation: "Описываем существительное cook, поэтому нужно прилагательное good.",
    },
    {
      prompt: "My brother cooks really ___.",
      options: ["good", "well", "goodly", "goodness"],
      answer: 1,
      explanation: "Описываем действие cooks: наречие от good — well.",
    },
    {
      prompt: "The children waited ___ for the show to begin.",
      options: ["happy", "happyly", "happily", "happiness"],
      answer: 2,
      explanation: "Наречие от happy: y меняется на i, получается happily.",
    },
    {
      prompt: "She trained ___ and won the race.",
      options: ["hard", "hardly", "hardy", "hardily"],
      answer: 0,
      explanation: "Hard — и прилагательное, и наречие. Hardly значит «почти не», а hardy и hardily здесь не подходят.",
    },
    {
      prompt: "You look ___. Did you sleep at all?",
      options: ["tiredly", "tired", "tire", "tiring"],
      answer: 1,
      explanation: "После look в значении «выглядеть» — прилагательное. Tiring значило бы «утомительный».",
    },
    {
      prompt: "Which sentence is correct?",
      options: ["He answered quickly the question.", "He quickly the question answered.", "He answered the question quickly.", "He answered quick the question."],
      answer: 2,
      explanation: "Наречие стоит после дополнения: answered the question quickly.",
    },
  ],
  related: ["adjectives", "comparatives", "ed-ing-adjectives", "adverbs-of-frequency"],
};

export default article;
