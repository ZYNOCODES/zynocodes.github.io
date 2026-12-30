import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/funnel-display/index.css';
import '@fontsource-variable/instrument-sans/index.css';
import './index.css';
import App from './App.jsx';
import { enableOverlay } from './lib/hooks.js';
import { match } from './lib/routes.js';
import { meta } from './lib/meta.js';

const root = document.getElementById('root');
const built = root.firstElementChild !== null;
const start = location.pathname;
const page = match(start);
if (page.type === 'home') enableOverlay();
// A sheet that was reloaded is a full page. Going back from it has to load the home page again.
else addEventListener('popstate', () => { if (location.pathname !== start) location.reload(); });

const app = <StrictMode><App page={page} /></StrictMode>;
if (built) hydrateRoot(root, app);
else { document.title = meta(page).title; createRoot(root).render(app); }
