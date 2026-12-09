import { isInWatchlist, addToWatchlist, removeFromWatchlist } from './storage.js';

const modal = document.querySelector('#anime-modal');
const closeButton = document.querySelector('#modal-close');
const watchlistButton = document.querySelector('#modal-watchlist');

let currentAnime = null;
let onChange = () => { };

function updateButton() {
    const saved = isInWatchlist(currentAnime.id);
    watchlistButton.textContent = saved ? 'Remove from Watchlist' : 'Add to Watchlist';
}

export function openModal(anime, changeCallback = () => { }) {
    currentAnime = anime;
    onChange = changeCallback;

    document.querySelector('#modal-title').textContent = anime.title;
    document.querySelector('#modal-meta').textContent =
        `${anime.year} • ${anime.episodes} episodes • ★ ${anime.rating}`;
    document.querySelector('#modal-genres').textContent = anime.genres.join(', ');
    document.querySelector('#modal-description').textContent = anime.description;

    const image = document.querySelector('#modal-image');
    image.src = anime.image_url;
    image.alt = `${anime.title} poster`;

    updateButton();
    modal.showModal();
}

watchlistButton.addEventListener('click', () => {
    if (isInWatchlist(currentAnime.id)) {
        removeFromWatchlist(currentAnime.id);
    } else {
        addToWatchlist(currentAnime.id);
    }
    updateButton();
    onChange();
});

closeButton.addEventListener('click', () => modal.close());

modal.addEventListener('click', (event) => {
    if (event.target === modal) modal.close();
});