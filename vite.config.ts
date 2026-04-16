import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// Base path for GitHub Pages deploy (cwimpy.github.io/chair-dashboard/).
// Overridable via BASE_PATH env var for custom deploys.
const base = process.env.BASE_PATH ?? '/chair-dashboard/';

export default defineConfig({
  base,
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
