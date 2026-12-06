import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  // Relative base path so it works seamlessly on both local preview and GitHub Pages
  base: './',
  plugins: [
    vue({
      template: {
        compilerOptions: {
          // Treat <cornelius-*> tags as native Web Components (Custom Elements)
          isCustomElement: (tag) => tag.startsWith('cornelius-'),
        },
      },
    }),
  ],
});
