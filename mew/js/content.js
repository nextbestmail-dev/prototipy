/* MEW (My English Way) — содержание уровней.
   Каждый «секрет» — одно правило. В секрете три шага: заметь, попробуй, научи (друга котёнка).
   Секреты в двух ветках: track 'read' — чтение, track 'gram' — предложения.
   Порядок в списке задаёт, какой секрет кнопка «Играть» предложит следующим (ветки чередуются).
   Роли слов: who — кто, verb — действие, bridge — мостик am/is/are,
   obj — кого/что, what — какой, where — где, when — когда, help — помощник do, num — сколько, there — начало There, art — словечки a / an / the. */

window.CONTENT = {
  kittenName: 'Рыжик', // имя друга по умолчанию; дочка даёт своё при первой встрече.
  /* В текстах: {K} — имя друга, {он|она} — слово для котика или для кошечки. */

  roles: {
    who: 'кто',
    verb: 'действие',
    bridge: 'мостик',
    obj: 'кого / что',
    what: 'какой',
    where: 'где',
    when: 'когда',
    help: 'помощник',
    num: 'сколько',
    there: 'начало',
    art: 'a / the'
  },

  /* остановки «Повторение» между секретами: открываются, когда все секреты остановки пройдены целиком.
     В списке стоят сразу после последнего своего секрета. room: 'kitchen' — звёзды идут в счёт кухни. */
  reviews: [
    { id: 'read1', track: 'read', rules: ['e', 'cons', 'silent'] },
    { id: 'read2', track: 'read', rules: ['vowels', 'r', 'chameleons'] },
    { id: 'read3', track: 'read', rules: ['twovoices', 'tails', 'rebels'] },
    { id: 'gram1', track: 'gram', rules: ['order', 'be'] },
    { id: 'gram2', track: 'gram', rules: ['s', 'do', 'plural'], room: 'kitchen' },
    { id: 'gram3', track: 'gram', rules: ['there', 'now', 'articles'], room: 'kitchen' }
  ],

  steps: {
    clues: { title: 'Заметь', img: 'notice' },
    workshop: { title: 'Попробуй', img: 'try' },
    student: { title: '{Научи друга|Научи подругу}', short: 'Научи', img: 'student' }
  },

  rules: [
    /* ---------- Чтение. Волшебная e ---------- */
    {
      id: 'e',
      track: 'read',
      title: 'Волшебная e',
      sub: 'cap → cape',
      card: {
        title: 'Волшебная e',
        text: 'Если слово кончается на e, сама e молчит. Зато гласная перед ней звучит так, как она называется в алфавите.',
        list: [
          ['a', 'эй', 'cape'],
          ['i', 'ай', 'kite'],
          ['o', 'оу', 'hope'],
          ['u', 'ю', 'cube']
        ],
        examples: ['cap → cape', 'kit → kite', 'hop → hope', 'cub → cube']
      },
      steps: [
        {
          id: 'clues',
          intro: 'В английском есть буква, которая сама молчит, но меняет всё слово. Присмотрись — и найдёшь её.',
          tasks: [
            {
              type: 'pairs',
              prompt: 'Послушай пары слов. Нажми на каждое.',
              pairs: [['cap', 'cape'], ['kit', 'kite'], ['hop', 'hope'], ['cub', 'cube']],
              need: 4
            },
            {
              type: 'choice',
              prompt: 'Что изменилось, когда в конце появилась e?',
              words: ['cap', 'cape'],
              options: [
                { text: 'Гласная в середине зазвучала по-другому', ok: true, why: 'Точно. cap — «кэп», cape — «кейп». Буква та же, а звук другой.' },
                { text: 'В конце появился звук «е»', why: 'Послушай ещё раз: в конце cape никакого «е» нет.' },
                { text: 'Ничего не изменилось', why: 'Изменилось! Нажми на cap и cape и сравни.' }
              ]
            },
            {
              type: 'choice',
              prompt: 'А саму e в конце слышно?',
              words: ['kite', 'hope'],
              options: [
                { text: 'Нет, она молчит', ok: true, why: 'Да. Поэтому она и волшебная: сама молчит, а работает.' },
                { text: 'Да, она читается как «е»', why: 'Послушай kite: «кайт». Где там «е»?' }
              ]
            },
            {
              type: 'letters',
              prompt: 'Так эти буквы называются в алфавите. Нажми на каждую.',
              letters: [
                { l: 'A', say: 'A.', ru: 'эй' },
                { l: 'I', say: 'I.', ru: 'ай' },
                { l: 'O', say: 'O.', ru: 'оу' },
                { l: 'U', say: 'U.', ru: 'ю' }
              ],
              need: 4
            },
            {
              type: 'choice',
              prompt: 'Как звучит гласная в этих словах?',
              words: ['cape', 'kite', 'hope', 'cube'],
              options: [
                { text: 'Так же, как буква называется в алфавите', ok: true, why: 'Так и есть. С волшебной e гласная звучит «по имени»: a — эй, i — ай, o — оу, u — ю.' },
                { text: 'Коротко, как в cap и kit', why: 'Сравни kit и kite: в kite звук длиннее, «ай», как буква I.' }
              ]
            },
            { type: 'rule' },
            { type: 'listen', prompt: 'Проверим секрет. Какое слово ты слышишь?', say: 'pine', options: ['pin', 'pine'], answer: 'pine', review: true },
            { type: 'listen', prompt: 'Какое слово ты слышишь?', say: 'not', options: ['not', 'note'], answer: 'not', review: true },
            { type: 'listen', prompt: 'Какое слово ты слышишь?', say: 'cute', options: ['cut', 'cute'], answer: 'cute', review: true },
            { type: 'listen', prompt: 'Какое слово ты слышишь?', say: 'plane', options: ['plan', 'plane'], answer: 'plane', review: true }
          ]
        },
        {
          id: 'workshop',
          intro: 'Твой инструмент — волшебная e. Добавь её или убери, чтобы слово зазвучало как надо.',
          tasks: [
            { type: 'toggle', start: 'tap', target: 'tape', review: true },
            { type: 'toggle', start: 'kit', target: 'kite', review: true },
            { type: 'toggle', start: 'hate', target: 'hat', review: true },
            { type: 'toggle', start: 'hop', target: 'hope', review: true },
            { type: 'toggle', start: 'cube', target: 'cub', review: true },
            { type: 'toggle', start: 'fin', target: 'fine', review: true },
            { type: 'toggle', start: 'made', target: 'mad', review: true },
            { type: 'toggle', start: 'bit', target: 'bite', review: true }
          ]
        },
        {
          id: 'student',
          intro: '{K} ещё не знает секрета волшебной e. Послушай, как {он|она} читает, и скажи, {прав|права} ли {он|она}.',
          tasks: [
            { type: 'judge', word: 'kite', says: 'kit', ok: false, why: 'В конце e, значит i звучит «ай»: kite.' },
            { type: 'judge', word: 'hop', says: 'hop', ok: true, why: 'Да, я {прав|права}: e в конце нет, o звучит коротко.', review: true },
            { type: 'judge', word: 'cute', says: 'cut', ok: false, why: 'u с волшебной e звучит «ю»: cute.', review: true },
            { type: 'judge', word: 'cap', says: 'cape', ok: false, why: 'Тут я {перестарался|перестаралась}: e в конце нет, значит a звучит коротко — cap.', review: true },
            { type: 'judge', word: 'plane', says: 'plane', ok: true, why: 'Всё верно: e молчит, a звучит «эй».' },
            { type: 'judge', word: 'note', says: 'not', ok: false, why: 'o с волшебной e звучит «оу»: note.', review: true },
            { type: 'judge', word: 'fin', says: 'fine', ok: false, why: 'В слове fin нет e на конце, i звучит коротко.', review: true },
            { type: 'judge', word: 'tube', says: 'tube', ok: true, why: 'Правильно: u с волшебной e звучит «ю».' }
          ]
        }
      ]
    },

    /* ---------- Предложения. Место решает ---------- */
    {
      id: 'order',
      track: 'gram',
      title: 'Место решает',
      sub: 'Dog bites man',
      card: {
        title: 'Место решает',
        text: 'В русском роль слова показывают окончания: «кошкУ кусает собакА». Поэтому слова можно переставлять. В английском окончаний нет, и роль показывает место. Порядок всегда такой:',
        formula: [['кто', 'who'], ['действие', 'verb'], ['кого / что', 'obj'], ['где', 'where'], ['когда', 'when']],
        examples: ['The cat eats fish at home in the evening.']
      },
      steps: [
        {
          id: 'clues',
          intro: 'Почему по-русски слова можно переставлять как угодно, а по-английски нельзя? Разберёмся.',
          tasks: [
            {
              type: 'shuffle',
              prompt: 'Нажми «Переставить слова» и следи за картинкой.',
              lang: 'ru',
              variants: [
                { text: 'Собака кусает кошку', scene: ['🐶', 'кусает', '🐱'] },
                { text: 'Кошку кусает собака', scene: ['🐶', 'кусает', '🐱'], note: 'Слова переставили, а кусает всё равно собака. Её выдают окончания: собакА, кошкУ.' },
                { text: 'Кусает кошку собака', scene: ['🐶', 'кусает', '🐱'], note: 'И так тоже понятно. В русском слова можно расставить как угодно.' }
              ]
            },
            {
              type: 'shuffle',
              prompt: 'Теперь по-английски. Переставь слова и посмотри, что будет.',
              lang: 'en',
              variants: [
                { text: 'The dog bites the cat.', scene: ['🐶', 'кусает', '🐱'] },
                { text: 'The cat bites the dog.', scene: ['🐱', 'кусает', '🐶'], note: 'Ого! Слова те же, но теперь кошка кусает собаку.' }
              ]
            },
            {
              type: 'choice',
              prompt: 'Почему в английском смысл поменялся?',
              options: [
                { text: 'Окончаний нет, и кто кусает, показывает место', ok: true, why: 'Вот и весь секрет: кто стоит первым, тот и действует.' },
                { text: 'Слова dog и cat поменялись буквами', why: 'Буквы те же. Поменялось только место.' },
                { text: 'Английский — просто странный язык', why: 'Он не странный, у него просто другие правила. Подумай, что изменилось в предложении.' }
              ]
            },
            {
              type: 'choice',
              prompt: 'Кто кого видит?',
              sentence: 'The cat sees the girl.',
              options: [
                { scene: ['🐱', 'видит', '👧'], ok: true, why: 'Кошка стоит первой — значит, она и видит.' },
                { scene: ['👧', 'видит', '🐱'], why: 'Кто стоит первым? Тот и видит.' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'А теперь?',
              sentence: 'The girl sees the cat.',
              options: [
                { scene: ['🐱', 'видит', '👧'], why: 'Посмотри, кто стоит первым.' },
                { scene: ['👧', 'видит', '🐱'], ok: true, why: 'Девочка первая — она и видит.' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'Кто кого любит?',
              sentence: 'The kitten loves the dog.',
              options: [
                { scene: ['🐶', 'любит', '🐱'], why: 'Первым стоит kitten — котёнок.' },
                { scene: ['🐱', 'любит', '🐶'], ok: true, why: 'Котёнок первый — он и любит.' }
              ],
              review: true
            },
            { type: 'rule' },
            {
              type: 'build',
              prompt: 'Собери по-английски',
              ru: 'Кошка ест рыбу',
              blocks: [['fish', 'obj'], ['The cat', 'who'], ['eats', 'verb']],
              answer: ['The cat', 'eats', 'fish'],
              review: true
            },
            {
              type: 'build',
              prompt: 'Собери по-английски',
              ru: 'Рыбу ест кошка',
              blocks: [['eats', 'verb'], ['fish', 'obj'], ['The cat', 'who']],
              answer: ['The cat', 'eats', 'fish'],
              why: 'Видишь? По-русски слова стояли иначе, а по-английски порядок тот же: кто, действие, что.'
            }
          ]
        },
        {
          id: 'workshop',
          intro: 'Твои инструменты: «поменять местами» и новые детали — где и когда.',
          tasks: [
            {
              type: 'swap',
              prompt: 'Нажми на инструмент и посмотри, что станет со смыслом.',
              before: [['The dog', 'who'], ['chases', 'verb'], ['the cat', 'obj']],
              after: [['The cat', 'who'], ['chases', 'verb'], ['the dog', 'obj']],
              question: 'Кто теперь гонится?',
              options: [
                { scene: ['🐱', 'гонится за', '🐶'], ok: true, why: 'Кошка встала первой, теперь она гонится за собакой.' },
                { scene: ['🐶', 'гонится за', '🐱'], why: 'Посмотри, кто теперь стоит первым.' }
              ]
            },
            {
              type: 'build',
              prompt: 'Собери по-английски',
              ru: 'Кот спит дома',
              blocks: [['at home', 'where'], ['sleeps', 'verb'], ['The cat', 'who']],
              answer: ['The cat', 'sleeps', 'at home'],
              review: true
            },
            {
              type: 'build',
              prompt: 'Добавилась деталь «когда». Собери',
              ru: 'Вечером кот спит дома',
              blocks: [['in the evening', 'when'], ['The cat', 'who'], ['at home', 'where'], ['sleeps', 'verb']],
              answer: ['The cat', 'sleeps', 'at home', 'in the evening'],
              why: 'Где — сразу после действия, когда — в самом конце.'
            },
            {
              type: 'build',
              prompt: 'Собери по-английски',
              ru: 'Девочка читает книгу в школе',
              blocks: [['a book', 'obj'], ['at school', 'where'], ['The girl', 'who'], ['reads', 'verb']],
              answer: ['The girl', 'reads', 'a book', 'at school'],
              review: true
            },
            {
              type: 'build',
              prompt: 'Собери по-английски',
              ru: 'Утром котёнок пьёт молоко',
              blocks: [['in the morning', 'when'], ['milk', 'obj'], ['drinks', 'verb'], ['The kitten', 'who']],
              answer: ['The kitten', 'drinks', 'milk', 'in the morning'],
              review: true
            },
            {
              type: 'swap',
              prompt: 'Ещё раз поменяй местами.',
              before: [['The girl', 'who'], ['feeds', 'verb'], ['the cat', 'obj']],
              after: [['The cat', 'who'], ['feeds', 'verb'], ['the girl', 'obj']],
              question: 'Что теперь происходит?',
              options: [
                { scene: ['🐱', 'кормит', '👧'], ok: true, why: 'Звучит смешно, но по-английски получилось именно так. Место решает!' },
                { scene: ['👧', 'кормит', '🐱'], why: 'Кто стоит первым после замены?' }
              ]
            },
            {
              type: 'build',
              prompt: 'Последнее. Собери',
              ru: 'Собака ждёт девочку дома',
              blocks: [['at home', 'where'], ['waits for', 'verb'], ['the girl', 'obj'], ['The dog', 'who']],
              answer: ['The dog', 'waits for', 'the girl', 'at home'],
              review: true
            }
          ]
        },
        {
          id: 'student',
          intro: '{K} пишет по-английски, но расставляет слова по-русски. Получается смешно. Помоги {ему|ей}.',
          tasks: [
            {
              type: 'build',
              kitten: { wrote: 'Fish eats the cat.', means: 'Получилось «Рыба ест кота».' },
              prompt: 'Собери правильно',
              ru: 'Кот ест рыбу',
              blocks: [['eats', 'verb'], ['The cat', 'who'], ['fish', 'obj']],
              answer: ['The cat', 'eats', 'fish'],
              review: true
            },
            {
              type: 'build',
              kitten: { wrote: 'The girl loves the dog.', means: 'Получилось «Девочка любит собаку».' },
              prompt: 'Собери правильно',
              ru: 'Собака любит девочку',
              blocks: [['the girl', 'obj'], ['loves', 'verb'], ['The dog', 'who']],
              answer: ['The dog', 'loves', 'the girl']
            },
            {
              type: 'judge',
              ru: 'Девочка видит кота',
              wrote: 'The girl sees the cat.',
              ok: true,
              why: 'Да, я {прав|права}: девочка стоит первой, она и видит.',
              review: true
            },
            {
              type: 'build',
              kitten: { wrote: 'The cat at home sleeps in the evening.', means: 'Кажется, действие у меня стоит не на месте.' },
              prompt: 'Собери правильно',
              ru: 'Кот спит дома вечером',
              blocks: [['at home', 'where'], ['in the evening', 'when'], ['sleeps', 'verb'], ['The cat', 'who']],
              answer: ['The cat', 'sleeps', 'at home', 'in the evening'],
              review: true
            },
            {
              type: 'build',
              kitten: { wrote: 'Mom coffee drinks in the morning.', means: 'Кажется, я {поставил|поставила} слова как по-русски.' },
              prompt: 'Собери правильно',
              ru: 'Утром мама пьёт кофе',
              blocks: [['coffee', 'obj'], ['in the morning', 'when'], ['Mom', 'who'], ['drinks', 'verb']],
              answer: ['Mom', 'drinks', 'coffee', 'in the morning']
            },
            {
              type: 'judge',
              ru: 'Котёнок ест сыр',
              wrote: 'Cheese eats the kitten.',
              ok: false,
              why: 'Получилось, что сыр ест котёнка. Правильно: The kitten eats cheese.',
              review: true
            },
            {
              type: 'judge',
              ru: 'Кошка ловит мышь',
              wrote: 'The cat catches the mouse.',
              ok: true,
              why: 'Всё на месте: кто, действие, кого.'
            }
          ]
        }
      ]
    },

    /* ---------- Чтение. Команды согласных ---------- */
    {
      id: 'cons',
      track: 'read',
      title: 'Команды согласных',
      sub: 'sh, ch, th, ph, ck, ng',
      unlock: { rule: 'e', step: 'clues' },
      card: {
        title: 'Команды согласных',
        text: 'Иногда две или три согласные работают в команде и дают один новый звук. Читай такую команду как одну букву.',
        rows: [
          ['sh', 'звучит «ш»', 'ship'],
          ['ch', 'звучит «ч»', 'chip'],
          ['tch', 'тоже «ч», t молчит', 'catch'],
          ['th', 'кончик языка между зубами: глухо или звонко', 'think, this'],
          ['ph', 'звучит «ф»', 'phone'],
          ['wh', 'звучит как w, «у»', 'what'],
          ['ck', 'один звук «к»', 'duck'],
          ['ng', '«н» в нос, g не слышно', 'king']
        ]
      },
      steps: [
        {
          id: 'clues',
          intro: 'Две буквы, а звук один, и совсем не тот, что у каждой по отдельности. Найдём, какие буквы так объединяются.',
          tasks: [
            {
              type: 'pairs',
              prompt: 'Послушай пары слов. Нажми на каждое.',
              pairs: [['sip', 'ship', 'sh'], ['cat', 'chat', 'ch'], ['tin', 'thin', 'th'], ['sort', 'short', 'sh']],
              need: 4
            },
            {
              type: 'choice',
              prompt: 'Что сделала буква h в слове ship?',
              words: ['sip', 'ship'],
              options: [
                { text: 'Вместе с s дала новый звук «ш»', ok: true, why: 'Точно. s и h работают в команде: sh — это «ш».' },
                { text: 'Её слышно как «х»', why: 'Послушай ship: никакого «х», только «ш».' },
                { text: 'Ничего, она просто молчит', why: 'Не совсем: s тоже изменилась. Вместо «с» теперь «ш».' }
              ]
            },
            {
              type: 'choice',
              prompt: 'Как звучит команда ch?',
              words: ['chip', 'chat', 'lunch'],
              row: true,
              options: [
                { text: 'ч', ok: true, why: 'Да: chip, chat, lunch. ch — это «ч».' },
                { text: 'кх', why: 'Послушай chip: не «кхип», а «чип».' },
                { text: 'ш', why: '«ш» — это sh. Послушай chip ещё раз.' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'th — особый звук. Где язык, когда его говоришь?',
              words: ['think', 'three', 'this', 'that'],
              options: [
                { text: 'Кончик языка между зубами', ok: true, why: 'Да. В think и three звук глухой, похож на «с». В this и that звонкий, похож на «з». Но язык всегда между зубами. Попробуй сказать вслух!' },
                { text: 'Как в русском «т»', why: 'Послушай three: не «три». Язык выглядывает между зубами.' },
                { text: 'Как в русском «ф»', why: 'Похоже, но нет: губы не работают, работает язык между зубами.' }
              ]
            },
            {
              type: 'choice',
              prompt: 'Какой звук дают p и h вместе?',
              words: ['phone', 'photo', 'dolphin'],
              row: true,
              options: [
                { text: 'ф', ok: true, why: 'Да: phone, photo, dolphin. ph — это «ф».' },
                { text: 'п', why: 'Послушай phone: не «поун», а «фоун».' },
                { text: 'пх', why: 'Две буквы, но звук один: «ф».' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'В этих словах c и k стоят рядом. Сколько звуков «к» слышно?',
              words: ['duck', 'back', 'sock'],
              row: true,
              options: [
                { text: 'Один', ok: true, why: 'Да: ck — две буквы на один звук «к».' },
                { text: 'Два', why: 'Послушай duck: «дак», а не «дакк».' }
              ]
            },
            { type: 'rule' },
            { type: 'listen', prompt: 'Проверим секрет. Какое слово ты слышишь?', say: 'ship', options: ['sip', 'ship'], answer: 'ship', why: 'ship: sh звучит «ш».', hint: 'Послушай ещё раз: там «с» или «ш»?', review: true },
            { type: 'listen', prompt: 'Какое слово ты слышишь?', say: 'chop', options: ['cop', 'chop'], answer: 'chop', why: 'chop: ch звучит «ч».', hint: 'Послушай ещё раз: в начале «к» или «ч»?', review: true },
            { type: 'listen', prompt: 'Какое слово ты слышишь?', say: 'tin', options: ['tin', 'thin'], answer: 'tin', why: 'tin: обычное «т», язык за зубами не прячется.', hint: 'Послушай ещё раз: язык между зубами или нет?', review: true }
          ]
        },
        {
          id: 'workshop',
          intro: 'Твой инструмент — буква h. Поставь её в команду или убери, чтобы слово зазвучало как надо.',
          tasks: [
            { type: 'toggle', parts: ['s', 'ip'], key: 'h', target: 'ship', why: 'sh — «ш»: ship.', hint: 'Есть ли в нужном слове «ш»?', review: true },
            { type: 'toggle', parts: ['c', 'at'], key: 'h', target: 'chat', why: 'ch — «ч»: chat.', hint: 'В нужном слове в начале «ч».', review: true },
            { type: 'toggle', parts: ['t', 'ree'], key: 'h', on: true, target: 'tree', why: 'Без h — обычное «т»: tree, дерево.', hint: 'В нужном слове язык не выглядывает между зубами.', review: true },
            { type: 'toggle', parts: ['s', 'ort'], key: 'h', target: 'short', why: 'sh — «ш»: short, короткий.', hint: 'Послушай: в начале «с» или «ш»?', review: true },
            { type: 'toggle', parts: ['c', 'op'], key: 'h', on: true, target: 'cop', why: 'Без h c звучит «к»: cop.', hint: 'В нужном слове в начале «к».' },
            { type: 'toggle', parts: ['s', 'ake'], key: 'h', target: 'shake', why: 'sh — «ш», а волшебная e делает a «эй»: shake.', hint: 'Послушай начало нужного слова.', review: true },
            { type: 'listen', ru: 'утка', prompt: 'Это слово значит «утка». Как оно пишется по-настоящему?', say: 'duck', options: ['duk', 'duck'], answer: 'duck', why: 'После короткой гласной звук «к» в конце пишут ck: duck, back, sock.', hint: 'Вспомни секрет: «к» после короткой гласной пишут двумя буквами.', review: true },
            { type: 'listen', ru: 'телефон', prompt: 'Это слово значит «телефон». Как оно пишется по-настоящему?', say: 'phone', options: ['fone', 'phone'], answer: 'phone', why: 'В phone звук «ф» пишут ph. Так же в photo и dolphin.', hint: 'Вспомни команду, которая звучит «ф».', review: true }
          ]
        },
        {
          id: 'student',
          intro: '{K} читает каждую букву по отдельности и не замечает команды. Послушай и скажи, {прав|права} ли {он|она}.',
          tasks: [
            { type: 'judge', word: 'ship', says: 'sip', ok: false, why: 'sh — это «ш»: ship.', hint: 'Послушай: я {сказал|сказала} «ш» или «с»?', review: true },
            { type: 'judge', word: 'duck', says: 'duck', ok: true, why: 'Верно: ck — один звук «к».' },
            { type: 'judge', word: 'chip', says: 'kip', ok: false, why: 'ch звучит «ч»: chip.', hint: 'Послушай начало: «к» или «ч»?', review: true },
            { type: 'judge', word: 'think', says: 'tink', ok: false, why: 'th — язык между зубами: think.', hint: 'Послушай: язык был между зубами?', review: true },
            { type: 'judge', word: 'king', says: 'king', ok: true, why: 'Правильно: ng в конце — «н» в нос, g не слышно.' },
            { type: 'judge', word: 'phone', says: 'pone', ok: false, why: 'ph звучит «ф»: phone.', hint: 'Послушай начало: «п» или «ф»?', review: true },
            { type: 'judge', word: 'catch', says: 'cat', ok: false, why: 'tch на конце — «ч»: catch.', hint: 'Послушай конец слова: был там «ч»?', review: true },
            { type: 'judge', word: 'what', says: 'what', ok: true, why: 'Верно: wh звучит как w.' }
          ]
        }
      ]
    },

    /* ---------- Предложения. Мостик am / is / are ---------- */
    {
      id: 'be',
      track: 'gram',
      title: 'Мостик am / is / are',
      sub: 'I am at home',
      unlock: { rule: 'order', step: 'clues' },
      card: {
        title: 'Мостик am / is / are',
        text: 'По-русски можно сказать «Я дома» или «Кот голодный», и глагол не нужен. В английском между «кто» и остальным обязательно стоит мостик.',
        formula: [['кто', 'who'], ['мостик', 'bridge'], ['какой / где', 'what']],
        bridges: [
          ['I', 'am'],
          ['he, she, it — один кто-то', 'is'],
          ['you, we, they — много', 'are']
        ],
        examples: ['I am at home.', 'The cat is hungry.', 'We are at school.']
      },
      steps: [
        {
          id: 'clues',
          intro: 'В английских фразах есть слово, которого нет в русских. Найдём его.',
          tasks: [
            {
              type: 'compare',
              prompt: 'Сравни. Нажимай на английские фразы, чтобы послушать.',
              rows: [
                { ru: 'Я дома', en: [['I', 'who'], ['am', 'bridge'], ['at home', 'where']] },
                { ru: 'Кот голодный', en: [['The cat', 'who'], ['is', 'bridge'], ['hungry', 'what']] },
                { ru: 'Мы в школе', en: [['We', 'who'], ['are', 'bridge'], ['at school', 'where']] }
              ],
              need: 2
            },
            {
              type: 'choice',
              prompt: 'Каких слов нет в русских фразах?',
              options: [
                { text: 'am, is, are', ok: true, why: 'Да! В английском без них нельзя: это мостик между «кто» и остальным.' },
                { text: 'cat, home', why: 'Они есть и в русском: кот, дом.' },
                { text: 'Никаких, всё одинаково', why: 'Посчитай слова: в I am at home их больше, чем в «Я дома».' }
              ]
            },
            {
              type: 'groups',
              prompt: 'Посмотри, кто с каким мостиком дружит.',
              groups: [
                ['I am happy.'],
                ['He is happy.', 'She is happy.', 'It is happy.'],
                ['You are happy.', 'We are happy.', 'They are happy.']
              ]
            },
            {
              type: 'choice',
              prompt: 'Какой мостик нужен?',
              sentence: 'I ___ happy.',
              row: true,
              options: [
                { text: 'am', ok: true, why: 'С I всегда am.' },
                { text: 'is', why: 'Посмотри ещё раз на группы: с I дружит только одно слово.' },
                { text: 'are', why: 'Посмотри ещё раз на группы: с I дружит только одно слово.' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'He, she, it — это один кто-то. Какой у них мостик?',
              row: true,
              options: [
                { text: 'is', ok: true, why: 'Верно: he is, she is, it is.' },
                { text: 'are', why: 'are — для you, we, they.' }
              ]
            },
            {
              type: 'choice',
              prompt: 'А у you, we, they?',
              row: true,
              options: [
                { text: 'is', why: 'is — для одного: he, she, it.' },
                { text: 'are', ok: true, why: 'Да: you are, we are, they are.' }
              ]
            },
            { type: 'rule' },
            {
              type: 'choice',
              prompt: 'Какой мостик нужен?',
              sentence: 'The cat ___ hungry.',
              row: true,
              options: [
                { text: 'am', why: 'am — только для I.' },
                { text: 'is', ok: true, why: 'Кот один — значит is.' },
                { text: 'are', why: 'Кот один. are — для многих.' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'А тут?',
              sentence: 'The cats ___ hungry.',
              row: true,
              options: [
                { text: 'am', why: 'am — только для I.' },
                { text: 'is', why: 'cats — это много котов. Посмотри на s на конце.' },
                { text: 'are', ok: true, why: 'cats — много котов, значит are.' }
              ],
              review: true
            }
          ]
        },
        {
          id: 'workshop',
          intro: 'Твой инструмент — смена героя. Меняешь «кто», и мостик ломается. Почини его.',
          tasks: [
            { type: 'subj', before: [['I', 'who'], ['am', 'bridge'], ['at home', 'where']], who: 'She', answer: 'is', review: true },
            { type: 'subj', before: [['She', 'who'], ['is', 'bridge'], ['tired', 'what']], who: 'They', answer: 'are', review: true },
            { type: 'subj', before: [['We', 'who'], ['are', 'bridge'], ['hungry', 'what']], who: 'The cat', answer: 'is', review: true },
            { type: 'subj', before: [['The kitten', 'who'], ['is', 'bridge'], ['happy', 'what']], who: 'I', answer: 'am', review: true },
            { type: 'subj', before: [['You', 'who'], ['are', 'bridge'], ['at school', 'where']], who: 'He', answer: 'is', review: true },
            { type: 'subj', before: [['It', 'who'], ['is', 'bridge'], ['cold', 'what']], who: 'The cats', answer: 'are', review: true },
            {
              type: 'build',
              prompt: 'Собери. Одно слово не подходит',
              ru: 'Мы дома',
              blocks: [['is', 'bridge'], ['at home', 'where'], ['We', 'who'], ['are', 'bridge']],
              answer: ['We', 'are', 'at home'],
              review: true
            },
            {
              type: 'build',
              prompt: 'Собери. Одно слово не подходит',
              ru: 'Кот голодный',
              blocks: [['hungry', 'what'], ['are', 'bridge'], ['The cat', 'who'], ['is', 'bridge']],
              answer: ['The cat', 'is', 'hungry'],
              review: true
            }
          ]
        },
        {
          id: 'student',
          intro: '{K} то забывает мостик, то берёт не тот. Найди {его|её} ошибки.',
          tasks: [
            { type: 'taperr', ru: 'Я дома', tokens: ['I', 'is', 'at', 'home.'], bad: 1, fix: 'am', options: ['am', 'is', 'are'], why: 'С I всегда am: I am at home.', review: true },
            {
              type: 'choice',
              kitten: { wrote: 'She happy.', ru: 'Она счастлива' },
              prompt: 'Как правильно?',
              options: [
                { text: 'She is happy.', ok: true, why: 'Я {забыл|забыла} мостик. По-русски его нет, вот я и {забыл|забыла}.' },
                { text: 'She are happy.', why: 'she — одна, значит is.' },
                { text: 'She happy is.', why: 'Мостик стоит сразу после «кто».' }
              ],
              review: true
            },
            { type: 'taperr', ru: 'Они устали', tokens: ['They', 'is', 'tired.'], bad: 1, fix: 'are', options: ['am', 'is', 'are'], why: 'they — много, значит are.', review: true },
            { type: 'judge', ru: 'Кот голодный', wrote: 'The cat is hungry.', ok: true, why: 'Всё верно: кот один, мостик is.' },
            { type: 'taperr', ru: 'Мы в школе', tokens: ['We', 'am', 'at', 'school.'], bad: 1, fix: 'are', options: ['am', 'is', 'are'], why: 'we — это много, значит are.', review: true },
            {
              type: 'choice',
              kitten: { wrote: 'My mom at work.', ru: 'Мама на работе' },
              prompt: 'Как правильно?',
              options: [
                { text: 'My mom are at work.', why: 'Мама одна, значит is.' },
                { text: 'My mom is at work.', ok: true, why: 'Мостик на месте, и он правильный: мама одна — is.' },
                { text: 'My mom am at work.', why: 'am — только для I.' }
              ],
              review: true
            },
            { type: 'taperr', ru: 'Котята счастливы', tokens: ['The', 'kittens', 'is', 'happy.'], bad: 2, fix: 'are', options: ['am', 'is', 'are'], why: 'kittens — много котят, значит are.', review: true }
          ]
        }
      ]
    },

    /* ---------- Чтение. Немые буквы ---------- */
    {
      id: 'silent',
      track: 'read',
      title: 'Немые буквы',
      sub: 'know, write, lamb, night',
      unlock: { rule: 'cons', step: 'clues' },
      card: {
        title: 'Немые буквы',
        text: 'Некоторые буквы пишутся, но не читаются. Обычно они прячутся в одних и тех же сочетаниях, их легко запомнить.',
        rows: [
          ['kn', 'k молчит', 'know, knife'],
          ['wr', 'w молчит', 'write, wrong'],
          ['mb', 'b на конце молчит', 'lamb, climb'],
          ['igh', 'gh молчит, i звучит «ай»', 'night, light'],
          ['h', 'иногда молчит в начале', 'hour'],
          ['alk', 'l молчит', 'walk, talk'],
          ['sten', 't молчит', 'listen']
        ]
      },
      steps: [
        {
          id: 'clues',
          intro: 'Есть английские слова, которые звучат одинаково, а пишутся по-разному. Разберёмся, в чём подвох.',
          tasks: [
            {
              type: 'pairs',
              prompt: 'Послушай пары слов. Заметишь что-то странное?',
              pairs: [['no', 'know', 'k'], ['night', 'knight', 'k'], ['right', 'write', 'w'], ['our', 'hour', 'h']],
              need: 4
            },
            {
              type: 'choice',
              prompt: 'Как звучат no и know?',
              words: ['no', 'know'],
              options: [
                { text: 'Одинаково', ok: true, why: 'Да! k в know пишется, но молчит. Это немая буква.' },
                { text: 'По-разному', why: 'Послушай ещё раз: и там и там «ноу».' }
              ]
            },
            { type: 'tapletter', prompt: 'Нажми на все буквы, которые не слышно', word: 'knife', silent: [0, 4], why: 'В kn буква k молчит, а e на конце — волшебная: её не слышно, она делает i «ай». knife — «найф».', hint: 'Эту букву слышно. Послушай начало слова: «кнайф» или «найф»? И вспомни про e на конце.', review: true },
            { type: 'tapletter', prompt: 'Нажми на все буквы, которые не слышно', word: 'write', silent: [0, 4], why: 'w в wr молчит, а e на конце — наша волшебная: она молчит и делает i «ай».', review: true },
            { type: 'tapletter', word: 'lamb', silent: [3], why: 'b после m на конце молчит: lamb — «лэм».', hint: 'Послушай конец слова. Что там не слышно?', review: true },
            { type: 'tapletter', prompt: 'Нажми на все буквы, которые не слышно', word: 'night', silent: [2, 3], why: 'gh молчит, а i звучит «ай»: night — «найт».', hint: 'Подсказка: немые буквы стоят рядом, в середине слова.', review: true },
            { type: 'tapletter', word: 'walk', silent: [2], why: 'В walk и talk буква l молчит.', hint: 'Послушай: «уок». Какой буквы не слышно?' },
            { type: 'rule' },
            { type: 'listen', ru: 'колено', prompt: 'Это слово значит «колено». Как оно пишется по-настоящему?', say: 'knee', options: ['nee', 'knee'], answer: 'knee', why: 'knee: в начале немая k.', hint: 'Вспомни: перед n в начале часто прячется немая k.', review: true },
            { type: 'listen', ru: 'карабкаться', prompt: 'Это слово значит «карабкаться». Как оно пишется по-настоящему?', say: 'climb', options: ['clime', 'climb'], answer: 'climb', why: 'climb: b на конце после m молчит.', hint: 'Вспомни сочетание mb на конце.', review: true }
          ]
        },
        {
          id: 'workshop',
          intro: 'Твой инструмент — лупа. Немые буквы прячутся в словах: найди их всех.',
          tasks: [
            { type: 'tapletter', word: 'wrong', silent: [0], why: 'w перед r молчит: wrong.', review: true },
            { type: 'tapletter', word: 'thumb', silent: [4], why: 'b после m на конце молчит: thumb.', review: true },
            { type: 'tapletter', prompt: 'Нажми на все буквы, которые не слышно', word: 'light', silent: [2, 3], why: 'igh — это «ай», gh молчит: light.', review: true },
            { type: 'tapletter', word: 'hour', silent: [0], why: 'В hour h молчит, слово звучит как our.', hint: 'Послушай: в начале есть «х»?', review: true },
            { type: 'tapletter', word: 'listen', silent: [3], why: 'В listen t молчит: «лисн».', review: true },
            { type: 'tapletter', prompt: 'Нажми на букву, которую не слышно', word: 'knock', silent: [0], why: 'k в начале молчит, а ck на конце — один звук «к». Так что здесь немая только первая k.', hint: 'Подсказка: ck на конце — это команда, она звучит «к».' },
            { type: 'listen', ru: 'свет', prompt: 'Это слово значит «свет». Как оно пишется по-настоящему?', say: 'light', options: ['lite', 'light'], answer: 'light', why: 'Звук «ай» перед t часто пишут igh: light, night, right.', review: true },
            { type: 'listen', ru: 'стучать', prompt: 'Это слово значит «стучать». Как оно пишется по-настоящему?', say: 'knock', options: ['nock', 'knock'], answer: 'knock', why: 'knock: немая k в начале и команда ck на конце.', review: true }
          ]
        },
        {
          id: 'student',
          intro: '{K} читает все буквы подряд, даже немые. Послушай и скажи, {прав|права} ли {он|она}.',
          tasks: [
            { type: 'judge', word: 'knife', says: 'kuh nife', ok: false, why: 'k перед n молчит: knife.', hint: 'Послушай: я {сказал|сказала} «к» в начале?', review: true },
            { type: 'judge', word: 'lamb', says: 'lamb', ok: true, why: 'Верно: b на конце молчит.' },
            { type: 'judge', word: 'write', says: 'vrite', ok: false, why: 'w перед r молчит: write.', hint: 'Послушай начало слова.', review: true },
            { type: 'judge', word: 'night', says: 'nig hut', ok: false, why: 'gh молчит, i звучит «ай»: night.', hint: 'Послушай середину слова.', review: true },
            { type: 'judge', word: 'walk', says: 'walk', ok: true, why: 'Правильно: l молчит.' },
            { type: 'judge', word: 'hour', says: 'how er', ok: false, why: 'В hour h молчит: слово звучит как our.', hint: 'Послушай: в начале был «х»?', review: true },
            { type: 'judge', word: 'listen', says: 'lis ten', ok: false, why: 't в listen молчит: «лисн».', hint: 'Послушай середину слова.', review: true },
            { type: 'judge', word: 'knee', says: 'knee', ok: true, why: 'Верно: k молчит, получается «ни».' }
          ]
        }
      ]
    },

    /* ---------- Чтение. Две гласные рядом ---------- */
    {
      id: 'vowels',
      track: 'read',
      title: 'Две гласные рядом',
      sub: 'see, sea, rain, day, boat',
      unlock: { rule: 'silent', step: 'clues' },
      card: {
        title: 'Две гласные рядом',
        text: 'Когда две гласные стоят рядом, первая обычно звучит «по имени», как в алфавите, а вторая молчит. Почти как волшебная e, только помощница стоит вплотную. Исключения тоже бывают (bread, head), их соберём в секрете «Нарушители».',
        rows: [
          ['ee', 'долгое «и»', 'see, tree'],
          ['ea', 'обычно тоже «и»', 'sea, read'],
          ['ai', '«эй», в середине слова', 'rain, train'],
          ['ay', '«эй», на конце слова', 'day, play'],
          ['oa', '«оу»', 'boat, coat']
        ]
      },
      steps: [
        {
          id: 'clues',
          intro: 'Одна гласная звучит коротко. А если рядом встанет вторая? Послушаем, что изменится.',
          tasks: [
            {
              type: 'pairs',
              prompt: 'Послушай пары слов. Нажми на каждое.',
              pairs: [['met', 'meet', 'ee'], ['ran', 'rain', 'ai'], ['cot', 'coat', 'oa'], ['bet', 'beat', 'ea']],
              need: 4
            },
            {
              type: 'choice',
              prompt: 'Как звучит e в слове meet?',
              words: ['met', 'meet'],
              options: [
                { text: 'Долго, «по имени»: «и»', ok: true, why: 'Точно. Две e вместе звучат долгим «и»: meet.' },
                { text: 'Коротко, как в met', why: 'Послушай ещё раз: met — коротко, meet — долго.' },
                { text: 'Две e — два звука', why: 'Нет, звук один, просто долгий: «миит».' }
              ]
            },
            { type: 'tapletter', prompt: 'Нажми на гласную, которую не слышно', word: 'rain', silent: [2], why: 'a звучит «по имени», «эй», а i молчит: rain.', hint: 'Первая гласная говорит, вторая молчит.', review: true },
            { type: 'tapletter', prompt: 'Нажми на гласную, которую не слышно', word: 'boat', silent: [2], why: 'o звучит «оу», а a молчит: boat.', hint: 'Первая гласная говорит, вторая молчит.', review: true },
            {
              type: 'choice',
              prompt: 'Как звучат see и sea?',
              words: ['see', 'sea'],
              options: [
                { text: 'Одинаково', ok: true, why: 'Да! ee и ea звучат одинаково, «и». see — видеть, sea — море.' },
                { text: 'По-разному', why: 'Послушай ещё раз: и там и там «сии».' }
              ]
            },
            {
              type: 'choice',
              prompt: 'Как звучит ay?',
              words: ['day', 'play', 'say'],
              row: true,
              options: [
                { text: 'эй', ok: true, why: 'Да: day, play, say. ay — это «эй».' },
                { text: 'ай', why: 'Послушай day: не «дай», а «дэй».' },
                { text: 'а', why: 'Тут два звука, «эй». Послушай ещё раз.' }
              ],
              review: true
            },
            { type: 'rule' },
            { type: 'listen', prompt: 'Проверим секрет. Какое слово ты слышишь?', say: 'rain', options: ['ran', 'rain'], answer: 'rain', why: 'rain: ai звучит «эй».', hint: 'Послушай ещё раз: гласная короткая или «эй»?', review: true },
            { type: 'listen', prompt: 'Какое слово ты слышишь?', say: 'coat', options: ['cot', 'coat'], answer: 'coat', why: 'coat: oa звучит «оу».', hint: 'Послушай ещё раз: там «оу»?', review: true },
            { type: 'listen', prompt: 'Какое слово ты слышишь?', say: 'bet', options: ['bet', 'beat'], answer: 'bet', why: 'bet: одна e, короткий звук.', hint: 'Послушай ещё раз: звук короткий или долгий?', review: true }
          ]
        },
        {
          id: 'workshop',
          intro: 'Твой инструмент — вторая гласная. Поставь её рядом с первой или убери, чтобы слово зазвучало как надо.',
          tasks: [
            { type: 'toggle', parts: ['ra', 'n'], key: 'i', target: 'rain', why: 'ai — «эй»: rain, дождь.', hint: 'В нужном слове a звучит «эй».', review: true },
            { type: 'toggle', parts: ['me', 't'], key: 'e', target: 'meet', why: 'ee — долгое «и»: meet, встречать.', hint: 'В нужном слове долгое «и».', review: true },
            { type: 'toggle', parts: ['co', 't'], key: 'a', target: 'coat', why: 'oa — «оу»: coat, пальто.', hint: 'В нужном слове o звучит «оу».', review: true },
            { type: 'toggle', parts: ['go', 't'], key: 'a', on: true, target: 'got', why: 'Без a o звучит коротко: got.', hint: 'В нужном слове o звучит коротко.', review: true },
            { type: 'toggle', parts: ['be', 't'], key: 'a', target: 'beat', why: 'ea — «и»: beat, бить.', hint: 'В нужном слове долгое «и».', review: true },
            { type: 'toggle', parts: ['fe', 'd'], key: 'e', on: true, target: 'fed', why: 'Одна e — короткий звук: fed.', hint: 'В нужном слове звук короткий.' },
            { type: 'listen', ru: 'день', prompt: 'Это слово значит «день». Как оно пишется по-настоящему?', say: 'day', options: ['dai', 'day'], answer: 'day', why: 'На конце слова «эй» пишут ay: day, play, say. В середине — ai: rain.', hint: 'Вспомни: ai живёт в середине слова, а на конце кто?', review: true },
            { type: 'listen', prompt: 'Как пишется слово, которое ты слышишь?', say: 'tree', options: ['tre', 'tree'], answer: 'tree', why: 'Долгое «и» на конце часто пишут ee: tree, see, bee.', hint: 'Одна e на конце обычно молчит. А тут звук долгий.', review: true }
          ]
        },
        {
          id: 'student',
          intro: '{K} читает каждую гласную отдельно или забывает про вторую. Послушай и скажи, {прав|права} ли {он|она}.',
          tasks: [
            { type: 'judge', word: 'rain', says: 'ra in', ok: false, why: 'ai — один звук «эй»: rain.', hint: 'Послушай: я {сказал|сказала} «эй» или две гласные?', review: true },
            { type: 'judge', word: 'see', says: 'see', ok: true, why: 'Верно: ee — долгое «и».' },
            { type: 'judge', word: 'boat', says: 'bo at', ok: false, why: 'oa — «оу», a молчит: boat.', hint: 'Послушай середину слова.', review: true },
            { type: 'judge', word: 'meet', says: 'met', ok: false, why: 'ee — долгое «и»: meet.', hint: 'Послушай: звук был долгий?', review: true },
            { type: 'judge', word: 'play', says: 'play', ok: true, why: 'Правильно: ay — «эй».' },
            { type: 'judge', word: 'coat', says: 'cot', ok: false, why: 'oa — «оу»: coat.', hint: 'Послушай: там было «оу»?', review: true },
            { type: 'judge', word: 'beat', says: 'bet', ok: false, why: 'ea — долгое «и»: beat.', hint: 'Послушай: звук был долгий?', review: true },
            { type: 'judge', word: 'train', says: 'train', ok: true, why: 'Верно: ai — «эй».' }
          ]
        }
      ]
    },

    /* ---------- Чтение. Буква r меняет гласную ---------- */
    {
      id: 'r',
      track: 'read',
      title: 'Буква r меняет гласную',
      sub: 'car, fork, her, bird, turn',
      unlock: { rule: 'vowels', step: 'clues' },
      card: {
        title: 'Буква r меняет гласную',
        text: 'Когда после гласной стоит r, они звучат вместе, одним новым звуком. Гласная уже не короткая и не «по имени», а совсем другая.',
        rows: [
          ['ar', 'долгое «а-а»', 'car, star'],
          ['or', 'долгое «о-о»', 'fork, short'],
          ['er', 'похоже на «ё» без «й»', 'her, sister'],
          ['ir', 'тот же звук, что er', 'bird, girl'],
          ['ur', 'и снова тот же звук', 'turn, nurse']
        ]
      },
      steps: [
        {
          id: 'clues',
          intro: 'Буква r умеет менять соседку. Послушаем, что она делает с гласной перед собой.',
          tasks: [
            {
              type: 'pairs',
              prompt: 'Послушай пары слов. Нажми на каждое.',
              pairs: [['cat', 'cart', 'ar'], ['hut', 'hurt', 'ur'], ['bid', 'bird', 'ir'], ['shot', 'short', 'or']],
              need: 4
            },
            {
              type: 'choice',
              prompt: 'Что r сделала с буквой a в слове cart?',
              words: ['cat', 'cart'],
              options: [
                { text: 'a зазвучала по-новому, долгим «а-а»', ok: true, why: 'Точно. ar звучит долгим «а-а»: cart.' },
                { text: 'Ничего, a звучит как в cat', why: 'Послушай ещё раз: cat — «кэт», cart — «каат».' },
                { text: 'a зазвучала «по имени», «эй»', why: '«эй» было бы в cake. А в cart — долгое «а-а».' }
              ]
            },
            {
              type: 'choice',
              prompt: 'Как звучат er, ir и ur?',
              words: ['her', 'bird', 'turn'],
              options: [
                { text: 'Одинаково', ok: true, why: 'Да! Три написания, а звук один, похож на «ё» без «й».' },
                { text: 'По-разному', why: 'Послушай ещё раз: во всех трёх словах один и тот же звук.' }
              ]
            },
            {
              type: 'choice',
              prompt: 'Как звучит or?',
              words: ['fork', 'horse', 'short'],
              row: true,
              options: [
                { text: 'о-о', ok: true, why: 'Да: fork, horse, short. or — долгое «о-о».' },
                { text: 'оу', why: '«оу» — это o «по имени», как в go. А тут долгое «о-о».' },
                { text: 'а', why: 'Послушай fork ещё раз: там «о».' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'Как звучит ar?',
              words: ['car', 'star', 'park'],
              row: true,
              options: [
                { text: 'а-а', ok: true, why: 'Да: car, star, park. ar — долгое «а-а».' },
                { text: 'эй', why: '«эй» — это a «по имени». Послушай car ещё раз.' },
                { text: 'э', why: '«э» — это короткая a, как в cat. А тут «а-а».' }
              ],
              review: true
            },
            { type: 'rule' },
            { type: 'listen', prompt: 'Проверим секрет. Какое слово ты слышишь?', say: 'cart', options: ['cat', 'cart'], answer: 'cart', why: 'cart: ar — долгое «а-а».', hint: 'Послушай ещё раз: «э» или «а-а»?', review: true },
            { type: 'listen', prompt: 'Какое слово ты слышишь?', say: 'bird', options: ['bid', 'bird'], answer: 'bird', why: 'bird: ir звучит как «ё» без «й».', hint: 'Послушай ещё раз: короткое «и» или новый звук?', review: true },
            { type: 'listen', prompt: 'Какое слово ты слышишь?', say: 'hut', options: ['hut', 'hurt'], answer: 'hut', why: 'hut: без r, короткий звук.', hint: 'Послушай ещё раз: звук короткий или долгий?', review: true }
          ]
        },
        {
          id: 'workshop',
          intro: 'Твой инструмент — буква r. Поставь её после гласной или убери, чтобы слово зазвучало как надо.',
          tasks: [
            { type: 'toggle', parts: ['ca', 't'], key: 'r', target: 'cart', why: 'ar — «а-а»: cart, тележка.', hint: 'В нужном слове долгое «а-а».', review: true },
            { type: 'toggle', parts: ['bi', 'd'], key: 'r', target: 'bird', why: 'ir — как «ё» без «й»: bird, птица.', hint: 'В нужном слове новый звук, не «и».', review: true },
            { type: 'toggle', parts: ['hu', 't'], key: 'r', target: 'hurt', why: 'ur — тот же звук, что ir: hurt, больно.', hint: 'Послушай нужное слово: звук долгий?', review: true },
            { type: 'toggle', parts: ['fi', 'st'], key: 'r', on: true, target: 'fist', why: 'Без r i звучит коротко: fist, кулак.', hint: 'В нужном слове короткое «и».', review: true },
            { type: 'toggle', parts: ['sho', 't'], key: 'r', target: 'short', why: 'or — «о-о»: short, короткий.', hint: 'В нужном слове долгое «о-о».', review: true },
            { type: 'toggle', parts: ['bu', 'n'], key: 'r', target: 'burn', why: 'ur — как «ё» без «й»: burn, гореть.', hint: 'Послушай нужное слово ещё раз.' },
            { type: 'listen', prompt: 'Какое слово ты слышишь?', say: 'park', options: ['pack', 'park'], answer: 'park', why: 'park: ar — долгое «а-а».', hint: 'Послушай: «э» или «а-а»?', review: true },
            { type: 'listen', ru: 'девочка', prompt: 'Это слово значит «девочка». Как оно пишется по-настоящему?', say: 'girl', options: ['gerl', 'girl'], answer: 'girl', why: 'er, ir и ur звучат одинаково, поэтому написание приходится запоминать: girl, bird, first.', hint: 'Вспомни слово bird: там та же буква.', review: true }
          ]
        },
        {
          id: 'student',
          intro: '{K} не замечает r и читает гласную как обычно. Послушай и скажи, {прав|права} ли {он|она}.',
          tasks: [
            { type: 'judge', word: 'car', says: 'car', ok: true, why: 'Верно: ar — долгое «а-а».' },
            { type: 'judge', word: 'bird', says: 'bid', ok: false, why: 'ir — новый звук: bird.', hint: 'Послушай: я {сказал|сказала} короткое «и»?', review: true },
            { type: 'judge', word: 'short', says: 'shot', ok: false, why: 'or — долгое «о-о»: short.', hint: 'Послушай: звук был долгий?', review: true },
            { type: 'judge', word: 'her', says: 'her', ok: true, why: 'Правильно: er — как «ё» без «й».' },
            { type: 'judge', word: 'turn', says: 'tun', ok: false, why: 'ur — долгий новый звук: turn.', hint: 'Послушай середину слова.', review: true },
            { type: 'judge', word: 'farm', says: 'fam', ok: false, why: 'ar — «а-а»: farm.', hint: 'Послушай: там было «а-а»?', review: true },
            { type: 'judge', word: 'star', says: 'star', ok: true, why: 'Верно: ar — «а-а».' },
            { type: 'judge', word: 'first', says: 'fist', ok: false, why: 'ir — новый звук: first.', hint: 'Послушай: я {сказал|сказала} короткое «и»?', review: true }
          ]
        }
      ]
    },

    /* ---------- Чтение. Буквы-хамелеоны ---------- */
    {
      id: 'chameleons',
      track: 'read',
      title: 'Буквы-хамелеоны',
      sub: 'city / cat, gem / go, my / happy',
      unlock: { rule: 'r', step: 'clues' },
      card: {
        title: 'Буквы-хамелеоны',
        text: 'Буквы c, g и y меняют звук, смотря кто стоит рядом. Для c и g смотри на следующую букву: e, i и y делают их мягкими. Для y смотри, где она стоит.',
        rows: [
          ['c', 'перед e, i, y звучит «с»', 'city, cent'],
          ['c', 'в остальных случаях «к»', 'cat, cup'],
          ['g', 'перед e, i, y часто «дж» (но get, give, girl — исключения)', 'gem, giant'],
          ['g', 'в остальных случаях «г»', 'go, gum'],
          ['y', 'в начале слова «й»', 'yes, you'],
          ['y', 'на конце короткого слова «ай»', 'my, fly'],
          ['y', 'на конце длинного слова «и»', 'happy, funny']
        ]
      },
      steps: [
        {
          id: 'clues',
          intro: 'Буква одна и та же, а звук меняется, как цвет у хамелеона. Найдём, кто её перекрашивает.',
          tasks: [
            {
              type: 'pairs',
              prompt: 'Послушай пары слов. Первая буква одна и та же, а звук?',
              pairs: [['cat', 'cent', 'ce'], ['cot', 'city', 'ci'], ['gum', 'gem', 'ge'], ['got', 'giant', 'gi']],
              need: 4
            },
            {
              type: 'choice',
              prompt: 'Когда c звучит «с»?',
              words: ['cent', 'city', 'cycle'],
              options: [
                { text: 'Когда после неё стоит e, i или y', ok: true, why: 'Точно. e, i и y «перекрашивают» c в «с»: cent, city, cycle.' },
                { text: 'Всегда в начале слова', why: 'cat тоже начинается с c, а звучит «к». Смотри на букву после c.' },
                { text: 'Когда слово длинное', why: 'cent короткое, а c звучит «с». Смотри на букву после c.' }
              ]
            },
            {
              type: 'choice',
              prompt: 'Как звучит c в этих словах?',
              words: ['cup', 'cat', 'cot'],
              row: true,
              options: [
                { text: 'к', ok: true, why: 'Да. После c стоят u, a, o, а не e, i, y. Значит «к».' },
                { text: 'с', why: 'После c здесь нет e, i или y. Послушай cup ещё раз.' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'Как звучит g в этих словах?',
              words: ['gem', 'giant', 'gym'],
              row: true,
              options: [
                { text: 'дж', ok: true, why: 'Да: перед e, i, y буква g часто звучит «дж». Часто, но не всегда: get, give и girl — исключения.' },
                { text: 'г', why: 'Послушай gem: не «гем», а «джем».' },
                { text: 'ж', why: 'Почти! Но в начале ещё слышно «д»: «джем».' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'Сколько разных звуков у буквы y в этих словах?',
              words: ['yes', 'my', 'happy'],
              row: true,
              options: [
                { text: 'Три', ok: true, why: 'Да: yes — «й», my — «ай», happy — «и». Всё зависит от того, где стоит y.' },
                { text: 'Один', why: 'Послушай каждое слово: y везде звучит по-своему.' },
                { text: 'Два', why: 'Послушай ещё раз: yes, my и happy — три разных звука.' }
              ]
            },
            {
              type: 'choice',
              prompt: 'Как звучит y на конце этих слов?',
              words: ['happy', 'funny', 'baby'],
              row: true,
              options: [
                { text: 'и', ok: true, why: 'Да: в длинных словах y на конце — «и». А в коротких, как my и fly, — «ай».' },
                { text: 'ай', why: '«ай» бывает в коротких словах: my, fly. А тут слова длиннее.' },
                { text: 'й', why: '«й» — это y в начале слова, как в yes.' }
              ],
              review: true
            },
            { type: 'rule' },
            { type: 'listen', prompt: 'Проверим секрет. Какое слово ты слышишь?', say: 'city', options: ['kitty', 'city'], answer: 'city', why: 'city: c перед i звучит «с».', hint: 'Послушай начало: «к» или «с»?', review: true },
            { type: 'listen', prompt: 'Какое слово ты слышишь?', say: 'my', options: ['me', 'my'], answer: 'my', why: 'my: y на конце короткого слова — «ай».', hint: 'Послушай ещё раз: «и» или «ай»?', review: true }
          ]
        },
        {
          id: 'workshop',
          intro: 'Твой инструмент — буква e. Поставь её после c или g, и буква перекрасится. А заодно сработает и волшебная e.',
          tasks: [
            { type: 'toggle', parts: ['rag', ''], key: 'e', target: 'rage', why: 'После g встала e: g звучит «дж», а a — «эй». rage, ярость.', hint: 'В нужном слове на конце «дж».', review: true },
            { type: 'toggle', parts: ['mic', ''], key: 'e', target: 'mice', why: 'Перед e буква c звучит «с»: mice, мыши.', hint: 'В нужном слове на конце «с».', review: true },
            { type: 'toggle', parts: ['hug', ''], key: 'e', on: true, target: 'hug', why: 'Без e буква g звучит «г»: hug, обнимать.', hint: 'В нужном слове на конце «г».', review: true },
            { type: 'toggle', parts: ['stag', ''], key: 'e', target: 'stage', why: 'g перед e — «дж»: stage, сцена.', hint: 'Послушай конец нужного слова.', review: true },
            { type: 'toggle', parts: ['rac', ''], key: 'e', target: 'race', why: 'c перед e — «с»: race, гонка.', hint: 'В нужном слове на конце «с».' },
            { type: 'toggle', parts: ['cag', ''], key: 'e', target: 'cage', why: 'В cage сразу два хамелеона: c перед a — «к», g перед e — «дж». cage, клетка.', hint: 'Послушай конец нужного слова.', review: true },
            { type: 'listen', ru: 'город', prompt: 'Это слово значит «город». Как оно пишется по-настоящему?', say: 'city', options: ['sity', 'city'], answer: 'city', why: 'Звук «с» перед i часто пишут c: city, circle.', hint: 'Вспомни хамелеона, который перед i звучит «с».', review: true },
            { type: 'listen', ru: 'счастливый', prompt: 'Это слово значит «счастливый». Как оно пишется по-настоящему?', say: 'happy', options: ['happi', 'happy'], answer: 'happy', why: '«и» на конце длинного слова обычно пишут y: happy, funny, baby.', hint: 'Вспомни, какая буква на конце длинного слова звучит «и».', review: true }
          ]
        },
        {
          id: 'student',
          intro: '{K} не замечает хамелеонов: у {него|неё} c всегда «к», g всегда «г», а y всегда одна. Послушай и скажи, {прав|права} ли {он|она}.',
          tasks: [
            { type: 'judge', word: 'city', says: 'kitty', ok: false, why: 'c перед i звучит «с»: city.', hint: 'Послушай начало: «с» или «к»?', review: true },
            { type: 'judge', word: 'cat', says: 'cat', ok: true, why: 'Верно: после c стоит a, значит «к».' },
            { type: 'judge', word: 'giant', says: 'guy ant', ok: false, why: 'g перед i звучит «дж»: giant.', hint: 'Послушай начало: «г» или «дж»?', review: true },
            { type: 'judge', word: 'my', says: 'my', ok: true, why: 'Правильно: y на конце короткого слова — «ай».' },
            { type: 'judge', word: 'happy', says: 'hap pie', ok: false, why: 'y на конце длинного слова — «и»: happy.', hint: 'Послушай конец слова: «ай» или «и»?', review: true },
            { type: 'judge', word: 'ice', says: 'ike', ok: false, why: 'c перед e звучит «с»: ice.', hint: 'Послушай конец слова: «с» или «к»?', review: true },
            { type: 'judge', word: 'go', says: 'go', ok: true, why: 'Верно: после g стоит o, значит «г».' },
            { type: 'judge', word: 'cent', says: 'kent', ok: false, why: 'c перед e звучит «с»: cent.', hint: 'Послушай начало: «с» или «к»?', review: true }
          ]
        }
      ]
    },

    /* ---------- Чтение. Сочетания с двумя голосами ---------- */
    {
      id: 'twovoices',
      track: 'read',
      title: 'Сочетания с двумя голосами',
      sub: 'book / moon, cow / snow',
      unlock: { rule: 'chameleons', step: 'clues' },
      card: {
        title: 'Сочетания с двумя голосами',
        text: 'У некоторых сочетаний два голоса. Точного правила нет, такие слова запоминаем на слух. Подсказка: перед k у oo обычно короткий голос (book, look, cook).',
        rows: [
          ['oo', 'долгое «уу»', 'moon, food'],
          ['oo', 'короткое «у»', 'book, look'],
          ['ow', '«ау»', 'cow, down'],
          ['ow', '«оу»', 'snow, slow'],
          ['ou', 'почти всегда «ау»', 'house, out'],
          ['oi, oy', '«ой»', 'coin, boy'],
          ['au, aw', 'долгое «о-о»', 'saw, sauce']
        ]
      },
      steps: [
        {
          id: 'clues',
          intro: 'Буквы одинаковые, а звучат по-разному. Будто у сочетания два голоса. Послушаем.',
          tasks: [
            {
              type: 'pairs',
              prompt: 'Послушай пары слов. Буквы одинаковые, а звук?',
              pairs: [['book', 'moon', 'oo'], ['cow', 'snow', 'ow'], ['look', 'food', 'oo'], ['now', 'know', 'ow']],
              need: 4
            },
            {
              type: 'choice',
              prompt: 'Как звучит oo в book и в moon?',
              words: ['book', 'moon'],
              options: [
                { text: 'По-разному: коротко и долго', ok: true, why: 'Да. У oo два голоса: короткое «у» в book и долгое «уу» в moon.' },
                { text: 'Одинаково', why: 'Послушай ещё раз: в book звук короткий, в moon долгий.' }
              ]
            },
            {
              type: 'choice',
              prompt: 'Как звучит ow в cow и в snow?',
              words: ['cow', 'snow'],
              options: [
                { text: 'В cow «ау», в snow «оу»', ok: true, why: 'Точно. У ow тоже два голоса: «ау» и «оу».' },
                { text: 'В обоих «ау»', why: 'Послушай snow: не «снау», а «сноу».' },
                { text: 'В обоих «оу»', why: 'Послушай cow: не «коу», а «кау».' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'А как звучит ou?',
              words: ['house', 'out', 'mouse'],
              row: true,
              options: [
                { text: 'ау', ok: true, why: 'Да: house, out, mouse. ou почти всегда «ау».' },
                { text: 'оу', why: '«оу» — это oa или ow, как в snow. Послушай house ещё раз.' },
                { text: 'у', why: 'Послушай out: не «ут», а «аут».' }
              ]
            },
            {
              type: 'choice',
              prompt: 'Как звучат oi и oy?',
              words: ['coin', 'boy', 'toy'],
              row: true,
              options: [
                { text: 'ой', ok: true, why: 'Да: oi в середине слова, oy на конце, а звук один — «ой».' },
                { text: 'ои', why: 'Две буквы, но звучат слитно: «ой».' },
                { text: 'оу', why: 'Послушай boy: не «боу», а «бой».' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'Как звучат au и aw?',
              words: ['saw', 'draw', 'sauce'],
              row: true,
              options: [
                { text: 'о-о', ok: true, why: 'Да: saw, draw, sauce. au и aw — долгое «о-о».' },
                { text: 'ау', why: 'Похоже по буквам, но звук другой. Послушай saw ещё раз.' },
                { text: 'оу', why: '«оу» — это snow или boat. Послушай saw ещё раз.' }
              ],
              review: true
            },
            { type: 'rule' },
            { type: 'listen', prompt: 'Проверим секрет. Какое слово ты слышишь?', say: 'book', options: ['book', 'boot'], answer: 'book', why: 'book: короткое «у». А boot, ботинок, — с долгим «уу».', hint: 'Послушай ещё раз: звук короткий или долгий?', review: true },
            { type: 'listen', prompt: 'Какое слово ты слышишь?', say: 'out', options: ['oat', 'out'], answer: 'out', why: 'out: ou звучит «ау».', hint: 'Послушай ещё раз: «ау» или «оу»?', review: true },
            { type: 'listen', prompt: 'Какое слово ты слышишь?', say: 'boy', options: ['bay', 'boy'], answer: 'boy', why: 'boy: oy звучит «ой».', hint: 'Послушай ещё раз: «эй» или «ой»?', review: true }
          ]
        },
        {
          id: 'workshop',
          intro: 'Твой инструмент — вторая буква сочетания. Поставь её или убери, чтобы слово зазвучало как надо.',
          tasks: [
            { type: 'toggle', parts: ['go', 'd'], key: 'o', target: 'good', why: 'Тут у oo короткий голос: good, хороший.', hint: 'В нужном слове «у», а не «о».', review: true },
            { type: 'toggle', parts: ['fo', 'd'], key: 'o', target: 'food', why: 'Тут у oo долгий голос: food, еда.', hint: 'В нужном слове долгое «уу».', review: true },
            { type: 'toggle', parts: ['ho', 'se'], key: 'u', target: 'house', why: 'ou — «ау»: house, дом. А без u получится hose, шланг.', hint: 'В нужном слове «ау».', review: true },
            { type: 'toggle', parts: ['sho', 't'], key: 'u', target: 'shout', why: 'ou — «ау»: shout, кричать.', hint: 'В нужном слове «ау».', review: true },
            { type: 'toggle', parts: ['co', 'n'], key: 'i', target: 'coin', why: 'oi — «ой»: coin, монета.', hint: 'В нужном слове «ой».', review: true },
            { type: 'toggle', parts: ['bo', ''], key: 'y', target: 'boy', why: 'oy — «ой»: boy, мальчик.', hint: 'В нужном слове «ой».' },
            { type: 'listen', prompt: 'Какое слово ты слышишь?', say: 'saw', options: ['so', 'saw'], answer: 'saw', why: 'saw: aw — долгое «о-о». А so — «оу».', hint: 'Послушай ещё раз: «оу» или долгое «о-о»?', review: true },
            { type: 'listen', prompt: 'Как пишется слово, которое ты слышишь?', say: 'moon', options: ['mun', 'moon'], answer: 'moon', why: 'Долгое «уу» часто пишут oo: moon, food, pool.', hint: 'Вспомни сочетание с долгим «уу».', review: true }
          ]
        },
        {
          id: 'student',
          intro: '{K} знает у каждого сочетания только один голос. Послушай и скажи, {прав|права} ли {он|она}.',
          tasks: [
            { type: 'judge', word: 'look', says: 'luke', ok: false, why: 'Перед k у oo короткий голос: look.', hint: 'Послушай: звук был короткий?', review: true },
            { type: 'judge', word: 'moon', says: 'moon', ok: true, why: 'Верно: в moon у oo долгий голос.' },
            { type: 'judge', word: 'now', says: 'know', ok: false, why: 'В now ow звучит «ау»: now, сейчас.', hint: 'Послушай: я {сказал|сказала} «ау» или «оу»?', review: true },
            { type: 'judge', word: 'house', says: 'hose', ok: false, why: 'ou — «ау»: house.', hint: 'Послушай середину слова.', review: true },
            { type: 'judge', word: 'boy', says: 'boy', ok: true, why: 'Правильно: oy — «ой».' },
            { type: 'judge', word: 'cook', says: 'kook', ok: false, why: 'Перед k у oo короткий голос: cook.', hint: 'Послушай: звук был короткий?', review: true },
            { type: 'judge', word: 'food', says: 'food', ok: true, why: 'Верно: в food у oo долгий голос.' },
            { type: 'judge', word: 'coin', says: 'cone', ok: false, why: 'oi — «ой»: coin.', hint: 'Послушай: я {сказал|сказала} «ой»?', review: true }
          ]
        }
      ]
    },

    /* ---------- Чтение. Хвосты слов ---------- */
    {
      id: 'tails',
      track: 'read',
      title: 'Хвосты слов',
      sub: '-ed, -s, -ing, -tion, -le',
      unlock: { rule: 'twovoices', step: 'clues' },
      card: {
        title: 'Хвосты слов',
        text: 'Хвосты прицепляются к концу слова и читаются по-своему, не по буквам. Узнаешь хвост — прочитаешь и длинное слово.',
        rows: [
          ['-ed', 'после t и d звучит «ид»', 'wanted, needed'],
          ['-ed', 'после p, k, s, sh, ch, f звучит «т»', 'jumped, looked'],
          ['-ed', 'в остальных словах «д»', 'played, opened'],
          ['-s', '«с» или «з»', 'cats, dogs'],
          ['-es', 'после s, sh, ch, x звучит «из»', 'boxes, wishes'],
          ['-ing', '«инг», g почти не слышно', 'playing, reading'],
          ['-tion', '«шн»', 'station, action'],
          ['-ture', '«чэ»', 'picture, nature'],
          ['-le', '«л», e молчит', 'table, little']
        ]
      },
      steps: [
        {
          id: 'clues',
          intro: 'К словам прицепляются хвосты: -ed, -es, -tion. Читать их по буквам нельзя. Послушаем, как они звучат на самом деле.',
          tasks: [
            {
              type: 'pairs',
              prompt: 'Послушай пары слов. Как звучит хвост?',
              pairs: [['jump', 'jumped', 'ed'], ['play', 'played', 'ed'], ['want', 'wanted', 'ed'], ['box', 'boxes', 'es']],
              need: 4
            },
            {
              type: 'choice',
              prompt: 'Как звучит -ed в этих словах?',
              words: ['jumped', 'looked', 'washed'],
              row: true,
              options: [
                { text: 'т', ok: true, why: 'Да: после p, k, sh хвост -ed звучит «т». Никакого «ед»!' },
                { text: 'ед', why: 'Послушай jumped: не «джампед», а «джампт».' },
                { text: 'д', why: 'Почти! Но после p, k, sh звук глухой, «т».' }
              ]
            },
            {
              type: 'choice',
              prompt: 'А тут как звучит -ed?',
              words: ['wanted', 'needed', 'painted'],
              row: true,
              options: [
                { text: 'ид', ok: true, why: 'Да: после t и d хвост звучит «ид». Иначе его просто не было бы слышно.' },
                { text: 'т', why: 'Послушай wanted: «уонтид», хвост слышно целиком.' },
                { text: 'д', why: 'Послушай needed ещё раз: там «ид».' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'А в этих словах?',
              words: ['played', 'opened', 'cleaned'],
              row: true,
              options: [
                { text: 'д', ok: true, why: 'Да: в остальных словах -ed — просто «д». У хвоста -ed три голоса: «т», «ид» и «д».' },
                { text: 'ид', why: '«ид» бывает только после t и d. Послушай played.' },
                { text: 'т', why: 'Послушай played: «плэйд», звук звонкий.' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'Как звучит -tion?',
              words: ['station', 'action', 'nation'],
              row: true,
              options: [
                { text: 'шн', ok: true, why: 'Да: station — «стэйшн». По-русски «станция», а по-английски никакого «ция».' },
                { text: 'тион', why: 'Послушай station: хвост короткий, «шн».' },
                { text: 'ция', why: 'Так в русском. А в английском «шн».' }
              ]
            },
            { type: 'tapletter', word: 'table', silent: [4], why: 'В хвосте -le буква e молчит: table — «тэйбл».', hint: 'Послушай конец слова: какую букву не слышно?', review: true },
            {
              type: 'choice',
              prompt: 'Как звучит -ture?',
              words: ['picture', 'nature'],
              row: true,
              options: [
                { text: 'чэ', ok: true, why: 'Да: picture — «пикчэ», nature — «нэйчэ».' },
                { text: 'тур', why: 'Послушай picture: не «пиктур», а «пикчэ».' },
                { text: 'тюр', why: 'Послушай nature ещё раз: на конце «чэ».' }
              ],
              review: true
            },
            { type: 'rule' },
            { type: 'listen', prompt: 'Проверим секрет. Какое слово ты слышишь?', say: 'jumped', options: ['jump', 'jumped'], answer: 'jumped', why: 'jumped: на конце короткое «т», это хвост -ed.', hint: 'Послушай самый конец слова.', review: true },
            { type: 'listen', prompt: 'Какое слово ты слышишь?', say: 'boxes', options: ['box', 'boxes'], answer: 'boxes', why: 'boxes: хвост -es звучит «из».', hint: 'Послушай: на конце есть «из»?', review: true }
          ]
        },
        {
          id: 'workshop',
          intro: 'Твой инструмент — хвост. Прицепи его к слову или отцепи, чтобы слово зазвучало как надо.',
          tasks: [
            { type: 'toggle', parts: ['jump', ''], key: 'ed', target: 'jumped', why: 'jumped, прыгнул: после p хвост -ed звучит «т».', hint: 'В нужном слове на конце короткое «т».', review: true },
            { type: 'toggle', parts: ['want', ''], key: 'ed', target: 'wanted', why: 'wanted, хотел: после t хвост -ed звучит «ид».', hint: 'В нужном слове на конце «ид».', review: true },
            { type: 'toggle', parts: ['play', ''], key: 'ed', on: true, target: 'play', why: 'Без хвоста: play, играть.', hint: 'В нужном слове хвоста нет.', review: true },
            { type: 'toggle', parts: ['box', ''], key: 'es', target: 'boxes', why: 'boxes, коробки: после x хвост -es звучит «из».', hint: 'В нужном слове на конце «из».', review: true },
            { type: 'toggle', parts: ['read', ''], key: 'ing', target: 'reading', why: 'reading: хвост -ing, «инг».', hint: 'В нужном слове на конце «инг».' },
            { type: 'toggle', parts: ['clean', ''], key: 'ed', target: 'cleaned', why: 'cleaned, убрал: тут -ed звучит просто «д».', hint: 'Послушай конец нужного слова.', review: true },
            { type: 'tapletter', word: 'little', silent: [5], why: 'В хвосте -le буква e молчит: little — «литл».', hint: 'Послушай конец слова.', review: true },
            { type: 'listen', ru: 'станция', prompt: 'Это слово значит «станция». Как оно пишется по-настоящему?', say: 'station', options: ['stashun', 'station'], answer: 'station', why: 'Звук «шн» на конце пишут -tion: station, action, nation.', hint: 'Вспомни хвост, который звучит «шн».', review: true }
          ]
        },
        {
          id: 'student',
          intro: '{K} читает хвосты по буквам. Послушай и скажи, {прав|права} ли {он|она}.',
          tasks: [
            { type: 'judge', word: 'jumped', says: 'jump ed', ok: false, why: 'После p хвост -ed звучит «т»: jumped.', hint: 'Послушай хвост: «т» или «ед»?', review: true },
            { type: 'judge', word: 'wanted', says: 'wanted', ok: true, why: 'Верно: после t хвост звучит «ид».' },
            { type: 'judge', word: 'played', says: 'play ed', ok: false, why: 'Тут -ed — просто «д»: played.', hint: 'Послушай хвост: «д» или «ед»?', review: true },
            { type: 'judge', word: 'station', says: 'stay tee on', ok: false, why: '-tion звучит «шн»: station.', hint: 'Послушай конец слова.', review: true },
            { type: 'judge', word: 'boxes', says: 'boxes', ok: true, why: 'Правильно: -es после x звучит «из».' },
            { type: 'judge', word: 'table', says: 'tab lee', ok: false, why: 'В -le буква e молчит: table.', hint: 'Послушай конец слова.', review: true },
            { type: 'judge', word: 'picture', says: 'pick tour', ok: false, why: '-ture звучит «чэ»: picture.', hint: 'Послушай конец слова.', review: true },
            { type: 'judge', word: 'reading', says: 'reading', ok: true, why: 'Верно: -ing — «инг».' }
          ]
        }
      ]
    },

    /* ---------- Чтение. Нарушители ---------- */
    {
      id: 'rebels',
      track: 'read',
      title: 'Нарушители',
      sub: 'the, said, was, one, come',
      unlock: { rule: 'tails', step: 'clues' },
      card: {
        title: 'Нарушители',
        text: 'Эти слова не слушаются правил. Их не вычисляют, а узнают в лицо. Хорошая новость: их немного, а встречаются они на каждом шагу, так что запомнятся быстро.',
        rows: [
          ['said', '«сэд», а не «сэйд»', 'said'],
          ['was', '«уоз»', 'was'],
          ['one', '«уан»', 'one'],
          ['come', 'o звучит «а», и в some тоже', 'come, some'],
          ['have', 'e на конце не волшебная, и в give тоже', 'have, give'],
          ['does', '«даз»', 'does'],
          ['bread', 'ea звучит «э», и в head тоже', 'bread, head'],
          ['the', 'язык между зубами: «зэ»', 'the']
        ]
      },
      steps: [
        {
          id: 'clues',
          intro: 'Ты уже знаешь почти все секреты. Но есть слова, которые их нарушают. Поймаем их!',
          tasks: [
            {
              type: 'pairs',
              prompt: 'Послушай пары. Буквы похожи, а звучат?',
              pairs: [['paid', 'said', 'ai'], ['home', 'come', 'o'], ['bead', 'bread', 'ea'], ['five', 'give', 'i']],
              need: 4
            },
            {
              type: 'choice',
              prompt: 'Что не так со словом said?',
              words: ['paid', 'said'],
              options: [
                { text: 'ai звучит «э», а не «эй»', ok: true, why: 'Да. По правилам было бы «сэйд», а на деле «сэд». said — нарушитель.' },
                { text: 'Ничего, читается по правилам', why: 'Послушай: paid — «пэйд», а said — «сэд».' }
              ]
            },
            {
              type: 'choice',
              prompt: 'Работает ли волшебная e в give и have?',
              words: ['give', 'have', 'live'],
              options: [
                { text: 'Нет: e молчит, но гласную не меняет', ok: true, why: 'Да. Английские слова почти не кончаются на v, поэтому e ставят просто для порядка. Гласная остаётся короткой.' },
                { text: 'Да: i звучит «ай»', why: 'Послушай give: «гив», а не «гайв».' }
              ]
            },
            {
              type: 'choice',
              prompt: 'Как звучит o в этих словах?',
              words: ['come', 'some', 'love'],
              row: true,
              options: [
                { text: 'а', ok: true, why: 'Да: «кам», «сам», «лав». Буква o здесь звучит как короткое «а».' },
                { text: 'оу', why: 'Так было бы по правилам, как в home. Но эти слова — нарушители.' },
                { text: 'о', why: 'Послушай come: «кам».' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'Как звучит ea в этих словах?',
              words: ['bread', 'head'],
              row: true,
              options: [
                { text: 'э', ok: true, why: 'Да: «брэд», «хэд». Обычно ea — «и», но эти слова нарушают правило.' },
                { text: 'и', why: 'Так было бы по правилам, как в sea. Послушай bread.' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'Как звучат one и was?',
              words: ['one', 'was'],
              options: [
                { text: 'one — «уан», was — «уоз»', ok: true, why: 'Точно. Оба читаются совсем не по буквам.' },
                { text: 'one — «оун», was — «уэс»', why: 'Так было бы по правилам. Но эти двое — нарушители.' }
              ]
            },
            { type: 'rule' },
            { type: 'listen', ru: 'сказал', prompt: 'Это слово значит «сказал». Как оно пишется по-настоящему?', say: 'said', options: ['sed', 'said'], answer: 'said', why: 'Звучит «сэд», а пишется said. Нарушитель!', hint: 'Вспомни нарушителя с ai.', review: true },
            { type: 'listen', ru: 'делает', prompt: 'Это слово значит «делает». Как оно пишется по-настоящему?', say: 'does', options: ['duz', 'does'], answer: 'does', why: 'Звучит «даз», а пишется does.', hint: 'Это слово начинается с do.', review: true }
          ]
        },
        {
          id: 'workshop',
          intro: 'Твой инструмент — память. Нарушителей не вычисляют, их узнают в лицо. Найди их среди честных слов.',
          tasks: [
            {
              type: 'choice',
              prompt: 'Какое слово читается не по правилам? Прочитай про себя.',
              row: true,
              options: [
                { text: 'cake', why: 'cake читается честно: волшебная e делает a «эй».' },
                { text: 'have', ok: true, why: 'Да. В cake и game волшебная e работает, а have — нарушитель: «хэв».' },
                { text: 'game', why: 'game читается честно: «гэйм».' }
              ],
              review: true
            },
            { type: 'tapletter', word: 'have', silent: [3], why: 'e в have молчит и ничего не меняет: «хэв».', review: true },
            {
              type: 'choice',
              prompt: 'Какое слово читается не по правилам? Прочитай про себя.',
              row: true,
              options: [
                { text: 'home', why: 'home честное: o звучит «оу».' },
                { text: 'come', ok: true, why: 'Да: come звучит «кам». Нарушитель!' },
                { text: 'bone', why: 'bone честное: «боун».' }
              ],
              review: true
            },
            { type: 'listen', ru: 'был', prompt: 'Это слово значит «был». Как оно пишется по-настоящему?', say: 'was', options: ['woz', 'was'], answer: 'was', why: 'Звучит «уоз», а пишется was.', review: true },
            {
              type: 'choice',
              prompt: 'Какое слово читается не по правилам? Прочитай про себя.',
              row: true,
              options: [
                { text: 'paid', why: 'paid честное: ai — «эй».' },
                { text: 'said', ok: true, why: 'Да: said звучит «сэд».' },
                { text: 'rain', why: 'rain честное: ai — «эй».' }
              ],
              review: true
            },
            { type: 'listen', ru: 'голова', prompt: 'Это слово значит «голова». Как оно пишется по-настоящему?', say: 'head', options: ['hed', 'head'], answer: 'head', why: 'Звучит «хэд», а пишется head, как bread.', review: true },
            { type: 'tapletter', word: 'some', silent: [3], why: 'e в some молчит, но o не делает «оу»: «сам».', review: true },
            { type: 'listen', ru: 'один', prompt: 'Это слово значит «один». Как оно пишется по-настоящему?', say: 'one', options: ['wun', 'one'], answer: 'one', why: 'Звучит «уан», а пишется one. Главный нарушитель!', review: true }
          ]
        },
        {
          id: 'student',
          intro: '{K} так хорошо {выучил|выучила} секреты, что и нарушителей читает по правилам. Послушай и скажи, {прав|права} ли {он|она}.',
          tasks: [
            { type: 'judge', word: 'said', says: 'sade', ok: false, why: 'said — нарушитель, звучит «сэд».', hint: 'Послушай: я {сказал|сказала} «сэд»?', review: true },
            { type: 'judge', word: 'have', says: 'have', ok: true, why: 'Верно: «хэв».' },
            { type: 'judge', word: 'give', says: 'jive', ok: false, why: 'give — нарушитель: g звучит «г», i короткая.', hint: 'Послушай начало и середину слова.', review: true },
            { type: 'judge', word: 'come', says: 'comb', ok: false, why: 'come звучит «кам».', hint: 'Послушай середину слова.', review: true },
            { type: 'judge', word: 'one', says: 'own', ok: false, why: 'one звучит «уан».', hint: 'Послушай: я {сказал|сказала} «уан»?', review: true },
            { type: 'judge', word: 'the', says: 'the', ok: true, why: 'Правильно: язык между зубами.' },
            { type: 'judge', word: 'bread', says: 'breed', ok: false, why: 'В bread ea звучит «э»: «брэд».', hint: 'Послушай: «и» или «э»?', review: true },
            { type: 'judge', word: 'was', says: 'was', ok: true, why: 'Верно: «уоз».' }
          ]
        }
      ]
    },

    /* ---------- Предложения. Кухня: хвостик -s ---------- */
    {
      id: 's',
      track: 'gram',
      room: 'kitchen',
      title: 'Хвостик -s',
      sub: 'She likes milk',
      unlock: { rule: 'be', step: 'clues' },
      hint: 'Посмотри, кто стоит первым: он, она, кто-то один — или много (и I, you)?',
      card: {
        title: 'Хвостик -s',
        text: 'Когда «кто» — это он, она или кто-то один (мама, кот), к действию прирастает хвостик -s. С I, you, we, they хвостика нет.',
        formula: [['he / she / it', 'who'], ['действие + s', 'verb'], ['что', 'obj']],
        bridges: [
          ['I, you, we, they', 'like'],
          ['he, she, it — один кто-то', 'likes']
        ],
        examples: ['I like milk.', 'She likes milk.', 'The cat eats fish.']
      },
      steps: [
        {
          id: 'clues',
          intro: 'На кухне котёнок подслушал, кто что любит. В некоторых фразах у действия вырос хвостик. Найдём, откуда он берётся.',
          tasks: [
            {
              type: 'compare',
              prompt: 'Сравни. Нажимай на английские фразы, чтобы послушать.',
              rows: [
                { ru: 'Я люблю молоко', en: [['I', 'who'], ['like', 'verb'], ['milk', 'obj']] },
                { ru: 'Она любит молоко', en: [['She', 'who'], ['likes', 'verb'], ['milk', 'obj']] },
                { ru: 'Кот ест рыбу', en: [['The cat', 'who'], ['eats', 'verb'], ['fish', 'obj']] }
              ],
              need: 2
            },
            {
              type: 'choice',
              prompt: 'Чем like отличается от likes?',
              options: [
                { text: 'У likes на конце s', ok: true, why: 'Да! Это хвостик. Осталось понять, когда он вырастает.' },
                { text: 'Ничем, это одно и то же', why: 'Послушай ещё раз: в likes слышно s на конце.' },
                { text: 'likes — это «любил»', why: 'Нет, оба слова про сейчас: «люблю» и «любит».' }
              ]
            },
            {
              type: 'groups',
              prompt: 'Посмотри, у кого вырастает хвостик.',
              hl: '\\b(likes)\\b',
              groups: [
                ['I like milk.', 'You like milk.', 'We like milk.', 'They like milk.'],
                ['He likes milk.', 'She likes milk.', 'It likes milk.']
              ]
            },
            {
              type: 'choice',
              prompt: 'У кого хвостик -s?',
              row: true,
              options: [
                { text: 'he, she, it', ok: true, why: 'Верно: когда кто-то один и это не I и не you.' },
                { text: 'I, you, we, they', why: 'Посмотри ещё раз на группы: у них like без хвостика.' }
              ]
            },
            {
              type: 'choice',
              prompt: 'Какое действие нужно?',
              sentence: 'She ___ fish.',
              row: true,
              options: [
                { text: 'eat', why: 'she — одна. Вспомни про хвостик.' },
                { text: 'eats', ok: true, why: 'she — одна, значит eats.' }
              ]
            },
            { type: 'rule' },
            {
              type: 'choice',
              prompt: 'Какое действие нужно?',
              sentence: 'The cat ___ milk.',
              row: true,
              options: [
                { text: 'drink', why: 'Кот один — нужен хвостик.' },
                { text: 'drinks', ok: true, why: 'Кот один, как it, значит drinks.' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'А тут?',
              sentence: 'We ___ soup.',
              row: true,
              options: [
                { text: 'cook', ok: true, why: 'we — это много, хвостик не нужен.' },
                { text: 'cooks', why: 'we — это много. Хвостик только у he, she, it.' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'Мама — это she. Какое действие нужно?',
              sentence: 'My mom ___ coffee.',
              row: true,
              options: [
                { text: 'like', why: 'Мама одна, как she. Нужен хвостик.' },
                { text: 'likes', ok: true, why: 'Мама — это she, значит likes.' }
              ],
              review: true
            }
          ]
        },
        {
          id: 'workshop',
          intro: 'Твой инструмент — смена героя. Нажимаешь кнопку, «кто» меняется, и действие ломается. Почини его.',
          tasks: [
            { type: 'fix', before: [['I', 'who'], ['like', 'verb'], ['milk', 'obj']], after: [['She', 'who'], ['like', 'verb'], ['milk', 'obj']], broken: 1, options: ['like', 'likes'], answer: 'likes', why: 'she — одна, значит хвостик: likes.', review: true },
            { type: 'fix', before: [['She', 'who'], ['eats', 'verb'], ['fish', 'obj']], after: [['We', 'who'], ['eats', 'verb'], ['fish', 'obj']], broken: 1, options: ['eat', 'eats'], answer: 'eat', why: 'we — это много, хвостик отваливается: eat.', review: true },
            { type: 'fix', before: [['The cat', 'who'], ['drinks', 'verb'], ['milk', 'obj']], tool: { text: 'Сделать котов много' }, question: 'Котов стало много. Какое теперь действие?', after: [['The cats', 'who'], ['drinks', 'verb'], ['milk', 'obj']], broken: 1, options: ['drink', 'drinks'], answer: 'drink', why: 'cats — много котов. Хвостик s теперь у котов, а у действия его нет.', review: true },
            { type: 'fix', before: [['We', 'who'], ['cook', 'verb'], ['soup', 'obj']], after: [['Mom', 'who'], ['cook', 'verb'], ['soup', 'obj']], broken: 1, options: ['cook', 'cooks'], answer: 'cooks', why: 'Мама одна, как she: cooks.', review: true },
            { type: 'fix', before: [['You', 'who'], ['make', 'verb'], ['tea', 'obj']], after: [['He', 'who'], ['make', 'verb'], ['tea', 'obj']], broken: 1, options: ['make', 'makes'], answer: 'makes', why: 'he — один, значит makes.', review: true },
            {
              type: 'build',
              prompt: 'Собери. Одно слово не подходит',
              ru: 'Кот любит сыр',
              blocks: [['like', 'verb'], ['cheese', 'obj'], ['The cat', 'who'], ['likes', 'verb']],
              answer: ['The cat', 'likes', 'cheese'],
              why: 'Кот один — хвостик на месте.',
              review: true
            },
            {
              type: 'build',
              prompt: 'Собери. Одно слово не подходит',
              ru: 'Мы едим хлеб',
              blocks: [['eats', 'verb'], ['bread', 'obj'], ['We', 'who'], ['eat', 'verb']],
              answer: ['We', 'eat', 'bread'],
              why: 'we — много, хвостик не нужен.',
              review: true
            },
            {
              type: 'build',
              prompt: 'Собери. Одно слово не подходит',
              ru: 'Мама пьёт чай на кухне',
              blocks: [['in the kitchen', 'where'], ['drink', 'verb'], ['Mom', 'who'], ['tea', 'obj'], ['drinks', 'verb']],
              answer: ['Mom', 'drinks', 'tea', 'in the kitchen'],
              why: 'Хвостик у действия, а «где» — после «что».',
              review: true
            }
          ]
        },
        {
          id: 'student',
          intro: '{K} то забывает хвостик, то цепляет его не туда. Найди {его|её} ошибки.',
          tasks: [
            { type: 'taperr', ru: 'Она любит молоко', tokens: ['She', 'like', 'milk.'], bad: 1, fix: 'likes', options: ['like', 'likes'], why: 'she — одна, значит хвостик: likes.', review: true },
            {
              type: 'choice',
              kitten: { wrote: 'My cat eat fish.', ru: 'Мой кот ест рыбу' },
              prompt: 'Как правильно?',
              options: [
                { text: 'My cat eats fish.', ok: true, why: 'Я {забыл|забыла} хвостик. Кот один — значит eats.' },
                { text: 'My cat eats fishs.', why: 'Хвостик нужен действию, а не рыбе.' },
                { text: 'My cat is eat fish.', why: 'Мостик is тут не нужен: есть действие eat.' }
              ],
              review: true
            },
            { type: 'taperr', ru: 'Мы готовим суп', tokens: ['We', 'cooks', 'soup.'], bad: 1, fix: 'cook', options: ['cook', 'cooks'], why: 'we — это много, хвостик не нужен: cook.', review: true },
            { type: 'judge', ru: 'Папа пьёт кофе', wrote: 'Dad drinks coffee.', ok: true, why: 'Всё верно: папа один, хвостик на месте.' },
            { type: 'judge', ru: 'Я люблю сыр', wrote: 'I likes cheese.', ok: false, why: 'С I хвостика нет: I like cheese.', review: true },
            { type: 'taperr', ru: 'Котёнок пьёт молоко', tokens: ['The', 'kitten', 'drink', 'milk.'], bad: 2, fix: 'drinks', options: ['drink', 'drinks'], why: 'Котёнок один, как it: drinks.', review: true },
            {
              type: 'choice',
              kitten: { wrote: 'She is like tea.', ru: 'Она любит чай' },
              prompt: 'Как правильно?',
              options: [
                { text: 'She likes tea.', ok: true, why: 'Мостик is здесь лишний: есть действие like, ему нужен только хвостик.' },
                { text: 'She like tea.', why: 'Мостик убрали, а хвостик забыли.' },
                { text: 'She is likes tea.', why: 'Мостик is здесь не нужен: действие уже есть.' }
              ],
              review: true
            }
          ]
        }
      ]
    },

    /* ---------- Предложения. Кухня: помощник do ---------- */
    {
      id: 'do',
      track: 'gram',
      room: 'kitchen',
      title: 'Помощник do',
      sub: 'Do you like fish?',
      unlock: { rule: 's', step: 'clues' },
      hint: 'Вспомни: с I, you, we, they — do. С he, she, it — does, и тогда у действия хвостика нет.',
      card: {
        title: 'Помощник do',
        text: 'Чтобы спросить или сказать «не», английскому нужен помощник do. В вопросе он встаёт в самое начало, в «не» — перед действием. С he, she, it помощник забирает хвостик -s себе: does. А действие остаётся без хвостика.',
        formula: [['Do / Does', 'help'], ['кто', 'who'], ['действие', 'verb'], ['что ?', 'obj']],
        bridges: [
          ['I, you, we, they', "do / don't"],
          ['he, she, it', "does / doesn't"]
        ],
        examples: ['Do you like milk?', 'Does she eat fish?', "I don't like soup.", "She doesn't eat cheese."]
      },
      steps: [
        {
          id: 'clues',
          intro: 'Котёнок хочет спросить, кто что любит. По-русски вопрос — это просто интонация. А в английском?',
          tasks: [
            {
              type: 'compare',
              prompt: 'Сравни. Нажимай на английские фразы, чтобы послушать.',
              rows: [
                { ru: 'Ты любишь молоко', en: [['You', 'who'], ['like', 'verb'], ['milk', 'obj']] },
                { ru: 'Ты любишь молоко?', en: [['Do', 'help'], ['you', 'who'], ['like', 'verb'], ['milk?', 'obj']] },
                { ru: 'Я не люблю суп', en: [['I', 'who'], ["don't", 'help'], ['like', 'verb'], ['soup', 'obj']] }
              ],
              need: 2
            },
            {
              type: 'choice',
              prompt: 'Какое слово появилось в вопросе и в «не»?',
              options: [
                { text: 'do', ok: true, why: 'Да! Это помощник. Сам он ничего не значит, просто помогает спросить или сказать «не». don\'t — это do + not.' },
                { text: 'like', why: 'like было и в обычной фразе.' },
                { text: 'you', why: 'you было и в обычной фразе. Ищи новое слово.' }
              ]
            },
            {
              type: 'groups',
              prompt: 'Посмотри: с he, she, it помощник другой.',
              hl: "\\b(Do|Does)\\b",
              groups: [
                ['Do you like milk?', 'Do they like milk?'],
                ['Does he like milk?', 'Does she like milk?', 'Does it like milk?']
              ]
            },
            {
              type: 'choice',
              prompt: 'Сравни две фразы. Куда делся хвостик -s у likes?',
              words: ['She likes milk.', 'Does she like milk?'],
              options: [
                { text: 'Переехал в does', ok: true, why: 'Да! do + s = does. Хвостик один, и его забирает помощник.' },
                { text: 'Пропал совсем', why: 'Посмотри на does внимательно: d-o-e-s. Вот он!' },
                { text: 'Хвостика и не было', why: 'Был: She likes milk. Послушай первую фразу.' }
              ]
            },
            {
              type: 'choice',
              prompt: 'Какой помощник нужен?',
              sentence: '___ you like fish?',
              row: true,
              options: [
                { text: 'Do', ok: true, why: 'you — без хвостика, значит Do.' },
                { text: 'Does', why: 'Does — только для he, she, it.' }
              ]
            },
            { type: 'rule' },
            {
              type: 'choice',
              prompt: 'Какой помощник нужен?',
              sentence: '___ the cat like fish?',
              row: true,
              options: [
                { text: 'Do', why: 'Кот один, как it. Помощнику нужен хвостик.' },
                { text: 'Does', ok: true, why: 'Кот один, значит Does.' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'Как сказать «не»?',
              sentence: 'She ___ eat soup.',
              row: true,
              options: [
                { text: "don't", why: 'she — одна. Помощнику нужен хвостик.' },
                { text: "doesn't", ok: true, why: "she — одна: doesn't." }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'Нужен ли хвостик действию?',
              sentence: 'Does he ___ tea?',
              row: true,
              options: [
                { text: 'like', ok: true, why: 'Хвостик уже у does. Двух хвостиков в одной фразе не бывает.' },
                { text: 'likes', why: 'Хвостик уже забрал помощник does.' }
              ],
              review: true
            }
          ]
        },
        {
          id: 'workshop',
          intro: 'Твои инструменты — «?» и «не». Нажми, и предложение перестроится. Почини, что сломалось.',
          tasks: [
            { type: 'fix', before: [['You', 'who'], ['like', 'verb'], ['milk', 'obj']], tool: { label: '?', text: 'Сделать вопрос' }, after: [['', 'help'], ['you', 'who'], ['like', 'verb'], ['milk', 'obj']], broken: 0, end: '?', options: ['Do', 'Does'], answer: 'Do', why: 'you — без хвостика, помощник Do.', review: true },
            { type: 'fix', before: [['She', 'who'], ['likes', 'verb'], ['fish', 'obj']], tool: { label: '?', text: 'Сделать вопрос' }, after: [['', 'help'], ['she', 'who'], ['like', 'verb'], ['fish', 'obj']], broken: 0, end: '?', options: ['Do', 'Does'], answer: 'Does', why: 'she — одна, помощник Does. Смотри: хвостик ушёл из likes в does.', review: true },
            { type: 'fix', before: [['I', 'who'], ['eat', 'verb'], ['cheese', 'obj']], tool: { label: 'не', text: 'Сказать «не»' }, after: [['I', 'who'], ['', 'help'], ['eat', 'verb'], ['cheese', 'obj']], broken: 1, options: ["don't", "doesn't"], answer: "don't", why: "С I помощник без хвостика: don't.", review: true },
            { type: 'fix', before: [['The cat', 'who'], ['drinks', 'verb'], ['coffee', 'obj']], tool: { label: 'не', text: 'Сказать «не»' }, after: [['The cat', 'who'], ["doesn't", 'help'], ['', 'verb'], ['coffee', 'obj']], broken: 2, options: ['drink', 'drinks'], answer: 'drink', question: 'Помощник встал. А какое теперь действие?', why: "Хвостик уже у doesn't, действию он не нужен. Кот не пьёт кофе — и правильно!", review: true },
            { type: 'fix', before: [['Mom', 'who'], ['cooks', 'verb'], ['soup', 'obj']], tool: { label: '?', text: 'Сделать вопрос' }, after: [['Does', 'help'], ['mom', 'who'], ['', 'verb'], ['soup', 'obj']], broken: 2, end: '?', options: ['cook', 'cooks'], answer: 'cook', question: 'Помощник встал. А какое теперь действие?', why: 'Хвостик забрал does, cook остаётся без него.', review: true },
            {
              type: 'build',
              prompt: 'Собери вопрос. Одно слово не подходит',
              ru: 'Ты любишь сыр?',
              blocks: [['like', 'verb'], ['Do', 'help'], ['cheese', 'obj'], ['you', 'who'], ['Does', 'help']],
              answer: ['Do', 'you', 'like', 'cheese'],
              end: '?',
              why: 'Помощник в начале, дальше обычный порядок.',
              review: true
            },
            {
              type: 'build',
              prompt: 'Собери. Одно слово не подходит',
              ru: 'Она не ест рыбу',
              blocks: [["doesn't", 'help'], ['She', 'who'], ['fish', 'obj'], ['eats', 'verb'], ['eat', 'verb']],
              answer: ['She', "doesn't", 'eat', 'fish'],
              why: "Хвостик у doesn't, а eat без него.",
              review: true
            },
            {
              type: 'build',
              prompt: 'Собери вопрос. Одно слово не подходит',
              ru: 'Котёнок любит молоко?',
              blocks: [['the kitten', 'who'], ['likes', 'verb'], ['Does', 'help'], ['milk', 'obj'], ['like', 'verb']],
              answer: ['Does', 'the kitten', 'like', 'milk'],
              end: '?',
              why: 'Котёнок один: Does, а like без хвостика.',
              review: true
            }
          ]
        },
        {
          id: 'student',
          intro: '{K} спрашивает по-русски, просто голосом. И путает do и does. Помоги {ему|ей}.',
          tasks: [
            {
              type: 'choice',
              kitten: { wrote: 'You like fish?', ru: 'Ты любишь рыбу?' },
              prompt: 'Как правильно?',
              options: [
                { text: 'Do you like fish?', ok: true, why: 'Я {забыл|забыла} помощника. По-русски вопрос — это интонация, а в английском нужен Do.' },
                { text: 'Does you like fish?', why: 'you — без хвостика, значит Do.' },
                { text: 'You do like fish?', why: 'В вопросе помощник встаёт в самое начало.' }
              ],
              review: true
            },
            { type: 'taperr', ru: 'Она любит чай?', tokens: ['Do', 'she', 'like', 'tea?'], bad: 0, fix: 'Does', options: ['Do', 'Does'], why: 'she — одна, помощник Does.', review: true },
            { type: 'taperr', ru: 'Я не люблю суп', tokens: ['I', "doesn't", 'like', 'soup.'], bad: 1, fix: "don't", options: ["don't", "doesn't"], why: "С I помощник без хвостика: don't.", review: true },
            { type: 'judge', ru: 'Кот не пьёт кофе', wrote: "The cat doesn't drink coffee.", ok: true, why: "Всё верно: хвостик у doesn't, а drink без него." },
            {
              type: 'choice',
              kitten: { wrote: "She don't eat cheese.", ru: 'Она не ест сыр' },
              prompt: 'Как правильно?',
              options: [
                { text: "She doesn't eat cheese.", ok: true, why: "she — одна, помощнику нужен хвостик: doesn't." },
                { text: "She doesn't eats cheese.", why: "Два хвостика — это слишком. Хватит одного в doesn't." },
                { text: 'She not eat cheese.', why: 'Без помощника «не» не работает.' }
              ],
              review: true
            },
            { type: 'taperr', ru: 'Мама готовит суп?', tokens: ['Does', 'mom', 'cooks', 'soup?'], bad: 2, fix: 'cook', options: ['cook', 'cooks'], why: 'Хвостик уже у does, cook остаётся без него.', review: true },
            { type: 'judge', ru: 'Ты любишь молоко?', wrote: 'Are you like milk?', ok: false, why: 'Частая ошибка! are тут не нужен: есть действие like, значит помощник Do. Do you like milk?', review: true },
            { type: 'judge', ru: 'Ты любишь котов?', wrote: 'Do you like cats?', ok: true, why: 'Всё верно: помощник Do в начале, like без хвостика.' }
          ]
        }
      ]
    },

    /* ---------- Скоро. Кухня ---------- */
    /* ---------- Предложения. Кухня: один и много ---------- */
    {
      id: 'plural',
      track: 'gram',
      room: 'kitchen',
      title: 'Один и много',
      sub: 'cup → cups',
      unlock: { rule: 'do', step: 'clues' },
      hint: 'Вспомни: почти всегда + s. После s, x, sh, ch — es. f на конце становится v: knife → knives. А хулиганы меняются целиком.',
      card: {
        title: 'Один и много',
        text: 'Чтобы из одной вещи сделать много, к слову прирастает -s. Если слово кончается на s, x, sh, ch, добавляется -es, иначе не выговорить. Если на конце f, она превращается в v: knife → knives. Так легче сказать — как у нас «нож» звучит с «ш», а «ножи» уже с «ж». А несколько слов-хулиганов меняются по-своему.',
        rows: [
          ['cup → cups', 'Почти всегда + s', 'two cups'],
          ['box → boxes', 'После s, x, sh, ch: + es', 'two boxes'],
          ['knife → knives', 'f → v + s: так легче сказать', 'two knives'],
          ['mouse → mice', 'Хулиган: новое слово', 'two mice'],
          ['fish → fish', 'Хулиган: не меняется', 'two fish']
        ],
        examples: ['I see two cups.', 'We have three boxes.', 'The cat likes mice.']
      },
      steps: [
        {
          id: 'clues',
          intro: 'Котёнок пересчитывает посуду на кухне: одна чашка, две чашки… Как английский говорит «много»?',
          tasks: [
            {
              type: 'pairs',
              prompt: 'Слева одна вещь, справа много. Нажимай на слова, чтобы послушать.',
              pairs: [['cup', 'cups', 's'], ['plate', 'plates', 's'], ['spoon', 'spoons', 's']],
              need: 2
            },
            {
              type: 'choice',
              prompt: 'Что меняется, когда вещей много?',
              options: [
                { text: 'На конце появляется s', ok: true, why: 'Да! Это хвостик «много». cup — одна чашка, cups — несколько.' },
                { text: 'Слово меняется целиком', why: 'Посмотри: cup и cups почти одинаковые. Отличается только конец.' },
                { text: 'Ничего не меняется', why: 'Послушай ещё раз: в cups на конце слышно s.' }
              ]
            },
            {
              type: 'pairs',
              prompt: 'А тут хвостик длиннее. Послушай.',
              pairs: [['box', 'boxes', 'es'], ['dish', 'dishes', 'es'], ['glass', 'glasses', 'es']],
              need: 2
            },
            {
              type: 'choice',
              prompt: 'Почему у box не просто s, а es?',
              options: [
                { text: 'boxs не выговорить, нужна гласная', ok: true, why: 'Точно! После s, x, sh, ch добавляем es, и появляется лишний слог: box-es.' },
                { text: 'Потому что box — длинное слово', why: 'box короткое. Дело в последней букве: x.' },
                { text: 'Просто так', why: 'Причина есть: попробуй сказать boxs — язык спотыкается.' }
              ]
            },
            {
              type: 'groups',
              prompt: 'Посмотри, где хвостик s, а где es.',
              hl: '((?<=x|sh|ss)es|s)\\b', suffix: true,
              groups: [
                ['two cups', 'three plates', 'four spoons'],
                ['two boxes', 'three dishes', 'four glasses']
              ]
            },
            {
              type: 'pairs',
              prompt: 'У этих слов на конце f. Послушай, что с ней случается.',
              pairs: [['knife', 'knives', 'ves'], ['leaf', 'leaves', 'ves'], ['wolf', 'wolves', 'ves']],
              need: 2
            },
            {
              type: 'choice',
              prompt: 'Почему knife → knives, а не knifes?',
              options: [
                { text: 'f стала звонкой v: так легче сказать', ok: true, why: 'Да! Когда прирастает хвостик, f превращается в v: knife → knives, leaf → leaves. Так бывает и в русском: в слове «нож» на конце слышно «ш», а в «ножи» уже «ж».' },
                { text: 'Потому что ножей много', why: 'Ножей много — поэтому есть хвостик s. А v вместо f появилась, чтобы легче было сказать.' },
                { text: 'Это ошибка, надо knifes', why: 'knifes так не пишут. Послушай ещё раз: в knives слышно «в».' }
              ]
            },
            {
              type: 'pairs',
              prompt: 'А это слова-хулиганы. Послушай, что с ними происходит.',
              pairs: [['mouse', 'mice', 'ice'], ['fish', 'fish', ' '], ['child', 'children', 'ren']],
              need: 2
            },
            { type: 'rule' },
            {
              type: 'choice',
              prompt: 'Две чашки — как сказать?',
              sentence: 'two ___',
              row: true,
              options: [
                { text: 'cup', why: 'Чашек две — нужен хвостик.' },
                { text: 'cups', ok: true, why: 'Две чашки — cups.' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'Три коробки?',
              sentence: 'three ___',
              row: true,
              options: [
                { text: 'boxs', why: 'boxs не выговорить. После x нужно es.' },
                { text: 'boxes', ok: true, why: 'После x добавляем es: boxes.' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'Две мышки?',
              sentence: 'two ___',
              row: true,
              options: [
                { text: 'mouses', why: 'mouse — хулиган, он меняется целиком.' },
                { text: 'mice', ok: true, why: 'Хулиган: mouse → mice.' }
              ],
              review: true
            }
          ]
        },
        {
          id: 'workshop',
          intro: 'Твой инструмент — «Сделать много». Нажимаешь кнопку, вещей становится больше, а слово ломается. Почини его.',
          tasks: [
            { type: 'fix', prompt: 'Нажми на кнопку: вещей станет больше.', before: [['one', 'num'], ['cup', 'obj']], tool: { text: 'Сделать две' }, question: 'Чашек стало две. Как теперь сказать?', after: [['two', 'num'], ['cup', 'obj']], broken: 1, options: ['cup', 'cups'], answer: 'cups', why: 'Почти всегда просто + s: cups.', review: true },
            { type: 'fix', prompt: 'Нажми на кнопку: вещей станет больше.', before: [['one', 'num'], ['plate', 'obj']], tool: { text: 'Сделать четыре' }, question: 'Тарелок стало четыре. Как теперь сказать?', after: [['four', 'num'], ['plate', 'obj']], broken: 1, options: ['plate', 'plates'], answer: 'plates', why: 'Просто + s: plates.', review: true },
            { type: 'fix', prompt: 'Нажми на кнопку: вещей станет больше.', before: [['one', 'num'], ['box', 'obj']], tool: { text: 'Сделать три' }, question: 'Коробок стало три. Как теперь сказать?', after: [['three', 'num'], ['box', 'obj']], broken: 1, options: ['boxs', 'boxes'], answer: 'boxes', why: 'После x добавляем es: boxes.', review: true },
            { type: 'fix', prompt: 'Нажми на кнопку: вещей станет больше.', before: [['one', 'num'], ['knife', 'obj']], tool: { text: 'Сделать два' }, question: 'Ножей стало два. Как теперь сказать?', after: [['two', 'num'], ['knife', 'obj']], broken: 1, options: ['knifes', 'knives'], answer: 'knives', why: 'f на конце превращается в v, и + s: knives. Как «нож — ножи»: звук становится звонким.', review: true },
            { type: 'fix', prompt: 'Нажми на кнопку: вещей станет больше.', before: [['one', 'num'], ['mouse', 'obj']], tool: { text: 'Сделать две' }, question: 'Мышек стало две. Как теперь сказать?', after: [['two', 'num'], ['mouse', 'obj']], broken: 1, options: ['mouses', 'mice'], answer: 'mice', why: 'Хулиган: mouse → mice.', review: true },
            { type: 'fix', prompt: 'Нажми на кнопку: вещей станет больше.', before: [['one', 'num'], ['fish', 'obj']], tool: { text: 'Сделать пять' }, question: 'Рыбок стало пять. Как теперь сказать?', after: [['five', 'num'], ['fish', 'obj']], broken: 1, options: ['fish', 'fishs'], answer: 'fish', why: 'Хулиган: fish не меняется. One fish, five fish.', review: true },
            {
              type: 'build',
              prompt: 'Собери. Одно слово не подходит',
              ru: 'Я вижу две чашки',
              blocks: [['two cup', 'obj'], ['see', 'verb'], ['I', 'who'], ['two cups', 'obj']],
              answer: ['I', 'see', 'two cups'],
              why: 'Чашек две — хвостик s на месте.',
              review: true
            },
            {
              type: 'build',
              prompt: 'Собери. Одно слово не подходит',
              ru: 'У нас есть три коробки',
              blocks: [['have', 'verb'], ['three boxs', 'obj'], ['We', 'who'], ['three boxes', 'obj']],
              answer: ['We', 'have', 'three boxes'],
              why: 'После x — es: boxes.',
              review: true
            },
            {
              type: 'build',
              prompt: 'Собери. Одно слово не подходит',
              ru: 'Кот любит мышей',
              blocks: [['mice', 'obj'], ['The cat', 'who'], ['mouses', 'obj'], ['likes', 'verb']],
              answer: ['The cat', 'likes', 'mice'],
              why: 'Два хвостика: likes — потому что кот один, а mice — много мышей.',
              review: true
            }
          ]
        },
        {
          id: 'student',
          intro: '{K} считает посуду, но путает хвостики. Найди {его|её} ошибки.',
          tasks: [
            { type: 'taperr', ru: 'Две чашки стоят на столе', tokens: ['Two', 'cup', 'are', 'on', 'the', 'table.'], bad: 1, fix: 'cups', options: ['cup', 'cups'], why: 'Чашек две — нужен хвостик: cups.', review: true },
            {
              type: 'choice',
              kitten: { wrote: 'I have three boxs.', ru: 'У меня три коробки' },
              prompt: 'Как правильно?',
              options: [
                { text: 'I have three boxes.', ok: true, why: 'После x нужно es: boxes.' },
                { text: 'I have three box.', why: 'Коробок три — хвостик нужен.' },
                { text: 'I have threes boxes.', why: 'Хвостик нужен вещам, а не числу.' }
              ],
              review: true
            },
            { type: 'judge', ru: 'Кот видит двух мышей', wrote: 'The cat sees two mice.', ok: true, why: 'Всё верно: mice — много мышей, а у sees хвостик, потому что кот один.' },
            { type: 'judge', ru: 'Мама моет две тарелки', wrote: 'Mom washes two plate.', ok: false, why: 'Тарелок две — нужен хвостик: two plates.', review: true },
            { type: 'taperr', ru: 'Три ножа лежат в коробке', tokens: ['Three', 'knifes', 'are', 'in', 'the', 'box.'], bad: 1, fix: 'knives', options: ['knifes', 'knives'], why: 'f на конце превращается в v, и + s: knives. Как «нож — ножи»: звук становится звонким.', review: true },
            {
              type: 'choice',
              prompt: 'В какой фразе s значит «много»?',
              options: [
                { text: 'I like cats.', ok: true, why: 'cats — много котов. А в likes хвостик у действия: так бывает, когда «кто» один.' },
                { text: 'She likes milk.', why: 'Тут s у действия likes: она одна. «Много» тут нет.' }
              ],
              review: true
            },
            { type: 'judge', ru: 'Две рыбки плавают', wrote: 'Two fishs swim.', ok: false, why: 'fish — хулиган, не меняется: two fish.', review: true },
            { type: 'judge', ru: 'Я люблю яблоки', wrote: 'I like apples.', ok: true, why: 'Всё верно: яблок много — apples.' }
          ]
        }
      ]
    },

    /* ---------- Предложения. Есть ли там… (кухня) ---------- */
    {
      id: 'there',
      track: 'gram',
      room: 'kitchen',
      title: 'Есть ли там…',
      sub: 'There is milk',
      unlock: { rule: 'plural', step: 'clues' },
      hint: 'Вспомни: сначала There is или There are, а место — в конце. Одна вещь — is, много — are.',
      card: {
        title: 'Есть ли там…',
        text: 'По-русски мы начинаем с места: «На столе чашка». По-английски сначала говорим, что что-то есть, — There is или There are, а место ставим в конец.',
        formula: [['There', 'there'], ['is / are', 'bridge'], ['что', 'obj'], ['где', 'where']],
        bridges: [
          ['одна вещь, молоко, сыр', 'There is'],
          ['много вещей', 'There are'],
          ['вопрос «есть ли?»', 'Is there / Are there']
        ],
        examples: ['There is milk in the fridge.', 'There are two cups on the table.', 'Is there a cat in the kitchen?']
      },
      steps: [
        {
          id: 'clues',
          intro: 'Котёнок заглядывает в холодильник и на полки и рассказывает, что там есть. Послушаем, как он это говорит.',
          tasks: [
            {
              type: 'compare',
              prompt: 'Сравни. Нажимай на английские фразы, чтобы послушать.',
              rows: [
                { ru: 'В холодильнике молоко', en: [['There', 'there'], ['is', 'bridge'], ['milk', 'obj'], ['in the fridge', 'where']] },
                { ru: 'На столе чашка', en: [['There', 'there'], ['is', 'bridge'], ['a cup', 'obj'], ['on the table', 'where']] },
                { ru: 'На полке две тарелки', en: [['There', 'there'], ['are', 'bridge'], ['two plates', 'obj'], ['on the shelf', 'where']] }
              ],
              need: 2
            },
            {
              type: 'choice',
              prompt: 'С чего начинаются английские фразы?',
              options: [
                { text: 'С There is или There are', ok: true, why: 'Да! Сначала говорим «есть», а потом — что и где.' },
                { text: 'С места: in the fridge', why: 'Посмотри ещё раз: in the fridge стоит в самом конце.' },
                { text: 'С вещи: milk, a cup', why: 'Вещь стоит в середине. А первым идёт There.' }
              ]
            },
            {
              type: 'choice',
              prompt: 'А где в английской фразе место — «в холодильнике», «на столе»?',
              row: true,
              options: [
                { text: 'В начале', why: 'Это по-русски место в начале. По-английски оно уходит в конец.' },
                { text: 'В конце', ok: true, why: 'Точно! По-русски место в начале, а по-английски — в конце.' }
              ]
            },
            {
              type: 'groups',
              prompt: 'Посмотри, когда is, а когда are.',
              groups: [
                ['There is a cup.', 'There is a cat.', 'There is milk.'],
                ['There are two cups.', 'There are three cats.', 'There are cookies.']
              ]
            },
            {
              type: 'choice',
              prompt: 'Почему There is milk, а не There are milk?',
              options: [
                { text: 'Молоко не считают по штукам: оно как одна вещь', ok: true, why: 'Верно! «Два молока» не говорят. Такие слова — milk, cheese, tea — дружат с is.' },
                { text: 'Потому что молока много', why: 'Если бы было много, был бы are. Но молоко нельзя пересчитать по штукам — значит is.' },
                { text: 'Просто так', why: 'Причина есть: молоко не считают по штукам, оно как одна вещь.' }
              ]
            },
            { type: 'rule' },
            {
              type: 'choice',
              prompt: 'Какой мостик нужен?',
              sentence: 'There ___ a cat in the kitchen.',
              row: true,
              options: [
                { text: 'is', ok: true, why: 'Кот один — There is.' },
                { text: 'are', why: 'Кот один. are — когда вещей много.' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'А тут?',
              sentence: 'There ___ two cups on the table.',
              row: true,
              options: [
                { text: 'is', why: 'Чашек две — это много. Посмотри на s в cups.' },
                { text: 'are', ok: true, why: 'Чашек две — There are.' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'Как сказать «На столе сыр»?',
              options: [
                { text: 'There is cheese on the table.', ok: true, why: 'Сначала There is, место в конце.' },
                { text: 'On the table is cheese.', why: 'Так строят по-русски. По-английски начинаем с There is.' },
                { text: 'There are cheese on the table.', why: 'Сыр не считают по штукам — нужен is.' }
              ],
              review: true
            }
          ]
        },
        {
          id: 'workshop',
          intro: 'Твой инструмент — «Сделать много». Вещей становится больше или меньше, и мостик ломается. Почини его. А потом научимся спрашивать.',
          tasks: [
            { type: 'fix', prompt: 'Нажми на кнопку: вещей станет больше.', before: [['There', 'there'], ['is', 'bridge'], ['a cup', 'obj'], ['on the table', 'where']], tool: { text: 'Сделать две' }, question: 'Чашек стало две. Какой теперь мостик?', after: [['There', 'there'], ['', 'bridge'], ['two cups', 'obj'], ['on the table', 'where']], broken: 1, options: ['is', 'are'], answer: 'are', why: 'Чашек много — There are.', review: true },
            { type: 'fix', prompt: 'Нажми на кнопку: вещей станет больше.', before: [['There', 'there'], ['is', 'bridge'], ['a plate', 'obj'], ['on the shelf', 'where']], tool: { text: 'Сделать четыре' }, question: 'Тарелок стало четыре. Какой теперь мостик?', after: [['There', 'there'], ['', 'bridge'], ['four plates', 'obj'], ['on the shelf', 'where']], broken: 1, options: ['is', 'are'], answer: 'are', why: 'Тарелок много — There are.', review: true },
            { type: 'fix', prompt: 'Нажми на кнопку: вещь останется одна.', before: [['There', 'there'], ['are', 'bridge'], ['three apples', 'obj'], ['on the table', 'where']], tool: { text: 'Оставить одно' }, question: 'Яблоко осталось одно. Какой теперь мостик?', after: [['There', 'there'], ['', 'bridge'], ['an apple', 'obj'], ['on the table', 'where']], broken: 1, options: ['is', 'are'], answer: 'is', why: 'Яблоко одно — There is.', review: true },
            { type: 'fix', prompt: 'Нажми на кнопку: вещь останется одна.', before: [['There', 'there'], ['are', 'bridge'], ['two cats', 'obj'], ['in the kitchen', 'where']], tool: { text: 'Оставить одного' }, question: 'Кот остался один. Какой теперь мостик?', after: [['There', 'there'], ['', 'bridge'], ['a cat', 'obj'], ['in the kitchen', 'where']], broken: 1, options: ['is', 'are'], answer: 'is', why: 'Кот один — There is.', review: true },
            { type: 'fix', prompt: 'Нажми на кнопку: фраза станет вопросом.', before: [['There', 'there'], ['is', 'bridge'], ['milk', 'obj'], ['in the fridge', 'where']], tool: { label: '?', text: 'Сделать вопрос' }, question: 'Мостик прыгнул вперёд. Какой он?', after: [['', 'bridge'], ['there', 'there'], ['milk', 'obj'], ['in the fridge', 'where']], broken: 0, end: '?', options: ['Is', 'Are'], answer: 'Is', why: 'В вопросе мостик встаёт первым: Is there milk in the fridge?', review: true },
            { type: 'fix', prompt: 'Нажми на кнопку: фраза станет вопросом.', before: [['There', 'there'], ['are', 'bridge'], ['cookies', 'obj'], ['in the jar', 'where']], tool: { label: '?', text: 'Сделать вопрос' }, question: 'Мостик прыгнул вперёд. Какой он?', after: [['', 'bridge'], ['there', 'there'], ['cookies', 'obj'], ['in the jar', 'where']], broken: 0, end: '?', options: ['Is', 'Are'], answer: 'Are', why: 'Печенек много — Are there cookies in the jar?', review: true },
            {
              type: 'build',
              prompt: 'Собери. Одно слово не подходит',
              ru: 'В холодильнике есть сыр',
              blocks: [['in the fridge', 'where'], ['There', 'there'], ['cheese', 'obj'], ['are', 'bridge'], ['is', 'bridge']],
              answer: ['There', 'is', 'cheese', 'in the fridge'],
              why: 'Сыр — как одна вещь: There is. Место в конце.',
              review: true
            },
            {
              type: 'build',
              prompt: 'Собери. Одно слово не подходит',
              ru: 'На столе четыре ложки',
              blocks: [['four spoons', 'obj'], ['is', 'bridge'], ['on the table', 'where'], ['There', 'there'], ['are', 'bridge']],
              answer: ['There', 'are', 'four spoons', 'on the table'],
              why: 'Ложек много — There are.',
              review: true
            },
            {
              type: 'build',
              prompt: 'Собери вопрос. Одно слово не подходит',
              ru: 'На кухне есть кот?',
              blocks: [['there', 'there'], ['a cat', 'obj'], ['Are', 'bridge'], ['in the kitchen', 'where'], ['Is', 'bridge']],
              answer: ['Is', 'there', 'a cat', 'in the kitchen'],
              end: '?',
              why: 'Кот один — Is. В вопросе мостик стоит первым.',
              review: true
            }
          ]
        },
        {
          id: 'student',
          intro: '{K} рассказывает, что есть на кухне, но строит фразы по-русски. Найди {его|её} ошибки.',
          tasks: [
            { type: 'taperr', ru: 'На столе две чашки', tokens: ['There', 'is', 'two', 'cups', 'on', 'the', 'table.'], bad: 1, fix: 'are', options: ['is', 'are'], why: 'Чашек две — There are.', review: true },
            {
              type: 'choice',
              kitten: { wrote: 'On the table is a cake.', ru: 'На столе торт' },
              prompt: 'Как правильно?',
              options: [
                { text: 'There is a cake on the table.', ok: true, why: 'Я {начал|начала} с места, как по-русски. А по-английски сначала There is, место в конце.' },
                { text: 'There are a cake on the table.', why: 'Торт один — is.' },
                { text: 'A cake on the table.', why: 'Тут нет ни There, ни мостика.' }
              ],
              review: true
            },
            { type: 'judge', ru: 'В холодильнике есть молоко', wrote: 'There is milk in the fridge.', ok: true, why: 'Всё верно: молоко — как одна вещь, There is, место в конце.' },
            { type: 'taperr', ru: 'В коробке три котёнка', tokens: ['They', 'are', 'three', 'kittens', 'in', 'the', 'box.'], bad: 0, fix: 'There', options: ['They', 'There'], why: 'They — это «они». А чтобы сказать «есть», нужно There.', review: true },
            { type: 'judge', ru: 'На полке две тарелки', wrote: 'There are two plate on the shelf.', ok: false, why: 'Мостик are правильный, но тарелок две — нужен хвостик: two plates.', review: true },
            {
              type: 'choice',
              kitten: { wrote: 'Is there cookies in the jar?', ru: 'В банке есть печенье?' },
              prompt: 'Как правильно?',
              options: [
                { text: 'Are there cookies in the jar?', ok: true, why: 'cookies — много печенек, значит Are.' },
                { text: 'There are cookies in the jar?', why: 'Это не вопрос: в вопросе мостик прыгает вперёд.' },
                { text: 'Are there cookie in the jar?', why: 'Печенек много — нужен хвостик: cookies.' }
              ],
              review: true
            },
            { type: 'judge', ru: 'На кухне есть кот?', wrote: 'Is there a cat in the kitchen?', ok: true, why: 'Всё верно: кот один — Is, и мостик впереди, потому что это вопрос.' },
            { type: 'taperr', ru: 'На тарелке сыр', tokens: ['There', 'are', 'cheese', 'on', 'the', 'plate.'], bad: 1, fix: 'is', options: ['is', 'are'], why: 'Сыр не считают по штукам — There is.', review: true }
          ]
        }
      ]
    },
    /* ---------- Предложения. Прямо сейчас (кухня) ---------- */
    {
      id: 'now',
      track: 'gram',
      room: 'kitchen',
      title: 'Прямо сейчас',
      sub: 'The kettle is boiling',
      unlock: { rule: 'there', step: 'clues' },
      hint: 'Вспомни: для «прямо сейчас» нужны мостик am / is / are и хвостик -ing у действия.',
      card: {
        title: 'Прямо сейчас',
        text: 'По-русски «Чайник кипит» — одно слово. По-английски, когда что-то происходит в эту минуту, нужно два: мостик am / is / are и действие с хвостиком -ing. Если на конце действия немая e, она уходит: make → making.',
        formula: [['кто', 'who'], ['am / is / are', 'bridge'], ['действие + ing', 'verb']],
        bridges: [
          ['I', 'am cooking'],
          ['he, she, it — один кто-то', 'is cooking'],
          ['you, we, they — много', 'are cooking']
        ],
        examples: ['The kettle is boiling.', 'Mom is cooking soup.', 'The cats are sleeping.']
      },
      steps: [
        {
          id: 'clues',
          intro: 'На кухне всё происходит прямо сейчас: чайник кипит, мама готовит, коты спят. Послушаем, как английский говорит «сейчас».',
          tasks: [
            {
              type: 'compare',
              prompt: 'Сравни. Нажимай на английские фразы, чтобы послушать.',
              rows: [
                { ru: 'Чайник кипит', en: [['The kettle', 'who'], ['is', 'bridge'], ['boiling', 'verb']] },
                { ru: 'Мама готовит суп', en: [['Mom', 'who'], ['is', 'bridge'], ['cooking', 'verb'], ['soup', 'obj']] },
                { ru: 'Коты спят', en: [['The cats', 'who'], ['are', 'bridge'], ['sleeping', 'verb']] }
              ],
              need: 2
            },
            {
              type: 'choice',
              prompt: 'Что есть в английских фразах, чего нет в русских?',
              options: [
                { text: 'Мостик is / are и хвостик -ing', ok: true, why: 'Да! Мостик стоит перед действием, а у действия на конце -ing.' },
                { text: 'Только хвостик -ing', why: 'Посмотри ещё раз: перед действием стоит мостик is или are.' },
                { text: 'Ничего, всё как в русском', why: 'Посчитай слова: в «Чайник кипит» два слова, а в The kettle is boiling — четыре.' }
              ]
            },
            {
              type: 'pairs',
              prompt: 'Послушай, как действие получает хвостик -ing.',
              pairs: [['cook', 'cooking', 'ing'], ['eat', 'eating', 'ing'], ['sleep', 'sleeping', 'ing']],
              need: 2
            },
            {
              type: 'choice',
              prompt: 'Чем отличаются Mom cooks soup и Mom is cooking soup?',
              options: [
                { text: 'cooks — обычно, часто. is cooking — прямо сейчас', ok: true, why: 'Точно! Mom cooks soup — мама вообще варит суп, часто. Mom is cooking soup — она у плиты прямо сейчас.' },
                { text: 'Ничем, это одно и то же', why: 'Разница есть: is cooking — это прямо сейчас, в эту минуту.' },
                { text: 'is cooking — это вчера', why: 'Вчера — другое время, до него мы ещё дойдём. is cooking — прямо сейчас.' }
              ]
            },
            {
              type: 'groups',
              prompt: 'Посмотри: мостик выбираем так же, как раньше.',
              groups: [
                ['I am eating.'],
                ['She is eating.', 'The kettle is boiling.'],
                ['We are eating.', 'The cats are sleeping.']
              ]
            },
            {
              type: 'pairs',
              prompt: 'А у этих слов на конце немая e. Послушай, что с ней случается.',
              pairs: [['make', 'making', 'ing'], ['bake', 'baking', 'ing'], ['dance', 'dancing', 'ing']],
              need: 2
            },
            {
              type: 'choice',
              prompt: 'Куда делась e в making?',
              options: [
                { text: 'Ушла: перед -ing немая e не нужна', ok: true, why: 'Верно! Немая e уходит, а на её место встаёт -ing: make → making.' },
                { text: 'Её забыли написать', why: 'Не забыли: так и надо. Немая e уходит перед -ing.' },
                { text: 'Она спряталась в ing', why: 'В ing её нет. Немая e просто уходит: make → making.' }
              ]
            },
            { type: 'rule' },
            {
              type: 'choice',
              prompt: 'Какой мостик нужен?',
              sentence: 'The kettle ___ boiling.',
              row: true,
              options: [
                { text: 'am', why: 'am — только для I.' },
                { text: 'is', ok: true, why: 'Чайник один — is.' },
                { text: 'are', why: 'Чайник один. are — для многих.' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'А тут?',
              sentence: 'The cats ___ sleeping.',
              row: true,
              options: [
                { text: 'am', why: 'am — только для I.' },
                { text: 'is', why: 'cats — много котов. Посмотри на s на конце.' },
                { text: 'are', ok: true, why: 'Котов много — are.' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'Как сказать «Я пью чай» прямо сейчас?',
              options: [
                { text: 'I am drinking tea.', ok: true, why: 'Мостик am и хвостик -ing — всё на месте.' },
                { text: 'I drinking tea.', why: 'Без мостика нельзя: I am drinking.' },
                { text: 'I am drink tea.', why: 'У действия нужен хвостик -ing: drinking.' }
              ],
              review: true
            }
          ]
        },
        {
          id: 'workshop',
          intro: 'Твой инструмент — «Прямо сейчас». Нажимаешь, и действие происходит в эту минуту, а фраза ломается. Почини её.',
          tasks: [
            { type: 'fix', prompt: 'Нажми на кнопку: это случится прямо сейчас.', before: [['She', 'who'], ['cooks', 'verb'], ['soup', 'obj']], tool: { text: 'Прямо сейчас' }, question: 'Появился хвостик -ing. Какой нужен мостик?', after: [['She', 'who'], ['', 'bridge'], ['cooking', 'verb'], ['soup', 'obj']], broken: 1, options: ['am', 'is', 'are'], answer: 'is', why: 'she — одна, мостик is: She is cooking soup.', review: true },
            { type: 'fix', prompt: 'Нажми на кнопку: это случится прямо сейчас.', before: [['I', 'who'], ['drink', 'verb'], ['tea', 'obj']], tool: { text: 'Прямо сейчас' }, question: 'Мостик встал. Какое теперь действие?', after: [['I', 'who'], ['am', 'bridge'], ['', 'verb'], ['tea', 'obj']], broken: 2, options: ['drink', 'drinking'], answer: 'drinking', why: 'После мостика у действия хвостик -ing: I am drinking tea.', review: true },
            { type: 'fix', prompt: 'Нажми на кнопку: это случится прямо сейчас.', before: [['The cats', 'who'], ['eat', 'verb'], ['fish', 'obj']], tool: { text: 'Прямо сейчас' }, question: 'Появился хвостик -ing. Какой нужен мостик?', after: [['The cats', 'who'], ['', 'bridge'], ['eating', 'verb'], ['fish', 'obj']], broken: 1, options: ['am', 'is', 'are'], answer: 'are', why: 'Котов много — are: The cats are eating fish.', review: true },
            { type: 'fix', prompt: 'Нажми на кнопку: это случится прямо сейчас.', before: [['Mom', 'who'], ['makes', 'verb'], ['tea', 'obj']], tool: { text: 'Прямо сейчас' }, question: 'Мостик встал. Какое теперь действие?', after: [['Mom', 'who'], ['is', 'bridge'], ['', 'verb'], ['tea', 'obj']], broken: 2, options: ['makeing', 'making'], answer: 'making', why: 'Немая e уходит перед -ing: making.', review: true },
            { type: 'subj', before: [['I', 'who'], ['am', 'bridge'], ['cooking', 'verb']], who: 'She', answer: 'is', review: true },
            { type: 'subj', before: [['The kitten', 'who'], ['is', 'bridge'], ['sleeping', 'verb']], who: 'The kittens', answer: 'are', review: true },
            {
              type: 'build',
              prompt: 'Собери. Одно слово не подходит',
              ru: 'Чайник кипит',
              blocks: [['boiling', 'verb'], ['The kettle', 'who'], ['boils', 'verb'], ['is', 'bridge']],
              answer: ['The kettle', 'is', 'boiling'],
              why: 'Прямо сейчас: мостик is и boiling.',
              review: true
            },
            {
              type: 'build',
              prompt: 'Собери. Одно слово не подходит',
              ru: 'Мы едим печенье',
              blocks: [['cookies', 'obj'], ['are', 'bridge'], ['We', 'who'], ['eating', 'verb'], ['is', 'bridge']],
              answer: ['We', 'are', 'eating', 'cookies'],
              why: 'we — много, мостик are. И хвостик -ing: eating.',
              review: true
            },
            {
              type: 'build',
              prompt: 'Собери. Одно слово не подходит',
              ru: 'Я пью молоко',
              blocks: [['drinking', 'verb'], ['I', 'who'], ['milk', 'obj'], ['am', 'bridge'], ['drink', 'verb']],
              answer: ['I', 'am', 'drinking', 'milk'],
              why: 'I am drinking milk — прямо сейчас.',
              review: true
            }
          ]
        },
        {
          id: 'student',
          intro: '{K} рассказывает, что происходит на кухне прямо сейчас, но то забывает мостик, то хвостик. Найди {его|её} ошибки.',
          tasks: [
            {
              type: 'choice',
              kitten: { wrote: 'She cooking soup.', ru: 'Она варит суп (прямо сейчас)' },
              prompt: 'Как правильно?',
              options: [
                { text: 'She is cooking soup.', ok: true, why: 'Я {забыл|забыла} мостик. По-русски его нет, а по-английски без is нельзя.' },
                { text: 'She are cooking soup.', why: 'she — одна, значит is.' },
                { text: 'She is cook soup.', why: 'У действия нужен хвостик -ing: cooking.' }
              ],
              review: true
            },
            { type: 'taperr', ru: 'Кот сейчас спит', tokens: ['The', 'cat', 'is', 'sleep', 'now.'], bad: 3, fix: 'sleeping', options: ['sleep', 'sleeping'], why: 'После мостика у действия хвостик -ing: is sleeping.', review: true },
            { type: 'judge', ru: 'Чайник кипит', wrote: 'The kettle is boiling.', ok: true, why: 'Всё верно: чайник один — is, и хвостик -ing на месте.' },
            { type: 'taperr', ru: 'Мы печём печенье', tokens: ['We', 'is', 'baking', 'cookies.'], bad: 1, fix: 'are', options: ['am', 'is', 'are'], why: 'we — много, значит are.', review: true },
            { type: 'judge', ru: 'Я завариваю чай', wrote: 'I am makeing tea.', ok: false, why: 'Немая e уходит перед -ing: making.', review: true },
            { type: 'taperr', ru: 'Мама моет тарелки', tokens: ['Mom', 'are', 'washing', 'the', 'plates.'], bad: 1, fix: 'is', options: ['am', 'is', 'are'], why: 'Мама одна — is.', review: true },
            { type: 'judge', ru: 'Котята пьют молоко', wrote: 'The kittens are drinking milk.', ok: true, why: 'Всё верно: котят много — are, и хвостик -ing на месте.' },
            {
              type: 'choice',
              prompt: 'Какая фраза про «прямо сейчас»?',
              options: [
                { text: 'Look! The cat is eating fish.', ok: true, why: 'Look! — «Смотри!»: это происходит сейчас, поэтому is eating.' },
                { text: 'The cat eats fish every day.', why: 'every day — «каждый день». Это про «обычно», а не про сейчас.' }
              ],
              review: true
            }
          ]
        }
      ]
    },
    /* ---------- Предложения. a и the (кухня) ---------- */
    {
      id: 'articles',
      track: 'gram',
      room: 'kitchen',
      title: 'a и the',
      sub: 'a cup, the cup',
      unlock: { rule: 'now', step: 'clues' },
      hint: 'Вспомни: a — «какой-то один», вещь появилась впервые. the — «тот самый» или единственный. Перед гласной — an. Если вещей много, a не нужно.',
      card: {
        title: 'a и the',
        text: 'В русском таких слов нет, а в английском они стоят перед вещью. a значит «какой-то один»: вещь появилась впервые. the значит «тот самый»: уже понятно, о какой речь, или такая вещь одна.',
        rows: [
          ['a cup', 'какая-то чашка, одна из многих', 'I see a cup.'],
          ['the cup', 'та самая чашка, про неё уже говорили', 'The cup is hot.'],
          ['the fridge', 'холодильник на кухне один — все знают какой', 'Open the fridge.'],
          ['an apple', 'перед a, e, i, o, u: an — так легче сказать', 'I have an apple.'],
          ['cups, milk', 'много или не считают по штукам — без a', 'I like milk.']
        ],
        examples: ['I see a cat. The cat is hungry.', 'There is an egg on the table.']
      },
      steps: [
        {
          id: 'clues',
          intro: 'Котёнок замечает на кухне маленькие словечки, которых нет в русском. Найдём их.',
          tasks: [
            {
              type: 'compare',
              prompt: 'Сравни. Нажимай на английские фразы, чтобы послушать.',
              rows: [
                { ru: 'Я вижу кота', en: [['I', 'who'], ['see', 'verb'], ['a', 'art'], ['cat', 'obj']] },
                { ru: 'Кот голодный', en: [['The', 'art'], ['cat', 'who'], ['is', 'bridge'], ['hungry', 'what']] },
                { ru: 'Открой холодильник', en: [['Open', 'verb'], ['the', 'art'], ['fridge', 'obj']] }
              ],
              need: 2
            },
            {
              type: 'choice',
              prompt: 'Каких слов нет в русских фразах?',
              options: [
                { text: 'a и the', ok: true, why: 'Да! По-русски их не говорят, а в английском они стоят перед вещью.' },
                { text: 'see и open', why: 'Они есть и в русском: «вижу», «открой».' },
                { text: 'cat и fridge', why: 'Это «кот» и «холодильник» — они есть и в русском.' }
              ]
            },
            {
              type: 'choice',
              prompt: 'Сначала котёнок говорит a cat, а потом the cat. Почему?',
              options: [
                { text: 'Сначала кот новый, «какой-то», потом уже «тот самый»', ok: true, why: 'Точно! Когда вещь появляется впервые — a. Когда уже понятно, о какой речь, — the.' },
                { text: 'Это два разных кота', why: 'Кот тот же самый. Поэтому во второй раз — the.' },
                { text: 'Просто так', why: 'Причина есть: в первый раз кот «какой-то», а потом уже знакомый.' }
              ]
            },
            {
              type: 'choice',
              prompt: 'Почему Open the fridge, а не Open a fridge?',
              options: [
                { text: 'Холодильник на кухне один, все знают какой', ok: true, why: 'Верно! Если вещь одна и всем понятно, какая, — the: the fridge, the sun.' },
                { text: 'Потому что холодильник большой', why: 'Размер не важен. Важно, что холодильник на кухне один.' },
                { text: 'Потому что там слово open', why: 'Дело не в open. Холодильник один — все знают какой, поэтому the.' }
              ]
            },
            {
              type: 'groups',
              prompt: 'Послушай: перед гласной буквой a превращается в an.',
              hl: '\\b(an?)\\b',
              groups: [
                ['a cup', 'a cat', 'a table'],
                ['an apple', 'an egg', 'an orange']
              ]
            },
            {
              type: 'choice',
              prompt: 'Почему an apple, а не a apple?',
              options: [
                { text: 'apple начинается с гласной: a apple трудно сказать', ok: true, why: 'Да! Два гласных звука подряд спотыкаются, поэтому добавляем n: an apple, an egg.' },
                { text: 'Потому что apple — длинное слово', why: 'Дело в первой букве: apple начинается с a.' },
                { text: 'Потому что яблок много', why: 'Яблоко одно. Дело в первой букве: она гласная.' }
              ]
            },
            {
              type: 'choice',
              prompt: 'Как сказать «Я люблю котов»?',
              row: true,
              options: [
                { text: 'I like cats.', ok: true, why: 'a значит «один». Котов много — a не нужно.' },
                { text: 'I like a cats.', why: 'a — это «один», а котов много.' }
              ]
            },
            { type: 'rule' },
            {
              type: 'choice',
              prompt: 'Какое слово нужно?',
              sentence: 'I have ___ apple.',
              row: true,
              options: [
                { text: 'a', why: 'apple начинается с гласной. Попробуй сказать a apple — спотыкается.' },
                { text: 'an', ok: true, why: 'Перед гласной — an: an apple.' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'А тут?',
              sentence: 'I see a dog. ___ dog is big.',
              row: true,
              options: [
                { text: 'A', why: 'Про собаку уже сказали. Это та самая собака.' },
                { text: 'The', ok: true, why: 'Собака уже знакомая — the.' }
              ],
              review: true
            },
            {
              type: 'choice',
              prompt: 'А тут?',
              sentence: 'There is ___ cup on the table.',
              row: true,
              options: [
                { text: 'a', ok: true, why: 'There is рассказывает о вещи впервые, поэтому a.' },
                { text: 'the', why: 'Мы только узнали, что на столе есть чашка. Она пока «какая-то» — a.' }
              ],
              review: true
            }
          ]
        },
        {
          id: 'workshop',
          intro: 'Твой инструмент — «Рассказать дальше». Котёнок продолжает рассказ, и словечко ломается. Почини его.',
          tasks: [
            { type: 'fix', prompt: 'Нажми на кнопку: котёнок расскажет дальше.', before: [['I', 'who'], ['see', 'verb'], ['a', 'art'], ['cat', 'obj']], tool: { text: 'Рассказать дальше' }, question: 'Кот уже знакомый. Какое слово нужно?', after: [['', 'art'], ['cat', 'who'], ['is', 'bridge'], ['hungry', 'what']], broken: 0, options: ['A', 'The'], answer: 'The', why: 'Про кота уже сказали — теперь он «тот самый»: The cat is hungry.', review: true },
            { type: 'fix', prompt: 'Нажми на кнопку: котёнок расскажет дальше.', before: [['There', 'there'], ['is', 'bridge'], ['a', 'art'], ['cake', 'obj'], ['on the table', 'where']], tool: { text: 'Рассказать дальше' }, question: 'Торт уже знакомый. Какое слово нужно?', after: [['', 'art'], ['cake', 'who'], ['is', 'bridge'], ['sweet', 'what']], broken: 0, options: ['A', 'The'], answer: 'The', why: 'Это тот самый торт со стола: The cake is sweet.', review: true },
            { type: 'fix', prompt: 'Нажми на кнопку: вещь поменяется.', before: [['I', 'who'], ['eat', 'verb'], ['a', 'art'], ['banana', 'obj']], tool: { text: 'Взять яблоко' }, question: 'Теперь яблоко. Какое слово нужно?', after: [['I', 'who'], ['eat', 'verb'], ['', 'art'], ['apple', 'obj']], broken: 2, options: ['a', 'an'], answer: 'an', why: 'apple начинается с гласной — an apple.', review: true },
            { type: 'fix', prompt: 'Нажми на кнопку: вещь поменяется.', before: [['There', 'there'], ['is', 'bridge'], ['an', 'art'], ['egg', 'obj'], ['in the box', 'where']], tool: { text: 'Положить чашку' }, question: 'Теперь чашка. Какое слово нужно?', after: [['There', 'there'], ['is', 'bridge'], ['', 'art'], ['cup', 'obj'], ['in the box', 'where']], broken: 2, options: ['a', 'an'], answer: 'a', why: 'cup начинается с согласной — просто a.', review: true },
            {
              type: 'build',
              prompt: 'Собери. Одно слово не подходит',
              ru: 'Открой холодильник',
              blocks: [['fridge', 'obj'], ['Open', 'verb'], ['a', 'art'], ['the', 'art']],
              answer: ['Open', 'the', 'fridge'],
              why: 'Холодильник на кухне один — the fridge.',
              review: true
            },
            {
              type: 'build',
              prompt: 'Собери. Одно слово не подходит',
              ru: 'У меня есть яблоко',
              blocks: [['apple', 'obj'], ['I', 'who'], ['a', 'art'], ['have', 'verb'], ['an', 'art']],
              answer: ['I', 'have', 'an', 'apple'],
              why: 'Перед гласной — an apple.',
              review: true
            },
            {
              type: 'build',
              prompt: 'Собери. Одно слово не подходит',
              ru: 'На столе есть торт',
              blocks: [['There', 'there'], ['the', 'art'], ['cake', 'obj'], ['is', 'bridge'], ['a', 'art'], ['on the table', 'where']],
              answer: ['There', 'is', 'a', 'cake', 'on the table'],
              why: 'There is рассказывает о торте впервые — a cake.',
              review: true
            }
          ]
        },
        {
          id: 'student',
          intro: '{K} говорит по-английски, как по-русски, и забывает a и the. Найди {его|её} ошибки.',
          tasks: [
            {
              type: 'choice',
              kitten: { wrote: 'Give me cup, please.', ru: 'Дай мне чашку, пожалуйста' },
              prompt: 'Как правильно?',
              options: [
                { text: 'Give me a cup, please.', ok: true, why: 'Я {забыл|забыла} a. По-русски таких слов нет, вот я и {пропустил|пропустила}.' },
                { text: 'Give me an cup, please.', why: 'cup начинается с согласной — просто a.' },
                { text: 'Give me cups, please.', why: 'Чашка нужна одна.' }
              ],
              review: true
            },
            { type: 'taperr', ru: 'Я ем яблоко', tokens: ['I', 'eat', 'a', 'apple.'], bad: 2, fix: 'an', options: ['a', 'an'], why: 'apple начинается с гласной — an apple.', review: true },
            { type: 'judge', ru: 'Я вижу собаку. Собака большая.', wrote: 'I see a dog. The dog is big.', ok: true, why: 'Всё верно: сначала a — собака новая, потом the — та самая.' },
            { type: 'taperr', ru: 'Закрой холодильник, пожалуйста', tokens: ['Close', 'a', 'fridge,', 'please.'], bad: 1, fix: 'the', options: ['a', 'the'], why: 'Холодильник на кухне один — the fridge.', review: true },
            { type: 'judge', ru: 'Я люблю котят', wrote: 'I like a kittens.', ok: false, why: 'a — это «один», а котят много: I like kittens.', review: true },
            { type: 'taperr', ru: 'На столе есть яйцо', tokens: ['There', 'is', 'a', 'egg', 'on', 'the', 'table.'], bad: 2, fix: 'an', options: ['a', 'an'], why: 'egg начинается с гласной — an egg.', review: true },
            { type: 'judge', ru: 'У кота есть миска', wrote: 'The cat has a bowl.', ok: true, why: 'Всё верно: кот знакомый — the, миска какая-то — a.' },
            {
              type: 'choice',
              kitten: { wrote: 'I see a cat. A cat is hungry.', ru: 'Я вижу кошку. Кошка голодная' },
              prompt: 'Как правильно?',
              options: [
                { text: 'I see a cat. The cat is hungry.', ok: true, why: 'Во второй раз кошка уже та самая — the.' },
                { text: 'I see the cat. A cat is hungry.', why: 'Наоборот: сначала a, потом the.' },
                { text: 'I see cat. Cat is hungry.', why: 'Без a и the по-английски нельзя.' }
              ],
              review: true
            }
          ]
        }
      ]
    },
    /* ---------- Скоро. Следующая комната ---------- */
    { id: 'past', track: 'gram', title: 'Вчера', sub: 'I played', soon: true },
    { id: 'future', track: 'gram', title: 'Завтра', sub: 'I will play', soon: true }
  ]
};
