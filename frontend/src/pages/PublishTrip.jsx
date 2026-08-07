import { useState } from "react";
import { useNavigate } from "react-router-dom";
import client, { extractErrorMessage } from "../api/client";

export default function PublishTrip() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    ville_depart: "",
    ville_arrivee: "",
    points_arret: "",
    date_heure_depart: "",
    places_totales: 3,
    prix_par_place: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = {
        ...form,
        points_arret: form.points_arret
          ? form.points_arret.split(",").map((s) => s.trim()).filter(Boolean)
          : [],
      };
      const { data } = await client.post("/trips", payload);
      navigate(`/trajets/${data.data.id}`);
    } catch (e) {
      setError(extractErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto mt-8 max-w-lg px-4">
      <h1 className="text-2xl font-bold text-slate-800">Publier un trajet</h1>

      <form onSubmit={handleSubmit} className="mt-6 space-y-3">
        {error && <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</div>}

        <div className="grid grid-cols-2 gap-3">
          <input required placeholder="Ville de départ" className="rounded-lg border border-slate-200 px-3 py-2" value={form.ville_depart} onChange={set("ville_depart")} />
          <input required placeholder="Ville d'arrivée" className="rounded-lg border border-slate-200 px-3 py-2" value={form.ville_arrivee} onChange={set("ville_arrivee")} />
        </div>

        <input placeholder="Points d'arrêt (séparés par des virgules)" className="w-full rounded-lg border border-slate-200 px-3 py-2" value={form.points_arret} onChange={set("points_arret")} />

        <div>
          <label className="text-sm font-medium text-slate-700">Date et heure de départ</label>
          <input required type="datetime-local" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" value={form.date_heure_depart} onChange={set("date_heure_depart")} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium text-slate-700">Places totales</label>
            <input required type="number" min="1" max="8" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" value={form.places_totales} onChange={set("places_totales")} />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">Prix par place (FCFA)</label>
            <input required type="number" min="0" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" value={form.prix_par_place} onChange={set("prix_par_place")} />
          </div>
        </div>

        <button disabled={loading} className="w-full rounded-lg bg-teal-600 py-2 font-medium text-white hover:bg-teal-700 disabled:opacity-60">
          {loading ? "Publication…" : "Publier le trajet"}
        </button>
      </form>
    </div>
  );
}
