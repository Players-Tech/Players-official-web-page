import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const turnstileSiteKey = env.VITE_TURNSTILE_SITE_KEY || env.TURNSTILE_SITE_KEY || '';
  const apiUrl = env.VITE_API_URL || '';

  return {
  plugins: [react()],
  define: {
    'import.meta.env.VITE_TURNSTILE_SITE_KEY': JSON.stringify(turnstileSiteKey),
    'import.meta.env.VITE_API_URL': JSON.stringify(apiUrl),
  },
  server: {
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
  };
});
