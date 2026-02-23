import { Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import NavBar from "./components/NavBar";
import MainBody from "./components/MainBody";
import ResultsPage from "./pages/ResultsPage.tsx";
import FavouritesPage from "./pages/FavouritesPage";

function App() {

  return (
      <div className="min-h-screen flex flex-col bg-slate-50">

          <NavBar />

          <main className="flex-1">
              <Routes>
                  <Route path="/" element={<MainBody />} />
                  <Route path="/results" element={<ResultsPage />} />
                  <Route path="/favourites" element={<FavouritesPage />} />
              </Routes>
          </main>

          <Footer />
      </div>

  )
}

export default App
