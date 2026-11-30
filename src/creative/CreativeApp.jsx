// "Addwize Creative": the alternate design at /creative/. Same content and artwork as the main page,
// in the Creative Giants design language (public/assets/creative.css). The main page is not changed.
import { ConceptBakery, ConceptClinic, ConceptRestaurant, ConceptTextiles } from '../components/Art.jsx';
import { Arrow, RevealHeading, WhatsAppIcon } from '../components/Bits.jsx';
import {
  CONSULT_URL, EMAIL, EMAIL_ADDRESS, INSTAGRAM, MAIN_ACTION, PHONE_DISPLAY, PHONE_TEL, WEB3FORMS_KEY,
  packages, reviews, services, steps, wa,
} from '../content.js';

const ext = { target: '_blank', rel: 'noopener' };
const pad = (n) => String(n + 1).padStart(2, '0');

function Header() {
  return (
    <header className="cg-header site-header">
      <div className="cg-header__bar bleed">
        <a className="cg-lockup" href="#top" aria-label="Addwize, back to top">
          <img src="../brand/addwize-icon.svg" alt="" width="32" height="32" />
          <p className="eyebrow" style={{ color: 'var(--ink)' }}>Addwize<span> Advertising — Kannur</span></p>
        </a>
        <div className="cg-header__actions">
          <a className="pill pill--ghost" href={CONSULT_URL} {...ext}>Free consultation</a>
          <button className="pill nav-toggle" type="button" aria-expanded="false" aria-controls="nav-panel">Menu</button>
        </div>
      </div>
      <nav className="nav-panel" id="nav-panel" aria-label="Main" hidden>
        <a href="#services">Services</a>
        <a href="#approach">Approach</a>
        <a href="#process">Process</a>
        <a href="#reviews">Reviews</a>
        <a href="#packages">Packages</a>
        <a href="#contact">Contact</a>
        <a className="pill" href={CONSULT_URL} {...ext}><WhatsAppIcon />{MAIN_ACTION}</a>
      </nav>
    </header>
  );
}

const band = [
  { Art: ConceptBakery, tag: 'Feed post' },
  { Art: ConceptTextiles, tag: 'Story' },
  { Art: ConceptRestaurant, tag: 'Reel cover' },
  { Art: ConceptClinic, tag: 'Ad' },
];

function Hero() {
  return (
    <section className="cg-hero hero" aria-labelledby="hero-h">
      <div className="cg-hero__head bleed">
        <div style={{ display: 'grid', gap: 'var(--s-32)' }}>
          <p className="eyebrow">Creative advertising studio · Kerala</p>
          <RevealHeading as="h1" id="hero-h" className="display" lines={['Ads people', 'remember.']} />
        </div>
        <div className="cg-hero__side ae-rise" style={{ '--i': 3 }}>
          <p className="subheading">Posters, reels and campaigns on Instagram, Facebook and Google, made for businesses across Kerala.</p>
          <div className="btn-row">
            <a className="pill" href={CONSULT_URL} {...ext}><WhatsAppIcon />{MAIN_ACTION}</a>
          </div>
        </div>
      </div>
      <div className="cg-band" data-rise-group>
        {band.map(({ Art, tag }, i) => (
          <figure className="ae-rise" style={{ '--i': i }} key={tag}>
            <Art />
            <figcaption><span className="tag">{tag}</span></figcaption>
          </figure>
        ))}
      </div>
      <div className="cg-band__meta bleed">
        <p className="body-sm">Concept work drawn by Addwize for this page: a bakery, a textile shop, a restaurant and a clinic.</p>
        <a className="body-sm tlink" href="#contact">Brief us</a>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section bleed" id="services" aria-labelledby="services-h">
      <div className="title-block">
        <p className="eyebrow">Services</p>
        <RevealHeading id="services-h" className="heading" lines={['Four ways to be found,', 'one studio behind them.']} />
      </div>
      <ol className="cg-index">
        {services.slice(0, 4).map((s, i) => (
          <li key={s.key} className="ae-rise" style={{ '--i': i }}>
            <span className="num" aria-hidden="true">{pad(i)}</span>
            <h3 className="subheading">{s.name}</h3>
            <p className="body-sm">{s.line}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Approach() {
  return (
    <section className="field-dark cg-statement bleed" id="approach" aria-labelledby="approach-h">
      <p className="eyebrow" style={{ marginBottom: 'var(--s-48)' }}>How we think</p>
      <RevealHeading id="approach-h" className="display" lines={['Wisdom of data.', 'Wit of creative.']} />
      <div className="cg-statement__foot">
        <span className="tag tag--signal">Based in Kannur, Kerala</span>
        <p className="subheading">We study your market first, then make work that looks like your business, not a template. Every campaign ends with a report of what it brought in.</p>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section bleed" id="process" aria-labelledby="process-h">
      <div className="title-block">
        <p className="eyebrow">Process</p>
        <RevealHeading id="process-h" className="heading" lines={['From your shop', 'to their feed, in three steps.']} />
      </div>
      <ol className="cg-steps" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {steps.map((s, i) => (
          <li key={s.title} className={`cg-step ae-rise${i === 1 ? ' cg-step--accent' : ''}`} style={{ '--i': i }}>
            <span className="num" aria-hidden="true">{pad(i)}</span>
            <h3 className="heading-sm">{s.title}</h3>
            <p className="body-sm">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Reviews() {
  return (
    <section className="section bleed rule" id="reviews" aria-labelledby="reviews-h">
      <div className="title-block">
        <p className="eyebrow">Reviews</p>
        <RevealHeading id="reviews-h" className="heading" lines={['What owners tell us.']} />
      </div>
      <div className="cg-quotes">
        {reviews.slice(0, 4).map((r, i) => (
          <figure className="cg-quote ae-rise" style={{ '--i': i % 2 }} key={r.text}>
            <blockquote>“{r.text}”</blockquote>
            <figcaption>
              <span className="body-sm" style={{ color: 'var(--ink)' }}>{r.name}, {r.business}</span>
              {r.sample && <span className="tag">Sample review</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Packages() {
  return (
    <section className="section bleed" id="packages" aria-labelledby="packages-h">
      <div className="title-block">
        <p className="eyebrow">Packages</p>
        <RevealHeading id="packages-h" className="heading" lines={['Clear prices,', 'when you are ready.']} />
      </div>
      <div className="cg-plans">
        {packages.map((p, i) => (
          <article className="cg-plan ae-rise" style={{ '--i': i }} key={p.name}>
            <h3 className="subheading">{p.name}</h3>
            <p className="body-sm">{p.for}</p>
            <p className="price">{p.price}</p>
            <ul>{p.lines.map((l) => <li key={l}>{l}</li>)}</ul>
            <a className="tlink" href={wa(`Hi Addwize, I would like to ask about the ${p.name}.`)} {...ext}>Ask about {p.name}</a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const live = Boolean(WEB3FORMS_KEY);
  return (
    <section className="section bleed rule" id="contact" aria-labelledby="contact-h">
      <div className="cg-contact">
        <div>
          <p className="eyebrow" style={{ marginBottom: 'var(--s-32)' }}>Contact</p>
          <RevealHeading id="contact-h" className="heading" lines={['Tell us about', 'your business.']} />
          <p className="subheading muted" style={{ marginTop: 'var(--s-24)' }}>We reply by email or WhatsApp within a day.</p>
          <ul className="cg-lines">
            <li><a href={CONSULT_URL} {...ext}><span className="eyebrow">WhatsApp</span>{PHONE_DISPLAY}</a></li>
            <li><a href={PHONE_TEL}><span className="eyebrow">Call</span>{PHONE_DISPLAY}</a></li>
            <li><a href={EMAIL}><span className="eyebrow">Email</span>{EMAIL_ADDRESS}</a></li>
            <li><a href={INSTAGRAM} {...ext}><span className="eyebrow">Instagram</span>@addwize.ads</a></li>
          </ul>
        </div>
        <form
          className="form"
          data-enquiry
          action={live ? 'https://api.web3forms.com/submit' : `mailto:${EMAIL_ADDRESS}`}
          method="post"
          encType={live ? undefined : 'text/plain'}
          data-endpoint={live ? 'https://api.web3forms.com/submit' : ''}
          data-sent="Thank you. We will reply within a day."
          noValidate
        >
          {live && <input type="hidden" name="access_key" value={WEB3FORMS_KEY} />}
          {live && <input type="hidden" name="subject" value="New enquiry from the Addwize website" />}
          {live && <input type="checkbox" name="botcheck" className="sr-only" tabIndex={-1} aria-hidden="true" />}
          <div className="field"><label htmlFor="f-name">Your name</label>
            <input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
            <p className="field__error" id="f-name-err" hidden>Write your name.</p></div>
          <div className="field"><label htmlFor="f-business">Business name</label>
            <input id="f-business" name="business" type="text" autoComplete="organization" /></div>
          <div className="field"><label htmlFor="f-phone">Phone or WhatsApp</label>
            <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required aria-describedby="f-phone-err" />
            <p className="field__error" id="f-phone-err" hidden>Write a number we can call or message.</p></div>
          <div className="field"><label htmlFor="f-email">Email (optional)</label>
            <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" aria-describedby="f-email-err" />
            <p className="field__error" id="f-email-err" hidden>Write an email address with an @, like name@gmail.com.</p></div>
          <div className="field field--full"><label htmlFor="f-service">What do you need?</label>
            <select id="f-service" name="service" defaultValue="Not sure yet">
              <option>Not sure yet</option><option>Social media ads</option><option>Google Ads</option><option>SEO</option><option>Website</option>
            </select></div>
          <div className="field field--full"><label htmlFor="f-message">What do you want to grow?</label>
            <textarea id="f-message" name="message" rows="3" required aria-describedby="f-message-err"></textarea>
            <p className="field__error" id="f-message-err" hidden>Write a line about your business or goal.</p></div>
          <div className="btn-row"><button className="pill" type="submit">Send my enquiry<Arrow /></button></div>
          <p className="form__status" role="status" data-form-status></p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="cg-footer bleed" aria-labelledby="close-h">
      <div className="cg-footer__cta">
        <RevealHeading id="close-h" className="display" lines={["Let's make", 'something memorable.']} />
        <a className="pill" href={CONSULT_URL} {...ext}><WhatsAppIcon />{MAIN_ACTION}</a>
      </div>
      <div className="cg-footer__grid">
        <div style={{ display: 'grid', gap: 'var(--s-16)', alignContent: 'start' }}>
          <img src="../brand/addwize-logo-horizontal.svg" alt="Addwize" width="240" height="72" />
          <p className="body-sm">Creative advertising from Kannur, Kerala.</p>
        </div>
        <div><p className="eyebrow">Services</p><ul>
          <li><a href="#services">Social media</a></li><li><a href="#services">Google Ads</a></li>
          <li><a href="#services">SEO</a></li><li><a href="#services">Websites</a></li>
        </ul></div>
        <div><p className="eyebrow">Studio</p><ul>
          <li><a href="#approach">Approach</a></li><li><a href="#process">Process</a></li>
          <li><a href="#reviews">Reviews</a></li><li><a href="#packages">Packages</a></li>
        </ul></div>
        <div><p className="eyebrow">Contact</p><ul>
          <li><a href={CONSULT_URL} {...ext}>WhatsApp</a></li><li><a href={PHONE_TEL}>Call us</a></li>
          <li><a href={EMAIL}>Email us</a></li><li><a href={INSTAGRAM} {...ext}>Instagram</a></li>
        </ul></div>
      </div>
      <div className="cg-footer__legal">
        <span className="body-sm">&copy; 2026 Addwize Advertising Pvt Ltd</span>
        <span className="body-sm">All artwork on this page is drawn by Addwize. <a className="tlink" href="../">See the main design</a></span>
      </div>
    </footer>
  );
}

export default function CreativeApp() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <span id="top" />
        <Hero />
        <Services />
        <Approach />
        <Process />
        <Reviews />
        <Packages />
        <Contact />
      </main>
      <Footer />
      <nav className="actionbar" aria-label="Quick action">
        <a className="pill" href={CONSULT_URL} {...ext}><WhatsAppIcon />{MAIN_ACTION}</a>
      </nav>
    </>
  );
}
