const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const userName = document.querySelector('.user-name');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');

const cardsRestaurants = document.querySelector('.cards-restaurants');
const containerPromo = document.querySelector('.container-promo');
const restaurants = document.querySelector('.restaurants');
const menu = document.querySelector('.menu');
const cardsMenu = document.querySelector('.cards-menu');
const logo = document.querySelector('.logo');

let login = localStorage.getItem('login');

function clearBorders() {
  loginInput.style.borderColor = '';
  passwordInput.style.borderColor = '';
}

function openModal() {
  clearBorders();
  modalAuth.classList.add('is-open');
  if (window.disableScroll) window.disableScroll();
}

function closeModal() {
  modalAuth.classList.remove('is-open');
  clearBorders();
  if (window.enableScroll) window.enableScroll();
}

function authorized() {
  buttonAuth.style.display = 'none';
  buttonOut.style.display = 'flex';
  userName.textContent = login;
  userName.style.display = 'inline';
  closeModal();
}

function notAuthorized() {
  login = null;
  localStorage.removeItem('login');
  buttonAuth.style.display = '';
  buttonOut.style.display = 'none';
  userName.textContent = '';
  userName.style.display = 'none';
  logInForm.reset();
}

function logIn(event) {
  event.preventDefault();
  clearBorders();

  const loginValue = loginInput.value.trim();
  const passwordValue = passwordInput.value.trim();

  if (!loginValue) loginInput.style.borderColor = 'red';
  if (!passwordValue) passwordInput.style.borderColor = 'red';
  if (!loginValue || !passwordValue) return;

  login = loginValue;
  localStorage.setItem('login', login);
  authorized();
}

function clearLoginBorder() {
  loginInput.style.borderColor = '';
}

function clearPasswordBorder() {
  passwordInput.style.borderColor = '';
}

function clickOutsideModal(event) {
  if (event.target.classList.contains('is-open')) {
    closeModal();
  }
}

function createCardRestaurant() {
  const card = document.createElement('a');
  card.className = 'card card-restaurant';

  card.insertAdjacentHTML('beforeend', `
    <img src="img/pizza-plus/preview.jpg" alt="image" class="card-image" />
    <div class="card-text">
      <div class="card-heading">
        <h3 class="card-title">Піца плюс</h3>
        <span class="card-tag tag">50 хвилин</span>
      </div>
      <div class="card-info">
        <div class="rating">4.5</div>
        <div class="price">від 200 ₴</div>
        <div class="category">Піца</div>
      </div>
    </div>
  `);

  cardsRestaurants.insertAdjacentElement('beforeend', card);
}

function createCardGood() {
  const card = document.createElement('div');
  card.className = 'card';

  card.insertAdjacentHTML('beforeend', `
    <img src="img/pizza-plus/pizza-classic.jpg" alt="image" class="card-image" />
    <div class="card-text">
      <div class="card-heading">
        <h3 class="card-title card-title-reg">Піца Класика</h3>
      </div>
      <div class="card-info">
        <div class="ingredients">Соус томатний, сир «Моцарелла», сир «Пармезан», шинка, салямі, гриби.</div>
      </div>
      <div class="card-buttons">
        <button class="button button-primary button-add-cart">
          <span class="button-card-text">У кошик</span>
          <span class="button-cart-svg"></span>
        </button>
        <strong class="card-price-bold">310 ₴</strong>
      </div>
    </div>
  `);

  cardsMenu.insertAdjacentElement('beforeend', card);
}

function openGoods(event) {
  event.preventDefault();
  const target = event.target;
  const restaurant = target.closest('.card-restaurant');

  if (restaurant) {
    if (!login) {
      openModal();
      return;
    }

    cardsMenu.textContent = '';
    containerPromo.classList.add('hide');
    restaurants.classList.add('hide');
    menu.classList.remove('hide');

    createCardGood();
    createCardGood();
    createCardGood();
  }
}

buttonAuth.addEventListener('click', openModal);
closeAuth.addEventListener('click', closeModal);
modalAuth.addEventListener('click', clickOutsideModal);
logInForm.addEventListener('submit', logIn);
buttonOut.addEventListener('click', notAuthorized);

loginInput.addEventListener('input', clearLoginBorder);
passwordInput.addEventListener('input', clearPasswordBorder);

cardsRestaurants.addEventListener('click', openGoods);

cardsMenu.addEventListener('click', function (event) {
  if (event.target.closest('.card') && !login) {
    openModal();
  }
});

logo.addEventListener('click', function () {
  containerPromo.classList.remove('hide');
  restaurants.classList.remove('hide');
  menu.classList.add('hide');
});

if (login) {
  authorized();
} else {
  notAuthorized();
}

createCardRestaurant();
createCardRestaurant();
createCardRestaurant();