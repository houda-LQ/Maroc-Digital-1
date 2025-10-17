import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStartups } from "../slices/startupsSlice";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function StartupsSection() {
  const dispatch = useDispatch();
  const startups = useSelector((state) => state.startups.list);
  const status = useSelector((state) => state.startups.status);

  const [filteredStartups, setFilteredStartups] = useState([]);
  const [selectedSector, setSelectedSector] = useState("Tous");

  const sectors = ["Tous", "Paiement", "Énergie", "E-commerce", "IA", "Tourisme"];

  // 🔹 Fetch startups via Redux
  useEffect(() => {
    if (status === "idle") dispatch(fetchStartups());
  }, [status, dispatch]);

  // 🔹 Filtrer selon le secteur
  useEffect(() => {
    if (selectedSector === "Tous") setFilteredStartups(startups);
    else setFilteredStartups(startups.filter((s) => s.secteur === selectedSector));
  }, [startups, selectedSector]);

  const handleFilter = (sector) => setSelectedSector(sector);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          <span className="text-[#6FADD2]">____</span> Derniers ajouts
          <span className="text-[#6FADD2]">____</span>
        </h2>

        {/* 🔹 Filtres */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {sectors.map((sector) => (
            <button
              key={sector}
              onClick={() => handleFilter(sector)}
              className={`px-5 py-2 rounded-full text-sm font-medium border transition-all duration-300 ${
                selectedSector === sector
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-gray-700 hover:bg-indigo-100 border-gray-300"
              }`}
            >
              {sector}
            </button>
          ))}
        </div>

        {/* 🔹 Swiper Carousel */}
        {status === "loading" && <p className="text-center">Chargement...</p>}
        {status === "succeeded" && (
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-10"
          >
            {filteredStartups.slice(0, 8).map((startup) => (
              <SwiperSlide key={startup.id}>
                <div className="bg-[#a0cce5] rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
                  <img
                    src={startup.image}
                    alt={startup.nom}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-5">
                    <h3 className="font-semibold text-lg mb-1">{startup.nom}</h3>
                    <p className="text-gray-500 text-sm mb-2">📍 {startup.localisation}</p>
                    <p className="text-gray-700 text-sm mb-3 line-clamp-2">
                      {startup.description}
                    </p>
                    <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs">
                      {startup.secteur}
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
        {status === "failed" && (
          <p className="text-center text-red-500">
            Erreur lors du chargement des startups
          </p>
        )}
      </div>
    </section>
  );
}
