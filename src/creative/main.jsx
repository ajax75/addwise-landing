// Development only (npm run dev, then open /creative/). The build prerenders this page to static HTML.
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import CreativeApp from './CreativeApp.jsx';

const root = document.getElementById('root');
flushSync(() => createRoot(root).render(<CreativeApp />));
root.replaceWith(...root.childNodes);

const s = document.createElement('script');
s.type = 'module';
s.src = '../site.js';
document.body.appendChild(s);
