import './styles.css';
import { home } from './homePage.js';
import { menu } from './menu.js';
import { contact } from './about.js';

const main = document.getElementById('content');
const pages = { home, menu, about: contact };
const navButtons = [...document.querySelectorAll('[data-nav]')];

function showPage(name) {
  main.replaceChildren(pages[name]);
  navButtons.forEach((button) => {
    const active = button.dataset.nav === name;
    button.classList.toggle('is-active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('click', (event) => {
  const control = event.target.closest('[data-nav], [data-page]');
  if (!control) return;
  event.preventDefault();
  showPage(control.dataset.nav || control.dataset.page);
});

showPage('home');
