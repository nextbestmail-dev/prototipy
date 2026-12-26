/* MEW — уголок котёнка и задания из жизни.
   Вещи открываются за звёзды (need — сколько звёзд всего нужно). Звёзды не тратятся.
   Цены — примерно 85% от идеального прохождения: на каждый секрет есть запас около одной звезды на ошибки.
   У вещи 2–3 варианта, девочка выбирает сама и может поменять в любой момент.
   slot — где вещь стоит в комнате, в процентах: l — слева, t — сверху (для вещей на стене), b — снизу (для вещей на полу),
   w — ширина, z — что поверх чего, shadow: 1 — мягкая тень на полу под вещью.
   Большая комната (25.12.2026): у окна слева — игра: растение, когтеточка, аквариум, корзинка, клубок, мышка;
   в центре — лежанка с котёнком на коврике, над ней полка и гирлянда; справа — уголок для чтения:
   картина, часы, лампа, плед с книгами и кружкой, подушка, ночник; между ними миски.
   У варианта может быть свой slot: он поправляет общий (например, другую ширину).
   Пока картинки нет, рисуется простая заглушка цветами варианта.
   Когда картинка готова, у варианта появляется img: 'img/room/....webp'.
   У лежанки ещё front — только передний бортик (рисуется поверх котёнка, чтобы он сидел внутри),
   и kitten — куда опустить котёнка в этой лежанке.
   en — как вещь называется по-английски: котёнок говорит это слово, когда на вещь нажимают. */
window.ROOM = {
  bg: 'img/room/room-wide.webp',  // большая комната с окном слева: стена до 66% высоты, ниже пол
  /* комната шире экрана в span раз: её листают пальцем вбок.
     l и w у вещей считаются в «экранах»: 0–100 — первый экран, 100–200 — второй, до 245 — правый край */
  span: 2.449, ratio: '1536 / 784',
  scale: 1.25,                    // в большой комнате вещи и котёнок крупнее в 1,25 раза (см. growSlot в app.js)
  kitten: 'img/room/kitten.webp?v=26', // котёнок без фона
  kittenSlot: { l: 112, b: 17, w: 20, z: 6 },
  kittenEn: 'kitten',
  /* позы котёнка: w — ширина, db — насколько выше или ниже обычного он сидит (в % высоты уголка) */
  /* куда котёнок перебегает, когда листают комнату: у окна он играет, в уголке для чтения сидит; вечером лежит «батоном» */
  spots: {
    left:  { l: 40, b: 6, w: 20, z: 6, day: 'play', night: 'loaf' },
    right: { l: 186, b: 11, w: 20, z: 6, day: null, night: 'loaf' }
  },
  poses: {
    sleep: { img: 'img/room/kitten-sleep.webp', w: 26, db: 0.5 },   // вечером спит клубочком
    happy: { img: 'img/room/kitten-happy.webp', w: 19, db: 0 },     // когда гладят днём
    loaf:  { img: 'img/room/kitten-loaf.webp',  w: 23, db: 0 },     // гладят вечером: сонный, «батон»
    play:  { img: 'img/room/kitten-play.webp',  w: 25, db: 0 }      // трогают клубок или мышку
  },

  items: [
    { id: 'rug', en: 'rug', title: 'Коврик', need: 1, slot: { l: 78, b: 3, w: 88, z: 1 }, variants: [
      { name: 'Полосатый', c: ['#CDBBA0', '#F1E8DA'], img: 'img/room/rug-stripes.webp', slot: { b: 7 } },
      { name: 'Круглый пушистый', c: ['#EFE6D8', '#DCCDB7'], img: 'img/room/rug-fluffy.webp' },
      { name: 'Клетчатый', c: ['#BDA684', '#EADFCB'], img: 'img/room/rug-check.webp' }
    ] },
    { id: 'bed', en: 'bed', title: 'Лежанка', need: 3, slot: { l: 96, b: 9, w: 52, z: 4, shadow: 1 }, variants: [
      { name: 'Мягкая с подушкой', c: ['#B98D5A', '#EADCC6'], img: 'img/room/bed-boucle.webp', front: 'img/room/bed-boucle-front.webp', kitten: { b: 16.2 } },
      { name: 'Пушистый пончик', c: ['#D9CDBF', '#F4EDE3'], img: 'img/room/bed-donut.webp', front: 'img/room/bed-donut-front.webp', kitten: { b: 18.3 } },
      { name: 'Бархатная', c: ['#9C8B7D', '#E9DFD3'], img: 'img/room/bed-velvet.webp', front: 'img/room/bed-velvet-front.webp', kitten: { b: 13.4 } }
    ] },
    { id: 'lamp', en: 'lamp', title: 'Лампа', need: 7, slot: { l: 226, b: 22, w: 15, z: 2, shadow: 1 }, variants: [
      { name: 'Торшер с абажуром', c: ['#8D7A68', '#F3E3C2'], img: 'img/room/lamp-classic.webp' },
      { name: 'Шар-светильник', c: ['#A8957F', '#FFF1D6'], img: 'img/room/lamp-ball.webp' }
    ] },
    { id: 'plant', en: 'plant', title: 'Растение', need: 11, slot: { l: 4, b: 22, w: 22, z: 2, shadow: 1 }, variants: [
      { name: 'Монстера', c: ['#C9B59A', '#7E9B73'], img: 'img/room/plant-monstera.webp' },
      { name: 'Кошачья травка', c: ['#D8C8B0', '#9DB585'], img: 'img/room/plant-grass.webp', slot: { l: 5, w: 15 } }
    ] },
    { id: 'blanket', en: 'blanket', title: 'Плед', need: 16, slot: { l: 180, b: 1, w: 30, z: 7 }, variants: [
      { name: 'Вязаный', c: ['#E6D9C6', '#CDBBA0'], img: 'img/room/blanket-knit.webp' },
      { name: 'В клетку', c: ['#C7AE8C', '#EFE4D2'], img: 'img/room/blanket-check.webp' },
      { name: 'Пушистый серый', c: ['#BFB6AD', '#DCD5CD'], img: 'img/room/blanket-fluffy.webp' }
    ] },
    { id: 'picture', en: 'picture', title: 'Картина', need: 22, slot: { l: 168, t: 22, w: 28, z: 1 }, variants: [
      { name: 'Горы', c: ['#9E8A74', '#DCE3E2'], img: 'img/room/picture-mountains.webp' },
      { name: 'Рыбка', c: ['#B79C78', '#E8DDCB'], img: 'img/room/picture-fish.webp', slot: { w: 25 } }
    ] },
    { id: 'shelf', en: 'shelf', title: 'Полка с книгами', need: 29, slot: { l: 103, t: 19, w: 38, z: 1 }, variants: [
      { name: 'Деревянная', c: ['#A9865F', '#D6C2A4'], img: 'img/room/shelf-wood.webp' },
      { name: 'Белая', c: ['#EEE8DF', '#C9B597'], img: 'img/room/shelf-white.webp' }
    ] },
    { id: 'garland', en: 'garland', title: 'Гирлянда', need: 37, slot: { l: 76, t: 3, w: 94, z: 1 }, variants: [
      { name: 'Флажки', c: ['#8D7A68', '#E2C7B2'], img: 'img/room/garland-flags.webp' },
      { name: 'Тёплые огоньки', c: ['#8D7A68', '#F5D58F'], img: 'img/room/garland-lights.webp' }
    ] },
    { id: 'bowls', en: 'bowls', title: 'Миски', need: 43, slot: { l: 152, b: 3, w: 17, z: 8, shadow: 1 }, variants: [
      { name: 'Керамические', c: ['#E9DFD0', '#C9A27C'], img: 'img/room/bowls-ceramic.webp' },
      { name: 'С ушками', c: ['#E7C3C0', '#C9A27C'], img: 'img/room/bowls-ears.webp' }
    ] },
    { id: 'clock', en: 'clock', title: 'Часы', need: 51, slot: { l: 207, t: 18, w: 13, z: 1 }, variants: [
      { name: 'Деревянные', c: ['#C9A27C', '#F4EDE3'], img: 'img/room/clock-wood.webp' },
      { name: 'Котик', c: ['#E9E1D6', '#8D7A68'], img: 'img/room/clock-cat.webp' }
    ] },
    { id: 'basket', en: 'basket', title: 'Корзинка с игрушками', need: 60, slot: { l: 10, b: 5, w: 14, z: 7, shadow: 1 }, variants: [
      { name: 'Плетёная', c: ['#C9A27C', '#E9D3BA'], img: 'img/room/basket-wicker.webp' },
      { name: 'Вязаная', c: ['#F1E8DA', '#D9CDBF'], img: 'img/room/basket-knit.webp' }
    ] },
    { id: 'scratcher', en: 'scratching post', title: 'Когтеточка', need: 70, slot: { l: 26, b: 24, w: 12, z: 2, shadow: 1 }, variants: [
      { name: 'Столбик', c: ['#C9A27C', '#EFE6D8'], img: 'img/room/scratcher-post.webp' },
      { name: 'Кактус', c: ['#9DB585', '#EFE6D8'], img: 'img/room/scratcher-cactus.webp' }
    ] },
    { id: 'aquarium', en: 'fish tank', title: 'Аквариум с рыбкой', need: 81, slot: { l: 56, b: 25, w: 13, z: 2, shadow: 1 }, variants: [
      { name: 'Шар', c: ['#DCE8EA', '#E8A15A'], img: 'img/room/aquarium-round.webp' },
      { name: 'С огоньком', c: ['#DCE8EA', '#E8A15A'], img: 'img/room/aquarium-rect.webp', slot: { w: 14 } }
    ] }
  ],

  /* бонусные вещи: по одной за каждое выполненное задание из жизни */
  bonus: [
    { id: 'pillow', en: 'pillow', title: 'Подушка', slot: { l: 208, b: 9, w: 14, z: 5, shadow: 1 }, variants: [{ name: 'Подушка', c: ['#E4D3BE', '#F3EADF'], img: 'img/room/pillow.webp' }] },
    { id: 'yarn', en: 'yarn', title: 'Клубок', slot: { l: 64, b: 3, w: 9, z: 8, shadow: 1 }, variants: [{ name: 'Клубок', c: ['#C9A27C', '#E9D3BA'], img: 'img/room/yarn.webp' }] },
    { id: 'mug', en: 'mug', title: 'Кружка какао', slot: { l: 199, b: 5, w: 6, z: 9, shadow: 1 }, variants: [{ name: 'Кружка какао', c: ['#EDE5DA', '#8B6A4E'], img: 'img/room/mug.webp' }] },
    { id: 'books', en: 'books', title: 'Стопка книг', slot: { l: 184, b: 6, w: 15, z: 8, shadow: 1 }, variants: [{ name: 'Стопка книг', c: ['#B79C78', '#8E9C8A'], img: 'img/room/books.webp' }] },
    { id: 'toymouse', en: 'mouse', title: 'Игрушечная мышка', slot: { l: 80, b: 2, w: 12, z: 8, shadow: 1 }, variants: [{ name: 'Мышка', c: ['#B9B1A8', '#E7B8AE'], img: 'img/room/toymouse.webp' }] },
    { id: 'nightlight', en: 'night light', title: 'Ночник', slot: { l: 236, b: 5, w: 7, z: 5, shadow: 1 }, variants: [{ name: 'Ночник', c: ['#D9CBB5', '#FFE8B0'], img: 'img/room/nightlight.webp' }] }
  ],

  /* задания из жизни: одно открывается после каждого полностью раскрытого дела.
     photo: true — сначала сфотографировать находку. Подарок открывает мама своим кодом. */
  life: [
    { text: 'Найди дома любую надпись на английском — на коробке, одежде, технике — и прочитай её вслух.', photo: true },
    'Прочитай название любимой песни или исполнителя на английском.',
    { text: 'Найди английское слово на упаковке еды и прочитай его.', photo: true },
    'Прочитай вслух название любимой игры или приложения.',
    { text: 'Найди на улице или в магазине вывеску на английском и прочитай её.', photo: true },
    'Прочитай маме или кому-то из близких три слова из игры и скажи, что они значат.',
    'Найди в телефоне кнопку или настройку на английском и прочитай её.',
    { text: 'Прочитай надпись на своей одежде или рюкзаке. Если её нет — на чьей-нибудь ещё.', photo: true },
    'Включи песню на английском и найди в тексте слово, которое ты уже умеешь читать.',
    'Научи маму или кого-то из близких одному правилу из книги шифров.',
    'Прочитай название фильма или мультфильма на английском.',
    { text: 'Найди вокруг себя слово с волшебной e на конце и прочитай его.', photo: true },
    'Скажи кому-нибудь дома по-английски, что ты любишь есть: I like … А потом про кого-то другого: Mom likes …',
    'Спроси кого-нибудь дома по-английски, любит ли он что-нибудь: Do you like …? Если не знают ответа — подскажи: Yes, I do или No, I don\'t.',
    'Посчитай вслух по-английски посуду на кухне: two cups, three spoons… Назови хотя бы три разные вещи.'
  ]
};
