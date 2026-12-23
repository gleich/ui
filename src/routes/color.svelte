<script lang="ts">
	import { MediaQuery } from 'svelte/reactivity';

	const { variable }: { variable: string } = $props();

	const lightMode = new MediaQuery('(prefers-color-scheme: light)');

	let swatch: HTMLDivElement;
	let hex = $state('');
	let bright = $state(false);

	function readColor() {
		const channels = getComputedStyle(swatch).backgroundColor.match(/\d+/g) ?? [];
		const [red, green, blue] = channels.map(Number);
		hex = `#${[red, green, blue].map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
		bright = red * 0.299 + green * 0.587 + blue * 0.114 > 120;
	}

	$effect(() => {
		void lightMode.current;
		readColor();
	});
</script>

<div>
	<div class="swatch" class:bright bind:this={swatch} style:background-color="var({variable})">
		{hex}
	</div>
	<p>{variable}</p>
</div>

<style>
	.swatch {
		display: grid;
		place-items: center;
		height: 48px;
		border: 1px solid var(--button-border);
		border-radius: 12px;
		color: white;
		font-family: 'IBM Plex Mono', monospace;
		font-size: 14px;
	}

	.bright {
		color: black;
	}

	p {
		margin-top: 6px;
		color: color-mix(in srgb, var(--foreground) 75%, var(--background));
		font-family: 'IBM Plex Mono', monospace;
		font-size: 13px;
		line-height: 1.3;
	}

	@media (max-width: 500px) {
		p {
			font-size: 11px;
		}
	}
</style>
