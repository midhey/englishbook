import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'adjectives',
  title: 'Прилагательные в английском: место в предложении, порядок и описание человека',
  description: 'Прилагательные в английском: где ставить, почему не меняются по роду и числу, порядок прилагательных, как описать внешность и характер, ошибки и тест.',
  level: 'A1',
  intro:
    "**Прилагательные** описывают людей, вещи и места: tall, kind, old, beautiful. Хорошая новость: в английском они **не меняются** — ни по роду, ни по числу, ни по падежам. Одно слово **tall** — это и «высокий», и «высокая», и «высокие». Нужно лишь запомнить, куда его поставить.",
  sections: [
    {
      heading: 'Место прилагательного',
      text: "Прилагательное стоит в одном из двух мест:\n\n- **перед существительным**: a **tall** man, **green** eyes, an **old** house\n- **после глагола to be** (а также look, seem, feel): He **is tall**. You **look tired**.\n\nЕсли перед существительным в единственном числе есть прилагательное, артикль всё равно нужен, и он ставится перед прилагательным: She is **a** smart girl. Выбор a / an зависит от первого звука прилагательного: **an** old friend, но **a** new friend.",
      formula: ['a / an + прилагательное + существительное', 'подлежащее + be + прилагательное'],
      examples: [
        ['My uncle has a small red car.', 'У моего дяди маленькая красная машина.'],
        ['The kids are very excited today.', 'Дети сегодня очень взволнованы.'],
        ['She is an honest person.', 'Она честный человек.'],
        ['You look great in that dress!', 'Ты отлично выглядишь в этом платье!'],
      ],
    },
    {
      heading: 'Прилагательные не меняются',
      text: "В русском «новый дом», «новая машина», «новые книги». В английском всегда **new**: a new house, a new car, new books.\n\nНикакого -s во множественном числе у прилагательного не бывает: **blue eyes**, не «blues eyes».",
      examples: [
        ['Look at those beautiful flowers.', 'Посмотри на эти красивые цветы.'],
        ['She has big brown eyes.', 'У неё большие карие глаза.'],
        ['These cookies are delicious.', 'Это печенье очень вкусное.'],
      ],
    },
    {
      heading: 'Описываем человека: внешность и характер',
      text: "**Внешность**: tall, short, slim, overweight (вежливее, чем fat), young, old, good-looking, pretty, handsome.\n**Волосы**: long / short, straight / curly / wavy, dark / fair (светлые) / red / gray. Порядок: длина → форма → цвет: She has **long curly dark** hair.\n**Характер**: kind, friendly, funny, smart, shy, lazy, hard-working, rude, quiet, talkative.\n\nВнешность часто описывают через **have / has**: He **has** blue eyes. She **has** short hair. Обрати внимание: **hair** — неисчисляемое, без -s и без артикля, если речь о волосах на голове.",
      examples: [
        ["My best friend is tall and slim. She has wavy fair hair.", 'Моя лучшая подруга высокая и стройная. У неё волнистые светлые волосы.'],
        ["Max is funny and very talkative.", 'Макс смешной и очень разговорчивый.'],
        ["Our neighbor is a quiet, friendly old man.", 'Наш сосед — тихий, приветливый пожилой мужчина.'],
        ["He has short gray hair and a beard.", 'У него короткие седые волосы и борода.'],
      ],
    },
    {
      heading: 'Very, really, quite и not very',
      text: "Чтобы усилить или смягчить прилагательное, ставим перед ним:\n\n- **very / really** — очень: very kind, really tall\n- **quite** — довольно: quite shy\n- **not very** — не очень (так мягче сказать о недостатке): He's **not very** friendly. — вежливее, чем He's unfriendly.\n\nС артиклем: a **very** nice day, **quite a** long trip (quite ставится перед a).",
      examples: [
        ["It's a really cold morning.", 'Сегодня очень холодное утро.'],
        ['My brother is quite shy with new people.', 'Мой брат довольно стеснительный с новыми людьми.'],
        ["The movie wasn't very interesting.", 'Фильм был не очень интересный.'],
      ],
    },
    {
      heading: 'Если прилагательных несколько',
      text: "Когда перед существительным два-три прилагательных, у них есть привычный порядок. Упрощённо:\n\n**мнение → размер → возраст → форма → цвет → происхождение → материал** + существительное\n\nНапример: a **lovely little** cafe, a **big old** house, a **black leather** bag, an **old Italian** car.\n\nМнение (nice, lovely, ugly) почти всегда идёт первым, а материал — прямо перед существительным.",
      formula: ['мнение + размер + возраст + цвет + материал + существительное'],
      examples: [
        ['They live in a big old house near the river.', 'Они живут в большом старом доме у реки.'],
        ['I bought a nice blue cotton shirt.', 'Я купил симпатичную синюю хлопковую рубашку.'],
        ['She has a beautiful long white dress.', 'У неё красивое длинное белое платье.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'She is beautiful girl.',
      right: 'She is a beautiful girl.',
      note: 'Перед прилагательным с существительным в единственном числе нужен артикль: a beautiful girl.',
    },
    {
      wrong: 'He is a tall.',
      right: 'He is tall.',
      note: 'Если после to be только прилагательное (без существительного), артикль не нужен.',
    },
    {
      wrong: 'I have a car red.',
      right: 'I have a red car.',
      note: 'Прилагательное стоит перед существительным, а не после.',
    },
    {
      wrong: 'She has greens eyes.',
      right: 'She has green eyes.',
      note: 'Прилагательные не получают окончание -s во множественном числе.',
    },
    {
      wrong: 'He has short dark hairs.',
      right: 'He has short dark hair.',
      note: 'Hair (волосы на голове) — неисчисляемое существительное, без -s.',
    },
  ],
  quiz: [
    {
      prompt: 'My sister has ___.',
      options: ['eyes blue', 'blue eyes', 'blues eyes'],
      answer: 1,
      explanation: 'Прилагательное ставим перед существительным и не добавляем к нему -s: blue eyes.',
    },
    {
      prompt: 'Our teacher is ___.',
      options: ['a very kind', 'very kind', 'very a kind'],
      answer: 1,
      explanation: 'После to be одно прилагательное без существительного — без артикля: very kind.',
    },
    {
      prompt: 'It was ___ day.',
      options: ['a long', 'long', 'a longs'],
      answer: 0,
      explanation: 'Существительное day в единственном числе — нужен артикль перед прилагательным: a long day.',
    },
    {
      prompt: 'He is ___ old friend of mine.',
      options: ['a', 'an', '—'],
      answer: 1,
      explanation: 'Артикль выбираем по первому звуку прилагательного: old начинается с гласного звука, поэтому an.',
    },
    {
      prompt: 'Выбери правильный порядок:',
      options: ['a red small bag', 'a small red bag', 'a bag small red'],
      answer: 1,
      explanation: 'Размер идёт перед цветом: a small red bag.',
    },
    {
      prompt: 'She has long, ___ hair.',
      options: ['curly', 'curlies', 'curlys'],
      answer: 0,
      explanation: 'Прилагательные не меняются по числу: curly.',
    },
    {
      prompt: 'Как вежливо сказать, что человек не очень умный?',
      options: ["He's not very smart.", "He's very not smart.", "He's not smart very."],
      answer: 0,
      explanation: 'Not very + прилагательное — мягкий способ сказать о недостатке.',
    },
  ],
  related: ['comparatives', 'have-got', 'adverbs-of-manner', 'ed-ing-adjectives'],
};

export default article;
