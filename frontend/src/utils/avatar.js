/**
 * Génère une URL d'avatar illustré et déterministe pour un utilisateur,
 * à partir de DiceBear (service ouvert, gratuit, sans upload nécessaire).
 * Le même nom produit toujours le même avatar (seed = nom).
 */
export function avatarUrl(nom, size = 80) {
  const seed = encodeURIComponent(nom || "kaaydem");
  return `https://api.dicebear.com/9.x/notionists/svg?seed=${seed}&backgroundColor=e6f4f1,fef3c7,ffe9d5&size=${size}`;
}
