import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // loadEnv reads the .env file for the current mode (development / production).
  // The third argument '' means load ALL variables, not just VITE_-prefixed ones.
  // This lets us read API_TARGET (no prefix) here in the Node/config context.
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react()],
    server: {
      port: 3000,
      proxy: {
        // Proxy all /api/* requests to the backend during development.
        // The target URL comes from .env so it can be changed without touching code.
        '/api': {
          target: env.API_TARGET || 'http://localhost:5000',
          changeOrigin: true,
        },
      },
    },
  };
});
