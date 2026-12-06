import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

const url = fileURLToPath(new URL('../../units/assets/fonts/data/fonts/test.woff2', import.meta.url));
const provider = {
	name: 'shared-font',
	resolveFont: ({ weights, styles, subsets }) => ({
		fonts: weights.flatMap((weight) =>
			styles.flatMap((style) =>
				subsets.map((subset) => ({
					weight,
					style,
					meta: { subset },
					src: [{ name: 'Arial' }, { url, format: 'woff2' }],
				})),
			),
		),
	}),
};

export default defineConfig({
	fonts: [
		{
			name: 'Body',
			cssVariable: '--body',
			provider,
			weights: [400],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: [],
		},
		{
			name: 'Title',
			cssVariable: '--title',
			provider,
			weights: [400],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: [],
		},
		{
			name: 'Title',
			cssVariable: '--title',
			provider,
			weights: [700],
			styles: ['italic'],
			subsets: ['cyrillic'],
			fallbacks: [],
		},
	],
});
