import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Garde de route : redirige vers /connexion si non authentifié,
 * ou restreint l'accès selon un rôle requis ("conducteur" | "admin").
 */
export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="p-10 text-center text-slate-500">Chargement…</div>;
  }

  if (!user) {
    return <Navigate to="/connexion" state={{ from: location }} replace />;
  }

  if (role === "admin" && !user.is_admin) {
    return <Navigate to="/" replace />;
  }

  if (role === "conducteur" && !user.is_admin && user.driver_status !== "valide") {
    return <Navigate to="/devenir-conducteur" replace />;
  }

  return children;
}
