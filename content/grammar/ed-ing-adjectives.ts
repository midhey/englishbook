import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "ed-ing-adjectives",
  title: "Прилагательные на -ed и -ing: bored или boring, interested или interesting",
  description: "Bored или boring, tired или tiring: разница прилагательных на -ed и -ing. Список пар, примеры, типичные ошибки русскоговорящих и тест.",
  level: "A2",
  intro: "Многие прилагательные чувств бывают в паре: bored и boring, excited и exciting. Окончание -ed описывает, что человек чувствует, а -ing — что или кто вызывает это чувство. Перепутать их легко, и тогда вместо «мне скучно» получится «я скучный».",
  sections: [
    {
      heading: "-ed: что я чувствую",
      text: "Прилагательное на **-ed** описывает **чувство или состояние** человека (иногда животного): как он себя ощущает из-за чего-то.\n\nI'm bored — мне скучно. She's interested in art — ей интересно искусство.\n\nПосле -ed прилагательных часто идёт предлог: interested **in**, excited **about**, bored **with**, surprised **by / at**, tired **of**, worried **about**.",
      formula: ["person + be + -ed: I'm bored."],
      examples: [
        ["I was so tired after the flight.", "Я так устал после перелёта."],
        ["Are you interested in history?", "Тебе интересна история?"],
        ["The kids are excited about the trip.", "Дети в восторге от предстоящей поездки."],
        ["We were surprised by the ending.", "Концовка нас удивила."],
      ],
    },
    {
      heading: "-ing: что вызывает чувство",
      text: "Прилагательное на **-ing** описывает **предмет, ситуацию или человека, который вызывает** это чувство у других.\n\nThe movie is boring — фильм скучный (от него становится скучно). The news is shocking — новость шокирующая.\n\nО человеке тоже можно сказать -ing, но смысл будет другим: He is boring — он скучный, с ним скучно. He is bored — ему скучно.",
      formula: ["thing / situation + be + -ing: The film is boring."],
      examples: [
        ["It was a long and tiring day.", "Это был долгий и утомительный день."],
        ["The museum was really interesting.", "Музей был очень интересным."],
        ["What an amazing view!", "Какой потрясающий вид!"],
        ["My new neighbor is a fascinating person.", "Мой новый сосед — очень интересный человек."],
      ],
    },
    {
      heading: "Частые пары",
      text: "- bored — boring (скучающий — скучный)\n- interested — interesting (заинтересованный — интересный)\n- excited — exciting (взволнованный в радостном предвкушении — захватывающий)\n- tired — tiring (уставший — утомительный)\n- surprised — surprising (удивлённый — удивительный)\n- confused — confusing (сбитый с толку — запутанный)\n- disappointed — disappointing (разочарованный — разочаровывающий)\n- embarrassed — embarrassing (смущённый — неловкий, стыдный)\n- frightened — frightening (испуганный — пугающий)\n- relaxed — relaxing (расслабленный — расслабляющий)\n- annoyed — annoying (раздражённый — раздражающий)",
      examples: [
        ["The instructions were confusing, so I was confused.", "Инструкция была запутанной, поэтому я растерялся."],
        ["It was an embarrassing moment.", "Это был неловкий момент."],
        ["I felt so relaxed after the massage.", "После массажа я был таким расслабленным."],
      ],
    },
    {
      heading: "Как говорить о фильмах и книгах",
      text: "Когда делишься мнением, удобно ставить рядом обе формы: что ты почувствовал и каким было произведение.\n\n- The plot was **gripping**, I wasn't **bored** for a second.\n- I was **disappointed** with the ending. It was a bit **disappointing**.\n\nУсилить можно словами really, so, quite, a bit: really exciting, a bit boring, so annoying.",
      examples: [
        ["The book was so exciting that I read it in one night.", "Книга была такой захватывающей, что я прочитал её за одну ночь."],
        ["I was a bit disappointed with the actors.", "Актёры меня немного разочаровали."],
        ["The special effects were amazing.", "Спецэффекты были потрясающие."],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "I'm boring at this party.",
      right: "I'm bored at this party.",
      note: "Ты описываешь своё чувство — нужна форма -ed. I'm boring значит «я скучный человек».",
    },
    {
      wrong: "The lesson was very interested.",
      right: "The lesson was very interesting.",
      note: "Урок не чувствует интерес, а вызывает его: -ing.",
    },
    {
      wrong: "I'm interesting in photography.",
      right: "I'm interested in photography.",
      note: "Интерес испытываешь ты: interested in.",
    },
    {
      wrong: "I was very exciting before the concert.",
      right: "I was very excited before the concert.",
      note: "Своё волнение и радостное ожидание — excited. Exciting — то, что вызывает такое чувство.",
    },
  ],
  quiz: [
    {
      prompt: "This TV show is so ___. Let's watch something else.",
      options: ["bored", "boring", "bore", "boredom"],
      answer: 1,
      explanation: "Шоу вызывает скуку, поэтому -ing: boring.",
    },
    {
      prompt: "I'm ___ because I have nothing to do.",
      options: ["bored", "boring", "bore", "boredly"],
      answer: 0,
      explanation: "Человек описывает своё чувство: bored.",
    },
    {
      prompt: "We were ___ to see snow in May.",
      options: ["surprising", "surprised", "surprise", "surprisingly"],
      answer: 1,
      explanation: "Это наше чувство: surprised.",
    },
    {
      prompt: "The road signs here are really ___. I got lost twice.",
      options: ["confused", "confusing", "confuse", "confusion"],
      answer: 1,
      explanation: "Знаки сбивают с толку, то есть вызывают это чувство: confusing.",
    },
    {
      prompt: "Ten hours on a bus is very ___.",
      options: ["tired", "tiring", "tire", "tiredly"],
      answer: 1,
      explanation: "Поездка утомляет, а не устаёт сама: tiring.",
    },
    {
      prompt: "My sister is ___ in old cars. She reads about them all the time.",
      options: ["interesting", "interested", "interest", "interestingly"],
      answer: 1,
      explanation: "Сестра испытывает интерес: interested in.",
    },
    {
      prompt: "I dropped my tray in the school canteen. It was so ___!",
      options: ["embarrassed", "embarrassing", "embarrass", "embarrassment"],
      answer: 1,
      explanation: "Ситуация вызывает неловкость: embarrassing. Сам человек был бы embarrassed.",
    },
  ],
  related: ["adjectives", "adverbs-of-manner", "comparatives", "so-such-too-enough"],
};

export default article;
