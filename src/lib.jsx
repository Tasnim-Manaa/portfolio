import { createContext, useContext } from 'react';
import { ui } from './data/ui.js';

export const Lang = createContext('fr');

// t('clé') lit ui.js ; t({ fr, en }) choisit la langue ; un texte simple passe tel quel.
export function useT() {
  const lang = useContext(Lang);
  return (v) => {
    const x = typeof v === 'string' && v in ui ? ui[v] : v;
    return x && typeof x === 'object' && !Array.isArray(x) && 'fr' in x ? x[lang] : x;
  };
}

// Tout fichier déposé dans src/assets/personal/ est trouvé par son nom.
const files = import.meta.glob('./assets/personal/*.{jpg,jpeg,png,webp,pdf,JPG,JPEG,PNG}', { eager: true, query: '?url', import: 'default' });
export const personal = Object.fromEntries(Object.entries(files).map(([p, url]) => [p.split('/').pop().replace(/\.\w+$/, ''), url]));

const base = import.meta.env.BASE_URL;
export const preview = (c) => `${base}certificates/previews/${c.file}.webp`;
export const original = (c) => (import.meta.env.MODE === 'apercu' ? null : `${base}certificates/originals/${c.original}`);

export const projectShot = (p, s) => `${base}projects/${p.folder}/${s.file}.webp`;

export const reportUrl = (f) => (import.meta.env.MODE === 'apercu' ? null : `${base}reports/${f}`);

export const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* stockage indisponible */ } },
};
