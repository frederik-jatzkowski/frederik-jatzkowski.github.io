<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<h2 class="font-sans text-2xl text-left py-2 text-purple-900 mb-4">
	{@render children()}
	<div class="h-px bg-amber-400 w-1/4 mt-1"></div>
</h2>
