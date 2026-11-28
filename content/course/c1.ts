import type { LevelCourse } from '../schema';

// British spelling throughout.
const course: LevelCourse = {
  level: 'C1',
  title: 'C1: уверенный и выразительный английский',
  description:
    'Инверсия и акцентирование, гипотетические ситуации, сожаления и пожелания, а также сильные коллокации и discourse markers, которые делают речь и письмо по-настоящему выразительными.',
  units: [
    {
      id: 'c1-u1',
      title: 'Emphasis and style',
      description: 'Инверсия после отрицательных наречий, вынос слов вперёд и маркеры, которые организуют мысль.',
      lessons: [
        {
          id: 'c1-u1-l1',
          title: 'Inversion after negative adverbials',
          topic: 'Inversion',
          grammarRef: 'inversion',
          theory:
            'В формальной и письменной речи, а также в яркой устной, мы выносим отрицательное или ограничительное выражение в начало предложения. Тогда за ним **меняется порядок слов**: вспомогательный (или модальный) глагол встаёт перед подлежащим, как в вопросе. Смысл тот же, но фраза звучит сильнее и торжественнее.\n\nПосле таких выражений нужна инверсия:\n- **Never / Rarely / Seldom / Little** — Never have I seen such a quiet city.\n- **Not only … (but also)** — Not only did she finish early, but she also helped the others.\n- **No sooner … than / Hardly (Scarcely) … when** — No sooner had we sat down than the lights went out.\n- **Only after / Only when / Not until** — Only after the results came out did he understand the problem.\n- **Under no circumstances / On no account / At no point** — Under no circumstances should the door be left open.\n\n**Как строить.** Если в обычном предложении нет вспомогательного глагола, добавляем do / does / did: She rarely complains → Rarely does she complain. С Present Perfect и Past Perfect переставляем have / had: Never had I felt so lost.\n\n**Частая ловушка.** Инверсия касается только главной части. В предложении Not until the guests had left did she notice the window обратный порядок слов стоит во второй части (did she notice), а не в придаточной (the guests had left).\n\nНе злоупотребляй: одна-две такие конструкции в тексте создают эффект, десять подряд звучат как пародия на викторианский роман.',
          examples: [
            ['Never have I seen such a quiet city.', 'Никогда я не видел такого тихого города.'],
            ['Not only did she finish early, but she also helped the others.', 'Она не только закончила раньше, но и помогла остальным.'],
            ['Hardly had we sat down when the lights went out.', 'Мы едва успели сесть, как погас свет.'],
            ['Only after the results came out did he understand the problem.', 'Лишь когда вышли результаты, он понял проблему.'],
            ['Under no circumstances should the door be left open.', 'Ни при каких обстоятельствах дверь не должна оставаться открытой.'],
            ['Rarely does a film manage to be both funny and honest.', 'Редко когда фильму удаётся быть одновременно смешным и честным.'],
          ],
          vocab: [
            { word: 'seldom', translation: 'редко', example: 'Seldom do you meet someone so generous with their time.' },
            { word: 'scarcely', translation: 'едва, с трудом', example: 'Scarcely had the speech begun when people started to leave.' },
            { word: 'on no account', translation: 'ни в коем случае', example: 'On no account must you open the package before Friday.' },
            { word: 'at no point', translation: 'ни в какой момент', example: 'At no point did the manager admit that the plan had failed.' },
            { word: 'unprecedented', translation: 'беспрецедентный', example: 'Never has the city faced such an unprecedented heatwave.' },
            { word: 'commendable', translation: 'похвальный', example: 'Not only was her effort commendable, it was also remarkably consistent.' },
            { word: 'to cast doubt on', translation: 'ставить под сомнение', example: 'The new evidence casts doubt on the original findings.' },
            { word: 'to take for granted', translation: 'считать само собой разумеющимся', example: 'Rarely do we stop to think how much we take for granted.' },
          ],
          exercises: [
            {
              id: 'e1',
              type: 'choice',
              prompt: '___ had she opened the door than the cat dashed in.',
              options: ['No sooner', 'Hardly', 'Not only', 'Only then'],
              answer: 0,
              explanation: 'Пара «no sooner … than» (едва … как) требует than; «hardly» сочетается с when.',
            },
            {
              id: 'e2',
              type: 'choice',
              prompt: 'Which sentence is correct?',
              options: [
                'Never I have felt so relieved.',
                'Never have I felt so relieved.',
                'Never I did feel so relieved.',
                'Never have felt I so relieved.',
              ],
              answer: 1,
              explanation: 'После Never вспомогательный глагол стоит перед подлежащим: have I felt.',
            },
            {
              id: 'e3',
              type: 'gap',
              prompt: 'Not until the guests had left ___ she notice the broken window.',
              answers: ['did'],
              hint: 'Past Simple, вспомогательный глагол',
              explanation: 'Инверсия во второй части: did she notice.',
            },
            {
              id: 'e4',
              type: 'gap',
              prompt: 'Rarely ___ a politician admit a mistake so openly.',
              answers: ['does'],
              hint: 'Present Simple, третье лицо',
            },
            {
              id: 'e5',
              type: 'order',
              prompt: 'Собери предложение.',
              answer: 'Only after midnight did the storm begin to ease.',
              distractors: ['does', 'had'],
            },
            {
              id: 'e6',
              type: 'match',
              prompt: 'Сопоставь выражения с переводом.',
              pairs: [
                ['no sooner … than', 'едва … как'],
                ['on no account', 'ни в коем случае'],
                ['not until', 'только после того как'],
                ['little did I know', 'я и не подозревал'],
                ['seldom', 'редко'],
              ],
            },
            {
              id: 'e7',
              type: 'listen',
              audio:
                "So, how was the interview? Honestly, I'm not sure. Not only did they keep me waiting for forty minutes, but nobody apologised either. Oh dear. And then, no sooner had I started my presentation than the manager's phone rang. He answered it. Never have I felt so ignored.",
              prompt: 'How does the speaker most likely feel about the interview?',
              options: ['Disrespected', 'Excited', 'Relieved', 'Confused'],
              answer: 0,
            },
            {
              id: 'e8',
              type: 'dictation',
              audio: 'Never before had she felt so completely at home.',
            },
            {
              id: 'e9',
              type: 'speak',
              phrase: 'Rarely do we get a chance like this.',
              translation: 'Нам редко выпадает такой шанс.',
            },
            {
              id: 'e10',
              type: 'reading',
              title: 'The tyranny of the instant reply',
              passage:
                "There was a time when a letter could sit on the hall table for three days without anyone feeling guilty. Not any more. Rarely does a message now arrive without an invisible stopwatch attached to it, and seldom do we stop to ask who started the clock. I have a colleague, a capable man, who apologises if he takes more than an hour to answer an email. An hour! Never have I seen anyone so thoroughly trained by a machine.\n\nThe strange thing is that nobody actually demands this speed. Not once has a client told me that my reply was too slow, yet I catch myself composing answers at red lights and in queues, as if my worth depended on it. Only when I switched off my notifications for a week did I notice how much of my attention had been rented out to strangers. At no point during that week did anything terrible happen. A few people were mildly surprised; one was relieved.\n\nNone of this is to say that speed is always the enemy. In a real emergency, a quick answer is worth more than a perfect one. But no sooner do we treat every message as an emergency than genuine emergencies become impossible to recognise. Little did the inventors of email imagine that we would use it to turn conversation into a race. Perhaps the radical act, these days, is simply to answer tomorrow.",
              questions: [
                {
                  prompt: "What is the writer's main argument?",
                  options: [
                    'Email should be banned from workplaces.',
                    'The pressure to reply instantly is mostly self-imposed and does us little good.',
                    'Clients expect much faster replies than before.',
                    'Slow replies are always more professional.',
                  ],
                  answer: 1,
                },
                {
                  prompt: 'Why does the writer describe his colleague?',
                  options: [
                    'To criticise a lazy employee',
                    'To show how thoroughly people have been conditioned to hurry',
                    'To praise an excellent worker',
                    'To prove that emails are urgent',
                  ],
                  answer: 1,
                },
                {
                  prompt: 'What does "the radical act" in the last sentence suggest about the writer\'s tone?',
                  options: ['Angry and bitter', 'Gently provocative and a little ironic', 'Completely neutral', 'Nostalgic and sad'],
                  answer: 1,
                },
              ],
            },
          ],
          summary: [
            'Отрицательное или ограничительное выражение в начале фразы вызывает инверсию: Never have I…, Not only did she…',
            'Нет вспомогательного глагола — добавь do / does / did; с perfect переставляй have / had.',
            'Используй приём точечно: две-три конструкции на текст, иначе звучит искусственно.',
          ],
        },
        {
          id: 'c1-u1-l2',
          title: 'Fronting and discourse markers',
          topic: 'Fronting and discourse markers',
          theory:
            '**Fronting** — это вынос слова или группы слов в начало предложения, чтобы подчеркнуть его или связать с предыдущей мыслью. Английский порядок слов жёсткий, поэтому такой вынос сразу заметен и придаёт речи стиль.\n\nОсновные модели:\n- **So + прилагательное + глагол + подлежащее … that** — So exhausted was she that she fell asleep standing up.\n- **Such + be + существительное … that** — Such was the noise that nobody heard the alarm.\n- **Прилагательное / наречие + as + подлежащее + глагол** (уступка) — Strange as it may seem, I enjoyed the delay.\n- **Место + глагол + подлежащее** — Beside the window stood an old oak desk. Здесь подлежащее идёт после глагола.\n\nВторая половина урока — **discourse markers**, слова, которые показывают, как связаны мысли:\n- **Admittedly** — признаю, что… (уступка)\n- **That said / Mind you** — тем не менее, правда, надо сказать (поворот в мысли)\n- **By and large** — в целом, по большей части\n- **To put it bluntly** — если говорить прямо\n- **A case in point** — показательный пример\n\nМаркеры работают как дорожные знаки: Admittedly, … That said, … позволяют сначала уступить собеседнику, а затем вернуть разговор в свою сторону. Это признак зрелой аргументации, поэтому такие слова так любят в эссе и на собеседованиях.\n\nПроверь себя: после вынесенного слова должен быть слышен «вопросный» порядок (was she, stood a desk). Если его нет, фразу стоит перестроить.',
          examples: [
            ['So exhausted was she that she fell asleep standing up.', 'Она так устала, что заснула стоя.'],
            ['Such was the noise that nobody heard the alarm.', 'Шум был такой, что никто не услышал сигнал тревоги.'],
            ['Strange as it may seem, I actually enjoyed the delay.', 'Как ни странно, задержка мне даже понравилась.'],
            ['Admittedly, the plan is risky; that said, doing nothing is riskier.', 'Признаю, план рискованный; но бездействие ещё рискованнее.'],
            ['Beside the window stood an old oak desk.', 'У окна стоял старый дубовый стол.'],
            ['By and large, the staff were happy with the changes.', 'В целом сотрудники остались довольны переменами.'],
          ],
          vocab: [
            { word: 'admittedly', translation: 'признаться, надо признать', example: 'Admittedly, I should have asked before borrowing the car.' },
            { word: 'that said', translation: 'тем не менее', example: 'The food was average; that said, the view was unforgettable.' },
            { word: 'mind you', translation: 'впрочем, правда', example: 'It rained all week. Mind you, we spent most of it indoors anyway.' },
            { word: 'by and large', translation: 'в целом, по большей части', example: 'By and large, people prefer a straight answer.' },
            { word: 'to put it bluntly', translation: 'если говорить прямо', example: 'To put it bluntly, the project is out of money.' },
            { word: 'a case in point', translation: 'показательный пример', example: 'The old bridge is a case in point: nobody maintained it for decades.' },
            { word: "for what it's worth", translation: 'за что купил, за что продаю', example: "For what it's worth, I think you made the right call." },
            { word: 'all things considered', translation: 'учитывая всё', example: 'All things considered, the trip went remarkably smoothly.' },
          ],
          exercises: [
            {
              id: 'e1',
              type: 'choice',
              prompt: '___ was the demand that the tickets sold out within an hour.',
              options: ['Such', 'So', 'Very', 'Too'],
              answer: 0,
              explanation: 'Such + be + существительное (the demand): Such was the demand that…',
            },
            {
              id: 'e2',
              type: 'choice',
              prompt: 'The hotel was lovely. ___, the breakfast was a bit disappointing.',
              options: ['That said', 'Therefore', 'As a result', 'Likewise'],
              answer: 0,
              explanation: 'That said вводит оговорку, смягчающую предыдущую мысль.',
            },
            {
              id: 'e3',
              type: 'gap',
              prompt: 'So tired ___ he that he forgot his own address.',
              answers: ['was'],
              hint: 'глагол to be, прошедшее время',
            },
            {
              id: 'e4',
              type: 'gap',
              prompt: 'Tempting ___ it was, I turned the offer down.',
              answers: ['as'],
              explanation: 'Adjective + as + подлежащее + глагол: уступительный оборот («как ни заманчиво это было»).',
            },
            {
              id: 'e5',
              type: 'order',
              prompt: 'Собери предложение.',
              answer: 'Such was her talent that nobody doubted she would succeed.',
              distractors: ['so', 'is'],
            },
            {
              id: 'e6',
              type: 'match',
              prompt: 'Сопоставь маркеры с функцией.',
              pairs: [
                ['admittedly', 'признаю (уступка)'],
                ['that said', 'тем не менее'],
                ['by and large', 'в целом'],
                ['to put it bluntly', 'если говорить прямо'],
                ['a case in point', 'показательный пример'],
              ],
            },
            {
              id: 'e7',
              type: 'listen',
              audio:
                "The new gallery is, by and large, impressive. Admittedly, the entrance fee is steep, and the café is overpriced. That said, so powerful is the main exhibition that most visitors forget about both. Mind you, I went on a quiet Tuesday. On a crowded weekend, I suspect, I'd have been far less forgiving.",
              prompt: "What can we infer about the speaker's visit?",
              options: [
                'It was made more pleasant by the lack of crowds.',
                'The speaker was annoyed by the exhibition.',
                'The speaker visited on a busy weekend.',
                'The speaker thinks the café is excellent.',
              ],
              answer: 0,
            },
            {
              id: 'e8',
              type: 'dictation',
              audio: 'So convincing was his argument that nobody objected.',
            },
            {
              id: 'e9',
              type: 'speak',
              phrase: 'Strange as it may seem, I actually agree.',
              translation: 'Как ни странно, я на самом деле согласен.',
            },
            {
              id: 'e10',
              type: 'reading',
              title: 'On being bad at small talk',
              passage:
                "I have never been good at small talk. Put me in a room with strangers and a plate of lukewarm canapés, and I will find the one bookshelf and study it as though it held the secret of life. For years I treated this as a defect, something to be corrected like a limp. Tempting as it was to blame my upbringing, I accepted that the problem lay elsewhere: I simply could not see the point of conversations designed to say nothing.\n\nThen a friend, a retired nurse with a gift for putting people at ease, offered a different view. Small talk, she said, is not about information. It is a handshake made of words, a way of signalling that you mean no harm. So gentle is the content that nobody is expected to remember it; so important is the signal that its absence is noticed immediately.\n\nAdmittedly, I remain unconvinced that the weather deserves quite so much attention. That said, I have started to listen differently. Behind the remark about the traffic, there is often an invitation: a person testing whether I am safe to talk to. By and large, I now respond, and, to my surprise, the second or third exchange is frequently far more interesting than I expected. Mind you, I still check the bookshelf first. Old habits die hard, and some of them are worth keeping. A good book, after all, is the best conversation starter of all, provided someone else has read it.",
              questions: [
                {
                  prompt: "What changed the writer's attitude to small talk?",
                  options: [
                    'A book about conversation',
                    "A friend's explanation of its social purpose",
                    'A bad experience at a party',
                    'A job as a nurse',
                  ],
                  answer: 1,
                },
                {
                  prompt: 'What does the "handshake made of words" metaphor imply?',
                  options: [
                    'Small talk is formal and rigid.',
                    'Small talk mainly shows goodwill rather than passes on facts.',
                    'Small talk is physically tiring.',
                    'Small talk should be avoided.',
                  ],
                  answer: 1,
                },
                {
                  prompt: 'What is the overall tone of the text?',
                  options: ['Bitter and defensive', 'Self-deprecating and good-humoured', 'Formal and academic', 'Angry and sarcastic'],
                  answer: 1,
                },
              ],
            },
          ],
          summary: [
            'So / Such / «adjective + as» выносят акцент вперёд и требуют инверсии: So tired was he…, Such was the noise…',
            'Admittedly и That said позволяют уступить и тут же вернуть мысль в свою сторону.',
            'By and large, to put it bluntly, a case in point — готовые блоки, которые делают аргументацию связной.',
          ],
        },
      ],
    },
    {
      id: 'c1-u2',
      title: 'Hypotheticals',
      description: 'Смешанные условные, инвертированное if, сожаления и пожелания.',
      lessons: [
        {
          id: 'c1-u2-l1',
          title: 'Mixed conditionals and inverted if',
          topic: 'Mixed conditionals',
          grammarRef: 'mixed-conditionals',
          theory:
            "Обычные условные предложения связывают условие и результат в одном времени. **Смешанные условные** соединяют разные временные планы, когда прошлое влияет на настоящее или наоборот.\n\n**Прошлое условие → настоящий результат:** if + Past Perfect, would + инфинитив. If I had taken that job in Lisbon, I would be living by the sea now.\n\n**Настоящее (постоянное) условие → прошлый результат:** if + Past Simple, would have + Participle II. If she weren't so stubborn, she would have accepted help last year.\n\nВ формальной речи if часто убирают и используют **инверсию**:\n- **Had** I known… = If I had known… (третий тип и смешанные)\n- **Were** he more careful… = If he were more careful…\n- **Should** you need anything… = If you need anything… (возможное будущее)\n\nОтрицание при инверсии строится с not после подлежащего: Had we not missed the train, we would be there by now. Стягивать hadn't в начале такой конструкции не принято.\n\n**Что полезно помнить.** В гипотетическом смысле в разговорной речи допустимо и was (If I was you), но в письменном и экзаменационном английском выбирай were. Кроме того, **If it weren't for / But for** значит «если бы не»: But for your help, we would still be lost.\n\nГлавное: сначала определи, к какому времени относится условие, потом к какому результат. Подбери форму для каждой части отдельно.",
          examples: [
            ['If I had taken that job in Lisbon, I would be living by the sea now.', 'Если бы я принял ту работу в Лиссабоне, сейчас жил бы у моря.'],
            ["If she weren't so stubborn, she would have accepted help last year.", 'Не будь она так упряма, в прошлом году приняла бы помощь.'],
            ['Had I known about the delay, I would have booked another flight.', 'Знай я о задержке, забронировал бы другой рейс.'],
            ["Were he more careful, he wouldn't have lost the files.", 'Будь он внимательнее, не потерял бы файлы.'],
            ['Should you need anything, just call reception.', 'Если вам что-то понадобится, звоните на ресепшен.'],
            ['But for your advice, we would still be lost.', 'Если бы не ваш совет, мы бы до сих пор плутали.'],
          ],
          vocab: [
            { word: 'hindsight', translation: 'взгляд из будущего, «задним умом»', example: 'With hindsight, we should have left much earlier.' },
            { word: 'in retrospect', translation: 'оглядываясь назад', example: 'In retrospect, the warning signs were obvious.' },
            { word: 'a missed opportunity', translation: 'упущенная возможность', example: 'Turning down the grant was a missed opportunity.' },
            { word: 'to foresee', translation: 'предвидеть', example: 'Nobody could have foreseen how quickly the market would collapse.' },
            { word: 'inevitable', translation: 'неизбежный', example: 'Given the weather, the cancellation was inevitable.' },
            { word: 'to seize an opportunity', translation: 'ухватиться за возможность', example: "If she hadn't seized the opportunity, she wouldn't be running her own studio now." },
            { word: 'stubborn', translation: 'упрямый', example: 'He is far too stubborn to ask for directions.' },
            { word: 'come to think of it', translation: 'если подумать', example: 'Come to think of it, I did see him leaving early.' },
          ],
          exercises: [
            {
              id: 'e1',
              type: 'choice',
              prompt: 'If I ___ harder at school, I would have a better job now.',
              options: ['studied', 'had studied', 'would study', 'would have studied'],
              answer: 1,
              explanation: 'Условие в прошлом (Past Perfect), результат в настоящем (would + инфинитив).',
            },
            {
              id: 'e2',
              type: 'choice',
              prompt: 'Which sentence means the same as "Had they warned us, we would have left earlier"?',
              options: [
                'If they had warned us, we would have left earlier.',
                'If they warned us, we would leave earlier.',
                "If they hadn't warned us, we would have left earlier.",
                'They warned us, so we left earlier.',
              ],
              answer: 0,
            },
            {
              id: 'e3',
              type: 'gap',
              prompt: 'If Maya ___ so shy, she would have asked for the promotion last year.',
              answers: ["weren't", "wasn't"],
              hint: 'to be, отрицание, Past Simple',
            },
            {
              id: 'e4',
              type: 'gap',
              prompt: '___ you require further information, please contact our office.',
              answers: ['Should'],
              hint: 'формальное «если вдруг»',
            },
            {
              id: 'e5',
              type: 'order',
              prompt: 'Собери предложение.',
              answer: 'Had she left earlier she would not be stuck in traffic now.',
              distractors: ['if', 'has'],
            },
            {
              id: 'e6',
              type: 'match',
              prompt: 'Сопоставь выражения с переводом.',
              pairs: [
                ['Were I you', 'На твоём месте'],
                ['Had I known', 'Знай я об этом'],
                ['Should you need', 'Если вдруг вам понадобится'],
                ["If it weren't for", 'Если бы не'],
                ['in retrospect', 'оглядываясь назад'],
              ],
            },
            {
              id: 'e7',
              type: 'listen',
              audio:
                "Do you ever regret not moving abroad? Sometimes. If I'd accepted that offer in Oslo, I'd probably be fluent in Norwegian by now. But you'd have missed meeting Tom. True. Had I gone, we'd never have met, and I wouldn't be so happy today. So, no, not really.",
              prompt: 'What does the speaker conclude?',
              options: [
                'Staying was ultimately the right decision.',
                'Moving abroad would have been better.',
                'Learning Norwegian is too difficult.',
                'Tom should move to Oslo.',
              ],
              answer: 0,
            },
            {
              id: 'e8',
              type: 'dictation',
              audio: 'Had we left sooner we would be home by now.',
            },
            {
              id: 'e9',
              type: 'speak',
              phrase: "If we hadn't met I wouldn't be here.",
              translation: 'Если бы мы не встретились, меня бы здесь не было.',
            },
            {
              id: 'e10',
              type: 'reading',
              title: 'Interview: the road not taken',
              passage:
                "Interviewer: Looking back, is there a decision you would change?\n\nDr Voss: Several, though I try not to dwell. If I had accepted the posting in Nairobi in my thirties, I would probably be a rather different person now, perhaps a more adventurous one. Instead I stayed in the capital because my father was ill. Had I known how little time he had left, I might have chosen the same, but I would have chosen it more consciously.\n\nInterviewer: Is that what regret means to you?\n\nDr Voss: Regret is a fair word, though I prefer \"unfinished business\". Were I to give advice to young diplomats, it would be this: nobody can calculate every outcome. Should you find yourself paralysed by the fear of choosing wrongly, remember that not choosing is also a choice, and usually the poorest one.\n\nInterviewer: You sound at peace with it.\n\nDr Voss: Not entirely. If I weren't so stubborn, I would have written to my old mentor years ago. He died last spring, and I never told him how much he mattered. That one stings. But for him, I would never have joined the service at all. So I try to pass on what he gave me, which is probably the closest thing to an apology I can manage now. And yes, I do sometimes wonder what Nairobi would have been like. I suspect I'd have loved it, and I suspect I'd have missed home.",
              questions: [
                {
                  prompt: 'Why did Dr Voss turn down the posting in Nairobi?',
                  options: ['She disliked travelling', 'Her father was ill', 'She was offered another job', 'Her mentor advised against it'],
                  answer: 1,
                },
                {
                  prompt: 'What does Dr Voss suggest about indecision?',
                  options: [
                    'It is safer than making a mistake.',
                    'Avoiding a choice is itself a choice, and often a poor one.',
                    'It is the mark of a good diplomat.',
                    'It is impossible to avoid.',
                  ],
                  answer: 1,
                },
                {
                  prompt: 'What can we infer about her relationship with her mentor?',
                  options: [
                    'They quarrelled seriously.',
                    'She is sorry she never thanked him properly.',
                    'He disapproved of her career.',
                    'She barely remembers him.',
                  ],
                  answer: 1,
                },
              ],
            },
          ],
          summary: [
            'Смешанное условное: прошлое условие даёт настоящий результат (had done → would do), или наоборот (were → would have done).',
            'В формальной речи if заменяют инверсией: Had I known…, Were he…, Should you need…',
            "If it weren't for / But for — «если бы не»: удобно для благодарностей и объяснений.",
          ],
        },
        {
          id: 'c1-u2-l2',
          title: 'Wishes, regrets and "it\'s time"',
          topic: "Wish, if only, it's time, would rather",
          theory:
            "Когда мы хотим выразить сожаление или недовольство, английский сдвигает время на шаг назад, как и в условных предложениях. Прошедшее время здесь описывает **нереальность**, а не прошлое.\n\n**wish / if only + Past Simple** — сожаление о настоящем: I wish I could speak Italian. If only I lived closer.\n\n**wish / if only + Past Perfect** — сожаление о прошлом: If only I had listened to her advice. I wish we had never sold the house.\n\n**wish + would** — раздражение, желание изменить чужое поведение (не своё): I wish you wouldn't leave your shoes in the hallway. Для самого себя would не используют: нельзя I wish I would stop worrying, говорим I wish I could stop worrying.\n\n**It's (high / about) time + Past Simple** — «давно пора»: It's high time we left. Смысл настоящий или будущий, форма прошедшая.\n\n**would rather + подлежащее + Past Simple** — предпочтение, чтобы другой что-то сделал или не сделал: I'd rather you didn't mention it. Если подлежащее одно, остаётся инфинитив: I'd rather stay.\n\n**as if / as though + Past** — «как будто»: She acts as though she owned the place.\n\nВ форме to be допустимо were для всех лиц (I wish I were taller), но в разговорной речи часто слышишь was.\n\nТакие конструкции звучат живо и эмоционально, поэтому они незаменимы в рассказах о себе, письмах и интервью.",
          examples: [
            ['I wish I could speak Italian; it would make travelling so much easier.', 'Хотел бы я говорить по-итальянски, это сильно упростило бы поездки.'],
            ['If only I had listened to her advice.', 'Если бы только я послушал её совета.'],
            ["It's high time we left; the last bus goes at eleven.", 'Давно пора уходить, последний автобус в одиннадцать.'],
            ["I'd rather you didn't mention it to anyone.", 'Я бы предпочёл, чтобы ты никому об этом не говорил.'],
            ["I wish you wouldn't leave your shoes in the hallway.", 'Хотелось бы, чтобы ты не оставлял обувь в коридоре.'],
            ['She acts as though she owned the place.', 'Она ведёт себя так, будто хозяйка здесь она.'],
          ],
          vocab: [
            { word: 'wishful thinking', translation: 'принятие желаемого за действительное', example: 'Expecting the train to be on time is wishful thinking.' },
            { word: 'high time', translation: 'давно пора', example: "It's high time the council fixed that road." },
            { word: 'would rather', translation: 'предпочёл бы', example: "I'd rather you told me the truth now than later." },
            { word: 'to nag', translation: 'пилить, донимать', example: "I wish my brother wouldn't nag me about my diet." },
            { word: 'wistful', translation: 'с тихой грустью', example: 'She gave a wistful smile at the old photographs.' },
            { word: 'to make amends', translation: 'загладить вину', example: 'He sent flowers to make amends for forgetting the birthday.' },
            { word: 'to lament', translation: 'сокрушаться', example: 'Critics lament that nobody reads long articles any more.' },
            { word: 'to dwell on', translation: 'зацикливаться на', example: 'There is no point dwelling on what might have been.' },
          ],
          exercises: [
            {
              id: 'e1',
              type: 'choice',
              prompt: "It's high time you ___ your own decisions.",
              options: ['make', 'made', 'will make', 'have made'],
              answer: 1,
              explanation: "It's (high) time + Past Simple: форма прошедшая, смысл настоящий.",
            },
            {
              id: 'e2',
              type: 'choice',
              prompt: 'I wish my neighbours ___ so much noise at night. (It really annoys me.)',
              options: ["wouldn't make", "don't make", "haven't made", "won't make"],
              answer: 0,
              explanation: 'Для раздражения чужим поведением используем wish + would.',
            },
            {
              id: 'e3',
              type: 'gap',
              prompt: 'If only I ___ taken the earlier train; now we are late.',
              answers: ['had'],
              hint: 'сожаление о прошлом',
            },
            {
              id: 'e4',
              type: 'gap',
              prompt: "I'd rather you ___ smoke in the flat.",
              answers: ["didn't"],
              hint: 'отрицание, Past Simple',
            },
            {
              id: 'e5',
              type: 'order',
              prompt: 'Собери предложение.',
              answer: 'She talks as though she had met every celebrity.',
              distractors: ['has', 'will'],
            },
            {
              id: 'e6',
              type: 'match',
              prompt: 'Сопоставь выражения с переводом.',
              pairs: [
                ['wishful thinking', 'принятие желаемого за действительное'],
                ['high time', 'давно пора'],
                ['would rather', 'предпочёл бы'],
                ['make amends', 'загладить вину'],
                ['wistful', 'с тихой грустью'],
              ],
            },
            {
              id: 'e7',
              type: 'listen',
              audio:
                "I wish I'd kept up the piano. When I was twelve, I hated practising, and Mum, bless her, said I could stop. Now I sit through concerts thinking, if only I'd carried on. It's about time I did something about it, so I've booked lessons. I'd rather start badly at forty than never start at all.",
              prompt: 'What can we infer about the speaker?',
              options: [
                'Regrets giving up piano but is now taking action',
                'Dislikes concerts and music',
                'Is blaming their mother for the situation',
                'Plans to become a professional pianist',
              ],
              answer: 0,
            },
            {
              id: 'e8',
              type: 'dictation',
              audio: 'I wish I had never sold that guitar.',
            },
            {
              id: 'e9',
              type: 'speak',
              phrase: "It's high time we started the meeting.",
              translation: 'Давно пора начинать встречу.',
            },
            {
              id: 'e10',
              type: 'reading',
              title: 'In defence of wishful thinking',
              passage:
                "We are usually told to be realistic, as though wishing were a kind of laziness. I have never quite believed it. Every invention I can name began with someone muttering, \"I wish there were a way to do this.\" If nobody had wished for a quicker road, we would still be walking.\n\nOf course, there is a difference between wishing and hoping, and the language knows it. When I say \"I wish I had more time\", I am confessing that I have not; when I say \"I hope I have time\", I am still negotiating with the future. The first is a small, honest act of mourning. The second is a plan.\n\nThe trouble starts when wishes turn into complaints. \"I wish he would listen\" is harmless once. Repeated every day for ten years, it becomes a habit that allows us to avoid the difficult conversation. It is high time we noticed the difference between a wish that moves us and a wish that merely soothes us.\n\nI would rather meet someone who regrets a few things than someone who claims to regret nothing. The first has at least looked at their own life. If only more of us did that without flinching. So here is my modest proposal: keep the wishes, but give each one a deadline. Wishes with deadlines have a curious way of turning into appointments in the diary, and appointments, unlike wishes, tend to get kept by someone.",
              questions: [
                {
                  prompt: "What is the writer's attitude towards wishing?",
                  options: [
                    'It is a harmful form of laziness.',
                    'It can be valuable, as long as it leads somewhere.',
                    'It is something only inventors should do.',
                    'It is always the same as hoping.',
                  ],
                  answer: 1,
                },
                {
                  prompt: 'According to the writer, what is the difference between wishing and hoping?',
                  options: [
                    'Wishing admits a present lack; hoping is still open to the future.',
                    'Wishing is formal; hoping is informal.',
                    'Wishing is about the past only.',
                    'There is no real difference.',
                  ],
                  answer: 0,
                },
                {
                  prompt: 'What is the tone of the final suggestion?',
                  options: ['Angry', 'Light and slightly humorous', 'Completely serious and academic', 'Hopeless'],
                  answer: 1,
                },
              ],
            },
          ],
          summary: [
            'wish / if only + Past Simple — о настоящем; + Past Perfect — о прошлом; + would — раздражение чужим поведением.',
            "It's (high) time и would rather + подлежащее требуют Past Simple при настоящем смысле.",
            'as if / as though + Past показывает нереальность: She acts as though she owned the place.',
          ],
        },
      ],
    },
  ],
};

export default course;
