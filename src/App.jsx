import { useEffect, useState } from 'react';
import { Lang, store } from './lib.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import { About, Skills } from './components/About.jsx';
import Projects from './components/Projects.jsx';
import { Experience, Awards, Members } from './components/Journey.jsx';
import { Certifications, Viewer } from './components/Certificates.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  const [lang, setLang] = useState(() => (store.get('lang') === 'en' ? 'en' : 'fr'));
  const [theme, setTheme] = useState(() => store.get('theme') || document.documentElement.dataset.theme || 'light');
  const [shown, setShown] = useState(null); // certificat ou photo ouverte en grand

  useEffect(() => { document.documentElement.lang = lang; store.set('lang', lang); }, [lang]);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const toggleTheme = () => { const n = theme === 'dark' ? 'light' : 'dark'; setTheme(n); store.set('theme', n); };

  return (
    <Lang.Provider value={lang}>
      <Header lang={lang} setLang={setLang} theme={theme} toggleTheme={toggleTheme} />
      <main id="contenu">
        <Hero />
        <About />
        <Skills />
        <Projects open={setShown} />
        <Experience open={setShown} />
        <Awards open={setShown} />
        <Members open={setShown} />
        <Certifications open={setShown} />
        <Contact />
      </main>
      <Viewer item={shown} close={() => setShown(null)} />
    </Lang.Provider>
  );
}
