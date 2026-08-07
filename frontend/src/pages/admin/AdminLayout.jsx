import { NavLink, Outlet } from "react-router-dom";

const tabs = [
  { to: "/admin", label: "Statistiques", end: true },
  { to: "/admin/utilisateurs", label: "Utilisateurs" },
  { to: "/admin/demandes-conducteurs", label: "Demandes conducteurs" },
  { to: "/admin/signalements", label: "Signalements" },
];

export default function AdminLayout() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-800">Administration</h1>
      <div className="mt-4 flex gap-1 border-b border-slate-200">
        {tabs.map((t) => (
          <NavLink
            key={t.to}
            to={t.to}
            end={t.end}
            className={({ isActive }) =>
              `rounded-t-lg px-4 py-2 text-sm font-medium ${
                isActive ? "border-b-2 border-teal-600 text-teal-700" : "text-slate-500 hover:text-slate-700"
              }`
            }
          >
            {t.label}
          </NavLink>
        ))}
      </div>
      <div className="mt-6">
        <Outlet />
      </div>
    </div>
  );
}
