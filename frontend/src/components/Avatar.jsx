import { avatarUrl } from "../utils/avatar";

/**
 * Affiche un avatar illustré (photo générée) pour un utilisateur.
 * Tailles utilitaires : sm (28px), md (36px), lg (56px).
 */
export default function Avatar({ nom, size = "md", className = "" }) {
  const dims = { sm: "h-7 w-7", md: "h-9 w-9", lg: "h-14 w-14" }[size] || "h-9 w-9";
  return (
    <img
      src={avatarUrl(nom)}
      alt={nom || "Avatar"}
      className={`${dims} rounded-full bg-teal-50 ring-1 ring-black/5 object-cover ${className}`}
      loading="lazy"
    />
  );
}
