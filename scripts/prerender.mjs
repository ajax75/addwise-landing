// Turns the React app into one static page: renders <App/> to HTML, puts it in place of #root,
// swaps the dev entry for the page script (site.js), and removes the server bundle.
import { readFileSync, writeFileSync, rmSync, readdirSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const dist = resolve('dist');

// guard: sample reviews never reach the live site (npm run build:preview allows them for previews)
const { reviews } = await import(pathToFileURL(resolve('src/content.js')).href);
const samples = reviews.filter((r) => r.sample).length;
if (samples && !process.argv.includes('--preview')) {
  console.error(`
  BUILD STOPPED: ${samples} sample review(s) in src/content.js. Replace them with real reviews
  (and delete sample: true), or run npm run build:preview for a preview build.
`);
  process.exit(1);
}
if (samples) console.warn(`  preview build: ${samples} sample review(s) shown with a "Sample review" tag. Do not publish.`);
const { render, renderCreative, renderReel, renderFeed } = await import(pathToFileURL(resolve('.ssr/entry-server.js')).href);
const html = readFileSync(resolve(dist, 'index.html'), 'utf8');

const kit = '<script type="module" src="site.js"></script>';

let out = html
  .replace(/<script type="module" crossorigin src="[^"]*"><\/script>\s*/g, '')
  .replace(/<link rel="modulepreload" crossorigin href="\/?_app\/[^"]*">\s*/g, '')
  .replace('<div id="root"></div>', `${render()}\n${kit}`);

// a preview with sample reviews must never be indexed if it is uploaded by mistake
if (samples) out = out.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex, nofollow">');

writeFileSync(resolve(dist, 'index.html'), out);

// the alternate design ("Addwize Creative") at /creative/, from creative/index.html
const creative = readFileSync(resolve('creative/index.html'), 'utf8')
  .replace(/<script type="module" src="[^"]*"><\/script>\s*/g, '')
  .replace('<div id="root"></div>', `${renderCreative()}\n<script type="module" src="../site.js"></script>`);
mkdirSync(resolve(dist, 'creative'), { recursive: true });
writeFileSync(resolve(dist, 'creative/index.html'), creative);
// the same page with the earlier reel-photo hero at /reel/, from reel/index.html
let reel = readFileSync(resolve('reel/index.html'), 'utf8')
  .replace(/<script type="module" src="[^"]*"><\/script>\s*/g, '')
  .replace('<div id="root"></div>', `${renderReel()}\n<script type="module" src="../site.js"></script>`);
mkdirSync(resolve(dist, 'reel'), { recursive: true });
writeFileSync(resolve(dist, 'reel/index.html'), reel);
// the same page with the Instagram feed-stack hero at /feed/, from feed/index.html
const feed = readFileSync(resolve('feed/index.html'), 'utf8')
  .replace(/<script type="module" src="[^"]*"><\/script>\s*/g, '')
  .replace('<div id="root"></div>', `${renderFeed()}\n<script type="module" src="../site.js"></script>`);
mkdirSync(resolve(dist, 'feed'), { recursive: true });
writeFileSync(resolve(dist, 'feed/index.html'), feed);
rmSync(resolve('.ssr'), { recursive: true, force: true });
// the client bundle is not shipped (the page is static); keep _app's other files (the favicon)
for (const f of readdirSync(resolve(dist, '_app'))) if (f.endsWith('.js')) rmSync(resolve(dist, '_app', f));
console.log('prerendered dist/index.html, dist/creative/index.html, dist/reel/index.html and dist/feed/index.html');
