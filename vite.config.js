import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' : le site marche sur Vercel, Netlify et GitHub Pages sans réglage.
export default defineConfig({ base: './', plugins: [react()] });
