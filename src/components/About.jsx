import { useT } from '../lib.jsx';
import { profile, skills } from '../data/profile.js';
import { Spark } from './Bits.jsx';

export function About() {
  const t = useT();
  return (
    <section id="a-propos" className="band">
      <div className="wrap about">
        <div className="page">
          <h2>{t('about')}</h2>
          {t(profile.about).map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="side">
          <div className="edu"><h3>{t('education')}</h3><p><b>{t(profile.education.title)}</b></p><p>{t(profile.education.school)}</p></div>
          <h3>{t('interests')}</h3>
          <ul className="stickers">{t(profile.interests).map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  const t = useT();
  return (
    <section id="competences" className="band lilac">
      <div className="wrap">
        <h2>{t('skills')} <Spark /></h2>
        <dl className="skills">
          {skills.map((g) => <div key={g.fr}><dt>{t(g)}</dt><dd><ul className="tags">{g.items.map((i) => <li key={t(i)}>{t(i)}</li>)}</ul></dd></div>)}
        </dl>
      </div>
    </section>
  );
}
