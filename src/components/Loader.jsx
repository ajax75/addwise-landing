// Opening screen: the Addwize mark draws itself, the name rises, a cyan line runs, then the panel lifts away.
// Pure CSS timing (editorial.css, "loader"), so it also leaves if no script runs. Shown once per visit:
// the inline script in index.html adds .seen on later page loads, and reduced motion skips it.
export default function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader__inner">
        <svg className="loader__mark" viewBox="0 0 512 512">
          <defs>
            <clipPath id="ld-cb"><path clipRule="evenodd" d="M-100 -100 H700 V500 H-100 Z M230 160 H280 V330 H230 Z" /></clipPath>
            <clipPath id="ld-cc"><path clipRule="evenodd" d="M-100 -100 H700 V500 H-100 Z M280 160 H330 V330 H280 Z" /></clipPath>
            <mask id="ld-gap" maskUnits="userSpaceOnUse" x="-100" y="-100" width="800" height="600">
              <rect x="-100" y="-100" width="800" height="600" fill="#fff" />
              <path d="M182 40 Q250 40 298 88 L360 150" fill="none" stroke="#000" strokeWidth="68" />
            </mask>
          </defs>
          <g transform="translate(26.4 124.8) scale(0.82)" fill="none" strokeWidth="52" strokeLinejoin="miter" strokeMiterlimit="4">
            <g clipPath="url(#ld-cb)"><path className="loader__stroke loader__stroke--a" pathLength="1" d="M200 150 L262 88 Q310 40 378 40 L430 40 A90 90 0 0 1 520 130 L520 190 A90 90 0 0 1 430 280 L400 280 Q360 280 330 250 L280 200 L260 220" stroke="#3D8FE0" strokeLinecap="round" mask="url(#ld-gap)" /></g>
            <g clipPath="url(#ld-cc)"><path className="loader__stroke loader__stroke--b" pathLength="1" d="M300 220 L280 200 L230 250 Q200 280 160 280 L130 280 A90 90 0 0 1 40 190 L40 130 A90 90 0 0 1 130 40 L182 40 Q250 40 298 88 L360 150" stroke="#1EB6E0" strokeLinecap="round" /></g>
          </g>
        </svg>
        <p className="loader__word"><span>Addwize</span></p>
        <p className="loader__tag"><span>End boring marketing.</span></p>
        <span className="loader__line" />
      </div>
    </div>
  );
}
