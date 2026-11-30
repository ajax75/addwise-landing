import { Arrow, Logo } from './Bits.jsx';
import { CONSULT_URL, MAIN_ACTION } from '../content.js';

const links = [
  ['#work', 'Work'],
  ['#services', 'Services'],
  ['#process', 'Process'],
  ['#packages', 'Packages'],
  ['#contact', 'Contact'],
];

// Logo left, the links in a floating white pill, the one primary action right. Phones get a menu button.
export default function Nav() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="wrap ae-nav">
        <Logo />
        <nav aria-label="Main">
          <ul className="ae-nav__pill">
            {links.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}
          </ul>
        </nav>
        <a className="ae-btn ae-btn--primary" href={CONSULT_URL} target="_blank" rel="noopener">{MAIN_ACTION}<Arrow /></a>
        <button className="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-panel" aria-label="Open menu">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7h14M3 13h14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>
        </button>
      </div>
      <nav className="nav-panel" id="nav-panel" aria-label="Menu" hidden>
        {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        <a className="ae-btn ae-btn--primary" href={CONSULT_URL} target="_blank" rel="noopener">{MAIN_ACTION}<Arrow /></a>
      </nav>
    </header>
  );
}
