import { Link } from "react-router-dom";
import RouteLine from "../components/RouteLine";
import HeroIllustration from "../components/HeroIllustration";

export default function Home() {
  return (
    <div>
      {/* Accueil : présentation du service, illustration + ligne de trajet entre les vrais campus */}
      <div className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_left,_#123f39,_#0b2b26_60%)] text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-16 sm:py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber-400/90">
              Dakar → Rufisque → Diamniadio
            </p>
            <h1 className="mt-4 max-w-xl font-display text-4xl italic leading-tight text-white sm:text-5xl">
              Ton trajet commence <span className="not-italic text-amber-400">ici.</span>
            </h1>
            <p className="mt-4 max-w-md text-base text-emerald-100/80">
              Le covoiturage étudiant entre campus — conduit par des étudiants,
              réservé aux étudiants. Publie un trajet ou trouve une place en
              quelques clics.
            </p>

            <RouteLine className="mt-10 h-16 w-full max-w-md text-emerald-100/70" />

            <Link
              to="/recherche"
              className="mt-8 inline-block rounded-lg bg-amber-400 px-6 py-3 font-semibold text-ink transition hover:bg-amber-300"
            >
              Rechercher un trajet →
            </Link>
          </div>

          <HeroIllustration className="mx-auto w-full max-w-md drop-shadow-2xl lg:max-w-none" />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-2xl">🔎</p>
            <h3 className="mt-2 font-semibold text-slate-800">Cherche un trajet</h3>
            <p className="mt-1 text-sm text-slate-500">
              Filtre par ville, date, prix et places disponibles.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-2xl">🚗</p>
            <h3 className="mt-2 font-semibold text-slate-800">Publie un trajet</h3>
            <p className="mt-1 text-sm text-slate-500">
              Deviens conducteur validé et partage tes places disponibles.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-2xl">⭐</p>
            <h3 className="mt-2 font-semibold text-slate-800">Évalue et progresse</h3>
            <p className="mt-1 text-sm text-slate-500">
              Chaque trajet terminé se conclut par une évaluation mutuelle.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
