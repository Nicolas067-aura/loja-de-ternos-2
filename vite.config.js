import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { apiDevServer } from './api/_lib/devServer.js'

const pwa = VitePWA({
  registerType: 'autoUpdate',
  includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
  manifest: {
    name: 'Sartoria Nobre — Ternos sob medida',
    short_name: 'Sartoria',
    description: 'E-commerce de ternos, smokings e trajes para casamento.',
    lang: 'pt-BR',
    theme_color: '#1c2333',
    background_color: '#f6f2ea',
    display: 'standalone',
    scope: '/',
    start_url: '/',
    orientation: 'portrait',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  },
  workbox: {
    globPatterns: ['**/*.{js,css,html,svg,png}'],
    navigateFallback: '/index.html',
    navigateFallbackDenylist: [/^\/api\//],
    cleanupOutdatedCaches: true,
    runtimeCaching: [
      {
        // Catálogo e produtos: tenta a rede, cai pro cache se estiver offline
        urlPattern: ({ url }) => url.pathname.startsWith('/api/') && !url.pathname.startsWith('/api/pedidos'),
        handler: 'NetworkFirst',
        options: {
          cacheName: 'api-loja',
          networkTimeoutSeconds: 4,
          expiration: { maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 * 7 },
          cacheableResponse: { statuses: [0, 200] },
        },
      }
    ],
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), apiDevServer(), pwa],
})
