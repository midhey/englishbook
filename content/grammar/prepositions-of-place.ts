import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'prepositions-of-place',
  title: 'Предлоги места: in, on, at, under, next to, between',
  description: 'Предлоги места в английском: in, on, at, under, behind, in front of, next to, between, opposite. Где что находится в комнате и городе, ошибки и тест.',
  level: 'A1',
  intro:
    'Предлоги места отвечают на вопрос **Where?** — «где?». Они нужны, чтобы описать комнату, найти потерянные ключи или объяснить, где кафе. Чаще всего их используют вместе с to be и с **there is / there are**: The keys are **on** the table. There\'s a cat **under** the bed.',
  sections: [
    {
      heading: 'In, on, at: три главных предлога',
      text: '- **in** — внутри чего-то, в пространстве со стенами или границами: in the box, in the kitchen, in the car, in Moscow\n- **on** — на поверхности: on the table, on the wall, on the floor, on the second floor\n- **at** — в точке, у места, где что-то происходит: at the door, at the bus stop, at the window\n\nУстойчивые выражения: **at home, at work, at school, at the doctor\'s** — но **in bed, in the hospital, on the bus, on the train**.',
      formula: ['in = внутри: in the bag', 'on = на поверхности: on the shelf', 'at = у точки / на месте: at the station'],
      examples: [
        ['Your phone is in my bag.', 'Твой телефон у меня в сумке.'],
        ['There\'s a clock on the wall.', 'На стене висят часы.'],
        ['I\'m waiting at the bus stop.', 'Я жду на остановке.'],
        ['Dad is still at work.', 'Папа ещё на работе.'],
        ['We live on the fifth floor.', 'Мы живём на пятом этаже.'],
      ],
    },
    {
      heading: 'Под, над, за, перед',
      text: '- **under** — под: under the bed\n- **above / over** — над: a lamp above the table\n- **behind** — за, позади: behind the door\n- **in front of** — перед, впереди: in front of the house\n\nОбрати внимание: in front of — это «перед», а не «напротив».',
      examples: [
        ['The cat is sleeping under the sofa.', 'Кот спит под диваном.'],
        ['There\'s a mirror above the sink.', 'Над раковиной висит зеркало.'],
        ['The bike is behind the garage.', 'Велосипед за гаражом.'],
        ['A taxi is waiting in front of the hotel.', 'Перед гостиницей ждёт такси.'],
      ],
    },
    {
      heading: 'Рядом, между, напротив',
      text: '- **next to / beside** — рядом с, около: next to the window\n- **near** — недалеко от: near the park\n- **between** — между (двумя): between the bank and the café\n- **opposite** (в американском часто **across from**) — напротив, через дорогу: opposite the school\n\nПосле next нужно **to**: next **to** the door. А после near и opposite предлог не нужен.',
      formula: ['next to + место', 'between A and B', 'opposite / across from + место'],
      examples: [
        ['Sit next to me!', 'Садись рядом со мной!'],
        ['Our school is near the river.', 'Наша школа недалеко от реки.'],
        ['The pharmacy is between the bakery and the bank.', 'Аптека между пекарней и банком.'],
        ['There\'s a park across from our building.', 'Напротив нашего дома есть парк.'],
      ],
    },
    {
      heading: 'Вопрос Where? и порядок слов',
      text: 'Спрашиваем: **Where is** the…? / **Where are** the…? Отвечаем: It\'s / They\'re + предлог + место.\n\nВ английском место обычно стоит **в конце** предложения: The book is on the shelf. Русское «На полке лежит книга» обычно переводят через there is / there are, и место снова уходит в конец: **There\'s a book on the shelf.**',
      examples: [
        ['Where are my glasses? — They\'re on your head!', 'Где мои очки? — У тебя на голове!'],
        ['Where is the bathroom? — It\'s next to the kitchen.', 'Где ванная? — Рядом с кухней.'],
        ['There are two chairs in front of the TV.', 'Перед телевизором два стула.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'The picture is in the wall.',
      right: 'The picture is on the wall.',
      note: 'Картина висит на поверхности стены — on. In the wall — это «внутри стены».',
    },
    {
      wrong: 'I am in home.',
      right: 'I am at home.',
      note: 'Устойчивое выражение: at home, at work, at school.',
    },
    {
      wrong: 'The bank is next the post office.',
      right: 'The bank is next to the post office.',
      note: 'Next без to не работает: next to — «рядом с».',
    },
    {
      wrong: 'The café is in front of the bank. (имея в виду «напротив, через дорогу»)',
      right: 'The café is opposite the bank. / The café is across from the bank.',
      note: 'In front of — «перед», прямо впереди. «Напротив, через дорогу» — opposite или across from.',
    },
  ],
  quiz: [
    {
      prompt: 'The milk is ___ the fridge, so it\'s nice and cold.',
      options: ['on', 'in', 'at'],
      answer: 1,
      explanation: 'Молоко внутри холодильника — in.',
    },
    {
      prompt: 'There\'s a nice rug ___ the floor.',
      options: ['on', 'in', 'under'],
      answer: 0,
      explanation: 'Ковёр лежит на поверхности пола — on.',
    },
    {
      prompt: 'Sorry, I can\'t talk. I\'m ___ work.',
      options: ['in', 'on', 'at'],
      answer: 2,
      explanation: 'Устойчивое выражение: at work.',
    },
    {
      prompt: 'The letter B is ___ A and C.',
      options: ['next', 'between', 'opposite'],
      answer: 1,
      explanation: 'Между двумя буквами — between A and C.',
    },
    {
      prompt: 'My desk is next ___ the window.',
      options: ['to', 'of', 'with'],
      answer: 0,
      explanation: 'Правильно только next to.',
    },
    {
      prompt: 'The dog is hiding ___ the bed. I can only see its tail.',
      options: ['on', 'above', 'under'],
      answer: 2,
      explanation: 'Собака спряталась, виден только хвост — значит она под кроватью: under.',
    },
    {
      prompt: 'Where are the kids? — They\'re ___ the garden.',
      options: ['in', 'at', 'on'],
      answer: 0,
      explanation: 'Сад — пространство с границами, мы внутри него: in the garden.',
    },
  ],
  related: ['there-is-there-are', 'prepositions-of-time', 'prepositions-of-movement'],
};

export default article;
