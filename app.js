/* رَوق — menu gallery, product details, demo cart.
   All menu content lives in PRODUCTS; the gallery, the dialog and the cart read from it. */

const PRODUCTS = [
  {
    id: 'house-latte',
    name: 'لاتيه رَوق',
    category: 'hot',
    tag: 'اختيارنا', // only the featured item has a tag
    description: 'إسبريسو متوازن وحليب كريمي مُبخَّر بقوام مخملي.',
    sizes: [
      { id: 'small', label: 'صغير', ml: 240, price: 20 },
      { id: 'large', label: 'كبير', ml: 360, price: 24 },
    ],
    image: 'images/house-latte',
    focal: '50% 100%',
    alt: 'كوب لاتيه خزفي برسمة ورقة على الرغوة فوق صحن، على سطح حجري في ضوء الشمس',
  },
  {
    id: 'flat-white',
    name: 'فلات وايت',
    category: 'hot',
    description: 'جرعة إسبريسو مزدوجة مع حليب بقوام ناعم.',
    sizes: [{ id: 'one', label: 'حجم واحد', ml: 180, price: 18 }],
    image: 'images/flat-white',
    focal: '50% 80%',
    alt: 'فنجان فلات وايت خزفي صغير برسمة ورقة على الرغوة فوق صحن، على سطح حجري في ضوء الشمس',
  },
  {
    id: 'plain-matcha',
    name: 'ماتشا سادة',
    category: 'hot',
    description: 'ماتشا مخفوقة بالماء الساخن، دون حليب.',
    sizes: [{ id: 'cup', label: 'كوب', ml: 120, price: 19 }],
    image: 'images/plain-matcha',
    focal: '50% 75%',
    alt: 'ماتشا خضراء مخفوقة في كوب خزفي فاتح، على سطح حجري في ضوء الشمس',
  },
  {
    id: 'iced-latte',
    name: 'آيس لاتيه',
    category: 'cold',
    description: 'إسبريسو وحليب بارد فوق الثلج.',
    sizes: [
      { id: 'small', label: 'صغير', ml: 350, price: 21 },
      { id: 'large', label: 'كبير', ml: 450, price: 25 },
    ],
    image: 'images/iced-latte',
    focal: '50% 70%',
    alt: 'كوب زجاجي فيه إسبريسو يمتزج بحليب بارد فوق مكعبات الثلج',
  },
  {
    id: 'iced-americano',
    name: 'آيس أمريكانو',
    category: 'cold',
    description: 'إسبريسو مع ماء بارد فوق الثلج.',
    sizes: [
      { id: 'small', label: 'صغير', ml: 350, price: 17 },
      { id: 'large', label: 'كبير', ml: 450, price: 20 },
    ],
    image: 'images/iced-americano',
    focal: '50% 70%',
    alt: 'آيس أمريكانو داكن مع مكعبات الثلج في كوب زجاجي قصير',
  },
  {
    // Formerly «قهوة مقطرة» (filter coffee over ice); price and size kept from the brief.
    id: 'v60-iced',
    name: 'V60 بارد',
    category: 'cold',
    description: 'كوب نظيف يبرز تفاصيل البن وإيحاءاته.',
    sizes: [{ id: 'one', label: 'حجم واحد', ml: 250, price: 22 }],
    image: 'images/v60-iced',
    focal: '50% 75%',
    alt: 'قهوة V60 صافية فوق الثلج في كوب زجاجي مع ماصة بنية',
  },
  {
    id: 'matcha-latte',
    name: 'ماتشا لاتيه',
    category: 'cold',
    description: 'ماتشا وحليب بقوام ناعم ومذاق متوازن.',
    sizes: [
      { id: 'small', label: 'صغير', ml: 350, price: 24 },
      { id: 'large', label: 'كبير', ml: 450, price: 28 },
    ],
    image: 'images/matcha-latte',
    focal: '50% 70%',
    alt: 'ماتشا خضراء تمتزج بحليب أبيض فوق الثلج في كوب زجاجي',
  },
  {
    id: 'pistachio-cheesecake',
    name: 'تشيزكيك الفستق',
    category: 'dessert',
    description: 'طبقة كريمية مع الفستق وقاعدة بسكويت.',
    sizes: [{ id: 'slice', label: 'قطعة واحدة', ml: null, price: 27 }],
    image: 'images/pistachio-cheesecake',
    focal: '50% 75%',
    edgeFade: '3%', // the plate runs to ~97% of the photo's width
    alt: 'قطعة تشيزكيك بطبقة فستق خضراء وحبات فستق مجروشة وقاعدة بسكويت على صحن خزفي',
  },
  {
    id: 'chocolate-cake',
    name: 'كيكة شوكولاتة',
    category: 'dessert',
    description: 'طبقات كيك شوكولاتة طرية بينها كريمة شوكولاتة غنية.',
    sizes: [{ id: 'slice', label: 'شريحة واحدة', ml: null, price: 25 }],
    image: 'images/chocolate-cake',
    focal: '50% 75%',
    alt: 'قطعة كيكة شوكولاتة من ثلاث طبقات مغطاة بكريمة الشوكولاتة على صحن خزفي منقّط',
  },
  {
    id: 'butter-croissant',
    name: 'كرواسون بالزبدة',
    category: 'bakery',
    description: 'عجينة مورّقة بالزبدة، مقرمشة من الخارج وطرية من الداخل.',
    sizes: [{ id: 'piece', label: 'حبة واحدة', ml: null, price: 14 }],
    image: 'images/butter-croissant',
    focal: '50% 75%',
    alt: 'كرواسون ذهبي بطبقات مورّقة على صحن خزفي فاتح',
  },
];

const CATEGORIES = { hot: 'ساخن', cold: 'بارد', dessert: 'حلى', bakery: 'مخبوزات' };

const FILTER_NOTES = {
  all: 'قائمة قصيرة نعرف كل صنف فيها جيداً.',
  hot: 'مشروبات ساخنة تُحضَّر عند الطلب.',
  cold: 'مشروبات باردة تُقدَّم فوق الثلج.',
  dessert: 'حلى يُقدَّم إلى جانب قهوتك.',
  bakery: 'مخبوزات تُقدَّم إلى جانب قهوتك.',
};

// Values not supplied yet show this text instead of an invented number.
const PENDING = 'قيد المراجعة';

/* ---------- Formatting (one formatter for every number on the page) ---------- */

const numberFormat = new Intl.NumberFormat('ar-SA-u-nu-arab');
const num = (n) => numberFormat.format(n);
const sar = (n) => `${num(n)} ر.س`;

// Arabic count agreement: 1 / 2 / 3–10 / 11+.
function countPhrase(n, [one, two, few, many]) {
  if (n === 1) return one;
  if (n === 2) return two;
  if (n >= 3 && n <= 10) return `${num(n)} ${few}`;
  return `${num(n)} ${many}`;
}
const itemsPhrase = (n) => countPhrase(n, ['صنف واحد', 'صنفان', 'أصناف', 'صنفاً']);

function sizeText(size) {
  if (!size.label) return PENDING;
  return size.ml ? `${size.label} · ${num(size.ml)} مل` : size.label;
}

const priceText = (price) => (price == null ? `السعر ${PENDING}` : sar(price));

/* ---------- Images ----------
   Product photos ship in two widths (images/<name>-560.jpg, -1122.jpg). */

function productImage(product, { small = false } = {}) {
  return {
    src: `${product.image}-${small ? 560 : 1122}.jpg`,
    srcset: `${product.image}-560.jpg 560w, ${product.image}-1122.jpg 1122w`,
  };
}

function markMissingOnError(img) {
  const flag = () => img.parentElement.classList.add('is-missing');
  img.addEventListener('error', flag);
  if (img.complete && img.naturalWidth === 0 && img.currentSrc) flag();
}

/* ---------- Shared helpers ---------- */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const announcer = $('[data-announcer]');
function announce(message) {
  announcer.textContent = '';
  // A fresh text node makes screen readers repeat identical messages.
  requestAnimationFrame(() => { announcer.textContent = message; });
}

/* ---------- Gallery ---------- */

const gallery = $('[data-gallery]');

function sizesListHTML(product) {
  return product.sizes.map((size) => `
    <li class="size-row${size.price == null ? ' is-pending' : ''}">
      <span class="size-name">${size.label || 'الحجم'}</span>
      ${size.ml ? `<span class="size-ml">${num(size.ml)} مل</span>` : ''}
      ${size.label ? '' : `<span class="size-ml">${PENDING}</span>`}
      <span class="size-leader" aria-hidden="true"></span>
      ${size.price == null
        ? `<span class="size-pending">${priceText(null)}</span>`
        : `<bdi class="size-price">${sar(size.price)}</bdi>`}
    </li>`).join('');
}

// Every item uses the same card; only the featured one carries its tag («اختيارنا»).
function tileHTML(product, index) {
  const img = productImage(product);
  return `
    <article class="tile" data-id="${product.id}" data-category="${product.category}"
      style="--i: ${index}; view-transition-name: tile-${product.id};${product.edgeFade ? ` --edge-fade: ${product.edgeFade};` : ''}">
      <figure class="tile-media">
        <img src="${img.src}" srcset="${img.srcset}" sizes="(min-width: 720px) 420px, 100vw"
          width="1122" height="1402" loading="lazy" decoding="async" alt="${product.alt}">
      </figure>
      <button class="tile-plus" type="button" aria-haspopup="dialog" data-open-product="${product.id}"
        aria-label="${product.name}: اختر الحجم وأضف لطلبك">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v12M2 8h12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
      </button>
      <div class="tile-info">
        ${product.tag ? `<p class="tile-tag">${product.tag}</p>` : ''}
        <h3 class="tile-name">${product.name}</h3>
        <p class="tile-desc">${product.description}</p>
        <ul class="sizes" aria-label="الأحجام والأسعار">${sizesListHTML(product)}</ul>
      </div>
    </article>`;
}

// Paints each card's panel in its own photo's edge colours, so the photo's softened edge
// meets a matching background: the right-edge column (side-by-side cards) and the
// bottom row (photo-above-details cards). A tiny downscaled copy averages out grain.
function matchPanelToPhoto(img) {
  const tile = img.closest('.tile');
  const sample = () => {
    try {
      const w = 40;
      const h = 50;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, w, h);
      const pixel = (x, y) => [...ctx.getImageData(x, y, 1, 1).data.slice(0, 3)];
      const luma = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
      // A zone's typical light colour: the 75th percentile by brightness, so shadows and
      // dark objects crossing the edge don't tint the panel.
      const tone = (pixels) => {
        const [r, g, b] = pixels.sort((a, c) => luma(a) - luma(c))[Math.floor(pixels.length * 0.75)];
        return `rgb(${r} ${g} ${b})`;
      };
      const range = (from, to) => Array.from({ length: to - from }, (_, i) => from + i);
      const rowsFrom = (a, b) => range(Math.round(a * h), Math.round(b * h));
      const colsFrom = (a, b) => range(Math.round(a * w), Math.round(b * w));

      // Side-by-side cards: the wall (top of the right edge) and the table (bottom) of the
      // photo, blended across the middle where the horizon sits.
      const wall = tone(rowsFrom(0, 0.38).map((y) => pixel(w - 1, y)));
      const table = tone(rowsFrom(0.62, 1).map((y) => pixel(w - 1, y)));
      tile.style.setProperty('--panel-v',
        `linear-gradient(to bottom, ${wall} 0%, ${wall} 38%, ${table} 62%, ${table} 100%)`);

      // Photo-above-details cards: the bottom edge of the photo, left / middle / right.
      // Physical direction on purpose: this follows the photo's pixels from left to right.
      const bottom = [[0, 1 / 3], [1 / 3, 2 / 3], [2 / 3, 1]]
        .map(([a, b]) => tone(colsFrom(a, b).map((x) => pixel(x, h - 1))));
      tile.style.setProperty('--panel-h', `linear-gradient(to right, ${bottom.join(', ')})`);
    } catch {
      // The browser refused to read the pixels (e.g. opened from file://): keep the plain beige.
    }
  };
  if (img.complete && img.naturalWidth) sample();
  else img.addEventListener('load', sample, { once: true });
}

gallery.innerHTML = PRODUCTS.map(tileHTML).join('');
$$('img', gallery).forEach((img) => {
  markMissingOnError(img);
  matchPanelToPhoto(img);
});

/* ---------- Filters ---------- */

const filterButtons = $$('[data-filter]');
const filterNote = $('[data-filter-note]');
const filterStatus = $('[data-filter-status]');

function applyFilter(filter) {
  const update = () => {
    let shown = 0;
    $$('.tile', gallery).forEach((tile) => {
      const match = filter === 'all' || tile.dataset.category === filter;
      tile.hidden = !match;
      if (match) shown += 1;
    });
    filterButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
    });
    filterNote.textContent = FILTER_NOTES[filter];
    filterStatus.textContent = `يُعرض ${itemsPhrase(shown)}`;
  };

  if (document.startViewTransition && !reduceMotion.matches) {
    // A quick second click skips the running transition; the DOM update still applies,
    // so the skipped animation's rejection is expected and safe to ignore.
    document.startViewTransition(update).ready.catch(() => {});
  } else {
    update();
  }
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => applyFilter(button.dataset.filter));
});

/* ---------- Dialog focus handling ---------- */

// Native <dialog>.showModal() traps focus, makes the page inert and closes on Escape.
// We add: focus a sensible element on open, and return focus to the trigger on close.
const returnFocus = new Map();

function openDialog(dialog, trigger, focusTarget) {
  returnFocus.set(dialog, trigger);
  dialog.showModal();
  focusTarget.focus();
}

$$('dialog').forEach((dialog) => {
  dialog.addEventListener('close', () => {
    const trigger = returnFocus.get(dialog);
    returnFocus.delete(dialog);
    if (trigger && trigger.isConnected) trigger.focus();
  });
  // Clicking the dimmed backdrop (the dialog element itself) closes it.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  $$('[data-close]', dialog).forEach((button) => {
    button.addEventListener('click', () => dialog.close());
  });
});

/* ---------- Product details ---------- */

const productDialog = $('[data-product-dialog]');
const pd = {
  img: $('[data-pd-img]'),
  category: $('[data-pd-category]'),
  title: $('[data-pd-title]'),
  desc: $('[data-pd-desc]'),
  sizes: $('[data-pd-sizes]'),
  price: $('[data-pd-price]'),
  added: $('[data-pd-added]'),
  addedText: $('[data-pd-added-text]'),
};
markMissingOnError(pd.img);

let selection = null; // { product, sizeId }

function selectedSize() {
  return selection.product.sizes.find((size) => size.id === selection.sizeId);
}

const addButton = $('[data-add-to-cart]');

// Shows the selected size's price; an item without a price yet can't be added to the order.
function showPrice() {
  const { price } = selectedSize();
  pd.price.textContent = priceText(price);
  pd.price.parentElement.classList.toggle('is-pending', price == null);
  addButton.disabled = price == null;
}

function renderSizePicker(product) {
  if (product.sizes.length === 1) {
    const [size] = product.sizes;
    pd.sizes.innerHTML = `<p class="size-single"><strong>الحجم:</strong> ${sizeText(size)}</p>`;
    return;
  }
  pd.sizes.innerHTML = `
    <fieldset class="size-picker">
      <legend>اختر الحجم</legend>
      <div class="size-options">
        ${product.sizes.map((size, i) => `
          <label class="size-option">
            <input type="radio" name="size" value="${size.id}" ${i === 0 ? 'checked' : ''}>
            <span class="size-option-face">
              <strong>${size.label}</strong>
              <span>${num(size.ml)} مل · <bdi>${sar(size.price)}</bdi></span>
            </span>
          </label>`).join('')}
      </div>
    </fieldset>`;
  $$('input[name="size"]', pd.sizes).forEach((input) => {
    input.addEventListener('change', () => {
      selection.sizeId = input.value;
      showPrice();
      pd.added.hidden = true;
    });
  });
}

function openProduct(id, trigger) {
  const product = byId[id];
  selection = { product, sizeId: product.sizes[0].id };

  pd.img.parentElement.classList.remove('is-missing');
  const img = productImage(product);
  pd.img.src = img.src;
  pd.img.srcset = img.srcset;
  pd.img.sizes = '(min-width: 760px) 470px, 100vw';
  pd.img.alt = product.alt;
  pd.img.style.objectPosition = product.focal;

  pd.category.textContent = CATEGORIES[product.category];
  pd.title.textContent = product.name;
  pd.desc.textContent = product.description;
  renderSizePicker(product);
  showPrice();
  pd.added.hidden = true;

  openDialog(productDialog, trigger, pd.title);
}

// The + button is each card's control (and keyboard stop); a click anywhere else on the card
// is a mouse shortcut to the same dialog. Focus returns to the + button on close.
gallery.addEventListener('click', (event) => {
  const tile = event.target.closest('.tile');
  if (!tile) return;
  const plus = tile.querySelector('[data-open-product]');
  openProduct(plus.dataset.openProduct, plus);
});

addButton.addEventListener('click', () => {
  const size = selectedSize();
  if (size.price == null) return;
  addToCart(selection.product.id, size.id);
  const label = `${selection.product.name} (${size.label})`;
  pd.addedText.textContent = `أُضيف ${label} إلى طلبك.`;
  pd.added.hidden = false;
  announce(`أُضيف ${label} إلى طلبك.`);
});

/* ---------- Demo cart ---------- */

// Each product + size pair is its own line: key "productId|sizeId".
const cart = new Map();

const cartDialog = $('[data-cart-dialog]');
const cartUI = {
  title: $('#cart-title'),
  lines: $('[data-cart-lines]'),
  empty: $('[data-cart-empty]'),
  foot: $('[data-cart-foot]'),
  total: $('[data-cart-total]'),
  count: $('[data-cart-count]'),
  headerButton: $('.cart-button'),
};

function cartLine(key) {
  const { productId, sizeId, qty } = cart.get(key);
  const product = byId[productId];
  const size = product.sizes.find((s) => s.id === sizeId);
  return { key, product, size, qty, total: qty * size.price };
}

function cartTotals() {
  let items = 0;
  let total = 0;
  for (const key of cart.keys()) {
    const line = cartLine(key);
    items += line.qty;
    total += line.total;
  }
  return { items, total };
}

function addToCart(productId, sizeId) {
  const key = `${productId}|${sizeId}`;
  const line = cart.get(key);
  if (line) line.qty += 1;
  else cart.set(key, { productId, sizeId, qty: 1 });
  renderCart();
  cartUI.count.classList.remove('is-bumped');
  void cartUI.count.offsetWidth; // restart the bump animation
  cartUI.count.classList.add('is-bumped');
}

function lineHTML({ key, product, size, qty, total }) {
  const label = `${product.name} (${size.label})`;
  return `
    <li class="cart-line" data-key="${key}">
      <img src="${productImage(product, { small: true }).src}" alt="" width="64" height="80" loading="lazy" style="object-position: ${product.focal}">
      <div>
        <p class="cart-line-name">${product.name}</p>
        <p class="cart-line-meta">${sizeText(size)} — <bdi>${sar(size.price)}</bdi> للواحد</p>
      </div>
      <bdi class="cart-line-total">${sar(total)}</bdi>
      <div class="cart-line-controls">
        <div class="stepper">
          <button type="button" data-action="inc" aria-label="زيادة كمية ${label}">+</button>
          <output aria-label="الكمية">${num(qty)}</output>
          <button type="button" data-action="dec" aria-label="إنقاص كمية ${label}" ${qty <= 1 ? 'disabled' : ''}>−</button>
        </div>
        <button class="text-button" type="button" data-action="remove" aria-label="إزالة ${label} من الطلب">إزالة</button>
      </div>
    </li>`;
}

function renderCart() {
  const keys = [...cart.keys()];
  cartUI.lines.innerHTML = keys.map((key) => lineHTML(cartLine(key))).join('');
  const { items, total } = cartTotals();
  cartUI.total.textContent = sar(total);
  cartUI.empty.hidden = keys.length > 0;
  cartUI.foot.hidden = keys.length === 0;
  cartUI.count.textContent = num(items);
  cartUI.headerButton.setAttribute('aria-label',
    items ? `طلبك: ${countPhrase(items, ['عنصر واحد', 'عنصران', 'عناصر', 'عنصراً'])}` : 'طلبك: فارغ');
}

cartUI.lines.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const key = button.closest('[data-key]').dataset.key;
  const keys = [...cart.keys()];
  const index = keys.indexOf(key);
  const line = cart.get(key);
  const { product, size } = cartLine(key);
  const label = `${product.name} (${size.label})`;

  if (button.dataset.action === 'inc') line.qty += 1;
  if (button.dataset.action === 'dec' && line.qty > 1) line.qty -= 1;
  if (button.dataset.action === 'remove') cart.delete(key);
  renderCart();

  // Keep keyboard focus where the person was working.
  if (cart.has(key)) {
    const row = cartUI.lines.querySelector(`[data-key="${key}"]`);
    const same = row.querySelector(`[data-action="${button.dataset.action}"]`);
    (same.disabled ? row.querySelector('[data-action="inc"]') : same).focus();
    announce(`الكمية ${num(cart.get(key).qty)} — المجموع ${cartUI.total.textContent}`);
  } else {
    const nextKey = [...cart.keys()][Math.min(index, cart.size - 1)];
    const next = nextKey && cartUI.lines.querySelector(`[data-key="${nextKey}"] [data-action="remove"]`);
    (next || cartUI.title).focus();
    announce(`أُزيل ${label} من الطلب.`);
  }
});

$('[data-clear-cart]').addEventListener('click', () => {
  cart.clear();
  renderCart();
  cartUI.title.focus();
  announce('تم تفريغ الطلب.');
});

function openCart(trigger) {
  // Opened from inside the product dialog: close it, and return focus to that product's tile later.
  let returnTo = trigger;
  if (productDialog.open) {
    returnTo = returnFocus.get(productDialog);
    returnFocus.delete(productDialog);
    productDialog.close();
  }
  openDialog(cartDialog, returnTo, cartUI.title);
}

$$('[data-open-cart]').forEach((button) => {
  button.addEventListener('click', () => openCart(button));
});

$('[data-browse-menu]').addEventListener('click', () => {
  returnFocus.delete(cartDialog);
  cartDialog.close();
  const title = $('#menu-title');
  title.setAttribute('tabindex', '-1');
  $('#menu').scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  title.focus({ preventScroll: true });
});

renderCart();

/* ---------- Page chrome ---------- */

$$('.hero-media img, .story-media img').forEach(markMissingOnError);

const header = $('.site-header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
