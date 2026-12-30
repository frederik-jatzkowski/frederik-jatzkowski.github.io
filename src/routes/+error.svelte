<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import A from '#lib/shared/presentation/typography/A.svelte';
	import H1 from '#lib/shared/presentation/typography/H1.svelte';
	import P from '#lib/shared/presentation/typography/P.svelte';

	const missing = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{missing ? 'Page not found' : 'Something went wrong'} | Frederik Jatzkowski</title>
</svelte:head>

<div class="mx-auto max-w-3xl px-6 py-20 sm:px-8 sm:py-32">
	<H1>{missing ? 'Page not found' : 'Something went wrong'}</H1>
	<P>
		{missing ? 'There is nothing at this address.' : 'Please reload the page to try again.'}
		<A href={resolve('/')}>Go to the home page</A>
	</P>
</div>
