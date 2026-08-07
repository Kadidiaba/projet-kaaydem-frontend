import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <p className="text-5xl">🧭</p>
      <h1 className="mt-4 text-xl font-bold text-slate-800">Page introuvable</h1>
      <Link to="/" className="mt-4 inline-block text-teal-700 font-medium">
        Retour à l'accueil
      </Link>
    </div>
  );
}
