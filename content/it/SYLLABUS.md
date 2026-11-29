# Английский для IT: план раздела

4 трека × 4 юнита × 3 урока = **48 уроков**. Страница раздела — `/it`, уроки открываются тем же плеером, что и курс
(`/lesson/<id>`). Трек не привязан к уровню жёстко: `level` в `meta.ts` — рекомендуемый уровень, с которого трек
проходить комфортно. Уроки IT не входят в прогресс уровней A1–C2 и сертификаты, но дают XP, стрик и слова в словарь.

Файлы: `content/it/<track>/meta.ts`, юниты `content/it/<track>/it-<track>-uNN.ts`; id юнита `it-<track>-u<N>`,
урока `it-<track>-u<N>-l<M>`. Требования к уроку — как в основном курсе (`content/AUTHORING.md`) плюс 4–8 «готовых
фраз» (`phrases`) для работы. Ссылка `grammarRef` — только на существующую статью справочника (`content/grammar/`).

Формат: «урок — грамматический фокус — `grammarRef`».

## basics — IT-словарь и основы (A2–B1)

**u1. My job in IT. Моя работа**
1. Roles in a tech team — кто есть кто: developer, QA, PM, designer, DevOps — Present Simple — `present-simple`
2. My tech stack and tools — языки, фреймворки, инструменты; use / work with / be good at — `present-simple`
3. A day of a developer — офис, удалёнка, гибкий график, частотность — `adverbs-of-frequency`

**u2. Reading code aloud. Код вслух**
1. Symbols and brackets — скобки, фигурные скобки, подчёркивание, решётка, слэш, точка, «равно» — без грамматики, лексика
2. Naming things — camelCase, snake_case, variable, function, argument, return; как продиктовать имя переменной — `imperatives`
3. Numbers, versions and sizes — v2.3.1, 10 GB, 200 ms, 99.9%, «point», «oh», даты релизов — `prepositions-of-time`

**u3. Software, web and data. Железо, веб и данные**
1. Devices and setup — install, configure, update, restart, plug in; инструкции — `imperatives`
2. How the web works — browser, server, request, response, API, URL, domain — `present-simple`
3. Data and databases — table, row, column, query, backup, store; there is / there are — `there-is-there-are`

**u4. When something breaks. Когда что-то сломалось**
1. Describing a problem — it crashes, it doesn't load, it freezes; Present Continuous для «прямо сейчас» — `present-continuous`
2. Error messages and docs — not found, permission denied, timeout, deprecated, try again — `can-could`
3. Asking for help in chat — вежливые просьбы: Could you…, Can I ask…, Do you know… — `indirect-questions`

## team — Команда и созвоны (B1)

**u1. Daily stand-up. Дейли**
1. Yesterday, today, blockers — Past Simple / Present Continuous / going to — `past-simple`
2. Status updates — Present Perfect: I've finished, I haven't merged yet, almost done — `present-perfect`
3. Blockers and asking for help — I'm stuck on…, I'm waiting for…, could someone… — `modal-verbs`

**u2. Agile rituals. Планирование и ретро**
1. Sprint planning and estimates — will / might / should take, story points — `future-forms`
2. Retrospective — what went well, what could be better; should / could / let's — `modal-verbs`
3. Priorities and deadlines — scope, trade-off, push back; first conditional — `conditionals`

**u3. Video calls. Созвоны**
1. Starting a call — small talk, «you're on mute», «can you see my screen» — `present-continuous`
2. Clarifying and interrupting — Sorry to interrupt, Could you repeat…, Do you mean…? — `indirect-questions`
3. Agreeing, disagreeing, wrapping up — I see your point, but…; action items, summary — `linking-words`

**u4. Written communication. Переписка**
1. Chat messages — коротко и асинхронно; FYI, ASAP, EOD, WIP, PTAL — `imperatives`
2. Work emails — структура, вежливые просьбы, follow-up — `modal-verbs`
3. Tickets and user stories — As a user, I want…; acceptance criteria; should — `modal-verbs`

## code — Код, ревью и документация (B1–B2)

**u1. Bug reports. Баг-репорты**
1. Steps to reproduce — expected vs actual result; императив + Present Simple — `imperatives`
2. Describing bugs precisely — intermittent, regression, edge case, race condition; when / after / every time — `future-time-clauses`
3. Triage and severity — critical, blocker, workaround, affect; Present Perfect — `present-perfect`

**u2. Code review. Код-ревью**
1. Writing review comments — Could we…, What do you think about…, nit:, consider… — `modal-verbs`
2. Responding to review — Good catch, Fixed in…, I went with X because… — `past-simple`
3. Git and pull requests — branch, merge, rebase, conflict; commit message в повелительном наклонении — `imperatives`

**u3. Documentation. Документация**
1. README and instructions — prerequisites, install, run, make sure — `imperatives`
2. Explaining how it works — пассив: the request is sent, the data is stored — `passive-voice`
3. API docs and changelogs — parameter, returns, deprecated, breaking change; has been added — `passive-voice`

**u4. Architecture and production. Архитектура и прод**
1. Describing architecture — consists of, is responsible for, talks to; relative clauses — `relative-clauses`
2. Incidents and on-call — outage, roll back, mitigate; Past Continuous и Past Simple — `past-continuous`
3. Postmortems — root cause, timeline, action items; should have / could have — `modal-perfects`

## career — Карьера и собеседования (B1–B2)

**u1. CV and profile. Резюме**
1. Writing a CV — глаголы действия: built, led, migrated, reduced; Past Simple — `past-simple`
2. Tell me about yourself — рассказ о себе: опыт, стек, что ищу; Present Perfect — `present-perfect`
3. Achievements with numbers — increased by 30%, cut costs by half; сравнения — `comparatives`

**u2. Job interview. Собеседование**
1. Behavioral questions and STAR — situation, task, action, result; Past Simple / Past Continuous — `past-continuous`
2. Technical interview: thinking aloud — I'd start by…, if the input is…; второе условное — `conditionals`
3. Questions to the interviewer and the offer — косвенные вопросы, обсуждение оффера — `indirect-questions`

**u3. Demos and presentations. Демо и выступления**
1. Structuring a demo — signposting: First, let me show…, Moving on to… — `linking-words`
2. Proposals and trade-offs — on the one hand…, faster but more expensive; сравнения — `comparatives`
3. Handling questions — That's a good question; I'll get back to you; reported speech — `reported-speech`

**u4. Growing at work. Рост и коммуникация**
1. One-on-ones and feedback — давать и принимать фидбек, I'd suggest…, it would help if… — `modal-verbs`
2. Goals and promotion — I'd like to…, I'm planning to…, by next year I will have… — `future-continuous-perfect`
3. International teams and clients — часовые пояса, культурные различия, вежливость и small talk — `register`
