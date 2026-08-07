import { useEffect, useState } from "react";
import { format } from "date-fns";
import client, { extractErrorMessage } from "../api/client";
import StatusBadge from "../components/StatusBadge";
import Avatar from "../components/Avatar";
import ReportButton from "../components/ReportButton";

export default function PassengerDashboard() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reviewFor, setReviewFor] = useState(null);
  const [note, setNote] = useState(5);
  const [commentaire, setCommentaire] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await client.get("/reservations", { params: { mine: 1, per_page: 50 } });
      setReservations(data.data);
    } catch (e) {
      setError(extractErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const cancel = async (id) => {
    try {
      await client.patch(`/reservations/${id}/cancel`);
      load();
    } catch (e) {
      setError(extractErrorMessage(e));
    }
  };

  const submitReview = async (reservationId) => {
    try {
      await client.post(`/trips/${reviewFor}/review`, { reservation_id: reservationId, note, commentaire });
      setReviewFor(null);
      setCommentaire("");
      setNote(5);
      load();
    } catch (e) {
      setError(extractErrorMessage(e));
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="font-display text-2xl italic text-slate-800">Mes réservations</h1>

      {error && <div className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</div>}
      {loading && <p className="mt-6 text-slate-500">Chargement…</p>}

      <div className="mt-6 space-y-4">
        {reservations.map((r) => (
          <div key={r.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar nom={r.trip?.conducteur?.nom} photoUrl={r.trip?.conducteur?.photo_url} />
                <div>
                  <p className="font-semibold text-slate-800">
                    {r.trip?.ville_depart} → {r.trip?.ville_arrivee}
                  </p>
                  <p className="text-sm text-slate-400">
                    {r.trip?.date_heure_depart && format(new Date(r.trip.date_heure_depart), "dd/MM/yyyy HH:mm")}
                    {" · "}
                    {r.places} place(s) · conducteur {r.trip?.conducteur?.nom}
                  </p>
                </div>
              </div>
              <StatusBadge status={r.statut} />
            </div>

            <div className="mt-2 flex gap-3">
              {r.statut === "en_attente" && (
                <button onClick={() => cancel(r.id)} className="text-sm font-medium text-rose-600 underline">
                  Annuler la demande
                </button>
              )}
              {r.statut === "confirmee" && (
                <button onClick={() => cancel(r.id)} className="text-sm font-medium text-rose-600 underline">
                  Annuler la réservation
                </button>
              )}
              {r.statut === "terminee" && !r.review && (
                <button
                  onClick={() => setReviewFor(r.trip?.id)}
                  className="text-sm font-medium text-teal-700 underline"
                >
                  Évaluer le conducteur
                </button>
              )}
              {r.review && <p className="text-sm text-amber-600">★ {r.review.note}/5 déjà envoyé</p>}
              <ReportButton utilisateurId={r.trip?.conducteur?.id} tripId={r.trip?.id} label="Signaler le conducteur" />
            </div>

            {reviewFor === r.trip?.id && (
              <div className="mt-3 rounded-lg bg-slate-50 p-3">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} onClick={() => setNote(n)} className={n <= note ? "text-amber-500" : "text-slate-300"}>
                      ★
                    </button>
                  ))}
                </div>
                <textarea
                  value={commentaire}
                  onChange={(e) => setCommentaire(e.target.value)}
                  placeholder="Ton commentaire (optionnel)"
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  rows={2}
                />
                <div className="mt-2 flex gap-2">
                  <button onClick={() => submitReview(r.id)} className="rounded-lg bg-teal-600 px-3 py-1.5 text-sm text-white hover:bg-teal-700">
                    Envoyer
                  </button>
                  <button onClick={() => setReviewFor(null)} className="rounded-lg px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-100">
                    Annuler
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {!loading && reservations.length === 0 && (
          <p className="text-slate-500">Tu n'as pas encore réservé de trajet.</p>
        )}
      </div>
    </div>
  );
}
