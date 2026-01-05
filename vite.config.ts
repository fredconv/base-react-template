import { defineConfig } from 'vite';
import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import { viteStaticCopy } from 'vite-plugin-static-copy';

export default defineConfig({
  plugins: [
    tailwindcss(),
    reactRouter(),
    viteStaticCopy({
      targets: [
        {
          src: 'content/articles/**/images/*',
          dest: 'articles',
          rename: (name, extension, fullPath) => {
            const parts = fullPath.split('/');
            const slug = parts[2]; // content/articles/[slug]/images/...
            return `${slug}/images/${name}.${extension}`;
          },
        },
      ],
    }),
  ],
  resolve: {
    alias: {
      '~': '/app',
    },
  },
  publicDir: 'public',
  server: {
    fs: {
      allow: ['..'],
    },
  },
});
