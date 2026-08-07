const STYLES = {
  en_attente: "bg-amber-100 text-amber-800",
  confirmee: "bg-emerald-100 text-emerald-800",
  terminee: "bg-slate-200 text-slate-700",
  annulee: "bg-rose-100 text-rose-800",
  refusee: "bg-rose-100 text-rose-800",
  ouvert: "bg-emerald-100 text-emerald-800",
  complet: "bg-amber-100 text-amber-800",
  clos: "bg-slate-200 text-slate-700",
  en_cours: "bg-sky-100 text-sky-800",
  valide: "bg-emerald-100 text-emerald-800",
  rejete: "bg-rose-100 text-rose-800",
};

const LABELS = {
  en_attente: "En attente",
  confirmee: "Confirmée",
  terminee: "Terminée",
  annulee: "Annulée",
  refusee: "Refusée",
  ouvert: "Ouvert",
  complet: "Complet",
  clos: "Clos",
  en_cours: "En cours",
  valide: "Validé",
  rejete: "Rejeté",
};

export default function StatusBadge({ status }) {
  const style = STYLES[status] || "bg-slate-100 text-slate-600";
  const label = LABELS[status] || status;
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${style}`}>
      {label}
    </span>
  );
}
