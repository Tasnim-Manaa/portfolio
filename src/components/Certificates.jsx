import { useEffect, useRef } from 'react';
import { original, preview, useT } from '../lib.jsx';
import { categories, certificates } from '../data/certificates.js';
import { Icon } from './Bits.jsx';

export function CertCard({ c, open }) {
  const t = useT();
  return (
    <article className="cert">
      <button type="button" className="thumb" onClick={() => open(c)} aria-label={`${t('open')} : ${t(c.title)}`}><img src={preview(c)} alt="" loading="lazy" /></button>
      <h4>{t(c.title)}</h4>
      <p className="org">{c.org}</p>
      {c.date && <p className="date">{t(c.date)}</p>}
      {c.note && <p className="date">{t(c.note)}</p>}
    </article>
  );
}

export function Certifications({ open }) {
  const t = useT();
  return (
    <section id="certifications" className="band">
      <div className="wrap">
        <h2>{t('certs')}</h2>
        {categories.map((k) => (
          <div key={k.id} className="group">
            <h3 className="sub">{t(k)}</h3>
            <div className="certs">{certificates.filter((c) => c.cat === k.id).map((c) => <CertCard key={c.file} c={c} open={open} />)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Fenêtre d'aperçu : Échap, le bouton ou un clic à côté la ferment.
export function Viewer({ item, close }) {
  const t = useT();
  const ref = useRef(null);
  useEffect(() => {
    if (item) ref.current.showModal(); else ref.current.close();
    document.documentElement.style.overflow = item ? 'hidden' : '';
  }, [item]);
  const file = item?.original && original(item);
  return (
    <dialog ref={ref} className="viewer" aria-labelledby="viewer-title" onClose={close} onClick={(e) => e.target === ref.current && close()}>
      {item && <div>
        <div className="vhead"><h2 id="viewer-title">{t(item.title)}</h2><button type="button" className="round" onClick={close} aria-label={t('close')}><Icon n="close" /></button></div>
        <img src={item.src || preview(item)} alt={t(item.title)} />
        {item.org && <p>{[item.org, t(item.date)].filter(Boolean).join(', ')}{item.note ? `. ${t(item.note)}.` : ''}</p>}
        <div className="acts">
          {file && <a className="btn" href={file} target="_blank" rel="noreferrer">{t('original')}<Icon n="out" /></a>}
          {item.verify && <a className="btn alt" href={item.verify} target="_blank" rel="noreferrer">{t('verify')}<Icon n="out" /></a>}
        </div>
      </div>}
    </dialog>
  );
}
