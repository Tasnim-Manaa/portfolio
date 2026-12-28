import { useEffect, useState } from 'react';
import { useT } from '../lib.jsx';
import { ui } from '../data/ui.js';
import { profile } from '../data/profile.js';
import { Icon } from './Bits.jsx';

export default function Header({ lang, setLang, theme, toggleTheme }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState('accueil');

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setHere(e.target.dataset.nav || e.target.id)), { rootMargin: '-30% 0px -65% 0px' });
    document.querySelectorAll('main > section[id]').forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header>
      <a className="skip" href="#contenu">{t('skip')}</a>
      <div className="bar" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
        <span className="dots" aria-hidden="true"><i /><i /><i /></span>
        <a className="brand" href="#accueil">{profile.name}</a>
        <nav id="menu" className={open ? 'open' : ''} aria-label={t('menu')}>
          {ui.nav.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={here === id ? 'true' : undefined} onClick={() => setOpen(false)}>{t(label)}</a>)}
        </nav>
        <div className="lang" role="group" aria-label="Langue / Language">
          {['fr', 'en'].map((l) => <button key={l} type="button" aria-pressed={lang === l} aria-label={l === 'fr' ? 'Français' : 'English'} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}
        </div>
        <button type="button" className="round" onClick={toggleTheme} aria-label={t(theme === 'dark' ? 'light' : 'dark')}><Icon n={theme === 'dark' ? 'sun' : 'moon'} /></button>
        <button type="button" className="round burger" aria-expanded={open} aria-controls="menu" aria-label={t('menu')} onClick={() => setOpen(!open)}><Icon n={open ? 'close' : 'menu'} /></button>
      </div>
    </header>
  );
}
