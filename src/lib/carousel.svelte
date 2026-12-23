<script lang="ts">
	import type { Snippet } from 'svelte';

	const {
		autoplay = true,
		interval = 4,
		gap = 15,
		children
	}: {
		autoplay?: boolean;
		interval?: number;
		gap?: number;
		children: Snippet;
	} = $props();

	let carousel: HTMLElement;
	let track: HTMLDivElement;

	const presses = $state({ '-1': 0, '1': 0 });

	// where an unfinished scroll will end, so quick clicks move on from there
	let target: number | undefined;

	function move(direction: 1 | -1) {
		const end = track.scrollWidth - track.clientWidth;
		const current = target ?? track.scrollLeft;
		const stops = Array.from(track.children, (item) =>
			Math.min((item as HTMLElement).offsetLeft, end)
		);

		target =
			direction === 1
				? (stops.find((stop) => stop > current + 1) ?? 0)
				: (stops.findLast((stop) => stop < current - 1) ?? end);
		track.scrollTo({ left: target });
	}

	function press(direction: 1 | -1) {
		presses[direction]++;
		move(direction);
	}

	$effect(() => {
		if (!autoplay || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const timer = setInterval(() => {
			const inUse = carousel.matches(':hover, :has(:focus-visible)');
			if (!inUse) move(1);
		}, interval * 1000);
		return () => clearInterval(timer);
	});
</script>

{#snippet control(direction: 1 | -1, label: string, path: string)}
	<button onclick={() => press(direction)} aria-label={label} style:--direction={direction}>
		{#key presses[direction]}
			<svg
				class:pressed={presses[direction] > 0}
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2.5"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"><path d={path} /></svg
			>
		{/key}
	</button>
{/snippet}

<section bind:this={carousel} aria-label="Carousel">
	<div
		bind:this={track}
		class="track"
		style:gap={`${gap}px`}
		onscrollend={() => (target = undefined)}
	>
		{@render children()}
	</div>
	<div class="controls">
		{@render control(-1, 'Previous', 'm15 18-6-6 6-6')}
		{@render control(1, 'Next', 'm9 18 6-6-6-6')}
	</div>
</section>

<style>
	section {
		display: flex;
		flex-direction: column;
		gap: 10px;
		width: 100%;
		min-width: 0;
	}

	.controls {
		display: flex;
		justify-content: center;
		gap: 10px;
	}

	button {
		flex-shrink: 0;
		padding: 7px;
		overflow: hidden;
	}

	button:active {
		transform: scale(0.88);
	}

	svg {
		display: block;
		width: 16px;
		height: 16px;
		transition: translate 0.2s var(--ease);
	}

	button:hover svg {
		translate: calc(var(--direction) * 2px);
	}

	.pressed {
		animation: fly-through 0.35s;
	}

	/* the arrow leaves through one side of the button and comes back in from the other */
	@keyframes fly-through {
		0% {
			transform: translateX(0);
			animation-timing-function: ease-in;
		}
		40% {
			transform: translateX(calc(var(--direction) * 26px));
			animation-timing-function: step-end;
		}
		41% {
			transform: translateX(calc(var(--direction) * -26px));
			animation-timing-function: var(--ease);
		}
		100% {
			transform: translateX(0);
		}
	}

	.track {
		position: relative;
		display: flex;
		overflow-x: auto;
		padding-bottom: 1px;
		scroll-behavior: smooth;
		scroll-snap-type: x mandatory;
		scrollbar-width: none;
	}

	.track > :global(*) {
		flex: 0 0 auto;
		max-width: 100%;
		scroll-snap-align: start;
	}
</style>
