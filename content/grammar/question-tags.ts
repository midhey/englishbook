import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "question-tags",
  title: "Question tags: разделительные вопросы isn't it?, don't you? — правила",
  description: "Разделительные вопросы в английском (question tags): isn't it, don't you, aren't I. Как строить хвостик, интонация, особые случаи, ошибки и тест.",
  level: "B1",
  intro: "Разделительный вопрос (question tag) — это короткий «хвостик» в конце фразы, как русское «правда?», «да?», «не так ли?»: It's cold today, isn't it? Им проверяют информацию или просто поддерживают разговор. В русском хвостик всегда один, а в английском его собирают из вспомогательного глагола и местоимения — и он меняется вместе с предложением.",
  sections: [
    {
      heading: "Как построить хвостик",
      text: "Правило «плюс — минус»:\n\n- утверждение **+** → хвостик **с отрицанием**: You're Canadian, aren't you?\n- отрицание **−** → хвостик **без отрицания**: You aren't Canadian, are you?\n\nВ хвостике — **тот же вспомогательный или модальный глагол**, что в предложении (is, are, was, have, can, will…), и **местоимение**, а не имя: Kate is here, isn't she?\n\nОтрицательный хвостик всегда сокращённый: isn't it, don't you, can't they.",
      formula: [
        "Утверждение, + отрицательный хвостик?",
        "Отрицание, + положительный хвостик?",
        "Хвостик = вспомогательный глагол + местоимение",
      ],
      examples: [
        ["It's a beautiful day, isn't it?", "Чудесный день, правда?"],
        ["You haven't seen my glasses, have you?", "Ты не видел мои очки?"],
        ["Mark can swim, can't he?", "Марк ведь умеет плавать?"],
        ["They won't be late, will they?", "Они же не опоздают?"],
      ],
    },
    {
      heading: "Когда в предложении нет вспомогательного глагола",
      text: "В Present Simple и Past Simple вспомогательного глагола не видно, поэтому в хвостике появляется **do / does / did**.",
      formula: ["Present Simple → do / does", "Past Simple → did"],
      examples: [
        ["You like spicy food, don't you?", "Ты ведь любишь острое?"],
        ["Your brother works in a hospital, doesn't he?", "Твой брат работает в больнице, да?"],
        ["We met at Sara's wedding, didn't we?", "Мы же познакомились на свадьбе у Сары?"],
      ],
    },
    {
      heading: "Особые случаи",
      text: "- **I am** → **aren't I?** (не amn't I): I'm right, aren't I?\n- **Let's** → **shall we?**: Let's order pizza, shall we?\n- Повелительное наклонение → **will you? / would you? / can you?**: Close the window, will you?\n- **There is / are** → хвостик с there: There's a pharmacy nearby, isn't there?\n- **Nobody, nothing, never, hardly** делают предложение отрицательным, поэтому хвостик положительный: Nobody called, did they? (о людях — they). Nothing happened, did it?\n- **This / that** → it, **these / those** → they.",
      examples: [
        ["I'm on the list, aren't I?", "Я же есть в списке?"],
        ["Let's take a break, shall we?", "Давай сделаем перерыв, а?"],
        ["Pass me the salt, would you?", "Передай мне соль, пожалуйста."],
        ["You never eat meat, do you?", "Ты ведь никогда не ешь мясо?"],
        ["Nobody noticed, did they?", "Никто же не заметил?"],
      ],
    },
    {
      heading: "Интонация и ответы",
      text: "Смысл хвостика зависит от интонации:\n\n- **голос вниз** ↘ — ты почти уверен и ждёшь согласия: «правда же?»;\n- **голос вверх** ↗ — ты действительно сомневаешься и спрашиваешь.\n\nОтвечают по факту, а не по форме вопроса: You don't eat meat, do you? — **No, I don't** (не ем) или **Yes, I do** (ем). Русское «Да, не ем» в английском превращается в No.",
      examples: [
        ["— You aren't busy, are you? — No, I'm not.", "— Ты не занят? — Нет, не занят."],
        ["— She didn't call, did she? — Yes, she did. This morning.", "— Она ведь не звонила? — Звонила, утром."],
        ["That was amazing, wasn't it?", "Это было потрясающе, правда?"],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "You live in Boston, isn't it?",
      right: "You live in Boston, don't you?",
      note: "Универсального хвостика вроде русского «не так ли?» нет: он строится из вспомогательного глагола предложения (здесь do).",
    },
    {
      wrong: "Anna is your cousin, isn't Anna?",
      right: "Anna is your cousin, isn't she?",
      note: "В хвостике всегда местоимение, а не имя.",
    },
    {
      wrong: "You don't know him, don't you?",
      right: "You don't know him, do you?",
      note: "Если предложение отрицательное, хвостик положительный.",
    },
    {
      wrong: "I'm late, amn't I?",
      right: "I'm late, aren't I?",
      note: "Для I am хвостик особый — aren't I.",
    },
    {
      wrong: "— You don't smoke, do you? — Yes, I don't.",
      right: "— You don't smoke, do you? — No, I don't.",
      note: "В ответе yes всегда с утверждением, no — с отрицанием, независимо от формы вопроса.",
    },
  ],
  quiz: [
    {
      prompt: "You speak German, ___?",
      options: ["don't you", "aren't you", "do you", "isn't it"],
      answer: 0,
      explanation: "Present Simple с утверждением: хвостик с do в отрицательной форме — don't you.",
    },
    {
      prompt: "Tina wasn't at the meeting, ___?",
      options: ["wasn't she", "was she", "did she", "was Tina"],
      answer: 1,
      explanation: "Отрицательное предложение с was — положительный хвостик was she.",
    },
    {
      prompt: "Your parents have visited Rome, ___?",
      options: ["didn't they", "haven't they", "don't they", "have they"],
      answer: 1,
      explanation: "Вспомогательный глагол have в утвердительном предложении — haven't they.",
    },
    {
      prompt: "I'm invited to the party, ___?",
      options: ["amn't I", "am not I", "aren't I", "don't I"],
      answer: 2,
      explanation: "Особый случай: I am → aren't I.",
    },
    {
      prompt: "Let's start the meeting, ___?",
      options: ["don't we", "shall we", "won't we", "let's we"],
      answer: 1,
      explanation: "После Let's хвостик — shall we.",
    },
    {
      prompt: "Nobody told you about the change, ___?",
      options: ["didn't they", "did they", "didn't he", "did nobody"],
      answer: 1,
      explanation: "Nobody делает предложение отрицательным, поэтому хвостик положительный; о людях — they.",
    },
    {
      prompt: "There's some milk in the fridge, ___?",
      options: ["isn't it", "isn't there", "is there", "aren't there"],
      answer: 1,
      explanation: "С оборотом there is хвостик тоже с there: isn't there.",
    },
  ],
  related: ["to-be", "present-simple", "indirect-questions"],
};

export default article;
