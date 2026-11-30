import { Arrow, RevealHeading } from './Bits.jsx';
import { base } from '../base.js';
import { IconDesign, IconGoogle, IconPages, IconReel, IconSeo, IconSocial, IconWeb } from './Art.jsx';
import { CONSULT_URL, EMAIL, EMAIL_ADDRESS, INSTAGRAM, MAIN_ACTION, PHONE_DISPLAY, PHONE_TEL, WEB3FORMS_KEY, instaPosts, packages, reviews, services, steps, wa } from '../content.js';

// PLACEHOLDER pins: business types and Kannur areas only. Swap in real clients (with their OK) later.
const pins = [
  { label: 'Bakery · Thana', x: '30%', y: '22%' },
  { label: 'Textile shop · Fort Road', x: '68%', y: '40%' },
  { label: 'Dental clinic · Talap', x: '22%', y: '62%' },
  { label: 'Restaurant · Payyambalam', x: '78%', y: '14%' },
  { label: 'Driving school · Caltex', x: '56%', y: '82%' },
];

// A faint, stylised street map of Kannur (not to scale): sea to the west, a few main roads, a grid.
function KannurMap() {
  return (
    <svg className="hero__map" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <path className="hero__map-sea" d="M0 0 H150 C120 90 170 160 130 250 C95 330 150 420 115 510 C95 580 130 650 110 700 H0 Z" />
      <g className="hero__map-grid">
        <path d="M300 0 V700 M520 0 V700 M740 0 V700 M960 0 V700 M0 140 H1200 M0 320 H1200 M0 500 H1200" />
      </g>
      <g className="hero__map-road">
        <path d="M150 120 C360 150 520 100 760 140 S1060 170 1200 150" />
        <path d="M130 300 C350 290 520 340 760 320 S1040 280 1200 300" />
        <path d="M120 520 C360 500 560 550 780 530 S1040 500 1200 520" />
        <path d="M420 0 C440 180 400 420 430 700" />
        <path d="M860 0 C840 200 880 440 850 700" />
      </g>
      <path className="hero__map-highway" d="M180 700 L560 430 L900 260 L1200 90" />
    </svg>
  );
}

// Hero: the creative promise first. No prices here; packages sit further down the page.
// variant 'map' (main page): Kannur street map with client pins. variant 'reel' (/reel/): the earlier photo hero.
// variant 'feed' (/feed/): a fanned stack of real Instagram posts.
export function Hero({ variant = 'map' }) {
  const map = variant === 'map';
  return (
    <section className={map ? 'hero hero--map' : `hero hero--${variant}`} aria-labelledby="hero-h">
      {map && <KannurMap />}
      <div className="wrap hero__grid">
        <div className="hero__text">
          <p className="ae-label ae-rise" style={{ '--i': 0 }}>Addwize · Creative advertising studio · Kannur, Kerala</p>
          <RevealHeading as="h1" id="hero-h" className="ae-display-xl" lines={['End boring', { text: 'marketing.', className: 'accent' }]} />
          <p className="hero__lead ae-rise" style={{ '--i': 3 }}>
            We pair the <b>wisdom of data</b> with the <b>wit of stand-out creative</b>: posters, reels and campaigns that get Kerala businesses noticed, remembered and chosen.
          </p>
          <div className="btn-row ae-rise" style={{ '--i': 4 }}>
            <a className="ae-btn ae-btn--primary" href={CONSULT_URL} target="_blank" rel="noopener">{MAIN_ACTION}<Arrow /></a>
            <a className="ae-btn ae-btn--ghost" href="#work">See what we make</a>
          </div>
          <div className="hero__tags ae-rise" style={{ '--i': 5 }}>
            <span className="ae-tag ae-tag--card"><span className="ae-dot" />Instagram and Facebook</span>
            <span className="ae-tag ae-tag--card">Google Ads</span>
            <span className="ae-tag ae-tag--card">SEO</span>
            <span className="ae-tag ae-tag--card">Websites</span>
          </div>
        </div>
        {variant === 'feed' ? <FeedStack /> : map ? (
        /* map stage: pins sit here; the street map itself fills the whole hero behind the text */
        <div className="hero__stage" aria-hidden="true">
          {pins.map((p, i) => (
            <span key={p.label} className="hero__pin" style={{ left: p.x, top: p.y, '--d': `${i * -2.4}s` }}>
              <span className="hero__pin-label">{p.label}</span>
              <span className="hero__pin-dot" />
            </span>
          ))}
        </div>
        ) : (
        /* placeholder photo (public/photos/CREDITS.txt): replace with a photo of a real client or the team */
        <div className="hero__art hero__art--photo" data-rise-group>
          <img className="hero__photo ae-rise" style={{ '--i': 0 }} src={`${base.root}photos/hero.jpg`} alt="Two shopkeepers unfolding fabric in a cloth shop" width="1280" height="960" fetchpriority="high" />
          <span className="hero__chip hero__chip--a ae-rise" style={{ '--i': 3 }}><span className="ae-dot" />Sponsored</span>
          <span className="hero__chip hero__chip--b ae-rise" style={{ '--i': 4 }}>♥ 2.4k</span>
          <span className="hero__chip hero__chip--c ae-rise" style={{ '--i': 5 }}>Reel · 0:15</span>
        </div>
        )}
      </div>
    </section>
  );
}

// Fanned stack of Instagram embeds. CSS only: a radio per post; the checked one comes to the front.
// Tapping a card behind (or a dot) brings it forward; the front card is the live Instagram embed.
function FeedStack() {
  return (
    <div className="feed ae-rise" style={{ '--i': 2 }}>
      {instaPosts.map((p, i) => (
        <input key={p.code} className="feed__radio" type="radio" name="feed" id={`feed-${i}`} defaultChecked={i === 0} aria-label={`Show post ${i + 1} of ${instaPosts.length}`} />
      ))}
      <div className="feed__cards">
        {instaPosts.map((p, i) => (
          <div key={p.code} className={`feed__card feed__card--${i}`}>
            <iframe src={`https://www.instagram.com/${p.kind}/${p.code}/embed/`} title={`Addwize on Instagram: ${p.kind === 'reel' ? 'reel' : 'post'} ${i + 1}`} scrolling="no" allowtransparency="true" />
            <label className="feed__bring" htmlFor={`feed-${i}`} aria-hidden="true" />
          </div>
        ))}
      </div>
      <div className="feed__dots">
        {instaPosts.map((p, i) => <label key={p.code} className="feed__dot" htmlFor={`feed-${i}`}><span className="sr-only">Post {i + 1}</span></label>)}
      </div>
    </div>
  );
}

// placeholder photos (public/photos/CREDITS.txt) with the ad copy set on top, as the finished ad would look
const work = [
  { img: 'bakery', lines: ['Fresh from', '6 AM'], note: 'Puffs, buns and tea cake. Every morning.', title: 'Morning feed post', who: 'Bakery', kind: 'Instagram post', alt: 'Puffs, cutlets and buns on a Kerala bakery counter', w: 1280, h: 960 },
  { img: 'textiles', lines: ['Onam', 'collection'], note: 'New arrivals', title: 'Onam story', who: 'Textile shop', kind: 'Story ad', alt: 'Bright sarees folded on glass shop shelves', w: 1280, h: 850 },
  { img: 'clinic', lines: ['Book in', 'one tap'], note: 'Book now', title: 'Appointment ad', who: 'Clinic', kind: 'Facebook ad', alt: 'A dentist examining a patient in a bright clinic', w: 1080, h: 1440, pos: 'center 12%' },
  { img: 'restaurant', lines: ['Sadya', 'this Sunday'], note: 'Reel · 0:15', title: 'Weekend reel cover', who: 'Restaurant', kind: 'Reel', alt: 'A Kerala sadya served on a banana leaf', w: 1500, h: 1482 },
];

// Work: a top-arc white panel rising from the hero, holding a bento of creative concepts.
export function Work() {
  return (
    <section className="arc-panel" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <div className="section-head section-head--split">
          <RevealHeading id="work-h" lines={['Made to', 'be noticed']} />
          <p className="ae-subheading">Every campaign starts with the creative: a poster, story or reel made for your offer, your town and the people you want walking in.</p>
        </div>
        <div className="work-grid">
          {work.map(({ img, lines, note, alt, w, h, pos, title, who, kind }, i) => (
            <figure className="work ae-rise" style={{ '--i': i % 2 }} key={title}>
              <div className="work__art work__art--photo">
                <img src={`${base.root}photos/${img}.jpg`} alt={alt} width={w} height={h} loading="lazy" style={pos ? { objectPosition: pos } : undefined} />
                <div className="work__ad" aria-hidden="true">
                  <span className="work__kind">{kind}</span>
                  <p className="work__head">{lines[0]}<br /><span>{lines[1]}</span></p>
                  <span className="work__note">{note}</span>
                </div>
              </div>
              <figcaption><b>{title}</b><span className="ae-label">{kind} · {who}</span></figcaption>
            </figure>
          ))}
        </div>
        <p className="ae-label work-note">Concept pieces to show our style, shown on placeholder photos. See live client work on <a href={INSTAGRAM} target="_blank" rel="noopener">Instagram @addwize.ads</a>.</p>
      </div>
    </section>
  );
}

const icons = { social: IconSocial, google: IconGoogle, seo: IconSeo, web: IconWeb, design: IconDesign, reels: IconReel, pages: IconPages };

export function Services() {
  return (
    <section className="section arc-panel-end" id="services" aria-labelledby="services-h" style={{ background: 'var(--card)', paddingTop: 0 }}>
      <div className="wrap">
        <div className="section-head section-head--split">
          <RevealHeading id="services-h" lines={['One team,', 'seven ways in']} />
          <p className="ae-subheading">Ads, search and websites under one roof, so your posters, your Google listing and your site all sound like the same business.</p>
        </div>
        {/* each row opens on hover, or on tap/keyboard focus, to show the full description */}
        <ul className="svc-list">
          {services.map((s, i) => {
            const I = icons[s.key];
            return (
              <li className="svc ae-rise" style={{ '--i': i }} key={s.key} tabIndex={0}>
                <div className="svc__row">
                  <span className="ae-label">0{i + 1}</span>
                  <h3 className="ae-heading">{s.name}</h3>
                  <p className="ae-body ae-muted">{s.line}</p>
                  <span className="svc__toggle" aria-hidden="true"><I /></span>
                </div>
                <div className="svc__more">
                  <div className="svc__more-inner">
                    <p className="svc__detail">{s.detail}</p>
                    <div>
                      <p className="ae-label">What's included</p>
                      <ul className="svc__incl">{s.includes.map((x) => <li key={x}>{x}</li>)}</ul>
                    </div>
                    <div className="svc__fit">
                      <p className="ae-label">Pricing</p>
                      <p className="ae-body">{s.fits}</p>
                      <a className="svc__ask" href={wa(`Hi Addwize, I would like to know more about ${s.name}.`)} target="_blank" rel="noopener">Ask about this<Arrow /></a>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

// Statement: the brand line on a full-width inverse band.
export function Approach() {
  return (
    <section className="statement ae-inverse" id="approach" aria-labelledby="approach-h">
      <div className="wrap statement__grid">
        <div>
          <p className="ae-label" style={{ marginBottom: 'var(--space-24)' }}>Why Addwize</p>
          <RevealHeading id="approach-h" lines={['Wisdom of data.', { text: 'Wit of creative.', className: 'accent' }]} />
        </div>
        <p className="ae-body ae-muted ae-rise">We started Addwize to end boring marketing. Every brand online is shouting, and few say anything you remember. So we plan from data and make work that people feel, remember and act on.</p>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section" id="process" aria-labelledby="process-h">
      <div className="wrap">
        <div className="section-head section-head--split">
          <RevealHeading id="process-h" lines={['How a', 'campaign runs']} />
          <p className="ae-subheading">The same three steps, whether it is one week of ads or a full month.</p>
        </div>
        <ol className="grid-3" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {steps.map((s, i) => (
            <li className={`ae-card step ae-rise${i === 2 ? ' ae-card--inverse' : ''}`} style={{ '--i': i }} key={s.title}>
              <span className="step__num" aria-hidden="true">0{i + 1}</span>
              <h3 className="ae-heading-sm">{s.title}</h3>
              <p className="ae-body ae-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Reviews() {
  const [lead, ...rest] = reviews;
  const tag = (r) => r.sample && <span className="ae-tag">Sample review</span>;
  return (
    <section className="section" id="reviews" aria-labelledby="reviews-h" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="section-head section-head--split">
          <RevealHeading id="reviews-h" lines={['What shop', 'owners say']} />
          <p className="ae-subheading">Mostly on WhatsApp, after the weekend rush.</p>
        </div>
        <div className="reviews-grid">
          <figure className="ae-card ae-card--inverse ae-card--lg quote-lead ae-rise" style={{ margin: 0 }}>
            <blockquote>“{lead.text}”</blockquote>
            <figcaption className="who"><span><b>{lead.name}</b> <span className="ae-muted">· {lead.business}</span></span>{tag(lead)}</figcaption>
          </figure>
          <ul className="quote-list">
            {rest.slice(0, 3).map((r, i) => (
              <li className="ae-card ae-rise" style={{ '--i': i + 1 }} key={r.name}>
                <p>“{r.text}”</p>
                <span className="who"><span className="ae-label">{r.name} · {r.business}</span>{tag(r)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// Packages: calm and further down. Fixed prices for people who want them, no hard sell.
export function Packages() {
  return (
    <section className="section" id="packages" aria-labelledby="packages-h" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="section-head section-head--split">
          <div style={{ display: 'grid', gap: 'var(--space-24)' }}>
            <p className="ae-label">When you are ready</p>
            <RevealHeading id="packages-h" lines={['Simple', 'packages']} />
          </div>
          <p className="ae-subheading">Prefer a fixed price? These Facebook and Instagram packages are all-inclusive. Not sure which fits? Ask us first; the consultation is free.</p>
        </div>
        <div className="plans">
          {packages.map((p, i) => (
            <article className="ae-card plan ae-rise" style={{ '--i': i }} key={p.name}>
              <h3 className="ae-heading-sm">{p.name}</h3>
              <p className="ae-body ae-muted">{p.for}</p>
              <p className="plan__price"><span className="ae-heading-lg">{p.price}</span><span className="ae-label">all-inclusive</span></p>
              <ul>{p.lines.map((l) => <li key={l}>{l}</li>)}</ul>
              <a className="ae-btn ae-btn--link" href={wa(`Hi Addwize, I would like to know more about the ${p.name}.`)} target="_blank" rel="noopener">Ask about {p.name}<Arrow /></a>
            </article>
          ))}
        </div>
        <p className="ae-label plans-note">SEO and websites are quoted per project.</p>
      </div>
    </section>
  );
}

// Contact: direct lines beside the enquiry form (Web3Forms to the client's inbox; the mail app until the key is set).
export function Contact() {
  const live = Boolean(WEB3FORMS_KEY);
  return (
    <section className="section" id="contact" aria-labelledby="contact-h" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="ae-card ae-card--lg contact-grid">
          <div>
            <RevealHeading id="contact-h" lines={['Tell us about', 'your business']} />
            <p className="ae-subheading" style={{ marginTop: 'var(--space-24)' }}>We reply by email or WhatsApp within a day.</p>
            <ul className="contact-lines">
              <li><a href={CONSULT_URL} target="_blank" rel="noopener"><span className="ae-label">WhatsApp</span>{PHONE_DISPLAY}</a></li>
              <li><a href={PHONE_TEL}><span className="ae-label">Call</span>{PHONE_DISPLAY}</a></li>
              <li><a href={EMAIL}><span className="ae-label">Email</span>{EMAIL_ADDRESS}</a></li>
              <li><a href={INSTAGRAM} target="_blank" rel="noopener"><span className="ae-label">Instagram</span>@addwize.ads</a></li>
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
                <option>Not sure yet</option>
                <option>Social media ads</option>
                <option>Google Ads</option>
                <option>SEO</option>
                <option>Website</option>
              </select></div>
            <div className="field field--full"><label htmlFor="f-message">What do you want to grow?</label>
              <textarea id="f-message" name="message" rows="3" required aria-describedby="f-message-err"></textarea>
              <p className="field__error" id="f-message-err" hidden>Write a line about your business or goal.</p></div>
            <div className="btn-row">
              <button className="ae-btn ae-btn--primary" type="submit">Send my enquiry</button>
            </div>
            <p className="form__status" role="status" data-form-status></p>
          </form>
        </div>
      </div>
    </section>
  );
}
