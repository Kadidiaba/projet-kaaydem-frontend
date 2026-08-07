import { useEffect, useState } from "react";
import client, { extractErrorMessage } from "../../api/client";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await client.get("/admin/users");
      setUsers(data.data);
    } catch (e) {
      setError(extractErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const toggleActive = async (u) => {
    try {
      await client.patch(`/admin/users/${u.id}`, { actif: !u.actif });
      load();
    } catch (e) {
      setError(extractErrorMessage(e));
    }
  };

  if (loading) return <p className="text-slate-500">Chargement…</p>;
  if (error) return <p className="text-rose-600">{error}</p>;

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left text-slate-400">
          <th className="pb-2">Nom</th>
          <th className="pb-2">E-mail</th>
          <th className="pb-2">Campus</th>
          <th className="pb-2">Statut</th>
          <th className="pb-2"></th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {users.map((u) => (
          <tr key={u.id}>
            <td className="py-2 font-medium text-slate-700">{u.nom}</td>
            <td className="py-2 text-slate-500">{u.email}</td>
            <td className="py-2 text-slate-500">{u.campus}</td>
            <td className="py-2">
              <span className={u.actif ? "text-emerald-600" : "text-rose-600"}>
                {u.actif ? "Actif" : "Désactivé"}
              </span>
            </td>
            <td className="py-2 text-right">
              <button
                onClick={() => toggleActive(u)}
                className="rounded-md px-2 py-1 text-xs font-medium text-teal-700 hover:bg-teal-50"
              >
                {u.actif ? "Désactiver" : "Réactiver"}
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
