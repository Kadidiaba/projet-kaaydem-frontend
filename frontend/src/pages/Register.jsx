import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { extractErrorMessage } from "../api/client";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nom: "",
    email: "",
    telephone: "",
    campus: "",
    password: "",
    password_confirmation: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form);
      navigate("/");
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto mt-10 max-w-sm px-4">
      <h1 className="text-2xl font-bold text-slate-800">Créer un compte</h1>
      <p className="mt-1 text-sm text-slate-500">Rejoins la communauté étudiante Kaay Dem !</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-3">
        {error && (
          <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</div>
        )}
        <input required placeholder="Nom complet" className="w-full rounded-lg border border-slate-200 px-3 py-2" value={form.nom} onChange={set("nom")} />
        <input required type="email" placeholder="E-mail" className="w-full rounded-lg border border-slate-200 px-3 py-2" value={form.email} onChange={set("email")} />
        <input required placeholder="Téléphone" className="w-full rounded-lg border border-slate-200 px-3 py-2" value={form.telephone} onChange={set("telephone")} />
        <input required placeholder="Campus (ex: ISEP Diamniadio)" className="w-full rounded-lg border border-slate-200 px-3 py-2" value={form.campus} onChange={set("campus")} />
        <input required type="password" placeholder="Mot de passe" className="w-full rounded-lg border border-slate-200 px-3 py-2" value={form.password} onChange={set("password")} />
        <input required type="password" placeholder="Confirmer le mot de passe" className="w-full rounded-lg border border-slate-200 px-3 py-2" value={form.password_confirmation} onChange={set("password_confirmation")} />

        <button
          disabled={loading}
          className="w-full rounded-lg bg-teal-600 py-2 font-medium text-white hover:bg-teal-700 disabled:opacity-60"
        >
          {loading ? "Création…" : "Créer mon compte"}
        </button>
      </form>

      <p className="mt-4 text-sm text-slate-500">
        Déjà inscrit ? <Link to="/connexion" className="font-medium text-teal-700">Connecte-toi</Link>
      </p>
    </div>
  );
}
