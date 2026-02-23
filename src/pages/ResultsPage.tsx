import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchBooks } from "../services/bookService.ts";

import { Heart } from "lucide-react";
import { toggleFavourite, isFavourite } from "../utils/favourites";



export default function ResultsPage(){

    const [searchParams] = useSearchParams();
    const query = searchParams.get("q") || "";

    const [books, setBooks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const [, setRefresh] = useState(false);

    useEffect(() => {
        async function fetchBooks() {
            setLoading(true);
            const results = await searchBooks(query);
            setBooks(results);
            setLoading(false);
        }

        if (query) fetchBooks();
    }, [query]);


    return(

        <div className="max-w-6xl mx-auto px-6 py-10">
            <h2 className="text-2xl font-semibold mb-6">
                Results for "{query}"
            </h2>

            {loading && <p>Loading...</p>}

            {!loading && books.length === 0 && <p>No results found.</p>}

            <div className="grid md:grid-cols-3 gap-6">
                {books.map((book) => {
                    const info = book.volumeInfo;
                    const fav = isFavourite(book.id)


                    return (

                        <div
                            key={book.id}
                            className="bg-white border rounded-xl p-4 shadow-sm relative"
                        >


                            <img
                                src={info.imageLinks?.thumbnail}
                                alt={info.title}
                                className="w-full h-48 object-cover rounded mb-3"
                            />

                            <h3 className="font-semibold text-sm">
                                {info.title}
                            </h3>

                            <p className="text-xs text-slate-500">
                                {info.authors?.join(", ")}
                            </p>

                            <button
                                onClick={() => {
                                    toggleFavourite(book);
                                    setRefresh((r) => !r);
                                }}
                                className="absolute bottom-2 right-2">
                                <Heart className={`w-5 h-5 ${fav ? "fill-red-500 text-red-500" : "text-slate-400"}`}/>
                            </button>


                        </div>
                    );
                })}
            </div>
        </div>

    )
}