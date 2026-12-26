/* MEW — кухня (26.12.2026). Устроена как комната (см. room.js), но:
   - вещи открываются только за звёзды из кухонных секретов (only: 'kitchen');
   - подарки за задания из жизни идут после подарков комнаты (7-е задание — первый подарок кухни);
   - котёнок: слева сидит на подоконнике, в середине ждёт еду на стуле, справа тянется к холодильнику.
     spots.bed — его обычное место (на стуле); stay: 1 — днём, когда гладят, остаётся на стуле;
   - вещи на столешнице стоят по b, но двигаются как вещи на стене (wall: 1), чтобы не падать на пол;
   - read — какое правило чтения повторяет слово; talk — фраза, которую котёнок говорит,
     когда пройден секрет after (по выученному правилу);
   - у холодильника open — картинка с открытой дверцей, openK — во сколько раз она шире.
   Координаты как в комнате: l и w в «экранах» (0–245), b и t — в % высоты. */
window.KITCHEN = {
  name: 'kitchen',
  title: 'Кухня',
  where: 'на кухне',
  only: 'kitchen',
  bg: 'img/kitchen/kitchen-wide.webp',
  span: 2.449, ratio: '1536 / 784',
  scale: 1,
  kitten: 'img/kitchen/kitten-chair.webp',
  kittenSlot: { l: 126, b: 2, w: 21, z: 6 },
  kittenEn: 'kitten',
  gift: { l: 56, b: 3, w: 12, z: 9 },
  spots: {
    left:  { l: 38.5, b: 51, w: 13, z: 3, day: 'sill', night: 'sleep' },
    bed:   { l: 126, b: 2, w: 21, z: 6, day: null, night: 'sleep', stay: 1 },
    right: { l: 189, b: 9, w: 15, z: 6, day: 'fridge', night: 'loaf', needs: 'fridge', alt: 'happy' }
  },
  poses: {
    sill:   { img: 'img/kitchen/kitten-sill.webp', w: 13, db: 0 },
    fridge: { img: 'img/kitchen/kitten-fridge.webp', w: 15, db: 0 },
    sleep:  { img: 'img/room/kitten-sleep.webp', w: 17, db: 0 },
    loaf:   { img: 'img/room/kitten-loaf.webp', w: 16, db: 0 },
    happy:  { img: 'img/room/kitten-happy.webp', w: 13, db: 0 }
  },

  items: [
    { id: 'table', en: 'table', read: 'хвост -le', title: 'Стол', need: 1, slot: { l: 83, b: 4, w: 44, z: 5, shadow: 1 }, variants: [
      { name: 'Круглый деревянный', c: ['#C9A27C', '#E9D3BA'], img: 'img/kitchen/table-round.webp' },
      { name: 'Белый', c: ['#F3EEE6', '#DCD3C6'], img: 'img/kitchen/table-white.webp', slot: { w: 46 } }
    ] },
    { id: 'chairs', en: 'chairs', read: 'команда ch', title: 'Стулья', need: 3, slot: { l: 86, b: 14, w: 38, z: 3, shadow: 1 },
      talk: [{ after: 'there', en: 'There are four chairs!', ru: 'Здесь четыре стула!' }], variants: [
      { name: 'Деревянные', c: ['#C9A27C', '#E9D3BA'], img: 'img/kitchen/chairs-wood.webp' },
      { name: 'Белые с подушками', c: ['#F3EEE6', '#A9BFA0'], img: 'img/kitchen/chairs-white.webp', slot: { w: 36, l: 87 } }
    ] },
    { id: 'fish', en: 'fish', read: 'команда sh', title: 'Миска с рыбкой', need: 7, slot: { l: 148, b: 2, w: 13, z: 8, shadow: 1 },
      talk: [{ after: 's', en: 'The kitten eats fish.', ru: 'Котёнок ест рыбку' }, { after: 'now', en: 'The kitten is eating fish!', ru: 'Котёнок ест рыбку прямо сейчас!' }], variants: [
      { name: 'Тарелка-котик', c: ['#F1E8DA', '#E59A6E'], img: 'img/kitchen/fish-plate.webp' },
      { name: 'Миска-рыбка', c: ['#8FA9BE', '#8B5E3C'], img: 'img/kitchen/fish-bowl.webp', slot: { w: 14 } }
    ] },
    { id: 'kettle', en: 'kettle', read: 'хвост -le', title: 'Чайник', need: 10, slot: { l: 121.5, b: 59.5, w: 10.5, z: 2, wall: 1 },
      talk: [{ after: 'now', en: 'The kettle is boiling!', ru: 'Чайник закипает!' }], variants: [
      { name: 'Кремовый', c: ['#F1EADF', '#C9A27C'], img: 'img/kitchen/kettle-cream.webp' },
      { name: 'Розовый', c: ['#E3B5B5', '#F1EADF'], img: 'img/kitchen/kettle-pink.webp' }
    ] },
    { id: 'cups', en: 'cups', read: 'один и много', title: 'Чашки на полке', need: 14, slot: { l: 87, t: 7, w: 26, z: 1 },
      talk: [{ after: 'plural', en: 'One cup, two cups!', ru: 'Одна чашка, две чашки!' }, { after: 'articles', en: 'I want a cup of tea!', ru: 'Хочу чашку чая!' }], variants: [
      { name: 'Полка с крючками', c: ['#C9A27C', '#F1EADF'], img: 'img/kitchen/cups-shelf.webp' },
      { name: 'Пастельные чашки', c: ['#F3EEE6', '#E3B5B5'], img: 'img/kitchen/cups-cats.webp', slot: { t: 13, w: 28 } }
    ] },
    { id: 'fridge', en: 'fridge', read: 'dge звучит «дж»', title: 'Холодильник', need: 17, slot: { l: 192, b: 31, w: 30, z: 2, shadow: 1 },
      talk: [{ after: 'there', en: 'There is milk in the fridge!', ru: 'В холодильнике есть молоко!' }], variants: [
      { name: 'Кремовый', c: ['#F1EADF', '#D9CDBF'], img: 'img/kitchen/fridge-cream.webp', open: 'img/kitchen/fridge-cream-open.webp', openK: 1.48 },
      { name: 'Мятный', c: ['#BFD8C7', '#F1EADF'], img: 'img/kitchen/fridge-mint.webp', open: 'img/kitchen/fridge-mint-open.webp', openK: 1.477, slot: { w: 29 } }
    ] },
    { id: 'plates', en: 'plates', read: 'волшебная e', title: 'Тарелки', need: 21, slot: { l: 152, b: 59.5, w: 14, z: 2, wall: 1 },
      talk: [{ after: 'plural', en: 'One plate, four plates!', ru: 'Одна тарелка, четыре тарелки!' }, { after: 'now', en: 'Mom is washing the plates.', ru: 'Мама моет тарелки' }], variants: [
      { name: 'В сушилке', c: ['#F1EADF', '#C9A27C'], img: 'img/kitchen/plates-rack.webp' },
      { name: 'Стопкой', c: ['#E3B5B5', '#A9BFA0'], img: 'img/kitchen/plates-stack.webp', slot: { w: 12, l: 153 } }
    ] },
    { id: 'cheese', en: 'cheese', read: 'ee звучит «и»', title: 'Сыр', need: 26, slot: { l: 167.5, b: 59.5, w: 10, z: 2, wall: 1 },
      talk: [{ after: 's', en: 'The kitten likes cheese.', ru: 'Котёнок любит сыр' }], variants: [
      { name: 'С дырками', c: ['#F5D58F', '#C9A27C'], img: 'img/kitchen/cheese-wedge.webp' },
      { name: 'Под колпаком', c: ['#F1EADF', '#F5D58F'], img: 'img/kitchen/cheese-dome.webp' }
    ] },
    { id: 'spoons', en: 'spoons', read: 'oo звучит «у»', title: 'Ложки', need: 30, slot: { l: 101, b: 59.5, w: 6.5, z: 2, wall: 1 }, variants: [
      { name: 'В банке', c: ['#F1EADF', '#C9A27C'], img: 'img/kitchen/spoons-jar.webp' },
      { name: 'На крючках', c: ['#C9A27C', '#F1EADF'], img: 'img/kitchen/spoons-hooks.webp', slot: { b: null, t: 24, l: 86, w: 20, wall: 0 } }
    ] },
    { id: 'knives', en: 'knives', read: 'немая k', title: 'Ножи', need: 35, slot: { l: 144, b: 59.5, w: 5.5, z: 2, wall: 1 }, variants: [
      { name: 'В подставке', c: ['#C9A27C', '#D9D9D9'], img: 'img/kitchen/knives-block.webp' },
      { name: 'На магните', c: ['#C9A27C', '#D9D9D9'], img: 'img/kitchen/knives-strip.webp', slot: { b: null, t: 25, l: 139, w: 15, wall: 0 } }
    ] },
    { id: 'cookies', en: 'cookies', read: 'oo звучит «у»', title: 'Банка с печеньем', need: 41, slot: { l: 91, b: 59.5, w: 7, z: 2, wall: 1 },
      talk: [{ after: 'do', en: 'Do you like cookies?', ru: 'Ты любишь печенье?' }, { after: 'articles', en: 'Take a cookie!', ru: 'Возьми печенье!' }], variants: [
      { name: 'Стеклянная', c: ['#E9E1D6', '#D9A55E'], img: 'img/kitchen/cookies-glass.webp' },
      { name: 'Котик', c: ['#F1EADF', '#8D7A68'], img: 'img/kitchen/cookies-cat.webp', slot: { w: 7.5 } }
    ] }
  ],

  /* подарки за задания из жизни (после шести подарков комнаты) */
  bonus: [
    { id: 'milk', en: 'milk', title: 'Кружка молока', slot: { l: 117, b: 31.5, w: 5, z: 6 },
      talk: [{ after: 'do', en: 'Do you like milk?', ru: 'Ты любишь молоко?' }], variants: [{ name: 'Кружка молока', c: ['#F1EADF', '#FFFFFF'], img: 'img/kitchen/milk.webp' }] },
    { id: 'toaster', en: 'toaster', title: 'Тостер', slot: { l: 79.5, b: 59.5, w: 9.5, z: 2, wall: 1 }, variants: [{ name: 'Тостер', c: ['#F1EADF', '#D9A55E'], img: 'img/kitchen/toaster.webp' }] },
    { id: 'apples', en: 'apples', title: 'Яблоки', slot: { l: 91, b: 31.5, w: 9, z: 6 },
      talk: [{ after: 'there', en: 'There are apples on the table!', ru: 'На столе есть яблоки!' }, { after: 'articles', en: 'Can I have an apple?', ru: 'Можно мне яблоко?' }], variants: [{ name: 'Яблоки', c: ['#D9534F', '#9DB585'], img: 'img/kitchen/apples.webp' }] },
    { id: 'apron', en: 'apron', title: 'Фартук', slot: { l: 229, t: 20, w: 11, z: 1 }, variants: [{ name: 'Фартук', c: ['#F1EADF', '#E3B5B5'], img: 'img/kitchen/apron.webp' }] },
    { id: 'mitt', en: 'oven mitt', title: 'Прихватка-лапка', slot: { l: 178, t: 26, w: 6.5, z: 1 }, variants: [{ name: 'Прихватка', c: ['#F1EADF', '#E3B5B5'], img: 'img/kitchen/mitt.webp' }] },
    { id: 'magnets', en: 'magnets', title: 'Магнитики', slot: { l: 197, t: 33, w: 13, z: 3 }, variants: [{ name: 'Магнитики', c: ['#F1EADF', '#E3B5B5'], img: 'img/kitchen/magnets.webp' }] }
  ]
};
