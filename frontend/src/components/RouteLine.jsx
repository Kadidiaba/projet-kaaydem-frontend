const STOPS = [
  { name: "Dakar", x: 30 },
  { name: "Rufisque", x: 220 },
  { name: "Bargny", x: 410 },
  { name: "Sébikotane", x: 600 },
  { name: "Diamniadio", x: 790 },
];

export default function RouteLine({ className = "" }) {
  const y = 30;
  return (
    <svg
      viewBox="0 0 820 70"
      className={className}
      role="img"
      aria-label="Trajet entre Dakar, Rufisque, Bargny, Sébikotane et Diamniadio"
    >
      <line x1={STOPS[0].x} y1={y} x2={STOPS[STOPS.length - 1].x} y2={y}
        stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
      <line x1={STOPS[0].x} y1={y} x2={STOPS[STOPS.length - 1].x} y2={y}
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="route-line" />
      {STOPS.map((s, i) => (
        <g key={s.name}>
          <circle
            cx={s.x} cy={y} r={i === STOPS.length - 1 ? 7 : 5}
            fill={i === STOPS.length - 1 ? "#e8a33d" : "currentColor"}
            className={i === 0 ? "pulse-dot" : ""}
          />
          <text
            x={s.x} y={y + 26} textAnchor="middle"
            fontSize="13" fontFamily="Inter, sans-serif" fontWeight="600"
            fill="currentColor" opacity="0.9"
          >
            {s.name}
          </text>
        </g>
      ))}
    </svg>
  );
}
