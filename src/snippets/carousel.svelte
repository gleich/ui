<script>
	import { Card, Carousel } from '@gleich/ui';
</script>

<Carousel>
	{#each { length: 8 }, i (i)}
		<Card>
			<div>Card {i + 1}</div>
		</Card>
	{/each}
</Carousel>

<style>
	div {
		display: grid;
		place-items: center;
		width: 200px;
		height: 100px;
	}
</style>
