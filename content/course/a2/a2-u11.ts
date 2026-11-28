import type { Unit } from '../../schema';

const unit: Unit = {
  id: 'a2-u11',
  title: 'Rules and conditions. Правила и условия',
  description: 'Говорим о правилах с must, mustn\'t и can\'t, строим условные предложения с if и читаем таблички в общественных местах.',
  lessons: [
    {
      id: 'a2-u11-l1',
      title: "You mustn't park here",
      topic: "must / mustn't / can't",
      grammarRef: 'modal-verbs',
      theory: `Чтобы говорить о правилах, нужны несколько модальных глаголов.

- **must** — обязательно, это правило: You must wear a seat belt. — Нужно пристегнуться.
- **mustn't** (must not) — нельзя, запрещено: You mustn't use your phone during the exam.
- **can't** — нельзя, не разрешается: You can't swim here. По смыслу почти то же, что mustn't, но звучит проще и в разговоре встречается чаще.
- **can** — можно: You can sit anywhere.

После модальных глаголов идёт **глагол без to**, и у must нет окончания -s: She must wear… (не «she musts», не «must to wear»).

**Внимание: mustn't ≠ don't have to!**
- You **mustn't** pay. — Платить нельзя (запрещено).
- You **don't have to** pay. — Платить не нужно (необязательно).
По-русски «не надо» может значить и то и другое, поэтому здесь легко ошибиться.

**must или have to?** Для правил подходят оба: You must / have to show your ticket. Must чаще встречается в письменных правилах и инструкциях, а have to — в разговоре: At my school we have to wear a uniform.

Вопрос с must звучит официально. В разговоре вместо Must I…? обычно говорят **Do I have to…?** или **Can I…?**

**Типичная ошибка:** «You must to stop». После must — сразу глагол: **You must stop.**`,
      examples: [
        ['You must show your passport at the border.', 'На границе нужно показать паспорт.'],
        ["Passengers mustn't smoke on the train.", 'В поезде курить запрещено.'],
        ["You can't park here — it's a bus stop.", 'Здесь нельзя парковаться — это автобусная остановка.'],
        ["Can I take photos in the museum? — Yes, but you can't use a flash.", 'В музее можно фотографировать? — Да, но без вспышки.'],
        ["You don't have to bring food — lunch is included.", 'Еду брать не нужно — обед включён.'],
        ['Students must turn off their phones during exams.', 'Во время экзаменов студенты должны выключать телефоны.'],
        ["We mustn't be late — the gates close at eight.", 'Нам нельзя опаздывать — ворота закрываются в восемь.'],
      ],
      vocab: [
        { word: 'rule', ipa: '/ruːl/', translation: 'правило', example: 'In our house, the rule is no shoes inside.' },
        { word: 'law', ipa: '/lɔː/', translation: 'закон', example: "It's against the law to drive without a license." },
        { word: 'allowed', ipa: '/əˈlaʊd/', translation: 'разрешённый (be allowed — разрешено)', example: "Dogs aren't allowed in the shop." },
        { word: 'forbidden', ipa: '/fərˈbɪdən/', translation: 'запрещённый', example: 'Swimming in the lake is forbidden.' },
        { word: 'seat belt', ipa: '/ˈsiːt belt/', translation: 'ремень безопасности', example: 'Please fasten your seat belt.' },
        { word: 'uniform', ipa: '/ˈjuːnəfɔːrm/', translation: 'форма (одежда)', example: 'Nurses must wear a uniform at work.' },
        { word: 'helmet', ipa: '/ˈhelmət/', translation: 'шлем', example: 'You must wear a helmet on a motorbike.' },
        { word: 'fine', ipa: '/faɪn/', translation: 'штраф', example: 'He got a fine for parking in the wrong place.' },
        { word: 'permission', ipa: '/pərˈmɪʃən/', translation: 'разрешение', example: 'You need permission to film here.' },
        { word: 'speed limit', ipa: '/ˈspiːd ˌlɪmɪt/', translation: 'ограничение скорости', example: 'The speed limit in town is thirty miles an hour.' },
        { word: 'license', ipa: '/ˈlaɪsəns/', translation: 'права, лицензия', example: "You can't drive without a license." },
        { word: 'border', ipa: '/ˈbɔːrdər/', translation: 'граница', example: 'We waited at the border for two hours.' },
      ],
      dialogue: {
        title: 'First day at camp',
        context: 'Вожатая Грейс рассказывает новичку Лео о правилах летнего лагеря.',
        lines: [
          { speaker: 'Grace', text: 'Welcome to Pine Lake Camp, Leo! Let me tell you the main rules.', translation: 'Добро пожаловать в лагерь «Сосновое озеро», Лео! Расскажу тебе главные правила.' },
          { speaker: 'Leo', text: 'OK. Can I swim in the lake?', translation: 'Хорошо. В озере можно купаться?' },
          { speaker: 'Grace', text: "Yes, but you mustn't swim alone. An adult must be there.", translation: 'Да, но одному купаться нельзя. Рядом обязательно должен быть взрослый.' },
          { speaker: 'Leo', text: 'What about phones? Can I keep mine?', translation: 'А телефоны? Свой можно оставить?' },
          { speaker: 'Grace', text: "You can use it in the evening, but you can't use it during activities.", translation: 'Вечером пользуйся, но во время занятий нельзя.' },
          { speaker: 'Leo', text: 'Do I have to go to bed early?', translation: 'А ложиться надо рано?' },
          { speaker: 'Grace', text: 'Yes, lights out at ten. And you must be in your cabin by nine thirty.', translation: 'Да, отбой в десять. А в домике надо быть к половине десятого.' },
          { speaker: 'Leo', text: "That's early! Do we have to make our beds too?", translation: 'Рано! А кровати тоже надо заправлять?' },
          { speaker: 'Grace', text: "You do, but you don't have to cook. The kitchen team does that!", translation: 'Надо, зато готовить не нужно. Этим занимаются повара!' },
          { speaker: 'Leo', text: "Great — I can't cook anyway.", translation: 'Отлично — я всё равно не умею готовить.' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: "You ___ wear a helmet when you ride a motorbike. It's the law.",
          options: ['must', "mustn't", "don't have to"],
          answer: 0,
          explanation: 'Закон требует — значит must.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'The museum is free. You ___ pay.',
          options: ["mustn't", "don't have to", "can't"],
          answer: 1,
          explanation: "Платить не нужно, но никто не запрещает — don't have to.",
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Shh! You ___ talk loudly in the library.',
          options: ["mustn't", "don't have to", 'must'],
          answer: 0,
          explanation: "Это запрет — mustn't.",
        },
        {
          id: 'e4',
          type: 'choice',
          prompt: 'Какое предложение правильное?',
          options: ['She musts leave now.', 'She must to leave now.', 'She must leave now.'],
          answer: 2,
          explanation: 'После must — глагол без to, у must не бывает -s.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'Drivers ___ stop at a red light.',
          answers: ['must', 'have to'],
          hint: 'обязаны',
          explanation: 'Обязанность по правилам — must или have to.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: "You ___ use your phone during the exam — it's against the rules.",
          answers: ["mustn't", "can't"],
          hint: 'нельзя',
          explanation: "Запрет — mustn't или can't.",
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: 'Tomorrow is Saturday, so I ___ get up early. I can sleep late!',
          answers: ["don't have to", "don't need to"],
          hint: 'не нужно (have to)',
          explanation: "Необязательно — don't have to. Mustn't значило бы «запрещено».",
        },
        {
          id: 'e8',
          type: 'order',
          prompt: 'Собери предложение: «Нельзя парковаться перед воротами».',
          answer: "You mustn't park in front of the gate.",
          distractors: ['to'],
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери вопрос: «Нам обязательно носить форму?»',
          answer: 'Do we have to wear a uniform?',
          distractors: ['must'],
        },
        {
          id: 'e10',
          type: 'match',
          prompt: 'Соедини правило с переводом.',
          pairs: [
            ['You must stop.', 'Остановка обязательна.'],
            ["You mustn't smoke.", 'Курить запрещено.'],
            ["You don't have to pay.", 'Платить не нужно.'],
            ['You can sit here.', 'Здесь можно сидеть.'],
          ],
        },
        {
          id: 'e11',
          type: 'listen',
          audio: 'Attention, please. This is a reminder for all passengers. You must keep your bags with you at all times. Smoking is not allowed anywhere in the station. Thank you.',
          prompt: "What mustn't passengers do?",
          options: ['Keep their bags with them', 'Smoke in the station', 'Buy tickets'],
          answer: 1,
        },
        {
          id: 'e12',
          type: 'dictation',
          audio: "You mustn't take photos in this room.",
        },
        {
          id: 'e13',
          type: 'speak',
          phrase: "You don't have to come, but you can.",
          translation: 'Приходить не обязательно, но можно.',
        },
        {
          id: 'e14',
          type: 'reading',
          title: 'School rules around the world',
          passage:
            "Rules at school are different in every country. In Japan, students often have to clean their classrooms after lessons. In many British schools, students must wear a uniform with a tie, and they can't wear jewelry. In Finland, children don't have to wear a uniform, and they can call their teachers by their first names. In France, young students can't use their phones at school at all. At Olivia's school in Canada, there is one more rule: you mustn't bring peanuts, because some children are allergic to them. Even a small peanut cookie can make them very sick. Which rules do you think are fair?",
          questions: [
            { prompt: 'In which country do students often clean their classrooms?', options: ['Finland', 'Japan', 'France'], answer: 1 },
            { prompt: 'What is true about schools in Finland?', options: ['Students must wear a tie.', 'Students can use their teachers\' first names.', "Students can't use phones."], answer: 1 },
            { prompt: "Why mustn't students bring peanuts to Olivia's school?", options: ["They're expensive.", 'Some children are allergic to them.', "They're messy."], answer: 1 },
          ],
        },
      ],
      summary: [
        "must — обязательно; mustn't и can't — нельзя; can — можно.",
        "mustn't ≠ don't have to: «запрещено» и «не обязательно».",
        'После must — глагол без to: You must stop.',
        'В разговоре вместо Must I…? чаще говорят Do I have to…?',
      ],
    },
    {
      id: 'a2-u11-l2',
      title: 'If you heat ice, it melts',
      topic: 'Zero and first conditional',
      grammarRef: 'conditionals',
      theory: `Условное предложение состоит из двух частей: **условие** (if…) и **результат**.

**Zero conditional** — общие истины и то, что происходит всегда:
**If + Present Simple, Present Simple**
- If you heat ice, it melts. — Если нагреть лёд, он тает.
- If I drink coffee at night, I can't sleep.
Здесь if можно заменить на when: результат наступает каждый раз.

**First conditional** — реальная ситуация в будущем:
**If + Present Simple, will + глагол**
- If it rains tomorrow, we'll stay at home. — Если завтра будет дождь, мы останемся дома.
- If you don't hurry, you'll miss the bus.

**Главная ошибка русскоговорящих:** после if будущее время **не ставится**. По-русски «если будет дождь», а по-английски **If it rains** (не «If it will rain»). Will — только в части с результатом.

Части можно менять местами: We'll stay at home if it rains. Запятая нужна, только когда if-часть стоит первой.

В результате вместо will бывают can, should и повелительное наклонение: If you see Tom, say hello from me. If you're tired, you should rest.`,
      examples: [
        ['If you mix blue and yellow, you get green.', 'Если смешать синий и жёлтый, получится зелёный.'],
        ["If I don't sleep enough, I get a headache.", 'Если я не высыпаюсь, у меня болит голова.'],
        ["If it's sunny on Sunday, we'll go to the beach.", 'Если в воскресенье будет солнечно, поедем на пляж.'],
        ["You'll be late if you don't leave now.", 'Ты опоздаешь, если не выйдешь сейчас.'],
        ['If you see Kira, say hello from me.', 'Увидишь Киру — передай от меня привет.'],
        ["What will you do if you don't pass the exam?", 'Что будешь делать, если не сдашь экзамен?'],
        ['If you heat water to a hundred degrees, it boils.', 'Если нагреть воду до ста градусов, она закипит.'],
      ],
      vocab: [
        { word: 'melt', ipa: '/melt/', translation: 'таять', example: 'Chocolate melts in the sun.' },
        { word: 'boil', ipa: '/bɔɪl/', translation: 'кипеть, кипятить', example: 'Wait until the water boils.' },
        { word: 'freeze', ipa: '/friːz/', translation: 'замерзать', example: 'Water freezes at zero degrees Celsius.' },
        { word: 'heat', ipa: '/hiːt/', translation: 'нагревать', example: "Heat the milk, but don't boil it." },
        { word: 'mix', ipa: '/mɪks/', translation: 'смешивать', example: 'Mix the flour and the eggs.' },
        { word: 'hurry', ipa: '/ˈhɜːri/', translation: 'спешить', example: "Hurry up, or we'll be late!" },
        { word: 'miss', ipa: '/mɪs/', translation: 'опоздать (на транспорт), пропустить', example: "If you don't run, you'll miss the train." },
        { word: 'pass', ipa: '/pæs/', translation: 'сдать (экзамен)', example: 'I hope I pass my driving test.' },
        { word: 'fail', ipa: '/feɪl/', translation: 'провалить (экзамен)', example: "If you don't study, you'll fail the exam." },
        { word: 'get wet', ipa: '/ˌɡet ˈwet/', translation: 'промокнуть', example: "Take an umbrella, or you'll get wet." },
        { word: 'catch a cold', ipa: '/ˌkætʃ ə ˈkoʊld/', translation: 'простудиться', example: "Put on a hat, or you'll catch a cold." },
        { word: 'forecast', ipa: '/ˈfɔːrkæst/', translation: 'прогноз (погоды)', example: 'The forecast says it will snow tonight.' },
      ],
      dialogue: {
        title: 'Planning a hike',
        context: 'Инес и Кай планируют поход в горы на выходных.',
        lines: [
          { speaker: 'Kai', text: 'So, are we going hiking on Saturday?', translation: 'Ну что, идём в субботу в поход?' },
          { speaker: 'Ines', text: 'If the weather is good, yes. Did you check the forecast?', translation: 'Если будет хорошая погода — да. Ты смотрел прогноз?' },
          { speaker: 'Kai', text: 'It says rain in the morning. If it rains, the path gets really muddy.', translation: 'Обещают дождь утром. А когда идёт дождь, тропа становится очень грязной.' },
          { speaker: 'Ines', text: "Then let's start after lunch. If we leave at one, we'll be at the top by four.", translation: 'Тогда выйдем после обеда. Если выйдем в час, к четырём будем наверху.' },
          { speaker: 'Kai', text: "And if we're late, we'll miss the last bus back.", translation: 'А если задержимся, опоздаем на последний автобус обратно.' },
          { speaker: 'Ines', text: "We won't be late if we walk fast. Bring a raincoat, OK?", translation: 'Не задержимся, если пойдём быстро. Возьми дождевик, ладно?' },
          { speaker: 'Kai', text: "Sure. If I forget it, I'll get wet and catch a cold — I know!", translation: 'Конечно. Если забуду, промокну и простужусь — знаю-знаю!' },
          { speaker: 'Ines', text: "Exactly. And if you bring the snacks, I'll bring hot tea.", translation: 'Вот именно. И если ты возьмёшь перекус, я возьму горячий чай.' },
          { speaker: 'Kai', text: 'Deal!', translation: 'Договорились!' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'If you mix red and white, you ___ pink.',
          options: ['get', 'got', 'getting'],
          answer: 0,
          explanation: 'Общая истина — zero conditional: Present Simple в обеих частях.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: "If it ___ tomorrow, we'll stay at home.",
          options: ['will rain', 'rains', 'rained'],
          answer: 1,
          explanation: 'После if — Present Simple, даже когда речь о будущем.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: "Hurry up! If you don't run now, you ___ the bus.",
          options: ['miss', 'will miss', 'missed'],
          answer: 1,
          explanation: 'Конкретная ситуация в будущем — first conditional: will + глагол.',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: "If I ___ coffee in the evening, I can't sleep.",
          answers: ['drink'],
          hint: 'drink',
          explanation: 'Так бывает всегда — Present Simple.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'If you ___ Maria, say hello from me.',
          answers: ['see'],
          hint: 'see',
          explanation: 'После if — Present Simple, не will see.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'I ___ you if I need help.',
          answers: ['will call', "'ll call"],
          hint: 'call, будущее',
          explanation: 'В части с результатом — will + глагол.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: 'If it ___ very cold tonight, the lake will freeze.',
          answers: ['is', 'gets'],
          hint: 'be',
          explanation: 'После if — Present Simple: it is (не it will be).',
        },
        {
          id: 'e8',
          type: 'gap',
          prompt: 'What ___ you do if you fail the test?',
          answers: ['will'],
          hint: 'вспомогательный глагол будущего',
          explanation: 'Вопрос в части с результатом: What will you do…?',
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери вопрос: «Что ты будешь делать, если опоздаешь на автобус?»',
          answer: 'What will you do if you miss the bus?',
          distractors: ['missed'],
        },
        {
          id: 'e10',
          type: 'order',
          prompt: 'Собери предложение: «Если не поторопишься, промокнешь».',
          answer: "If you don't hurry, you'll get wet.",
          distractors: ['will'],
        },
        {
          id: 'e11',
          type: 'match',
          prompt: 'Соедини начало и конец предложения.',
          pairs: [
            ['If you heat ice,', 'it melts.'],
            ["If you don't water plants,", 'they die.'],
            ['If it rains tomorrow,', "we'll stay in."],
            ['If you mix red and blue,', 'you get purple.'],
          ],
        },
        {
          id: 'e12',
          type: 'listen',
          audio: "Good evening. Here is the weather forecast for tomorrow. It will be cold and windy in the morning. If you go out early, wear a warm coat. In the afternoon it will be sunny, so it's a great day for a walk.",
          prompt: 'What should you do if you go out early?',
          options: ['Take an umbrella', 'Wear a warm coat', 'Stay at home'],
          answer: 1,
        },
        {
          id: 'e13',
          type: 'dictation',
          audio: "If you leave now, you won't be late.",
        },
        {
          id: 'e14',
          type: 'speak',
          phrase: "If it rains, we'll stay at home.",
          translation: 'Если будет дождь, мы останемся дома.',
        },
        {
          id: 'e15',
          type: 'reading',
          title: 'Kitchen science: what happens if…?',
          passage:
            "Try these easy experiments at home. First, put one ice cube on a plate in a warm room and another one in the freezer. If you check them after an hour, you'll see a big difference: the first one melts, but the second one doesn't change. Next, take two glasses of water and add a lot of salt to one of them. If you put an egg into normal water, it goes to the bottom. But if you put it into very salty water, it floats! Finally, if you mix lemon juice and baking soda, you get lots of bubbles. Kids love this one — but do it in the sink, or you'll have a big mess on the table!",
          questions: [
            { prompt: 'What happens to an egg in very salty water?', options: ['It goes to the bottom.', 'It floats.', 'It breaks.'], answer: 1 },
            { prompt: 'What do you get if you mix lemon juice and baking soda?', options: ['Ice', 'Salt', 'Bubbles'], answer: 2 },
            { prompt: 'Where should you do the last experiment?', options: ['In the sink', 'On the table', 'In the freezer'], answer: 0 },
          ],
        },
      ],
      summary: [
        'Zero conditional: If + Present, Present — то, что бывает всегда.',
        'First conditional: If + Present, will + глагол — реальное будущее.',
        'После if не ставим will: If it rains (не If it will rain).',
        'Запятая нужна, только когда if-часть идёт первой.',
      ],
    },
    {
      id: 'a2-u11-l3',
      title: 'Signs and rules in public places',
      topic: 'Public signs and rules',
      grammarRef: 'modal-verbs',
      theory: `Таблички в общественных местах пишут коротко, без лишних слов. Важно понять их и уметь пересказать правило полным предложением с must, mustn't, can't или don't have to.

**Частые надписи:**
- **No smoking** → You mustn't smoke here.
- **Keep off the grass** → You can't walk on the grass.
- **Do not disturb** → Не беспокоить: don't knock.
- **Staff only** → Только для персонала: only workers can go in.
- **Line starts here** → You must wait in line here.
- **Out of order** → Не работает: the machine doesn't work.
- **Free admission** → You don't have to pay.
- **Watch your step** → Осторожно, ступенька.
- **Entrance / Exit** — вход / выход.

Самый частый формат запрета — **No + -ing** или **No + существительное**: No parking, No swimming, No dogs.

**Типичная ошибка:** понять «Out of order» как «вне очереди». На самом деле это «не работает». А «Watch your step» — не «следи за своим шагом» в переносном смысле, а просто «Осторожно, ступенька».

Повтори условия: If you park here, you'll get a fine. If you're under sixteen, you can't come in without an adult.`,
      examples: [
        ["The sign says 'No swimming', so you can't swim here.", 'На табличке написано «Купаться запрещено», так что здесь нельзя плавать.'],
        ['Sorry, this door is for staff only.', 'Извините, эта дверь только для персонала.'],
        ["The elevator is out of order — let's take the stairs.", 'Лифт не работает — пойдём по лестнице.'],
        ["Admission is free, so you don't have to buy a ticket.", 'Вход свободный, так что билет покупать не нужно.'],
        ["Keep off the grass, or you'll get a fine.", 'Не ходи по газону, а то оштрафуют.'],
        ['Watch your step when you get off the bus.', 'Осторожно, ступенька, когда выходите из автобуса.'],
      ],
      vocab: [
        { word: 'sign', ipa: '/saɪn/', translation: 'табличка, знак', example: 'Read the sign before you go in.' },
        { word: 'entrance', ipa: '/ˈentrəns/', translation: 'вход', example: 'Meet me at the main entrance.' },
        { word: 'exit', ipa: '/ˈeɡzɪt/', translation: 'выход', example: "Where's the nearest exit?" },
        { word: 'staff', ipa: '/stæf/', translation: 'персонал, сотрудники', example: 'Ask a member of staff for help.' },
        { word: 'out of order', ipa: '/ˌaʊt əv ˈɔːrdər/', translation: 'не работает, сломан', example: 'The ticket machine is out of order.' },
        { word: 'admission', ipa: '/ədˈmɪʃən/', translation: 'вход (плата за вход)', example: 'Admission is free on Sundays.' },
        { word: 'disturb', ipa: '/dɪˈstɜːrb/', translation: 'беспокоить, мешать', example: "Please don't disturb me — I'm working." },
        { word: 'keep off', ipa: '/ˌkiːp ˈɔːf/', translation: 'не заходить, держаться подальше', example: "Keep off the ice — it's too thin." },
        { word: 'wait in line', ipa: '/ˌweɪt ɪn ˈlaɪn/', translation: 'стоять в очереди', example: 'We waited in line for twenty minutes.' },
        { word: 'litter', ipa: '/ˈlɪtər/', translation: 'мусор (на улице)', example: "Don't drop litter in the park." },
        { word: 'elevator', ipa: '/ˈeləveɪtər/', translation: 'лифт', example: 'Take the elevator to the fifth floor.' },
        { word: 'emergency', ipa: '/ɪˈmɜːrdʒənsi/', translation: 'чрезвычайная ситуация', example: 'In an emergency, use the stairs.' },
        { word: 'lifeguard', ipa: '/ˈlaɪfɡɑːrd/', translation: 'спасатель (на пляже)', example: "You can't swim when there's no lifeguard." },
      ],
      dialogue: {
        title: 'At the city museum',
        context: 'Дмитрий и его американская подруга Холли пришли в городской музей.',
        lines: [
          { speaker: 'Dmitri', text: "Look, the sign says 'Free admission'. We don't have to buy tickets!", translation: 'Смотри, написано «Вход свободный». Билеты покупать не надо!' },
          { speaker: 'Holly', text: 'Great. But we have to leave our bags at the coat check — see that sign?', translation: 'Отлично. Но сумки надо сдать в гардероб — видишь табличку?' },
          { speaker: 'Dmitri', text: 'OK. Can we take photos inside?', translation: 'Ладно. А внутри фотографировать можно?' },
          { speaker: 'Holly', text: "Yes, but no flash. And you mustn't touch the paintings.", translation: 'Да, но без вспышки. И картины трогать нельзя.' },
          { speaker: 'Dmitri', text: "Of course. Let's take the elevator to the third floor.", translation: 'Конечно. Поедем на лифте на третий этаж.' },
          { speaker: 'Holly', text: "We can't — it's out of order. We'll have to take the stairs.", translation: 'Не получится — он не работает. Придётся идти по лестнице.' },
          { speaker: 'Dmitri', text: "Fine. What's that door? 'Staff only'?", translation: 'Ладно. А что за дверь? «Только для персонала»?' },
          { speaker: 'Holly', text: 'Right. Only museum workers can go in there.', translation: 'Да. Туда могут заходить только сотрудники музея.' },
          { speaker: 'Dmitri', text: "And where's the café? If I don't eat soon, I'll get grumpy.", translation: 'А где кафе? Если я скоро не поем, стану ворчливым.' },
          { speaker: 'Holly', text: 'Next to the exit. Come on, hungry boy!', translation: 'Рядом с выходом. Пойдём, голодный!' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'match',
          prompt: 'Соедини надпись с переводом.',
          pairs: [
            ['No smoking', 'Курить запрещено'],
            ['Out of order', 'Не работает'],
            ['Staff only', 'Только для персонала'],
            ['Keep off the grass', 'По газонам не ходить'],
            ['Free admission', 'Вход свободный'],
            ['Watch your step', 'Осторожно, ступенька'],
          ],
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: "A coffee machine has a sign: 'Out of order'. What does it mean?",
          options: ["The machine doesn't work.", 'You must wait in line.', 'The coffee is free.'],
          answer: 0,
          explanation: 'Out of order — «не работает».',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: "The sign says 'Free admission'. So you ___ pay.",
          options: ["mustn't", "don't have to", 'must'],
          answer: 1,
          explanation: "Вход бесплатный — платить не нужно: don't have to.",
        },
        {
          id: 'e4',
          type: 'choice',
          prompt: "A sign on a hotel door says 'Do not disturb'. What should you do?",
          options: ['Knock and go in.', 'Leave the guest alone.', 'Call the manager.'],
          answer: 1,
          explanation: 'Do not disturb — «не беспокоить».',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: "The sign says 'No parking', so you ___ park here.",
          answers: ["can't", "mustn't"],
          hint: 'нельзя',
          explanation: "No parking — запрет: can't или mustn't.",
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: "Please don't drop ___ in the park. Use the bins.",
          answers: ['litter', 'trash', 'garbage'],
          hint: 'мусор',
          explanation: 'Litter — мусор, который бросают на улице.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: "Don't swim here when there's no ___ on the beach.",
          answers: ['lifeguard'],
          hint: 'спасатель',
          explanation: 'Lifeguard — спасатель на пляже или в бассейне.',
        },
        {
          id: 'e8',
          type: 'gap',
          prompt: 'The elevator is out of ___, so we have to take the stairs.',
          answers: ['order'],
          hint: 'не работает',
          explanation: 'Out of order — «не работает».',
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери предложение: «По траве ходить нельзя».',
          answer: "You mustn't walk on the grass.",
          distractors: ['to'],
        },
        {
          id: 'e10',
          type: 'order',
          prompt: 'Собери предложение: «Обратитесь за помощью к сотруднику».',
          answer: 'Ask a member of staff for help.',
          distractors: ['the'],
        },
        {
          id: 'e11',
          type: 'listen',
          audio: 'Welcome to Sunny Bay Beach. Please swim only between the red and yellow flags. Swimming is not allowed after six in the evening, when the lifeguards go home. Dogs are welcome, but they must stay on a leash.',
          prompt: "When can't you swim?",
          options: ['Before ten in the morning', 'After six in the evening', 'Between the flags'],
          answer: 1,
        },
        {
          id: 'e12',
          type: 'dictation',
          audio: "Admission is free, so you don't have to pay.",
        },
        {
          id: 'e13',
          type: 'speak',
          phrase: 'Excuse me, where is the emergency exit?',
          translation: 'Простите, где запасной выход?',
        },
        {
          id: 'e14',
          type: 'reading',
          title: 'Greenfield Park: rules for visitors',
          passage:
            "Welcome to Greenfield Park! This park is for everyone, so please read these simple rules. The park is open from seven in the morning to ten at night. Admission is free. Dogs are welcome, but they must stay on a leash near the children's playground. You mustn't feed the ducks bread — it makes them sick. Bring seeds instead, or buy duck food at the café. Bikes are allowed on the main paths, but you can't ride on the grass. Please don't leave litter: use the bins or take it home. If you see a problem, talk to a member of staff in a green jacket. Thank you, and have a lovely day!",
          questions: [
            { prompt: 'Do you need a ticket for the park?', options: ['Yes, from the café.', "No, it's free.", 'Only for dogs.'], answer: 1 },
            { prompt: "What mustn't you give the ducks?", options: ['Seeds', 'Bread', 'Duck food'], answer: 1 },
            { prompt: "Where can't you ride a bike?", options: ['On the main paths', 'On the grass', 'Near the café'], answer: 1 },
          ],
        },
      ],
      summary: [
        'No + -ing или существительное — запрет: No parking, No dogs.',
        'Out of order — не работает; Staff only — только для персонала.',
        "Free admission → you don't have to pay; No smoking → you mustn't smoke.",
        "Пересказывай табличку полным предложением с must, mustn't, can't.",
      ],
    },
  ],
};

export default unit;
