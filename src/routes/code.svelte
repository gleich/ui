<script lang="ts">
	import snippets from 'virtual:snippets';
	import CopyButton from './copy-button.svelte';

	const { name }: { name: string } = $props();

	const snippet = $derived(snippets[name]);
</script>

<div class="code">
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- highlighted from src/snippets at build time -->
	{@html snippet.html}
	<div class="copy">
		<CopyButton text={snippet.code} label="Copy code" />
	</div>
</div>

<style>
	.code {
		position: relative;
		border: 1px solid var(--button-border);
		border-radius: 12px;
		overflow: hidden;
	}

	.code :global(pre) {
		margin: 0;
		padding: 12px;
		overflow-x: auto;
		font-size: 14px;
		line-height: 1.5;
		tab-size: 2;
	}

	.code :global(pre:focus-visible) {
		outline-offset: -2px;
		border-radius: 12px;
	}

	.code :global(code) {
		font-family: 'IBM Plex Mono', monospace;
	}

	/* opaque so that long lines stay readable when they scroll underneath */
	.copy {
		--copy-padding: 7px;
		--copy-icon-size: 18px;
		position: absolute;
		top: 6px;
		right: 6px;
		border: 1px solid var(--button-border);
		border-radius: 8px;
		background-color: var(--background);
	}

	/* shiki picks its colors with light-dark(), which follows color-scheme */
	@media (prefers-color-scheme: light) {
		.code {
			color-scheme: light;
		}
	}
</style>
