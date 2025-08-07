import pasta from "./images/tagliatelle.jpg"
import seabass from "./images/seabass.jpg"
import lavacake from "./images/lava-cake.jpg"
export default function loadPage() {
    const content = document.getElementById('content');
    content.innerHTML = `
    <h2>🌿 Signature Dishes</h2>

  <div class="dish-card">
    <div class="dish-info">
      <h3>Truffle Mushroom Tagliatelle</h3>
      <p>Handmade pasta tossed in a rich truffle cream with wild mushrooms and Parmigiano Reggiano.</p>
    </div>
    <img  alt="Truffle Mushroom Tagliatelle">
  </div>

  <div class="dish-card">
    <div class="dish-info">
      <h3>Seared Sea Bass with Herb Butter</h3>
      <p>Fresh sea bass with crispy skin, served with roasted potatoes and a citrus herb butter sauce.</p>
    </div>
    <img  alt="Seared Sea Bass">
  </div>

  <div class="dish-card">
    <div class="dish-info">
      <h3>Molten Chocolate Lava Cake</h3>
      <p>Decadent chocolate cake with a gooey center, served warm with vanilla bean ice cream.</p>
    </div>
    <img  alt="Lava Cake">
  </div>
    `;
  const images = document.querySelectorAll('.dish-card img');
  images[0].src = pasta;
  images[1].src = seabass;
  images[2].src = lavacake;
}