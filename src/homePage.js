import burger from './Image/burger.jpg';
import pizza from './Image/pizza.jpg';
import shawarma from './Image/shawarma.jpg';

const makeHome = () => {
  const page = document.createElement('section');
  page.className = 'page home-page';
  page.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">GOOD FOOD. GOOD MOOD.</p>
        <h1>Big flavor.<br><span>Made with heart.</span></h1>
        <p class="hero-intro">Your neighborhood spot for juicy burgers, fresh pizza, and the kind of meals that bring everyone to the table.</p>
        <button class="button button-primary" data-page="menu">Explore the menu <span aria-hidden="true">→</span></button>
        <p class="hero-note">Freshly prepared · Made for sharing</p>
      </div>
      <div class="hero-photo-wrap"><img class="hero-photo" src="${burger}" alt="Freshly made Nola burger"/><span class="photo-stamp">Made<br>fresh<br>daily</span></div>
    </section>
    <section class="welcome section-wrap">
      <div><p class="eyebrow">A LITTLE ABOUT US</p><h2>Your local place<br>to <span>feel at home.</span></h2></div>
      <p>At Nola Burger House, we believe a great meal should feel easy: quality ingredients, generous portions, and a warm welcome every time. Drop in for a quick bite or settle in and stay awhile.</p>
    </section>
    <section class="favorites section-wrap">
      <div class="section-heading"><div><p class="eyebrow">THE CROWD PLEASERS</p><h2>Good things to dig into</h2></div><button class="text-link" data-page="menu">See full menu <span aria-hidden="true">→</span></button></div>
      <div class="favorite-grid">
        <article class="favorite-card"><img src="${burger}" alt="Nola beef burger"/><div><span>HOUSE FAVORITE</span><h3>The Nola Burger</h3><p>Juicy beef, melty cheese, and all the good stuff.</p></div></article>
        <article class="favorite-card"><img src="${pizza}" alt="Freshly baked chicken pizza"/><div><span>FRESH FROM THE OVEN</span><h3>Chicken Pizza</h3><p>Golden crust, savory chicken, and plenty of cheese.</p></div></article>
        <article class="favorite-card"><img src="${shawarma}" alt="Savory Nola shawarma"/><div><span>WRAPPED WITH LOVE</span><h3>Nola Shawarma</h3><p>A generous, flavor-packed favorite for any day.</p></div></article>
      </div>
    </section>
    <section class="home-cta"><p class="eyebrow">YOUR TABLE IS WAITING</p><h2>Come hungry.<br>Leave happy.</h2><button class="button button-light" data-page="about">Find us & say hello <span aria-hidden="true">→</span></button></section>
  `;
  return page;
};

export const home = makeHome();
