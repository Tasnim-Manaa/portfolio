import { useState } from 'react';
import { useT } from '../lib.jsx';
import { ui } from '../data/ui.js';
import { profile } from '../data/profile.js';
import { CvButton } from './Hero.jsx';
import { Icon, Spark } from './Bits.jsx';

export default function Contact() {
  const t = useT();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { /* l'adresse reste affichée */ }
  };
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <Spark />
        <h2>{t('contact')}</h2>
        <p>{t('contactText')}</p>
        <p className="mail">{profile.email}</p>
        <div className="acts">
          <a className="btn" href={`mailto:${profile.email}`}><Icon n="mail" />{t('write')}</a>
          <button type="button" className="btn alt" onClick={copy}><span aria-live="polite">{t(copied ? 'copied' : 'copy')}</span></button>
          <a className="btn alt" href={profile.linkedin}><Icon n="linkedin" />LinkedIn</a>
          <a className="btn alt" href={profile.github}><Icon n="github" />GitHub</a>
          <CvButton />
        </div>
        <footer>
          <span>© 2026 {profile.name}, {t('country')}</span>
          <nav aria-label="Footer">{ui.nav.slice(0, -1).map(([id, l]) => <a key={id} href={`#${id}`}>{t(l)}</a>)}</nav>
        </footer>
      </div>
    </section>
  );
}
