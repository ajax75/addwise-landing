import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  // public/assets holds the design kit and photographs; the app bundle goes elsewhere
  build: { assetsDir: '_app' },
});
