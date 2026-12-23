<script lang="ts">
	import Logo from './logo.svelte';

	const {
		width = '60px',
		height = width,
		animateIn = true
	}: { width?: string; height?: string; animateIn?: boolean } = $props();
</script>

<div class="logo" style:--width={width} style:--height={height}>
	<Logo stroke="7" letterScale={1.25} {animateIn} />
</div>

<style>
	.logo {
		width: var(--width);
		height: var(--height);
		border: 1px solid var(--border);
		box-shadow: var(--surface-shadow);
		background-color: var(--background);
		background-image: var(--surface-gradient);
		border-radius: var(--border-radius);
		padding: 3px;
	}
</style>
