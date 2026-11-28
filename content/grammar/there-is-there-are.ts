import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'there-is-there-are',
  title: 'There is / There are: правило, примеры и вопросы',
  description: 'Как сказать «есть, находится» по-английски: there is и there are, отрицания, вопросы, some и any, how many. Ошибки и мини-тест.',
  level: 'A1',
  intro:
    'Конструкция **there is / there are** означает «есть», «имеется», «находится». Она нужна, чтобы сообщить, что где-то что-то есть: в комнате, в городе, в холодильнике. По-русски мы начинаем с места («В комнате стоит стол»), а по-английски — с there: «There is a table in the room».',
  sections: [
    {
      heading: 'Утверждения: is или are?',
      text: 'Выбор зависит от того, **что именно** есть (слово после there is/are):\n\n- один предмет или неисчисляемое слово → **there is** (there\'s)\n- несколько предметов → **there are**\n\nЕсли перечисляем, глагол обычно согласуем с первым предметом из списка: There is a sofa and two chairs in the room.\n\nМесто обычно называют в конце предложения: **in** the bag, **on** the wall, **near** the station.',
      formula: ['There is + a / an + существительное (ед. ч.)', 'There is + неисчисляемое', 'There are + существительное (мн. ч.)'],
      examples: [
        ['There is a cat on the sofa.', 'На диване сидит кошка.'],
        ["There's some milk in the fridge.", 'В холодильнике есть немного молока.'],
        ['There are three windows in my room.', 'В моей комнате три окна.'],
        ['There are many tourists in the old town.', 'В старом городе много туристов.'],
      ],
    },
    {
      heading: 'Отрицания и some / any',
      text: 'Для отрицания добавляем **not**: there is not (**there isn\'t**), there are not (**there aren\'t**).\n\nВ утверждениях с множественным числом и неисчисляемыми часто используем **some** («несколько, немного»), а в отрицаниях и вопросах — **any**. Вместо no можно сказать: There are **no** chairs = There **aren\'t any** chairs.',
      formula: ["There isn't a / any ...", "There aren't any ...", 'There are some ... (утверждение)'],
      examples: [
        ["There isn't a bank near here.", 'Рядом нет банка.'],
        ["There aren't any eggs left.", 'Яиц не осталось.'],
        ['There are some apples in the bowl.', 'В вазе лежит несколько яблок.'],
      ],
    },
    {
      heading: 'Вопросы и короткие ответы',
      text: 'Для вопроса ставим **Is / Are** перед there. Помогать do/does не нужно.\n\nКороткие ответы: Yes, there is. / No, there isn\'t. / Yes, there are. / No, there aren\'t.\n\nЧтобы спросить о количестве, используем **How many** + существительное во множественном числе (для неисчисляемых — how much): **How many** rooms are there in your flat?',
      formula: ['Is there a / any ...?', 'Are there any ...?', 'How many + мн. ч. + are there ...?'],
      examples: [
        ['Is there a pharmacy near the hotel?', 'Рядом с отелем есть аптека?'],
        ['Are there any good restaurants here?', 'Здесь есть хорошие рестораны?'],
        ['How many people are there in your team?', 'Сколько человек в вашей команде?'],
        ['Yes, there is. It is across the street.', 'Да, есть. Она через дорогу.'],
      ],
    },
    {
      heading: 'There is и it is: в чём разница',
      text: '**There is** сообщает, что что-то существует или находится где-то (новая информация). **It is** описывает уже известный предмет.\n\nСравни: **There is** a bag on the chair. **It is** red. (Сначала сообщили, что сумка есть, потом описали её.)\n\nЕсли предмет с притяжательным местоимением (my, your) или с the, обычно используют не there is, а просто is: **My bag is** on the chair.',
      examples: [
        ['There is a park near my house. It is very quiet.', 'Рядом с моим домом есть парк. Он очень тихий.'],
        ['My keys are on the shelf.', 'Мои ключи на полке.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'In the room is a table.',
      right: 'There is a table in the room.',
      note: 'В английском нельзя начинать с места и опускать there. Подлежащим здесь служит there.',
    },
    {
      wrong: 'There is two cats in the garden.',
      right: 'There are two cats in the garden.',
      note: 'Для нескольких предметов нужен are.',
    },
    {
      wrong: "There aren't some chairs.",
      right: "There aren't any chairs.",
      note: 'В отрицании используем any, а не some.',
    },
    {
      wrong: 'Have you a pen? / Is a pen in the bag?',
      right: 'Is there a pen in the bag?',
      note: 'В вопросе is/are ставим перед there.',
    },
    {
      wrong: 'There is my phone on the table.',
      right: 'My phone is on the table.',
      note: 'There is вводит новую информацию («какой-то предмет есть»). Если предмет определённый (my phone), используем обычное is.',
    },
  ],
  quiz: [
    {
      prompt: '___ a supermarket near our school.',
      options: ['There are', 'There is', 'It is'],
      answer: 1,
      explanation: 'A supermarket — один предмет, значит there is.',
    },
    {
      prompt: 'There ___ four books on the desk.',
      options: ['is', 'am', 'are'],
      answer: 2,
      explanation: 'Four books — множественное число: there are.',
    },
    {
      prompt: "There aren't ___ tickets left.",
      options: ['some', 'any', 'a'],
      answer: 1,
      explanation: 'В отрицательных предложениях с множественным числом используем any.',
    },
    {
      prompt: '___ any milk in the fridge?',
      options: ['Are there', 'Is there', 'Does there'],
      answer: 1,
      explanation: 'Milk неисчисляемое, поэтому Is there. Вспомогательное do/does здесь не нужно.',
    },
    {
      prompt: 'Выбери правильный вариант: «Сколько стульев в комнате?»',
      options: ['How many chairs there are in the room?', 'How many chairs are there in the room?', 'How many chairs is there in the room?'],
      answer: 1,
      explanation: 'После how many + существительного идёт are there (во множественном числе).',
    },
    {
      prompt: 'Как сказать «Моя сумка на стуле»?',
      options: ['There is my bag on the chair.', 'My bag is on the chair.', 'There my bag is on the chair.'],
      answer: 1,
      explanation: 'Когда предмет определён (my bag), используем обычное is, а не there is.',
    },
  ],
  related: ['to-be', 'countable-uncountable', 'plural-nouns'],
};

export default article;
