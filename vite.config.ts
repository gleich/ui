import { readdir, readFile } from 'node:fs/promises';
import { join, parse, resolve } from 'node:path';
import { sveltekit } from '@sveltejs/kit/vite';
import { codeToHtml } from 'shiki';
import { defineConfig, type Plugin } from 'vite';

// highlights the snippets while building so that shiki is never sent to the browser or the worker
function snippets(): Plugin {
	const id = 'virtual:snippets';
	const resolvedId = `\0${id}`;
	const directory = resolve('src/snippets');

	return {
		name: 'snippets',
		resolveId(source) {
			if (source === id) return resolvedId;
		},
		async load(source) {
			if (source !== resolvedId) return;

			const files = await readdir(directory);
			const entries = await Promise.all(
				files.map(async (file) => {
					const path = join(directory, file);
					this.addWatchFile(path);

					const code = (await readFile(path, 'utf8')).trim();
					const html = await codeToHtml(code, {
						lang: 'svelte',
						themes: { light: 'github-light-default', dark: 'github-dark-default' },
						defaultColor: 'light-dark()',
						// github's dark background stands out too much from the card behind it
						colorReplacements: {
							'github-dark-default': { '#0d1117': 'var(--actual-background-color)' }
						}
					});
					return [parse(file).name, { code, html }];
				})
			);
			return `export default ${JSON.stringify(Object.fromEntries(entries))}`;
		}
	};
}

export default defineConfig({
	plugins: [snippets(), sveltekit()]
});
