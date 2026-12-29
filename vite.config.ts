import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  // The libraries' licenses ask for their notices to ship with the code.
  build: { license: { fileName: 'licenses.md' } },
  // Without this, dev also crawls the prototype's HTML files.
  optimizeDeps: { entries: ['index.html'] },
});
