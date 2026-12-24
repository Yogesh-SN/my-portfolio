import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';

// GitHub Pages project site: https://Yogesh-SN.github.io/my-portfolio/
// Override locally with BASE_PATH='' if you want to serve from '/'.
const base = process.env.BASE_PATH ?? '/my-portfolio';

export default defineConfig({
  site: 'https://Yogesh-SN.github.io',
  base,
  integrations: [vue()],
});
