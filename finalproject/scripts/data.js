const data_url = 'data/data.json';

export async function getAnime() {
    try {
        const response = await fetch(data_url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        return data.anime;
    } catch (error) {
        console.error('Could not load anime data:', error);
        return [];
    }
}

export function getGenres(animeList) {
    const allGenres = animeList.flatMap(item => item.genres);
    return [...new Set(allGenres)].sort();
}