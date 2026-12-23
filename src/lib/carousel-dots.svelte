<!-- worm dots from https://microinteractions.dev/worm-dots -->
<script lang="ts">
	import { fade } from 'svelte/transition';

	const {
		count,
		position,
		destination,
		onselect,
		onscrub
	}: {
		count: number;
		position: number;
		destination: number;
		onselect: (index: number) => void;
		onscrub: (position: number) => void;
	} = $props();

	const DRAG_THRESHOLD = 4;
	const CATCH_UP = 60;
	const CAUGHT_UP = 0.05;

	let strip: HTMLDivElement;
	let hovered = $state<number | null>(null);
	let dragging = $state(false);

	let pressedX: number | null = null;
	let goal = 0;
	let frame = 0;

	// the front of the worm moves during the first half of the way to the next dot, the back during the second
	const current = $derived(Math.round(position));
	const start = $derived(Math.floor(position));
	const front = $derived(start + smoothstep((position - start) * 2));
	const back = $derived(start + smoothstep((position - start) * 2 - 1));

	function smoothstep(value: number) {
		const t = Math.min(Math.max(value, 0), 1);
		return t * t * (3 - 2 * t);
	}

	function follow() {
		let previous = performance.now();
		let caughtUp = false;

		function step(now: number) {
			const elapsed = Math.max(now - previous, 0);
			previous = now;
			caughtUp ||= Math.abs(goal - position) < CAUGHT_UP;
			const blend = caughtUp ? 1 : 1 - Math.exp(-elapsed / CATCH_UP);
			onscrub(position + (goal - position) * blend);
			frame = requestAnimationFrame(step);
		}
		frame = requestAnimationFrame(step);
	}

	function handlePointerDown(event: PointerEvent) {
		if (event.button === 0 && event.isPrimary) pressedX = event.clientX;
	}

	function handlePointerMove(event: PointerEvent) {
		if (pressedX === null || !event.isPrimary) return;
		if (!dragging && Math.abs(event.clientX - pressedX) < DRAG_THRESHOLD) return;

		const { left, width } = strip.getBoundingClientRect();
		const dot = ((event.clientX - left) / width) * count - 0.5;
		goal = Math.min(Math.max(dot, 0), count - 1);
		if (event.pointerType === 'mouse') hovered = Math.round(goal);
		if (dragging) return;

		dragging = true;
		strip.setPointerCapture(event.pointerId);
		follow();
	}

	function handlePointerEnd(event: PointerEvent) {
		if (!event.isPrimary) return;
		pressedX = null;
		if (!dragging) return;

		dragging = false;
		cancelAnimationFrame(frame);
		onselect(event.type === 'pointerup' ? Math.round(goal) : current);
	}

	function handleKeydown(event: KeyboardEvent) {
		const targets: Record<string, number> = {
			ArrowLeft: Math.max(destination - 1, 0),
			ArrowRight: Math.min(destination + 1, count - 1),
			Home: 0,
			End: count - 1
		};
		const target = targets[event.key];
		if (target === undefined) return;

		event.preventDefault();
		strip.querySelectorAll('button')[target].focus({ preventScroll: true });
		onselect(target);
	}

	$effect(() => () => cancelAnimationFrame(frame));
</script>

<svelte:window onpointerup={handlePointerEnd} onpointercancel={handlePointerEnd} />

<div
	bind:this={strip}
	class="strip"
	class:dragging
	role="group"
	aria-label="Choose position"
	style:--count={count}
	onpointerdown={handlePointerDown}
	onpointermove={handlePointerMove}
	onpointerleave={() => (hovered = null)}
>
	{#if hovered !== null}
		<span
			class="ring"
			class:wide={hovered === current}
			style:--dot={hovered}
			transition:fade={{ duration: 80 }}
		></span>
	{/if}
	{#each { length: count }, index (index)}
		<button
			aria-label={`Position ${index + 1} of ${count}`}
			aria-current={index === current ? 'true' : undefined}
			tabindex={index === current ? 0 : -1}
			onclick={() => onselect(index)}
			onkeydown={handleKeydown}
			onpointerenter={(event) => {
				if (event.pointerType === 'mouse') hovered = index;
			}}
		></button>
	{/each}
	<span class="worm" style:--back={back} style:--front={front}></span>
</div>

<style>
	.strip {
		--dot-size: 6px;
		--worm-size: 12px;
		position: relative;
		display: flex;
		flex: 0 1 calc(var(--count) * 24px);
		min-width: 0;
		cursor: pointer;
		touch-action: pan-y;
		user-select: none;
		-webkit-user-select: none;
		-webkit-tap-highlight-color: transparent;
	}

	.dragging {
		cursor: grabbing;
	}

	button {
		position: relative;
		flex: 1;
		min-width: 0;
		height: 30px;
		padding: 0;
		background: none;
		box-shadow: none;
		cursor: inherit;
	}

	button:active {
		transform: none;
	}

	button:focus-visible {
		outline: none;
	}

	button::before {
		content: '';
		position: absolute;
		top: calc(50% - var(--dot-size) / 2);
		left: calc(50% - var(--dot-size) / 2);
		width: var(--dot-size);
		height: var(--dot-size);
		border-radius: 999px;
		background-color: color-mix(in srgb, var(--foreground) 40%, var(--background));
	}

	/* follows the scroll, so it has no transition of its own */
	.worm {
		position: absolute;
		top: calc(50% - var(--dot-size) / 2);
		left: calc((var(--back) + 0.5) / var(--count) * 100% - var(--worm-size) / 2);
		width: calc((var(--front) - var(--back)) / var(--count) * 100% + var(--worm-size));
		height: var(--dot-size);
		border-radius: 999px;
		background-color: var(--foreground);
		pointer-events: none;
	}

	.strip:has(:focus-visible) .worm {
		outline: 2px solid var(--blue-foreground);
		outline-offset: 2px;
	}

	.ring {
		--ring-width: 16px;
		position: absolute;
		top: calc(50% - 8px);
		left: calc((var(--dot) + 0.5) / var(--count) * 100% - var(--ring-width) / 2);
		width: var(--ring-width);
		height: 16px;
		border-radius: 999px;
		background-color: color-mix(in srgb, var(--foreground) 12%, transparent);
		pointer-events: none;
		transition:
			left 0.08s var(--ease),
			width 0.08s var(--ease);
	}

	.wide {
		--ring-width: 22px;
	}
</style>
