import { renderToStaticMarkup } from 'react-dom/server';
import App from './App.jsx';
import { base } from './base.js';
import CreativeApp from './creative/CreativeApp.jsx';

export function render() {
  return renderToStaticMarkup(<App />);
}

// the alternate design at /creative/
export function renderCreative() {
  return renderToStaticMarkup(<CreativeApp />);
}

// the earlier reel-photo hero at /reel/ (same page otherwise); its files sit one folder up
export function renderReel() {
  base.root = '../';
  try { return renderToStaticMarkup(<App hero="reel" />); } finally { base.root = ''; }
}

// the Instagram feed-stack hero at /feed/ (same page otherwise)
export function renderFeed() {
  base.root = '../';
  try { return renderToStaticMarkup(<App hero="feed" />); } finally { base.root = ''; }
}
