import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'pwa-icon.svg'],
      manifest: {
        name: 'Petualangan 4 Pulau: Olimpiade PAI Kelas 4 SD',
        short_name: '4 Pulau PAI',
        description: 'Game latihan Olimpiade PAI kelas 4 SD dengan peta 4 pulau, briefing singkat, dan arena pesawat lawan monster.',
        theme_color: '#0F766E',
        background_color: '#EAF6FF',
        display: 'standalone',
        orientation: 'portrait',
        lang: 'id',
        icons: [
          {
            src: 'pwa-icon.svg',
            sizes: '192x192 512x512',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
      },
    }),
  ],
});
