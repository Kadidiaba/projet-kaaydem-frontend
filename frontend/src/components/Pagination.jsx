export default function Pagination({ meta, onPageChange }) {
  if (!meta || meta.last_page <= 1) return null;
  const pages = Array.from({ length: meta.last_page }, (_, i) => i + 1);

  return (
    <div className="mt-6 flex items-center justify-center gap-1">
      <button
        disabled={meta.current_page === 1}
        onClick={() => onPageChange(meta.current_page - 1)}
        className="rounded-md px-3 py-1.5 text-sm disabled:opacity-30 hover:bg-slate-100"
      >
        Précédent
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`rounded-md px-3 py-1.5 text-sm ${
            p === meta.current_page
              ? "bg-teal-600 text-white"
              : "hover:bg-slate-100 text-slate-700"
          }`}
        >
          {p}
        </button>
      ))}
      <button
        disabled={meta.current_page === meta.last_page}
        onClick={() => onPageChange(meta.current_page + 1)}
        className="rounded-md px-3 py-1.5 text-sm disabled:opacity-30 hover:bg-slate-100"
      >
        Suivant
      </button>
    </div>
  );
}
