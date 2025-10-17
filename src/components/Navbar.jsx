import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
// import { logout } from "../slices/authSlice";

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  return (
    <nav className="bg-white shadow-lg fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[80%] rounded-[1000px]">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="Logo" className="h-10 w-10" />
        </div>

        {/* Liens dynamiques */}
        <div className="hidden lg:flex space-x-6">
          {/* Tout le monde peut voir Accueil */}
          <Link to="/" className="text-gray-700 hover:text-blue-600">Accueil</Link>

          {/* User, Startup, Investisseur, Admin → Events */}
          {/* {["user", "startup", "investisseur", "admin"].includes(user?.role) && ( */}
            <Link to="/events" className="text-gray-700 hover:text-blue-600">Événements</Link>
          {/* )} */}

          {/* Admin → Dashboard */}
          {user?.role === "admin" && (
            <Link to="/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</Link>
          )} 

          {/* User, Startup, Investisseur → Forum + Mes Événements */}
          {/* {["user", "startup", "investisseur"].includes(user?.role) && ( */}
            <>
              <Link to="/forum" className="text-gray-700 hover:text-blue-600">Discussions</Link>
              <Link to="/myevents" className="text-gray-700 hover:text-blue-600">Mes événements</Link>
            </>
          {/* )} */}
        </div>

        {/* Authentification */}
        <div>
          {!user ? (
            <Link
              to="/auth"
              className="px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 "
            >
              Se connecter
            </Link>
          ) : (
            <button
              onClick={() => dispatch(logout())}
              className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
            >
              Déconnexion
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
