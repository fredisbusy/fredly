// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import fredlyShikiTheme from './src/themes/fredly-shiki.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://blog.byfred.io',
  integrations: [
    mdx({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }),
    sitemap(),
  ],
  markdown: {
    shikiConfig: {
      theme: fredlyShikiTheme,
      wrap: false,
    },
  },
  trailingSlash: 'always',
});
