/* Lissa Bon — общая логика прототипа: шапка, подвал, корзина, подбор размера */

const RUB = n => n.toLocaleString('ru-RU').replace(/\s/g, ' ') + ' ₽';
const byId = id => PRODUCTS.find(p => p.id === id);
const qs = new URLSearchParams(location.search);
const catName = id => (CATEGORIES.find(c => c.id === id) || {}).name || '';

/* ---------- корзина ---------- */
const CART_KEY = 'lissabon_cart_v1';
function cartRead() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { return []; } }
function cartWrite(c) { try { localStorage.setItem(CART_KEY, JSON.stringify(c)); } catch (e) {} paintCount(); }
function cartAdd(id, size) {
  const c = cartRead();
  const found = c.find(i => i.id === id && i.size === size);
  if (found) found.qty += 1; else c.push({ id, size, qty: 1 });
  cartWrite(c);
  toast('Добавлено в корзину');
}
function cartCount() { return cartRead().reduce((s, i) => s + i.qty, 0); }
function cartSum() { return cartRead().reduce((s, i) => s + (byId(i.id) ? byId(i.id).price * i.qty : 0), 0); }
function paintCount() { document.querySelectorAll('.cart-count').forEach(el => { el.textContent = cartCount(); }); }

let toastTimer;
function toast(text) {
  let el = document.querySelector('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = text;
  requestAnimationFrame(() => el.classList.add('on'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('on'), 2400);
}

/* ---------- шапка и подвал ---------- */
const LOGO = '<span class="mono">LB</span>LISSA BON';
function paintChrome(active) {
  const nav = CATEGORIES.map(c =>
    `<a href="catalog.html?cat=${c.id}" ${active === c.id ? 'class="active"' : ''}>${c.name}</a>`).join('');
  const header = `
  <div class="demo-bar">Прототип сайта для&nbsp;Lissa Bon. Товары, цены, фото и&nbsp;отзывы взяты с&nbsp;Wildberries 18.12.2026, оформление заказа работает для&nbsp;примера.</div>
  <div class="topline"><div class="wrap">
    <span>100% лён</span><span>Размеры 44–60</span><span>Покупайте на&nbsp;сайте или&nbsp;на&nbsp;Wildberries</span>
  </div></div>
  <header class="site"><div class="wrap head">
    <a href="index.html" class="logo" aria-label="Lissa Bon, главная">${LOGO}</a>
    <nav class="main">${nav}<a href="about.html" ${active === 'about' ? 'class="active"' : ''}>О&nbsp;бренде</a></nav>
    <a href="cart.html" class="cart-btn"><span class="t">Корзина</span> <span class="cart-count">0</span></a>
  </div></header>`;

  const footer = `
  <footer class="site"><div class="wrap">
    <div class="f-grid">
      <div>
        <div class="logo">${LOGO}</div>
        <p style="max-width:36ch;margin-top:16px">Женская одежда из&nbsp;100% льна: платья, рубашки, брюки и&nbsp;жакеты в&nbsp;размерах&nbsp;44–60.</p>
      </div>
      <div><h4>Каталог</h4><ul>${CATEGORIES.map(c => `<li><a href="catalog.html?cat=${c.id}">${c.name}</a></li>`).join('')}</ul></div>
      <div><h4>Покупателям</h4><ul>
        <li><a href="index.html#fit">Как подобрать размер</a></li>
        <li><a href="about.html#delivery">Доставка и&nbsp;оплата</a></li>
        <li><a href="https://www.wildberries.ru/seller/1419407" target="_blank" rel="noopener">Мы на&nbsp;Wildberries</a></li>
      </ul></div>
      <div><h4>Бренд</h4><ul>
        <li><a href="about.html">О&nbsp;Lissa Bon</a></li>
        <li><a href="index.html#news">Новинки по&nbsp;подписке</a></li>
      </ul></div>
    </div>
    <div class="f-bottom">
      <span>© 2026 Lissa Bon. Прототип сайта</span>
      <span>Прототип собрала Ольга Нескина</span>
    </div>
  </div></footer>`;

  const h = document.getElementById('site-header');
  const f = document.getElementById('site-footer');
  if (h) h.innerHTML = header;
  if (f) f.innerHTML = footer;
  paintCount();
}

/* ---------- карточка товара в сетке ---------- */
function cardHTML(p) {
  const s = p.table.sizes;
  return `<article class="card">
    <a class="pic" href="product.html?id=${p.id}">
      <img src="${p.photos[0]}" alt="${p.name}, цвет ${p.color}" loading="lazy">
      <img class="alt" src="${p.photos[1]}" alt="" loading="lazy">
    </a>
    <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
    <div class="meta"><span class="dot" style="background:${p.hex}"></span>${p.color}</div>
    <div class="price">${RUB(p.price)}</div>
    <div class="sizes">Размеры ${s[0]}…${s[s.length - 1]}</div>
  </article>`;
}

/* ---------- подбор размера ----------
   Логика: сравниваем мерки покупательницы с мерками модели на фото (рост 170)
   и берём размер, который сядет с тем же запасом, что и на модели. Таблицы — с фото бренда. */
function recommend(p, og, ot, ob, h) {
  const t = p.table, m = t.model, iM = t.sizes.indexOf(m.size);
  let ok = -1;
  for (let i = 0; i < t.sizes.length; i++) {
    const fitTop = p.kind === 'pants'
      ? (t.waist[i] - ot) >= (t.waist[iM] - m.ot) - 2
      : (t.chest[i] - og) >= (t.chest[iM] - m.og) - 2;
    const fitHip = (t.hips[i] - ob) >= (t.hips[iM] - m.ob) - 2;
    if (fitTop && fitHip) { ok = i; break; }
  }
  return { idx: ok, size: ok >= 0 ? t.sizes[ok] : null, length: lengthNote(p, ok >= 0 ? ok : t.sizes.length - 1, h) };
}
function lengthNote(p, i, h) {
  const t = p.table;
  if (!h) return '';
  if (p.kind === 'dress') {
    const L = `Длина платья ${t.len[i]}&nbsp;см. `;
    if (h <= 162) return L + 'При вашем росте оно будет в&nbsp;пол, возможно, захочется подшить.';
    if (h <= 175) return L + 'При вашем росте примерно до&nbsp;щиколотки, как у&nbsp;модели.';
    return L + 'При вашем росте чуть выше щиколотки.';
  }
  if (p.kind === 'pants') return `Длина по&nbsp;внутреннему шву ${t.inseam}&nbsp;см. Брюки сшиты с&nbsp;запасом по&nbsp;длине: их&nbsp;можно подшить под&nbsp;ваш рост.`;
  return `Длина изделия ${t.len[i]}&nbsp;см, на&nbsp;модели ростом 170&nbsp;см это длина как на&nbsp;фото.`;
}
function helperHTML(p, withPicker) {
  const picker = withPicker ? `<label>Модель<select id="hp-model" onchange="helperRun()">${PRODUCTS.filter((x, i, a) => a.findIndex(y => y.name === x.name) === i)
    .map(x => `<option value="${x.id}" ${x.id === p.id ? 'selected' : ''}>${x.name}</option>`).join('')}</select></label>` : '';
  const top = p.kind === 'pants' ? '' : `<label>Обхват груди, см<input id="hp-og" type="number" inputmode="numeric" placeholder="98" oninput="helperRun()"></label>`;
  const waist = p.kind === 'pants' ? `<label>Обхват талии, см<input id="hp-ot" type="number" inputmode="numeric" placeholder="76" oninput="helperRun()"></label>` : '';
  return `<div class="helper" id="helper" data-id="${p.id}">
    <h4>Подберём размер по&nbsp;вашим меркам</h4>
    <div class="muted" style="font-size:13.5px">Модель на&nbsp;фото: рост ${p.table.model.h}, ${p.table.model.og}-${p.table.model.ot}-${p.table.model.ob}, носит ${p.table.model.size}. Подскажем размер, который сядет так&nbsp;же.</div>
    ${picker}
    <div class="row">${top}${waist}
      <label>Обхват бёдер, см<input id="hp-ob" type="number" inputmode="numeric" placeholder="108" oninput="helperRun()"></label>
      <label>Рост, см<input id="hp-h" type="number" inputmode="numeric" placeholder="165" oninput="helperRun()"></label>
    </div>
    <div class="res" id="hp-res"></div>
    <p class="fine">Подсказка считается по&nbsp;таблице размеров бренда. В&nbsp;прототипе это пример: правила посадки уточним вместе.</p>
  </div>`;
}
function helperRun() {
  const box = document.getElementById('helper');
  const sel = document.getElementById('hp-model');
  if (sel && sel.value !== box.dataset.id) {           // сменили модель — перерисовать поля
    const vals = ['og', 'ot', 'ob', 'h'].map(k => (document.getElementById('hp-' + k) || {}).value);
    box.outerHTML = helperHTML(byId(sel.value), true);
    ['og', 'ot', 'ob', 'h'].forEach((k, i) => { const el = document.getElementById('hp-' + k); if (el && vals[i]) el.value = vals[i]; });
  }
  const p = byId(document.getElementById('helper').dataset.id);
  const v = k => parseFloat((document.getElementById('hp-' + k) || {}).value) || 0;
  const og = v('og'), ot = v('ot'), ob = v('ob'), h = v('h');
  const res = document.getElementById('hp-res');
  const need = p.kind === 'pants' ? (ot && ob) : (og && ob);
  if (!need) { res.classList.remove('on'); return; }
  const r = recommend(p, og, ot, ob, h);
  res.classList.add('on');
  if (!r.size) {
    res.innerHTML = 'Эта модель для&nbsp;вас маловата даже в&nbsp;самом большом размере. Напишите нам, подскажем похожую модель свободнее.';
  } else {
    res.innerHTML = `<b class="size">${r.size}</b> ваш размер в&nbsp;этой модели.<br>${r.length}`;
  }
  if (typeof onRecommend === 'function') onRecommend(r);
}

document.addEventListener('DOMContentLoaded', () => paintChrome(document.body.dataset.page || ''));
