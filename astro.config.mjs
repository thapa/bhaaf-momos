import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  server: { port: 4353 },
  devToolbar: { enabled: false },
});
