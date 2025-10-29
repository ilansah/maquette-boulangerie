<script lang="ts">
	import '../app.css';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<title>Créa'Pain - Boulangerie Artisanale</title>
	<meta name="description" content="Boulangerie artisanale à Lillers" />
</svelte:head>

<Header />
{@render children?.()}
<Footer />
