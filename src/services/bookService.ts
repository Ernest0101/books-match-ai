export async function searchBooks(query: string) {
    const q = query.trim();
    const key = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY;

    const url =
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(q)}` +
        `&maxResults=12&printType=books` +
        (key ? `&key=${key}` : "");

    const res = await fetch(url);

    if (!res.ok) {
        const text = await res.text();
        console.error("Google Books error:", res.status, text);
        throw new Error(`Google Books failed: ${res.status}`);
    }



    const data = await res.json();
    return data.items || [];
}
