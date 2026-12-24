<script module lang="ts">
	export interface OpenGraphImage {
		url: string;
		width: number;
		height: number;
		alt?: string;
	}
</script>

<script lang="ts">
	import { page } from '$app/state';

	const {
		title,
		description,
		siteName = page.url.host,
		type = 'website',
		opengraphImage = {
			url: 'https://mattglei.ch/opengraph.png',
			width: 1200,
			height: 630
		},
		iconRoot = 'https://mattglei.ch',
		manifest,
		noindex = false
	}: {
		title: string;
		description: string;
		siteName?: string;
		type?: 'website' | 'article' | 'profile';
		opengraphImage?: OpenGraphImage;
		iconRoot?: string;
		manifest?: string;
		noindex?: boolean;
	} = $props();

	const canonicalUrl = $derived(`https://${page.url.host}${page.url.pathname.replace(/\/$/, '')}`);
</script>

<svelte:head>
	<title>{title}</title>
	<link rel="canonical" href={canonicalUrl} />
	<meta name="description" content={description} />
	<meta name="author" content="Matt Gleich" />
	{#if noindex}
		<meta name="robots" content="noindex" />
	{/if}

	<!-- theme -->
	<meta name="theme-color" media="(prefers-color-scheme: light)" content="#f4f4f4" />
	<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#222328" />
	{#if manifest}
		<link rel="manifest" href={manifest} />
	{/if}

	<!-- icons -->
	<link rel="apple-touch-icon" href={`${iconRoot}/apple-touch-icon.png`} sizes="180x180" />
	<link
		rel="icon"
		type="image/png"
		sizes="192x192"
		href={`${iconRoot}/android-chrome-192x192.png`}
	/>
	<link
		rel="icon"
		type="image/png"
		sizes="512x512"
		href={`${iconRoot}/android-chrome-512x512.png`}
	/>
	<link rel="icon" type="image/png" sizes="32x32" href={`${iconRoot}/favicon-32x32.png`} />
	<link rel="icon" type="image/png" sizes="16x16" href={`${iconRoot}/favicon-16x16.png`} />
	<link rel="mask-icon" href={`${iconRoot}/safari-pinned-tab.svg`} color="#292b2d" />
	<link rel="icon" href={`${iconRoot}/favicon.ico`} />

	<!-- opengraph -->
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:site_name" content={siteName} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:type" content={type} />
	<meta property="og:image" content={opengraphImage.url} />
	<meta property="og:image:width" content={opengraphImage.width.toString()} />
	<meta property="og:image:height" content={opengraphImage.height.toString()} />
	{#if opengraphImage.alt}
		<meta property="og:image:alt" content={opengraphImage.alt} />
	{/if}

	<!-- twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:creator" content="@matt_gleich" />
	{#if opengraphImage.alt}
		<meta name="twitter:image:alt" content={opengraphImage.alt} />
	{/if}
</svelte:head>
