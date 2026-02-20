import {Search, Heart, BookOpen} from "lucide-react";
import {Link} from "react-router-dom";

export default function NavBar(){
    return(

        <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
            <div className=" max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo + Title */}
                <Link to ="/" className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-indigo-600">
                        <span className="font-semibold text-slate-900 text-lg">
                            BooksMatch
                        </span>
                    </BookOpen>
                </Link>

                {/* Right Side Icons */}
                <div className="flex items-center gap-6">
                    <Link to="/" className="text-slate-600 hover:text-indigo-600 transition">
                        <Search className="w-5 h-5" />
                    </Link>

                    <Link to="/favourites" className="text-slate-600 hover:text-red-500 transition">
                        <Heart className="w-5 h-5" />
                    </Link>
                </div>
            </div>

        </header>

    )
}