import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const turnstileSiteKey = env.VITE_TURNSTILE_SITE_KEY || env.TURNSTILE_SITE_KEY || '0x4AAAAAAGfz0AMpt47z3pLS';
  const apiUrl = env.VITE_API_URL || 'https://players-official-web-page.onrender.com';
  const supabaseUrl = env.VITE_SUPABASE_URL || env.SUPABASE_URL || '';
  const supabasePublishableKey = env.VITE_SUPABASE_PUBLISHABLE_KEY || env.SUPABASE_PUBLISHABLE_KEY || '';
  const publicSiteUrl = (env.VITE_PUBLIC_SITE_URL || 'https://players.webpage77.workers.dev').replace(/\/$/, '');

  const seoAssetPlugin = {
    name: 'players-seo-assets',
    generateBundle() {
      const isProductionDomain = /^https:\/\//.test(publicSiteUrl);
      if (!isProductionDomain) return;

      const routes = ['/', '/about', '/services', '/solutions', '/projects', '/contact'];
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((route) => `  <url><loc>${publicSiteUrl}${route === '/' ? '/' : route}</loc></url>`).join('\n')}\n</urlset>\n`;
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${publicSiteUrl}/sitemap.xml\n` });
    },
  };

  return {
  plugins: [react(), seoAssetPlugin],
  define: {
    'import.meta.env.VITE_TURNSTILE_SITE_KEY': JSON.stringify(turnstileSiteKey),
    'import.meta.env.VITE_API_URL': JSON.stringify(apiUrl),
    'import.meta.env.VITE_SUPABASE_URL': JSON.stringify(supabaseUrl),
    'import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY': JSON.stringify(supabasePublishableKey),
  },
  server: {
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
  };
});
