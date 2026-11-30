// Development only (npm run dev, then open /reel/). The build prerenders this page to static HTML.
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { base } from '../base.js';
import App from '../App.jsx';

base.root = '../';
const root = document.getElementById('root');
flushSync(() => createRoot(root).render(<App hero="reel" />));
root.replaceWith(...root.childNodes);

const s = document.createElement('script');
s.type = 'module';
s.src = '../site.js';
document.body.appendChild(s);
