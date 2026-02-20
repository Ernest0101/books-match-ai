
export default function Footer(){
    return(
    <footer className="mt-24 border-t border-slate-200">
    <div className = "max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between text-sm text-slate-500">
        <p> &copy; {new Date().getFullYear()} BooksMatch</p>
        <p className="mt-2 sm:mt-0" >Built by Ernest Amponsah</p>
    </div>
    </footer>)
}