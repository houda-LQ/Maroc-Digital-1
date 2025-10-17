export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 mt-10">
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        
        <div>
          <img src="/logo.png" alt="Logo" className="h-10 mb-4" />
          <p className="text-sm">
            Accélérons l’innovation du Maroc, connectez-vous aux startups, investisseurs et opportunités.
          </p>
          <form className="mt-4 flex">
            
          </form>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4">Resources</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-white">Accueil</a></li>
            <li><a href="/dashboard" className="hover:text-white">Dashboard</a></li>
            <li><a href="/discussions" className="hover:text-white">Discussions</a></li>
            <li><a href="/événements" className="hover:text-white">Mes événements</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4">Contact & Support</h3>
          <p>+212 83 933 85 03</p>
          <p>contact@marocdigitalhub.ma</p>
          <p>lessin@marocdigitalhub.ma</p>

        </div>
      </div>

      <div className="bg-gray-800 text-center py-4 text-sm">
        © 2024 MarocDigitalHub. Tous droits réservés | 
        <a href="/privacy" className="ml-2 hover:text-white">Politiques Légales</a> | 
        <a href="/conditions" className="ml-2 hover:text-white">Conditions d’Utilisation</a>
      </div>
    </footer>
  );
}
