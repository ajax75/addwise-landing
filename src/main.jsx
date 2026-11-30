// Development only: render the page, then start the page script on the rendered DOM.
// The production build is prerendered to static HTML (scripts/prerender.mjs) and ships no React runtime.
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import App from './App.jsx';

const root = document.getElementById('root');
flushSync(() => createRoot(root).render(<App />));
root.replaceWith(...root.childNodes);

const s = document.createElement('script');
s.type = 'module';
s.src = 'site.js';
document.body.appendChild(s);
