import { Arrow, Logo, RevealHeading, WhatsAppIcon } from './Bits.jsx';
import { CONSULT_URL, EMAIL, INSTAGRAM, MAIN_ACTION, PHONE_TEL } from '../content.js';

// The close and the footer in one inverse top-arc block.
export function Closing() {
  return (
    <footer className="closing ae-inverse" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta">
          <div style={{ display: 'grid', gap: 'var(--space-24)' }}>
            <RevealHeading id="close-h" className="ae-display-xl" lines={["Let's make", { text: 'something', className: 'accent' }, 'memorable']} />
            <p className="ae-subheading">Message us on WhatsApp or give us a call. The first consultation is free.</p>
          </div>
          <a className="ae-btn ae-btn--primary" href={CONSULT_URL} target="_blank" rel="noopener"><WhatsAppIcon />{MAIN_ACTION}<Arrow /></a>
        </div>
        <div className="footer-grid">
          <div style={{ display: 'grid', gap: 'var(--space-16)', alignContent: 'start' }}>
            <Logo variant="reversed" className="footer-logo" height={96} />
            <p className="ae-label">Creative advertising from Kannur, Kerala.</p>
          </div>
          <div><h3>Services</h3><ul>
            <li><a href="#services">Social media</a></li>
            <li><a href="#services">Google Ads</a></li>
            <li><a href="#services">SEO</a></li>
            <li><a href="#services">Websites</a></li>
          </ul></div>
          <div><h3>Studio</h3><ul>
            <li><a href="#work">Work</a></li>
            <li><a href="#process">Process</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="#packages">Packages</a></li>
          </ul></div>
          <div><h3>Contact</h3><ul>
            <li><a href={CONSULT_URL} target="_blank" rel="noopener">WhatsApp</a></li>
            <li><a href={PHONE_TEL}>Call us</a></li>
            <li><a href={EMAIL}>Email us</a></li>
            <li><a href={INSTAGRAM} target="_blank" rel="noopener">Instagram</a></li>
          </ul></div>
        </div>
        <div className="footer-legal">
          <span className="ae-label">&copy; 2026 Addwize Advertising Pvt Ltd</span>
          <span className="ae-label">Placeholder photos from Wikimedia Commons by Bhaiyaji Smile 123, Vis M, screaming_monkey, AuliRaha and Bhuvana Meenakshi (CC BY / CC BY-SA). Full credits in photos/CREDITS.txt.</span>
        </div>
      </div>
    </footer>
  );
}

export function ActionBar() {
  return (
    <nav className="actionbar" aria-label="Quick action">
      <a className="ae-btn ae-btn--primary" href={CONSULT_URL} target="_blank" rel="noopener"><WhatsAppIcon />{MAIN_ACTION}</a>
    </nav>
  );
}
