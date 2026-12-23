<script>
	import { Section, TickRail } from '@gleich/ui';

	const items = [
		{ id: 'about', label: 'About', description: 'Who I am' },
		{ id: 'projects', label: 'Projects', description: 'What I have built' }
	];
</script>

<div>
	<TickRail {items} />

	<Section id="about" name="About">
		<p>About content</p>
	</Section>
	<Section id="projects" name="Projects">
		<p>Projects content</p>
	</Section>
</div>

<style>
	div {
		position: relative;
	}
</style>
