import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/healthcare_ops_specialist/',
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
