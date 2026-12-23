<script lang="ts">
	import { fade } from 'svelte/transition';

	const { text, label }: { text: string; label: string } = $props();

	let copied = $state(false);
	let copiedTimeout = 0;

	async function copy() {
		await navigator.clipboard.writeText(text);
		copied = true;
		clearTimeout(copiedTimeout);
		copiedTimeout = window.setTimeout(() => (copied = false), 1000);
	}
</script>

{#snippet icon(name: string, paths: string[])}
	<svg
		class={name}
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
		transition:fade={{ duration: 100 }}
	>
		{#each paths as path (path)}
			<path d={path} pathLength="1" />
		{/each}
	</svg>
{/snippet}

<button class:copied onclick={copy} aria-label={copied ? 'Copied' : label}>
	{#if copied}
		{@render icon('check', ['M4 12l5 5L20 6'])}
	{:else}
		{@render icon('clipboard', [
			'M11 9h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z',
			'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1'
		])}
	{/if}
</button>

<style>
	button {
		display: grid;
		padding: var(--copy-padding, 4px);
		background: none;
		box-shadow: none;
		color: inherit;
		border-radius: 4px;
		transition-duration: 0.1s;
	}

	button:hover {
		background-color: var(--green-border);
	}

	button:active {
		transform: scale(0.8);
	}

	button.copied {
		background-color: var(--green-foreground);
		color: var(--green-background);
	}

	/* both icons share a cell so that they fade over each other */
	svg {
		grid-area: 1 / 1;
		width: var(--copy-icon-size, 14px);
		height: var(--copy-icon-size, 14px);
	}

	.check path {
		stroke-dasharray: 1;
		animation: draw 0.25s var(--ease) backwards;
	}

	@keyframes draw {
		from {
			stroke-dashoffset: 1;
		}
	}
</style>
