import { useEffect, useState } from "react";
import {getFavourites, removeFavourite} from "../utils/favourites";
import { HeartOff } from "lucide-react";


export default function FavouritesPage() {
    const [books, setBooks] = useState<any[]>([]);

    useEffect(() => {
        setBooks(getFavourites());
    }, []);

    function handleRemove(id: string) {
        const updated = removeFavourite(id); // updates localStorage
        setBooks(updated); // updates UI instantly
    }

    return (
        <div className="max-w-6xl mx-auto px-6 py-10">
            <h2 className="text-2xl font-semibold mb-6">Your Favourites ❤️</h2>

            {books.length === 0 && <p className="text-slate-600">No favourites yet.</p>}

            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                {books.map((book) => {
                    const info = book.volumeInfo;

                    return (
                        <div key={book.id} className="bg-white border rounded-xl p-4 shadow-sm relative">
                            <button
                                onClick={() => handleRemove(book.id)}
                                className="absolute top-2 right-2 p-2 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition"
                                aria-label="Remove from favourites"
                                title="Remove from favourites"
                            >
                                <HeartOff className="w-5 h-5" />
                            </button>

                            {info?.imageLinks?.thumbnail ? (
                                <img
                                    src={info.imageLinks.thumbnail}
                                    alt={info.title}
                                    className="w-full h-48 object-cover rounded mb-3"
                                />
                            ) : (
                                <div className="w-full h-48 rounded mb-3 bg-slate-100 flex items-center justify-center text-slate-400 text-sm">
                                    No cover
                                </div>
                            )}

                            <h3 className="font-semibold text-sm">{info?.title ?? "Untitled"}</h3>

                            <p className="text-xs text-slate-500">
                                {info?.authors?.join(", ") ?? "Unknown author"}
                            </p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}