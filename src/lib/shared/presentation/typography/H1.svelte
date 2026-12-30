<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<h1 class="font-sans text-3xl text-center py-2 text-purple-900 mb-8">
	{@render children()}
	<div class="h-px bg-amber-400 w-1/3 mx-auto mt-1"></div>
</h1>
