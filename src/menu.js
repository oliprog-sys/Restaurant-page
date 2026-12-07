import burger from './Image/burger.jpg';
import pizza from './Image/pizza.jpg';
import food1 from './Image/food1.jpg';
import chicken from './Image/chicken.jpg';
import shawarma from './Image/shawarma.jpg';
import maco from './Image/maco.jpg';

const dishes = [
  { name: 'Beef Burger', description: 'Juicy beef, onions, and melted cheese.', price: '$5', image: burger, tag: 'HOUSE FAVORITE' },
  { name: 'Chicken Pizza', description: 'Chicken, onion, and cheese on a golden crust.', price: '$5', image: pizza, tag: 'FROM THE OVEN' },
  { name: 'Grilled Chicken', description: 'Tender chicken served with chips and sauce.', price: '$8', image: chicken, tag: 'A HEARTY CLASSIC' },
  { name: 'Nola Rice', description: 'A comforting plate with rice, pasta, beans, and spices.', price: '$6', image: food1, tag: 'COMFORT FOOD' },
  { name: 'Shawarma', description: 'Our savory, spice-kissed wrap made fresh to order.', price: '$8', image: shawarma, tag: 'WRAPPED FRESH' },
  { name: 'Creamy Macaroni', description: 'Macaroni with Nola sauce, spices, and cheese.', price: '$5', image: maco, tag: 'CHEESY & GOOD' },
];

const makeMenu = () => {
  const page = document.createElement('section');
  page.className = 'page menu-page';
  const cards = dishes.map(({ name, description, price, image, tag }) => `
    <article class="menu-card">
      <div class="menu-image-wrap"><img src="${image}" alt="${name}" loading="lazy"/><span class="menu-tag">${tag}</span></div>
      <div class="menu-card-copy"><div class="dish-heading"><h2>${name}</h2><span class="price">${price}</span></div><p>${description}</p></div>
    </article>`).join('');
  page.innerHTML = `<header class="page-intro"><p class="eyebrow">MADE FRESH AT NOLA</p><h1>A menu worth<br><span>getting together for.</span></h1><p>From first bite to last, find a new favorite or come back to the one you love.</p></header><div class="menu-grid">${cards}</div><p class="menu-footnote">Ask our team about today's fresh picks.</p>`;
  return page;
};

export const menu = makeMenu();
