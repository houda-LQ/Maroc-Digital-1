// src/components/EventsAndStartupSection.jsx
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchEvents } from "../slices/eventsSlice";
import { selectStartupOfMonth, setStartupOfMonth } from "../slices/startupOfMonthSlice";

export default function EventsAndStartupSection() {
  const dispatch = useDispatch();
  const { list: events, status } = useSelector((state) => state.events);
  const startupOfMonth = useSelector(selectStartupOfMonth);

  const [showForm, setShowForm] = useState(false);
  const [newStartup, setNewStartup] = useState({
    nom: "",
    description: "",
    secteur: "",
    localisation: "",
  });

  // Charger les événements
  useEffect(() => {
    dispatch(fetchEvents());
  }, [dispatch]);

  const handleInputChange = (e) => {
    setNewStartup({ ...newStartup, [e.target.name]: e.target.value });
  };

  const handleAddStartup = (e) => {
    e.preventDefault();
    dispatch(setStartupOfMonth(newStartup));
    setShowForm(false);
    setNewStartup({ nom: "", description: "", secteur: "", localisation: "" });
  };

  return (
    <section className="mt-16 max-w-7xl mx-auto px-6 md:px-16 flex flex-col md:flex-row gap-8">
      {/* 🎉 Événements à venir */}
      <div className="flex-1">
        <h2 className="text-2xl font-bold mb-4">Événements à venir</h2>

        {status === "loading" && <p>Chargement...</p>}
        {status === "failed" && <p>Erreur de chargement.</p>}
        {status === "succeeded" && (
          <div className="overflow-x-auto flex gap-4 pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">
            {events.slice(0, 3).map((event) => (  // Affiche juste 3 cartes
              <div
                key={event.id}
                className="min-w-[250px] bg-white p-5 rounded-lg shadow hover:shadow-lg transition flex flex-col"
              >
                <h3 className="font-bold text-lg mb-2">{event.title}</h3>
                <p className="text-gray-500 text-sm mb-2">📅 {event.date} — 📍{event.location}</p>
                <p className="text-gray-700 text-sm mb-4">{event.description}</p>
                <button className="mt-auto px-4 py-2 bg-[#6FADD2] text-white rounded hover:bg-[#5C97B5] transition">
                  S’inscrire
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 🚀 Start-up du mois */}
      <div className="flex-1">
        <h2 className="text-2xl font-bold mb-4">Start-up du mois</h2>
        <div className="p-6 bg-white rounded-lg shadow flex flex-col items-center gap-4">
          {startupOfMonth.nom ? (
            <>
              <h3 className="font-bold text-lg">{startupOfMonth.nom}</h3>
              <p className="text-gray-500 text-sm">{startupOfMonth.secteur}</p>
              <p className="text-gray-500 text-sm">{startupOfMonth.localisation}</p>
              <p className="text-gray-700 text-sm text-center">{startupOfMonth.description}</p>
            </>
          ) : (
            <p className="text-gray-400 italic">Aucune startup sélectionnée pour le moment.</p>
          )}

          <button
            onClick={() => setShowForm(!showForm)}
            className="mt-4 px-4 py-2 bg-[#6FADD2] text-white rounded hover:bg-[#5C97B5] transition"
          >
            {showForm ? "Fermer" : "Ajouter une Startup"}
          </button>

          {showForm && (
            <form onSubmit={handleAddStartup} className="mt-4 w-full flex flex-col gap-3">
              <input
                type="text"
                name="nom"
                placeholder="Nom"
                value={newStartup.nom}
                onChange={handleInputChange}
                className="border rounded px-3 py-2 focus:outline-none"
                required
              />
              <input
                type="text"
                name="description"
                placeholder="Description"
                value={newStartup.description}
                onChange={handleInputChange}
                className="border rounded px-3 py-2 focus:outline-none"
                required
              />
              <input
                type="text"
                name="secteur"
                placeholder="Secteur"
                value={newStartup.secteur}
                onChange={handleInputChange}
                className="border rounded px-3 py-2 focus:outline-none"
                required
              />
              <input
                type="text"
                name="localisation"
                placeholder="Localisation"
                value={newStartup.localisation}
                onChange={handleInputChange}
                className="border rounded px-3 py-2 focus:outline-none"
                required
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#6FADD2] text-white rounded hover:bg-[#5C97B5] transition"
              >
                Enregistrer
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

