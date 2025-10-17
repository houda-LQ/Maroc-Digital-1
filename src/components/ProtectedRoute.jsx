// src/components/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  // Si l'utilisateur n'est pas connecté → redirige vers /auth
  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  // Si des rôles spécifiques sont demandés et que le rôle de l'utilisateur ne correspond pas
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />; // redirige vers la home
  }

  // Sinon → affiche le composant enfant
  return children;
}

