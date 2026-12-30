<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<h3 class="font-sans text-xl text-center py-2 text-purple-900 my-4">
	{@render children()}
	<div class="h-px bg-amber-400 w-1/2 mt-1"></div>
</h3>
