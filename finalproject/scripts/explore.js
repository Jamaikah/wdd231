document.getElementById("currentyear").textContent = new Date().getFullYear();
document.getElementById("lastModified").textContent = document.lastModified;

const navbutton = document.querySelector('#ham-btn');
const navlinks = document.querySelector('#navigation');

navbutton.addEventListener('click', () => {
    navbutton.classList.toggle('show');
    navlinks.classList.toggle('show');
});

import { getAnime, getGenres } from './data.js';
import { openModal } from './modal.js';
import { isInWatchlist } from './storage.js';

const grid = document.querySelector('#anime-grid');
const genreSelect = document.querySelector('#genre-filter');
const sortSelect = document.querySelector('#sort-select');
const resultCount = document.querySelector('#result-count');

let animeList = [];

function renderCards(list) {
    grid.innerHTML = list.map(anime => `
        <article class="card">
            <img src="${anime.image_url}" alt="${anime.title} poster" width="300" height="420" loading="lazy">
            <div class="card-body">
                <h3>${anime.title}</h3>
                <p>${anime.year} • ${anime.episodes} episodes</p>
                <p>★ ${anime.rating}</p>
                <p>${anime.genres.join(', ')}</p>
                ${isInWatchlist(anime.id) ? '<p class="saved">✓ In your watchlist</p>' : ''}
                <button type="button" data-id="${anime.id}" class="details">View Details</button>
            </div>
        </article>
    `).join('');

    resultCount.textContent = `Showing ${list.length} of ${animeList.length} anime`;
}

function applyFilters() {
    const genre = genreSelect.value;

    const filtered = genre === 'all'
        ? [...animeList]
        : animeList.filter(anime => anime.genres.includes(genre));

    const sorters = {
        'rating-desc': (a, b) => b.rating - a.rating,
        'year-desc': (a, b) => b.year - a.year,
        'year-asc': (a, b) => a.year - b.year,
        'title-asc': (a, b) => a.title.localeCompare(b.title),
        'episodes-asc': (a, b) => a.episodes - b.episodes
    };

    filtered.sort(sorters[sortSelect.value]);
    renderCards(filtered);
}

function fillGenreOptions() {
    getGenres(animeList).forEach(genre => {
        const option = document.createElement('option');
        option.value = genre;
        option.textContent = genre;
        genreSelect.appendChild(option);
    });
}

grid.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-id]');
    if (!button) return;

    const anime = animeList.find(item => item.id === Number(button.dataset.id));
    openModal(anime, applyFilters);
});

genreSelect.addEventListener('change', applyFilters);
sortSelect.addEventListener('change', applyFilters);

async function initialize() {
    animeList = await getAnime();
    if (animeList.length === 0) {
        grid.innerHTML = '<p>Sorry, we could not load the anime list. Please try again later.</p>';
        return;
    }
    fillGenreOptions();
    applyFilters();
}

initialize();