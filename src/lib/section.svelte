<script lang="ts">
	import type { Snippet } from 'svelte';
	import Card from './card.svelte';

	const {
		name,
		id = name.toLowerCase(),
		children
	}: { name: string; id?: string; children: Snippet } = $props();
</script>

<Card padding="0">
	<section {id}>
		<h2>{name}</h2>
		<div class="children">
			{@render children()}
		</div>
	</section>
</Card>

<style>
	section {
		display: flex;
		flex-direction: column;
		width: 100%;
	}

	h2 {
		align-self: flex-start;
		font-size: 22px;
		background-color: var(--section-name-background-color);
		border: 1px solid var(--border);
		border-top: 0;
		border-left: 0;
		padding: 2px 15px 3px;
		border-bottom-right-radius: var(--border-radius);
		box-shadow: inset 0px 0px 6px var(--box-shadow-color);
	}

	.children {
		padding: 10px;
		display: flex;
		flex-direction: column;
		gap: var(--section-content-gap, 15px);
	}

	@media (max-width: 450px) {
		.children {
			padding: 5px;
		}

		h2 {
			padding-top: 3px;
			padding-bottom: 4px;
		}
	}

	@media (max-width: 370px) {
		h2 {
			padding-left: 8px;
			padding-right: 8px;
			box-shadow: inset 0px 0px 4px var(--box-shadow-color);
		}
	}
</style>
