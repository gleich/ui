<script>
	import Card from '$lib/card.svelte';
	import Copyright from '$lib/copyright.svelte';
	import DynamicHead from '$lib/dynamic-head.svelte';
	import Error from '$lib/error.svelte';
	import Image from '$lib/image.svelte';
	import Logo from '$lib/logo.svelte';
	import NavLogo from '$lib/nav-logo.svelte';
	import Scrolling from '$lib/scrolling.svelte';
	import TickRail from '$lib/tick-rail.svelte';
	import Color from './color.svelte';

	const sections = [
		{ id: 'colors', label: 'Colors', description: 'Color variables for light and dark mode' },
		{ id: 'link', label: '<a/>', description: 'Default link styling' },
		{ id: 'button', label: '<button/>', description: 'Default button styling' },
		{ id: 'error', label: '<Error/>', description: 'Error message' },
		{ id: 'image', label: '<Image/>', description: 'Image with a blur hash placeholder' },
		{ id: 'layout', label: '<Layout/>', description: 'Centered page content with a max width' },
		{ id: 'scrolling', label: '<Scrolling/>', description: 'Text that scrolls when it overflows' },
		{ id: 'card', label: '<Card/>', description: 'Bordered container' },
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

<TickRail items={sections} />

<main>
	<div class="title">
		<div class="logo">
			<NavLogo />
		</div>

		<h1>@gleich/ui</h1>
	</div>

	<p class="description">
		Shared <a href="https://svelte.dev" target="_blank">Svelte</a> components used across a number of
		my personal projects.
	</p>

	<p class="install">
		Installed with
		<span class="install-cmd">npm install -D @gleich/ui</span>
	</p>

	<section id="colors">
		<h2>Colors</h2>

		<div class="colors">
			<Color variable="--green-foreground" />
			<Color variable="--green-border" />
			<Color variable="--green-background" />

			<Color variable="--yellow-foreground" />
			<Color variable="--yellow-background" />
			<Color variable="--yellow-border" />

			<Color variable="--red-foreground" />
			<Color variable="--red-background" />
			<Color variable="--red-border" />

			<Color variable="--button-background" />
			<Color variable="--border" />
			<Color variable="--background" />
			<Color variable="--actual-background-color" />
			<Color variable="--section-name-background-color" />

			<Color variable="--blue-foreground" />
		</div>
	</section>

	<section id="link">
		<h2>&lt;a/&gt;</h2>
		<a href="https://mattglei.ch" target="_blank">mattglei.ch</a>
	</section>

	<section id="button">
		<h2>&lt;button/&gt;</h2>
		<button class="button-demo">Demo</button>
	</section>

	<section id="error">
		<h2>&lt;Error/&gt;</h2>
		<Error msg="Error demo" />
	</section>

	<section id="image">
		<h2>&lt;Image/&gt;</h2>
		<p>
			Allows for a blur hash to be provided and swapped out once the image has loaded in. Similar to
			Next.js's Image component.
		</p>
		<Image
			src="https://mattglei.ch/opengraph.png"
			width={1200}
			height={630}
			alt="Opengraph demo image"
		/>
	</section>

	<section id="layout">
		<h2>&lt;Layout/&gt;</h2>
		<p>
			Aligns the content to the middle, makes the width max out at 1040px, and adds padding in all
			directions.
		</p>
	</section>

	<section id="scrolling">
		<h2>&lt;Scrolling/&gt;</h2>
		<div class="scrolling-demo">
			<Scrolling>This text scrolls when the text element overflows</Scrolling>
		</div>
	</section>

	<section id="card">
		<h2>&lt;Card/&gt;</h2>
		<Card>
			<p>Card</p>
		</Card>
	</section>

	<section id="copyright">
		<h2>&lt;Copyright/&gt;</h2>
		<Copyright repo="gleich/ui" />
	</section>

	<section id="logo">
		<h2>&lt;Logo/&gt;</h2>
		<div class="logo-demo">
			<Logo />
		</div>
	</section>

	<section id="nav-logo">
		<h2>&lt;NavLogo/&gt;</h2>
		<NavLogo />
	</section>

	<section id="tick-rail">
		<h2>&lt;TickRail/&gt;</h2>
		<p>
			Table of contents fixed to the left side of the page. The current tick follows the scroll, and
			hovering a tick previews its section. Hidden on viewports under 1140px wide.
		</p>
	</section>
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

	section {
		border: 1px solid var(--button-border);
		padding: 10px;
		margin: 20px 0;
		scroll-margin-top: 20px;
		box-shadow: var(--card-shadow);
		border-radius: var(--border-radius);
		background-color: var(--background);
	}

	section h2 {
		margin-bottom: 20px;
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
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}

	.button-demo {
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
