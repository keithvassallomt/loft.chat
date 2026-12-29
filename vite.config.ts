import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  build: {
    rolldownOptions: { input: ['index.html', 'privacy.html'] },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      manifest: {
        name: 'Loft.chat',
        short_name: 'Loft',
        description: 'Native Linux integrations for messaging apps',
        theme_color: '#5865F2',
        background_color: '#f4f5f7',
        icons: [
          {
            src: '/loft.svg',
            sizes: '192x192 512x512',
            type: 'image/svg+xml'
          }
        ]
      }
    })
  ],
})
