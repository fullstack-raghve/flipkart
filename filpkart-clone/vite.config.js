import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Terser removes console.* and debugger statements from prod bundle
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
      format: { comments: false },
    },
    // Warn when any chunk exceeds 500 kB
    chunkSizeWarningLimit: 500,
    // Inline assets smaller than 4 kB as base64 (fewer HTTP round trips)
    assetsInlineLimit: 4096,
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React runtime — shared by every route
          vendor: ['react', 'react-dom'],
          // Routing
          router: ['react-router-dom'],
          // Data fetching
          query: ['@tanstack/react-query'],
          // Small UI utilities imported everywhere
          utils: ['clsx', 'tailwind-merge', 'react-hot-toast'],
        },
      },
    },
    // Target modern browsers for smaller output
    target: 'es2015',
  },
  // Optimize dep pre-bundling
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', '@tanstack/react-query'],
  },
});
