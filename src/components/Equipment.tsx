import type { ReactNode } from "react";

// Рисунки стоят на общей линии пола: y = 220 в поле 280 × 220.
const steel = "#c9ccd1";
const steelDark = "#8a8f96";
const rubber = "#17181a";
const rubberLight = "#4c5056";
const orange = "#ff7f1f";
const orangeDark = "#d9530a";

function Picture({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 280 220" className="block w-full" aria-hidden="true">
      {children}
    </svg>
  );
}

function Treadmill() {
  return (
    <Picture>
      {/* Стойка и поручень */}
      <path d="M212 196 236 70" stroke={steelDark} strokeWidth="15" strokeLinecap="round" />
      <path d="M208 196 232 70" stroke={steel} strokeWidth="7" strokeLinecap="round" />
      <path d="M230 98H168q-12 0-15 11l-3 11" stroke={steel} strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M172 98h36" stroke={rubber} strokeWidth="12" strokeLinecap="round" />
      {/* Экран */}
      <g transform="rotate(12 232 52)">
        <rect x="222" y="16" width="20" height="70" rx="8" fill={rubber} />
        <rect x="217" y="23" width="8" height="56" rx="4" fill={orange} />
      </g>
      {/* Полотно */}
      <path d="M26 202 236 186q18-1 20 12l2 12H30q-12 0-12-4t8-4Z" fill={rubberLight} />
      <path d="M30 199 222 184" stroke={rubber} strokeWidth="9" strokeLinecap="round" />
      <path d="M44 208H244" stroke={orange} strokeWidth="5" strokeLinecap="round" />
      <circle cx="46" cy="214" r="6" fill={rubber} />
      <circle cx="238" cy="214" r="6" fill={rubber} />
    </Picture>
  );
}

function Rack() {
  return (
    <Picture>
      <rect x="66" y="12" width="148" height="13" rx="4" fill={steelDark} />
      {[74, 192].map((x) => (
        <g key={x}>
          <rect x={x} y="12" width="14" height="202" rx="3" fill={rubberLight} />
          <rect x={x} y="12" width="5" height="202" rx="2.5" fill={steelDark} />
          {[42, 62, 122, 142, 162, 182].map((y) => (
            <circle key={y} cx={x + 8} cy={y} r="2.5" fill={rubber} />
          ))}
          <rect x={x - 16} y="208" width="46" height="12" rx="4" fill={rubber} />
          <rect x={x - 3} y="98" width="20" height="13" rx="3" fill={orangeDark} />
        </g>
      ))}
      {/* Штанга */}
      <rect x="8" y="88" width="264" height="8" rx="4" fill={steel} />
      {[
        [40, 42, 100, orange],
        [27, 57, 70, steelDark],
        [17, 68, 48, rubber],
      ].map(([x, y, h, fill]) => (
        <g key={x} fill={String(fill)}>
          <rect x={Number(x)} y={Number(y)} width="11" height={Number(h)} rx="4" />
          <rect x={280 - Number(x) - 11} y={Number(y)} width="11" height={Number(h)} rx="4" />
        </g>
      ))}
    </Picture>
  );
}

function Dumbbell() {
  return (
    <g>
      <rect x="-48" y="-9" width="96" height="18" rx="6" fill={steel} />
      <path d="M-30-9v18M-18-9v18M-6-9v18M6-9v18M18-9v18M30-9v18" stroke={steelDark} strokeWidth="2.5" />
      {[1, -1].map((k) => (
        <g key={k} transform={`scale(${k} 1)`}>
          <rect x="42" y="-34" width="34" height="68" rx="9" fill={rubberLight} />
          <rect x="42" y="4" width="34" height="30" rx="9" fill={rubber} />
          <rect x="54" y="-34" width="9" height="68" fill={orange} />
          <rect x="74" y="-22" width="13" height="44" rx="6" fill={steelDark} />
        </g>
      ))}
    </g>
  );
}

function Dumbbells() {
  return (
    <Picture>
      <g transform="translate(140 186)">
        <Dumbbell />
      </g>
      <g transform="translate(146 104) rotate(-16)">
        <Dumbbell />
      </g>
    </Picture>
  );
}

function Kettlebell({ fill, shade, label }: { fill: string; shade: string; label: string }) {
  return (
    <g>
      <path
        d="M-31-92C-46-142-34-158 0-158S46-142 31-92"
        stroke={shade}
        strokeWidth="17"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M-31-96C-43-140-32-154-2-155" stroke={fill} strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M-34 0C-74-26-66-106 0-106S74-26 34 0Z" fill={fill} />
      <path d="M34 0C74-26 66-106 0-106 52-92 54-26 8 0Z" fill={shade} />
      <circle cy="-52" r="25" fill="#f6f5f3" />
      <text y="-41" textAnchor="middle" className="font-display" fontSize="32" fontWeight="800" fill={rubber}>
        {label}
      </text>
    </g>
  );
}

function Kettlebells() {
  return (
    <Picture>
      <g transform="translate(196 220) scale(.86)">
        <Kettlebell fill={steelDark} shade={rubberLight} label="16" />
      </g>
      <g transform="translate(92 220) scale(1.18)">
        <Kettlebell fill={orange} shade={orangeDark} label="24" />
      </g>
    </Picture>
  );
}

export const pictures = {
  treadmill: Treadmill,
  rack: Rack,
  dumbbells: Dumbbells,
  kettlebells: Kettlebells,
};
