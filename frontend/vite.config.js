import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/cleartrace/',
  plugins: [react()],
  server: {
    port: 5173,
    host: true
  }
});
