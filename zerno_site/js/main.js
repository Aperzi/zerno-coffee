// Бургер-меню — работает только там, где есть кнопка и навигация
const button = document.querySelector(".burger");
const menu = document.querySelector(".nav");
if (button && menu) {
  button.addEventListener("click", function () {
    menu.classList.toggle("open");
    const opened = menu.classList.contains("open");
    button.setAttribute("aria-expanded", opened);
    button.textContent = opened ? "✕" : "☰";
  });
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menu.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
      button.textContent = "☰";
    });
  });
}

// Слайдер отзывов
const track = document.querySelector('.reviews__track');
if (track) {
  const cards = Array.from(track.querySelectorAll('.review'));
  const dotsBox = document.querySelector('.reviews__dots');
  const getStep = () => cards[0].getBoundingClientRect().width + 16;
  document.querySelectorAll('.slider-btn').forEach((btn) => {
    btn.addEventListener('click', () => track.scrollBy({ left: getStep() * Number(btn.dataset.dir), behavior: 'smooth' }));
  });
  if (dotsBox) {
    cards.forEach((card, index) => {
      const dot = document.createElement('button');
      dot.className = 'reviews__dot'; dot.type = 'button';
      dot.setAttribute('aria-label', 'Показать отзыв ' + (index + 1));
      dot.addEventListener('click', () => track.scrollTo({ left: getStep() * index, behavior: 'smooth' }));
      dotsBox.appendChild(dot);
    });
    const updateDots = () => {
      const active = Math.round(track.scrollLeft / getStep());
      dotsBox.querySelectorAll('button').forEach((dot, index) => dot.setAttribute('aria-current', index === active ? 'true' : 'false'));
    };
    track.addEventListener('scroll', updateDots, { passive: true });
    updateDots();
  }
}

// Модальные окна
 document.querySelectorAll('[data-open-dialog]').forEach((btn) => {
  const dialog = document.getElementById(btn.dataset.openDialog);
  if (!dialog || typeof dialog.showModal !== 'function') return;
  btn.addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
});

// Фото товара: большое изображение и описание
const productDialog = document.getElementById('product-dialog');
if (productDialog && typeof productDialog.showModal === 'function') {
  document.querySelectorAll('[data-open-product]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const image = btn.querySelector('img');
      document.getElementById('product-dialog-image').src = image.src;
      document.getElementById('product-dialog-image').alt = image.alt;
      document.getElementById('product-dialog-title').textContent = btn.dataset.title;
      document.getElementById('product-dialog-composition').textContent = btn.dataset.composition;
      productDialog.showModal();
    });
  });
  const closeButton = productDialog.querySelector('[data-close-dialog]');
  if (closeButton) closeButton.addEventListener('click', () => productDialog.close());
  productDialog.addEventListener('click', (event) => { if (event.target === productDialog) productDialog.close(); });
}

// Форма бронирования
const bookingForm = document.getElementById('booking-form');
if (bookingForm) {
  const dateInput = bookingForm.querySelector('#date');
  if (dateInput) {
    const today = new Date();
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split('T')[0];
    dateInput.min = localDate;
  }
  const phone = bookingForm.querySelector('#phone');
  if (phone) phone.addEventListener('focus', () => { if (!phone.value) phone.value = '+7 '; });
  const comment = bookingForm.querySelector('#comment');
  const counter = document.getElementById('char-count');
  if (comment && counter) comment.addEventListener('input', () => { counter.textContent = comment.value.length + ' / 300'; });
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    bookingForm.classList.add('form--checked');
    if (!bookingForm.checkValidity()) {
      bookingForm.querySelector(':invalid').focus();
      return;
    }
    bookingForm.querySelector('.form__success').hidden = false;
    bookingForm.reset();
    if (counter) counter.textContent = '0 / 300';
    bookingForm.classList.remove('form--checked');
  });
}

// Учебная форма подписки на главной
const subscribeForm = document.getElementById('subscribe-form');
if (subscribeForm) {
  subscribeForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (subscribeForm.checkValidity()) {
      subscribeForm.querySelector('.subscribe__success').hidden = false;
      subscribeForm.reset();
    }
  });
}
