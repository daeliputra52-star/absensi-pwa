import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Aplikasi Absensi Sekolah',
        short_name: 'Absensi',
        description: 'Aplikasi Absensi Online PWA',
        theme_color: '#2563eb',
        background_color: '#ffffff',
        display: 'standalone',
        icons: []
      }
    })
  ]
});