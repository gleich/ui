<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Layout } from '@gleich/ui';
	import '@gleich/ui/styles.css';

	const { children }: { children: Snippet } = $props();
</script>

<Layout repo="gleich/ui">
	{@render children()}
</Layout>
