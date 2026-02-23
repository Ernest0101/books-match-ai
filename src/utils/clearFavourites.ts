function handleClearAll() {
    const ok = window.confirm("Clear all favourites?");
    if (!ok) return;
    clearFavourites();
    setBooks([]);
}