const KEY = "favouriteBooks";

export function getFavourites() {
    const data = localStorage.getItem(KEY);
    return data ? JSON.parse(data) : [];
}

export function saveFavourites(favs: any[]) {
    localStorage.setItem(KEY, JSON.stringify(favs));
}

export function toggleFavourite(book: any) {
    const favs = getFavourites();

    const exists = favs.find((b: any) => b.id === book.id);

    let updated;

    if (exists) {
        updated = favs.filter((b: any) => b.id !== book.id);
    } else {
        updated = [...favs, book];
    }

    saveFavourites(updated);
    return updated;
}

export function isFavourite(id: string) {
    const favs = getFavourites();
    return favs.some((b: any) => b.id === id);
}

export function removeFavourite(id: string) {
    const favs = getFavourites();
    const updated = favs.filter((b: any) => b.id !== id);
    saveFavourites(updated);
    return updated;
}

export function clearFavourites() {
    localStorage.removeItem(KEY);
    return [];
}