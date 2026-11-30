// Created images: flat vector compositions in the Addwize palette, drawn for this page (no stock photography).
// Colours: navy #0B3D73, inverse #0E2236, blue #0A63B8, blue-soft #E6F0FA, cyan #1EB6E0, cyan-soft #E3F6FC, white.
// Text inside the art uses the page fonts through the .art-* classes.

const NAVY = '#0B3D73';
const INK = '#0E2236';
const BLUE = '#0A63B8';
const BLUE_D = '#08519A';
const BLUE_SOFT = '#E6F0FA';
const CYAN = '#1EB6E0';
const CYAN_SOFT = '#E3F6FC';
const MUTED = '#9FB1C5';
const W = '#FFFFFF';

// Hero: a studio table of ad pieces. A navy dome behind, an isometric blue block, a reel, a poster and a "sponsored" chip.
// Each piece rises in once, in turn (.ae-rise with --i).
export function HeroArt() {
  return (
    <svg viewBox="0 0 600 600" role="img" aria-label="A poster, a reel and an ad block arranged like pieces on a studio table">
      <g className="ae-rise" style={{ '--i': 0 }}>
        <rect x="140" y="40" width="340" height="640" rx="170" fill={NAVY} />
        <g fill={W} opacity=".18">
          {[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => <circle key={`${r}${c}`} cx={250 + c * 40} cy={120 + r * 40} r="4" />))}
        </g>
      </g>
      <g className="ae-rise" style={{ '--i': 2 }}>
        <polygon points="150,362 252,421 150,480 48,421" fill={BLUE_SOFT} />
        <polygon points="48,421 150,480 150,598 48,539" fill={BLUE} />
        <polygon points="150,480 252,421 252,539 150,598" fill={BLUE_D} />
        <text x="150" y="428" textAnchor="middle" className="art-display" fontSize="34" fill={NAVY} transform="matrix(0.866 0.5 -0.866 0.5 386 139)">WIT</text>
      </g>
      <g className="ae-rise" style={{ '--i': 3 }}>
        <g transform="rotate(6 140 250)">
          <rect x="62" y="150" width="156" height="200" rx="22" fill={INK} />
          <circle cx="140" cy="242" r="30" fill={W} />
          <polygon points="131,228 156,242 131,256" fill={INK} />
          <text x="82" y="330" className="art-mono" fontSize="12" fill={MUTED}>REEL · 0:15</text>
          <rect x="82" y="172" width="44" height="8" rx="4" fill={CYAN} />
        </g>
      </g>
      <g className="ae-rise" style={{ '--i': 1 }}>
        <g transform="rotate(-5 380 300)">
          <rect x="270" y="130" width="230" height="320" rx="24" fill={W} />
          <rect x="286" y="146" width="198" height="182" rx="14" fill={CYAN_SOFT} />
          <circle cx="425" cy="196" r="30" fill={CYAN} />
          <path d="M318 318 Q 352 236 386 318 Z" fill={BLUE} />
          <path d="M360 318 Q 404 252 448 318 Z" fill={NAVY} />
          <text x="286" y="378" className="art-display" fontSize="40" fill={NAVY}>FRESH FROM</text>
          <text x="286" y="414" className="art-display" fontSize="40" fill={BLUE}>6 AM</text>
          <text x="286" y="436" className="art-mono" fontSize="11" fill="#4F6176">YOUR BAKERY · KANNUR</text>
        </g>
      </g>
      <g className="ae-rise" style={{ '--i': 4 }}>
        <rect x="372" y="478" width="176" height="52" rx="26" fill={W} />
        <circle cx="400" cy="504" r="6" fill={CYAN} />
        <text x="416" y="510" className="art-sans" fontSize="17" fill={INK}>Sponsored</text>
      </g>
      <g className="ae-rise" style={{ '--i': 5 }}>
        <rect x="470" y="96" width="92" height="44" rx="22" fill={BLUE} />
        <path d="M502 112c-3-4-10-3-10 3 0 6 10 11 10 11s10-5 10-11c0-6-7-7-10-3z" fill={W} />
        <text x="520" y="124" className="art-sans" fontSize="15" fill={W}>Like</text>
      </g>
    </svg>
  );
}

const Frame = ({ vb, label, children }) => (
  <svg viewBox={vb} preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>{children}</svg>
);

// Concept 1: a feed post for a bakery
export function ConceptBakery() {
  return (
    <Frame vb="0 0 700 500" label="Concept feed post for a bakery: Fresh from 6 AM">
      <rect width="700" height="500" fill={CYAN_SOFT} />
      <circle cx="520" cy="150" r="88" fill={CYAN} />
      <rect x="330" y="330" width="330" height="40" rx="20" fill={NAVY} />
      <path d="M360 330 Q 430 190 500 330 Z" fill={BLUE} />
      <path d="M470 330 Q 545 210 620 330 Z" fill={NAVY} />
      <circle cx="430" cy="300" r="5" fill={W} /><circle cx="455" cy="280" r="5" fill={W} /><circle cx="560" cy="295" r="5" fill={W} />
      <text x="48" y="120" className="art-display" fontSize="92" fill={NAVY}>FRESH</text>
      <text x="48" y="200" className="art-display" fontSize="92" fill={NAVY}>FROM</text>
      <text x="48" y="280" className="art-display" fontSize="92" fill={BLUE}>6 AM</text>
      <text x="48" y="440" className="art-mono" fontSize="16" fill={INK}>Puffs, buns and tea cake. Every morning.</text>
    </Frame>
  );
}

// Concept 2: an Onam story for a textile shop
export function ConceptTextiles() {
  return (
    <Frame vb="0 0 500 460" label="Concept story for a textile shop: Onam collection">
      <rect width="500" height="460" fill={INK} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={-40} y={330 + i * 28} width="580" height={i % 2 ? 8 : 18} fill={i % 3 === 0 ? CYAN : i % 3 === 1 ? W : BLUE} />
      ))}
      <circle cx="390" cy="110" r="56" fill="none" stroke={CYAN} strokeWidth="14" />
      <circle cx="390" cy="110" r="26" fill={BLUE} />
      <text x="40" y="76" className="art-mono" fontSize="15" fill={MUTED}>NEW ARRIVALS</text>
      <text x="40" y="200" className="art-display" fontSize="96" fill={W}>ONAM</text>
      <text x="40" y="276" className="art-display" fontSize="64" fill={CYAN}>COLLECTION</text>
    </Frame>
  );
}

// Concept 3: an appointment ad for a clinic
export function ConceptClinic() {
  return (
    <Frame vb="0 0 500 460" label="Concept ad for a clinic: Book in one tap">
      <rect width="500" height="460" fill="#F7F9FC" />
      <rect x="300" y="40" width="160" height="290" rx="26" fill={BLUE_SOFT} />
      <rect x="316" y="64" width="128" height="210" rx="12" fill={W} />
      <rect x="366" y="92" width="28" height="80" rx="6" fill={CYAN} />
      <rect x="340" y="118" width="80" height="28" rx="6" fill={CYAN} />
      <rect x="332" y="192" width="96" height="9" rx="4.5" fill={BLUE_SOFT} />
      <rect x="332" y="210" width="64" height="9" rx="4.5" fill={BLUE_SOFT} />
      <rect x="332" y="232" width="96" height="30" rx="8" fill={BLUE} />
      <text x="380" y="252" textAnchor="middle" className="art-sans" fontSize="13" fill={W}>Book now</text>
      <circle cx="80" cy="90" r="32" fill={CYAN_SOFT} /><circle cx="150" cy="160" r="16" fill={CYAN} />
      <text x="40" y="350" className="art-display" fontSize="72" fill={NAVY}>BOOK IN</text>
      <text x="40" y="420" className="art-display" fontSize="72" fill={BLUE}>ONE TAP</text>
    </Frame>
  );
}

// Concept 4: a reel cover for a restaurant
export function ConceptRestaurant() {
  return (
    <Frame vb="0 0 700 500" label="Concept reel cover for a restaurant: Sadya this Sunday">
      <rect width="700" height="500" fill={BLUE} />
      <circle cx="560" cy="330" r="130" fill={W} />
      <circle cx="560" cy="330" r="98" fill={CYAN_SOFT} />
      <circle cx="525" cy="300" r="18" fill={CYAN} /><circle cx="585" cy="290" r="15" fill={NAVY} />
      <circle cx="595" cy="355" r="21" fill={BLUE} /><circle cx="535" cy="365" r="12" fill={NAVY} />
      <circle cx="96" cy="410" r="36" fill={W} />
      <polygon points="86,394 112,410 86,426" fill={BLUE} />
      <text x="48" y="140" className="art-display" fontSize="104" fill={W}>SADYA</text>
      <text x="48" y="216" className="art-display" fontSize="64" fill={CYAN_SOFT}>THIS SUNDAY</text>
      <text x="150" y="418" className="art-mono" fontSize="16" fill={W}>REEL · 0:15</text>
    </Frame>
  );
}

// Service icons: monoline, 1.75 stroke, 40px, currentColor
const Icon = ({ children }) => (
  <svg className="svc__icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
export const IconSocial = () => <Icon><rect x="11" y="4" width="18" height="32" rx="4" /><path d="M16 30h8" /><path d="M20 21c-2-2.5-6-1.5-6 1.5S20 28 20 28s6-2.5 6-5.5-4-4-6-1.5z" /></Icon>;
export const IconGoogle = () => <Icon><circle cx="17" cy="17" r="10" /><path d="M24.5 24.5 34 34" /><path d="M13 17h8" /></Icon>;
export const IconSeo = () => <Icon><path d="M6 32h28" /><path d="M10 32V22M17 32V16M24 32V19M31 32V9" /></Icon>;
export const IconWeb = () => <Icon><rect x="4" y="7" width="32" height="24" rx="3" /><path d="M4 13h32" /><path d="M14 36h12M20 31v5" /></Icon>;
export const IconDesign = () => <Icon><rect x="6" y="6" width="28" height="28" rx="3" /><circle cx="15" cy="15" r="3.5" /><path d="M6 28l9-8 7 6 5-4 7 6" /></Icon>;
export const IconReel = () => <Icon><rect x="11" y="4" width="18" height="32" rx="4" /><path d="M18 15v10l8-5z" /></Icon>;
export const IconPages = () => <Icon><path d="M8 10h24M8 20h24M8 30h14" /><circle cx="30" cy="30" r="4" /></Icon>;
