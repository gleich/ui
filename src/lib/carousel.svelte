<script lang="ts">
	import type { Snippet } from 'svelte';
	import CarouselDots from './carousel-dots.svelte';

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
	let toggle = $state<HTMLButtonElement>();

	let stopped = $state(false);

	// the scroll positions that the track can rest at, items that share the last screen share a stop
	let stops = $state<number[]>([]);
	let scrollLeft = $state(0);

	// the scroll position measured in stops, so 1.5 is halfway between the second and third
	const position = $derived.by(() => {
		const index = stops.findLastIndex((stop) => stop <= scrollLeft);
		if (index === -1 || index === stops.length - 1) return Math.max(index, 0);
		return index + (scrollLeft - stops[index]) / (stops[index + 1] - stops[index]);
	});

	// where an unfinished scroll will end, so quick clicks move on from there
	let target = $state<number>();
	const destination = $derived(target === undefined ? Math.round(position) : stops.indexOf(target));
	let scrubbing = false;

	function measure() {
		const start = parseFloat(getComputedStyle(track).scrollPaddingLeft);
		const end = track.scrollWidth - track.clientWidth;
		stops = Array.from(track.children, (item) =>
			Math.min((item as HTMLElement).offsetLeft - start, end)
		).filter((stop, i, all) => i === 0 || stop - all[i - 1] > 1);
		scrollLeft = track.scrollLeft;
	}

	function scrollTo(left: number) {
		target = left;
		track.scrollTo({ left });
	}

	function move(direction: 1 | -1) {
		const current = target ?? track.scrollLeft;
		scrollTo(
			direction === 1
				? (stops.find((stop) => stop > current + 1) ?? 0)
				: (stops.findLast((stop) => stop < current - 1) ?? stops[stops.length - 1])
		);
	}

	function scrub(position: number) {
		scrubbing = true;
		track.style.scrollSnapType = 'none';

		const index = Math.floor(position);
		const next = stops[index + 1] ?? stops[index];
		const left = stops[index] + (next - stops[index]) * (position - index);
		track.scrollTo({ left, behavior: 'instant' });
		scrollLeft = left;
	}

	function select(index: number) {
		scrubbing = false;
		if (Math.abs(track.scrollLeft - stops[index]) < 1) finishScroll();
		else scrollTo(stops[index]);
	}

	// snapping waits for the scroll to end, turning it on any earlier would jump to the nearest item
	function finishScroll() {
		if (scrubbing) return;
		target = undefined;
		track.style.scrollSnapType = '';
	}

	$effect(() => {
		const sizes = new ResizeObserver(measure);
		const observeSizes = () => {
			sizes.disconnect();
			for (const element of [track, ...track.children]) sizes.observe(element);
		};
		const items = new MutationObserver(() => {
			// snapping follows the item that was first, which would hide any items added before it
			if ((target ?? scrollLeft) < 1) track.scrollTo({ left: 0, behavior: 'instant' });
			observeSizes();
		});

		observeSizes();
		items.observe(track, { childList: true });
		return () => {
			sizes.disconnect();
			items.disconnect();
		};
	});

	$effect(() => {
		if (!autoplay || stopped || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const timer = setInterval(() => {
			const inUse = carousel.matches(':hover, :has(:focus-visible)');
			// the pointer and focus stay on the toggle after pressing it, which should not hold up the scroll
			const onToggle = toggle?.matches(':hover, :focus-visible');
			if ((!inUse || onToggle) && !scrubbing) move(1);
		}, interval * 1000);
		return () => clearInterval(timer);
	});
</script>

{#snippet control(direction: 1 | -1, label: string)}
	<button onclick={() => move(direction)} aria-label={label} style:--direction={direction}>
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
		>
			<path class="chevron" d="M10 7L15 12L10 17" />
			<path class="stem" d="M8 12H16" />
		</svg>
	</button>
{/snippet}

<section bind:this={carousel} aria-label="Carousel">
	<div
		bind:this={track}
		class="track"
		style:gap={`${gap}px`}
		onscroll={() => (scrollLeft = track.scrollLeft)}
		onscrollend={finishScroll}
	>
		{@render children()}
	</div>
	<div class="controls">
		{@render control(-1, 'Previous')}
		{#if stops.length > 1}
			<CarouselDots
				count={stops.length}
				{position}
				{destination}
				onselect={select}
				onscrub={scrub}
			/>
		{/if}
		{@render control(1, 'Next')}
		{#if autoplay && stops.length > 1}
			<button
				bind:this={toggle}
				class="toggle"
				onclick={() => (stopped = !stopped)}
				aria-label={stopped ? 'Start autoscroll' : 'Stop autoscroll'}
			>
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d={stopped ? 'M9 7L16 12L9 17Z' : 'M9 7V17M15 7V17'} />
				</svg>
			</button>
		{/if}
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
		padding: 5px;
	}

	button:active {
		transform: scale(0.88);
	}

	svg {
		display: block;
		width: 20px;
		height: 20px;
		/* drawn pointing right, mirrored for the previous button */
		scale: var(--direction, 1) 1;
	}

	/* the stem grows into the chevron to form an arrow, from https://microinteractions.dev/chevron-morph */
	.chevron,
	.stem {
		transition:
			opacity 0.19s var(--ease),
			transform 0.19s var(--ease);
	}

	.stem {
		opacity: 0;
		transform: scaleX(0.5);
		transform-box: fill-box;
		transform-origin: left center;
	}

	button:focus-visible .chevron {
		transform: translateX(2px);
		transition-duration: 0s;
	}

	button:focus-visible .stem {
		opacity: 1;
		transform: none;
		transition-duration: 0s;
	}

	@media (hover: hover) and (pointer: fine) {
		button:hover .chevron {
			transform: translateX(2px);
		}

		button:hover .stem {
			opacity: 1;
			transform: none;
		}
	}

	/* autoscroll never runs with reduced motion, so there is nothing to stop */
	@media (prefers-reduced-motion: reduce) {
		.toggle {
			display: none;
		}
	}

	.track {
		position: relative;
		display: flex;
		overflow-x: auto;
		/* room for the shadows of the items, which the track would otherwise clip */
		padding: 0 10px 10px;
		scroll-padding-left: 10px;
		margin-bottom: -10px;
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
