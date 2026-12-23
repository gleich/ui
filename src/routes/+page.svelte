<script>
	import Card from '$lib/card.svelte';
	import Copyright from '$lib/copyright.svelte';
	import DynamicHead from '$lib/dynamic-head.svelte';
	import Error from '$lib/error.svelte';
	import Image from '$lib/image.svelte';
	import Link from '$lib/link.svelte';
	import Logo from '$lib/logo.svelte';
	import NavLogo from '$lib/nav-logo.svelte';
	import Scrolling from '$lib/scrolling.svelte';
	import Section from '$lib/section.svelte';
	import TickRail from '$lib/tick-rail.svelte';
	import Color from './color.svelte';

	// laid out in rows of three
	const colors = [
		'--green-foreground',
		'--green-background',
		'--green-border',
		'--yellow-foreground',
		'--yellow-background',
		'--yellow-border',
		'--red-foreground',
		'--red-background',
		'--red-border',
		'--blue-foreground',
		'--button-background',
		'--border',
		'--background',
		'--actual-background-color',
		'--section-name-background-color'
	];

	const sections = [
		{ id: 'colors', label: 'Colors', description: 'Color variables for light and dark mode' },
		{ id: 'link', label: '<Link/>', description: 'Link with an arrow when it is external' },
		{ id: 'button', label: '<button/>', description: 'Default button styling' },
		{ id: 'error', label: '<Error/>', description: 'Error message' },
		{ id: 'image', label: '<Image/>', description: 'Image with a blur hash placeholder' },
		{ id: 'layout', label: '<Layout/>', description: 'Centered page content with a max width' },
		{ id: 'scrolling', label: '<Scrolling/>', description: 'Text that scrolls when it overflows' },
		{ id: 'card', label: '<Card/>', description: 'Bordered container' },
		{ id: 'section', label: '<Section/>', description: 'Card with a labeled header' },
		{ id: 'copyright', label: '<Copyright/>', description: 'Copyright footer' },
		{ id: 'logo', label: '<Logo/>', description: 'Logo on its own' },
		{ id: 'nav-logo', label: '<NavLogo/>', description: 'Logo sized for navigation' },
		{
			id: 'tick-rail',
			label: '<TickRail/>',
			description: 'Table of contents that follows the scroll'
		}
	];
</script>

<DynamicHead
	title="ui.mattglei.ch"
	description="Shared UI components used across my personal projects"
	manifest="/site.webmanifest"
/>

<main>
	<div class="title">
		<div class="logo">
			<NavLogo />
		</div>

		<h1>@gleich/ui</h1>
	</div>

	<p class="description">
		Shared <Link href="https://svelte.dev">Svelte</Link> components used across a number of my personal
		projects.
	</p>

	<p class="install">
		Installed with
		<span class="install-cmd">npm install -D @gleich/ui</span>
	</p>

	<div class="sections">
		<TickRail items={sections} />

		<Section id="colors" name="Colors">
			<div class="colors">
				{#each colors as variable (variable)}
					<Color {variable} />
				{/each}
			</div>
		</Section>

		<Section id="link" name="<Link/>">
			<p>External links open in a new tab and have an arrow that moves on hover.</p>
			<p>External: <Link href="https://mattglei.ch">mattglei.ch</Link></p>
			<p>Internal: <Link href="#colors">Colors</Link></p>
		</Section>

		<Section id="button" name="<button/>">
			<button class="button-demo">Demo</button>
		</Section>

		<Section id="error" name="<Error/>">
			<Error msg="Error demo" />
		</Section>

		<Section id="image" name="<Image/>">
			<p>
				Allows for a blur hash to be provided and swapped out once the image has loaded in. Similar
				to Next.js's Image component.
			</p>
			<Image
				src="https://mattglei.ch/opengraph.png"
				width={1200}
				height={630}
				alt="Opengraph demo image"
			/>
		</Section>

		<Section id="layout" name="<Layout/>">
			<p>
				Aligns the content to the middle, makes the width max out at 1040px, and adds padding in all
				directions.
			</p>
		</Section>

		<Section id="scrolling" name="<Scrolling/>">
			<div class="scrolling-demo">
				<Scrolling>This text scrolls when the text element overflows</Scrolling>
			</div>
		</Section>

		<Section id="card" name="<Card/>">
			<Card>
				<p>Card</p>
			</Card>
		</Section>

		<Section id="section" name="<Section/>">
			<p>Card with its name in a tab at the top left. This page is built with it.</p>
			<Section id="section-demo" name="Demo">
				<p>Section content</p>
			</Section>
		</Section>

		<Section id="copyright" name="<Copyright/>">
			<Copyright repo="gleich/ui" />
		</Section>

		<Section id="logo" name="<Logo/>">
			<div class="logo-demo">
				<Logo />
			</div>
		</Section>

		<Section id="nav-logo" name="<NavLogo/>">
			<NavLogo />
		</Section>

		<Section id="tick-rail" name="<TickRail/>">
			<p>
				Table of contents beside the right edge of its nearest positioned ancestor, centered
				vertically on the screen. The current tick follows the scroll, and hovering a tick previews
				its section. Hidden on viewports under 1140px wide.
			</p>
		</Section>
	</div>
</main>

<style>
	.title h1 {
		font-size: 35px;
	}

	.install {
		margin-top: 5px;
	}

	.install-cmd {
		background-color: var(--green-background);
		color: var(--green-foreground);
		padding: 0px 5px;
		border: 1px solid var(--green-border);
		border-radius: 2px;
		font-family: 'IBM Plex Mono';
		font-size: 15px;
	}

	.sections {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 20px;
		margin-top: 20px;
	}

	.description {
		margin-top: 20px;
	}

	.title {
		display: flex;
		gap: 20px;
		align-items: center;
	}

	.colors {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 14px 12px;
	}

	.button-demo {
		align-self: flex-start;
		padding: 10px 20px;
	}

	.scrolling-demo {
		width: 200px;
	}

	.logo-demo {
		width: 100px;
		height: 100px;
	}
</style>
