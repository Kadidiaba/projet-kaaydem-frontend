import { useState } from "react";
import client, { extractErrorMessage } from "../api/client";

/**
 * Bouton + petite fenêtre de signalement d'un utilisateur (EF-09).
 * Usage : <ReportButton utilisateurId={trip.conducteur.id} tripId={trip.id} />
 */
export default function ReportButton({ utilisateurId, tripId, label = "Signaler" }) {
  const [open, setOpen] = useState(false);
  const [motif, setMotif] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await client.post("/reports", {
        utilisateur_signale_id: utilisateurId,
        trip_id: tripId,
        motif,
      });
      setSent(true);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  if (!utilisateurId) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-xs font-medium text-rose-500 underline hover:text-rose-700"
      >
        ⚑ {label}
      </button>

      {open && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl">
            {sent ? (
              <>
                <p className="text-sm text-emerald-700">
                  ✅ Ton signalement a bien été envoyé à l'administration.
                </p>
                <button
                  onClick={() => { setOpen(false); setSent(false); setMotif(""); }}
                  className="mt-4 w-full rounded-lg bg-slate-100 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
                >
                  Fermer
                </button>
              </>
            ) : (
              <form onSubmit={submit}>
                <h3 className="font-semibold text-slate-800">Signaler un abus</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Décris le problème rencontré. Un administrateur va l'examiner.
                </p>
                {error && (
                  <div className="mt-2 rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">{error}</div>
                )}
                <textarea
                  required
                  minLength={5}
                  value={motif}
                  onChange={(e) => setMotif(e.target.value)}
                  rows={4}
                  placeholder="Motif du signalement…"
                  className="mt-3 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
                <div className="mt-3 flex gap-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 rounded-lg bg-rose-600 py-2 text-sm font-medium text-white hover:bg-rose-700 disabled:opacity-60"
                  >
                    {loading ? "Envoi…" : "Envoyer le signalement"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm text-slate-500 hover:bg-slate-100"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
