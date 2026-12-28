import { SHOW_PLACEHOLDERS } from '../config.js';
import { personal, preview, useT } from '../lib.jsx';
import { award, experience, memberSlots } from '../data/journey.js';
import { certificates } from '../data/certificates.js';
import { CertCard } from './Certificates.jsx';
import { Icon, Slot, Todo } from './Bits.jsx';

export function Experience({ open }) {
  const t = useT();
  return (
    <section id="experiences" className="band pink">
      <div className="wrap">
        <h2>{t('experience')}</h2>
        <ol className="time">
          {experience.filter((e) => SHOW_PLACEHOLDERS || !e.draft).map((e) => (
            <li key={t(e.title)}>
              <div className="when"><b>{t(e.date)}</b><span>{t(e.kind)}</span></div>
              <div className="card">
                <h3>{t(e.title)}</h3>
                {e.points && <ul className="points">{t(e.points).map((p) => <li key={p}>{p}</li>)}</ul>}
                {e.roles && <ul className="jobs">{e.roles.map((r) => <li key={r.name.en}><b>{t(r.name)}</b><span>{t(r.date)}</span></li>)}</ul>}
                {e.proof && <button type="button" className="btn alt" onClick={() => open(e.proof)}><Icon n="zoom" />{t('proof')}</button>}
                <Todo items={e.todo} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Awards({ open }) {
  const t = useT();
  const shinobi = [['shinobi-org', 'orgCert'], ['shinobi-part', 'partCert']].map(([id, label]) => [certificates.find((c) => c.id === id), label]);
  const facts = [['organizer', 'ISIMS CPC'], ['date', t('dateShinobi')], ['roles', t('rolesValue')], ['result', t('fourth')]];
  const slots = award.slots.some((s) => personal[s.file]) || SHOW_PLACEHOLDERS;
  return (
    <section id="distinctions" data-nav="experiences" className="band">
      <div className="wrap">
        <h2>{t('awards')}</h2>
        <article className="shinobi">
          <div className="rank"><strong>{t('fourth')}</strong><span>Shinobi 2.0</span></div>
          <div className="info">
            <h3>Shinobi 2.0</h3>
            <p>{t('shinobiText')}</p>
            <dl>{facts.map(([k, v]) => <div key={k}><dt>{t(k)}</dt><dd>{v}</dd></div>)}</dl>
          </div>
          <div className="pair">{shinobi.map(([c, label]) => (
            <button type="button" key={c.id} onClick={() => open(c)} aria-label={`${t('open')} : ${t(c.title)}`}>
              <img src={preview(c)} alt="" loading="lazy" /><span><Icon n="zoom" />{t(label)}</span>
            </button>))}</div>
        </article>
        <article className="best">
          <div><h3><Icon n="star" />{award.title}</h3><p className="kind">{award.org}</p><p>{t(award.text)}</p></div>
          {slots && <div className="slots">{award.slots.map((s) => <Slot key={s.file} slot={s} open={open} />)}</div>}
        </article>
      </div>
    </section>
  );
}

export function Members({ open }) {
  const t = useT();
  return (
    <section id="adhesions" data-nav="experiences" className="band lilac">
      <div className="wrap">
        <h2>{t('members')}</h2>
        <div className="certs">
          {certificates.filter((c) => c.cat === 'member').map((c) => <CertCard key={c.file} c={c} open={open} />)}
        </div>
        <h3 className="sub">JCI Ksour Essef</h3>
        <p>{t({ fr: 'Membre depuis juin 2023.', en: 'Member since June 2023.' })}</p>
        <div className="slots">{memberSlots.map((s) => <Slot key={s.file} slot={s} open={open} />)}</div>
      </div>
    </section>
  );
}
