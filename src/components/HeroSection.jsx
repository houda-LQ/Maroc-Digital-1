import { useState } from "react";
import axios from "axios";

export default function HeroSection() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return; // ignore recherche vide

    try {
      const res = await axios.get(`http://localhost:3000/startups?nom_like=${query}`);
      
      // Cherche une correspondance exacte (insensible à la casse)
      const exactMatch = res.data.find(
        (startup) => startup.nom.toLowerCase() === query.toLowerCase()
      );

      if (exactMatch) {
        setResult(exactMatch);
        setNotFound(false);
      } else {
        setResult(null);
        setNotFound(true);
      }
    } catch (error) {
      console.log(error);
      setResult(null);
      setNotFound(true);
    }
  };

  return (
    <section className="relative bg-gray-50 min-h-[80vh] flex flex-col items-center justify-center px-6 md:px-16 py-35">
      <div className="max-w-7xl w-full flex flex-col md:flex-row items-center gap-19">

        {/* Partie texte et recherche */}
        <div className="flex-1 text-left">
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
            L'écosystème digital Marocain <br />
            <span className="text-[#6FADD2]">à portée de main</span>
          </h1>

          <p className="text-sm sm:text-l text-gray-600 mb-5">
            Découvrez les startups les plus innovantes, connectez-vous avec des investisseurs 
            et participez à l’écosystème numérique marocain.
          </p>

          {/* Barre de recherche */}
          <div className="flex mt-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher une startup..."
              className="bg-[#D9D9D9] px-4 py-2 w-full max-w-sm rounded-l-lg border border-gray-300 focus:outline-none"
            />
            <button
              onClick={handleSearch}
              className="px-6 py-2 bg-[#6FADD2] text-white rounded-r-lg hover:bg-[#5C97B5] transition cursor-pointer"
            >
              Rechercher
            </button>
          </div>

          {/* Affichage du résultat */}
          <div className="mt-6">
            {result && (
              <div className="p-4 border rounded-lg shadow hover:shadow-lg transition max-w-sm">
                <img
                  src={result.image}
                  alt={result.nom}
                  className="w-full h-32 object-cover rounded-md mb-2"
                />
                <h3 className="font-bold text-lg">{result.nom}</h3>
                <p className="text-gray-600">{result.secteur}</p>
                <p className="text-gray-500 text-sm">{result.localisation}</p>
                <p className="text-gray-700 text-sm mt-1">{result.description}</p>
              </div>
            )}
            {notFound && <p className="text-gray-500">Aucune startup trouvée.</p>}
          </div>
        </div>

        {/* Partie image */}
        <div className="flex-1 relative">
          <img
            src="/Business.jpeg"
            alt="Startups Marocaines"
            className="w-138 h-auto rounded-lg shadow-lg"
          />
          <div className="absolute bottom-4 right-0 bg-[#6FADD2] text-white px-5 py-5 rounded-md shadow-lg text-sm md:text-base font-semibold">
            25+ years of experience
          </div>
        </div>

      </div>
    </section>
  );
}
