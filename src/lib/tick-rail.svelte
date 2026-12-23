<script lang="ts" module>
	export type TickRailItem = {
		id: string;
		label: string;
		description?: string;
	};
</script>

<script lang="ts">
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';

	const { items, label = 'On this page' }: { items: TickRailItem[]; label?: string } = $props();

	const REST_SCALE = 1 / 3;
	const CURRENT_SCALE = 2 / 3;
	const FALLOFF_ROWS = 3;
	const READ_LINE = 0.5;
	const OPEN_DELAY = 80;
	const CLOSE_DELAY = 120;
	const SCROLL_SETTLE = 150;
	const FADE_DURATION = 50;
	const SIDEWAYS_THRESHOLD = 2;

	const uid = $props.id();

	let ticks = $state() as HTMLElement;
	let current = $state(0);
	let preview = $state(0);
	let pointerRow = $state<number | null>(null);
	let focusedRow = $state<number | null>(null);
	let open = $state(false);

	const center = $derived(pointerRow ?? focusedRow);
	const previewItem = $derived(items[preview]);
	const currentItem = $derived(items[current]);

	let cardTimer: ReturnType<typeof setTimeout> | undefined;
	let settleTimer: ReturnType<typeof setTimeout> | undefined;
	let lastX: number | null = null;
	let dismissedRow: number | null = null;
	let settling = false;
	let frame = 0;

	function tickScale(index: number) {
		const minimum = index === current ? CURRENT_SCALE : REST_SCALE;
		if (center === null) return minimum;

		const distance = Math.min(Math.abs(index - center) / FALLOFF_ROWS, 1);
		const weight = (1 + Math.cos(Math.PI * distance)) / 2;
		return Math.max(REST_SCALE + (1 - REST_SCALE) * weight, minimum);
	}

	function scrollProgress(scrolled: number, distance: number, maxScroll: number) {
		if (maxScroll <= 0) return 1;
		return Math.min(Math.max(scrolled / Math.min(distance, maxScroll), 0), 1);
	}

	function trackSection() {
		frame = 0;
		const maxScroll = document.documentElement.scrollHeight - innerHeight;
		const leadIn = scrollProgress(scrollY, innerHeight * READ_LINE, maxScroll);
		const leadOut =
			1 - scrollProgress(maxScroll - scrollY, innerHeight * (1 - READ_LINE), maxScroll);

		// The read line sits at the center of the viewport. It starts at the top and ends at the bottom,
		// so the first section is always current at the top of the page and short sections at the end
		// aren't skipped.
		const line = innerHeight * (READ_LINE * leadIn + (1 - READ_LINE) * leadOut);

		let next = 0;
		items.forEach(({ id }, index) => {
			const section = document.getElementById(id);
			if (section && section.getBoundingClientRect().top <= line) next = index;
		});
		current = maxScroll > 0 ? next : 0;
	}

	function scheduleTrack() {
		frame ||= requestAnimationFrame(trackSection);
	}

	function settle() {
		settling = true;
		clearTimeout(settleTimer);
		settleTimer = setTimeout(() => (settling = false), SCROLL_SETTLE);
	}

	function handleScroll() {
		if (settling) settle();
		else scheduleTrack();
	}

	function closeCard() {
		clearTimeout(cardTimer);
		pointerRow = null;
		focusedRow = null;
		lastX = null;
		open = false;
	}

	function handlePointerMove(event: PointerEvent) {
		if (event.pointerType === 'touch') return;

		const { top, height } = ticks.getBoundingClientRect();
		const row = ((event.clientY - top) / height) * items.length - 0.5;
		const index = Math.min(Math.max(Math.round(row), 0), items.length - 1);
		if (index === dismissedRow) return;

		dismissedRow = null;
		pointerRow = row;
		preview = index;
		if (open) return;

		// Only open once sideways movement stops, so crossing the rail doesn't flash the card.
		if (lastX !== null && Math.abs(event.clientX - lastX) < SIDEWAYS_THRESHOLD) return;
		lastX = event.clientX;
		clearTimeout(cardTimer);
		cardTimer = setTimeout(() => (open = true), OPEN_DELAY);
	}

	function handlePointerEnter() {
		if (open) clearTimeout(cardTimer);
	}

	function handlePointerLeave() {
		clearTimeout(cardTimer);
		pointerRow = null;
		lastX = null;
		dismissedRow = null;

		if (focusedRow !== null) {
			preview = focusedRow;
			return;
		}
		cardTimer = setTimeout(() => (open = false), CLOSE_DELAY);
	}

	function handleFocus(event: FocusEvent, index: number) {
		if (!(event.currentTarget as HTMLElement).matches(':focus-visible')) return;
		clearTimeout(cardTimer);
		pointerRow = null;
		focusedRow = index;
		preview = index;
		open = true;
	}

	function handleBlur() {
		focusedRow = null;
		if (pointerRow === null) open = false;
	}

	function handleClick(event: MouseEvent, index: number) {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		cancelAnimationFrame(frame);
		frame = 0;
		closeCard();
		dismissedRow = index;
		current = index;
		settle();
	}

	function handleTickKeydown(event: KeyboardEvent, index: number) {
		const targets: Record<string, number> = {
			ArrowDown: Math.min(index + 1, items.length - 1),
			ArrowUp: Math.max(index - 1, 0),
			Home: 0,
			End: items.length - 1
		};
		const target = targets[event.key];
		if (target === undefined) return;

		event.preventDefault();
		ticks.querySelectorAll('a')[target].focus();
	}

	function handleWindowKeydown(event: KeyboardEvent) {
		if (event.key !== 'Escape' || !open) return;
		dismissedRow = preview;
		closeCard();
	}

	onMount(() => {
		trackSection();
		return () => {
			clearTimeout(cardTimer);
			clearTimeout(settleTimer);
			cancelAnimationFrame(frame);
		};
	});
</script>

<svelte:window onscroll={handleScroll} onresize={scheduleTrack} onkeydown={handleWindowKeydown} />

{#if items.length > 0}
	<div class="rail">
		<nav
			aria-label={label}
			style:--count={items.length}
			onpointerenter={handlePointerEnter}
			onpointerleave={handlePointerLeave}
		>
			<div class="ticks" role="presentation" bind:this={ticks} onpointermove={handlePointerMove}>
				{#each items as item, index (item.id)}
					<a
						class="tick"
						class:lit={center !== null && index === preview}
						href="#{item.id}"
						aria-label={item.label}
						aria-describedby={item.description ? `${uid}-${index}` : undefined}
						aria-current={index === current ? 'location' : undefined}
						onclick={(event) => handleClick(event, index)}
						onfocus={(event) => handleFocus(event, index)}
						onblur={handleBlur}
						onkeydown={(event) => handleTickKeydown(event, index)}
					>
						<span class="line" style:transform="scaleX({tickScale(index)})"></span>
					</a>
					{#if item.description}
						<span id="{uid}-{index}" hidden>{item.description}</span>
					{/if}
				{/each}
			</div>

			{#if currentItem}
				{#key current}
					<span
						class="current"
						class:hidden={open || center !== null}
						style:--row={current}
						aria-hidden="true"
						transition:fade={{ duration: FADE_DURATION }}
					>
						{currentItem.label}
					</span>
				{/key}
			{/if}

			{#if open && previewItem}
				<a
					class="card"
					href="#{previewItem.id}"
					style:--row={preview}
					tabindex="-1"
					aria-hidden="true"
					onclick={(event) => handleClick(event, preview)}
					transition:fade={{ duration: FADE_DURATION }}
				>
					{#key preview}
						<span class="preview">
							<span class="title">{previewItem.label}</span>
							{#if previewItem.description}
								<span class="description">{previewItem.description}</span>
							{/if}
						</span>
					{/key}
				</a>
			{/if}
		</nav>
	</div>
{/if}

<style>
	/* sits beside its nearest positioned ancestor and spans its height so that nav can stick */
	.rail {
		position: absolute;
		top: 0;
		bottom: 0;
		left: calc(100% + 8px);
		z-index: 10;
		width: 48px;
	}

	nav {
		--row-height: min(24px, calc((100vh - 64px) / var(--count)));
		position: sticky;
		top: 20px;
	}

	.tick {
		display: flex;
		align-items: center;
		height: var(--row-height);
		padding-left: 12px;
		color: color-mix(in srgb, var(--foreground) 50%, var(--actual-background-color));
	}

	.tick[aria-current] {
		color: var(--green-foreground);
	}

	.tick.lit {
		color: var(--foreground);
	}

	.tick:focus-visible {
		outline-offset: -2px;
		border-radius: 4px;
	}

	.line {
		width: 24px;
		height: 2px;
		border-radius: 1px;
		background-color: currentColor;
		transform-origin: left center;
		transition: transform 0.16s var(--ease);
	}

	.current {
		position: absolute;
		top: 0;
		left: 36px;
		/* stay within the space beside the content from Layout */
		max-width: calc((100vw - 1000px) / 2 - 52px);
		overflow: hidden;
		color: var(--green-foreground);
		font-size: 13px;
		font-weight: 600;
		line-height: 1.4;
		text-overflow: ellipsis;
		white-space: nowrap;
		pointer-events: none;
		transform: translateY(calc((var(--row) + 0.5) * var(--row-height) - 50%));
		transition: opacity 0.05s var(--ease);
	}

	.current.hidden {
		opacity: 0;
	}

	.card {
		position: absolute;
		top: 0;
		right: 100%;
		width: max-content;
		max-width: 260px;
		padding: 8px 12px;
		border: 1px solid var(--button-border);
		border-radius: var(--border-radius);
		box-shadow: var(--card-shadow);
		background-color: var(--background);
		color: var(--foreground);
		text-decoration: none;
		transform: translateY(calc((var(--row) + 0.5) * var(--row-height) - 50%));
		transition: transform 0.2s var(--ease);
	}

	.preview {
		display: block;
		animation: preview-in 0.18s var(--ease);
	}

	.title,
	.description {
		display: block;
		line-height: 1.4;
	}

	.title {
		font-size: 14px;
		font-weight: 600;
	}

	.description {
		margin-top: 2px;
		font-size: 13px;
		color: color-mix(in srgb, var(--foreground) 70%, var(--background));
	}

	@keyframes preview-in {
		from {
			opacity: 0;
			filter: blur(3px);
		}
	}

	/* below this width there isn't enough room beside the content for the section name */
	@media (max-width: 1299px) {
		.current {
			display: none;
		}
	}

	/* below this width the rail would overlap the 1040px wide content from Layout */
	@media (max-width: 1139px) {
		.rail {
			display: none;
		}
	}
</style>
