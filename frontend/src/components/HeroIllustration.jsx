export default function HeroIllustration({ className = "" }) {
  return (
    <svg
      viewBox="0 0 480 400"
      className={className}
      role="img"
      aria-label="Illustration d'une voiture sur une route entre des bâtiments de campus"
    >
      {/* Ciel / soleil */}
      <circle cx="380" cy="90" r="46" fill="#e8a33d" opacity="0.9" />
      <circle cx="380" cy="90" r="46" fill="none" stroke="#e8a33d" strokeOpacity="0.35" strokeWidth="10" />

      {/* Silhouettes de bâtiments de campus */}
      <g fill="#12766d" opacity="0.18">
        <rect x="20" y="150" width="46" height="130" rx="4" />
        <rect x="74" y="120" width="36" height="160" rx="4" />
        <rect x="380" y="170" width="40" height="110" rx="4" />
        <rect x="428" y="140" width="34" height="140" rx="4" />
      </g>
      <g fill="#12766d" opacity="0.3">
        <rect x="30" y="170" width="8" height="10" />
        <rect x="46" y="170" width="8" height="10" />
        <rect x="30" y="195" width="8" height="10" />
        <rect x="46" y="195" width="8" height="10" />
        <rect x="84" y="140" width="8" height="10" />
        <rect x="98" y="140" width="8" height="10" />
        <rect x="84" y="165" width="8" height="10" />
        <rect x="98" y="165" width="8" height="10" />
      </g>

      {/* Route */}
      <rect x="0" y="290" width="480" height="46" fill="#0b2b26" />
      <line x1="0" y1="313" x2="480" y2="313" stroke="#f6f1e7" strokeWidth="4" strokeDasharray="18 16" opacity="0.6" />

      {/* Voiture */}
      <g transform="translate(150,235)">
        <rect x="0" y="34" width="150" height="34" rx="10" fill="#12766d" />
        <path d="M18 34 Q30 4 60 4 H100 Q124 4 132 34 Z" fill="#12766d" />
        <path d="M34 30 Q42 12 60 12 H96 Q112 12 118 30 Z" fill="#e6f4f1" opacity="0.85" />
        <circle cx="34" cy="70" r="16" fill="#0b2b26" />
        <circle cx="34" cy="70" r="7" fill="#f6f1e7" />
        <circle cx="118" cy="70" r="16" fill="#0b2b26" />
        <circle cx="118" cy="70" r="7" fill="#f6f1e7" />
        <rect x="140" y="42" width="14" height="10" rx="2" fill="#e8a33d" />
      </g>

      {/* Petits nuages */}
      <g fill="#ffffff" opacity="0.7">
        <ellipse cx="150" cy="60" rx="26" ry="12" />
        <ellipse cx="172" cy="55" rx="18" ry="10" />
        <ellipse cx="250" cy="40" rx="20" ry="10" />
      </g>
    </svg>
  );
}
