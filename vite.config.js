import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), svelte()],
  build: {
    target: 'es2017',
    minify: false,
    cssCodeSplit: false,
    lib: {
      entry: 'src/main.js',
      formats: ['iife'],
      name: 'TwitchWidget'
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
        entryFileNames: 'widget.js'
      }
    }
  }
});