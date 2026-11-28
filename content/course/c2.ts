import type { LevelCourse } from '../schema';

// British spelling throughout.
const course: LevelCourse = {
  level: 'C2',
  title: 'C2: точность, регистр и нюанс',
  description:
    'Расщеплённые предложения для смыслового акцента, номинализация и смена регистра, идиомы и фразовые глаголы, смягчение утверждений и тонкие оттенки значения слов.',
  units: [
    {
      id: 'c2-u1',
      title: 'Focus',
      description: 'Как расставлять акценты: cleft sentences, номинализация и выбор регистра.',
      lessons: [
        {
          id: 'c2-u1-l1',
          title: 'Cleft sentences',
          topic: 'Cleft sentences',
          grammarRef: 'cleft-sentences',
          theory:
            "**Cleft sentence** («расщеплённое» предложение) разбивает одну мысль на две части, чтобы поставить в центр внимания самое важное. Обычная фраза She won me over with her honesty нейтральна; It was her honesty that won me over говорит: именно честность, а не что-то другое.\n\n**It-cleft:** It + be + выделяемая часть + that / who + остальное.\n- It was her honesty, not her talent, that won me over.\n- It was Priya who found the error.\n- It wasn't until the third interview that they mentioned the salary.\n\n**Wh-cleft (pseudo-cleft):** What / All / The thing / The reason + … + be + выделяемая часть.\n- What I need is a quiet week without meetings.\n- All she wanted was to be left alone.\n- The thing that bothers me is the lack of transparency.\n- The reason he resigned was that nobody listened to him.\n\n**Нюансы:**\n- После What-клаузы глагол be согласуется с выделяемой частью: What I need is time, но What I need are more hours.\n- Если выделяем действие, используем do: What she did was (to) apologise. All I did was ask.\n- «Дело не в том, что…» — It's not that I mind; it's just that I'm tired.\n- В устной речи that иногда пропускают: It was Tom (that) I met.\n\n**Зачем это нужно.** В разговоре cleft заменяет интонационное выделение, а в письме позволяет расставить акценты без курсива и восклицаний. Это один из самых элегантных способов звучать как носитель.\n\nСлушай, как в речи используют What I mean is…, The point is… Это те же расщеплённые конструкции, только сокращённые.",
          examples: [
            ['It was her honesty, not her talent, that won me over.', 'Меня покорила именно её честность, а не талант.'],
            ['What I need is a quiet week without meetings.', 'Мне нужна тихая неделя без совещаний.'],
            ["It wasn't until the third interview that they mentioned the salary.", 'Только на третьем собеседовании они заговорили о зарплате.'],
            ['All she wanted was to be left alone.', 'Всё, чего она хотела, это чтобы её оставили в покое.'],
            ['The thing that bothers me is the lack of transparency.', 'Меня беспокоит именно недостаток прозрачности.'],
            ["It's not that I mind; it's just that I'm exhausted.", 'Дело не в том, что я против, просто я вымотан.'],
          ],
          vocab: [
            { word: 'transparency', translation: 'прозрачность, открытость', example: 'What the public wants is transparency about how decisions are made.' },
            { word: 'scrutiny', translation: 'пристальное изучение', example: 'It was the scrutiny of the press that forced the minister to resign.' },
            { word: 'tenacity', translation: 'упорство', example: 'What she lacks in experience she makes up for in tenacity.' },
            { word: 'to undermine', translation: 'подрывать', example: 'It is constant criticism that undermines confidence.' },
            { word: 'candour', translation: 'откровенность', example: 'It was his candour that people found so disarming.' },
            { word: 'pivotal', translation: 'ключевой, решающий', example: 'The thing that proved pivotal was an anonymous letter.' },
            { word: 'to win someone over', translation: 'расположить к себе', example: 'It was the final speech that won the audience over.' },
            { word: 'ulterior motive', translation: 'скрытый мотив', example: 'All he wanted was to help; there was no ulterior motive.' },
          ],
          exercises: [
            {
              id: 'e1',
              type: 'choice',
              prompt: '___ annoyed me was not the delay but the lack of any explanation.',
              options: ['What', 'It', 'That', 'Which'],
              answer: 0,
              explanation: 'Wh-cleft: What annoyed me was… Подлежащее — целая клауза с what.',
            },
            {
              id: 'e2',
              type: 'choice',
              prompt: 'Which sentence is a cleft sentence that emphasises the person?',
              options: [
                'It was Priya who found the error.',
                'Priya found the error quickly.',
                'The error was found by someone.',
                'Priya, who is careful, found the error.',
              ],
              answer: 0,
            },
            {
              id: 'e3',
              type: 'gap',
              prompt: 'It was only when the music stopped ___ I realised how late it was.',
              answers: ['that'],
              hint: 'соединительное слово it-cleft',
            },
            {
              id: 'e4',
              type: 'gap',
              prompt: 'What the committee failed to appreciate ___ the scale of the problem.',
              answers: ['was'],
              hint: 'глагол to be, прошедшее',
            },
            {
              id: 'e5',
              type: 'order',
              prompt: 'Собери предложение.',
              answer: 'What I admire most is her refusal to compromise.',
              distractors: ['it', 'that'],
            },
            {
              id: 'e6',
              type: 'match',
              prompt: 'Сопоставь предложения с переводом.',
              pairs: [
                ['What I need is time.', 'Мне нужно именно время.'],
                ['It was the tone that hurt.', 'Задел именно тон.'],
                ['All I did was ask.', 'Я всего лишь спросил.'],
                ['The person to blame is me.', 'Винить нужно меня.'],
                ["It's not that I mind.", 'Дело не в том, что я против.'],
              ],
            },
            {
              id: 'e7',
              type: 'listen',
              audio:
                "You seem upset about the merger. It isn't the merger itself that bothers me. What worries me is how it was announced. Meaning? Nobody told us. We learnt it from the news. All I wanted was a bit of respect.",
              prompt: "What is the speaker's real complaint?",
              options: [
                'The way the staff were informed',
                'The merger itself',
                'The loss of their job',
                'The news coverage',
              ],
              answer: 0,
            },
            {
              id: 'e8',
              type: 'dictation',
              audio: 'What I really need is a long holiday.',
            },
            {
              id: 'e9',
              type: 'speak',
              phrase: 'It was the ending that disappointed me.',
              translation: 'Меня разочаровала именно концовка.',
            },
            {
              id: 'e10',
              type: 'reading',
              title: 'Interview: a translator on what gets lost',
              passage:
                "Interviewer: People assume translation is a matter of finding the right words. Is it?\n\nMarta Kowal: That is precisely what people assume, and it is rarely what matters. What a translator really does is rebuild an effect. It isn't the words that carry a joke; it is the timing. If you keep every word and lose the timing, you have kept nothing.\n\nInterviewer: Can you give an example?\n\nKowal: Take a novel I translated last year. In the original, it was the narrator's understatement that made the reader laugh. She describes a flood as \"a slight inconvenience\". An accurate English rendering existed, but it was flat. What I did was exaggerate the calm, almost to the point of absurdity, and suddenly the page came alive.\n\nInterviewer: Isn't that unfaithful?\n\nKowal: That depends on what you are being faithful to. All I owe the author is the experience she intended, not the sentences she happened to write. It was a lesson I learnt the hard way: my first published translation was word perfect and, frankly, unreadable. The reviewer's verdict was that it read like a manual for a dishwasher. It stung, but what that review taught me was invaluable. Fidelity is not the same as faithfulness. Readers forgive a free translation. What they never forgive is a dull one.",
              questions: [
                {
                  prompt: 'According to Kowal, what is most important in translating a joke?',
                  options: ['Choosing every word accurately', 'Recreating the timing and effect', 'Explaining the humour in a footnote', 'Keeping the sentences the same length'],
                  answer: 1,
                },
                {
                  prompt: 'Why does she mention the dishwasher manual?',
                  options: [
                    'To show how an overly literal translation can read',
                    'To advertise a product',
                    'To criticise the reviewer unfairly',
                    'To compare two novels',
                  ],
                  answer: 0,
                },
                {
                  prompt: 'What can we infer about her view of "free" translation?',
                  options: [
                    'She considers it unprofessional.',
                    'She believes it is acceptable if it preserves the intended experience.',
                    'She thinks it should be avoided at all costs.',
                    'She has never done it.',
                  ],
                  answer: 1,
                },
              ],
            },
          ],
          summary: [
            'It-cleft выделяет любую часть предложения: It was her honesty that won me over; It wasn\'t until… that…',
            'Wh-cleft (What I need is…, All she wanted was…) выносит главное в конец; для действий используй do: What she did was apologise.',
            'Cleft заменяет интонационное ударение и делает акцент без курсива и восклицаний.',
          ],
        },
        {
          id: 'c2-u1-l2',
          title: 'Nominalisation and register',
          topic: 'Nominalisation and register',
          theory:
            "**Номинализация** — превращение глагола или прилагательного в существительное: decide → decision, fail → failure, rapid → rapidity. В формальных текстах (отчёты, статьи, деловые письма) мы часто заменяем действие «предметом», потому что так предложение становится плотнее и безличнее.\n\nСравни:\n- Неформально: The government failed to act, which angered voters.\n- Формально: The government's failure to act angered voters.\n\nТипичные суффиксы: -tion / -sion (decision), -ment (development), -ure (failure), -ance / -ence (reliance), -ity (flexibility), -ness (awareness).\n\n**Регистр** — степень формальности языка. Один и тот же смысл можно выразить по-разному:\n- find out → ascertain\n- get in touch with → contact\n- put up with → tolerate\n- go up → increase\n- sort out → resolve\n- I'm afraid we are unable to accommodate your request vs. Sorry, no can do.\n\n**Как выбирать.** Спроси себя: кто читатель и что на кону? Письмо клиенту, научная статья, резюме требуют формальности; сообщение другу или заметка коллеге могут быть неформальными. Смешение регистров в одном тексте (например, formal vocabulary в сочетании с gonna) выглядит нелепо.\n\n**Ловушка.** Избыток номинализаций делает текст тяжёлым: The implementation of the utilisation of resources… Если предложение трудно читать вслух, верни глагол.\n\nОсвой оба направления: умей «поднять» регистр, когда нужно, и «опустить», когда важна теплота и живость.",
          examples: [
            ['The rise in unemployment prompted a review of policy.', 'Рост безработицы побудил к пересмотру политики.'],
            ["The government's failure to act angered voters.", 'Бездействие правительства разгневало избирателей.'],
            ["I'm afraid we are unable to accommodate your request.", 'К сожалению, мы не можем удовлетворить вашу просьбу.'],
            ["We'd better get a move on or we'll miss the train.", 'Нам лучше поторопиться, а то опоздаем на поезд.'],
            ['Failure to comply may result in termination of the contract.', 'Невыполнение условий может привести к расторжению договора.'],
            ['Her refusal to cooperate delayed the investigation.', 'Её отказ сотрудничать затянул расследование.'],
          ],
          vocab: [
            { word: 'pertinent', translation: 'уместный, относящийся к делу', example: 'Please include only pertinent details in your report.' },
            { word: 'notwithstanding', translation: 'несмотря на', example: 'Notwithstanding the delay, the launch was a success.' },
            { word: 'to accommodate', translation: 'удовлетворить, вместить', example: 'We regret that we cannot accommodate late requests.' },
            { word: 'to constitute', translation: 'составлять, представлять собой', example: 'Such behaviour would constitute a breach of contract.' },
            { word: 'to refrain from', translation: 'воздерживаться от', example: 'Passengers are asked to refrain from using mobile phones.' },
            { word: 'to ascertain', translation: 'выяснить, удостовериться', example: 'The inspector tried to ascertain the cause of the fire.' },
            { word: 'to get a move on', translation: 'поторапливаться', example: 'Get a move on, or we will be late.' },
            { word: 'to sort out', translation: 'разобраться, уладить', example: "Don't worry, I'll sort it out with the bank tomorrow." },
          ],
          exercises: [
            {
              id: 'e1',
              type: 'choice',
              prompt: 'Which sentence is the most formal?',
              options: [
                'We need to find out why prices went up.',
                'An investigation into the rise in prices is required.',
                'We gotta check why prices shot up.',
                "Let's look into why prices are up.",
              ],
              answer: 1,
              explanation: 'Номинализации (investigation, rise) и пассивная структура делают фразу формальной.',
            },
            {
              id: 'e2',
              type: 'choice',
              prompt: 'Choose the nominalised version of: "The manager failed to respond, which worried the team."',
              options: [
                "The manager's failure to respond worried the team.",
                'The manager responded failing the team.',
                'The team worried the manager failed.',
                'Failing, the manager responded to the team.',
              ],
              answer: 0,
            },
            {
              id: 'e3',
              type: 'gap',
              prompt: 'Employees opposed the plan. → There was widespread ___ to the plan.',
              answers: ['opposition'],
              hint: 'существительное от oppose',
            },
            {
              id: 'e4',
              type: 'gap',
              prompt: 'Visitors are kindly requested to ___ from touching the exhibits.',
              answers: ['refrain'],
              hint: 'формальное «воздерживаться»',
            },
            {
              id: 'e5',
              type: 'order',
              prompt: 'Собери предложение.',
              answer: 'Her refusal to cooperate delayed the investigation.',
              distractors: ['refused', 'delaying'],
            },
            {
              id: 'e6',
              type: 'match',
              prompt: 'Сопоставь разговорное выражение и формальный эквивалент.',
              pairs: [
                ['find out', 'ascertain'],
                ['get in touch with', 'contact'],
                ['put up with', 'tolerate'],
                ['go up', 'increase'],
                ['sort out', 'resolve'],
              ],
            },
            {
              id: 'e7',
              type: 'listen',
              audio:
                "Hi, this is Claire from Harlow and Pryce. I'm afraid we won't be able to accommodate your request for an extension. That said, should you wish to discuss alternatives, please get in touch by Friday. Notwithstanding the delay, we do appreciate your patience. Thanks, bye.",
              prompt: "What can we infer about Claire's message?",
              options: [
                'It is courteous but firm, with a formal core and a casual ending.',
                'It is angry and rude.',
                'It grants the extension.',
                'It is a purely casual chat.',
              ],
              answer: 0,
            },
            {
              id: 'e8',
              type: 'dictation',
              audio: 'Failure to comply may result in termination.',
            },
            {
              id: 'e9',
              type: 'speak',
              phrase: 'Prompt payment would be greatly appreciated.',
              translation: 'Мы будем очень признательны за своевременную оплату.',
            },
            {
              id: 'e10',
              type: 'reading',
              title: 'The slow death of plain speaking',
              passage:
                "Last week I received an email informing me that \"the implementation of the proposed restructuring will necessitate a reassessment of departmental resource allocation.\" After three readings, I believe it meant that somebody was going to lose a desk. I may be wrong. That is rather the point.\n\nThere is a theory that people hide behind abstract nouns the way medieval knights hid behind visors. Nominalisation allows the author to remove the person from the sentence. Nobody decides; a decision is made. Nobody fails; there is a failure of process. The effect is a prose style so smooth and so passive that responsibility slides off it like rain from a window.\n\nTo be fair, formal language has legitimate uses. A legal contract cannot afford to sound casual, and a scientific report is right to put findings before personalities. The problem arises when we use the register of the contract to deliver the news of the redundancy. Readers sense the evasion at once. They may not know the word nominalisation, but they know when they are being managed.\n\nThe cure is not slang. Nobody wants a letter from the bank that says, \"Sorry, no can do.\" It is rather to ask, before pressing send, whether a human being would say this aloud to another human being. If the answer is no, restore the verb, restore the person, and say who is doing what to whom. The result will be shorter, warmer and, quite possibly, more honest.",
              questions: [
                {
                  prompt: 'What is the writer\'s main criticism?',
                  options: [
                    'Formal language should be banned.',
                    'Abstract, impersonal wording can disguise who is responsible.',
                    'Emails are too short.',
                    'Slang is better than formal English.',
                  ],
                  answer: 1,
                },
                {
                  prompt: 'What does the knights-and-visors comparison suggest?',
                  options: [
                    'Abstract nouns can work as a protective shield for the writer.',
                    'Medieval language was more precise.',
                    'Managers enjoy history.',
                    'Visors made knights dishonest.',
                  ],
                  answer: 0,
                },
                {
                  prompt: 'What tone does the writer adopt?',
                  options: ['Wry and gently critical', 'Furious and personal', 'Dry and purely academic', 'Nostalgic and sad'],
                  answer: 0,
                },
              ],
            },
          ],
          summary: [
            'Номинализация (decide → decision) делает речь формальной и безличной, но избыток номинализаций утяжеляет текст.',
            'Выбирай регистр по читателю: find out / ascertain, put up with / tolerate, sort out / resolve.',
            'Не смешивай регистры в одном тексте и возвращай глагол, если фраза трудно читается вслух.',
          ],
        },
      ],
    },
    {
      id: 'c2-u2',
      title: 'Nuance',
      description: 'Идиомы и фразовые глаголы, смягчение высказываний и тонкие оттенки значения.',
      lessons: [
        {
          id: 'c2-u2-l1',
          title: 'Idioms and idiomatic phrasal verbs',
          topic: 'Idioms and phrasal verbs',
          theory:
            "**Идиома** — устойчивое выражение, значение которого нельзя вывести из отдельных слов: bite the bullet не про пули, а про «стиснуть зубы и сделать неприятное». **Идиоматический фразовый глагол** (fall through, brush off, come across) тоже работает как единое целое.\n\nКак учить идиомы так, чтобы они работали:\n- **Учи в предложениях**, а не списками. Идиома живёт в контексте: We'll have to play it by ear = у нас нет плана, будем действовать по обстановке.\n- **Следи за формой.** Многие идиомы застыли: нельзя «bite a bullet» или «at a face value». Артикли и предлоги меняют смысл.\n- **Различай регистр.** Burn the midnight oil звучит литературно, а a bit of a long shot — разговорно. Cross that bridge when we come to it подойдёт и в переговорах, и в чате.\n- **Не пересаливай.** Две идиомы в абзаце — украшение, пять — карикатура. Носители часто используют идиому как подмигивание: «ты же понимаешь, о чём я».\n\n**Фразовые глаголы с идиоматическим значением:**\n- fall through — сорваться (о сделке, планах)\n- brush off / brush aside — отмахнуться\n- come across — наткнуться; произвести впечатление\n- play down — преуменьшать\n- drum up — собрать, привлечь (поддержку)\n- wind up — оказаться, закончить\n\n**Разделяемость:** у переходных фразовых глаголов существительное можно поставить в середину (brush the criticism off), а местоимение обязательно: brush it off.\n\nПереводить идиомы буквально нельзя, ищи функциональный эквивалент: at face value — «за чистую монету».",
          examples: [
            ["He's been burning the midnight oil to meet the deadline.", 'Он засиживается допоздна, чтобы успеть к сроку.'],
            ["Don't take it at face value; there's more to the story.", 'Не принимай это за чистую монету, там есть подробности.'],
            ['The negotiations fell through at the last minute.', 'Переговоры сорвались в последнюю минуту.'],
            ['She brushed off the criticism with a shrug.', 'Она отмахнулась от критики пожатием плеч.'],
            ["It's a bit of a long shot, but it might work.", 'Затея маловероятная, но может сработать.'],
            ["We have no schedule, so we'll just play it by ear.", 'У нас нет расписания, будем действовать по обстановке.'],
          ],
          vocab: [
            { word: 'to burn the midnight oil', translation: 'работать допоздна', example: 'The whole team burned the midnight oil before the launch.' },
            { word: 'at face value', translation: 'за чистую монету', example: 'I would not take his promises at face value.' },
            { word: 'to fall through', translation: 'сорваться, не состояться', example: 'Our holiday plans fell through when the airline went bust.' },
            { word: 'to brush off', translation: 'отмахнуться', example: 'He brushed off every offer of help.' },
            { word: 'a long shot', translation: 'маловероятная затея', example: 'Applying for the job was a long shot, but she got it.' },
            { word: 'to play it by ear', translation: 'действовать по обстановке', example: "I haven't planned the evening; let's play it by ear." },
            { word: 'to bite the bullet', translation: 'стиснуть зубы и сделать', example: 'I finally bit the bullet and booked the dentist.' },
            { word: 'to drum up support', translation: 'заручиться поддержкой', example: 'She spent weeks drumming up support for the campaign.' },
          ],
          exercises: [
            {
              id: 'e1',
              type: 'choice',
              prompt: 'The deal looked certain, but at the last moment it ___.',
              options: ['fell through', 'fell over', 'fell for', 'fell back'],
              answer: 0,
              explanation: 'Fall through = сорваться, не состояться.',
            },
            {
              id: 'e2',
              type: 'choice',
              prompt: 'If you take a claim "with a pinch of salt", you ___.',
              options: ['believe it completely', 'doubt it somewhat', 'find it delicious', 'ignore it rudely'],
              answer: 1,
            },
            {
              id: 'e3',
              type: 'gap',
              prompt: "I know it's unpleasant, but we'll just have to bite the ___.",
              answers: ['bullet'],
              hint: 'идиома: «стиснуть зубы»',
            },
            {
              id: 'e4',
              type: 'gap',
              prompt: 'She brushed ___ his apology and walked away.',
              answers: ['off', 'aside'],
              hint: 'отмахнуться',
            },
            {
              id: 'e5',
              type: 'order',
              prompt: 'Собери предложение.',
              answer: 'Nobody knew the schedule so we played it by ear.',
              distractors: ['play', 'plays'],
            },
            {
              id: 'e6',
              type: 'match',
              prompt: 'Сопоставь идиомы с переводом.',
              pairs: [
                ['a long shot', 'маловероятная затея'],
                ['burn the midnight oil', 'работать допоздна'],
                ['at face value', 'за чистую монету'],
                ['the elephant in the room', 'очевидная, но замалчиваемая проблема'],
                ['on the fence', 'не определившийся'],
              ],
            },
            {
              id: 'e7',
              type: 'listen',
              audio:
                "How did the pitch go? Honestly, it was touch and go. The projector died, so I had to wing it. Brave. Foolhardy, more like. But the client loved the improvisation, and we got the contract by the skin of our teeth.",
              prompt: 'How does the speaker feel about the pitch in hindsight?',
              options: [
                'Relieved, but aware it was risky',
                'Proud that everything went to plan',
                'Angry with the client',
                'Embarrassed about losing the contract',
              ],
              answer: 0,
            },
            {
              id: 'e8',
              type: 'dictation',
              audio: "We'll cross that bridge when we come to it.",
            },
            {
              id: 'e9',
              type: 'speak',
              phrase: "That's easier said than done.",
              translation: 'Легко сказать, да трудно сделать.',
            },
            {
              id: 'e10',
              type: 'reading',
              title: "My grandmother's proverbs",
              passage:
                "My grandmother learnt English at fifty, mostly from the radio, and she collected idioms the way other people collect stamps. She never quite mastered them. She would announce that it was \"raining cats and dogs\" and then, a minute later, that we should \"not look a gift horse in the mouth\" about a perfectly ordinary umbrella. We loved her for it, even as we winced.\n\nIt took me years to understand why she clung to them. For her, an idiom was not decoration; it was proof of belonging. To say that someone was \"on the fence\" or that a plan had \"fallen through\" meant she had crossed a border that no grammar book could help her cross. The grammar was easy. The music was hard.\n\nI think of her whenever I teach advanced students, who are often a little too keen on idioms. They arrive with lists, and they scatter phrases through their essays like confetti. I tell them what nobody told her: that an idiom is a pinch of spice, not the meal, and that the best ones go unnoticed because they fit so naturally. Yet I never want to dampen the instinct. Behind every misplaced proverb there is someone who wants to sound like the people around them.\n\nShe died last winter. At the funeral someone said that she had left us in good hands. My grandmother would have been delighted, though she would certainly have said we were \"out of the woods.\"",
              questions: [
                {
                  prompt: 'Why did the grandmother collect idioms?',
                  options: [
                    'She had to pass an exam.',
                    'They made her feel she belonged in the language.',
                    'She wanted to teach them.',
                    'She disliked grammar books.',
                  ],
                  answer: 1,
                },
                {
                  prompt: 'What does "the grammar was easy. The music was hard" imply?',
                  options: [
                    'She disliked music.',
                    'Mastering rhythm and natural usage is harder than learning rules.',
                    'She was good at grammar tests.',
                    'Idioms have no grammar.',
                  ],
                  answer: 1,
                },
                {
                  prompt: "What is the writer's attitude towards her grandmother's mistakes?",
                  options: ['Embarrassed and critical', 'Affectionate and amused', 'Indifferent', 'Resentful'],
                  answer: 1,
                },
              ],
            },
          ],
          summary: [
            'Идиомы учи в целых предложениях и не меняй их форму: bite the bullet, at face value.',
            'Идиоматические фразовые глаголы (fall through, brush off, drum up) работают как единое целое; местоимение ставится в середину: brush it off.',
            'Одна-две идиомы на абзац — украшение; больше — перебор.',
          ],
        },
        {
          id: 'c2-u2-l2',
          title: 'Hedging, softening and connotation',
          topic: 'Hedging and connotation',
          theory:
            "**Hedging** (хеджирование) — смягчение утверждений, чтобы не звучать слишком категорично, особенно в споре, науке и вежливом общении. По-русски это «кажется», «пожалуй», «в некоторой степени». В английском такие приёмы обязательны для делового и академического тона.\n\nКак смягчать:\n- **Вводные глаголы:** It would seem / appear that…, This suggests that…\n- **Модальные и наречия:** may, might, arguably, somewhat, to some extent, rather, fairly.\n- **Отрицательное смягчение:** That's not entirely accurate (вместо That's wrong), I'm not convinced that…\n- **Вежливые просьбы:** I was wondering whether you might…, Would you mind if…\n- **Вводные формулы:** With respect, …, If I may, …, To be fair, …\n\n**Коннотация** — эмоциональная окраска слова. Слова могут иметь одно значение, но разный оттенок:\n- thrifty (бережливый, одобрительно) vs. stingy (скупой, осуждающе)\n- assertive (уверенный, настойчивый) vs. pushy (навязчивый)\n- slim (стройный) vs. skinny (худой, неприятно)\n- curious (любознательный) vs. nosy (любопытный не в меру)\n\nСуществует ещё **эвфемизм** — мягкое слово вместо резкого: passed away вместо died, between jobs вместо unemployed.\n\n**Практический совет.** Прежде чем сказать нечто резкое, подбери смягчитель; прежде чем использовать эмоциональное слово, проверь его коннотацию в словаре примеров. Ошибка в оттенке может превратить комплимент в оскорбление.\n\nНо не перестарайся: цепочка из трёх смягчителей подряд (It might perhaps seem somewhat…) звучит неуверенно и утомляет.",
          examples: [
            ['It would appear that the figures are somewhat optimistic.', 'Похоже, цифры несколько оптимистичны.'],
            ['I was wondering whether you might have a moment to look at this.', 'Не найдётся ли у вас минутки взглянуть на это?'],
            ["With respect, I'm not convinced that's entirely accurate.", 'При всём уважении, я не уверен, что это совсем верно.'],
            ['She is assertive, whereas he is merely pushy.', 'Она напориста в хорошем смысле, а он просто навязчив.'],
            ['The proposal is, to a certain extent, flawed.', 'Предложение в некоторой степени несовершенно.'],
            ["He's thrifty; his brother is plain stingy.", 'Он бережлив, а его брат просто скуп.'],
          ],
          vocab: [
            { word: 'tentative', translation: 'предварительный, осторожный', example: 'We reached a tentative agreement, subject to approval.' },
            { word: 'arguably', translation: 'можно утверждать', example: 'It is arguably the best film of the decade.' },
            { word: 'somewhat', translation: 'несколько, отчасти', example: 'The results were somewhat disappointing.' },
            { word: 'assertive', translation: 'уверенный, настойчивый', example: 'Being assertive is not the same as being aggressive.' },
            { word: 'pushy', translation: 'навязчивый, напористый (неодобрительно)', example: 'The salesman was so pushy that we left the shop.' },
            { word: 'thrifty', translation: 'бережливый', example: 'My grandmother was thrifty and never wasted food.' },
            { word: 'stingy', translation: 'скупой', example: 'He is too stingy to leave a tip.' },
            { word: 'connotation', translation: 'коннотация, оттенок значения', example: 'The word "cheap" has a negative connotation in this context.' },
            { word: 'euphemism', translation: 'эвфемизм', example: '"Let go" is a common euphemism for "dismissed".' },
          ],
          exercises: [
            {
              id: 'e1',
              type: 'choice',
              prompt: 'Which is the most tactful way to disagree with a colleague?',
              options: [
                "That's wrong.",
                "I'm not entirely convinced that's the whole picture.",
                'You clearly have not read the report.',
                'Nobody agrees with you.',
              ],
              answer: 1,
              explanation: 'Отрицание плюс смягчитель (not entirely convinced) оставляет собеседнику возможность сохранить лицо.',
            },
            {
              id: 'e2',
              type: 'choice',
              prompt: 'Which word carries the most negative connotation?',
              options: ['slender', 'skinny', 'slim', 'lean'],
              answer: 1,
              explanation: 'Skinny обычно подразумевает «слишком худой» и звучит неодобрительно.',
            },
            {
              id: 'e3',
              type: 'gap',
              prompt: 'It would ___ that the deadline has been missed.',
              answers: ['seem', 'appear'],
              hint: 'вводный глагол-смягчитель',
            },
            {
              id: 'e4',
              type: 'gap',
              prompt: "I'm not ___ sure that I agree with that conclusion.",
              answers: ['entirely', 'quite', 'totally', 'completely', 'fully', 'altogether', 'wholly'],
              hint: 'смягчение: «не совсем»',
            },
            {
              id: 'e5',
              type: 'order',
              prompt: 'Собери предложение.',
              answer: 'I was wondering whether you could possibly lend me a hand.',
              distractors: ['wonder', 'can'],
            },
            {
              id: 'e6',
              type: 'match',
              prompt: 'Сопоставь слова с оттенком значения.',
              pairs: [
                ['thrifty', 'бережливый (одобрительно)'],
                ['stingy', 'скупой (осуждающе)'],
                ['assertive', 'настойчивый (одобрительно)'],
                ['pushy', 'навязчивый (неодобрительно)'],
                ['arguably', 'можно утверждать'],
              ],
            },
            {
              id: 'e7',
              type: 'listen',
              audio:
                "Thanks for the draft. It's a solid start, and the second section is arguably the strongest. I did wonder whether the introduction might be a touch long, though. Perhaps we could trim it a little? Otherwise, I'd say it's nearly there.",
              prompt: 'What does the manager really think about the introduction?',
              options: [
                'It should be shortened',
                'It is perfect as it is',
                'It should be rewritten completely',
                'It is the strongest part',
              ],
              answer: 0,
            },
            {
              id: 'e8',
              type: 'dictation',
              audio: 'It would seem that we may have misjudged him.',
            },
            {
              id: 'e9',
              type: 'speak',
              phrase: 'With respect, I see it rather differently.',
              translation: 'При всём уважении, я вижу это несколько иначе.',
            },
            {
              id: 'e10',
              type: 'reading',
              title: 'The art of the soft no',
              passage:
                "The English are often accused of being unable to say no. That is not quite fair. They can say it perfectly well; they simply prefer to do so in a code that outsiders find impossible to crack. \"That's an interesting idea\" often means that it will never be mentioned again. \"I'll bear it in mind\" means no. \"With the greatest respect\" means you are about to be told, firmly, that you are wrong.\n\nThe code is not designed to deceive. It is designed to protect the relationship while delivering unwelcome news. A flat refusal creates a loser; a hedged refusal lets everyone leave with their dignity. When a manager says that the report is \"somewhat ambitious\", she is not praising its ambition. She is giving you an opportunity to withdraw it without anyone having said the word failure.\n\nThere is, of course, a cost. Anyone who takes these phrases at face value can walk away believing that a plan has been approved when it has been quietly buried. Colleagues from more direct cultures sometimes feel they are being managed rather than informed. I have seen entire meetings end with each side certain that it had won.\n\nThe skill, then, is to be fluent in both directions. Learn to decode the gentle phrases, but also learn when clarity is kinder than courtesy. A sentence such as \"I'm afraid that won't be possible\" can be soft and still unambiguous. That, arguably, is the highest form of the art.",
              questions: [
                {
                  prompt: 'What does "I\'ll bear it in mind" usually mean in this context?',
                  options: ['Yes, definitely', 'No, politely', 'Maybe later', 'I did not hear you'],
                  answer: 1,
                },
                {
                  prompt: 'According to the writer, why is the code used?',
                  options: [
                    'To deceive colleagues',
                    'To protect the relationship while refusing',
                    'To save time',
                    'To sound more formal',
                  ],
                  answer: 1,
                },
                {
                  prompt: "What is the writer's final recommendation?",
                  options: [
                    'Always be blunt.',
                    'Avoid hedging entirely.',
                    'Combine softness with clarity.',
                    'Learn only the direct phrases.',
                  ],
                  answer: 2,
                },
              ],
            },
          ],
          summary: [
            'Смягчай категоричность: It would seem that…, not entirely, to some extent, arguably, I was wondering whether…',
            'Слова с близким значением могут иметь разную окраску: thrifty / stingy, assertive / pushy, slim / skinny.',
            'Не перестарайся со смягчителями: мягкий отказ всё равно должен быть понятным.',
          ],
        },
      ],
    },
  ],
};

export default course;
