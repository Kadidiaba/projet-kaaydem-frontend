import { Link } from "react-router-dom";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import StatusBadge from "./StatusBadge";

export default function TripCard({ trip }) {
  return (
    <Link
      to={`/trajets/${trip.id}`}
      className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md hover:border-teal-300"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-lg font-semibold text-slate-800">
          <span>{trip.ville_depart}</span>
          <span className="text-teal-600">→</span>
          <span>{trip.ville_arrivee}</span>
        </div>
        <StatusBadge status={trip.statut} />
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
        <span>
          {format(new Date(trip.date_heure_depart), "EEEE d MMMM à HH:mm", { locale: fr })}
        </span>
        <span>·</span>
        <span>{trip.places_disponibles} place(s) disponible(s)</span>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-100 text-teal-700 font-medium">
            {trip.conducteur?.nom?.[0]?.toUpperCase() || "?"}
          </div>
          <span>{trip.conducteur?.nom}</span>
          {trip.conducteur?.note_moyenne != null && (
            <span className="text-amber-500">★ {Number(trip.conducteur.note_moyenne).toFixed(1)}</span>
          )}
        </div>
        <div className="text-lg font-bold text-teal-700">
          {trip.prix_par_place} FCFA
        </div>
      </div>
    </Link>
  );
}
