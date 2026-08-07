import { useState } from "react";
import client, { extractErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function BecomeDriver() {
  const { user, refreshMe } = useAuth();
  const [form, setForm] = useState({
    numero_permis: "",
    vehicule_marque: "",
    vehicule_modele: "",
    vehicule_immatriculation: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await client.post("/driver-requests", form);
      setSuccess(true);
      await refreshMe();
    } catch (e) {
      setError(extractErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  if (user?.driver_status === "en_attente" || success) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <div className="text-4xl">⏳</div>
        <h1 className="mt-4 text-xl font-bold text-slate-800">Demande en cours d'examen</h1>
        <p className="mt-2 text-slate-500">
          Un administrateur va vérifier ton permis et ton véhicule. Tu seras notifié dès validation.
        </p>
      </div>
    );
  }

  if (user?.driver_status === "valide") {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <div className="text-4xl">✅</div>
        <h1 className="mt-4 text-xl font-bold text-slate-800">Tu es déjà conducteur validé !</h1>
      </div>
    );
  }

  return (
    <div className="mx-auto mt-8 max-w-md px-4">
      <h1 className="text-2xl font-bold text-slate-800">Devenir conducteur</h1>
      <p className="mt-1 text-sm text-slate-500">
        Renseigne ton permis et ton véhicule. Un administrateur validera ta demande.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-3">
        {error && <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</div>}
        <input required placeholder="Numéro de permis" className="w-full rounded-lg border border-slate-200 px-3 py-2" value={form.numero_permis} onChange={set("numero_permis")} />
        <input required placeholder="Marque du véhicule" className="w-full rounded-lg border border-slate-200 px-3 py-2" value={form.vehicule_marque} onChange={set("vehicule_marque")} />
        <input required placeholder="Modèle du véhicule" className="w-full rounded-lg border border-slate-200 px-3 py-2" value={form.vehicule_modele} onChange={set("vehicule_modele")} />
        <input required placeholder="Immatriculation" className="w-full rounded-lg border border-slate-200 px-3 py-2" value={form.vehicule_immatriculation} onChange={set("vehicule_immatriculation")} />
        <button disabled={loading} className="w-full rounded-lg bg-teal-600 py-2 font-medium text-white hover:bg-teal-700 disabled:opacity-60">
          {loading ? "Envoi…" : "Envoyer ma demande"}
        </button>
      </form>
    </div>
  );
}
