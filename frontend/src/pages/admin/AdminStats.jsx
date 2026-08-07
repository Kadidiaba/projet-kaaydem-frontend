import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import client, { extractErrorMessage } from "../../api/client";

export default function AdminStats() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    client
      .get("/admin/stats")
      .then(({ data }) => setStats(data.data))
      .catch((e) => setError(extractErrorMessage(e)));
  }, []);

  if (error) return <p className="text-rose-600">{error}</p>;
  if (!stats) return <p className="text-slate-500">Chargement…</p>;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Trajets ce mois-ci" value={stats.trajets_ce_mois} />
        <StatCard label="Taux d'occupation" value={`${stats.taux_occupation}%`} />
        <StatCard label="Utilisateurs actifs" value={stats.utilisateurs_actifs} />
        <StatCard label="Conducteurs validés" value={stats.conducteurs_valides} />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="mb-4 font-semibold text-slate-800">Trajets publiés par mois</h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={stats.trajets_par_mois}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="mois" tick={{ fontSize: 12 }} />
            <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="total" fill="#0f766e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="mb-3 font-semibold text-slate-800">Top conducteurs</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-400">
              <th className="pb-2">Conducteur</th>
              <th className="pb-2">Trajets terminés</th>
              <th className="pb-2">Note moyenne</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {stats.top_conducteurs.map((c) => (
              <tr key={c.id}>
                <td className="py-2 font-medium text-slate-700">{c.nom}</td>
                <td className="py-2">{c.trajets_termines}</td>
                <td className="py-2 text-amber-600">★ {Number(c.note_moyenne).toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-800">{value}</p>
    </div>
  );
}
