import type { Unit } from '../../schema';

const unit: Unit = {
  id: "c2-u4",
  title: "Fine grammar. Тонкая грамматика",
  description: "Сослагательное наклонение, нереальное прошлое после as if и suppose, абсолютные и причастные обороты.",
  lessons: [
    {
      id: "c2-u4-l1",
      title: "Subjunctive: insist that he be",
      topic: "Subjunctive",
      grammarRef: "subjunctive",
      theory: "**Сослагательное наклонение (subjunctive)** в английском почти незаметно: это просто базовая форма глагола — без -s и без окончаний времени, а be остаётся be для всех лиц. Русский здесь подсказывает: «Я настаиваю, **чтобы** он **пришёл**» — после «чтобы» стоит особая форма. В английском после слов требования тоже особая форма: I insist that he **come**.\n\n**Где встречается:**\n- после глаголов insist, demand, recommend, suggest, propose, request, require, urge, ask: The doctor recommended that she **rest** for a week;\n- после It is essential / vital / imperative / crucial that…: It is vital that every passenger **be** seated;\n- после существительных demand, recommendation, requirement that…\n\n**Формы.** Время главного глагола не влияет: They insisted that he **leave**. Отрицание — not прямо перед глаголом, без do: She asked that her name **not be** mentioned. Пассив — be + V3: We demand that the report **be published**.\n\n**Британский вариант:** should + глагол: They insisted that he **should leave**. В разговорной британской речи часто ставят обычное время, но в формальном тексте и в американском английском нужна базовая форма.\n\n**Застывшие формулы:** come what may, be that as it may, so be it, suffice it to say, if need be — их не изменяют.\n\n**Типичная ошибка:** suggest him to do, insist him to do — так нельзя. Правильно: I suggest that he take a taxi или I suggest taking a taxi; I insist that he come или I insist on his coming.",
      examples: [
        ["The committee insisted that the vote be postponed.", "Комитет настоял на том, чтобы голосование перенесли."],
        ["It is essential that every member receive a copy in advance.", "Очень важно, чтобы каждый участник заранее получил копию."],
        ["She asked that her name not be mentioned in the report.", "Она попросила не упоминать её имя в отчёте."],
        ["The lawyer recommended that we sign nothing until Monday.", "Юрист посоветовал ничего не подписывать до понедельника."],
        ["Come what may, the festival will go ahead.", "Что бы ни случилось, фестиваль состоится."],
        ["Suffice it to say, the dinner did not go well.", "Достаточно сказать, что ужин не удался."]
      ],
      vocab: [
        { word: "to stipulate", ipa: "/tə ˈstɪpjəleɪt/", translation: "оговаривать (условие), предусматривать", example: "The lease stipulates that pets be kept on a leash." },
        { word: "imperative", ipa: "/ɪmˈperətɪv/", translation: "крайне важный, обязательный", example: "It is imperative that the data be backed up daily." },
        { word: "mandatory", ipa: "/ˈmændətɔːri/", translation: "обязательный (по правилам)", example: "Attendance at the safety briefing is mandatory." },
        { word: "to waive", ipa: "/tə weɪv/", translation: "отменять (плату), отказываться (от права)", example: "The bank agreed to waive the fee." },
        { word: "compliance", ipa: "/kəmˈplaɪəns/", translation: "соблюдение (правил, требований)", example: "The inspectors checked the factory's compliance with the new rules." },
        { word: "provision", ipa: "/prəˈvɪʒn/", translation: "положение, пункт (договора, закона)", example: "One provision requires that the tenant give two months' notice." },
        { word: "to urge", ipa: "/tu ɜːrdʒ/", translation: "настоятельно призывать", example: "Doctors urge that patients not stop the treatment early." },
        { word: "binding", ipa: "/ˈbaɪndɪŋ/", translation: "обязывающий, имеющий силу", example: "The agreement is legally binding." },
        { word: "be that as it may", ipa: "/ˌbiː ˈðæt æz ɪt ˈmeɪ/", translation: "как бы то ни было", example: "Be that as it may, we still need a decision by Friday." },
        { word: "come what may", ipa: "/ˌkʌm ˈwʌt ˈmeɪ/", translation: "что бы ни случилось", example: "Come what may, I'll finish the marathon." },
        { word: "suffice it to say", ipa: "/səˈfaɪs ɪt tə ˈseɪ/", translation: "достаточно сказать", example: "Suffice it to say, he was not invited again." },
        { word: "if need be", ipa: "/ɪf ˈniːd biː/", translation: "если понадобится, при необходимости", example: "We can work over the weekend if need be." }
      ],
      dialogue: {
        title: "The elevator problem",
        context: "Собрание жильцов дома: председатель Маргарет и жилец Десмонд обсуждают ремонт лифта.",
        lines: [
          { speaker: "Margaret", text: "Thank you all for staying. The engineers have recommended that the elevator be shut down for two weeks.", translation: "Спасибо, что остались. Инженеры рекомендовали остановить лифт на две недели." },
          { speaker: "Desmond", text: "Two weeks? Some of us live on the ninth floor. I'd urge that the work be done in stages.", translation: "Две недели? Кое-кто из нас живёт на девятом этаже. Я бы настоятельно предложил делать работы поэтапно." },
          { speaker: "Margaret", text: "I understand. But the contract stipulates that the elevator not be used while repairs are under way.", translation: "Понимаю. Но в договоре оговорено, что лифтом нельзя пользоваться, пока идёт ремонт." },
          { speaker: "Desmond", text: "Be that as it may, it is essential that elderly residents get some help with their groceries.", translation: "Как бы то ни было, очень важно, чтобы пожилым жильцам помогали с продуктами." },
          { speaker: "Margaret", text: "Agreed. I propose that volunteers sign up for daily shifts.", translation: "Согласна. Предлагаю, чтобы добровольцы записались на ежедневные дежурства." },
          { speaker: "Desmond", text: "Count me in. And I'd ask that the management waive this month's maintenance fee.", translation: "Я в деле. И я бы попросил управляющую компанию отменить плату за обслуживание в этом месяце." },
          { speaker: "Margaret", text: "I'll raise it with them. If need be, we'll put it to a vote.", translation: "Подниму этот вопрос. Если понадобится, поставим на голосование." },
          { speaker: "Desmond", text: "Fair enough. Come what may, let's keep everyone informed.", translation: "Справедливо. Что бы ни случилось, давайте держать всех в курсе." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "It is vital that every passenger ___ seated before the doors close.",
          options: ["being", "be", "to be", "will be"],
          answer: 1,
          explanation: "После It is vital that… — сослагательное наклонение: базовая форма be для любого лица."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "She asked that her name ___ in the article.",
          options: ["not to be mentioned", "doesn't be mentioned", "not be mentioned", "be not mention"],
          answer: 2,
          explanation: "Отрицание в subjunctive — not перед базовой формой, без do и без to: not be mentioned."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Which sentence is correct?",
          options: ["I suggest him to take a taxi.", "I suggest to him take a taxi.", "I suggest he to take a taxi.", "I suggest that he take a taxi."],
          answer: 3,
          explanation: "После suggest нельзя сказать suggest him to do. Нужно suggest that + subjunctive (или suggest taking)."
        },
        {
          id: "e4",
          type: "choice",
          prompt: "The committee demanded that the report ___ by Friday.",
          options: ["be rewritten", "was rewriting", "to be rewritten", "rewrite"],
          answer: 0,
          explanation: "Отчёт не переписывает сам себя — нужен пассив в сослагательном: be rewritten. Прошедшее время demanded на форму не влияет."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "The contract stipulates that the tenant ___ the apartment in its original condition.",
          answers: ["leave", "should leave"],
          hint: "leave — сослагательное наклонение",
          explanation: "После stipulate that — базовая форма (leave) или британское should leave."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "Be that as it ___, the decision has already been made.",
          answers: ["may"],
          hint: "застывшая формула: «как бы то ни было»",
          explanation: "Be that as it may — устойчивое выражение, его не изменяют."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "It is essential that he not ___ told until the deal is signed.",
          answers: ["be"],
          hint: "to be, пассив",
          explanation: "It is essential that + subjunctive: базовая форма be для любого лица, not стоит перед ней — he not be told."
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Они настояли, чтобы встречу перенесли».",
          answer: "They insisted that the meeting be postponed.",
          distractors: ["is", "to"]
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери предложение: «Судья распорядился, чтобы документы вернули».",
          answer: "The judge ordered that the documents be returned.",
          distractors: ["were", "to"]
        },
        {
          id: "e10",
          type: "match",
          prompt: "Сопоставь застывшие формулы с переводом.",
          pairs: [
            ["Come what may", "Что бы ни случилось"],
            ["Suffice it to say", "Достаточно сказать"],
            ["If need be", "Если понадобится"],
            ["Be that as it may", "Как бы то ни было"],
            ["So be it", "Ну что ж, пусть так"]
          ]
        },
        {
          id: "e11",
          type: "listen",
          audio: "The board has recommended that the annual fee be waived for residents who moved in this year.",
          prompt: "Что рекомендовал совет?",
          options: ["Повысить взнос для новых жильцов", "Отменить ежегодный взнос для всех жильцов", "Перенести собрание на следующий год", "Отменить ежегодный взнос для тех, кто въехал в этом году"],
          answer: 3
        },
        {
          id: "e12",
          type: "dictation",
          audio: "It is vital that she be told at once."
        },
        {
          id: "e13",
          type: "speak",
          phrase: "The committee insists that the rule apply to everyone.",
          translation: "Комитет настаивает, чтобы правило касалось всех."
        },
        {
          id: "e14",
          type: "speak",
          phrase: "Suffice it to say, we will not be going back.",
          translation: "Достаточно сказать, что мы туда больше не вернёмся."
        },
        {
          id: "e15",
          type: "reading",
          title: "A quiet survivor",
          passage: "Every few years someone announces the death of the English subjunctive, and every few years it refuses to die. Open any American contract, school handbook or set of meeting minutes and you will find it hiding in plain sight: the landlord requires that the tenant give thirty days' notice; the board recommends that the policy be reviewed annually. Most readers never notice anything unusual, which is precisely why the form survives. It looks like an ordinary verb, only slightly old-fashioned.\n\nIn Britain the picture is more mixed. Many speakers prefer should (the board recommends that the policy should be reviewed), and in casual conversation plenty of people simply use the ordinary present tense. Yet even there the subjunctive has staged a quiet comeback, partly through the influence of American legal and business writing.\n\nThen there are the frozen phrases. Nobody thinks of come what may or be that as it may as grammar; they feel like idioms, learned whole. But they are fossils of a once productive system, as is the stubborn were in if I were you.\n\nFor a learner, the practical advice is simple. In formal writing, after verbs of demanding and recommending, use the bare form of the verb and put not directly in front of it. Suffice it to say, an examiner will notice.",
          questions: [
            {
              prompt: "Why, according to the author, has the subjunctive survived?",
              options: ["Because schools teach it as a separate tense", "Because it looks like an ordinary verb and rarely attracts attention", "Because British speakers use it more than Americans", "Because it is required in all spoken English"],
              answer: 1
            },
            {
              prompt: "What is said about British usage?",
              options: ["The subjunctive has completely disappeared", "It is identical to American usage", "Speakers often use should or the ordinary present instead", "Only lawyers use should"],
              answer: 2
            },
            {
              prompt: "What does the author call phrases like come what may?",
              options: ["Fossils of an older system", "Recent American borrowings", "Common grammar mistakes", "Examples of the should construction"],
              answer: 0
            }
          ]
        }
      ],
      summary: [
        "После insist, demand, recommend, suggest и It is vital / essential that… ставь базовую форму глагола: that he come, that she be told.",
        "Отрицание — not перед глаголом без do: that it not be used. Британский вариант — should + глагол.",
        "Нельзя suggest him to do: только suggest that he do или suggest doing.",
        "Формулы come what may, be that as it may, suffice it to say, if need be не изменяются."
      ]
    },
    {
      id: "c2-u4-l2",
      title: "As if, as though, suppose: the unreal past",
      topic: "Unreal past",
      grammarRef: "unreal-past",
      theory: "После **as if / as though** («как будто»), **suppose / supposing / what if** («а что если», «допустим») и **imagine** английский сдвигает время назад, чтобы показать нереальность. В русском «как будто» время не меняется: «Он ведёт себя так, будто он здесь хозяин». В английском: He acts as if he **were** the owner — но он не хозяин.\n\n**Реально или нет?**\n- Вероятно, правда → обычное время: It looks as if it's going to rain (тучи, дождь скорее всего будет). She sounds as if she has a cold.\n- Нереально сейчас → Past Simple: He talks as if he **knew** everything (а он не знает). Для be — were для всех лиц, в разговоре допустимо was.\n- Нереально о прошлом → Past Perfect: She looked as if she **had seen** a ghost.\n\nВремя главного глагола на выбор не влияет: He looks / looked as if he **hadn't slept** for days.\n\n**Suppose / supposing / what if:**\n- + Present — реальная возможность: Suppose it rains — what then?\n- + Past — гипотеза: Supposing you **lost** your passport, what would you do?\n- + Past Perfect — о прошлом: What if he **had told** the truth?\n\n**Разговорное «As if!»** — «Ага, как же!», «Ещё чего!».\n\n**Типичная ошибка:** переносить русскую логику и говорить He talks as if he is the boss, когда он точно не начальник. Для нереального сдвигай время: as if he were the boss. И не путай like и as if: в разговоре like встречается (It looks like it's going to rain), но в формальной речи нужно as if.",
      examples: [
        ["He talks as if he were the one in charge.", "Он говорит так, будто это он здесь главный."],
        ["It looks as if the meeting is going to run late.", "Похоже, совещание затянется."],
        ["She looked as if she had seen a ghost.", "У неё был такой вид, будто она увидела привидение."],
        ["Supposing you lost your job tomorrow, what would you do?", "Допустим, ты завтра потеряешь работу — что будешь делать?"],
        ["What if she had said no?", "А что, если бы она отказалась?"],
        ["He shrugged, as though it didn't matter at all.", "Он пожал плечами, будто это совсем не важно."],
        ["'Will he apologize?' 'As if!'", "«Он извинится?» — «Ага, как же!»"]
      ],
      vocab: [
        { word: "nonchalant", ipa: "/ˌnɑːnʃəˈlɑːnt/", translation: "невозмутимый, беспечный", example: "She tried to look nonchalant, as if the prize meant nothing to her." },
        { word: "flustered", ipa: "/ˈflʌstərd/", translation: "взволнованный, растерявшийся", example: "He got flustered when the camera turned toward him." },
        { word: "to feign", ipa: "/tə feɪn/", translation: "изображать, симулировать", example: "She feigned surprise, as though she hadn't known about the party." },
        { word: "aloof", ipa: "/əˈluːf/", translation: "отстранённый, держащийся особняком", example: "The new manager seemed aloof at first." },
        { word: "smug", ipa: "/smʌɡ/", translation: "самодовольный", example: "He gave a smug smile, as if he had predicted everything." },
        { word: "sheepish", ipa: "/ˈʃiːpɪʃ/", translation: "смущённый, виноватый (на вид)", example: "He came back with a sheepish grin and no milk." },
        { word: "bewildered", ipa: "/bɪˈwɪldərd/", translation: "сбитый с толку, в полном недоумении", example: "The tourists looked bewildered by the subway map." },
        { word: "disheveled", ipa: "/dɪˈʃevəld/", translation: "растрёпанный, неопрятный", example: "He arrived disheveled, as though he had slept in his car." },
        { word: "composure", ipa: "/kəmˈpoʊʒər/", translation: "самообладание", example: "She lost her composure only once during the trial." },
        { word: "deadpan", ipa: "/ˈdedpæn/", translation: "с каменным лицом, невозмутимо (о шутке)", example: "His deadpan delivery made the joke even funnier." },
        { word: "conspicuous", ipa: "/kənˈspɪkjuəs/", translation: "заметный, бросающийся в глаза", example: "In his orange jacket, he was the most conspicuous person in the room." },
        { word: "to keep up appearances", ipa: "/tə ˌkiːp ʌp əˈpɪrənsɪz/", translation: "сохранять видимость (благополучия), держать марку", example: "They kept up appearances long after the business had failed." }
      ],
      dialogue: {
        title: "After the dinner party",
        context: "Инес и Каллум возвращаются домой после ужина у общих знакомых.",
        lines: [
          { speaker: "Inés", text: "Did you see Felix's face when the bill arrived? He looked as if he'd been hit by a truck.", translation: "Видел лицо Феликса, когда принесли счёт? Он выглядел так, будто его грузовик сбил." },
          { speaker: "Callum", text: "I did. And then he acted as though nothing had happened. Totally nonchalant.", translation: "Видел. А потом сделал вид, будто ничего не случилось. Сама невозмутимость." },
          { speaker: "Inés", text: "Classic Felix. He always talks as if he were a millionaire.", translation: "Феликс в своём репертуаре. Он всегда говорит так, будто он миллионер." },
          { speaker: "Callum", text: "Suppose he actually were one. Would you like him any better?", translation: "А допустим, он и правда миллионер. Он бы тебе больше нравился?" },
          { speaker: "Inés", text: "Honestly? No. It's the smug look I can't stand.", translation: "Честно? Нет. Меня бесит именно этот самодовольный вид." },
          { speaker: "Callum", text: "What if he'd just admitted he couldn't afford it?", translation: "А если бы он просто признался, что ему это не по карману?" },
          { speaker: "Inés", text: "Then I'd have offered to split it. Will he ever admit something like that?", translation: "Тогда я бы предложила поделить счёт. Он вообще когда-нибудь в таком признается?" },
          { speaker: "Callum", text: "As if! He'd much rather keep up appearances.", translation: "Ага, как же! Он скорее будет держать марку." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "He talks about the project as if he ___ it himself, but in fact he joined the team last week.",
          options: ["designs", "had designed", "has designed", "will design"],
          answer: 1,
          explanation: "Нереальное прошлое после as if: он не создавал проект, и речь о действии в прошлом → Past Perfect."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Look at those black clouds. It looks as if it ___ to pour.",
          options: ["were going", "had been going", "is going", "would be going"],
          answer: 2,
          explanation: "Дождь вполне вероятен, это не нереальность — поэтому обычное время: is going to."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Supposing you ___ a million dollars, what would you do with it?",
          options: ["won", "will win", "would win", "winning"],
          answer: 0,
          explanation: "Supposing + Past Simple — гипотеза о настоящем или будущем, во второй части would."
        },
        {
          id: "e4",
          type: "choice",
          prompt: "'Do you think she'll lend you her new car?' 'As if!' What does the second speaker mean?",
          options: ["Конечно, без вопросов", "Как будто да, но не уверен", "Если только завтра", "Ни за что, даже не надейся"],
          answer: 3,
          explanation: "Разговорное As if! — ироничное «Ага, как же!», то есть «этого точно не будет»."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "She looked as though she ___ for days.",
          answers: ["hadn't slept", "hadn't been sleeping"],
          hint: "not sleep — нереальное прошлое",
          explanation: "Отсутствие сна было раньше момента «выглядела» → Past Perfect (или Past Perfect Continuous)."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "He orders everyone around as if he ___ the manager, but he's just an intern.",
          answers: ["were", "was"],
          hint: "be — он на самом деле не менеджер",
          explanation: "Нереальное настоящее после as if: were (в разговорной речи допустимо was)."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "What ___ she had missed the train that day? We would never have met.",
          answers: ["if"],
          hint: "«а что, если бы…»",
          explanation: "What if + Past Perfect — гипотеза о прошлом."
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Она пожала плечами, будто это не имело значения».",
          answer: "She shrugged as though it didn't matter.",
          distractors: ["doesn't", "like"]
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери предложение: «Допустим, ты потеряешь ключи — что ты будешь делать?»",
          answer: "Supposing you lost your keys, what would you do?",
          distractors: ["will", "lose"]
        },
        {
          id: "e10",
          type: "match",
          prompt: "Сопоставь прилагательные с переводом.",
          pairs: [
            ["smug", "самодовольный"],
            ["sheepish", "виновато-смущённый"],
            ["aloof", "отстранённый, холодный"],
            ["flustered", "засуетившийся, растерявшийся"],
            ["bewildered", "в полном недоумении"]
          ]
        },
        {
          id: "e11",
          type: "listen",
          audio: "Tom walked into the meeting as though nothing had happened, although everyone had heard about his argument with the director.",
          prompt: "Как вёл себя Том?",
          options: ["Сразу извинился перед директором", "Не пришёл на совещание", "Делал вид, что ничего не случилось", "Рассказал всем о ссоре"],
          answer: 2
        },
        {
          id: "e12",
          type: "dictation",
          audio: "He looked as if he had just woken up.",
          alternatives: ["He looked as if he'd just woken up."]
        },
        {
          id: "e13",
          type: "speak",
          phrase: "She acts as if she were the only person in the room.",
          translation: "Она ведёт себя так, будто она одна в комнате."
        },
        {
          id: "e14",
          type: "speak",
          phrase: "What if we had never met?",
          translation: "А что, если бы мы никогда не встретились?"
        },
        {
          id: "e15",
          type: "reading",
          title: "The interview",
          passage: "Mara had rehearsed her answers so many times that she could have recited them in her sleep. Yet the moment she stepped into the glass-walled room, her mind went blank. Three interviewers sat behind a long table, and the one in the middle, a man with a silver beard, studied her as though she were a puzzle he had already solved.\n\nShe sat down and smiled, hoping she looked composed rather than terrified. 'Tell us about a time you failed,' the bearded man said. It was the one question she had not prepared for. For a second she considered inventing something harmless, as if failure were a minor inconvenience. Then she remembered her grandmother's advice: when in doubt, tell the truth.\n\nSo she told them about the company she had started at twenty-five, how it had collapsed within a year, and how she had spent months feeling as if she had let everyone down. The woman on the left stopped taking notes. The man with the beard leaned forward.\n\nWhen she finished, nobody spoke. Supposing she had ruined everything? Then the beard twitched, and she realized he was smiling. 'Finally,' he said, 'someone who doesn't talk as though she's never made a mistake.'\n\nTwo days later, the offer arrived.",
          questions: [
            {
              prompt: "How did the man in the middle look at Mara?",
              options: ["As if he were bored", "As if he recognized her from somewhere", "As if he already understood her completely", "As if he were angry with her"],
              answer: 2
            },
            {
              prompt: "Why did she decide to tell the truth?",
              options: ["She remembered her grandmother's advice", "The woman on the left asked her to", "She had prepared this story in advance", "She wanted to end the interview quickly"],
              answer: 0
            },
            {
              prompt: "What did the interviewer appreciate in her answer?",
              options: ["Her experience at a large company", "Her honesty about making mistakes", "Her confident, rehearsed delivery", "Her knowledge of the market"],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "As if / as though + обычное время — если это, вероятно, правда: It looks as if it's going to rain.",
        "Для нереального сдвигай время: as if he were / knew (сейчас), as if she had seen (раньше).",
        "Suppose / supposing / what if + Past — гипотеза, + Past Perfect — о прошлом: What if he had told the truth?",
        "As if! в разговоре значит «Ага, как же!»."
      ]
    },
    {
      id: "c2-u4-l3",
      title: "Absolute and participle constructions",
      topic: "Participle clauses",
      grammarRef: "participle-clauses",
      theory: "**Причастный оборот** сжимает придаточное: When she opened the door, she saw… → **Opening** the door, she saw… Русский аналог — деепричастный оборот («Открыв дверь, она увидела…»), и правило то же самое: у оборота и главной части **одно подлежащее**.\n\n**Формы:**\n- V-ing — одновременно: **Walking** home, I noticed the smoke.\n- Having + V3 — раньше: **Having signed** the contract, they celebrated.\n- V3 — пассивное значение: **Written** in a hurry, the report was full of errors.\n- Отрицание — not впереди: **Not knowing** what to say, he left.\n\n**Абсолютный оборот** имеет **своё подлежащее**, отличное от главного: **The work done**, we went home. **Her hands shaking**, she opened the envelope. **Weather permitting**, we'll start at dawn. С with он звучит естественнее в разговоре: **With prices rising**, people spend less. Прямого аналога в русском нет — переводим придаточным: «Когда работа была закончена…», «Если позволит погода…».\n\n**Устойчивые обороты**, где подлежащее не совпадает, считаются нормой: generally speaking, judging by, considering, given (that), all things considered, strictly speaking.\n\n**Типичная ошибка — «висячее» причастие:** Walking into the room, the smell hit me. Получается, что в комнату вошёл запах! Правильно: Walking into the room, I noticed the smell или As I walked into the room, the smell hit me. Это та же ошибка, что и в знаменитом чеховском «Подъезжая к сией станции… у меня слетела шляпа».",
      examples: [
        ["Having checked the forecast, we decided to leave before dawn.", "Посмотрев прогноз, мы решили выйти до рассвета."],
        ["Weather permitting, we'll reach the summit by noon.", "Если позволит погода, к полудню мы будем на вершине."],
        ["Her hands shaking, she opened the envelope.", "Дрожащими руками она вскрыла конверт."],
        ["The tents packed, the group set off along the ridge.", "Когда палатки были собраны, группа двинулась по гребню."],
        ["With the wind getting stronger, we had no choice but to turn back.", "Ветер усиливался, и нам ничего не оставалось, как повернуть назад."],
        ["Not knowing the area, he hired a local guide.", "Не зная местности, он нанял местного проводника."],
        ["All things considered, the trip was a success.", "В целом поездка удалась."]
      ],
      vocab: [
        { word: "summit", ipa: "/ˈsʌmɪt/", translation: "вершина (горы)", example: "Having reached the summit, they took a few photos and started down." },
        { word: "ascent", ipa: "/əˈsent/", translation: "подъём, восхождение", example: "The final ascent took four hours." },
        { word: "treacherous", ipa: "/ˈtretʃərəs/", translation: "коварный, опасный", example: "The path became treacherous after the rain." },
        { word: "drenched", ipa: "/drentʃt/", translation: "промокший насквозь", example: "Drenched to the skin, we finally reached the hut." },
        { word: "gusty", ipa: "/ˈɡʌsti/", translation: "порывистый (о ветре)", example: "Gusty winds made the crossing difficult." },
        { word: "ridge", ipa: "/rɪdʒ/", translation: "гребень, хребет", example: "We walked along the ridge for an hour." },
        { word: "foothills", ipa: "/ˈfʊthɪlz/", translation: "предгорья", example: "The village lies in the foothills of the mountains." },
        { word: "rations", ipa: "/ˈræʃənz/", translation: "паёк, запас еды", example: "Our rations running low, we had to turn back." },
        { word: "weather permitting", ipa: "/ˈweðər pərˈmɪtɪŋ/", translation: "если позволит погода", example: "Weather permitting, the boat will leave at nine." },
        { word: "all things considered", ipa: "/ˌɔːl ˈθɪŋz kənˈsɪdərd/", translation: "в целом, учитывая всё", example: "All things considered, it was a good season." },
        { word: "daunting", ipa: "/ˈdɔːntɪŋ/", translation: "пугающий, устрашающий (о задаче)", example: "Seen from below, the climb looked daunting." },
        { word: "relentless", ipa: "/rɪˈlentləs/", translation: "неослабевающий, беспощадный", example: "The relentless rain lasted three days." }
      ],
      dialogue: {
        title: "Day four: the ridge",
        context: "Запись из блога участницы горного похода.",
        lines: [
          { speaker: "", text: "Having slept barely three hours, we left camp at four in the morning.", translation: "Проспав едва три часа, мы вышли из лагеря в четыре утра." },
          { speaker: "", text: "The wind howling around us, we climbed the first section in silence.", translation: "Вокруг выл ветер, и первый участок мы прошли молча." },
          { speaker: "", text: "Reaching the ridge, Tomasz stopped and pointed at the clouds gathering in the west.", translation: "Выйдя на гребень, Томаш остановился и показал на тучи, собиравшиеся на западе." },
          { speaker: "", text: "Not wanting to take any chances, our guide made us rest and check the forecast.", translation: "Не желая рисковать, проводник велел нам отдохнуть и проверить прогноз." },
          { speaker: "", text: "The decision made, we turned back an hour short of the summit.", translation: "Решение было принято, и мы повернули назад за час до вершины." },
          { speaker: "", text: "Drenched and exhausted, we reached the hut just before the storm broke.", translation: "Промокшие и вымотанные, мы добрались до хижины прямо перед бурей." },
          { speaker: "", text: "All things considered, it was the right call. The mountain will still be there next year.", translation: "В общем, решение было верным. Гора и в следующем году никуда не денется." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Which sentence is correct?",
          options: ["Walking into the kitchen, something smelled burning.", "Walking into the kitchen, a smell of burning hit me.", "Walked into the kitchen, I smelled something burning.", "Walking into the kitchen, I smelled something burning."],
          answer: 3,
          explanation: "Подлежащее главной части (I) должно совпадать с тем, кто входил на кухню. В первых двух вариантах причастие «висит»."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "___ the instructions twice, she assembled the tent in ten minutes.",
          options: ["Having read", "Having been read", "Been reading", "To have read"],
          answer: 0,
          explanation: "Having + V3 — действие произошло раньше главного: сначала прочитала, потом собрала."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "___ in a hurry, the report contained several serious errors.",
          options: ["Writing", "Written", "Having written", "To write"],
          answer: 1,
          explanation: "Отчёт не писал сам себя — его написали: пассивное значение передаёт V3 (Written)."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Weather ___, the ferry will leave at seven.",
          answers: ["permitting"],
          hint: "«если позволит погода»",
          explanation: "Weather permitting — устойчивый абсолютный оборот."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "All things ___, I think we made the right choice.",
          answers: ["considered"],
          hint: "«учитывая всё»",
          explanation: "All things considered — «в целом, если всё учесть»."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "___ knowing anyone in the city, she felt lonely at first.",
          answers: ["not"],
          hint: "«Не зная никого…»",
          explanation: "Отрицание в причастном обороте — not перед причастием: Not knowing…"
        },
        {
          id: "e7",
          type: "gap",
          prompt: "The dishes ___, we finally sat down to talk.",
          answers: ["washed"],
          hint: "wash — абсолютный оборот с V3",
          explanation: "Абсолютный оборот: у него своё подлежащее (the dishes) и пассивное значение — washed."
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Голос её дрожал, когда она начала говорить».",
          answer: "Her voice trembling, she began to speak.",
          distractors: ["was", "trembled"]
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери предложение: «Опоздав на последний автобус, мы пошли домой пешком».",
          answer: "Having missed the last bus, we walked home.",
          distractors: ["had", "missing"]
        },
        {
          id: "e10",
          type: "match",
          prompt: "Сопоставь устойчивые обороты с переводом.",
          pairs: [
            ["Generally speaking", "Вообще говоря"],
            ["Judging by his tone", "Судя по его тону"],
            ["Strictly speaking", "Строго говоря"],
            ["Given the circumstances", "Учитывая обстоятельства"],
            ["Weather permitting", "Если позволит погода"]
          ]
        },
        {
          id: "e11",
          type: "listen",
          audio: "The bridge having been closed for repairs, the drivers had to take a long detour through the hills.",
          prompt: "Почему водителям пришлось ехать в объезд?",
          options: ["Дорогу размыло дождём", "Мост закрыли на ремонт", "В горах выпал снег", "На мосту произошла авария"],
          answer: 1
        },
        {
          id: "e12",
          type: "dictation",
          audio: "Weather permitting, we will reach the summit by noon."
        },
        {
          id: "e13",
          type: "speak",
          phrase: "Having said that, I still think we should go.",
          translation: "При этом я всё же думаю, что нам стоит пойти."
        },
        {
          id: "e14",
          type: "speak",
          phrase: "The decision made, there was no turning back.",
          translation: "Решение было принято — пути назад не было."
        },
        {
          id: "e15",
          type: "reading",
          title: "The last hundred meters",
          passage: "In the summer of a particularly wet year, a small team of surveyors set out to map the eastern ridge of a remote mountain range. Equipped with little more than compasses, notebooks and a week's rations, they expected the work to take ten days.\n\nThings went wrong almost at once. Heavy rain having washed away part of the trail, the team was forced to cut a new path through dense forest. Progress was painfully slow. Exhausted by the climb and drenched to the skin, two of the younger members wanted to turn back. The leader, a quiet woman named Ruth Ellery, persuaded them to continue, arguing that the weather could hardly get worse.\n\nShe was wrong. On the eighth day, the wind rising and the temperature dropping, they reached a narrow ridge just below the summit. Ellery went ahead alone, roped to a rock, to look at the final section. Returning half an hour later, she announced that it was impassable.\n\nJudging by her notes, the decision cost her a great deal. Strictly speaking, the survey was incomplete. Yet every member of the team came home, and the maps they drew, though missing the last hundred meters, were used by climbers for decades. All things considered, few expeditions of the time could claim as much.",
          questions: [
            {
              prompt: "Why did the team have to cut a new path?",
              options: ["The old trail led in the wrong direction", "Their leader wanted a shorter route", "Rain had destroyed part of the trail", "The forest had been cleared"],
              answer: 2
            },
            {
              prompt: "What did Ellery decide after looking at the final section?",
              options: ["That it could not be crossed", "That they should climb it at night", "That the younger members should go first", "That they needed more rations"],
              answer: 0
            },
            {
              prompt: "How does the author evaluate the expedition?",
              options: ["As a complete failure", "As fairly successful, given the conditions", "As reckless and badly planned", "As the most famous climb of its time"],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Причастный оборот: V-ing (одновременно), Having + V3 (раньше), V3 (пассив), Not + V-ing (отрицание).",
        "У обычного оборота и главной части одно подлежащее — иначе получается «висячее» причастие.",
        "Абсолютный оборот имеет своё подлежащее: The work done, we went home; Her hands shaking, she…",
        "Устойчивые обороты: weather permitting, all things considered, judging by, strictly speaking, generally speaking."
      ]
    }
  ]
};

export default unit;
