// Блин от штанги в виде среза апельсина.
const COUNT = 10;
const C = 300;

function point(r: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  return `${(C + r * Math.cos(a)).toFixed(1)} ${(C + r * Math.sin(a)).toFixed(1)}`;
}

const segments = Array.from({ length: COUNT }, (_, i) => {
  const mid = (360 / COUNT) * i;
  return {
    mid,
    body: `M${point(98, mid - 6)} L${point(212, mid - 13)} A212 212 0 0 1 ${point(212, mid + 13)} L${point(98, mid + 6)} Z`,
  };
});

export function OrangePlate({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="peel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff9a3d" />
          <stop offset="1" stopColor="#d9530a" />
        </linearGradient>
        <radialGradient id="pulp" gradientUnits="userSpaceOnUse" cx={C} cy={C} r="225">
          <stop offset="0.35" stopColor="#ffa94d" />
          <stop offset="1" stopColor="#ff7417" />
        </radialGradient>
        <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1ece6" />
          <stop offset="0.5" stopColor="#8d867e" />
          <stop offset="1" stopColor="#4a4540" />
        </linearGradient>
        <path id="rim" d={`M${C} ${C} m-254 0 a254 254 0 1 1 508 0 a254 254 0 1 1 -508 0`} />
      </defs>

      <g className="plate-spin">
        <circle cx={C} cy={C} r="296" fill="url(#peel)" />
        <circle cx={C} cy={C} r="284" fill="none" stroke="#a83d05" strokeOpacity="0.45" strokeWidth="2" />
        <circle cx={C} cy={C} r="238" fill="#ffe3c2" />
        {segments.map((s) => (
          <g key={s.mid}>
            <path d={s.body} fill="url(#pulp)" stroke="url(#pulp)" strokeWidth="16" strokeLinejoin="round" />
            <path
              d={`M${point(135, s.mid - 3)} L${point(186, s.mid - 5)} M${point(158, s.mid + 5)} L${point(204, s.mid + 6)}`}
              stroke="#ffd09a"
              strokeOpacity="0.75"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>
        ))}
        <text className="font-display" fontSize="35" fontWeight="800" fill="#2a1204" letterSpacing="3">
          <textPath href="#rim" startOffset="2%">АПЕЛЬСИН</textPath>
          <textPath href="#rim" startOffset="29%">20 КГ</textPath>
          <textPath href="#rim" startOffset="52%">АПЕЛЬСИН</textPath>
          <textPath href="#rim" startOffset="79%">20 КГ</textPath>
        </text>
      </g>

      {/* Втулка и торец грифа */}
      <circle cx={C} cy={C} r="72" fill="#232528" />
      <circle cx={C} cy={C} r="62" fill="url(#steel)" />
      <circle cx={C} cy={C} r="44" fill="#2b2d30" />
      <circle cx={C} cy={C} r="36" fill="url(#steel)" />
      <circle cx={C} cy={C} r="10" fill="#2b2d30" />
    </svg>
  );
}
