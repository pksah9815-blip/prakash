import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
export default defineConfig({
  site: 'https://prakashkumarsah.com.np',
  output: 'static',
  trailingSlash: 'always',
  image: {
    layout: 'constrained',
    service: { entrypoint: "./src/lib/image-service.mjs", config: {} },
    breakpoints: [320,480,768,1024,1440,1920],
    responsiveStyles: true,
  },
  integrations: [mdx(),sitemap({filter: page => !/\/(?:search|404)\/?$/.test(new URL(page).pathname)})],
});
