import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: 'past-simple',
  title: 'Past Simple: правило, неправильные глаголы и примеры',
  description: 'Past Simple в английском: правильные и неправильные глаголы, окончание -ed, отрицания с didn\'t, вопросы с did, слова-маркеры. Примеры и тест.',
  level: 'A2',
  intro:
    '**Past Simple** (простое прошедшее время) рассказывает о действиях, которые произошли и закончились в прошлом: «Вчера я ходил в кино», «Она купила машину в 2019 году». Обычно понятно, **когда** это было, или это подразумевается по контексту.',
  sections: [
    {
      heading: 'Утверждения: правильные глаголы (-ed)',
      text: 'У правильных глаголов к началу формы добавляем **-ed**. Форма одна для всех лиц: I worked, he worked, they worked.\n\nПравила написания:\n\n- обычно **-ed**: play → played, want → wanted\n- глагол на немое e → только **-d**: live → lived, like → liked\n- согласная + y → **-ied**: study → studied, carry → carried\n- короткий глагол с одной гласной между согласными удваивает согласную: stop → stopped, plan → planned',
      formula: ['подлежащее + V-ed'],
      examples: [
        ['We visited our grandparents last weekend.', 'В прошлые выходные мы навещали бабушку с дедушкой.'],
        ['She studied French in Paris.', 'Она изучала французский в Париже.'],
        ['The bus stopped near the bridge.', 'Автобус остановился около моста.'],
      ],
    },
    {
      heading: 'Неправильные глаголы',
      text: 'Многие частые глаголы образуют прошедшее время особым образом. Их нужно просто выучить (вторая колонка таблицы неправильных глаголов).\n\n- go → **went**, come → **came**, see → **saw**\n- have → **had**, do → **did**, make → **made**\n- buy → **bought**, take → **took**, eat → **ate**\n- get → **got**, give → **gave**, write → **wrote**\n- is / am → **was**, are → **were**\n\nУчи по 3–5 глаголов в день и сразу в предложениях.',
      formula: ['go → went', 'buy → bought', 'eat → ate', 'am / is → was; are → were'],
      examples: [
        ['I went to the market on Saturday.', 'В субботу я ходил на рынок.'],
        ['He bought a new phone yesterday.', 'Вчера он купил новый телефон.'],
        ['We were at home all evening.', 'Весь вечер мы были дома.'],
        ['They ate pizza and watched a film.', 'Они ели пиццу и смотрели фильм.'],
      ],
    },
    {
      heading: 'Отрицания и вопросы: did',
      text: 'И для правильных, и для неправильных глаголов отрицания и вопросы строятся с помощью **did**. Главное: после did основной глагол возвращается в **начальную форму** (прошедшее время уже выражено в did).\n\nИсключение — глагол **to be**: он обходится без did. I wasn\'t, Were you...?',
      formula: ["подлежащее + didn't + V", 'Did + подлежащее + V ...?', 'Wh-слово + did + подлежащее + V ...?'],
      examples: [
        ["I didn't see the message.", 'Я не видел сообщение.'],
        ['Did you call your mother?', 'Ты позвонил маме?'],
        ['What did she cook for dinner?', 'Что она приготовила на ужин?'],
        ["They weren't at school on Monday.", 'В понедельник их не было в школе.'],
      ],
    },
    {
      heading: 'Слова-маркеры времени',
      text: 'Past Simple часто сопровождают слова, указывающие на завершённое время в прошлом:\n\n- **yesterday**, **last** night / week / year\n- **two days ago**, a month ago\n- **in** 2020, **in** May\n- **when** I was a child\n\nПорядок: слово-маркер ставится в начало или в конец предложения.',
      examples: [
        ['Yesterday we cleaned the whole flat.', 'Вчера мы убрали всю квартиру.'],
        ['I met Kate two years ago.', 'Я познакомился с Кейт два года назад.'],
        ['When I was a child, I lived in a small town.', 'Когда я был ребёнком, я жил в маленьком городе.'],
      ],
    },
  ],
  mistakes: [
    {
      wrong: 'I didn\'t went there.',
      right: "I didn't go there.",
      note: 'После didn\'t глагол стоит в начальной форме. Прошедшее время уже выражено в did.',
    },
    {
      wrong: 'Did you saw him?',
      right: 'Did you see him?',
      note: 'В вопросе с did основной глагол тоже без изменений.',
    },
    {
      wrong: 'She goed to school.',
      right: 'She went to school.',
      note: 'Go — неправильный глагол. Окончание -ed к нему не добавляется.',
    },
    {
      wrong: 'I was go to the park.',
      right: 'I went to the park.',
      note: 'Was / were — это to be. Нельзя ставить его перед обычным глаголом в Past Simple.',
    },
    {
      wrong: 'He studyed all night.',
      right: 'He studied all night.',
      note: 'Согласная + y → меняем y на -ied.',
    },
  ],
  quiz: [
    {
      prompt: 'We ___ a great film last night.',
      options: ['seen', 'saw', 'see'],
      answer: 1,
      explanation: 'Last night указывает на Past Simple. Неправильный глагол see → saw.',
    },
    {
      prompt: "She ___ come to the party.",
      options: ["didn't", "doesn't", "wasn't"],
      answer: 0,
      explanation: 'Прошедшее время + обычный глагол → didn\'t + начальная форма (come).',
    },
    {
      prompt: '___ you finish your homework yesterday?',
      options: ['Do', 'Did', 'Were'],
      answer: 1,
      explanation: 'В вопросе в прошедшем времени с обычным глаголом нужно did.',
    },
    {
      prompt: 'Past Simple слова «study»:',
      options: ['studyed', 'studied', 'studdied'],
      answer: 1,
      explanation: 'Согласная + y → меняем y на -ied: studied.',
    },
    {
      prompt: 'They ___ at the cinema two hours ago.',
      options: ['was', 'were', 'did'],
      answer: 1,
      explanation: 'Глагол to be в прошедшем с they — were. Did здесь не нужен.',
    },
    {
      prompt: 'What ___ you buy at the shop?',
      options: ['did', 'do', 'bought'],
      answer: 0,
      explanation: 'Специальный вопрос: Wh-слово + did + подлежащее + начальная форма глагола.',
    },
  ],
  related: ['present-perfect', 'past-continuous', 'present-simple'],
};

export default article;
