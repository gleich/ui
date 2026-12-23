<script lang="ts">
	import { page } from '$app/state';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	const { href, children, ...rest }: HTMLAnchorAttributes & { href: string } = $props();

	const external = $derived.by(() => {
		const url = new URL(href, page.url);
		return url.protocol.startsWith('http') && url.origin !== page.url.origin;
	});
</script>

<!-- the word joiner stops the arrow from wrapping onto its own line -->
<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- the caller provides the href -->
<a {href} target={external ? '_blank' : undefined} {...rest}
	>{@render children?.()}{#if external}&NoBreak;<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2.5"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"><path d="M7 17 17 7" /><path class="head" d="M7 17 17 7M8 7h9v9" /></svg
		>{/if}</a
>

<style>
	svg {
		width: 0.85em;
		height: 0.85em;
		margin-left: 0.15em;
		vertical-align: -0.12em;
		overflow: visible;
	}

	/* slides along a second tail that stays in place, so the arrow looks like it gets longer */
	.head {
		transition: transform 0.2s var(--ease);
	}

	a:hover .head,
	a:focus-visible .head {
		transform: translate(5px, -5px);
	}
</style>
