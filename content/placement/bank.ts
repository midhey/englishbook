import type { PlacementQuestion } from '../schema';

const bank: PlacementQuestion[] = [
  {
    "id": "a1-gr-1",
    "level": "A1",
    "skill": "grammar",
    "prompt": "My sister ___ a nurse.",
    "options": [
      "is",
      "are",
      "am",
      "be"
    ],
    "answer": 0,
    "explanation": "С he/she/it в to be используется is."
  },
  {
    "id": "a1-gr-2",
    "level": "A1",
    "skill": "grammar",
    "prompt": "We ___ tea in the morning.",
    "options": [
      "drinks",
      "drink",
      "drinking",
      "are drink"
    ],
    "answer": 1,
    "explanation": "С we глагол в Present Simple без -s."
  },
  {
    "id": "a1-gr-3",
    "level": "A1",
    "skill": "grammar",
    "prompt": "___ you from Spain?",
    "options": [
      "Is",
      "Am",
      "Are",
      "Do"
    ],
    "answer": 2,
    "explanation": "С you в вопросе с to be нужно Are."
  },
  {
    "id": "a1-gr-4",
    "level": "A1",
    "skill": "grammar",
    "prompt": "There ___ two cats in the garden.",
    "options": [
      "is",
      "am",
      "be",
      "are"
    ],
    "answer": 3,
    "explanation": "Два кота — множественное число, значит there are."
  },
  {
    "id": "a1-vo-1",
    "level": "A1",
    "skill": "vocabulary",
    "prompt": "You sleep in a ___.",
    "options": [
      "spoon",
      "bed",
      "road",
      "river"
    ],
    "answer": 1,
    "explanation": "Спят в кровати — bed."
  },
  {
    "id": "a1-vo-2",
    "level": "A1",
    "skill": "vocabulary",
    "prompt": "Which word is a fruit?",
    "options": [
      "chair",
      "window",
      "apple",
      "pencil"
    ],
    "answer": 2,
    "explanation": "Apple — это яблоко, остальные слова — предметы."
  },
  {
    "id": "a1-vo-3",
    "level": "A1",
    "skill": "vocabulary",
    "prompt": "Monday, Tuesday, ___",
    "options": [
      "Winter",
      "Morning",
      "July",
      "Wednesday"
    ],
    "answer": 3,
    "explanation": "После вторника идёт среда — Wednesday."
  },
  {
    "id": "a1-vo-4",
    "level": "A1",
    "skill": "vocabulary",
    "prompt": "A person who teaches students at school is a ___.",
    "options": [
      "teacher",
      "doctor",
      "driver",
      "farmer"
    ],
    "answer": 0,
    "explanation": "Teacher — учитель."
  },
  {
    "id": "a1-re-1",
    "level": "A1",
    "skill": "reading",
    "prompt": "How does Tom go to work?",
    "passage": "My name is Tom. I live in a small apartment with my brother. Our apartment has two rooms and a kitchen. In the morning, I drink coffee and go to work by bus. My brother is a student. He walks to the university. We eat dinner together at seven o'clock.",
    "options": [
      "On foot",
      "By car",
      "By bus",
      "By bike"
    ],
    "answer": 2,
    "explanation": "В тексте сказано: «go to work by bus»."
  },
  {
    "id": "a1-re-2",
    "level": "A1",
    "skill": "reading",
    "prompt": "When is Anna's shop closed?",
    "passage": "Anna has a small shop near the park. It opens at nine o'clock and closes at six. She sells bread, milk and cakes. Her cakes are very good. Many children come after school to buy a cake. On Sundays the shop is closed, and Anna visits her mother.",
    "options": [
      "After six o'clock only",
      "On Saturdays",
      "Every morning",
      "On Sundays"
    ],
    "answer": 3,
    "explanation": "«On Sundays the shop is closed» — по воскресеньям."
  },
  {
    "id": "a1-re-3",
    "level": "A1",
    "skill": "reading",
    "prompt": "What does the writer have at the beach?",
    "passage": "Today is Saturday. It is sunny and warm, so we are at the beach. My father is reading a book. My mother is in the water. My little brother has an ice cream, and I have a red ball. We want to stay here until the evening.",
    "options": [
      "A red ball",
      "An ice cream",
      "A book",
      "A towel"
    ],
    "answer": 0,
    "explanation": "Автор говорит: «I have a red ball»; мороженое у брата."
  },
  {
    "id": "a1-re-4",
    "level": "A1",
    "skill": "reading",
    "prompt": "Where do the fish live?",
    "passage": "I have a dog and two fish. The dog's name is Max. He is brown and very big. He likes to run in the park every day. The fish are small and orange. They live in a glass bowl in my bedroom. I give them food every morning.",
    "options": [
      "In the park",
      "In a glass bowl in the bedroom",
      "In a big box in the kitchen",
      "In the garden"
    ],
    "answer": 1,
    "explanation": "Рыбки живут «in a glass bowl in my bedroom»."
  },
  {
    "id": "a1-li-1",
    "level": "A1",
    "skill": "listening",
    "prompt": "What is the phone number?",
    "audio": "My phone number is five, five, three, nine, one, two.",
    "options": [
      "553192",
      "535912",
      "553921",
      "553912"
    ],
    "answer": 3,
    "explanation": "Цифры звучат в порядке 5-5-3-9-1-2."
  },
  {
    "id": "a1-li-2",
    "level": "A1",
    "skill": "listening",
    "prompt": "When does the bus leave?",
    "audio": "The bus to the station leaves at half past eight.",
    "options": [
      "8:30",
      "8:15",
      "7:30",
      "9:30"
    ],
    "answer": 0,
    "explanation": "Half past eight — это половина девятого, 8:30."
  },
  {
    "id": "a1-li-3",
    "level": "A1",
    "skill": "listening",
    "prompt": "What does the person want to drink?",
    "audio": "I would like a cheese sandwich and an orange juice, please.",
    "options": [
      "Tea",
      "Orange juice",
      "Water",
      "Milk"
    ],
    "answer": 1,
    "explanation": "Человек просит an orange juice — апельсиновый сок."
  },
  {
    "id": "a1-li-4",
    "level": "A1",
    "skill": "listening",
    "prompt": "When does the boy play soccer?",
    "audio": "My brother is twelve years old and he plays soccer on Fridays.",
    "options": [
      "On Mondays",
      "On Sundays",
      "On Fridays",
      "Every day"
    ],
    "answer": 2,
    "explanation": "Прозвучало «on Fridays» — по пятницам."
  },
  {
    "id": "a2-gr-1",
    "level": "A2",
    "skill": "grammar",
    "prompt": "Yesterday we ___ to the movies after work.",
    "options": [
      "went",
      "go",
      "going",
      "goes"
    ],
    "answer": 0,
    "explanation": "Yesterday требует Past Simple; прошедшая форма go — went."
  },
  {
    "id": "a2-gr-2",
    "level": "A2",
    "skill": "grammar",
    "prompt": "This phone is ___ than my old one.",
    "options": [
      "more cheap",
      "cheaper",
      "cheap",
      "most cheap"
    ],
    "answer": 1,
    "explanation": "Короткое прилагательное: cheap — cheaper."
  },
  {
    "id": "a2-gr-3",
    "level": "A2",
    "skill": "grammar",
    "prompt": "He ___ watch TV last night because he was tired.",
    "options": [
      "doesn't",
      "wasn't",
      "didn't",
      "not"
    ],
    "answer": 2,
    "explanation": "Отрицание в Past Simple — didn't + глагол."
  },
  {
    "id": "a2-gr-4",
    "level": "A2",
    "skill": "grammar",
    "prompt": "I ___ visit my aunt this weekend. I've already bought the ticket.",
    "options": [
      "will to",
      "going to",
      "go to",
      "am going to"
    ],
    "answer": 3,
    "explanation": "Заранее принятое решение — be going to."
  },
  {
    "id": "a2-vo-1",
    "level": "A2",
    "skill": "vocabulary",
    "prompt": "Which word means 'not expensive'?",
    "options": [
      "heavy",
      "cheap",
      "quiet",
      "early"
    ],
    "answer": 1,
    "explanation": "Cheap — дешёвый, то есть не дорогой."
  },
  {
    "id": "a2-vo-2",
    "level": "A2",
    "skill": "vocabulary",
    "prompt": "I usually ___ the bus to work.",
    "options": [
      "make",
      "do",
      "take",
      "have"
    ],
    "answer": 2,
    "explanation": "Говорим take the bus — ехать на автобусе."
  },
  {
    "id": "a2-vo-3",
    "level": "A2",
    "skill": "vocabulary",
    "prompt": "The opposite of 'arrive' is ___.",
    "options": [
      "stay",
      "wait",
      "enter",
      "leave"
    ],
    "answer": 3,
    "explanation": "Arrive — прибыть, противоположное — leave (уехать)."
  },
  {
    "id": "a2-vo-4",
    "level": "A2",
    "skill": "vocabulary",
    "prompt": "A ___ is a place where you can borrow books.",
    "options": [
      "library",
      "bakery",
      "pharmacy",
      "gym"
    ],
    "answer": 0,
    "explanation": "Книги берут в библиотеке — library."
  },
  {
    "id": "a2-re-1",
    "level": "A2",
    "skill": "reading",
    "prompt": "Why can't Dana come to the party?",
    "passage": "Hi Sam, thanks for your message. I can't come to the party on Saturday because I have to visit my grandmother. She lives in another city, so I'm taking the early train. Why don't we meet on Sunday instead? We could have lunch in the park if the weather is nice. Let me know. Dana",
    "options": [
      "She is sick.",
      "She has to work.",
      "She is visiting her grandmother.",
      "She is going to the park."
    ],
    "answer": 2,
    "explanation": "Дана пишет, что должна навестить бабушку."
  },
  {
    "id": "a2-re-2",
    "level": "A2",
    "skill": "reading",
    "prompt": "What can people do while the library is closed?",
    "passage": "Greenfield Library will be closed next week because workers are painting the main hall. You can still return books in the box outside the door. The library opens again on Monday the 14th. Please do not leave books on the steps, because they can get wet if it rains.",
    "options": [
      "Borrow new books",
      "Read in the main hall",
      "Leave books on the steps",
      "Return books in a box outside"
    ],
    "answer": 3,
    "explanation": "Книги можно сдать в ящик у двери."
  },
  {
    "id": "a2-re-3",
    "level": "A2",
    "skill": "reading",
    "prompt": "How did Ben feel about the cows at first?",
    "passage": "Last summer Ben spent two weeks at a farm. He got up at six every day and helped to feed the animals. At first he was afraid of the cows, but soon he liked them. The food was simple but delicious. Ben is going back next year with his sister.",
    "options": [
      "He was afraid of them.",
      "He was angry with them.",
      "He was bored by them.",
      "He loved them at once."
    ],
    "answer": 0,
    "explanation": "At first he was afraid — сначала он боялся коров."
  },
  {
    "id": "a2-re-4",
    "level": "A2",
    "skill": "reading",
    "prompt": "What does Lena do after noon?",
    "passage": "Lena works in a bakery, so her day starts very early. She wakes up at four and cycles to work in the dark. By noon she is usually tired, and she goes home to sleep for two hours. In the evening she cooks dinner and phones her friends. She goes to bed at nine.",
    "options": [
      "She cycles to work.",
      "She sleeps for two hours.",
      "She phones her friends.",
      "She goes to bed at nine."
    ],
    "answer": 1,
    "explanation": "После полудня она идёт домой и спит два часа."
  },
  {
    "id": "a2-li-1",
    "level": "A2",
    "skill": "listening",
    "prompt": "Where should the traveler go?",
    "audio": "Excuse me, does this train stop at Brighton? No, you need the platform four train. It leaves in ten minutes.",
    "options": [
      "To platform ten",
      "To Brighton by bus",
      "Stay on this train",
      "To platform four"
    ],
    "answer": 3,
    "explanation": "Нужен поезд с платформы четыре."
  },
  {
    "id": "a2-li-2",
    "level": "A2",
    "skill": "listening",
    "prompt": "Why is the speaker late?",
    "audio": "I'm sorry I'm late. My bus was twenty minutes late, and then I couldn't find my keys.",
    "options": [
      "The bus came late.",
      "He missed the train.",
      "He woke up late.",
      "His car broke down."
    ],
    "answer": 0,
    "explanation": "Он говорит, что автобус опоздал."
  },
  {
    "id": "a2-li-3",
    "level": "A2",
    "skill": "listening",
    "prompt": "What did the speaker do on Sunday?",
    "audio": "Last weekend I painted my bedroom blue, and on Sunday I cooked lunch for my parents.",
    "options": [
      "Painted his bedroom",
      "Cooked lunch for his parents",
      "Visited friends",
      "Went shopping"
    ],
    "answer": 1,
    "explanation": "В воскресенье он готовил обед для родителей."
  },
  {
    "id": "a2-li-4",
    "level": "A2",
    "skill": "listening",
    "prompt": "Where is the shop?",
    "audio": "The shop is next to the bank, opposite the post office. It's closed on Mondays.",
    "options": [
      "Next to the post office",
      "Behind the bank",
      "Next to the bank",
      "Opposite the bank"
    ],
    "answer": 2,
    "explanation": "Магазин рядом с банком, а с почтой — напротив."
  },
  {
    "id": "b1-gr-1",
    "level": "B1",
    "skill": "grammar",
    "prompt": "She ___ in this town for ten years.",
    "options": [
      "has lived",
      "lived",
      "is living",
      "lives"
    ],
    "answer": 0,
    "explanation": "For ten years с действием, которое продолжается до сих пор, — Present Perfect."
  },
  {
    "id": "b1-gr-2",
    "level": "B1",
    "skill": "grammar",
    "prompt": "If it rains tomorrow, we ___ the picnic.",
    "options": [
      "would cancel",
      "will cancel",
      "cancel",
      "cancelled"
    ],
    "answer": 1,
    "explanation": "Реальное условие в будущем: if + Present Simple, will + глагол."
  },
  {
    "id": "b1-gr-3",
    "level": "B1",
    "skill": "grammar",
    "prompt": "If I had more free time, I ___ learn the piano.",
    "options": [
      "will",
      "had",
      "would",
      "can"
    ],
    "answer": 2,
    "explanation": "Нереальное условие в настоящем: if + Past Simple, would + глагол."
  },
  {
    "id": "b1-gr-4",
    "level": "B1",
    "skill": "grammar",
    "prompt": "When I called, she ___ dinner.",
    "options": [
      "cooked",
      "has cooked",
      "is cooking",
      "was cooking"
    ],
    "answer": 3,
    "explanation": "Действие было в процессе в момент звонка — Past Continuous."
  },
  {
    "id": "b1-vo-1",
    "level": "B1",
    "skill": "vocabulary",
    "prompt": "I'm not sure, but in my ___ the film was too long.",
    "options": [
      "idea",
      "opinion",
      "belief",
      "feeling"
    ],
    "answer": 1,
    "explanation": "Устойчивое выражение — in my opinion."
  },
  {
    "id": "b1-vo-2",
    "level": "B1",
    "skill": "vocabulary",
    "prompt": "Which word means 'very tired'?",
    "options": [
      "delighted",
      "curious",
      "exhausted",
      "generous"
    ],
    "answer": 2,
    "explanation": "Exhausted — измотанный, очень уставший."
  },
  {
    "id": "b1-vo-3",
    "level": "B1",
    "skill": "vocabulary",
    "prompt": "'He gave up smoking last year.' This means he ___ smoking.",
    "options": [
      "started",
      "continued",
      "reduced",
      "stopped"
    ],
    "answer": 3,
    "explanation": "Give up — бросить, перестать."
  },
  {
    "id": "b1-vo-4",
    "level": "B1",
    "skill": "vocabulary",
    "prompt": "She has a lot of ___ at work, so she often feels stressed.",
    "options": [
      "pressure",
      "pollution",
      "pleasure",
      "prize"
    ],
    "answer": 0,
    "explanation": "Pressure at work — давление, нагрузка на работе."
  },
  {
    "id": "b1-re-1",
    "level": "B1",
    "skill": "reading",
    "prompt": "What is the main idea of the text?",
    "passage": "Many people now work from home at least two days a week. Some say it saves time because they don't have to travel, and they can spend the money they save on other things. However, others miss talking to colleagues in person. Julia, who works for a travel agency, says she is more productive at home but sometimes feels lonely. Her company is now trying a new plan: everyone comes to the office on Wednesdays.",
    "options": [
      "Working from home is better for everyone.",
      "Offices will soon disappear.",
      "Working from home has both advantages and disadvantages.",
      "Travel agencies are losing money."
    ],
    "answer": 2,
    "explanation": "Текст показывает и плюсы, и минусы удалённой работы."
  },
  {
    "id": "b1-re-2",
    "level": "B1",
    "skill": "reading",
    "prompt": "When does Mark still use his car?",
    "passage": "When Mark's car broke down, he decided to cycle to work instead of buying a new one. The journey took longer at first, and he was exhausted after the first week. Now, three months later, he is much fitter, and he spends less money on gas and parking. He still takes the car when the weather is terrible, but he says he will probably never go back to driving every day.",
    "options": [
      "When he is exhausted",
      "When he needs to park",
      "When he is late for work",
      "When the weather is very bad"
    ],
    "answer": 3,
    "explanation": "Машину он берёт в ужасную погоду."
  },
  {
    "id": "b1-re-3",
    "level": "B1",
    "skill": "reading",
    "prompt": "What would make the writer stay at the hotel again?",
    "passage": "We stayed at the Harbour Inn for four nights. The room was clean and the view of the sea was wonderful, but the walls were so thin that we could hear our neighbors every night. Breakfast was good value, although the coffee was weak. The staff were helpful when we lost our room key. We would stay again if the hotel fixed the noise problem.",
    "options": [
      "Less noise from the neighboring rooms",
      "A better view of the sea",
      "Cheaper breakfast",
      "More helpful staff"
    ],
    "answer": 0,
    "explanation": "Автор вернулся бы, если бы решили проблему с шумом."
  },
  {
    "id": "b1-re-4",
    "level": "B1",
    "skill": "reading",
    "prompt": "What helped Ines most with her Italian?",
    "passage": "Ines started learning Italian two years ago. At first she studied only with a textbook, but she made little progress. Then a friend suggested she join a conversation club. Now she meets other learners every Thursday, and she has become much more confident. She still makes mistakes, but she no longer feels embarrassed about them. Next summer, she hopes to spend a month in Naples.",
    "options": [
      "Using only a textbook",
      "Speaking with other learners",
      "Spending a month in Naples",
      "Never making mistakes"
    ],
    "answer": 1,
    "explanation": "Прогресс пришёл после разговорного клуба."
  },
  {
    "id": "b1-li-1",
    "level": "B1",
    "skill": "listening",
    "prompt": "What does the man say about the party?",
    "audio": "Woman: Are you coming to Jack's party on Saturday? Man: I'd love to, but I have to work until late. Woman: What a pity. Maybe you can come for the last hour? Man: I'll try, but I can't promise.",
    "options": [
      "He has decided not to go.",
      "He is organizing it.",
      "He will go with the woman.",
      "He might arrive near the end."
    ],
    "answer": 3,
    "explanation": "«I'll try, but I can't promise» — он возможно придёт к концу."
  },
  {
    "id": "b1-li-2",
    "level": "B1",
    "skill": "listening",
    "prompt": "What is the man's problem?",
    "audio": "Man: Excuse me, I bought this jacket yesterday, but the zipper is broken. Woman: I'm sorry about that. Do you have the receipt? Man: Yes, here it is. Woman: Then I can offer you a new one or give you your money back.",
    "options": [
      "The zipper on his jacket is broken.",
      "He lost his receipt.",
      "The jacket is too small.",
      "He was charged twice."
    ],
    "answer": 0,
    "explanation": "Проблема в сломанной молнии на куртке."
  },
  {
    "id": "b1-li-3",
    "level": "B1",
    "skill": "listening",
    "prompt": "What did the man do in the afternoons on vacation?",
    "audio": "Woman: How was your vacation in Greece? Man: Great, although it was much hotter than I expected. Woman: Did you do any sightseeing? Man: Only in the mornings. In the afternoons it was too hot, so we just swam.",
    "options": [
      "He went sightseeing.",
      "He went swimming.",
      "He stayed in the hotel.",
      "He worked."
    ],
    "answer": 1,
    "explanation": "Днём было слишком жарко, и они просто плавали."
  },
  {
    "id": "b1-li-4",
    "level": "B1",
    "skill": "listening",
    "prompt": "What will the woman do tonight?",
    "audio": "Man: Shall we eat out tonight? Woman: I'd rather stay in. I've had a long day. Man: OK, I'll cook something simple. Woman: Thanks. If we have pasta, I'll make the salad.",
    "options": [
      "Cook the pasta",
      "Go to a restaurant",
      "Make a salad",
      "Order a pizza"
    ],
    "answer": 2,
    "explanation": "Женщина обещает сделать салат."
  },
  {
    "id": "b2-gr-1",
    "level": "B2",
    "skill": "grammar",
    "prompt": "The new bridge ___ by the end of next year.",
    "options": [
      "will have been completed",
      "will have completed",
      "will be completing",
      "would complete"
    ],
    "answer": 0,
    "explanation": "Пассив в Future Perfect: will have been + V3."
  },
  {
    "id": "b2-gr-2",
    "level": "B2",
    "skill": "grammar",
    "prompt": "She asked me where I ___ the previous weekend.",
    "options": [
      "have spent",
      "had spent",
      "would spend",
      "am spending"
    ],
    "answer": 1,
    "explanation": "В косвенной речи после прошедшего времени — Past Perfect."
  },
  {
    "id": "b2-gr-3",
    "level": "B2",
    "skill": "grammar",
    "prompt": "If she ___ the instructions carefully, she wouldn't have made such a mess.",
    "options": [
      "read",
      "has read",
      "had read",
      "would read"
    ],
    "answer": 2,
    "explanation": "Третье условное: if + Past Perfect, would have + V3."
  },
  {
    "id": "b2-gr-4",
    "level": "B2",
    "skill": "grammar",
    "prompt": "I wish I ___ so much money on that car; now I can't afford a vacation.",
    "options": [
      "didn't spend",
      "haven't spent",
      "wouldn't spend",
      "hadn't spent"
    ],
    "answer": 3,
    "explanation": "Сожаление о прошлом — wish + Past Perfect."
  },
  {
    "id": "b2-vo-1",
    "level": "B2",
    "skill": "vocabulary",
    "prompt": "The company has launched a campaign to ___ awareness of climate change.",
    "options": [
      "rise",
      "raise",
      "lift",
      "grow"
    ],
    "answer": 1,
    "explanation": "Устойчивое сочетание — raise awareness."
  },
  {
    "id": "b2-vo-2",
    "level": "B2",
    "skill": "vocabulary",
    "prompt": "Which word is closest in meaning to 'reluctant'?",
    "options": [
      "eager",
      "doubtful",
      "unwilling",
      "careless"
    ],
    "answer": 2,
    "explanation": "Reluctant — неохотный, то есть unwilling."
  },
  {
    "id": "b2-vo-3",
    "level": "B2",
    "skill": "vocabulary",
    "prompt": "She has a ___ understanding of the problem; she can see every detail.",
    "options": [
      "tough",
      "through",
      "rough",
      "thorough"
    ],
    "answer": 3,
    "explanation": "Thorough understanding — тщательное, глубокое понимание."
  },
  {
    "id": "b2-vo-4",
    "level": "B2",
    "skill": "vocabulary",
    "prompt": "I'm afraid we won't be able to ___ the deadline.",
    "options": [
      "meet",
      "keep",
      "catch",
      "reach"
    ],
    "answer": 0,
    "explanation": "Устойчивое сочетание — meet a deadline."
  },
  {
    "id": "b2-re-1",
    "level": "B2",
    "skill": "reading",
    "prompt": "Which statement best reflects the text?",
    "passage": "Urban beekeeping has become surprisingly popular in recent years. Supporters claim that city bees are healthier than their rural cousins because they are exposed to fewer pesticides and can feed on a wide variety of garden plants throughout the year. Critics, however, warn that there may not be enough flowers in cities to support so many hives, and that wild pollinators could end up starved of food. Scientists agree that more research is needed.",
    "options": [
      "Scientists have proved that city bees are healthier.",
      "Beekeeping in cities has been banned.",
      "People disagree about whether it helps or harms bees.",
      "Rural bees are in more danger than city bees."
    ],
    "answer": 2,
    "explanation": "Автор приводит мнения сторонников и критиков и говорит о нехватке данных."
  },
  {
    "id": "b2-re-2",
    "level": "B2",
    "skill": "reading",
    "prompt": "What does the restaurant owner's experience suggest?",
    "passage": "A number of companies that experimented with a four-day working week report unexpected results. Employees took fewer sick days, and productivity remained largely unchanged. Managers had feared that clients would be unhappy, yet complaints barely rose. Nonetheless, not every business found the change easy: a restaurant owner in the trial said that she simply could not cover every shift without hiring extra staff, which wiped out any savings.",
    "options": [
      "Clients dislike shorter weeks.",
      "Employees became less productive.",
      "Sick days increased.",
      "The scheme does not suit every kind of business."
    ],
    "answer": 3,
    "explanation": "Для ресторана схема не сработала, значит подходит не всем."
  },
  {
    "id": "b2-re-3",
    "level": "B2",
    "skill": "reading",
    "prompt": "According to the director, what mainly explains the museum's success?",
    "passage": "When the old railway station was converted into a museum, many locals were skeptical. They assumed it would attract few visitors and drain public funds. Three years on, the building draws around half a million people annually, and several cafés and shops have opened nearby. The director attributes the success less to the exhibits themselves than to the free admission on weekends, which brought in families who would never have considered a museum visit.",
    "options": [
      "Free entry on weekends",
      "The quality of the exhibits",
      "The new cafés nearby",
      "Support from local residents"
    ],
    "answer": 0,
    "explanation": "Директор называет причиной бесплатный вход по выходным."
  },
  {
    "id": "b2-re-4",
    "level": "B2",
    "skill": "reading",
    "prompt": "According to the passage, why do teenagers go to bed late?",
    "passage": "Researchers have long known that teenagers tend to fall asleep later than children or adults. Recent studies suggest this is not simply laziness but a shift in the body's internal clock during puberty. As a result, some schools that have moved their start time by an hour report better attendance and fewer accidents among students who drive. Critics argue, though, that later finishing times interfere with sports and part-time jobs.",
    "options": [
      "They are lazy.",
      "Their body clock changes.",
      "They have too much homework.",
      "They drive to school."
    ],
    "answer": 1,
    "explanation": "Причина — сдвиг внутренних часов в период взросления."
  },
  {
    "id": "b2-li-1",
    "level": "B2",
    "skill": "listening",
    "prompt": "Why was permission for the parking lot refused?",
    "audio": "Woman: I heard the council has refused permission for the new parking lot. Man: Yes, apparently residents complained it would increase traffic in the area. Woman: Well, I think it's a good decision. Man: Not for the shops, though. They say they'll lose customers.",
    "options": [
      "The shops complained.",
      "It was too expensive.",
      "There was not enough space.",
      "Residents were worried about traffic."
    ],
    "answer": 3,
    "explanation": "Жители жаловались, что вырастет трафик."
  },
  {
    "id": "b2-li-2",
    "level": "B2",
    "skill": "listening",
    "prompt": "What is the man's problem?",
    "audio": "Man: I was told that the flight had been canceled, so I booked a hotel. Then they announced it was only delayed. Woman: That's annoying. Did you get your money back? Man: They said I'd have to apply online, which takes weeks.",
    "options": [
      "He may wait a long time for a refund.",
      "The airline refused to refund him.",
      "He missed his flight.",
      "He couldn't find a hotel."
    ],
    "answer": 0,
    "explanation": "Возврат денег придётся ждать неделями."
  },
  {
    "id": "b2-li-3",
    "level": "B2",
    "skill": "listening",
    "prompt": "What did the manager refuse to do?",
    "audio": "The manager said that the figures would be published on Friday, but she warned that they might be disappointing. She added that, if sales didn't improve, the company would have to cut costs, although she refused to say whether jobs were at risk.",
    "options": [
      "Publish the figures on Friday",
      "Say whether jobs were at risk",
      "Discuss the sales",
      "Talk about the costs"
    ],
    "answer": 1,
    "explanation": "Она отказалась говорить, под угрозой ли рабочие места."
  },
  {
    "id": "b2-li-4",
    "level": "B2",
    "skill": "listening",
    "prompt": "How does the man feel about the job offer?",
    "audio": "Woman: You look pleased with yourself. Man: I've just been offered a promotion, but it would mean relocating to Leeds. Woman: Will you take it? Man: I'm torn. The salary is better, but I'd have to leave my friends behind.",
    "options": [
      "Delighted",
      "Angry",
      "Undecided",
      "Relieved"
    ],
    "answer": 2,
    "explanation": "«I'm torn» — он разрывается, не может решить."
  },
  {
    "id": "c1-gr-1",
    "level": "C1",
    "skill": "grammar",
    "prompt": "Not until the guests had left ___ the mess in the kitchen.",
    "options": [
      "did she notice",
      "she noticed",
      "she did notice",
      "had she noticed"
    ],
    "answer": 0,
    "explanation": "После Not until нужна инверсия: did she notice."
  },
  {
    "id": "c1-gr-2",
    "level": "C1",
    "skill": "grammar",
    "prompt": "Had I known about the delay, I ___ earlier.",
    "options": [
      "would leave",
      "would have left",
      "had left",
      "will have left"
    ],
    "answer": 1,
    "explanation": "Инверсия вместо if в третьем условном: would have + V3."
  },
  {
    "id": "c1-gr-3",
    "level": "C1",
    "skill": "grammar",
    "prompt": "If she weren't so stubborn, she ___ that job offer last month.",
    "options": [
      "would accept",
      "will accept",
      "would have accepted",
      "had accepted"
    ],
    "answer": 2,
    "explanation": "Смешанное условное: настоящее условие, прошедший результат."
  },
  {
    "id": "c1-gr-4",
    "level": "C1",
    "skill": "grammar",
    "prompt": "Rarely ___ such a gifted young pianist.",
    "options": [
      "I have heard",
      "do I have heard",
      "I heard",
      "have I heard"
    ],
    "answer": 3,
    "explanation": "После Rarely в начале предложения — инверсия: have I heard."
  },
  {
    "id": "c1-vo-1",
    "level": "C1",
    "skill": "vocabulary",
    "prompt": "The minister's remarks were deliberately ___, leaving journalists unsure of his position.",
    "options": [
      "explicit",
      "ambiguous",
      "blunt",
      "candid"
    ],
    "answer": 1,
    "explanation": "Ambiguous — двусмысленный, поэтому позиция осталась неясной."
  },
  {
    "id": "c1-vo-2",
    "level": "C1",
    "skill": "vocabulary",
    "prompt": "What does the idiom 'to beat around the bush' mean?",
    "options": [
      "To search a place carefully",
      "To behave aggressively",
      "To avoid talking directly about the main point",
      "To waste money"
    ],
    "answer": 2,
    "explanation": "Идиома означает ходить вокруг да около."
  },
  {
    "id": "c1-vo-3",
    "level": "C1",
    "skill": "vocabulary",
    "prompt": "The findings cast ___ on the reliability of the earlier study.",
    "options": [
      "mistrust",
      "hesitation",
      "uncertainty",
      "doubt"
    ],
    "answer": 3,
    "explanation": "Устойчивое сочетание — cast doubt on."
  },
  {
    "id": "c1-vo-4",
    "level": "C1",
    "skill": "vocabulary",
    "prompt": "She is very ___ about her achievements; you'd never guess she'd won three awards.",
    "options": [
      "unassuming",
      "ostentatious",
      "flamboyant",
      "belligerent"
    ],
    "answer": 0,
    "explanation": "Unassuming — скромный, не выставляющий себя напоказ."
  },
  {
    "id": "c1-re-1",
    "level": "C1",
    "skill": "reading",
    "prompt": "What does the writer suggest is lost when such words are translated?",
    "passage": "The notion that some words are 'untranslatable' is appealing, but translators tend to be skeptical. Admittedly, a term describing a specific feeling may require a whole sentence in another language. Yet that does not mean the idea cannot be conveyed; it merely means that the economy of the original is lost. What is often overlooked is that the pleasure of such words lies precisely in their compactness. A lengthy paraphrase may be accurate, but it rarely produces the same small jolt of recognition. In that sense, what is lost is not meaning but effect.",
    "options": [
      "The meaning rather than the impact",
      "The grammar of the original",
      "The impact rather than the meaning",
      "Nothing at all"
    ],
    "answer": 2,
    "explanation": "В конце автор прямо говорит: теряется эффект, а не смысл."
  },
  {
    "id": "c1-re-2",
    "level": "C1",
    "skill": "reading",
    "prompt": "What does the writer imply about the council's statistics?",
    "passage": "When the last bank in the village closed, residents were told that everything could now be done online. For the elderly, this was hardly reassuring. Maureen, who is eighty-three, still waits in line at the post office counter, where she pays bills in cash rather than trust a website she barely understands. The council insists that digital services have widened access overall, citing a rise in online applications. What it does not mention is that the figures say nothing about those who have simply given up applying. Silence, in this case, is not the same as satisfaction.",
    "options": [
      "They are deliberately false.",
      "They prove the council is right.",
      "They are about the elderly only.",
      "They do not show the whole picture."
    ],
    "answer": 3,
    "explanation": "Цифры не учитывают тех, кто перестал подавать заявки."
  },
  {
    "id": "c1-re-3",
    "level": "C1",
    "skill": "reading",
    "prompt": "What is the writer's attitude to the architect's explanation?",
    "passage": "The architect's earlier buildings were celebrated for their austerity; critics praised their refusal to flatter the eye. Her latest project, a concert hall, has divided opinion. Its undulating copper façade, some argue, betrays her principles, while others see it as a natural evolution. The architect herself is unperturbed. She maintains that restraint was never an end in itself, merely the means by which she approached problems that now demand different solutions. Whether this is genuine conviction or a convenient justification is, perhaps, a matter of taste. Only time will tell which reading the building itself encourages.",
    "options": [
      "Unsure whether it is sincere",
      "Fully convinced by it",
      "Openly hostile to it",
      "Indifferent to the project"
    ],
    "answer": 0,
    "explanation": "Автор оставляет открытым вопрос: убеждение это или удобное оправдание."
  },
  {
    "id": "c1-re-4",
    "level": "C1",
    "skill": "reading",
    "prompt": "What do the researchers conclude about the podcasts?",
    "passage": "A study of two hundred commuters found that those who listened to podcasts reported shorter journeys than those who sat in silence, even though their journeys were identical. The researchers were quick to point out that this proves nothing about the quality of the podcasts; engagement with almost any absorbing activity would probably have produced the same effect. What intrigued them more was that the perception persisted afterwards: participants remembered the commute as brief, and some even volunteered to repeat it. The study ran for six weeks, with the same routes and the same trains throughout.",
    "options": [
      "Podcasts are better than music.",
      "Any absorbing activity would probably have the same effect.",
      "Silence makes journeys longer.",
      "Podcasts improve memory."
    ],
    "answer": 1,
    "explanation": "Исследователи считают, что эффект даст любое увлекательное занятие."
  },
  {
    "id": "c1-li-1",
    "level": "C1",
    "skill": "listening",
    "prompt": "What was wrong with the presentation?",
    "audio": "I wouldn't say the presentation was a disaster, exactly. The slides were fine and the figures were sound. It's just that he read every line aloud, and by the second half, half the room was checking their phones.",
    "options": [
      "The figures were wrong.",
      "The slides were unclear.",
      "It was far too short.",
      "The delivery was tedious."
    ],
    "answer": 3,
    "explanation": "Слайды и цифры были в порядке, скучной была подача."
  },
  {
    "id": "c1-li-2",
    "level": "C1",
    "skill": "listening",
    "prompt": "What does the woman imply about her?",
    "audio": "Man: Do you think she'll take the job? Woman: Well, she hasn't exactly jumped at the chance. She keeps saying the salary is generous, but then she changes the subject whenever the commute comes up.",
    "options": [
      "The commute is probably putting her off.",
      "The salary is too low.",
      "She has already refused it.",
      "She is delighted with the offer."
    ],
    "answer": 0,
    "explanation": "Она меняет тему, когда речь о дороге, значит дорога смущает."
  },
  {
    "id": "c1-li-3",
    "level": "C1",
    "skill": "listening",
    "prompt": "Why doesn't the woman want to circulate the report yet?",
    "audio": "Man: I'm afraid the report is a little thin. Woman: I know. I had hoped to include the survey data, but the department only sent it this morning. Man: Could we circulate it as it is and add the data later? Woman: I'd rather not. It would look sloppy.",
    "options": [
      "The survey data is wrong.",
      "It would look unprofessional.",
      "The man has not approved it.",
      "It is too long."
    ],
    "answer": 1,
    "explanation": "Sloppy — небрежно, отчёт выглядел бы непрофессионально."
  },
  {
    "id": "c1-li-4",
    "level": "C1",
    "skill": "listening",
    "prompt": "What is the woman's main complaint?",
    "audio": "Woman: He's been late three times this week. Man: To be fair, the trains have been dreadful. Woman: Perhaps, but he's the only one who hasn't apologized.",
    "options": [
      "The trains are unreliable.",
      "He has been rude to her.",
      "He has not apologized.",
      "He left work early."
    ],
    "answer": 2,
    "explanation": "Её главная претензия — он не извинился."
  },
  {
    "id": "c2-gr-1",
    "level": "C2",
    "skill": "grammar",
    "prompt": "Scarcely ___ the door when the alarm went off.",
    "options": [
      "had she closed",
      "she had closed",
      "did she close",
      "she closed"
    ],
    "answer": 0,
    "explanation": "После Scarcely — инверсия с Past Perfect: had she closed."
  },
  {
    "id": "c2-gr-2",
    "level": "C2",
    "skill": "grammar",
    "prompt": "I'd sooner you ___ the matter with anyone else.",
    "options": [
      "don't discuss",
      "didn't discuss",
      "wouldn't discuss",
      "haven't discussed"
    ],
    "answer": 1,
    "explanation": "Would sooner + подлежащее требует Past Simple (didn't discuss)."
  },
  {
    "id": "c2-gr-3",
    "level": "C2",
    "skill": "grammar",
    "prompt": "___ the force of the blast that windows shattered a mile away.",
    "options": [
      "So was",
      "Such had",
      "Such was",
      "That was"
    ],
    "answer": 2,
    "explanation": "Конструкция Such was ... that ... — инверсия с such."
  },
  {
    "id": "c2-gr-4",
    "level": "C2",
    "skill": "grammar",
    "prompt": "Were it not for her timely intervention, the whole deal ___ long ago.",
    "options": [
      "would collapse",
      "had collapsed",
      "will have collapsed",
      "would have collapsed"
    ],
    "answer": 3,
    "explanation": "Were it not for = if it had not been for; результат — would have + V3."
  },
  {
    "id": "c2-vo-1",
    "level": "C2",
    "skill": "vocabulary",
    "prompt": "A person who is excessively eager to please those in power is ___.",
    "options": [
      "taciturn",
      "obsequious",
      "magnanimous",
      "ebullient"
    ],
    "answer": 1,
    "explanation": "Obsequious — подобострастный, раболепный."
  },
  {
    "id": "c2-vo-2",
    "level": "C2",
    "skill": "vocabulary",
    "prompt": "To be 'hoist with one's own petard' means to be ___.",
    "options": [
      "rewarded for loyalty",
      "cheated by an ally",
      "harmed by one's own plan",
      "forced to retire"
    ],
    "answer": 2,
    "explanation": "Идиома означает пострадать от собственной уловки."
  },
  {
    "id": "c2-vo-3",
    "level": "C2",
    "skill": "vocabulary",
    "prompt": "His prose is dense and ___, though undeniably rewarding for the patient reader.",
    "options": [
      "lucid",
      "pithy",
      "succinct",
      "abstruse"
    ],
    "answer": 3,
    "explanation": "Abstruse — малопонятный, заумный; остальные слова значат ясный и краткий."
  },
  {
    "id": "c2-vo-4",
    "level": "C2",
    "skill": "vocabulary",
    "prompt": "Fame can be ___; one day you're a star, the next you're forgotten.",
    "options": [
      "ephemeral",
      "perennial",
      "tenacious",
      "indelible"
    ],
    "answer": 0,
    "explanation": "Ephemeral — недолговечный, мимолётный."
  },
  {
    "id": "c2-re-1",
    "level": "C2",
    "skill": "reading",
    "prompt": "What does the writer believe about the novel's ending?",
    "passage": "It is tempting to read the novel's famously abrupt ending as a failure of nerve. The narrator, after chapters of meticulous self-justification, simply stops mid-sentence. Yet the omission is surely the point: a man who has spent his life explaining himself is, at last, left without an explanation. Early reviewers, expecting resolution, were irritated; later critics have been kinder, some even suggesting that the book's real subject is not the narrator's guilt but the reader's appetite for closure. One need not go that far to concede that the ending is no accident.",
    "options": [
      "It shows the author ran out of ideas.",
      "It was added by the publisher.",
      "It is deliberate and meaningful.",
      "It makes the book less interesting."
    ],
    "answer": 2,
    "explanation": "Автор считает, что концовка задумана намеренно."
  },
  {
    "id": "c2-re-2",
    "level": "C2",
    "skill": "reading",
    "prompt": "What is the writer's view of the company's apology?",
    "passage": "The company's apology, issued only after the story had been picked up by three national newspapers, was a masterpiece of studied vagueness. Mistakes, it conceded, 'may have been made', and customers 'who felt inconvenienced' were thanked for their patience. Nowhere did it state what had happened, who was responsible, or how affected households would be compensated. Industry observers noted that such language is rarely accidental: legal advisers prize sentences that express regret without admitting liability. The result, however, was predictable. Far from defusing the controversy, the statement merely persuaded readers that there was more to hide.",
    "options": [
      "It was honest and generous.",
      "It was written too quickly.",
      "It satisfied the affected households.",
      "It avoided blame and backfired."
    ],
    "answer": 3,
    "explanation": "Извинение намеренно уклончиво и только усилило подозрения."
  },
  {
    "id": "c2-re-3",
    "level": "C2",
    "skill": "reading",
    "prompt": "What conclusion does the writer reach about the guilds?",
    "passage": "Historians used to portray the guilds as bastions of craftsmanship, jealously guarding standards for the public good. More recent scholarship paints a less flattering picture. Ostensibly protecting quality, the guilds also restricted entry to their trades, fixed prices and suppressed competition, much to the benefit of existing members. That is not to say the older view was wholly mistaken; the finest work of the period was, after all, produced under guild supervision. But the two accounts are not mutually exclusive, and the truth probably lies in the fact that self-interest and standards happened to coincide.",
    "options": [
      "They served their own interests and quality alike.",
      "They cared only about quality.",
      "They were harmful and produced poor work.",
      "Historians have always agreed about them."
    ],
    "answer": 0,
    "explanation": "Автор делает вывод: интересы гильдий и качество совпадали."
  },
  {
    "id": "c2-re-4",
    "level": "C2",
    "skill": "reading",
    "prompt": "What does the writer imply about the composer's remark to his pupil?",
    "passage": "In the final decades of his life, the composer destroyed far more than he published. Friends recalled bonfires of manuscripts in the garden, which he dismissed as 'housekeeping'. Scholars have long debated whether this was perfectionism or something closer to despair. The surviving letters offer little help, being characteristically oblique, but one remark, made to a pupil, is suggestive: that a work, once finished, 'no longer belongs to one's conscience'. It is not obvious whether he meant this as relief or reproach. Whatever the case, his surviving output is a small fraction of what he composed.",
    "options": [
      "It clearly shows he felt relieved.",
      "Its meaning is open to interpretation.",
      "It proves he was in despair.",
      "It shows he disliked his pupils."
    ],
    "answer": 1,
    "explanation": "Автор прямо говорит, что неясно: облегчение это или упрёк."
  },
  {
    "id": "c2-li-1",
    "level": "C2",
    "skill": "listening",
    "prompt": "What does the man imply about the colleague?",
    "audio": "Man: I wouldn't call it a resignation, exactly. He was invited to explore other opportunities, which, as we all know, is what one says when someone has been shown the door. Woman: So he was dismissed? Man: Let's just say nobody was surprised.",
    "options": [
      "He left for a better job.",
      "He was promoted.",
      "He was surprised by the decision.",
      "He was effectively pushed out."
    ],
    "answer": 3,
    "explanation": "Shown the door — выпроводили; его фактически вынудили уйти."
  },
  {
    "id": "c2-li-2",
    "level": "C2",
    "skill": "listening",
    "prompt": "What does the man mean by 'brave'?",
    "audio": "Woman: Her latest film has been described as brave. Man: In reviews, 'brave' is usually code for 'nobody will want to watch it'. Woman: That's a bit harsh. Man: Perhaps, but I notice the reviewers who use the word rarely recommend it.",
    "options": [
      "It is a polite way of saying it is unappealing.",
      "It is a sincere compliment.",
      "It means the film is violent.",
      "It means the film is expensive."
    ],
    "answer": 0,
    "explanation": "Мужчина считает «brave» вежливым эвфемизмом для «никто не захочет смотреть»."
  },
  {
    "id": "c2-li-3",
    "level": "C2",
    "skill": "listening",
    "prompt": "What is the speaker's attitude to the proposal?",
    "audio": "The proposal has much to recommend it, and I would be the last to dismiss it out of hand. However, I cannot help feeling that its authors have underestimated the cost, and, more to the point, the time it would take for any benefit to materialize.",
    "options": [
      "Entirely negative",
      "Positive, but with serious doubts",
      "Completely enthusiastic",
      "Uninterested"
    ],
    "answer": 1,
    "explanation": "Сначала похвала, затем серьёзные оговорки про цену и сроки."
  },
  {
    "id": "c2-li-4",
    "level": "C2",
    "skill": "listening",
    "prompt": "What does the man suggest about the chair's praise?",
    "audio": "Woman: Do you think the committee will back the plan? Man: Well, the chair praised it at length, which is usually the kiss of death. Woman: You mean she'll vote against it? Man: I mean she's already thinking about who to blame.",
    "options": [
      "It guarantees approval.",
      "It was entirely sincere.",
      "It is a bad sign for the plan.",
      "It was criticized by others."
    ],
    "answer": 2,
    "explanation": "Kiss of death — дурной знак: план, вероятно, провалится."
  }
];

export default bank;
