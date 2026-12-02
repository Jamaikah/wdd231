document.getElementById("currentyear").textContent = new Date().getFullYear();
document.getElementById("lastModified").textContent = document.lastModified;

const navbutton = document.querySelector('#ham-btn');
const navlinks = document.querySelector('#navigation');

navbutton.addEventListener('click', () => {
    navbutton.classList.toggle('show');
    navlinks.classList.toggle('show');
});

import { places } from '../data/places.mjs'
console.log(places)

const container = document.querySelector('#discover-cards');

places.forEach(place => {
    const card = document.createElement('section');
    card.classList.add('card-disc');
    card.innerHTML = `
    <h2>${place.name}</h2>
    <figure>
      <img src="images/${place.photo_link}" alt="${place.name}" width="300" height="200" loading="lazy">
    </figure>
    <p>${place.description}</p>
    <address>${place.address}<br>Cost: ${place.cost}</address>
    <button type="button">Learn More</button>
  `;
    container.appendChild(card);
});


const visitMessage = document.querySelector('#visit-message');
const visitText = document.querySelector('#visit-text');
const closeMessage = document.querySelector('#close-button')

closeMessage.addEventListener('click', () => {
  visitMessage.classList.add('hidden')
});

const lastVisit = Number(localStorage.getItem('lastVisit'));
const now = Date.now();

if (!lastVisit) {
  visitMessage.textContent = "Welcome! Let us know if you have any questions.";
} else {
  const days = Math.floor((now - lastVisit) / 86400000);

  if (days < 1) {
    visitText.textContent = "Back so soon! Awesome!";
  } else if (days === 1) {
  visitText.textContent = "You last visited a day ago.";
  } else {
  visitText.textContent = `You last visited ${days} days ago.`
  } 
}

localStorage.setItem('lastVisit', now);