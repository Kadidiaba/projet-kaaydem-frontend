import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import client, { extractErrorMessage } from "../api/client";
import StatusBadge from "../components/StatusBadge";
import Avatar from "../components/Avatar";
import ReportButton from "../components/ReportButton";

export default function DriverDashboard() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await client.get("/trips", { params: { mine: 1, per_page: 50 } });
      setTrips(data.data);
    } catch (e) {
      setError(extractErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const act = async (reservationId, action) => {
    setActionError("");
    try {
      await client.patch(`/reservations/${reservationId}/${action}`);
      load();
    } catch (e) {
      setActionError(extractErrorMessage(e));
    }
  };

  const closeTrip = async (tripId) => {
    setActionError("");
    try {
      await client.patch(`/trips/${tripId}/close`);
      load();
    } catch (e) {
      setActionError(extractErrorMessage(e));
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl italic text-slate-800">Mon espace conducteur</h1>
        <Link to="/conducteur/publier" className="rounded-lg bg-teal-600 px-4 py-2 text-white hover:bg-teal-700">
          + Publier un trajet
        </Link>
      </div>

      {actionError && <div className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{actionError}</div>}
      {loading && <p className="mt-6 text-slate-500">Chargement…</p>}
      {error && <p className="mt-6 text-rose-600">{error}</p>}

      <div className="mt-6 space-y-4">
        {trips.map((trip) => (
          <div key={trip.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="font-semibold text-slate-800">
                {trip.ville_depart} → {trip.ville_arrivee}
                <span className="ml-2 text-sm font-normal text-slate-400">
                  {format(new Date(trip.date_heure_depart), "dd/MM/yyyy HH:mm")}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={trip.statut} />
                {trip.statut === "ouvert" && trip.reservations?.some((r) => r.statut === "confirmee") && (
                  <button onClick={() => closeTrip(trip.id)} className="text-xs font-medium text-teal-700 underline">
                    Clôturer le trajet
                  </button>
                )}
              </div>
            </div>

            <div className="mt-3 divide-y divide-slate-100">
              {trip.reservations?.length ? (
                trip.reservations.map((r) => (
                  <div key={r.id} className="flex items-center justify-between py-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Avatar nom={r.passager?.nom} photoUrl={r.passager?.photo_url} size="sm" />
                      <span className="font-medium text-slate-700">{r.passager?.nom}</span>
                      <span className="text-slate-400">{r.places} place(s)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={r.statut} />
                      {r.statut === "en_attente" && (
                        <>
                          <button onClick={() => act(r.id, "accept")} className="rounded-md bg-emerald-50 px-2 py-1 text-emerald-700 hover:bg-emerald-100">
                            Accepter
                          </button>
                          <button onClick={() => act(r.id, "refuse")} className="rounded-md bg-rose-50 px-2 py-1 text-rose-700 hover:bg-rose-100">
                            Refuser
                          </button>
                        </>
                      )}
                      <ReportButton utilisateurId={r.passager?.id} tripId={trip.id} label="Signaler" />
                    </div>
                  </div>
                ))
              ) : (
                <p className="py-2 text-sm text-slate-400">Aucune réservation pour l'instant.</p>
              )}
            </div>
          </div>
        ))}

        {!loading && trips.length === 0 && (
          <p className="text-slate-500">Tu n'as encore publié aucun trajet.</p>
        )}
      </div>
    </div>
  );
}
