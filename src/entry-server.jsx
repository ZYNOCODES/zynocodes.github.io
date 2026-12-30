import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { match } from './lib/routes.js';

export { paths } from './lib/routes.js';
export { head, llms } from './lib/head.js';
export const render = (path) => renderToString(<StrictMode><App page={match(path)} /></StrictMode>);
