import {Search} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MainBody(){

    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    function handleSearch(e?:React.FormEvent){
        if (e) e.preventDefault();

        if (!query.trim()) return;

        navigate(`/results?q=${encodeURIComponent(query)}`)
    }

    return(

    <div className="max-w-6xl mx-auto px-6 text-center">

        {/*Hero Section*/}
        <header className=" flex flex-col max-w items-center py-20">
        <h1 className="font-bold text-4xl py-10 md:text-5xl tracking-tight text-slate-900">
            Find your next favourite {" "}
            <span className="text-indigo-600"> Book through the power of AI </span>
        </h1>
        <p className="mt-6 text-slate-600 max-w-xl">
            Describe your mood, topic, or genre and let our neural engine curate
            the perfect reading list for you.
        </p>
        </header>

        {/*Search Bar*/}

        <form className="flex items-center gap-2  border rounded-xl px-4 py-3 shadow-sm max-w-xl mx-auto
        bg-white-300/20 back-drop-blur-[1px] border-neutral-300/20 hover:bg-neutral-400/30"
             onSubmit={handleSearch}>

            <Search className="w-5 h-5 text-slate-400" />

            <input
                type="text"
                placeholder="e.g. A suspenseful horror novel"
                className="w-full outline-none text-sm "
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
                Search
            </button>

        </form>

        {/* Trending and Previous search Sections */}

        <section className="flex flex-col md:flex-row justify-center gap-6 py-20" >

            {/* Trending */}
            <div className = " bg-purple-500/20 back-drop-blur-[1px] border-purple-500/20 hover:bg-purple-600/30 rounded-xl shadow-sm p-6 w-full max-w-sm" >
            <h2 className="font-semibold mb-4"> Trending </h2>
            <ul className="text-slate-600 space-y-2">
                <li>
                    Harry Potter
                </li>
                <li>
                    Sci-Fi
                </li>
            </ul>
            </div>
            {/* Previous Searches */}

            <div className="bg-neutral-300/20 back-drop-blur-[1px] border-neutral-300/20 hover:bg-neutral-400/30  rounded-xl  shadow-sm p-6 w-full max-w-sm ">

            <h2 className="py-2 font-bold"> Previous Searches</h2>
            <ul>
                <li> ...</li>
            </ul>

            </div>

        </section>

    </div>
        
    );
}