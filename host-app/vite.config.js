import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'host-app',
      remotes: {
        onboardingUserInfo: 'http://localhost:5001/remoteEntry.js',
        onboardingPreferences: 'http://localhost:5002/remoteEntry.js',
        shared_ui_kit: 'http://localhost:5003/remoteEntry.js',
      },
      shared: ['react', 'react-dom'],
    }),
  ],
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
  server: {
    port: 5000,
  },
});
