# Addwize — Product Brief (Landing Page)

> Source: *ADDWIZE* company brochure (3 pages) + Addwize logo.
> Purpose: single source of truth for copy, structure and visual tokens when building the landing page.

---

## 1. Brand

| | |
|---|---|
| **Name** | Addwize (wordmark spells it **Addwize**; brochure title uses ADDWIZE) |
| **Legal name** | Addwize Advertising Pvt Ltd |
| **Category** | Digital Marketing Agency |
| **Tagline** | Providing Digital Solutions For Your Business |
| **Location** | Kannur, Kerala, India |
| **Brand idea** | **Wisdom + Wit** — data-driven strategy paired with stand-out creative |
| **Logo mark** | Infinity-style loop (two linked "o" shapes / ∞), cyan → azure gradient |

### Positioning / About
> We didn't start ADDWIZE just to manage ad spend; we started it to **end boring marketing**.
>
> In the crowded digital landscape, every brand is shouting, but few are actually saying anything memorable. That's the gap we fill. Our name, ADDWIZE, is our promise: we infuse every campaign with the **Wisdom** of data-driven strategy and the **Wit** of stand-out creative execution. We believe the most effective advertising isn't just seen — it's **felt, remembered, and acted upon**.

**Tone of voice:** confident, punchy, a little playful; avoids jargon-heavy agency speak. Short headlines, clear outcomes.

**Headline candidates (derived from brochure copy):**
- "End boring marketing."
- "Advertising that's felt, remembered, and acted upon."
- "The wisdom of data. The wit of great creative."

---

## 2. Services

| Service | Short description (landing-page copy) |
|---|---|
| **Social Media Marketing (SMM)** | Use Facebook, Instagram, TikTok, X, LinkedIn and more to reach your audience, build your brand, grow sales and drive traffic to your website. |
| **Google Ads (SEM / PPC)** | Pay-per-click ads on Google's platform — search ads, service offerings, product listings and video — for instant visibility on search results. |
| **Search Engine Optimization (SEO)** | Long-term, unpaid organic visibility on search results. Every engagement starts with a competitive analysis for a high-impact launch. |
| **Web Development** | Design, build and maintenance of websites and web apps that run in the browser. |

> ⚠️ Brochure copy note: the SEO section in the brochure actually describes SEM (paid). Use the corrected SEO description above on the site.

---

## 3. Pricing / Packages (INR)

All packages focus on Facebook & Instagram advertising.

| | **Silver Pack** | **Premium Pack** | **Premium Plus** |
|---|---|---|---|
| **Price** | ₹3,999 | ₹10,999 | ₹21,999 |
| **Ad duration** | 7 days | 15 days | 30 days |
| **Platforms** | Facebook & Instagram | Facebook & Instagram | Facebook & Instagram |
| **Location campaign** | ✓ | ✓ | ✓ |
| **Sponsored ads** | 2 | 2 | — (not listed) |
| **Creatives / posters** | 2 design posters | 5 creatives | 7 ad creatives (incl. special days) |
| **Reel video** | — | 1 (extra charge for more) | 1 (extra charge for more) |
| **FB & IG page handling** | — | ✓ | ✓ |

**Suggested highlight:** Premium Pack as "Most popular" (middle tier).

**Custom-quoted services:**
- **SEO** — budgeting starts with a competitive analysis to ensure a high-impact launch.
- **Website development** — price depends on project requirements.

> Confirm with client: whether Premium Plus includes sponsored ads, and whether prices are exclusive of GST and ad spend.

---

## 4. Contact

| | |
|---|---|
| Phone / WhatsApp | +91 80894 32605 |
| Email | addwizeadvertisingagency@gmail.com |
| Instagram | @addwize.ads |
| Location | Kannur, Kerala |

**Primary CTA:** "Get a free consultation" → WhatsApp (`https://wa.me/918089432605`)
**Secondary CTA:** "View packages" → pricing section

---

## 5. Colour Palette (from logo)

Sampled directly from the logo file and the brochure.

### Core brand colours

| Token | Hex | Source | Use |
|---|---|---|---|
| `--brand-cyan` | `#27D9EE` | Logo mark (light end of gradient) | Accents, highlights, icons, gradient start, text **on dark only** |
| `--brand-azure` | `#066DBD` | Logo mark (dark end of gradient) | Primary buttons, links, gradient end |
| `--brand-navy` | `#0B4A86` | "Addwize" wordmark | Headings on light backgrounds |
| `--brand-steel` | `#1A5E91` | Brochure headings / banners | Secondary headings, section labels |
| `--brand-ink` | `#0A1F3D` | Derived (deepened navy) | Dark sections, hero background, footer, body text |

### Neutrals

| Token | Hex | Use |
|---|---|---|
| `--grey-700` | `#47494A` | Logo tagline grey — secondary text |
| `--grey-500` | `#5B6B7F` | Muted text, captions |
| `--grey-200` | `#DCE6F0` | Borders, dividers |
| `--grey-50` | `#F4F8FC` | Alternate section background |
| `--white` | `#FFFFFF` | Base background |

### Accent (suggested, not in logo)

| Token | Hex | Use |
|---|---|---|
| `--accent-amber` | `#FFB020` | The "Wit" spark — "Most popular" badge, small highlights. Use sparingly; pair with `--brand-ink` text. |

### Signature gradient

```css
--gradient-brand: linear-gradient(135deg, #27D9EE 0%, #066DBD 100%);
--gradient-hero:  linear-gradient(160deg, #0A1F3D 0%, #0B4A86 60%, #066DBD 100%);
```

### Contrast check (WCAG 2.1)

| Foreground / Background | Ratio | Verdict |
|---|---|---|
| Ink `#0A1F3D` on White | 16.45 : 1 | AAA — body text |
| Navy `#0B4A86` on White | 8.98 : 1 | AAA — headings |
| Steel `#1A5E91` on White | 6.88 : 1 | AA |
| Azure `#066DBD` on White (or White on Azure) | 5.34 : 1 | AA — buttons & links OK |
| Grey-700 `#47494A` on White | 9.05 : 1 | AAA |
| Grey-500 `#5B6B7F` on White | 5.45 : 1 | AA |
| Cyan `#27D9EE` on Ink | 9.60 : 1 | AAA — use cyan text on dark only |
| Amber `#FFB020` with Ink text | 9.00 : 1 | AAA |
| ❌ Cyan `#27D9EE` on White | 1.71 : 1 | **Fail — never use cyan for text on white** |

### CSS variables (copy-paste)

```css
:root {
  --brand-cyan:   #27D9EE;
  --brand-azure:  #066DBD;
  --brand-navy:   #0B4A86;
  --brand-steel:  #1A5E91;
  --brand-ink:    #0A1F3D;

  --grey-700: #47494A;
  --grey-500: #5B6B7F;
  --grey-200: #DCE6F0;
  --grey-50:  #F4F8FC;
  --white:    #FFFFFF;

  --accent-amber: #FFB020;

  --gradient-brand: linear-gradient(135deg, #27D9EE 0%, #066DBD 100%);
  --gradient-hero:  linear-gradient(160deg, #0A1F3D 0%, #0B4A86 60%, #066DBD 100%);
}
```

### Tailwind config (optional)

```js
colors: {
  brand: { cyan: '#27D9EE', azure: '#066DBD', navy: '#0B4A86', steel: '#1A5E91', ink: '#0A1F3D' },
  grey:  { 50: '#F4F8FC', 200: '#DCE6F0', 500: '#5B6B7F', 700: '#47494A' },
  accent:{ amber: '#FFB020' },
}
```

---

## 6. Typography (matches brochure feel)

- **Headings:** Poppins (600/700) — geometric, matches the bold brochure headings and rounded wordmark.
- **Body:** Inter or Open Sans (400/500).
- Wordmark-like spacing for small labels: uppercase, `letter-spacing: 0.15em` (echoes "ADVERTISING PVT LTD").

---

## 7. Suggested Landing Page Structure

1. **Navbar** — logo, links (Services · Packages · About · Contact), WhatsApp CTA button (azure).
2. **Hero** (ink → azure gradient) — "End boring marketing." / sub: "Digital marketing for businesses in Kerala — data-driven strategy, stand-out creative." / CTAs: Free consultation · View packages. Visual: infinity-loop motif / dashboard-style illustration (as in brochure).
3. **Services** — 4 cards (SMM, Google Ads, SEO, Web Dev) with cyan-gradient icons.
4. **Why Addwize** — Wisdom (data-driven) + Wit (creative) split block; "seen, felt, remembered, acted upon".
5. **Packages** — 3 pricing cards; Premium Pack highlighted; footnote for custom SEO & web dev quotes.
6. **Process** (optional) — Analyse → Plan → Create → Launch → Report.
7. **CTA band** (brand gradient) — "Ready to be remembered?" + WhatsApp button.
8. **Contact / Footer** — phone, email, Instagram, Kannur; © Addwize Advertising Pvt Ltd.

---

## 8. Assets

- Logo: extract from brochure (PNG with transparency available) — export SVG version if client has it.
- Brochure imagery: digital-marketing hand/tablet illustration, team/office photos (pages 2–3) — usable as section visuals if licensed (Canva source).
- Need from client: logo SVG, favicon, testimonials, client logos, real campaign results/numbers.
