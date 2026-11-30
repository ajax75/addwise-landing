// Every fact on the page comes from PRODUCT.md (brief/addwize-brief.md is the client's source).
// Images are created vector artwork in src/components/Art.jsx; the work pieces are concepts, not client work.

export const PHONE_DISPLAY = '+91 80894 32605';
export const PHONE_TEL = 'tel:+918089432605';
export const WHATSAPP = 'https://wa.me/918089432605';
export const EMAIL = 'mailto:addwizeadvertisingagency@gmail.com';
export const INSTAGRAM = 'https://www.instagram.com/addwize.ads/';

export const MAIN_ACTION = 'Get a free consultation';

// Contact form: paste the free access key from https://web3forms.com (sign up with
// addwizeadvertisingagency@gmail.com). While it is empty, the form opens the visitor's mail app instead.
export const WEB3FORMS_KEY = '';
export const EMAIL_ADDRESS = 'addwizeadvertisingagency@gmail.com';

export const wa = (text) => `${WHATSAPP}?text=${encodeURIComponent(text)}`;
export const CONSULT_URL = wa('Hi Addwize, I would like a free consultation for my business.');

export const services = [
  {
    key: 'social',
    name: 'Social media marketing',
    line: 'Facebook, Instagram, TikTok, X and LinkedIn campaigns that grow sales.',
    detail: 'We plan, design and run your sponsored ads on Facebook and Instagram, aimed at the people and towns you want to reach. We can look after your pages as well.',
    includes: ['Audience and area targeting', 'Posters, carousels and reels made for your offer', 'Sponsored ad set-up and budget', 'Page handling (Premium packs)', 'A report of what the ads brought in'],
    fits: 'Silver, Premium and Premium Plus packs',
  },
  {
    key: 'google',
    name: 'Google Ads',
    line: 'Search, product listing and video ads at the top of Google.',
    detail: 'Show up at the top of Google when people nearby search for what you sell, with a budget you set.',
    includes: ['Search ads on the words your customers type', 'Product listing ads for shops', 'Video ads on YouTube', 'Call and directions buttons on your ads', 'A monthly spend and results report'],
    fits: 'Quoted per project',
  },
  {
    key: 'seo',
    name: 'Search engine optimisation',
    line: 'Unpaid search visibility, planned from a study of your competitors.',
    detail: 'We study what your competitors rank for, then improve your website and Google listing so customers find you without paying per click.',
    includes: ['Competitor and keyword study', 'Fixes to page titles, text and speed', 'Google Business Profile set-up', 'Local search listings', 'A monthly ranking report'],
    fits: 'Quoted per project',
  },
  {
    key: 'web',
    name: 'Web development',
    line: 'Websites and web apps, designed, built and looked after.',
    detail: 'A website that looks like your business, loads fast on phones and turns visits into calls and WhatsApp messages.',
    includes: ['Design in your brand colours', 'Built for phones first', 'WhatsApp, call and enquiry buttons', 'Domain, hosting and updates', 'Search basics set up from day one'],
    fits: 'Quoted per project',
  },
  {
    key: 'design',
    name: 'Creative design',
    line: 'Posters, ad creatives and carousels made for your offer.',
    detail: 'Every ad starts with a creative people stop for: a poster or carousel in your colours, written for your offer and your town.',
    includes: ['Posters and ad creatives', 'Carousels for Instagram and Facebook', 'Festival and special-day creatives', 'Sized for feed, story and print', 'Edits until it feels like you'],
    fits: 'Included in every pack (2 to 7 creatives)',
  },
  {
    key: 'reels',
    name: 'Reels and video',
    line: 'Short reels and video ads that people watch to the end.',
    detail: 'Short vertical videos for Instagram and Facebook that show your shop, your food or your product in the first three seconds.',
    includes: ['Idea and script', 'Shooting at your place or with your photos', 'Editing, captions and music', 'Reel covers', 'Cut-downs for ads'],
    fits: '1 reel in Premium packs, more at extra charge',
  },
  {
    key: 'pages',
    name: 'Page management',
    line: 'Your Facebook and Instagram pages, looked after every week.',
    detail: 'We keep your pages active and answered, so you can spend your time in the shop instead of on your phone.',
    includes: ['Regular posts on your pages', 'Captions and hashtags', 'Replies to comments and messages', 'Profile and highlights kept tidy', 'Monthly page report'],
    fits: 'Included in Premium and Premium Plus',
  },
];

export const steps = [
  {
    title: 'Study your market',
    body: 'We look at your rivals and your customers, then choose the platforms and the area to target.',
  },
  {
    title: 'Make the creatives',
    body: 'Posters, ad creatives and reels made for your offer and sized for Facebook and Instagram.',
  },
  {
    title: 'Run the campaign',
    body: 'Your sponsored ads run for 7, 15 or 30 days, and we report what they brought in.',
  },
];

export const packages = [
  {
    name: 'Silver Pack',
    for: 'A first campaign for one week',
    price: '₹3,999',
    lines: [
      '7 days of ads',
      '2 sponsored ads',
      '2 designed posters',
    ],
    button: 'Book Silver Pack',
  },
  {
    name: 'Premium Pack',
    for: 'Two weeks of ads with your pages looked after',
    price: '₹10,999',
    featured: true,
    lines: [
      '15 days of ads',
      '2 sponsored ads',
      '5 creatives',
      '1 reel video, more at extra charge',
      'Facebook and Instagram page handling',
    ],
    button: 'Book Premium Pack',
  },
  {
    name: 'Premium Plus',
    for: 'A full month of ads and posts for special days',
    price: '₹21,999',
    lines: [
      '30 days of ads',
      'More than 2 sponsored ads',
      '7 ad creatives, special days included',
      '1 reel video, more at extra charge',
      'Facebook and Instagram page handling',
    ],
    button: 'Book Premium Plus',
  },
];

// SAMPLE REVIEWS (invented placeholders, NOT real customers): `npm run build` refuses to build the live
// site while any entry has sample: true. `npm run build:preview` builds a preview with them, marked noindex.
// Replace each with a real review (the customer's words, their name or role, their town) and delete sample: true.
export const reviews = [
  {
    sample: true,
    text: 'Our first Instagram campaign brought new customers in from towns we had never reached before. The posters looked like us, not like a template.',
    name: 'Bakery owner',
    business: 'Kannur',
    initial: 'B',
    stars: 5,
  },
  {
    sample: true,
    text: 'They handle our Facebook and Instagram pages every week, so we can spend our time in the shop instead of on our phones.',
    name: 'Textile shop owner',
    business: 'Thalassery',
    initial: 'T',
    stars: 5,
  },
  {
    sample: true,
    text: 'Clear prices before we started and a report at the end of the month showing what the ads did.',
    name: 'Clinic manager',
    business: 'Kannur',
    initial: 'C',
    stars: 5,
  },
  {
    sample: true,
    text: 'The reel for our Onam menu was shared more than anything we had posted ourselves. Tables were full that weekend.',
    name: 'Restaurant owner',
    business: 'Payyanur',
    initial: 'R',
    stars: 5,
  },
  {
    sample: true,
    text: 'Quick replies, honest advice about what would not work, and no surprise bills.',
    name: 'Driving school owner',
    business: 'Taliparamba',
    initial: 'D',
    stars: 5,
  },
];

// Real Addwize Instagram posts for the /feed/ hero (shown with Instagram's official embed). Newest or best first.
export const instaPosts = [
  { kind: 'reel', code: 'DbODutrzAO6' },
  { kind: 'p', code: 'DdwH6pPzzeC' },
  { kind: 'reel', code: 'DfCfWhtARJ4' },
];
