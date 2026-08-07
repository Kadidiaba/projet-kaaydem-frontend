import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import client, { extractErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";
import StatusBadge from "../components/StatusBadge";
import Avatar from "../components/Avatar";
import ReportButton from "../components/ReportButton";

export default function TripDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [places, setPlaces] = useState(1);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await client.get(`/trips/${id}`);
      setTrip(data.data);
    } catch (e) {
      setError(extractErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const reserve = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate("/connexion", { state: { from: { pathname: `/trajets/${id}` } } });
      return;
    }
    setBooking(true);
    setError("");
    setSuccess("");
    try {
      await client.post(`/trips/${id}/reservations`, { places });
      setSuccess("Demande de réservation envoyée ! Le conducteur doit la confirmer.");
      load();
    } catch (e) {
      setError(extractErrorMessage(e));
    } finally {
      setBooking(false);
    }
  };

  if (loading) return <p className="mx-auto max-w-3xl px-4 py-10 text-slate-500">Chargement…</p>;
  if (!trip) return <p className="mx-auto max-w-3xl px-4 py-10 text-rose-600">{error}</p>;

  const isOwnTrip = user && trip.conducteur?.id === user.id;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-800">
            {trip.ville_depart} → {trip.ville_arrivee}
          </h1>
          <StatusBadge status={trip.statut} />
        </div>

        <p className="mt-1 text-slate-500">
          {format(new Date(trip.date_heure_depart), "EEEE d MMMM yyyy à HH:mm", { locale: fr })}
        </p>

        {trip.points_arret?.length > 0 && (
          <p className="mt-2 text-sm text-slate-500">
            Arrêts : {trip.points_arret.join(", ")}
          </p>
        )}

        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3">
          <div className="flex items-center gap-3">
            <Avatar nom={trip.conducteur?.nom} photoUrl={trip.conducteur?.photo_url} size="lg" />
            <div>
              <p className="font-medium text-slate-800">{trip.conducteur?.nom}</p>
              <p className="text-sm text-slate-500">
                {trip.conducteur?.note_moyenne != null
                  ? `★ ${Number(trip.conducteur.note_moyenne).toFixed(1)} / 5`
                  : "Pas encore d'évaluation"}
              </p>
            </div>
          </div>
          {user && !isOwnTrip && (
            <ReportButton utilisateurId={trip.conducteur?.id} tripId={trip.id} label="Signaler le conducteur" />
          )}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-slate-400">Prix par place</p>
            <p className="text-lg font-semibold text-teal-700">{trip.prix_par_place} FCFA</p>
          </div>
          <div>
            <p className="text-slate-400">Places disponibles</p>
            <p className="text-lg font-semibold text-slate-800">{trip.places_disponibles}</p>
          </div>
        </div>

        {error && <div className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</div>}
        {success && <div className="mt-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{success}</div>}

        {!isOwnTrip && trip.statut === "ouvert" && trip.places_disponibles > 0 && (
          <form onSubmit={reserve} className="mt-6 flex items-end gap-3">
            <div>
              <label className="text-sm font-medium text-slate-700">Nombre de places</label>
              <input
                type="number"
                min="1"
                max={trip.places_disponibles}
                value={places}
                onChange={(e) => setPlaces(Number(e.target.value))}
                className="mt-1 w-24 rounded-lg border border-slate-200 px-3 py-2"
              />
            </div>
            <button
              disabled={booking}
              className="rounded-lg bg-teal-600 px-5 py-2 font-medium text-white hover:bg-teal-700 disabled:opacity-60"
            >
              {booking ? "Envoi…" : "Réserver"}
            </button>
          </form>
        )}

        {isOwnTrip && (
          <p className="mt-6 text-sm text-slate-500">
            C'est ton trajet — gère les réservations depuis ton{" "}
            <a href="/conducteur" className="text-teal-700 font-medium">espace conducteur</a>.
          </p>
        )}
      </div>
    </div>
  );
}
