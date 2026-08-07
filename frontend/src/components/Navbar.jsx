import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Avatar from "./Avatar";
import NotificationBell from "./NotificationBell";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-display text-xl italic text-teal-700">
          <span>🚗</span> Kaay Dem !
        </Link>

        <nav className="flex items-center gap-4 text-sm font-medium text-slate-600">
          <Link to="/" className="hover:text-teal-700">Accueil</Link>

          {/* EF-02 : la recherche est une action Visiteur/Passager — masquée pour un conducteur connecté */}
          {(!user || user.driver_status !== "valide") && (
            <Link to="/recherche" className="hover:text-teal-700">Rechercher</Link>
          )}

          {user && user.driver_status === "valide" && (
            <Link to="/conducteur" className="hover:text-teal-700">Mon espace conducteur</Link>
          )}
          {user && !user.is_admin && user.driver_status !== "valide" && (
            <Link to="/devenir-conducteur" className="hover:text-teal-700">Devenir conducteur</Link>
          )}
          {user && (
            <Link to="/passager" className="hover:text-teal-700">Mes réservations</Link>
          )}
          {user?.is_admin && (
            <Link to="/admin" className="hover:text-teal-700">Administration</Link>
          )}

          {user ? (
            <div className="flex items-center gap-2">
              <NotificationBell />
              <Link to="/profil" className="flex items-center gap-2 rounded-full bg-teal-50 py-1 pl-1 pr-3 text-teal-700">
                <Avatar nom={user.nom} photoUrl={user.photo_url} size="sm" />
                {user.nom}
              </Link>
              <button onClick={handleLogout} className="text-slate-400 hover:text-rose-600">
                Déconnexion
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/connexion" className="hover:text-teal-700">Connexion</Link>
              <Link
                to="/inscription"
                className="rounded-lg bg-teal-600 px-3 py-1.5 text-white hover:bg-teal-700"
              >
                S'inscrire
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
