import { SHOW_PLACEHOLDERS } from '../config.js';
import { personal, projectShot, reportUrl, useT } from '../lib.jsx';
import { projects } from '../data/projects.js';
import { covers } from './Covers.jsx';
import { Icon, Todo } from './Bits.jsx';

// Capture cliquable, ouverte en grand.
function Shot({ p, s, open, label = true }) {
  const t = useT();
  const name = { fr: `${p.name} : ${s.fr}`, en: `${p.name}: ${s.en}` };
  return (
    <button type="button" onClick={() => open({ title: name, src: projectShot(p, s) })} aria-label={`${t('open')} : ${t(name)}`}>
      <img src={projectShot(p, s)} alt="" loading="lazy" />{label && <span>{t(s)}</span>}
    </button>
  );
}

function Flow({ p }) {
  const t = useT();
  const flow = p.steps || p.formula;
  return flow ? <ol className={p.formula ? 'flow sum' : 'flow'}>{t(flow).map((s) => <li key={s}>{s}</li>)}</ol> : null;
}

function Project({ p, open }) {
  const t = useT();
  const Cover = covers[p.cover];
  return (
    <article className="proj" id={`projet-${p.id}`}>
      <div className="cover">{p.image ? <Shot p={p} s={p.image} open={open} label={false} /> : personal[p.shot] ? <img src={personal[p.shot]} alt={t(p.name)} loading="lazy" /> : <Cover />}</div>
      <div className="body">
        <p className="kind">{t(p.kind)}</p>
        <h3>{t(p.name)}</h3>
        {p.text && <p>{t(p.text)}</p>}
        <Flow p={p} />
        {['problem', 'solution', 'role'].map((k) => p[k] && <div key={k}><h4>{t(k)}</h4><p>{t(p[k])}</p></div>)}
        {p.tech.length > 0 && <ul className="tags" aria-label={t('tech')}>{p.tech.map((x) => <li key={x}>{x}</li>)}</ul>}
        {(p.github || p.demo) && <div className="acts">
          {p.demo && <a className="btn" href={p.demo}>{t('demo')}<Icon n="out" /></a>}
          {p.github && <a className="btn alt" href={p.github}><Icon n="github" />{t('code')}</a>}
        </div>}
        {p.note && <p className="date">{t(p.note)}</p>}
        <Todo items={p.todo} />
      </div>
    </article>
  );
}

// Grande carte avec galerie de captures.
function Featured({ p, open }) {
  const t = useT();
  return (
    <article className={`feat ${p.id}`} id={`projet-${p.id}`}>
      <div className="head"><p className="kind">{t(p.kind)}</p><h3>{t(p.name)}</h3><p>{t(p.text)}</p><Flow p={p} /></div>
      <div className="shots">{p.shots.map((s) => <Shot key={s.file} p={p} s={s} open={open} />)}</div>
      {p.phones && <div className="shots phones">{p.phones.map((s) => <Shot key={s.file} p={p} s={s} open={open} />)}</div>}
      {p.note && <p className="date">{t(p.note)}</p>}
      {p.stats && <ul className="stats">{p.stats.map((s) => <li key={s.en}><b>{t(s.n)}</b><span>{t(s)}</span></li>)}</ul>}
      <div className="cols">
        <div>
          {['problem', 'solution', 'role', 'learned'].map((k) => p[k] && <div key={k}><h4>{t(k)}</h4><p>{t(p[k])}</p></div>)}
          {p.highlights && <div><h4>{t('highlights')}</h4><ul className="points">{t(p.highlights).map((f) => <li key={f}>{f}</li>)}</ul></div>}
        </div>
        <div>
          <div><h4>{t('features')}</h4><ul className="points">{t(p.features).map((f) => <li key={f}>{f}</li>)}</ul></div>
          {p.team && <div><h4>{t('team')}</h4><p>{p.team}</p></div>}
        </div>
      </div>
      {p.design && <section className="design">
        <h4>{t('design')}</h4>
        <p>{t(p.design.text)}</p>
        <div className="uml">{p.design.diagrams.map((s) => <Shot key={s.file} p={p} s={s} open={open} />)}</div>
        {reportUrl(p.design.report) && <a className="btn" href={reportUrl(p.design.report)} target="_blank" rel="noreferrer">{t('report')}<Icon n="out" /></a>}
      </section>}
      {p.tech.length > 0 && <ul className="tags" aria-label={t('tech')}>{p.tech.map((x) => <li key={t(x)}>{t(x)}</li>)}</ul>}
      {(p.github || p.demo) && <div className="acts">
        {p.demo && <a className="btn" href={p.demo}>{t('demo')}<Icon n="out" /></a>}
        {p.github && <a className="btn alt" href={p.github}><Icon n="github" />{t('code')}</a>}
      </div>}
      <Todo items={p.todo} />
    </article>
  );
}

export default function Projects({ open }) {
  const t = useT();
  return (
    <section id="projets" className="band">
      <div className="wrap">
        <h2>{t('projects')}</h2>
        <div className="projects">{projects.filter((p) => SHOW_PLACEHOLDERS || !p.draft).map((p) => (p.featured ? <Featured key={p.id} p={p} open={open} /> : <Project key={p.id} p={p} open={open} />))}</div>
      </div>
    </section>
  );
}
