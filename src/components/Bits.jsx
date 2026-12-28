import { SHOW_PLACEHOLDERS } from '../config.js';
import { personal, useT } from '../lib.jsx';

const paths = {
  github: 'M12 .5a11.5 11.5 0 0 0-3.640 22.410c.580.110.790-.250.790-.560v-2c-3.200.700-3.880-1.360-3.880-1.360-.520-1.330-1.280-1.690-1.280-1.690-1.050-.710.080-.700.080-.700 1.160.080 1.770 1.190 1.770 1.190 1.030 1.770 2.700 1.260 3.360.960.100-.750.400-1.260.730-1.550-2.550-.290-5.240-1.280-5.240-5.680 0-1.260.450-2.280 1.190-3.090-.120-.290-.520-1.460.110-3.050 0 0 .970-.310 3.170 1.180a11 11 0 0 1 5.760 0c2.200-1.490 3.160-1.180 3.160-1.180.630 1.590.230 2.760.120 3.050.740.810 1.180 1.830 1.180 3.090 0 4.410-2.690 5.380-5.250 5.670.410.350.780 1.050.780 2.120v3.140c0 .310.210.670.800.550A11.500 11.500 0 0 0 12 .5z',
  linkedin: 'M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4c0-1.100.900-2 2-2zm1.300 7.700V19h2.900V9.700zM6.750 5.200a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400zM10 9.700V19h2.900v-4.900c0-1.300.500-2.200 1.700-2.200 1.100 0 1.500.900 1.500 2.200V19H19v-5.300c0-2.800-1.400-4.200-3.400-4.200-1.500 0-2.300.800-2.700 1.500V9.700z',
  star: 'M12 2.500l2.700 6.200 6.700.600-5.100 4.400 1.600 6.600L12 16.800l-5.900 3.500 1.600-6.600-5.100-4.400 6.700-.600z',
};
const lines = {
  mail: 'M3 6h18v13H3zM3 7l9 7 9-7', down: 'M12 3v12M7 11l5 5 5-5M4 20h16', out: 'M7 17L17 7M9 7h8v8', zoom: 'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.500 15.500L21 21M10.500 8v5M8 10.500h5',
  moon: 'M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z', sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600L19 19M19 5l-1.400 1.400M6.400 17.600L5 19',
  menu: 'M4 7h16M4 12h16M4 17h16', close: 'M5 5l14 14M19 5L5 19', camera: 'M4 8h4l2-3h4l2 3h4v11H4zM12 10.500a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', arrow: 'M4 12h15M13 6l6 6-6 6',
};
export const Icon = ({ n }) => (
  <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
    {paths[n] ? <path d={paths[n]} fill="currentColor" /> : <path d={lines[n]} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
  </svg>
);

export const Spark = ({ className = '' }) => (
  <svg className={`spark ${className}`} viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2q2 16 18 18-16 2-18 18-2-16-18-18 16-2 18-18z" /></svg>
);

export const Bow = () => (
  <svg className="bow" viewBox="0 0 100 74" aria-hidden="true">
    <path d="M46 34L26 70l16-4 8-28zM54 34l20 36-16-4-8-28z" className="b2" />
    <path d="M48 30Q22 0 8 10q-8 24 6 38 18 2 34-14zM52 30Q78 0 92 10q8 24-6 38-18 2-34-14z" className="b1" />
    <rect x="40" y="21" width="20" height="20" rx="8" className="b2" />
  </svg>
);

// Liste de ce qui manque ; disparaît quand SHOW_PLACEHOLDERS vaut false.
export function Todo({ items }) {
  const t = useT();
  const list = t(items);
  if (!SHOW_PLACEHOLDERS || !list?.length) return null;
  return <p className="todo"><strong>{t('todo')}</strong> {list.join(', ')}.</p>;
}

// Photo personnelle, ou emplacement réservé tant que le fichier n'est pas déposé.
export function Slot({ slot, open }) {
  const t = useT();
  const src = personal[slot.file];
  if (!src && !SHOW_PLACEHOLDERS) return null;
  return (
    <figure className="slot">
      {src
        ? <button type="button" className="thumb" onClick={() => open({ title: { fr: slot.fr, en: slot.en }, src })} aria-label={`${t('open')} : ${t(slot)}`}><img src={src} alt="" loading="lazy" /></button>
        : <div className="empty"><Icon n="camera" /><span>{t(slot.pending ? 'pending' : 'soon')}</span></div>}
      <figcaption>{t(slot)}</figcaption>
    </figure>
  );
}
