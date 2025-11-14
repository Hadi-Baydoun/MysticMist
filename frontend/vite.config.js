import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import eslint from "vite-plugin-eslint";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    eslint({
      cache: false,
      include: ['src/**/*.{js,jsx}'],
      exclude: ['node_modules', 'dist'],
      failOnError: false,
      failOnWarning: false,
    }),
  ],
  server: {
    hmr: {
      overlay: true,
    },
    watch: {
      usePolling: true,
      interval: 100, // Check for changes every 100ms
    },
    port: 5173,
    strictPort: false,
  },
  // Optimize for faster updates
  optimizeDeps: {
    include: ['react', 'react-dom', 'framer-motion', 'lucide-react'],
  },
});
