<script>
	import Card from '$lib/card.svelte';
	import Carousel from '$lib/carousel.svelte';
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
		{
			id: 'carousel',
			label: '<Carousel/>',
			description: 'Row of elements that scrolls through itself'
		},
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

	const installCommand = 'npm install -D @gleich/ui';
	let copied = $state(false);
	let copiedTimeout = 0;

	async function copyInstallCommand() {
		await navigator.clipboard.writeText(installCommand);
		copied = true;
		clearTimeout(copiedTimeout);
		copiedTimeout = window.setTimeout(() => (copied = false), 1000);
	}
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

		<a
			class="npm"
			href="https://www.npmjs.com/package/@gleich/ui"
			target="_blank"
			aria-label="View @gleich/ui on npm"
		>
			<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
				<path
					d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z"
				/>
			</svg>
			<span>npm</span>
		</a>
	</div>

	<p class="description">
		Shared <Link href="https://svelte.dev">Svelte</Link> components used across a number of my personal
		projects.
	</p>

	<p class="install">
		Installed with
		<span class="install-cmd">
			{installCommand}
			<button
				class="copy"
				class:copied
				onclick={copyInstallCommand}
				aria-label={copied ? 'Copied' : 'Copy install command'}
			>
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					{#if copied}
						<path d="M20 6 9 17l-5-5" />
					{:else}
						<rect x="9" y="9" width="12" height="12" rx="2" />
						<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
					{/if}
				</svg>
			</button>
		</span>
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

		<Section id="carousel" name="<Carousel/>">
			<p>
				Scrolls through its children on a timer, pausing while it is hovered or focused. The
				buttons, dots, and swiping move it manually.
			</p>
			<Carousel>
				{#each { length: 8 }, i (i)}
					<Card>
						<div class="carousel-demo">Card {i + 1}</div>
					</Card>
				{/each}
			</Carousel>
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
		display: inline-flex;
		align-items: center;
		gap: 4px;
		background-color: var(--green-background);
		color: var(--green-foreground);
		padding: 0px 2px 0px 6px;
		border: 1px solid var(--green-border);
		border-radius: 6px;
		font-family: 'IBM Plex Mono';
		font-size: 15px;
	}

	.copy {
		display: flex;
		padding: 4px;
		background: none;
		box-shadow: none;
		color: inherit;
		border-radius: 4px;
		transition-duration: 0.1s;
	}

	.copy:hover {
		background-color: var(--green-border);
	}

	.copy:active {
		transform: scale(0.8);
	}

	.copy.copied {
		background-color: var(--green-foreground);
		color: var(--green-background);
	}

	.copy svg {
		width: 14px;
		height: 14px;
	}

	.copied svg {
		animation: pop 0.2s var(--ease);
	}

	@keyframes pop {
		0% {
			transform: scale(0.3);
		}
		50% {
			transform: scale(1.35);
		}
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

	.npm {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-left: auto;
		padding: 8px 12px;
		background-color: var(--red-background);
		color: var(--red-foreground);
		border: 1px solid var(--red-border);
		border-radius: var(--border-radius);
		font-weight: 600;
		line-height: 1;
		text-decoration: none;
		transition: background-color 0.15s var(--ease);
	}

	.npm:hover {
		background-color: color-mix(in srgb, var(--red-background), var(--red-border) 35%);
	}

	.npm svg {
		width: 18px;
		height: 18px;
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

	.carousel-demo {
		display: grid;
		place-items: center;
		width: 200px;
		height: 100px;
	}

	.logo-demo {
		width: 100px;
		height: 100px;
	}

	@media (max-width: 450px) {
		.title {
			gap: 10px;
		}

		.title h1 {
			font-size: min(35px, 9vw);
		}

		.npm {
			padding: 8px;
		}

		.npm span {
			display: none;
		}
	}
</style>
