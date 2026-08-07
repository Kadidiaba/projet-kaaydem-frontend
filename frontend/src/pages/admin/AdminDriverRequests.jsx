import { useEffect, useState } from "react";
import client, { extractErrorMessage } from "../../api/client";

export default function AdminDriverRequests() {
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await client.get("/admin/driver-requests", { params: { statut: "en_attente" } });
      setRequests(data.data);
    } catch (e) {
      setError(extractErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const decide = async (id, decision) => {
    try {
      await client.patch(`/admin/driver-requests/${id}`, { decision });
      load();
    } catch (e) {
      setError(extractErrorMessage(e));
    }
  };

  if (loading) return <p className="text-slate-500">Chargement…</p>;
  if (error) return <p className="text-rose-600">{error}</p>;
  if (requests.length === 0) return <p className="text-slate-500">Aucune demande en attente.</p>;

  return (
    <div className="space-y-3">
      {requests.map((r) => (
        <div key={r.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-slate-800">{r.user?.nom}</p>
              <p className="text-sm text-slate-500">{r.user?.email}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => decide(r.id, "valider")} className="rounded-md bg-emerald-50 px-3 py-1.5 text-sm text-emerald-700 hover:bg-emerald-100">
                Valider
              </button>
              <button onClick={() => decide(r.id, "rejeter")} className="rounded-md bg-rose-50 px-3 py-1.5 text-sm text-rose-700 hover:bg-rose-100">
                Rejeter
              </button>
            </div>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 text-sm text-slate-500">
            <p>Permis : {r.numero_permis}</p>
            <p>Immatriculation : {r.vehicule_immatriculation}</p>
            <p>Véhicule : {r.vehicule_marque} {r.vehicule_modele}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
