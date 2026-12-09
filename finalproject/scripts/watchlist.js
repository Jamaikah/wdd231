document.getElementById("currentyear").textContent = new Date().getFullYear();
document.getElementById("lastModified").textContent = document.lastModified;

const navbutton = document.querySelector('#ham-btn');
const navlinks = document.querySelector('#navigation');

navbutton.addEventListener('click', () => {
    navbutton.classList.toggle('show');
    navlinks.classList.toggle('show');
});

import { getAnime } from './data.js';
import { getWatchlist, removeFromWatchlist } from './storage.js';
import { openModal } from './modal.js';

const grid = document.querySelector('#watchlist-grid');
const emptyMessage = document.querySelector('#empty-message');
const countText = document.querySelector('#watchlist-count');

let animeList = [];

function renderWatchlist() {
    const savedIds = getWatchlist();
    const saved = animeList.filter(anime => savedIds.includes(anime.id));

    if (saved.length === 0) {
        grid.innerHTML = '';
        countText.textContent = '';
        emptyMessage.hidden = false;
        return;
    }

    emptyMessage.hidden = true;
    countText.textContent = `You have ${saved.length} saved anime`;

    grid.innerHTML = saved.map(anime => `
        <article class="card">
            <img src="${anime.image_url}" alt="${anime.title} poster" width="300" height="420" loading="lazy">
            <div class="card-body">
                <h3>${anime.title}</h3>
                <p>${anime.year} • ${anime.episodes} episodes</p>
                <p>★ ${anime.rating}</p>
                <p>${anime.genres.join(', ')}</p>
                <div class="card-actions">
                    <button type="button" data-action="details" data-id="${anime.id}" class="details">View Details</button>
                    <button type="button" data-action="remove" data-id="${anime.id}" class="remove-button">Remove</button>
                </div>
            </div>
        </article>
    `).join('');
}

grid.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-id]');
    if (!button) return;

    const id = Number(button.dataset.id);

    if (button.dataset.action === 'remove') {
        removeFromWatchlist(id);
        renderWatchlist();
    } else {
        const anime = animeList.find(item => item.id === id);
        openModal(anime, renderWatchlist);
    }
});

async function loadWatchlist() {
    animeList = await getAnime();

    if (animeList.length === 0) {
        emptyMessage.hidden = false;
        emptyMessage.textContent = 'Sorry, we could not load your watchlist. Please try again later.';
        return;
    }

    renderWatchlist();
}

loadWatchlist();