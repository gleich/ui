<script lang="ts">
	import { page } from '$app/state';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	const { href, children, ...rest }: HTMLAnchorAttributes & { href: string } = $props();

	const external = $derived.by(() => {
		const url = new URL(href, page.url);
		return url.protocol.startsWith('http') && url.origin !== page.url.origin;
	});
</script>

<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- the caller provides the href -->
<a {href} target={external ? '_blank' : undefined} {...rest}>{@render children?.()}</a>
