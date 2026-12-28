import { useState } from 'react';
import { personal, useT } from '../lib.jsx';
import { goals, learning, profile } from '../data/profile.js';
import { SHOW_PLACEHOLDERS } from '../config.js';
import workspace from '../assets/workspace.webp';
import { Bow, Icon, Spark } from './Bits.jsx';

export function CvButton() {
  const t = useT();
  return personal.cv
    ? <a className="btn alt" href={personal.cv} download="CV-Tasnim-Manaa.pdf"><Icon n="down" />{t('cv')}</a>
    : SHOW_PLACEHOLDERS ? <span className="btn off"><Icon n="down" />{t('cvSoon')}</span> : null;
}

function Player() {
  const t = useT();
  const [on, setOn] = useState(false);
  return (
    <aside className={`card player ${on ? 'on' : ''}`}>
      <h2>{t('player')}</h2>
      <div className="deck">
        <div className="eq" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div><b>{t('track')}</b><small>{t('playerNote')}</small></div>
        <button type="button" className="round fill" onClick={() => setOn(!on)} aria-label={t(on ? 'pause' : 'play')}>
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={on ? 'M7 5h4v14H7zM13 5h4v14h-4z' : 'M8 4.500v15l12-7.500z'} /></svg>
        </button>
      </div>
      <div className="track" aria-hidden="true"><i /></div>
    </aside>
  );
}

export default function Hero() {
  const t = useT();
  return (
    <section id="accueil" className="hero">
      <svg className="cloud c1" viewBox="0 0 200 90" aria-hidden="true"><path d="M20 90a30 30 0 0 1 8-59 42 42 0 0 1 76-12 34 34 0 0 1 56 22 26 26 0 0 1 14 49z" /></svg>
      <svg className="cloud c2" viewBox="0 0 200 90" aria-hidden="true"><path d="M20 90a30 30 0 0 1 8-59 42 42 0 0 1 76-12 34 34 0 0 1 56 22 26 26 0 0 1 14 49z" /></svg>
      <div className="wrap top">
        <div className="note">
          <Bow />
          <h1><span>{t('hello')}</span> {profile.first}</h1>
          <p className="role">{t(profile.role)}</p>
          <p>{t(profile.intro)}</p>
          <ul className="tags">{t(profile.focus).map((x) => <li key={x}>{x}</li>)}</ul>
          <div className="acts">
            <a className="btn" href="#projets">{t('seeProjects')}<Icon n="arrow" /></a>
            <CvButton />
            <a className="round" href={profile.github} aria-label="GitHub"><Icon n="github" /></a>
            <a className="round" href={profile.linkedin} aria-label="LinkedIn"><Icon n="linkedin" /></a>
          </div>
        </div>
        <div className="scene"><img src={workspace} width="1272" height="840" alt={t('sceneAlt')} fetchPriority="high" /><Spark className="s1" /><Spark className="s2" /></div>
      </div>
      <div className="wrap desk">
        <aside className="sticky"><h2>{t('goals')}</h2><ul>{t(goals).map((g) => <li key={g}>{g}</li>)}</ul></aside>
        <aside className="card learn">
          <h2>{t('learning')}</h2>
          <p>{t('journey')}</p>
          <ol>{learning.map((s) => <li key={s.fr} className={s.status}><span>{t(s)}</span><small>{t(s.status)}</small></li>)}</ol>
        </aside>
        <Player />
      </div>
    </section>
  );
}
