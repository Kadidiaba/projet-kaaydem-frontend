import { useState } from "react";
import client, { extractErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    nom: user?.nom || "",
    telephone: user?.telephone || "",
    campus: user?.campus || "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setLoading(true);
    try {
      const { data } = await client.put("/me", form);
      updateUser(data.data);
      setSuccess(true);
    } catch (e) {
      setError(extractErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto mt-8 max-w-md px-4">
      <h1 className="text-2xl font-bold text-slate-800">Mon profil</h1>

      <form onSubmit={handleSubmit} className="mt-6 space-y-3">
        {error && <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</div>}
        {success && <div className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">Profil mis à jour !</div>}

        <input className="w-full rounded-lg border border-slate-200 px-3 py-2 bg-slate-50 text-slate-400" value={user?.email} disabled />
        <input className="w-full rounded-lg border border-slate-200 px-3 py-2" value={form.nom} onChange={set("nom")} placeholder="Nom" />
        <input className="w-full rounded-lg border border-slate-200 px-3 py-2" value={form.telephone} onChange={set("telephone")} placeholder="Téléphone" />
        <input className="w-full rounded-lg border border-slate-200 px-3 py-2" value={form.campus} onChange={set("campus")} placeholder="Campus" />

        <button disabled={loading} className="w-full rounded-lg bg-teal-600 py-2 font-medium text-white hover:bg-teal-700 disabled:opacity-60">
          {loading ? "Enregistrement…" : "Enregistrer"}
        </button>
      </form>
    </div>
  );
}
