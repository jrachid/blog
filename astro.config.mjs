// @ts-check

import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { remarkReadingTime } from './src/plugins/reading-time.mjs';
import { rehypeSidenotes } from './src/plugins/sidenotes.mjs';

export default defineConfig({
	site: 'https://jrachid.github.io',
	base: '/blog',
	trailingSlash: 'always',
	devToolbar: { enabled: false },
	integrations: [mdx(), sitemap()],
	markdown: {
		processor: unified({ remarkPlugins: [remarkReadingTime], rehypePlugins: [rehypeSidenotes] }),
		shikiConfig: { theme: 'css-variables', wrap: false },
	},
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Host Grotesk',
			cssVariable: '--font-text',
			weights: ['300 800'],
			styles: ['normal', 'italic'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'Spline Sans Mono',
			cssVariable: '--font-mono',
			weights: ['400 600'],
			styles: ['normal'],
			fallbacks: ['ui-monospace', 'monospace'],
		},
	],
});
