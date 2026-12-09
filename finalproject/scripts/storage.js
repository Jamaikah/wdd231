const STORAGE_KEY = 'aniko-watchlist';

export function getWatchlist() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
        console.error('Could not read watchlist:', error);
        return [];
    }
}

function saveWatchlist(ids) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch (error) {
        console.error('Could not save watchlist:', error);
    }
}

export function isInWatchlist(id) {
    return getWatchlist().includes(id);
}

export function addToWatchlist(id) {
    const ids = getWatchlist();
    if (!ids.includes(id)) {
        ids.push(id);
        saveWatchlist(ids);
    }
}

export function removeFromWatchlist(id) {
    saveWatchlist(getWatchlist().filter(savedId => savedId !== id));
}