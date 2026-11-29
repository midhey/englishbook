# Нужно от владельца

- [x] **DNS:** A-запись `english.midhey.ru` → `185.219.43.237` — работает, сертификат выпущен.
- [ ] **Проверить контент полного курса** (180 уроков, 68 статей; сгенерированы и проверены автоматически, но живой
  преподаватель или носитель увидит неточности быстрее). Что стоит посмотреть в первую очередь:
  - транскрипции (IPA, американский вариант) — в разных юнитах встречается и /ɔː/, и /ɑː/ в словах вроде walk, talk;
    хорошо бы привести к одному стандарту;
  - упражнения, где однозначность держится на подсказке (`hint`: «Present Simple», «форма get» и т.п.) — в основном B2–C1;
  - факты в текстах для чтения (Байкал, Эверест, Чили, Флеминг, цитата Фёрта и др.) — по памяти, без сверки с источниками;
  - темы «чуть раньше программы» в диалогах (can/Let's до юнита 7 A1, Past Perfect в B1 u10) — на понимание не влияют.
- [ ] **Британский или американский вариант.** Курс сделан на американском (написание и IPA). Если вы учите британскому —
  скажите, это решение можно поменять.
- [ ] **Ссылка из лендинга на приложение** — по желанию: кнопка «Бесплатный тренажёр» на vallexeng.ru.
- [ ] **Автоподстановка контекста в заявку.** Сейчас приложение ведёт на `https://vallexeng.ru/zapis/`, а уровень и
  слабые места пользователь копирует сам. Если лендинг научится читать параметры ссылки (например
  `/zapis/?level=B1&focus=listening`) и подставлять их в комментарий заявки или скрытое поле — приложение уже
  передаёт их в ссылке, больше ничего менять не нужно.
- [ ] **Тексты про репетитора** — все в `content/tutor.ts`. Проверить формулировки, особенно призывы к пробному уроку.
- [ ] **Отзывы в приложении** не показываются (взяли бы только с лендинга). Если хочется — разрешить перенести отзывы
  с vallexeng.ru или дать новые.
- [ ] **Фото Леры** для блока «о репетиторе» и сертификата — сейчас текстовый логотип «V».
- [ ] **Аналитика:** на лендинге её нет, в приложении стоит заглушка `track()`. Если подключите Метрику — добавить её в
  `src/lib/track.ts`.
- [ ] **Политика конфиденциальности** приложения написана по факту (всё в браузере). Юридически проверить.
- [ ] **Уроки «Кино» (48 фильмов, по 8 на уровень — последний юнит каждого уровня).** Проверить и решить:
  - **Что взято из открытых источников:** только факты о фильмах (год, режиссёр, имена героев, завязка сюжета, награды) —
    из статей англоязычной Википедии (лицензия CC BY-SA 4.0), пересказаны своими словами; ссылка и лицензия показаны
    в каждом уроке. **Не копировалось:** субтитры, сценарии, реплики и известные цитаты из фильмов, тексты Википедии
    дословно. Диалоги — новые сцены «в духе сюжета», «фразы в духе фильма» — общеупотребительные клише своими словами.
    Постеры, кадры и музыку не используем (защищены авторским правом).
  - **Источники (по урокам):**
    - **A1:** Toy Story — https://en.wikipedia.org/wiki/Toy_Story; The Lion King — https://en.wikipedia.org/wiki/The_Lion_King; Shrek — https://en.wikipedia.org/wiki/Shrek; Finding Nemo — https://en.wikipedia.org/wiki/Finding_Nemo; Cars — https://en.wikipedia.org/wiki/Cars_(film); Kung Fu Panda — https://en.wikipedia.org/wiki/Kung_Fu_Panda_(film); Up — https://en.wikipedia.org/wiki/Up_(2009_film); Frozen — https://en.wikipedia.org/wiki/Frozen_(2013_film)
    - **A2:** Home Alone — https://en.wikipedia.org/wiki/Home_Alone; Ratatouille — https://en.wikipedia.org/wiki/Ratatouille_(film); How to Train Your Dragon — https://en.wikipedia.org/wiki/How_to_Train_Your_Dragon_(2010_film); Paddington — https://en.wikipedia.org/wiki/Paddington_(film); Inside Out — https://en.wikipedia.org/wiki/Inside_Out_(2015_film); Zootopia — https://en.wikipedia.org/wiki/Zootopia; Moana — https://en.wikipedia.org/wiki/Moana_(2016_film); Coco — https://en.wikipedia.org/wiki/Coco_(2017_film)
    - **B1:** Back to the Future — https://en.wikipedia.org/wiki/Back_to_the_Future; Groundhog Day — https://en.wikipedia.org/wiki/Groundhog_Day_(film); Jurassic Park — https://en.wikipedia.org/wiki/Jurassic_Park_(film); Forrest Gump — https://en.wikipedia.org/wiki/Forrest_Gump; Harry Potter and the Philosopher's Stone — https://en.wikipedia.org/wiki/Harry_Potter_and_the_Philosopher%27s_Stone_(film); The Terminal — https://en.wikipedia.org/wiki/The_Terminal; The Devil Wears Prada — https://en.wikipedia.org/wiki/The_Devil_Wears_Prada_(film); The Pursuit of Happyness — https://en.wikipedia.org/wiki/The_Pursuit_of_Happyness
    - **B2:** Dead Poets Society — https://en.wikipedia.org/wiki/Dead_Poets_Society; The Shawshank Redemption — https://en.wikipedia.org/wiki/The_Shawshank_Redemption; Titanic — https://en.wikipedia.org/wiki/Titanic_(1997_film); Good Will Hunting — https://en.wikipedia.org/wiki/Good_Will_Hunting; The Truman Show — https://en.wikipedia.org/wiki/The_Truman_Show; Notting Hill — https://en.wikipedia.org/wiki/Notting_Hill_(film); Catch Me If You Can — https://en.wikipedia.org/wiki/Catch_Me_If_You_Can; The Martian — https://en.wikipedia.org/wiki/The_Martian_(film)
    - **C1:** The Godfather — https://en.wikipedia.org/wiki/The_Godfather; The Silence of the Lambs — https://en.wikipedia.org/wiki/The_Silence_of_the_Lambs_(film); Inception — https://en.wikipedia.org/wiki/Inception; The Social Network — https://en.wikipedia.org/wiki/The_Social_Network; The King's Speech — https://en.wikipedia.org/wiki/The_King%27s_Speech; Gone Girl — https://en.wikipedia.org/wiki/Gone_Girl_(film); Interstellar — https://en.wikipedia.org/wiki/Interstellar_(film); The Big Short — https://en.wikipedia.org/wiki/The_Big_Short_(film)
    - **C2:** Citizen Kane — https://en.wikipedia.org/wiki/Citizen_Kane; 12 Angry Men — https://en.wikipedia.org/wiki/12_Angry_Men_(1957_film); Amadeus — https://en.wikipedia.org/wiki/Amadeus_(film); No Country for Old Men — https://en.wikipedia.org/wiki/No_Country_for_Old_Men_(film); The Imitation Game — https://en.wikipedia.org/wiki/The_Imitation_Game; Spotlight — https://en.wikipedia.org/wiki/Spotlight_(film); Arrival — https://en.wikipedia.org/wiki/Arrival_(film); Oppenheimer — https://en.wikipedia.org/wiki/Oppenheimer_(film)
  - Несколько мелких деталей сюжета (например, кто из героев что делает в отдельной сцене) авторы уроков знали по
    фильмам, а не из Википедии; на неточности стоит посмотреть при проверке.
  - Транскрипции новых слов записаны по единому правилу (DECISIONS.md, «Кино»). Старые уроки местами ему противоречат:
    waterfall (a2-u6), awkward (b1-u11), ocean (a2-u4), uniform (b1-u5) — в старых уроках не правил.
  - Возрастной рейтинг: в C1–C2 есть триллеры (The Silence of the Lambs, Gone Girl, No Country for Old Men) — уроки без
    натуралистичных подробностей, но сами фильмы 18+. Если аудитория — школьники, их можно заменить.

## Английский для IT (2026-11-29)
- 48 уроков в 4 треках (`content/it/`), план — `content/it/SYLLABUS.md`. Желательно, чтобы их просмотрел практикующий
  специалист: термины, жаргон (PTAL, nit, LGTM) и рабочие ситуации написаны по общей практике международных команд,
  но в конкретных компаниях принято по-разному.
- Если репетитор ведёт занятия для айтишников (подготовка к собеседованиям, разговорный английский для работы) — это
  стоит указать в `content/tutor.ts` и, возможно, добавить предложение занятия на страницу `/it`. На лендинге такого
  факта нет, поэтому в приложении он не упоминается.
