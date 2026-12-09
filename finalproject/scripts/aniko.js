
document.getElementById("currentyear").textContent = new Date().getFullYear();
document.getElementById("lastModified").textContent = document.lastModified;

const navbutton = document.querySelector('#ham-btn');
const navlinks = document.querySelector('#navigation');

navbutton.addEventListener('click', () => {
    navbutton.classList.toggle('show');
    navlinks.classList.toggle('show');
});

import { getAnime } from './data.js';

const recommendedGrid = document.querySelector('#recommended-grid');

const POOL_SIZE = 8;
const SHOW_COUNT = 4;

function randoms(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}


function displayRecommended(list) {
    recommendedGrid.innerHTML = '';

    list.forEach(anime => {
        const card = document.createElement('article');
        card.className = 'card';

        card.innerHTML = `
      <img src="${anime.image_url}" alt="${anime.title} poster" width="300" height="420" loading="lazy">
      <div class="card-body">
        <h3>${anime.title}</h3>
        <p>${anime.year} • ★ ${anime.rating}</p>
        <p>${anime.genres.join(', ')}</p>
      </div>
    `;

        recommendedGrid.appendChild(card);
    });
}

async function loadHome() {
    const animeList = await getAnime();

    if (animeList.length === 0) {
        recommendedGrid.textContent = 'Recommendations are unavailable right now.';
        return;
    }

    const topRated = [...animeList].sort((a, b) => b.rating - a.rating);

    const pool = topRated.slice(1, 1 + POOL_SIZE);
    const recommended = randoms(pool).slice(0, SHOW_COUNT);

    displayRecommended(recommended);
}

loadHome();