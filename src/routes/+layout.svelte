<script lang="ts">
	import type { Snippet } from 'svelte';
	import { resolve } from '$app/paths';
	import '../app.css';

	let { children }: { children: Snippet } = $props();
</script>

<header
	class="py-2 sticky top-0 left-0 right-0 bg-purple-900 shadow-mxl grid grid-cols-1"
	style="z-index: 100;"
>
	<a href={resolve('/')} class="mx-auto">
		<h1 class="font-sans text-center text-white">Frederik Jatzkowski</h1>
		<div class="h-px bg-amber-400 mt-1"></div>
	</a>
</header>

<main class="container mx-auto px-8 py-8 lg:px-32">
	{@render children()}
</main>

<footer class="mx-auto px-8 py-2 bg-purple-900 lg:px-32 lg:grid-cols-8 md:grid-cols-4">
	<p class="text-amber-400 text-sm">
		© {new Date().getFullYear()} Frederik Jatzkowski. All Rights Reserved
	</p>
</footer>
