import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";
import client from "../api/client";

const ICONS = {
  nouvelle_demande: "🆕",
  reservation_confirmee: "✅",
  reservation_refusee: "❌",
};

export default function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  const load = async () => {
    try {
      const { data } = await client.get("/notifications");
      setNotifications(data.data);
      setUnreadCount(data.unread_count);
    } catch {
      // Silencieux : la cloche ne doit jamais casser le reste de l'app
    }
  };

  useEffect(() => {
    load();
    const interval = setInterval(load, 20000); // rafraîchit toutes les 20s
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const goTo = (lien) => {
    setOpen(false);
    navigate(lien);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-teal-700"
        aria-label="Notifications"
      >
        🔔
        {unreadCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-30 mt-2 w-80 rounded-xl border border-slate-200 bg-white shadow-lg">
          <div className="border-b border-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
            Notifications
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="px-4 py-6 text-center text-sm text-slate-400">
                Rien de nouveau pour l'instant.
              </p>
            ) : (
              notifications.map((n) => (
                <button
                  key={n.id}
                  onClick={() => goTo(n.lien)}
                  className="flex w-full items-start gap-2 border-b border-slate-50 px-4 py-3 text-left text-sm hover:bg-slate-50"
                >
                  <span>{ICONS[n.type] || "🔔"}</span>
                  <span className="flex-1">
                    <span className="block text-slate-700">{n.message}</span>
                    <span className="text-xs text-slate-400">
                      {formatDistanceToNow(new Date(n.date), { addSuffix: true, locale: fr })}
                    </span>
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
