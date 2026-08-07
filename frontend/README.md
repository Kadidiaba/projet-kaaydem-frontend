# Kaay Dem ! — Frontend (React + Vite)

SPA React 18 (Vite) consommant l'API Laravel via Sanctum (tokens Bearer).
Aucun rendu Blade — toutes les vues métier sont ici.

## Installation

```bash
cd frontend
npm install
cp .env.example .env   # ajuste VITE_API_URL si besoin
npm run dev             # http://localhost:5173
```

Le backend doit tourner sur `http://localhost:8000` (ou modifier
`VITE_API_URL` dans `.env`).

## Build de production

```bash
npm run build
npm run preview
```

## Structure

```
src/
  api/client.js              Instance axios + intercepteur token + extraction d'erreurs
  context/AuthContext.jsx    État d'authentification global (Context API)
  components/                 Composants réutilisables (TripCard, StatusBadge, Pagination...)
  components/ProtectedRoute.jsx  Garde de route (auth + rôle conducteur/admin)
  pages/                       Écrans publics et privés
  pages/admin/                 Espace administrateur (stats, users, demandes, signalements)
```

## Stack technique

- **Routage** : react-router-dom (routes publiques + protégées avec garde d'auth)
- **État** : Context API (`AuthContext`) — token stocké en `localStorage`,
  injecté via un intercepteur axios sur chaque requête
- **Formulaires** : validation HTML5 côté client + affichage des erreurs 422
  renvoyées par l'API (`extractErrorMessage`)
- **UI** : Tailwind CSS v4, composants réutilisables, responsive
- **Graphique admin (EF-08)** : recharts (BarChart trajets/mois)

## Comptes de test

Voir `docs/API.md` à la racine du projet.
