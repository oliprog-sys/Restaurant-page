import food1 from './Image/food1.jpg';

const makeAbout = () => {
  const page = document.createElement('section');
  page.className = 'page about-page';
  page.innerHTML = `
    <section class="about-hero"><div><p class="eyebrow">OUR STORY</p><h1>A neighborhood<br><span>kind of place.</span></h1><p class="about-lead">Good food brings people together. At Nola Burger House, that simple idea is at the heart of everything we serve.</p></div><img src="${food1}" alt="A freshly prepared meal at Nola Burger House"/></section>
    <section class="about-story"><p class="eyebrow">THE NOLA WAY</p><h2>Made with care.<br>Shared with joy.</h2><p>We’re here for the everyday moments and the little celebrations: a lunch break, a family meal, or a catch-up with friends. Our kitchen brings familiar favorites together with warm, welcoming service, so you can settle in and enjoy.</p></section>
    <section class="about-details">
      <article class="detail-card hours-card"><p class="eyebrow">DROP BY</p><h2>Come on in</h2><p class="detail-intro">We’re ready to welcome you all week.</p><div class="hours-row"><span>Monday – Sunday</span><strong>8:00 AM – 9:00 PM</strong></div></article>
      <article class="detail-card contact-card"><p class="eyebrow">SAY HELLO</p><h2>We’d love to hear from you</h2><div class="contact-actions"><a class="contact-action" href="tel:+251910064791">Call us</a><a class="contact-action" href="mailto:oliyaddiriba75@gmail.com">Email us</a></div><p class="address">Addis Ababa, Ethiopia</p></article>
    </section>
    <section class="about-note"><span aria-hidden="true">✳</span><p>Good food, good company, and a seat saved just for you.</p></section>
  `;
  return page;
};

export const contact = makeAbout();
