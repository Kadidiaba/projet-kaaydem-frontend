import { useEffect, useState } from "react";
import client, { extractErrorMessage } from "../api/client";
import TripCard from "../components/TripCard";
import Pagination from "../components/Pagination";

export default function Search() {
  const [filters, setFilters] = useState({
    ville_depart: "",
    ville_arrivee: "",
    date: "",
    prix_max: "",
    places_min: "",
  });
  const [trips, setTrips] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const search = async (page = 1) => {
    setLoading(true);
    setError("");
    try {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== "")
      );
      params.page = page;
      const { data } = await client.get("/trips", { params });
      setTrips(data.data);
      setMeta(data.meta);
    } catch (e) {
      setError(extractErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    search(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    search(1);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="font-display text-2xl italic text-slate-800">Rechercher un trajet</h1>

      <form
        onSubmit={handleSubmit}
        className="mt-4 grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-3 lg:grid-cols-6"
      >
        <input
          className="rounded-lg border border-slate-200 px-3 py-2.5 lg:col-span-1"
          placeholder="Départ"
          value={filters.ville_depart}
          onChange={(e) => setFilters({ ...filters, ville_depart: e.target.value })}
        />
        <input
          className="rounded-lg border border-slate-200 px-3 py-2.5 lg:col-span-1"
          placeholder="Arrivée"
          value={filters.ville_arrivee}
          onChange={(e) => setFilters({ ...filters, ville_arrivee: e.target.value })}
        />
        <input
          type="date"
          className="rounded-lg border border-slate-200 px-3 py-2.5 lg:col-span-1"
          value={filters.date}
          onChange={(e) => setFilters({ ...filters, date: e.target.value })}
        />
        <input
          type="number"
          min="0"
          className="rounded-lg border border-slate-200 px-3 py-2.5 lg:col-span-1"
          placeholder="Prix max"
          value={filters.prix_max}
          onChange={(e) => setFilters({ ...filters, prix_max: e.target.value })}
        />
        <input
          type="number"
          min="1"
          max="8"
          className="rounded-lg border border-slate-200 px-3 py-2.5 lg:col-span-1"
          placeholder="Places min."
          value={filters.places_min}
          onChange={(e) => setFilters({ ...filters, places_min: e.target.value })}
        />
        <button
          type="submit"
          className="rounded-lg bg-route px-4 py-2.5 font-semibold text-white transition hover:bg-route-dark lg:col-span-1"
        >
          Rechercher
        </button>
      </form>

      <div className="mt-8">
        {loading && <p className="text-slate-500">Recherche en cours…</p>}
        {error && <p className="text-rose-600">{error}</p>}
        {!loading && trips.length === 0 && (
          <p className="text-slate-500">Aucun trajet ne correspond à ta recherche.</p>
        )}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
        <Pagination meta={meta} onPageChange={search} />
      </div>
    </div>
  );
}
