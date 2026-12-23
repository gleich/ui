<script lang="ts">
	const {
		invert = false,
		stroke = '6',
		letterScale = 1,
		animateIn = true
	}: {
		invert?: boolean;
		stroke?: string;
		letterScale?: number;
		animateIn?: boolean;
	} = $props();

	// how far each square ends up from the stack, in the order that they break off
	const angles = [67.5, 45, 20, 0];
</script>

<svg
	class:animate-in={animateIn}
	xmlns="http://www.w3.org/2000/svg"
	fill="none"
	viewBox="45 45 410 410"
>
	<g
		class="lines"
		stroke-width={stroke}
		style={`stroke: ${invert ? 'var(--background)' : 'var(--foreground)'}`}
	>
		{#each angles as angle, i (angle)}
			<rect
				x="100"
				y="100"
				width="300"
				height="300"
				rx="47"
				style:--angle={`${angle}deg`}
				style:--order={i}
			/>
		{/each}
	</g>
	<path
		class="letter"
		style:scale={letterScale}
		d="m198 241 1-3a99 99 0 0 1 4-12c2-5 6-8 10-8 3 0 6 1 8 4 2 2 4 4 4 8 6-8 13-12 21-12 4 0 7 1 10 3s4 6 5 10c6-8 13-13 21-13 5 0 8 2 11 4s5 6 5 11c0 6-3 17-9 32l-3 11c0 3 1 4 3 4 6 0 10-6 14-18l1-2h1l2 1v3a47 47 0 0 1-6 12l-5 5c-2 2-4 3-7 3s-6-2-8-4-3-5-3-8l2-9c6-16 9-27 9-32 0-6-2-9-7-9-7 0-14 5-20 15l-4 10a125 125 0 0 0-2 10l-6 23c-1 2-2 4-5 4l-3-2-1-2v-2l10-38 1-9c0-6-2-9-7-9-7 0-14 5-20 15l-3 10-2 5-1 5-5 23c-1 2-3 4-6 4l-3-2-1-2 1-2 11-43 1-8c0-4-2-5-4-5s-4 1-6 4l-4 13-1 3h-2l-2-1Z"
		style={`fill: ${invert ? 'var(--background)' : 'var(--foreground)'}`}
	/>
</svg>

<style>
	svg {
		height: 100%;
		width: 100%;
	}

	.lines,
	.letter,
	rect {
		transform-origin: 250px 250px;
		transform-box: view-box;
	}

	.lines {
		animation: spin infinite 20s linear;
		will-change: transform;
	}

	rect {
		transform: rotate(var(--angle));
	}

	.animate-in .lines {
		animation-delay: 0.4s;
	}

	.animate-in rect {
		animation: break-off 0.9s cubic-bezier(0.34, 1.45, 0.64, 1) calc(0.4s + var(--order) * 0.2s)
			backwards;
	}

	@keyframes break-off {
		from {
			transform: rotate(0deg);
		}
	}

	@keyframes spin {
		from {
			transform: rotate(0deg);
		}

		to {
			transform: rotate(360deg);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.lines,
		.animate-in rect {
			animation: none;
		}
	}
</style>
