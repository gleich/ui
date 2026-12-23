<script lang="ts">
	const { variable }: { variable: string } = $props();
</script>

<div>
	<div class="swatch" style:background-color="var({variable})"></div>
	<p>{variable}</p>
</div>

<style>
	.swatch {
		height: 48px;
		border: 1px solid var(--button-border);
		border-radius: 8px;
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
