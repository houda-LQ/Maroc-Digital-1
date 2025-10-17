import { useSelector } from "react-redux";
import { FaRobot, FaMoneyCheckAlt, FaShoppingCart, FaPlane } from "react-icons/fa";

export default function TrendingSectorsSection() {
  const startups = useSelector((state) => state.startups.list);

  const sectorsList = [
    { name: "IA", icon: <FaRobot size={24} className="text-white" /> },
    { name: "Fintech", icon: <FaMoneyCheckAlt size={24} className="text-white" /> },
    { name: "E-commerce", icon: <FaShoppingCart size={24} className="text-white" /> },
    { name: "Paiement", icon: <FaMoneyCheckAlt size={24} className="text-white" /> }, 
  ];

  const gradients = [
    "from-[#9AB7D9] via-[#6FADD2] to-[#4C84B7]",
    "from-[#FBC2EB] via-[#A18CD1] to-[#8E54E9]",
    "from-[#FDE68A] via-[#FCA311] to-[#FF5733]",
    "from-[#A1C181] via-[#6BA292] to-[#3A8E7C]"
  ];

  // Calculer le nombre de startups par secteur
  const sectorsCount = sectorsList.reduce((acc, sector) => {
    acc[sector.name] = startups.filter((s) => s.secteur === sector.name).length;
    return acc;
  }, {});

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          <span className="text-[#6FADD2]">____</span> Secteurs en tendance
          <span className="text-[#6FADD2]">____</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {sectorsList.map((sector, index) => (
            <div
              key={sector.name}
              className={`p-6 rounded-2xl shadow hover:shadow-lg flex flex-col items-center transition-all duration-300 
                         bg-gradient-to-br ${gradients[index % gradients.length]}`}
            >
              <div className="mb-3">{sector.icon}</div>
              <h3 className="font-semibold text-lg text-white">{sector.name}</h3>
              <p className="text-sm text-white/90">
                {sectorsCount[sector.name] || 0} startups
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

