import { useEffect, useState } from "react";
import client, { extractErrorMessage } from "../../api/client";
import StatusBadge from "../../components/StatusBadge";

export default function AdminReports() {
  const [reports, setReports] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await client.get("/admin/reports");
      setReports(data.data);
    } catch (e) {
      setError(extractErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const resolve = async (id) => {
    try {
      await client.patch(`/admin/reports/${id}`, { statut: "traite" });
      load();
    } catch (e) {
      setError(extractErrorMessage(e));
    }
  };

  if (loading) return <p className="text-slate-500">Chargement…</p>;
  if (error) return <p className="text-rose-600">{error}</p>;
  if (reports.length === 0) return <p className="text-slate-500">Aucun signalement.</p>;

  return (
    <div className="space-y-3">
      {reports.map((r) => (
        <div key={r.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                <span className="font-medium text-slate-700">{r.auteur?.nom}</span> a signalé{" "}
                <span className="font-medium text-slate-700">{r.utilisateur_signale?.nom}</span>
              </p>
              <p className="mt-1 text-slate-700">{r.motif}</p>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={r.statut} />
              {r.statut !== "traite" && (
                <button onClick={() => resolve(r.id)} className="rounded-md bg-teal-50 px-2 py-1 text-xs font-medium text-teal-700 hover:bg-teal-100">
                  Marquer traité
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
