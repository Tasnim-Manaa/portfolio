// Dessins affichés tant qu'il n'y a pas de capture d'écran.
const S = ({ children }) => <svg viewBox="0 0 400 230" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{children}</svg>;

const Planner = () => (
  <S>
    <rect width="400" height="230" fill="#d9c6f7" /><circle cx="60" cy="40" r="70" fill="#e8dbfc" />
    <g transform="rotate(-4 160 120)"><rect x="62" y="46" width="196" height="150" rx="12" fill="#fffaf5" stroke="#5a3d8f" strokeWidth="3" /><path d="M62 78h196V58q0-12-12-12H74q-12 0-12 12z" fill="#f7b9d3" stroke="#5a3d8f" strokeWidth="3" />
      {[90, 130, 170, 210].map((x) => <rect key={x} x={x} y="36" width="9" height="22" rx="4" fill="#7650b8" />)}
      {[0, 1, 2].map((r) => [0, 1, 2, 3, 4, 5].map((c) => <rect key={`${r}${c}`} x={78 + c * 28} y={92 + r * 32} width="20" height="22" rx="5" fill={(r * 6 + c) % 5 === 1 ? '#f7b9d3' : (r + c) % 3 ? '#e3d5fa' : '#a98ae0'} />))}</g>
    <g transform="rotate(6 310 130)"><rect x="272" y="54" width="82" height="152" rx="14" fill="#5a3d8f" /><rect x="279" y="66" width="68" height="126" rx="7" fill="#fffaf5" />{[84, 108, 132, 156].map((y, i) => <g key={y}><circle cx="292" cy={y} r="6" fill={i < 2 ? '#a98ae0' : '#e3d5fa'} /><path d={`M305 ${y}h${32 - i * 4}`} stroke="#cdb8f2" strokeWidth="6" strokeLinecap="round" /></g>)}</g>
  </S>
);
const Truck = () => (
  <S>
    <rect width="400" height="230" fill="#cfd8fb" /><path d="M0 150q90-40 190-10t210-20v110H0z" fill="#b9c4f3" /><rect y="190" width="400" height="40" fill="#8f7cc4" /><path d="M20 210h50M110 210h50M200 210h50M290 210h50" stroke="#e3d5fa" strokeWidth="5" />
    <rect x="92" y="78" width="150" height="104" rx="8" fill="#a98ae0" stroke="#4a2f7c" strokeWidth="3" /><path d="M245 108h42q8 0 12 8l18 32v34h-72z" fill="#8a66cf" stroke="#4a2f7c" strokeWidth="3" /><path d="M258 120h26l14 26h-40z" fill="#eef1ff" />
    <path d="M112 104h70M112 122h46" stroke="#e3d5fa" strokeWidth="7" strokeLinecap="round" />
    {[134, 274].map((x) => <g key={x}><circle cx={x} cy="184" r="19" fill="#3a2560" /><circle cx={x} cy="184" r="8" fill="#e3d5fa" /></g>)}
    <rect x="26" y="146" width="48" height="44" fill="#f0c79b" stroke="#4a2f7c" strokeWidth="3" /><path d="M50 146v18" stroke="#c9905f" strokeWidth="9" /><rect x="34" y="110" width="36" height="36" fill="#f7d9b5" stroke="#4a2f7c" strokeWidth="3" />
  </S>
);
const Chart = () => (
  <S>
    <rect width="400" height="230" fill="#f9d3e2" /><rect x="40" y="34" width="320" height="170" rx="14" fill="#fffaf5" stroke="#5a3d8f" strokeWidth="3" />
    {[[70, 50], [106, 76], [142, 64], [178, 104]].map(([x, h]) => <rect key={x} x={x} y={182 - h} width="24" height={h} rx="5" fill="#a98ae0" />)}
    <path d="M70 100l40-18 36 8 54-34" fill="none" stroke="#e58bb2" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="286" cy="112" r="40" fill="#e3d5fa" /><path d="M286 112V72a40 40 0 0 1 35 60z" fill="#7650b8" /><path d="M246 176h84" stroke="#e3d5fa" strokeWidth="9" strokeLinecap="round" />
  </S>
);
const Olive = () => (
  <S>
    <rect width="400" height="230" fill="#dbe6c9" /><circle cx="310" cy="50" r="90" fill="#e9f0dc" /><path d="M-10 190Q160 170 380 40" fill="none" stroke="#7c5b63" strokeWidth="7" strokeLinecap="round" />
    {[[60, 155, -60], [98, 200, 35], [150, 128, -65], [192, 172, 30], [240, 86, -68], [286, 128, 22], [330, 40, -70]].map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx="40" ry="12" fill="#648a63" /><path d="M-40 0Q0-16 40 0z" fill="#8bb083" /></g>)}
    {[[124, 192], [222, 156]].map(([x, y]) => <g key={x}><ellipse cx={x} cy={y + 6} rx="15" ry="20" fill="#4a2f7c" /><ellipse cx={x - 5} cy={y} rx="4" ry="7" fill="#8f7cc4" /></g>)}
  </S>
);
export const covers = { planner: Planner, truck: Truck, chart: Chart, olive: Olive };
